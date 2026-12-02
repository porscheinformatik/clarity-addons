/*
 * Copyright (c) 2018 Porsche Informatik. All Rights Reserved.
 * This software is released under MIT license.
 * The full license information can be found in LICENSE in the root directory of this project.
 */
import { DocWrapperModule } from '../_doc-wrapper/doc-wrapper.module';
import { UtilsModule } from '../../../utils/utils.module';
import {
  ClarityIcons,
  ClarityModule,
  ClrCommonFormsModule,
  ClrFormsModule,
  flagIcon,
  linkIcon,
  noAccessIcon,
  unlinkIcon,
} from '@clr/angular';
import { CommonModule } from '@angular/common';
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
  ClrMultilingualInputValidators,
  ClrMultilingualInput,
  ClrAddonsLabel,
  ClrMultilingualTextarea,
  ClrRequiredAllMultilang,
} from '@porscheinformatik/clr-addons';
import { ClarityDocComponent } from '../clarity-doc';
import { DocWrapper } from '../_doc-wrapper/doc-wrapper';
import { CodeSnippet } from '../../../utils/code-snippet';

ClarityIcons.addIcons(flagIcon, linkIcon, noAccessIcon, unlinkIcon);

const TEMPLATE_EXAMPLE = `
<clr-multilingual-input class="clr-col-12 clr-row" clrSelectedLang="EN" [(ngModel)]="data1"
    [ngModelOptions]="{ updateOn: 'blur' }" clrRequiredAllMultilang clrControlClasses="clr-col-md-5" name="template1">
    <label class="clr-col-md-2 clr-required-mark">Template</label>
    <clr-control-error>Please translate in every language!</clr-control-error>
    <clr-control-helper>Helper text</clr-control-helper>
</clr-multilingual-input>
<clr-multilingual-textarea class="clr-col-12 clr-row" clrSelectedLang="EN" [(ngModel)]="data2"
    [ngModelOptions]="{ updateOn: 'blur' }" clrRequiredAllMultilang clrControlClasses="clr-col-md-5" name="template2">
    <label class="clr-col-md-2 clr-required-mark">Template</label>
    <clr-control-error>Please translate in every language!</clr-control-error>
    <clr-control-helper>Helper text</clr-control-helper>
</clr-multilingual-textarea>
`;

const TEMPLATE_TS_EXAMPLE = `
data1 = new Map();
this.data1.set("EN", "english text");
this.data1.set("DE", "deutscher text");
this.data1.set("FR", "texte français");
`;

const REACTIVE_EXAMPLE = `
<form clrForm [formGroup]="exampleForm">
    <clr-multilingual-input class="clr-col-12 clr-row" clrSelectedLang="EN" formControlName="sample1"
        clrControlClasses="clr-col-md-5" name="reactive1">

        <label class="clr-col-md-2 clr-required-mark">Reactive</label>
        <clr-control-helper>Helper text</clr-control-helper>
        <clr-control-error>Please translate in every language!</clr-control-error>
    </clr-multilingual-input>
    <clr-multilingual-textarea class="clr-col-12 clr-row" clrSelectedLang="EN" formControlName="sample2"
        clrControlClasses="clr-col-md-5" name="reactive2">

        <label class="clr-col-md-2 clr-required-mark">Reactive</label>
        <clr-control-helper>Helper text</clr-control-helper>
        <clr-control-error>Please translate in every language!</clr-control-error>
    </clr-multilingual-textarea>
</form>
`;

const REACTIVE_TS_EXAMPLE = `
reactiveData1 = new Map();
this.reactiveData1.set("EN", "english text");
this.reactiveData1.set("DE", "deutscher text");
this.reactiveData1.set("FR", "texte français");

exampleForm = new FormGroup({
  sample1: new FormControl(this.reactiveData1, {
    updateOn: "blur",
    validators: [ClrMultilingualInputValidators.requiredAll()]
  })
});
`;

const NA_EXAMPLE = `
<clr-multilingual-input class="clr-col-12 clr-row" clrControlClasses="clr-col-md-5" name="templateNA"
  clrSelectedLang="EN" [(ngModel)]="templateNa" [clrLanguages]="languagesNa" clrMissingPrefix="<na> ">
    <label class="clr-col-md-2">Missing Text</label>
</clr-multilingual-input>
`;

const NA_TS_EXAMPLE = `
templateNa = new Map();
languagesNa = ["EN", "DE"];

this.templateNa.set("EN", "english text");
`;

const NA2_EXAMPLE = `
<clr-multilingual-input class="clr-col-12 clr-row" clrControlClasses="clr-col-md-5" name="templateNA2"
  clrSelectedLang="EN" clrFallbackLang="FR" [(ngModel)]="templateNa2" [clrLanguages]="languagesNa2" clrMissingPrefix="<na> ">
    <label class="clr-col-md-2">Missing Text hidden fallback</label>
</clr-multilingual-input>
`;

const NA2_TS_EXAMPLE = `
templateNa2 = new Map();
languagesNa2 = ["EN", "DE"];

this.templateNa2.set("EN", "english text");
this.templateNa2.set("FR", "texte français");
`;

const ICONS_EXAMPLE = `
<clr-multilingual-input class="clr-col-12 clr-row" clrControlClasses="clr-col-md-5" name="iconsExample"
  clrSelectedLang="EN" [(ngModel)]="iconsData" [clrLanguages]="['EN', 'DE', 'FR', 'IT']"
  [clrLanguageIcons]="languageIconsInput" [clrLanguageIconTooltips]="languageIconTooltipsInput">
    <label class="clr-col-md-2">Language Icons</label>
</clr-multilingual-input>
`;

const ICONS_TEXTAREA_EXAMPLE = `
<clr-multilingual-textarea class="clr-col-12 clr-row" clrControlClasses="clr-col-md-5" name="iconsTextareaExample"
  clrSelectedLang="EN" [(ngModel)]="iconsTextareaData" [clrLanguages]="['EN', 'DE', 'FR', 'IT']"
  [clrLanguageIcons]="languageIconsTextarea" [clrLanguageIconTooltips]="languageIconTooltipsTextarea" [rows]="3">
    <label class="clr-col-md-2">Language Icons Textarea</label>
</clr-multilingual-textarea>
`;

const SINGLE_LANGUAGE_ICONS_EXAMPLE = `
<clr-multilingual-input class="clr-col-12 clr-row" clrControlClasses="clr-col-md-5" name="singleLanguageIconsExample"
  clrSelectedLang="EN" [(ngModel)]="singleLanguageIconsData" [clrLanguages]="['EN']"
  [clrLanguageIcons]="singleLanguageInputIcons" [clrLanguageIconTooltips]="singleLanguageInputIconTooltips">
    <label class="clr-col-md-2">Single Language Icon</label>
</clr-multilingual-input>
`;

const SINGLE_LANGUAGE_ICONS_TEXTAREA_EXAMPLE = `
<clr-multilingual-textarea class="clr-col-12 clr-row" clrControlClasses="clr-col-md-5" name="singleLanguageIconsTextareaExample"
  clrSelectedLang="EN" [(ngModel)]="singleLanguageIconsTextareaData" [clrLanguages]="['EN']"
  [clrLanguageIcons]="singleLanguageTextareaIcons" [clrLanguageIconTooltips]="singleLanguageTextareaIconTooltips" [rows]="3">
    <label class="clr-col-md-2">Single Language Icon Textarea</label>
</clr-multilingual-textarea>
`;

const ICONS_TS_EXAMPLE = `
iconsData = new Map();
iconsTextareaData = new Map();
languageIconsInput = new Map<string, string>();
languageIconsTextarea = new Map<string, string>();
languageIconTooltipsInput = new Map<string, string>();
languageIconTooltipsTextarea = new Map<string, string>();
singleLanguageIconsData = new Map();
singleLanguageIconsTextareaData = new Map();
singleLanguageInputIcons = new Map<string, string>();
singleLanguageInputIconTooltips = new Map<string, string>();
singleLanguageTextareaIcons = new Map<string, string>();
singleLanguageTextareaIconTooltips = new Map<string, string>();

this.iconsData.set("EN", "english text");
this.iconsData.set("DE", "deutscher text");
this.iconsData.set("FR", "texte français");
this.iconsData.set("IT", "testo italiano");
this.iconsTextareaData.set("EN", "english text\\nsecond line");
this.iconsTextareaData.set("DE", "deutscher text\\nzweite zeile");
this.iconsTextareaData.set("FR", "texte français\\ndeuxième ligne");
this.iconsTextareaData.set("IT", "testo italiano\\nseconda riga");
this.languageIconsInput.set("DE", "flag");
this.languageIconsInput.set("FR", "unlink");
this.languageIconsInput.set("EN", "no-access");
this.languageIconsInput.set("IT", "link");
this.languageIconsTextarea.set("DE", "flag");
this.languageIconsTextarea.set("FR", "unlink");
this.languageIconsTextarea.set("EN", "flag");
this.languageIconsTextarea.set("IT", "link");
this.languageIconTooltipsInput.set("DE", "Defined on this level");
this.languageIconTooltipsInput.set("FR", "Changed on this level");
this.languageIconTooltipsInput.set("EN", "Not defined");
this.languageIconTooltipsInput.set("IT", "Inherited to this level");
this.languageIconTooltipsTextarea.set("DE", "Defined on this level");
this.languageIconTooltipsTextarea.set("FR", "Changed on this level");
this.languageIconTooltipsTextarea.set("EN", "Defined on this level");
this.languageIconTooltipsTextarea.set("IT", "Inherited to this level");
this.singleLanguageIconsData.set("EN", "english text");
this.singleLanguageIconsTextareaData.set("EN", "english text\\nsecond line");
this.singleLanguageInputIcons.set("EN", "unlink");
this.singleLanguageInputIconTooltips.set("EN", "Changed on this level");
this.singleLanguageTextareaIcons.set("EN", "link");
this.singleLanguageTextareaIconTooltips.set("EN", "Inherited to this level");
`;

@Component({
  selector: 'clr-multilingual-demo',
  templateUrl: './multilingual-input.demo.html',
  host: {
    '[class.content-area]': 'true',
    '[class.dox-content-panel]': 'true',
  },
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    DocWrapper,
    FormsModule,
    ClrCommonFormsModule,
    ReactiveFormsModule,
    ClrMultilingualInput,
    ClrAddonsLabel,
    ClrMultilingualTextarea,
    CodeSnippet,
    ClrRequiredAllMultilang,
    CommonModule,
    ClarityModule,
    ClrFormsModule,
    UtilsModule,
    DocWrapperModule,
  ],
})
export class MultilingualInputDemo extends ClarityDocComponent implements OnInit {
  templateExample = TEMPLATE_EXAMPLE;
  templateTSExample = TEMPLATE_TS_EXAMPLE;
  reactiveExample = REACTIVE_EXAMPLE;
  reactiveTSExample = REACTIVE_TS_EXAMPLE;
  naExample = NA_EXAMPLE;
  naTSExample = NA_TS_EXAMPLE;
  na2Example = NA2_EXAMPLE;
  na2TSExample = NA2_TS_EXAMPLE;
  iconsExample = ICONS_EXAMPLE;
  iconsTextareaExample = ICONS_TEXTAREA_EXAMPLE;
  singleLanguageIconsExample = SINGLE_LANGUAGE_ICONS_EXAMPLE;
  singleLanguageIconsTextareaExample = SINGLE_LANGUAGE_ICONS_TEXTAREA_EXAMPLE;
  iconsTSExample = ICONS_TS_EXAMPLE;

  data1 = new Map();
  data2 = new Map();
  reactiveData1 = new Map<string, string>();
  reactiveData2 = new Map<string, string>();
  templateNa = new Map();
  templateNa2 = new Map();
  iconsData = new Map();
  iconsTextareaData = new Map();
  singleLanguageIconsData = new Map([['EN', 'english text']]);
  singleLanguageIconsTextareaData = new Map([['EN', 'english text\nsecond line']]);
  languageIconsInput = new Map<string, string>();
  languageIconsTextarea = new Map<string, string>();
  languageIconTooltipsInput = new Map<string, string>();
  languageIconTooltipsTextarea = new Map<string, string>();
  singleLanguageInputIcons = new Map<string, string>([['EN', 'unlink']]);
  singleLanguageInputIconTooltips = new Map<string, string>([['EN', 'Changed on this level']]);
  singleLanguageTextareaIcons = new Map<string, string>([['EN', 'link']]);
  singleLanguageTextareaIconTooltips = new Map<string, string>([['EN', 'Inherited to this level']]);
  languagesNa = ['EN', 'DE'];
  languagesNa2 = ['EN', 'DE'];

  exampleForm = new FormGroup({
    sample1: new FormControl(this.reactiveData1, {
      updateOn: 'blur',
      validators: [ClrMultilingualInputValidators.requiredAll()],
    }),
    sample2: new FormControl(this.reactiveData2, {
      updateOn: 'blur',
      validators: [ClrMultilingualInputValidators.requiredAll()],
    }),
  });

  constructor() {
    super('multilingual-input');
  }

  ngOnInit() {
    this.data1.set('EN', 'english text');
    this.data1.set('DE', 'deutscher text');
    this.data1.set('FR', 'texte français');
    this.data2.set('EN', 'english text\nSecond line with a little more text');
    this.data2.set('DE', 'deutscher text\nZweite Zeile mit etwas mehr Text');
    this.data2.set('FR', 'texte français\nDeuxième ligne avec un peu plus de texte');
    this.reactiveData1.set('EN', 'english text');
    this.reactiveData1.set('DE', 'deutscher text');
    this.reactiveData1.set('FR', 'texte français');
    this.reactiveData2.set('EN', 'english text\nSecond line with a little more text');
    this.reactiveData2.set('DE', 'deutscher text\nZweite Zeile mit etwas mehr Text');
    this.reactiveData2.set('FR', 'texte français\nDeuxième ligne avec un peu plus de texte');
    this.templateNa.set('EN', 'english text');
    this.templateNa2.set('EN', 'english text');
    this.templateNa2.set('FR', 'texte français');
    this.iconsData.set('EN', 'english text');
    this.iconsData.set('DE', 'deutscher text');
    this.iconsData.set('FR', 'texte français');
    this.iconsData.set('IT', 'testo italiano');
    this.iconsTextareaData.set('EN', 'english text\nsecond line');
    this.iconsTextareaData.set('DE', 'deutscher text\nzweite zeile');
    this.iconsTextareaData.set('FR', 'texte français\ndeuxième ligne');
    this.iconsTextareaData.set('IT', 'testo italiano\nseconda riga');
    this.languageIconsInput.set('DE', 'flag');
    this.languageIconsInput.set('FR', 'unlink');
    this.languageIconsInput.set('EN', 'no-access');
    this.languageIconsInput.set('IT', 'link');
    this.languageIconsTextarea.set('DE', 'flag');
    this.languageIconsTextarea.set('FR', 'unlink');
    this.languageIconsTextarea.set('EN', 'flag');
    this.languageIconsTextarea.set('IT', 'link');
    this.languageIconTooltipsInput.set('DE', 'Defined on this level');
    this.languageIconTooltipsInput.set('FR', 'Changed on this level');
    this.languageIconTooltipsInput.set('EN', 'Not defined');
    this.languageIconTooltipsInput.set('IT', 'Inherited to this level');
    this.languageIconTooltipsTextarea.set('DE', 'Defined on this level');
    this.languageIconTooltipsTextarea.set('FR', 'Changed on this level');
    this.languageIconTooltipsTextarea.set('EN', 'Defined on this level');
    this.languageIconTooltipsTextarea.set('IT', 'Inherited to this level');
  }
}
