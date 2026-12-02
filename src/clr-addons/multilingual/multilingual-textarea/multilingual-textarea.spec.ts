/*
 * Copyright (c) 2018-2026 Porsche Informatik. All Rights Reserved.
 * This software is released under MIT license.
 * The full license information can be found in LICENSE in the root directory of this project.
 */
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { ClarityModule } from '@clr/angular';
import { ClrMultilingualTextarea } from './multilingual-textarea';
import { ClrRequiredOneMultilang, ClrRequiredAllMultilang } from '../multilingual-validators';

@Component({
  template: `
    <clr-multilingual-textarea [clrSelectedLang]="selectedLang" [(ngModel)]="data" clrRequiredAllMultilang name="test">
      <label>Test</label>
      <clr-control-error>Error</clr-control-error>
      <clr-control-helper>Helper</clr-control-helper>
    </clr-multilingual-textarea>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ClarityModule, FormsModule, ClrMultilingualTextarea, ClrRequiredOneMultilang, ClrRequiredAllMultilang],
})
class TestComponentAllValid implements OnInit {
  selectedLang = 'EN';
  data = new Map();

  ngOnInit(): void {
    this.data.set('EN', 'english text');
    this.data.set('DE', 'deutscher text');
  }
}

@Component({
  template: `
    <clr-multilingual-textarea [clrSelectedLang]="selectedLang" [(ngModel)]="data" clrRequiredOneMultilang name="test">
      <label>Test</label>
      <clr-control-error>Error</clr-control-error>
      <clr-control-helper>Helper</clr-control-helper>
    </clr-multilingual-textarea>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ClarityModule, FormsModule, ClrMultilingualTextarea, ClrRequiredOneMultilang, ClrRequiredAllMultilang],
})
class TestComponentOneValid implements OnInit {
  selectedLang = 'EN';
  data = new Map();

  ngOnInit(): void {
    this.data.set('EN', 'english text');
    this.data.set('DE', 'deutscher text');
  }
}

@Component({
  template: `
    <clr-multilingual-textarea
      [clrSelectedLang]="selectedLang"
      [clrLanguages]="languages"
      clrMissingPrefix="<na> "
      clrFallbackLang="FR"
      [(ngModel)]="data"
      name="test"
    >
      <label>Test</label>
      <clr-control-error>Error</clr-control-error>
      <clr-control-helper>Helper</clr-control-helper>
    </clr-multilingual-textarea>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ClarityModule, FormsModule, ClrMultilingualTextarea, ClrRequiredOneMultilang, ClrRequiredAllMultilang],
})
class TestComponentComplex implements OnInit {
  selectedLang = 'EN';
  languages = ['EN', 'DE', 'PT'];
  data = new Map();

  ngOnInit(): void {
    this.data.set('EN', 'english text');
    this.data.set('DE', 'deutscher text');
    this.data.set('FR', 'texte français');
  }
}

@Component({
  template: `
    <clr-multilingual-textarea
      [clrSelectedLang]="selectedLang"
      [clrLanguages]="languages"
      clrMissingPrefix="<na> "
      clrFallbackLang="EN"
      [(ngModel)]="data"
      name="test"
    >
      <label>Test</label>
      <clr-control-error>Error</clr-control-error>
      <clr-control-helper>Helper</clr-control-helper>
    </clr-multilingual-textarea>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ClarityModule, FormsModule, ClrMultilingualTextarea, ClrRequiredOneMultilang, ClrRequiredAllMultilang],
})
class TestComponentPrefix implements OnInit {
  selectedLang = 'EN';
  languages = ['EN', 'DE'];
  data = new Map();

  ngOnInit(): void {
    this.data.set('EN', 'english text');
    this.data.set('DE', '<na> english text');
  }
}

@Component({
  template: `
    <clr-multilingual-textarea
      [clrSelectedLang]="selectedLang"
      [clrLanguages]="languages"
      [clrLanguageIcons]="icons"
      [(ngModel)]="data"
      name="test"
    >
      <label>Test</label>
    </clr-multilingual-textarea>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ClarityModule, FormsModule, ClrMultilingualTextarea, ClrRequiredOneMultilang, ClrRequiredAllMultilang],
})
class TestComponentWithIcons implements OnInit {
  selectedLang = 'EN';
  languages = ['EN', 'DE'];
  data = new Map();
  icons = new Map<string, string>([['DE', 'flag']]);

  ngOnInit(): void {
    this.data.set('EN', 'english text');
    this.data.set('DE', 'deutscher text');
  }
}

@Component({
  template: `
    <clr-multilingual-textarea
      [clrSelectedLang]="selectedLang"
      [clrLanguages]="languages"
      [clrLanguageIcons]="icons"
      [clrLanguageIconTooltips]="iconTooltips"
      [(ngModel)]="data"
      name="test"
    >
      <label>Test</label>
    </clr-multilingual-textarea>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ClarityModule, FormsModule, ClrMultilingualTextarea, ClrRequiredOneMultilang, ClrRequiredAllMultilang],
})
class TestComponentWithIconTooltips implements OnInit {
  selectedLang = 'EN';
  languages = ['EN', 'DE'];
  data = new Map();
  icons = new Map<string, string>([
    ['EN', 'link'],
    ['DE', 'flag'],
  ]);
  iconTooltips = new Map<string, string>([
    ['EN', 'Inherited'],
    ['DE', 'No translations'],
  ]);

  ngOnInit(): void {
    this.data.set('EN', 'english text');
    this.data.set('DE', 'deutscher text');
  }
}

@Component({
  template: `
    <clr-multilingual-textarea
      [clrSelectedLang]="selectedLang"
      [clrLanguages]="languages"
      [clrLanguageIcons]="icons"
      [(ngModel)]="data"
      name="test"
    >
      <label>Test</label>
    </clr-multilingual-textarea>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ClarityModule, FormsModule, ClrMultilingualTextarea, ClrRequiredOneMultilang, ClrRequiredAllMultilang],
})
class TestComponentSingleLanguageWithIcon implements OnInit {
  selectedLang = 'EN';
  languages = ['EN'];
  data = new Map();
  icons = new Map<string, string>([['EN', 'link']]);

  ngOnInit(): void {
    this.data.set('EN', 'english text');
  }
}

@Component({
  template: `
    <clr-multilingual-textarea
      [clrSelectedLang]="selectedLang"
      [clrLanguages]="languages"
      [clrLanguageIcons]="icons"
      [clrLanguageIconTooltips]="iconTooltips"
      [(ngModel)]="data"
      name="test"
    >
      <label>Test</label>
    </clr-multilingual-textarea>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ClarityModule, FormsModule, ClrMultilingualTextarea, ClrRequiredOneMultilang, ClrRequiredAllMultilang],
})
class TestComponentSingleLanguageWithIconTooltip implements OnInit {
  selectedLang = 'EN';
  languages = ['EN'];
  data = new Map();
  icons = new Map<string, string>([['EN', 'link']]);
  iconTooltips = new Map<string, string>([['EN', 'Inherited']]);

  ngOnInit(): void {
    this.data.set('EN', 'english text');
  }
}

@Component({
  template: `
    <clr-multilingual-textarea
      [clrSelectedLang]="selectedLang"
      [clrLanguages]="languages"
      [clrLanguageIcons]="icons"
      [(ngModel)]="data"
      name="test"
    >
      <label>Test</label>
    </clr-multilingual-textarea>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ClarityModule, FormsModule, ClrMultilingualTextarea, ClrRequiredOneMultilang, ClrRequiredAllMultilang],
})
class TestComponentMultipleLanguagesWithSelectedIcon implements OnInit {
  selectedLang = 'EN';
  languages = ['EN', 'DE'];
  data = new Map();
  icons = new Map<string, string>([
    ['EN', 'link'],
    ['DE', 'flag'],
  ]);

  ngOnInit(): void {
    this.data.set('EN', 'english text');
    this.data.set('DE', 'deutscher text');
  }
}

@Component({
  template: `
    <clr-multilingual-textarea
      [clrSelectedLang]="selectedLang"
      [clrLanguages]="languages"
      [clrLanguageIcons]="icons"
      [(ngModel)]="data"
      name="test"
    >
      <label>Test</label>
    </clr-multilingual-textarea>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ClarityModule, FormsModule, ClrMultilingualTextarea, ClrRequiredOneMultilang, ClrRequiredAllMultilang],
})
class TestComponentMultipleLanguagesWithSingleTextAndIcon implements OnInit {
  selectedLang = 'EN';
  languages = ['EN', 'DE'];
  data = new Map();
  icons = new Map<string, string>([['EN', 'link']]);

  ngOnInit(): void {
    this.data.set('EN', 'english text');
  }
}

describe('Multilingual Textarea', () => {
  describe('Basic + all required', () => {
    let fixture: ComponentFixture<TestComponentAllValid>;
    let inputEl: HTMLInputElement;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [
          ClarityModule,
          FormsModule,
          ClrMultilingualTextarea,
          ClrRequiredOneMultilang,
          ClrRequiredAllMultilang,
          TestComponentAllValid,
        ],
      }).compileComponents();

      fixture = TestBed.createComponent(TestComponentAllValid);
      fixture.detectChanges();
      inputEl = fixture.debugElement.query(By.css('textarea')).nativeElement;
    });

    beforeEach(waitForAsync(() => {
      fixture.detectChanges();
      fixture.whenStable().then();
    }));

    it('should create', () => {
      expect(fixture.componentInstance).toBeTruthy();
    });

    it('change text', () => {
      sendInput(inputEl, fixture, 'different english text');
      expect(fixture.componentInstance.data.get('EN')).toBe('different english text');
    });

    it('change text of different lang', () => {
      fixture.componentInstance.selectedLang = 'DE';
      fixture.changeDetectorRef.detectChanges();

      sendInput(inputEl, fixture, 'anderer deutscher text');
      expect(fixture.componentInstance.data.get('DE')).toBe('anderer deutscher text');
    });

    it('show validation error on touched', () => {
      validationShown(false, fixture);

      sendInput(inputEl, fixture, '');
      validationShown(false, fixture);

      inputEl.dispatchEvent(new Event('blur'));
      fixture.detectChanges();
      validationShown(true, fixture);
    });
  });

  describe('One required', () => {
    let fixture: ComponentFixture<TestComponentOneValid>;
    let inputEl: HTMLInputElement;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [
          ClarityModule,
          FormsModule,
          ClrMultilingualTextarea,
          ClrRequiredOneMultilang,
          ClrRequiredAllMultilang,
          TestComponentOneValid,
        ],
      }).compileComponents();

      fixture = TestBed.createComponent(TestComponentOneValid);
      fixture.detectChanges();
      inputEl = fixture.debugElement.query(By.css('textarea')).nativeElement;
    });

    beforeEach(waitForAsync(() => {
      fixture.detectChanges();
      fixture.whenStable().then();
    }));

    it('show validation error on touched', () => {
      validationShown(false, fixture);

      inputEl.dispatchEvent(new Event('blur'));
      sendInput(inputEl, fixture, '');
      fixture.componentInstance.selectedLang = 'DE';
      fixture.changeDetectorRef.detectChanges();
      validationShown(false, fixture);

      sendInput(inputEl, fixture, '');
      validationShown(true, fixture);
    });
  });

  describe('Complex tests', () => {
    let fixture: ComponentFixture<TestComponentComplex>;
    let inputEl: HTMLInputElement;
    let langSelector: HTMLButtonElement;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [
          ClarityModule,
          FormsModule,
          ClrMultilingualTextarea,
          ClrRequiredOneMultilang,
          ClrRequiredAllMultilang,
          TestComponentComplex,
        ],
      }).compileComponents();

      fixture = TestBed.createComponent(TestComponentComplex);
      fixture.detectChanges();
      inputEl = fixture.debugElement.query(By.css('textarea')).nativeElement;
    });

    beforeEach(waitForAsync(() => {
      fixture.whenStable().then(() => {
        fixture.detectChanges();
        langSelector = fixture.debugElement.query(By.css('.clr-multilingual-button')).nativeElement;
      });
    }));

    it('show missing prefix -> fallback lang not present', waitForAsync(() => {
      fixture.componentInstance.data.delete('FR');
      fixture.componentInstance.data = new Map(fixture.componentInstance.data);
      fixture.changeDetectorRef.detectChanges();

      fixture.whenStable().then(() => {
        expect(fixture.componentInstance.data.size).toBe(2);
        expect(fixture.componentInstance.data.get('EN')).toBe('english text');
        expect(fixture.componentInstance.data.get('DE')).toBe('deutscher text');

        langSelector.click();
        fixture.changeDetectorRef.detectChanges();

        const langSelectorElements = getLanguageSelectorElements(fixture);
        expect(langSelectorElements.size).toBe(2);
        expect(langSelectorElements.get('DE')).toBe('deutscher text');
        expect(langSelectorElements.get('PT')).toBe('<na> deutscher text');
      });
    }));

    it('show missing prefix -> hidden language', () => {
      expect(fixture.componentInstance.data.size).toBe(3);
      expect(fixture.componentInstance.data.get('EN')).toBe('english text');
      expect(fixture.componentInstance.data.get('DE')).toBe('deutscher text');
      expect(fixture.componentInstance.data.get('FR')).toBe('texte français');

      langSelector.click();
      fixture.detectChanges();

      const langSelectorElements = getLanguageSelectorElements(fixture);
      expect(langSelectorElements.size).toBe(2);
      expect(langSelectorElements.get('DE')).toBe('deutscher text');
      expect(langSelectorElements.get('PT')).toBe('<na> texte français');
    });

    it('leave hidden languages untouched', () => {
      expect(fixture.componentInstance.data.size).toBe(3);
      expect(fixture.componentInstance.data.get('EN')).toBe('english text');
      expect(fixture.componentInstance.data.get('DE')).toBe('deutscher text');
      expect(fixture.componentInstance.data.get('FR')).toBe('texte français');

      langSelector.click();
      fixture.detectChanges();

      const langSelectorElements = getLanguageSelectorElements(fixture);
      expect(langSelectorElements.size).toBe(2);
      expect(langSelectorElements.get('DE')).toBe('deutscher text');
      expect(langSelectorElements.get('PT')).toBe('<na> texte français');

      sendInput(inputEl, fixture, 'different english text');
      expect(fixture.componentInstance.data.size).toBe(3);
      expect(fixture.componentInstance.data.get('EN')).toBe('different english text');
      expect(fixture.componentInstance.data.get('DE')).toBe('deutscher text');
      expect(fixture.componentInstance.data.get('FR')).toBe('texte français');
    });
  });

  describe('Prefix Test', () => {
    let fixture: ComponentFixture<TestComponentPrefix>;
    let inputEl: HTMLInputElement;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [
          ClarityModule,
          FormsModule,
          ClrMultilingualTextarea,
          ClrRequiredOneMultilang,
          ClrRequiredAllMultilang,
          TestComponentPrefix,
        ],
      }).compileComponents();

      fixture = TestBed.createComponent(TestComponentPrefix);
      fixture.detectChanges();
      inputEl = fixture.debugElement.query(By.css('textarea')).nativeElement;
    });

    beforeEach(waitForAsync(() => {
      fixture.detectChanges();
      fixture.whenStable().then();
    }));

    it('check prefix removed', () => {
      expect(fixture.componentInstance.data.get('EN')).toBe('english text');
      expect(fixture.componentInstance.data.get('DE')).toBe('<na> english text');
      fixture.componentInstance.selectedLang = 'DE';
      fixture.changeDetectorRef.detectChanges();

      sendInput(inputEl, fixture, 'new text');
      expect(fixture.componentInstance.data.get('DE')).toBe('new text');
    });
  });

  describe('Language icon support', () => {
    let fixture: ComponentFixture<TestComponentWithIcons>;
    let langSelector: HTMLButtonElement;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [
          ClarityModule,
          FormsModule,
          ClrMultilingualTextarea,
          ClrRequiredOneMultilang,
          ClrRequiredAllMultilang,
          TestComponentWithIcons,
        ],
      }).compileComponents();

      fixture = TestBed.createComponent(TestComponentWithIcons);
      fixture.detectChanges();
    });

    beforeEach(waitForAsync(() => {
      fixture.whenStable().then(() => {
        fixture.detectChanges();
        langSelector = fixture.debugElement.query(By.css('.clr-multilingual-button')).nativeElement;
      });
    }));

    it('renders configured language icon in selector entry', () => {
      langSelector.click();
      fixture.detectChanges();

      const iconElement = fixture.debugElement.query(
        By.css('.clr-multilingual-dd-entry .label cds-icon[shape="flag"]')
      );
      expect(iconElement).toBeTruthy();
    });

    it('renders configured tooltip for selected and dropdown language icons', async () => {
      const tooltipFixture = TestBed.createComponent(TestComponentWithIconTooltips);
      tooltipFixture.detectChanges();
      await tooltipFixture.whenStable();
      tooltipFixture.detectChanges();

      const selectedIcon = tooltipFixture.debugElement.query(
        By.css('[data-testid="multilingual-selector-trigger"] cds-icon[shape="link"]')
      )?.nativeElement as HTMLElement;
      expect(selectedIcon.getAttribute('title')).toBe('Inherited');

      const trigger = tooltipFixture.debugElement.query(By.css('[data-testid="multilingual-selector-trigger"]'))
        ?.nativeElement as HTMLButtonElement;
      trigger.click();
      tooltipFixture.detectChanges();

      const optionIcon = tooltipFixture.debugElement.query(
        By.css('.clr-multilingual-dd-entry .label cds-icon[shape="flag"]')
      )?.nativeElement as HTMLElement;
      expect(optionIcon.getAttribute('title')).toBe('No translations');
    });

    it('renders icon-only selector when only one language is configured', () => {
      const singleFixture = TestBed.createComponent(TestComponentSingleLanguageWithIcon);
      singleFixture.detectChanges();

      const triggerElement = singleFixture.debugElement.query(By.css('[data-testid="multilingual-selector-trigger"]'));
      expect(triggerElement).toBeFalsy();

      const iconOnlyElement = singleFixture.debugElement.query(
        By.css('[data-testid="multilingual-selector-icon-only"]')
      );
      expect(iconOnlyElement).toBeTruthy();
      expect(iconOnlyElement.nativeElement.textContent).not.toContain('EN');

      const iconElement = singleFixture.debugElement.query(
        By.css('[data-testid="multilingual-selector-icon-only"] cds-icon[shape="link"]')
      );
      expect(iconElement).toBeTruthy();

      const selectorElement = singleFixture.debugElement.query(By.css('clr-multilingual-selector'));
      expect(selectorElement.nativeElement.classList).toContain('clr-multilingual-selector-icon-only');
    });

    it('renders configured tooltip in icon-only mode', async () => {
      const iconOnlyFixture = TestBed.createComponent(TestComponentSingleLanguageWithIconTooltip);
      iconOnlyFixture.detectChanges();
      await iconOnlyFixture.whenStable();
      iconOnlyFixture.detectChanges();

      const icon = iconOnlyFixture.debugElement.query(
        By.css('[data-testid="multilingual-selector-icon-only"] cds-icon[shape="link"]')
      )?.nativeElement as HTMLElement;
      expect(icon.getAttribute('title')).toBe('Inherited');
    });

    it('keeps dropdown selector when multiple languages are configured', () => {
      const triggerElement = fixture.debugElement.query(By.css('[data-testid="multilingual-selector-trigger"]'));
      expect(triggerElement).toBeTruthy();

      const iconOnlyElement = fixture.debugElement.query(By.css('[data-testid="multilingual-selector-icon-only"]'));
      expect(iconOnlyElement).toBeFalsy();

      const selectorElement = fixture.debugElement.query(By.css('clr-multilingual-selector'));
      expect(selectorElement.nativeElement.classList).not.toContain('clr-multilingual-selector-icon-only');
    });

    it('keeps dropdown selector when selected language has an icon and multiple languages are configured', async () => {
      const multipleFixture = TestBed.createComponent(TestComponentMultipleLanguagesWithSelectedIcon);
      multipleFixture.detectChanges();
      await multipleFixture.whenStable();
      multipleFixture.detectChanges();

      const triggerElement = multipleFixture.debugElement.query(
        By.css('[data-testid="multilingual-selector-trigger"]')
      );
      expect(triggerElement).toBeTruthy();

      const iconOnlyElement = multipleFixture.debugElement.query(
        By.css('[data-testid="multilingual-selector-icon-only"]')
      );
      expect(iconOnlyElement).toBeFalsy();
    });

    it('keeps dropdown selector when multiple languages are configured but only one text exists', async () => {
      const multipleFixture = TestBed.createComponent(TestComponentMultipleLanguagesWithSingleTextAndIcon);
      multipleFixture.detectChanges();
      await multipleFixture.whenStable();
      multipleFixture.detectChanges();

      const triggerElement = multipleFixture.debugElement.query(
        By.css('[data-testid="multilingual-selector-trigger"]')
      );
      expect(triggerElement).toBeTruthy();

      const iconOnlyElement = multipleFixture.debugElement.query(
        By.css('[data-testid="multilingual-selector-icon-only"]')
      );
      expect(iconOnlyElement).toBeFalsy();
    });
  });

  function validationShown(shouldBeVisible: boolean, fixture: ComponentFixture<any>): void {
    if (shouldBeVisible) {
      expect(fixture.debugElement.query(By.css('clr-multilingual-textarea')).classes['clr-error']).toBe(true);
      expect(fixture.debugElement.query(By.css('clr-control-error'))).toBeTruthy();
      expect(fixture.debugElement.query(By.css('clr-control-helper'))).toBeFalsy();
    } else {
      expect(fixture.debugElement.query(By.css('clr-multilingual-textarea')).classes['clr-error']).toBeFalsy();
      expect(fixture.debugElement.query(By.css('clr-control-error'))).toBeFalsy();
      expect(fixture.debugElement.query(By.css('clr-control-helper'))).toBeTruthy();
    }
  }

  function sendInput(inputEl: HTMLInputElement, fixture: ComponentFixture<any>, text: string): void {
    inputEl.value = text;
    inputEl.dispatchEvent(new Event('input'));
    fixture.changeDetectorRef.detectChanges();
  }

  function getLanguageSelectorElements(fixture: ComponentFixture<any>): Map<string, string> {
    return new Map(
      fixture.debugElement.queryAll(By.css('.clr-multilingual-dd-entry')).map(elem => {
        const lang = (elem.query(By.css('.label')).nativeElement as HTMLSpanElement).innerText;
        return [lang, (elem.nativeElement as HTMLElement).innerText.substring(lang.length).trim()];
      })
    );
  }
});
