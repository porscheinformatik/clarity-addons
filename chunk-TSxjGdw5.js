import{t as y}from"./chunk-DP9vT-u8.js";import{n as z,t as N}from"./chunk-BaXGv2w2.js";import{$h as g3e,Af as Fn,Am as W,Ap as O,Bh as ese,C_ as qhe,Ct as Fg,Cv as y$1,Ef as EI,F_ as si,Gp as Qae,H_ as tN,If as Gj,Jg as me$1,Kd as _e,Nr as Pg,Qd as A,Qh as g,Qp as Ri,Rg as lb,Rh as ee,Sg as ise,Sh as cN,Tf as E,Tg as j,U as Cn,Wd as O$1,Yh as fde,_m as UT,ap as K,ef as Ai,ev as v,jf as G9,jg as k1,jv as z$1,kl as pu,lp as KR,mh as at,n_ as nse,nh as _3e,om as S3e,s_ as oi,sv as vt,up as Ke,vg as ie,w_ as qj,xp as Mi,xv as xp,y as Ag,yh as br}from"./main-YLS5CCA4.js";var re=()=>({updateOn:`blur`});var oe=()=>[`EN`,`DE`,`FR`,`IT`];var se=()=>[`EN`];me$1.addIcons(S3e,g3e,Qae,_3e);var ge=`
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
`;var me=`
data1 = new Map();
this.data1.set("EN", "english text");
this.data1.set("DE", "deutscher text");
this.data1.set("FR", "texte fran\xE7ais");
`;var ue=`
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
`;var de=`
reactiveData1 = new Map();
this.reactiveData1.set("EN", "english text");
this.reactiveData1.set("DE", "deutscher text");
this.reactiveData1.set("FR", "texte fran\xE7ais");

exampleForm = new FormGroup({
  sample1: new FormControl(this.reactiveData1, {
    updateOn: "blur",
    validators: [ClrMultilingualInputValidators.requiredAll()]
  })
});
`;var pe=`
<clr-multilingual-input class="clr-col-12 clr-row" clrControlClasses="clr-col-md-5" name="templateNA"
  clrSelectedLang="EN" [(ngModel)]="templateNa" [clrLanguages]="languagesNa" clrMissingPrefix="<na> ">
    <label class="clr-col-md-2">Missing Text</label>
</clr-multilingual-input>
`;var xe=`
templateNa = new Map();
languagesNa = ["EN", "DE"];

this.templateNa.set("EN", "english text");
`;var Ee=`
<clr-multilingual-input class="clr-col-12 clr-row" clrControlClasses="clr-col-md-5" name="templateNA2"
  clrSelectedLang="EN" clrFallbackLang="FR" [(ngModel)]="templateNa2" [clrLanguages]="languagesNa2" clrMissingPrefix="<na> ">
    <label class="clr-col-md-2">Missing Text hidden fallback</label>
</clr-multilingual-input>
`;var he=`
templateNa2 = new Map();
languagesNa2 = ["EN", "DE"];

this.templateNa2.set("EN", "english text");
this.templateNa2.set("FR", "texte fran\xE7ais");
`;var Ie=`
<clr-multilingual-input class="clr-col-12 clr-row" clrControlClasses="clr-col-md-5" name="iconsExample"
  clrSelectedLang="EN" [(ngModel)]="iconsData" [clrLanguages]="['EN', 'DE', 'FR', 'IT']"
  [clrLanguageIcons]="languageIconsInput" [clrLanguageIconTooltips]="languageIconTooltipsInput">
    <label class="clr-col-md-2">Language Icons</label>
</clr-multilingual-input>
`;var Te=`
<clr-multilingual-textarea class="clr-col-12 clr-row" clrControlClasses="clr-col-md-5" name="iconsTextareaExample"
  clrSelectedLang="EN" [(ngModel)]="iconsTextareaData" [clrLanguages]="['EN', 'DE', 'FR', 'IT']"
  [clrLanguageIcons]="languageIconsTextarea" [clrLanguageIconTooltips]="languageIconTooltipsTextarea" [rows]="3">
    <label class="clr-col-md-2">Language Icons Textarea</label>
</clr-multilingual-textarea>
`;var Se=`
<clr-multilingual-input class="clr-col-12 clr-row" clrControlClasses="clr-col-md-5" name="singleLanguageIconsExample"
  clrSelectedLang="EN" [(ngModel)]="singleLanguageIconsData" [clrLanguages]="['EN']"
  [clrLanguageIcons]="singleLanguageInputIcons" [clrLanguageIconTooltips]="singleLanguageInputIconTooltips">
    <label class="clr-col-md-2">Single Language Icon</label>
</clr-multilingual-input>
`;var Me=`
<clr-multilingual-textarea class="clr-col-12 clr-row" clrControlClasses="clr-col-md-5" name="singleLanguageIconsTextareaExample"
  clrSelectedLang="EN" [(ngModel)]="singleLanguageIconsTextareaData" [clrLanguages]="['EN']"
  [clrLanguageIcons]="singleLanguageTextareaIcons" [clrLanguageIconTooltips]="singleLanguageTextareaIconTooltips" [rows]="3">
    <label class="clr-col-md-2">Single Language Icon Textarea</label>
</clr-multilingual-textarea>
`;var fe=`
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
this.iconsData.set("FR", "texte fran\xE7ais");
this.iconsData.set("IT", "testo italiano");
this.iconsTextareaData.set("EN", "english text\\nsecond line");
this.iconsTextareaData.set("DE", "deutscher text\\nzweite zeile");
this.iconsTextareaData.set("FR", "texte fran\xE7ais\\ndeuxi\xE8me ligne");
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
`;var w=(()=>{class m extends N{templateExample=ge;templateTSExample=me;reactiveExample=ue;reactiveTSExample=de;naExample=pe;naTSExample=xe;na2Example=Ee;na2TSExample=he;iconsExample=Ie;iconsTextareaExample=Te;singleLanguageIconsExample=Se;singleLanguageIconsTextareaExample=Me;iconsTSExample=fe;data1=/* @__PURE__ */ new Map;data2=/* @__PURE__ */ new Map;reactiveData1=/* @__PURE__ */ new Map;reactiveData2=/* @__PURE__ */ new Map;templateNa=/* @__PURE__ */ new Map;templateNa2=/* @__PURE__ */ new Map;iconsData=/* @__PURE__ */ new Map;iconsTextareaData=/* @__PURE__ */ new Map;singleLanguageIconsData=/* @__PURE__ */ new Map([[`EN`,`english text`]]);singleLanguageIconsTextareaData=/* @__PURE__ */ new Map([[`EN`,`english text
second line`]]);languageIconsInput=/* @__PURE__ */ new Map;languageIconsTextarea=/* @__PURE__ */ new Map;languageIconTooltipsInput=/* @__PURE__ */ new Map;languageIconTooltipsTextarea=/* @__PURE__ */ new Map;singleLanguageInputIcons=/* @__PURE__ */ new Map([[`EN`,`unlink`]]);singleLanguageInputIconTooltips=/* @__PURE__ */ new Map([[`EN`,`Changed on this level`]]);singleLanguageTextareaIcons=/* @__PURE__ */ new Map([[`EN`,`link`]]);singleLanguageTextareaIconTooltips=/* @__PURE__ */ new Map([[`EN`,`Inherited to this level`]]);languagesNa=[`EN`,`DE`];languagesNa2=[`EN`,`DE`];exampleForm=new G9({sample1:new lb(this.reactiveData1,{updateOn:`blur`,validators:[Cn.requiredAll()]}),sample2:new lb(this.reactiveData2,{updateOn:`blur`,validators:[Cn.requiredAll()]})});constructor(){super(`multilingual-input`)}ngOnInit(){this.data1.set(`EN`,`english text`),this.data1.set(`DE`,`deutscher text`),this.data1.set(`FR`,`texte français`),this.data2.set(`EN`,`english text
Second line with a little more text`),this.data2.set(`DE`,`deutscher text
Zweite Zeile mit etwas mehr Text`),this.data2.set(`FR`,`texte fran\xE7ais
Deuxi\xE8me ligne avec un peu plus de texte`),this.reactiveData1.set(`EN`,`english text`),this.reactiveData1.set(`DE`,`deutscher text`),this.reactiveData1.set(`FR`,`texte français`),this.reactiveData2.set(`EN`,`english text
Second line with a little more text`),this.reactiveData2.set(`DE`,`deutscher text
Zweite Zeile mit etwas mehr Text`),this.reactiveData2.set(`FR`,`texte fran\xE7ais
Deuxi\xE8me ligne avec un peu plus de texte`),this.templateNa.set(`EN`,`english text`),this.templateNa2.set(`EN`,`english text`),this.templateNa2.set(`FR`,`texte français`),this.iconsData.set(`EN`,`english text`),this.iconsData.set(`DE`,`deutscher text`),this.iconsData.set(`FR`,`texte français`),this.iconsData.set(`IT`,`testo italiano`),this.iconsTextareaData.set(`EN`,`english text
second line`),this.iconsTextareaData.set(`DE`,`deutscher text
zweite zeile`),this.iconsTextareaData.set(`FR`,`texte fran\xE7ais
deuxi\xE8me ligne`),this.iconsTextareaData.set(`IT`,`testo italiano
seconda riga`),this.languageIconsInput.set(`DE`,`flag`),this.languageIconsInput.set(`FR`,`unlink`),this.languageIconsInput.set(`EN`,`no-access`),this.languageIconsInput.set(`IT`,`link`),this.languageIconsTextarea.set(`DE`,`flag`),this.languageIconsTextarea.set(`FR`,`unlink`),this.languageIconsTextarea.set(`EN`,`flag`),this.languageIconsTextarea.set(`IT`,`link`),this.languageIconTooltipsInput.set(`DE`,`Defined on this level`),this.languageIconTooltipsInput.set(`FR`,`Changed on this level`),this.languageIconTooltipsInput.set(`EN`,`Not defined`),this.languageIconTooltipsInput.set(`IT`,`Inherited to this level`),this.languageIconTooltipsTextarea.set(`DE`,`Defined on this level`),this.languageIconTooltipsTextarea.set(`FR`,`Changed on this level`),this.languageIconTooltipsTextarea.set(`EN`,`Defined on this level`),this.languageIconTooltipsTextarea.set(`IT`,`Inherited to this level`)}static ɵfac=function(x){return new(x||m)};static ɵcmp=O({type:m,selectors:[[`clr-multilingual-demo`]],hostVars:4,hostBindings:function(x,l){x&2&&E(`content-area`,!0)(`dox-content-panel`,!0)},features:[ee],decls:295,vars:61,consts:[[3,`title`],[1,`component-summary`],[`id`,`code-examples`],[`id`,`examples`],[1,`clr-code`],[1,`table`],[1,`left`],[1,`left`,`clr-hidden-xs-down`],[1,`clr-hidden-xs-down`],[1,`clr-hidden-sm-up`],[`clrForm`,``,3,`formGroup`],[`clrSelectedLang`,`EN`,`formControlName`,`sample1`,`clrControlClasses`,`clr-col-md-5`,`name`,`reactive1`,1,`clr-col-12`,`clr-row`],[1,`clr-col-md-2`,`clr-required-mark`],[`clrSelectedLang`,`EN`,`formControlName`,`sample2`,`clrControlClasses`,`clr-col-md-7 clr-col-7`,`name`,`reactive2`,1,`clr-col-12`,`clr-row`,3,`rows`],[1,`clr-row`],[1,`clr-col-4`],[1,`clr-col-8`],[3,`clrCode`],[`clrLanguage`,`typescript`,3,`clrCode`],[`clrForm`,``],[`clrSelectedLang`,`EN`,`clrRequiredAllMultilang`,``,`clrControlClasses`,`clr-col-md-5`,`name`,`template1`,1,`clr-col-12`,`clr-row`,3,`ngModelChange`,`ngModel`,`ngModelOptions`],[`clrSelectedLang`,`EN`,`clrRequiredAllMultilang`,``,`clrControlClasses`,`clr-col-md-7 clr-col-7`,`name`,`template2`,1,`clr-col-12`,`clr-row`,3,`ngModelChange`,`ngModel`,`rows`,`ngModelOptions`],[`clrControlClasses`,`clr-col-md-5`,`name`,`templateNA`,`clrSelectedLang`,`EN`,`clrMissingPrefix`,`<na> `,1,`clr-col-12`,`clr-row`,3,`ngModelChange`,`ngModel`,`clrLanguages`],[1,`clr-col-md-2`],[`clrControlClasses`,`clr-col-md-5`,`name`,`templateNA2`,`clrSelectedLang`,`EN`,`clrFallbackLang`,`FR`,`clrMissingPrefix`,`<na> `,1,`clr-col-12`,`clr-row`,3,`ngModelChange`,`ngModel`,`clrLanguages`],[`clrControlClasses`,`clr-col-md-5`,`name`,`iconsExample`,`clrSelectedLang`,`EN`,1,`clr-col-12`,`clr-row`,3,`ngModelChange`,`ngModel`,`clrLanguages`,`clrLanguageIcons`,`clrLanguageIconTooltips`],[`clrControlClasses`,`clr-col-md-5`,`name`,`iconsTextareaExample`,`clrSelectedLang`,`EN`,1,`clr-col-12`,`clr-row`,3,`ngModelChange`,`ngModel`,`clrLanguages`,`clrLanguageIcons`,`clrLanguageIconTooltips`,`rows`],[`clrControlClasses`,`clr-col-md-5`,`name`,`singleLanguageIconsExample`,`clrSelectedLang`,`EN`,1,`clr-col-12`,`clr-row`,3,`ngModelChange`,`ngModel`,`clrLanguages`,`clrLanguageIcons`,`clrLanguageIconTooltips`],[`clrControlClasses`,`clr-col-md-5`,`name`,`singleLanguageIconsTextareaExample`,`clrSelectedLang`,`EN`,1,`clr-col-12`,`clr-row`,3,`ngModelChange`,`ngModel`,`clrLanguages`,`clrLanguageIcons`,`clrLanguageIconTooltips`,`rows`]],template:function(x,l){x&1&&(y$1(0,`clr-doc-wrapper`,0)(1,`article`)(2,`h5`,1),ie(3,` The multilingual input/textarea fields are used to enter texts in different languages. `),v(),y$1(4,`div`,2)(5,`h3`,3),ie(6,`Code & Examples`),v(),y$1(7,`p`),ie(8,`The multilingual input/textarea components require you to use custom validators:`),v(),y$1(9,`ul`)(10,`li`),ie(11,`Reactive forms: `),y$1(12,`code`,4),ie(13,`ClrMultilingualInputValidators`),v()(),y$1(14,`li`),ie(15,`Template-driven forms: `),y$1(16,`code`,4),ie(17,`clrRequiredOneMultilang, clrRequiredAllMultilang`),v()()(),y$1(18,`h2`),ie(19,`Angular Component`),v(),y$1(20,`h3`),ie(21,`Summary of Options`),v(),y$1(22,`table`,5)(23,`thead`)(24,`tr`)(25,`th`,6),ie(26,`Parameter`),v(),y$1(27,`th`,7),ie(28,`Values`),v(),y$1(29,`th`,8),ie(30,`Default`),v(),y$1(31,`th`,6),ie(32,`Effect`),v()()(),y$1(33,`tbody`)(34,`tr`)(35,`td`,6)(36,`b`),ie(37,`value binding (ngModel or reactive)`),v(),y$1(38,`div`,9),ie(39,`Type: Map<string, string>`),v(),y$1(40,`div`,9),ie(41,`Default: null`),v()(),y$1(42,`td`,7),ie(43,`Map of language and translation`),v(),y$1(44,`td`,8),ie(45,`null`),v(),y$1(46,`td`,6),ie(47,` Value binding for control represented by a map of language as key and translation as value. `),v()(),y$1(48,`tr`)(49,`td`,6)(50,`b`),ie(51,`[clrSelectedLang]`),v(),y$1(52,`div`,9),ie(53,`Type: String`),v(),y$1(54,`div`,9),ie(55,`Default: ""`),v()(),y$1(56,`td`,7),ie(57,`Javascript String`),v(),y$1(58,`td`,8),ie(59,`""`),v(),y$1(60,`td`,6),ie(61,`Defines the currently selected language.`),v()(),y$1(62,`tr`)(63,`td`,6)(64,`b`),ie(65,`[clrControlClasses]`),v(),y$1(66,`div`,9),ie(67,`Type: String`),v(),y$1(68,`div`,9),ie(69,`Default: "clr-col-md-10"`),v()(),y$1(70,`td`,7),ie(71,`Javascript String`),v(),y$1(72,`td`,8),ie(73,`"clr-col-md-10"`),v(),y$1(74,`td`,6),ie(75,`Defines the css classes applied to the input control.`),v()(),y$1(76,`tr`)(77,`td`,6)(78,`b`),ie(79,`[clrShowSingleLanguageSelector]`),v(),y$1(80,`div`,9),ie(81,`Type: boolean`),v(),y$1(82,`div`,9),ie(83,`Default: false`),v()(),y$1(84,`td`,7),ie(85,`Javascript boolean`),v(),y$1(86,`td`,8),ie(87,`false`),v(),y$1(88,`td`,6),ie(89,`Defines whether the language selector is shown when only one language is present.`),v()(),y$1(90,`tr`)(91,`td`,6)(92,`b`),ie(93,`[clrLanguages]`),v(),y$1(94,`div`,9),ie(95,`Type: string[]`),v(),y$1(96,`div`,9),ie(97,`Default: undefined`),v()(),y$1(98,`td`,7),ie(99,`Javascript string array`),v(),y$1(100,`td`,8),ie(101,`undefined`),v(),y$1(102,`td`,6),ie(103,` Defines the languages to show in language selector independently from bound form model. `),v()(),y$1(104,`tr`)(105,`td`,6)(106,`b`),ie(107,`[clrFallbackLang]`),v(),y$1(108,`div`,9),ie(109,`Type: string`),v(),y$1(110,`div`,9),ie(111,`Default: undefined`),v()(),y$1(112,`td`,7),ie(113,`Javascript string`),v(),y$1(114,`td`,8),ie(115,`undefined`),v(),y$1(116,`td`,6),ie(117,` Defines the language to show text from when a text in a language is missing. `),y$1(118,`code`,4),ie(119,`clrMissingPrefix`),v(),ie(120,` must be defined as a prerequisite. `),v()(),y$1(121,`tr`)(122,`td`,6)(123,`b`),ie(124,`[clrMissingPrefix]`),v(),y$1(125,`div`,9),ie(126,`Type: string`),v(),y$1(127,`div`,9),ie(128,`Default: ""`),v()(),y$1(129,`td`,7),ie(130,`Javascript string`),v(),y$1(131,`td`,8),ie(132,`""`),v(),y$1(133,`td`,6),ie(134,`Defines the prefix which will be shown when a text in a language is missing.`),v()(),y$1(135,`tr`)(136,`td`,6)(137,`b`),ie(138,`[clrLanguageIcons]`),v(),y$1(139,`div`,9),ie(140,`Type: Map<string, string>`),v(),y$1(141,`div`,9),ie(142,`Default: undefined`),v()(),y$1(143,`td`,7),ie(144,`Map of language and Clarity icon shape`),v(),y$1(145,`td`,8),ie(146,`undefined`),v(),y$1(147,`td`,6),ie(148,`Optionally defines an icon per language key to render in the language selector.`),v()()()(),y$1(149,`h3`),ie(150,`Reactive forms`),v(),y$1(151,`p`),ie(152,`Validation will happen on blur`),v(),y$1(153,`form`,10)(154,`clr-multilingual-input`,11),Ai(),y$1(155,`label`,12),ie(156,`Reactive`),v(),y$1(157,`clr-control-helper`),ie(158,`Helper text`),v(),y$1(159,`clr-control-error`),ie(160,`Please translate in every language!`),v()(),y$1(161,`clr-multilingual-textarea`,13),Ai(),y$1(162,`label`,12),ie(163,`Reactive`),v(),y$1(164,`clr-control-helper`),ie(165,`Helper text`),v(),y$1(166,`clr-control-error`),ie(167,`Please translate in every language!`),v()(),y$1(168,`h4`),ie(169,`Output texts`),v(),y$1(170,`div`,14)(171,`div`,15)(172,`b`),ie(173,`Input`),v(),j(174,`br`),ie(175),j(176,`br`),ie(177),j(178,`br`),ie(179),v(),y$1(180,`div`,16)(181,`b`),ie(182,`Textarea`),v(),j(183,`br`),ie(184),j(185,`br`),ie(186),j(187,`br`),ie(188),v()()(),j(189,`clr-code-snippet`,17)(190,`clr-code-snippet`,18),y$1(191,`h3`),ie(192,`Template driven`),v(),y$1(193,`p`),ie(194,`Validation will happen on blur`),v(),y$1(195,`form`,19)(196,`clr-multilingual-input`,20),Ai(),si(`ngModelChange`,function(i){return Mi(l.data1,i)||(l.data1=i),i}),y$1(197,`label`,12),ie(198,`Template`),v(),y$1(199,`clr-control-error`),ie(200,`Please translate in every language!`),v(),y$1(201,`clr-control-helper`),ie(202,`Helper text`),v()(),y$1(203,`clr-multilingual-textarea`,21),Ai(),si(`ngModelChange`,function(i){return Mi(l.data2,i)||(l.data2=i),i}),y$1(204,`label`,12),ie(205,`Template`),v(),y$1(206,`clr-control-error`),ie(207,`Please translate in every language!`),v(),y$1(208,`clr-control-helper`),ie(209,`Helper text`),v()(),y$1(210,`h4`),ie(211,`Output texts`),v(),y$1(212,`div`,14)(213,`div`,15)(214,`b`),ie(215,`Input`),v(),j(216,`br`),ie(217),j(218,`br`),ie(219),j(220,`br`),ie(221),v(),y$1(222,`div`,16)(223,`b`),ie(224,`Textarea`),v(),j(225,`br`),ie(226),j(227,`br`),ie(228),j(229,`br`),ie(230),v()(),y$1(231,`h4`),ie(232,`Output texts`),v()(),j(233,`clr-code-snippet`,17)(234,`clr-code-snippet`,18),y$1(235,`h3`),ie(236,`Missing texts handling`),v(),y$1(237,`p`),ie(238,` To not only show an empty string for missing texts in a given language, the component provides the possibility to define a prefix for missing texts with a fallback logic to show the text of another language. `),v(),y$1(239,`p`),ie(240,`Fallback text logic:`),v(),y$1(241,`ul`)(242,`li`),ie(243,`Text from fallback language (`),y$1(244,`code`,4),ie(245,`clrFallbackLang`),v(),ie(246,`)`),v(),y$1(247,`li`),ie(248,` Text of first shown (defined in `),y$1(249,`code`,4),ie(250,`clrLanguages`),v(),ie(251,` if present) non-empty language ordered by language `),v(),y$1(252,`li`),ie(253,` Text of first hidden (not defined in `),y$1(254,`code`,4),ie(255,`clrLanguages`),v(),ie(256,` if present) non-empty language ordered by language `),v()(),y$1(257,`form`,19)(258,`clr-multilingual-input`,22),Ai(),si(`ngModelChange`,function(i){return Mi(l.templateNa,i)||(l.templateNa=i),i}),y$1(259,`label`,23),ie(260,`Missing Text`),v()(),j(261,`clr-code-snippet`,17)(262,`clr-code-snippet`,18),y$1(263,`clr-multilingual-input`,24),Ai(),si(`ngModelChange`,function(i){return Mi(l.templateNa2,i)||(l.templateNa2=i),i}),y$1(264,`label`,23),ie(265,`Missing Text hidden fallback`),v()(),j(266,`clr-code-snippet`,17)(267,`clr-code-snippet`,18),v(),y$1(268,`h3`),ie(269,`Language icon support`),v(),y$1(270,`p`),ie(271,` You can optionally provide `),y$1(272,`code`,4),ie(273,`clrLanguageIcons`),v(),ie(274,` to render icons per language in the selector. `),v(),y$1(275,`p`),ie(276,` If only one language is configured and an icon exists for that language, the selector renders as a non-clickable icon-only status indicator. `),v(),y$1(277,`form`,19)(278,`clr-multilingual-input`,25),Ai(),si(`ngModelChange`,function(i){return Mi(l.iconsData,i)||(l.iconsData=i),i}),y$1(279,`label`,23),ie(280,`Language Icons`),v()(),y$1(281,`clr-multilingual-textarea`,26),Ai(),si(`ngModelChange`,function(i){return Mi(l.iconsTextareaData,i)||(l.iconsTextareaData=i),i}),y$1(282,`label`,23),ie(283,`Language Icons Textarea`),v()(),y$1(284,`clr-multilingual-input`,27),Ai(),si(`ngModelChange`,function(i){return Mi(l.singleLanguageIconsData,i)||(l.singleLanguageIconsData=i),i}),y$1(285,`label`,23),ie(286,`Single Language Icon`),v()(),y$1(287,`clr-multilingual-textarea`,28),Ai(),si(`ngModelChange`,function(i){return Mi(l.singleLanguageIconsTextareaData,i)||(l.singleLanguageIconsTextareaData=i),i}),y$1(288,`label`,23),ie(289,`Single Language Icon Textarea`),v()()(),j(290,`clr-code-snippet`,17)(291,`clr-code-snippet`,17)(292,`clr-code-snippet`,18)(293,`clr-code-snippet`,17)(294,`clr-code-snippet`,17),v()()()),x&2&&(A(`title`,l.title),g(153),A(`formGroup`,l.exampleForm),g(),Ri(),g(7),A(`rows`,3),Ri(),g(14),vt(` EN: `,l.exampleForm.get(`sample1`).value.get(`EN`)),g(2),vt(` DE: `,l.exampleForm.get(`sample1`).value.get(`DE`)),g(2),vt(` FR: `,l.exampleForm.get(`sample1`).value.get(`FR`),` `),g(5),vt(` EN: `,l.exampleForm.get(`sample2`).value.get(`EN`)),g(2),vt(` DE: `,l.exampleForm.get(`sample2`).value.get(`DE`)),g(2),vt(` FR: `,l.exampleForm.get(`sample2`).value.get(`FR`),` `),g(),A(`clrCode`,l.reactiveExample),g(),A(`clrCode`,l.reactiveTSExample),g(6),oi(`ngModel`,l.data1),A(`ngModelOptions`,UT(55,re)),Ri(),g(7),oi(`ngModel`,l.data2),A(`rows`,3)(`ngModelOptions`,UT(56,re)),Ri(),g(14),vt(` EN: `,l.data1.get(`EN`)),g(2),vt(` DE: `,l.data1.get(`DE`)),g(2),vt(` FR: `,l.data1.get(`FR`),` `),g(5),vt(` EN: `,l.data2.get(`EN`)),g(2),vt(` DE: `,l.data2.get(`DE`)),g(2),vt(` FR: `,l.data2.get(`FR`),` `),g(3),A(`clrCode`,l.templateExample),g(),A(`clrCode`,l.templateTSExample),g(24),oi(`ngModel`,l.templateNa),A(`clrLanguages`,l.languagesNa),Ri(),g(3),A(`clrCode`,l.naExample),g(),A(`clrCode`,l.naTSExample),g(),oi(`ngModel`,l.templateNa2),A(`clrLanguages`,l.languagesNa2),Ri(),g(3),A(`clrCode`,l.na2Example),g(),A(`clrCode`,l.na2TSExample),g(11),oi(`ngModel`,l.iconsData),A(`clrLanguages`,UT(57,oe))(`clrLanguageIcons`,l.languageIconsInput)(`clrLanguageIconTooltips`,l.languageIconTooltipsInput),Ri(),g(3),oi(`ngModel`,l.iconsTextareaData),A(`clrLanguages`,UT(58,oe))(`clrLanguageIcons`,l.languageIconsTextarea)(`clrLanguageIconTooltips`,l.languageIconTooltipsTextarea)(`rows`,3),Ri(),g(3),oi(`ngModel`,l.singleLanguageIconsData),A(`clrLanguages`,UT(59,se))(`clrLanguageIcons`,l.singleLanguageInputIcons)(`clrLanguageIconTooltips`,l.singleLanguageInputIconTooltips),Ri(),g(3),oi(`ngModel`,l.singleLanguageIconsTextareaData),A(`clrLanguages`,UT(60,se))(`clrLanguageIcons`,l.singleLanguageTextareaIcons)(`clrLanguageIconTooltips`,l.singleLanguageTextareaIconTooltips)(`rows`,3),Ri(),g(3),A(`clrCode`,l.iconsExample),g(),A(`clrCode`,l.iconsTextareaExample),g(),A(`clrCode`,l.iconsTSExample),g(),A(`clrCode`,l.singleLanguageIconsExample),g(),A(`clrCode`,l.singleLanguageIconsTextareaExample))},dependencies:[z,Fn,nse,br,ese,k1,KR,at,Ke,Gj,qj,fde,ise,tN,cN,Pg,pu,Fg,O$1,Ag,K,qhe,EI,_e,y],encapsulation:2,changeDetection:1})}return m})();var Ve=(()=>{class m{static ɵfac=function(x){return new(x||m)};static ɵmod=W({type:m});static ɵinj=z$1({imports:[K,Fn,ise,qhe,EI,_e,y,xp.forChild([{path:``,component:w}]),w]})}return m})();export{Ve as MultilingualInputDemoModule};