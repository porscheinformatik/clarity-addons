/*
 * Copyright (c) 2018-2026 Porsche Informatik. All Rights Reserved.
 * This software is released under MIT license.
 * The full license information can be found in LICENSE in the root directory of this project.
 */

import { ChangeDetectionStrategy, Component, output } from '@angular/core';
import { angleIcon, ClarityIcons, ClrIcon, ClrTooltipModule } from '@clr/angular';

ClarityIcons.addIcons(angleIcon);

@Component({
  selector: 'clr-sibling-navigation',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ClrIcon, ClrTooltipModule],
  styles: `
    :host {
      display: inline-flex;
    }

    .btn-group .tooltip:last-child .btn {
      border-top-right-radius: var(--clr-btn-border-radius);
      border-bottom-right-radius: var(--clr-btn-border-radius);
    }
  `,
  templateUrl: './sibling-navigation.html',
  host: {
    '(document:keyup)': 'onKeyup($event)',
  },
})
export class ClrSiblingNavigation {
  readonly directionSelected = output<number>();

  onKeyup(event: KeyboardEvent): void {
    // Handle Ctrl+Shift+Left/Right unless already handled, editing text, or inside a dialog
    if (
      event.defaultPrevented ||
      !event.ctrlKey ||
      !event.shiftKey ||
      event.altKey ||
      event.metaKey ||
      (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') ||
      (event.target instanceof Element &&
        event.target.closest(
          'input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"], [role="dialog"], dialog'
        ))
    ) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();
    this.directionSelected.emit(event.key === 'ArrowLeft' ? -1 : 1);
  }
}
