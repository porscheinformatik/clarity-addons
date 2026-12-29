/*
 * Copyright (c) 2018-2026 Porsche Informatik. All Rights Reserved.
 * This software is released under MIT license.
 * The full license information can be found in LICENSE in the root directory of this project.
 */

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component, signal } from '@angular/core';
import { ClrKeyboardNavCtrlArrowDirective } from '@porscheinformatik/clr-addons';
import { ClrSiblingNavigation } from './sibling-navigation';

@Component({
  imports: [ClrKeyboardNavCtrlArrowDirective],
  template: `
    <div clrKeyboardNavCtrlArrow clrNavItemSelector="button">
      <button (click)="selected = 1">One</button>
      <button (click)="selected = 2">Two</button>
    </div>
    <input />
  `,
})
class KeyboardNavigationHost {
  selected = 0;
}

@Component({
  imports: [ClrSiblingNavigation],
  template: `
    <clr-sibling-navigation>
      <div slot="prev-tooltip">
        <strong>{{ previous() }}</strong>
      </div>
      <div slot="next-tooltip"><span>Next destination</span></div>
    </clr-sibling-navigation>
  `,
})
class TooltipProjectionHost {
  previous = signal('Previous destination');
}

describe('ClrSiblingNavigation', () => {
  let fixture: ComponentFixture<ClrSiblingNavigation>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ClrSiblingNavigation);
  });

  it('emits the selected direction', async () => {
    const selected = vi.fn();
    fixture.componentInstance.directionSelected.subscribe(selected);
    await fixture.whenStable();

    const buttons: NodeListOf<HTMLButtonElement> = fixture.nativeElement.querySelectorAll('button');
    buttons[0].click();
    expect(selected).toHaveBeenLastCalledWith(-1);
    buttons[1].click();
    expect(selected).toHaveBeenLastCalledWith(1);
  });

  it('projects separate tooltip content and updates it when reopened', async () => {
    const host = TestBed.createComponent(TooltipProjectionHost);
    host.detectChanges();
    await host.whenStable();

    const buttons: NodeListOf<HTMLButtonElement> = host.nativeElement.querySelectorAll('button');
    buttons[0].dispatchEvent(new FocusEvent('focus'));
    await host.whenStable();
    expect(document.querySelector('.cdk-overlay-container [role="tooltip"] strong')?.textContent?.trim()).toBe(
      'Previous destination'
    );
    buttons[0].dispatchEvent(new FocusEvent('blur'));
    await host.whenStable();

    buttons[1].dispatchEvent(new FocusEvent('focus'));
    await host.whenStable();
    expect(document.querySelector('.cdk-overlay-container [role="tooltip"] span')?.textContent?.trim()).toBe(
      'Next destination'
    );
    buttons[1].dispatchEvent(new FocusEvent('blur'));
    await host.whenStable();

    host.componentInstance.previous.set('Updated destination');
    host.detectChanges();
    buttons[0].dispatchEvent(new FocusEvent('focus'));
    await host.whenStable();
    expect(document.querySelector('.cdk-overlay-container [role="tooltip"] strong')?.textContent?.trim()).toBe(
      'Updated destination'
    );
    host.destroy();
  });

  it('uses projected content as the accessible name before, during and after opening', async () => {
    const host = TestBed.createComponent(TooltipProjectionHost);
    await host.whenStable();
    const buttons: NodeListOf<HTMLButtonElement> = host.nativeElement.querySelectorAll('button');
    const label = (button: HTMLButtonElement) =>
      document.getElementById(button.getAttribute('aria-labelledby') ?? '')?.textContent?.trim();
    document.body.append(host.nativeElement);
    try {
      expect(label(buttons[0])).toBe('Previous destination');
      expect(label(buttons[1])).toBe('Next destination');
      buttons[0].dispatchEvent(new FocusEvent('focus'));
      await host.whenStable();
      expect(label(buttons[0])).toBe('Previous destination');
      host.componentInstance.previous.set('Updated destination');
      await host.whenStable();
      expect(label(buttons[0])).toBe('Updated destination');
      buttons[0].dispatchEvent(new FocusEvent('blur'));
      await host.whenStable();
      expect(label(buttons[0])).toBe('Updated destination');
    } finally {
      host.destroy();
      host.nativeElement.remove();
    }
  });

  it('does not intercept Ctrl+Arrow', async () => {
    const selected = vi.fn();
    fixture.componentInstance.directionSelected.subscribe(selected);
    await fixture.whenStable();
    const event = new KeyboardEvent('keyup', { key: 'ArrowLeft', ctrlKey: true, cancelable: true, bubbles: true });
    document.dispatchEvent(event);
    expect(selected).not.toHaveBeenCalled();
    expect(event.defaultPrevented).toBe(false);
  });

  it('emits directions only when Ctrl+Shift+Arrow is released and prevents default', async () => {
    const selected = vi.fn();
    fixture.componentInstance.directionSelected.subscribe(selected);
    await fixture.whenStable();
    for (const [key, direction] of [
      ['ArrowLeft', -1],
      ['ArrowRight', 1],
    ] as const) {
      const options = {
        key,
        ctrlKey: true,
        shiftKey: true,
        bubbles: true,
        cancelable: true,
      };
      const previousCallCount = selected.mock.calls.length;
      const keydown = new KeyboardEvent('keydown', options);
      document.body.dispatchEvent(keydown);
      expect(selected).toHaveBeenCalledTimes(previousCallCount);
      expect(keydown.defaultPrevented).toBe(false);

      const event = new KeyboardEvent('keyup', options);
      document.body.dispatchEvent(event);
      expect(selected).toHaveBeenCalledTimes(previousCallCount + 1);
      expect(selected).toHaveBeenLastCalledWith(direction);
      expect(event.defaultPrevented).toBe(true);
    }
  });

  it('leaves editable fields and dialogs untouched', async () => {
    const selected = vi.fn();
    fixture.componentInstance.directionSelected.subscribe(selected);
    await fixture.whenStable();
    const wrapper = document.createElement('div');
    wrapper.innerHTML =
      '<input><textarea></textarea><select></select><div contenteditable="true"><span></span></div><div role="dialog"><button></button></div>';
    document.body.append(wrapper);
    try {
      for (const target of wrapper.querySelectorAll('input, textarea, select, span, button')) {
        const event = new KeyboardEvent('keyup', {
          key: 'ArrowLeft',
          ctrlKey: true,
          shiftKey: true,
          bubbles: true,
          cancelable: true,
        });
        target.dispatchEvent(event);
        expect(event.defaultPrevented).toBe(false);
      }
      expect(selected).not.toHaveBeenCalled();
    } finally {
      wrapper.remove();
    }
  });

  it('ignores extra modifiers and events already handled', async () => {
    const selected = vi.fn();
    fixture.componentInstance.directionSelected.subscribe(selected);
    await fixture.whenStable();
    for (const modifiers of [
      { ctrlKey: true },
      { ctrlKey: true, shiftKey: true, altKey: true },
      { ctrlKey: true, shiftKey: true, metaKey: true },
    ]) {
      const event = new KeyboardEvent('keyup', { key: 'ArrowRight', ...modifiers, bubbles: true, cancelable: true });
      document.body.dispatchEvent(event);
      expect(event.defaultPrevented).toBe(false);
    }
    const handled = new KeyboardEvent('keyup', {
      key: 'ArrowRight',
      ctrlKey: true,
      shiftKey: true,
      bubbles: true,
      cancelable: true,
    });
    handled.preventDefault();
    document.body.dispatchEvent(handled);
    expect(selected).not.toHaveBeenCalled();
  });
});

describe('Ctrl+Arrow navigation compatibility', () => {
  it('leaves Ctrl+Shift+Arrow in an input to native text selection', async () => {
    const fixture = TestBed.createComponent(KeyboardNavigationHost);
    document.body.append(fixture.nativeElement);
    fixture.detectChanges();
    await new Promise(resolve => setTimeout(resolve, 10));
    try {
      const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
      const event = new KeyboardEvent('keydown', {
        key: 'ArrowRight',
        ctrlKey: true,
        shiftKey: true,
        bubbles: true,
        cancelable: true,
      });
      input.dispatchEvent(event);
      expect(fixture.componentInstance.selected).toBe(0);
      expect(event.defaultPrevented).toBe(false);

      const ctrlOnly = new KeyboardEvent('keydown', {
        key: 'ArrowRight',
        ctrlKey: true,
        bubbles: true,
        cancelable: true,
      });
      input.dispatchEvent(ctrlOnly);
      expect(fixture.componentInstance.selected).toBe(1);
      expect(ctrlOnly.defaultPrevented).toBe(true);
    } finally {
      fixture.destroy();
      fixture.nativeElement.remove();
    }
  });
});
