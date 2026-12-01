import{t as y$1}from"./chunk-CxA_nYCv.js";import{n as z,t as N}from"./chunk-C_zQDxQv.js";import{$f as II,$g as me$1,$h as ee,B_ as ri,Ev as y$2,F_ as r3e,Fv as zoe,H as Cn,Hm as Woe,If as E,Ig as j,Jd as $,Kd as _e,Kg as l3e,M_ as qR,Nr as Pg,Ol as pu,Om as Uoe,Qm as Xe,St as Fg,Tp as Lp,Up as O,Vf as Fj,Wd as O$1,Yd as $9,Zd as $R,Zp as Pj,am as R1,b_ as oi,c_ as nN,d_ as nde,dm as Ri,dp as K,ff as B,hh as Zn,ig as f,iv as u3e,jg as ie$1,lf as Ai,lv as v,n_ as mr,nf as A,u_ as nb,v as Ag,x_ as ot,yg as gt,yh as _i,zf as FT,zp as Nhe}from"./main-EW45R455.js";var ie=()=>({updateOn:`blur`});var re=()=>[`EN`,`DE`,`FR`,`IT`];var oe=()=>[`EN`];me$1.addIcons(u3e,r3e,l3e);var se=`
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
`;var ge=`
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
`;var ue=`
<clr-multilingual-input class="clr-col-12 clr-row" clrControlClasses="clr-col-md-5" name="templateNA"
  clrSelectedLang="EN" [(ngModel)]="templateNa" [clrLanguages]="languagesNa" clrMissingPrefix="<na> ">
    <label class="clr-col-md-2">Missing Text</label>
</clr-multilingual-input>
`;var pe=`
templateNa = new Map();
languagesNa = ["EN", "DE"];

this.templateNa.set("EN", "english text");
`;var Ee=`
<clr-multilingual-input class="clr-col-12 clr-row" clrControlClasses="clr-col-md-5" name="templateNA2"
  clrSelectedLang="EN" clrFallbackLang="FR" [(ngModel)]="templateNa2" [clrLanguages]="languagesNa2" clrMissingPrefix="<na> ">
    <label class="clr-col-md-2">Missing Text hidden fallback</label>
</clr-multilingual-input>
`;var xe=`
templateNa2 = new Map();
languagesNa2 = ["EN", "DE"];

this.templateNa2.set("EN", "english text");
this.templateNa2.set("FR", "texte fran\xE7ais");
`;var he=`
<clr-multilingual-input class="clr-col-12 clr-row" clrControlClasses="clr-col-md-5" name="iconsExample"
  clrSelectedLang="EN" [(ngModel)]="iconsData" [clrLanguages]="['EN', 'DE', 'FR', 'IT']" [clrLanguageIcons]="languageIcons">
    <label class="clr-col-md-2">Language Icons</label>
</clr-multilingual-input>
`;var Se=`
<clr-multilingual-textarea class="clr-col-12 clr-row" clrControlClasses="clr-col-md-5" name="iconsTextareaExample"
  clrSelectedLang="EN" [(ngModel)]="iconsTextareaData" [clrLanguages]="['EN', 'DE', 'FR', 'IT']" [clrLanguageIcons]="languageIcons" [rows]="3">
    <label class="clr-col-md-2">Language Icons Textarea</label>
</clr-multilingual-textarea>
`;var Me=`
<clr-multilingual-input class="clr-col-12 clr-row" clrControlClasses="clr-col-md-5" name="singleLanguageIconsExample"
  clrSelectedLang="EN" [(ngModel)]="singleLanguageIconsData" [clrLanguages]="['EN']" [clrLanguageIcons]="singleLanguageIcons">
    <label class="clr-col-md-2">Single Language Icon</label>
</clr-multilingual-input>
`;var fe=`
<clr-multilingual-textarea class="clr-col-12 clr-row" clrControlClasses="clr-col-md-5" name="singleLanguageIconsTextareaExample"
  clrSelectedLang="EN" [(ngModel)]="singleLanguageIconsTextareaData" [clrLanguages]="['EN']" [clrLanguageIcons]="singleLanguageIcons" [rows]="3">
    <label class="clr-col-md-2">Single Language Icon Textarea</label>
</clr-multilingual-textarea>
`;var Ce=`
iconsData = new Map();
iconsTextareaData = new Map();
languageIcons = new Map<string, string>();
singleLanguageIconsData = new Map();
singleLanguageIconsTextareaData = new Map();
singleLanguageIcons = new Map<string, string>();

this.iconsData.set("EN", "english text");
this.iconsData.set("DE", "deutscher text");
this.iconsData.set("FR", "texte fran\xE7ais");
this.iconsData.set("IT", "testo italiano");
this.iconsTextareaData.set("EN", "english text\\nsecond line");
this.iconsTextareaData.set("DE", "deutscher text\\nzweite zeile");
this.iconsTextareaData.set("FR", "texte fran\xE7ais\\ndeuxi\xE8me ligne");
this.iconsTextareaData.set("IT", "testo italiano\\nseconda riga");
this.languageIcons.set("DE", "link");
this.languageIcons.set("FR", "flag");
this.languageIcons.set("EN", "unlink");
this.languageIcons.set("IT", "link");
this.singleLanguageIconsData.set("EN", "english text");
this.singleLanguageIconsTextareaData.set("EN", "english text\\nsecond line");
this.singleLanguageIcons.set("EN", "unlink");
`;var y=(()=>{class g extends N{templateExample=se;templateTSExample=me;reactiveExample=ge;reactiveTSExample=de;naExample=ue;naTSExample=pe;na2Example=Ee;na2TSExample=xe;iconsExample=he;iconsTextareaExample=Se;singleLanguageIconsExample=Me;singleLanguageIconsTextareaExample=fe;iconsTSExample=Ce;data1=/* @__PURE__ */ new Map;data2=/* @__PURE__ */ new Map;reactiveData1=/* @__PURE__ */ new Map;reactiveData2=/* @__PURE__ */ new Map;templateNa=/* @__PURE__ */ new Map;templateNa2=/* @__PURE__ */ new Map;iconsData=/* @__PURE__ */ new Map;iconsTextareaData=/* @__PURE__ */ new Map;singleLanguageIconsData=/* @__PURE__ */ new Map([[`EN`,`english text`]]);singleLanguageIconsTextareaData=/* @__PURE__ */ new Map([[`EN`,`english text
second line`]]);languageIcons=/* @__PURE__ */ new Map;singleLanguageIcons=/* @__PURE__ */ new Map([[`EN`,`link`]]);languagesNa=[`EN`,`DE`];languagesNa2=[`EN`,`DE`];exampleForm=new $9({sample1:new nb(this.reactiveData1,{updateOn:`blur`,validators:[Cn.requiredAll()]}),sample2:new nb(this.reactiveData2,{updateOn:`blur`,validators:[Cn.requiredAll()]})});constructor(){super(`multilingual-input`)}ngOnInit(){this.data1.set(`EN`,`english text`),this.data1.set(`DE`,`deutscher text`),this.data1.set(`FR`,`texte français`),this.data2.set(`EN`,`english text
Second line with a little more text`),this.data2.set(`DE`,`deutscher text
Zweite Zeile mit etwas mehr Text`),this.data2.set(`FR`,`texte fran\xE7ais
Deuxi\xE8me ligne avec un peu plus de texte`),this.reactiveData1.set(`EN`,`english text`),this.reactiveData1.set(`DE`,`deutscher text`),this.reactiveData1.set(`FR`,`texte français`),this.reactiveData2.set(`EN`,`english text
Second line with a little more text`),this.reactiveData2.set(`DE`,`deutscher text
Zweite Zeile mit etwas mehr Text`),this.reactiveData2.set(`FR`,`texte fran\xE7ais
Deuxi\xE8me ligne avec un peu plus de texte`),this.templateNa.set(`EN`,`english text`),this.templateNa2.set(`EN`,`english text`),this.templateNa2.set(`FR`,`texte français`),this.iconsData.set(`EN`,`english text`),this.iconsData.set(`DE`,`deutscher text`),this.iconsData.set(`FR`,`texte français`),this.iconsData.set(`IT`,`testo italiano`),this.iconsTextareaData.set(`EN`,`english text
second line`),this.iconsTextareaData.set(`DE`,`deutscher text
zweite zeile`),this.iconsTextareaData.set(`FR`,`texte fran\xE7ais
deuxi\xE8me ligne`),this.iconsTextareaData.set(`IT`,`testo italiano
seconda riga`),this.languageIcons.set(`DE`,`link`),this.languageIcons.set(`FR`,`flag`),this.languageIcons.set(`EN`,`unlink`),this.languageIcons.set(`IT`,`link`)}static ɵfac=function(E){return new(E||g)};static ɵcmp=O({type:g,selectors:[[`clr-multilingual-demo`]],hostVars:4,hostBindings:function(E$1,n){E$1&2&&E(`content-area`,!0)(`dox-content-panel`,!0)},features:[ee],decls:295,vars:57,consts:[[3,`title`],[1,`component-summary`],[`id`,`code-examples`],[`id`,`examples`],[1,`clr-code`],[1,`table`],[1,`left`],[1,`left`,`clr-hidden-xs-down`],[1,`clr-hidden-xs-down`],[1,`clr-hidden-sm-up`],[`clrForm`,``,3,`formGroup`],[`clrSelectedLang`,`EN`,`formControlName`,`sample1`,`clrControlClasses`,`clr-col-md-5`,`name`,`reactive1`,1,`clr-col-12`,`clr-row`],[1,`clr-col-md-2`,`clr-required-mark`],[`clrSelectedLang`,`EN`,`formControlName`,`sample2`,`clrControlClasses`,`clr-col-md-7 clr-col-7`,`name`,`reactive2`,1,`clr-col-12`,`clr-row`,3,`rows`],[1,`clr-row`],[1,`clr-col-4`],[1,`clr-col-8`],[3,`clrCode`],[`clrLanguage`,`typescript`,3,`clrCode`],[`clrForm`,``],[`clrSelectedLang`,`EN`,`clrRequiredAllMultilang`,``,`clrControlClasses`,`clr-col-md-5`,`name`,`template1`,1,`clr-col-12`,`clr-row`,3,`ngModelChange`,`ngModel`,`ngModelOptions`],[`clrSelectedLang`,`EN`,`clrRequiredAllMultilang`,``,`clrControlClasses`,`clr-col-md-7 clr-col-7`,`name`,`template2`,1,`clr-col-12`,`clr-row`,3,`ngModelChange`,`ngModel`,`rows`,`ngModelOptions`],[`clrControlClasses`,`clr-col-md-5`,`name`,`templateNA`,`clrSelectedLang`,`EN`,`clrMissingPrefix`,`<na> `,1,`clr-col-12`,`clr-row`,3,`ngModelChange`,`ngModel`,`clrLanguages`],[1,`clr-col-md-2`],[`clrControlClasses`,`clr-col-md-5`,`name`,`templateNA2`,`clrSelectedLang`,`EN`,`clrFallbackLang`,`FR`,`clrMissingPrefix`,`<na> `,1,`clr-col-12`,`clr-row`,3,`ngModelChange`,`ngModel`,`clrLanguages`],[`clrControlClasses`,`clr-col-md-5`,`name`,`iconsExample`,`clrSelectedLang`,`EN`,1,`clr-col-12`,`clr-row`,3,`ngModelChange`,`ngModel`,`clrLanguages`,`clrLanguageIcons`],[`clrControlClasses`,`clr-col-md-5`,`name`,`iconsTextareaExample`,`clrSelectedLang`,`EN`,1,`clr-col-12`,`clr-row`,3,`ngModelChange`,`ngModel`,`clrLanguages`,`clrLanguageIcons`,`rows`],[`clrControlClasses`,`clr-col-md-5`,`name`,`singleLanguageIconsExample`,`clrSelectedLang`,`EN`,1,`clr-col-12`,`clr-row`,3,`ngModelChange`,`ngModel`,`clrLanguages`,`clrLanguageIcons`],[`clrControlClasses`,`clr-col-md-5`,`name`,`singleLanguageIconsTextareaExample`,`clrSelectedLang`,`EN`,1,`clr-col-12`,`clr-row`,3,`ngModelChange`,`ngModel`,`clrLanguages`,`clrLanguageIcons`,`rows`]],template:function(E,n){E&1&&(y$2(0,`clr-doc-wrapper`,0)(1,`article`)(2,`h5`,1),ie$1(3,` The multilingual input/textarea fields are used to enter texts in different languages. `),v(),y$2(4,`div`,2)(5,`h3`,3),ie$1(6,`Code & Examples`),v(),y$2(7,`p`),ie$1(8,`The multilingual input/textarea components require you to use custom validators:`),v(),y$2(9,`ul`)(10,`li`),ie$1(11,`Reactive forms: `),y$2(12,`code`,4),ie$1(13,`ClrMultilingualInputValidators`),v()(),y$2(14,`li`),ie$1(15,`Template-driven forms: `),y$2(16,`code`,4),ie$1(17,`clrRequiredOneMultilang, clrRequiredAllMultilang`),v()()(),y$2(18,`h2`),ie$1(19,`Angular Component`),v(),y$2(20,`h3`),ie$1(21,`Summary of Options`),v(),y$2(22,`table`,5)(23,`thead`)(24,`tr`)(25,`th`,6),ie$1(26,`Parameter`),v(),y$2(27,`th`,7),ie$1(28,`Values`),v(),y$2(29,`th`,8),ie$1(30,`Default`),v(),y$2(31,`th`,6),ie$1(32,`Effect`),v()()(),y$2(33,`tbody`)(34,`tr`)(35,`td`,6)(36,`b`),ie$1(37,`value binding (ngModel or reactive)`),v(),y$2(38,`div`,9),ie$1(39,`Type: Map<string, string>`),v(),y$2(40,`div`,9),ie$1(41,`Default: null`),v()(),y$2(42,`td`,7),ie$1(43,`Map of language and translation`),v(),y$2(44,`td`,8),ie$1(45,`null`),v(),y$2(46,`td`,6),ie$1(47,` Value binding for control represented by a map of language as key and translation as value. `),v()(),y$2(48,`tr`)(49,`td`,6)(50,`b`),ie$1(51,`[clrSelectedLang]`),v(),y$2(52,`div`,9),ie$1(53,`Type: String`),v(),y$2(54,`div`,9),ie$1(55,`Default: ""`),v()(),y$2(56,`td`,7),ie$1(57,`Javascript String`),v(),y$2(58,`td`,8),ie$1(59,`""`),v(),y$2(60,`td`,6),ie$1(61,`Defines the currently selected language.`),v()(),y$2(62,`tr`)(63,`td`,6)(64,`b`),ie$1(65,`[clrControlClasses]`),v(),y$2(66,`div`,9),ie$1(67,`Type: String`),v(),y$2(68,`div`,9),ie$1(69,`Default: "clr-col-md-10"`),v()(),y$2(70,`td`,7),ie$1(71,`Javascript String`),v(),y$2(72,`td`,8),ie$1(73,`"clr-col-md-10"`),v(),y$2(74,`td`,6),ie$1(75,`Defines the css classes applied to the input control.`),v()(),y$2(76,`tr`)(77,`td`,6)(78,`b`),ie$1(79,`[clrShowSingleLanguageSelector]`),v(),y$2(80,`div`,9),ie$1(81,`Type: boolean`),v(),y$2(82,`div`,9),ie$1(83,`Default: false`),v()(),y$2(84,`td`,7),ie$1(85,`Javascript boolean`),v(),y$2(86,`td`,8),ie$1(87,`false`),v(),y$2(88,`td`,6),ie$1(89,`Defines whether the language selector is shown when only one language is present.`),v()(),y$2(90,`tr`)(91,`td`,6)(92,`b`),ie$1(93,`[clrLanguages]`),v(),y$2(94,`div`,9),ie$1(95,`Type: string[]`),v(),y$2(96,`div`,9),ie$1(97,`Default: undefined`),v()(),y$2(98,`td`,7),ie$1(99,`Javascript string array`),v(),y$2(100,`td`,8),ie$1(101,`undefined`),v(),y$2(102,`td`,6),ie$1(103,` Defines the languages to show in language selector independently from bound form model. `),v()(),y$2(104,`tr`)(105,`td`,6)(106,`b`),ie$1(107,`[clrFallbackLang]`),v(),y$2(108,`div`,9),ie$1(109,`Type: string`),v(),y$2(110,`div`,9),ie$1(111,`Default: undefined`),v()(),y$2(112,`td`,7),ie$1(113,`Javascript string`),v(),y$2(114,`td`,8),ie$1(115,`undefined`),v(),y$2(116,`td`,6),ie$1(117,` Defines the language to show text from when a text in a language is missing. `),y$2(118,`code`,4),ie$1(119,`clrMissingPrefix`),v(),ie$1(120,` must be defined as a prerequisite. `),v()(),y$2(121,`tr`)(122,`td`,6)(123,`b`),ie$1(124,`[clrMissingPrefix]`),v(),y$2(125,`div`,9),ie$1(126,`Type: string`),v(),y$2(127,`div`,9),ie$1(128,`Default: ""`),v()(),y$2(129,`td`,7),ie$1(130,`Javascript string`),v(),y$2(131,`td`,8),ie$1(132,`""`),v(),y$2(133,`td`,6),ie$1(134,`Defines the prefix which will be shown when a text in a language is missing.`),v()(),y$2(135,`tr`)(136,`td`,6)(137,`b`),ie$1(138,`[clrLanguageIcons]`),v(),y$2(139,`div`,9),ie$1(140,`Type: Map<string, string>`),v(),y$2(141,`div`,9),ie$1(142,`Default: undefined`),v()(),y$2(143,`td`,7),ie$1(144,`Map of language and Clarity icon shape`),v(),y$2(145,`td`,8),ie$1(146,`undefined`),v(),y$2(147,`td`,6),ie$1(148,`Optionally defines an icon per language key to render in the language selector.`),v()()()(),y$2(149,`h3`),ie$1(150,`Reactive forms`),v(),y$2(151,`p`),ie$1(152,`Validation will happen on blur`),v(),y$2(153,`form`,10)(154,`clr-multilingual-input`,11),Ai(),y$2(155,`label`,12),ie$1(156,`Reactive`),v(),y$2(157,`clr-control-helper`),ie$1(158,`Helper text`),v(),y$2(159,`clr-control-error`),ie$1(160,`Please translate in every language!`),v()(),y$2(161,`clr-multilingual-textarea`,13),Ai(),y$2(162,`label`,12),ie$1(163,`Reactive`),v(),y$2(164,`clr-control-helper`),ie$1(165,`Helper text`),v(),y$2(166,`clr-control-error`),ie$1(167,`Please translate in every language!`),v()(),y$2(168,`h4`),ie$1(169,`Output texts`),v(),y$2(170,`div`,14)(171,`div`,15)(172,`b`),ie$1(173,`Input`),v(),j(174,`br`),ie$1(175),j(176,`br`),ie$1(177),j(178,`br`),ie$1(179),v(),y$2(180,`div`,16)(181,`b`),ie$1(182,`Textarea`),v(),j(183,`br`),ie$1(184),j(185,`br`),ie$1(186),j(187,`br`),ie$1(188),v()()(),j(189,`clr-code-snippet`,17)(190,`clr-code-snippet`,18),y$2(191,`h3`),ie$1(192,`Template driven`),v(),y$2(193,`p`),ie$1(194,`Validation will happen on blur`),v(),y$2(195,`form`,19)(196,`clr-multilingual-input`,20),Ai(),oi(`ngModelChange`,function(i){return _i(n.data1,i)||(n.data1=i),i}),y$2(197,`label`,12),ie$1(198,`Template`),v(),y$2(199,`clr-control-error`),ie$1(200,`Please translate in every language!`),v(),y$2(201,`clr-control-helper`),ie$1(202,`Helper text`),v()(),y$2(203,`clr-multilingual-textarea`,21),Ai(),oi(`ngModelChange`,function(i){return _i(n.data2,i)||(n.data2=i),i}),y$2(204,`label`,12),ie$1(205,`Template`),v(),y$2(206,`clr-control-error`),ie$1(207,`Please translate in every language!`),v(),y$2(208,`clr-control-helper`),ie$1(209,`Helper text`),v()(),y$2(210,`h4`),ie$1(211,`Output texts`),v(),y$2(212,`div`,14)(213,`div`,15)(214,`b`),ie$1(215,`Input`),v(),j(216,`br`),ie$1(217),j(218,`br`),ie$1(219),j(220,`br`),ie$1(221),v(),y$2(222,`div`,16)(223,`b`),ie$1(224,`Textarea`),v(),j(225,`br`),ie$1(226),j(227,`br`),ie$1(228),j(229,`br`),ie$1(230),v()(),y$2(231,`h4`),ie$1(232,`Output texts`),v()(),j(233,`clr-code-snippet`,17)(234,`clr-code-snippet`,18),y$2(235,`h3`),ie$1(236,`Missing texts handling`),v(),y$2(237,`p`),ie$1(238,` To not only show an empty string for missing texts in a given language, the component provides the possibility to define a prefix for missing texts with a fallback logic to show the text of another language. `),v(),y$2(239,`p`),ie$1(240,`Fallback text logic:`),v(),y$2(241,`ul`)(242,`li`),ie$1(243,`Text from fallback language (`),y$2(244,`code`,4),ie$1(245,`clrFallbackLang`),v(),ie$1(246,`)`),v(),y$2(247,`li`),ie$1(248,` Text of first shown (defined in `),y$2(249,`code`,4),ie$1(250,`clrLanguages`),v(),ie$1(251,` if present) non-empty language ordered by language `),v(),y$2(252,`li`),ie$1(253,` Text of first hidden (not defined in `),y$2(254,`code`,4),ie$1(255,`clrLanguages`),v(),ie$1(256,` if present) non-empty language ordered by language `),v()(),y$2(257,`form`,19)(258,`clr-multilingual-input`,22),Ai(),oi(`ngModelChange`,function(i){return _i(n.templateNa,i)||(n.templateNa=i),i}),y$2(259,`label`,23),ie$1(260,`Missing Text`),v()(),j(261,`clr-code-snippet`,17)(262,`clr-code-snippet`,18),y$2(263,`clr-multilingual-input`,24),Ai(),oi(`ngModelChange`,function(i){return _i(n.templateNa2,i)||(n.templateNa2=i),i}),y$2(264,`label`,23),ie$1(265,`Missing Text hidden fallback`),v()(),j(266,`clr-code-snippet`,17)(267,`clr-code-snippet`,18),v(),y$2(268,`h3`),ie$1(269,`Language icon support`),v(),y$2(270,`p`),ie$1(271,` You can optionally provide `),y$2(272,`code`,4),ie$1(273,`clrLanguageIcons`),v(),ie$1(274,` to render icons per language in the selector. `),v(),y$2(275,`p`),ie$1(276,` If only one language is configured and an icon exists for that language, the selector renders as a non-clickable icon-only status indicator. `),v(),y$2(277,`form`,19)(278,`clr-multilingual-input`,25),Ai(),oi(`ngModelChange`,function(i){return _i(n.iconsData,i)||(n.iconsData=i),i}),y$2(279,`label`,23),ie$1(280,`Language Icons`),v()(),y$2(281,`clr-multilingual-textarea`,26),Ai(),oi(`ngModelChange`,function(i){return _i(n.iconsTextareaData,i)||(n.iconsTextareaData=i),i}),y$2(282,`label`,23),ie$1(283,`Language Icons Textarea`),v()(),y$2(284,`clr-multilingual-input`,27),Ai(),oi(`ngModelChange`,function(i){return _i(n.singleLanguageIconsData,i)||(n.singleLanguageIconsData=i),i}),y$2(285,`label`,23),ie$1(286,`Single Language Icon`),v()(),y$2(287,`clr-multilingual-textarea`,28),Ai(),oi(`ngModelChange`,function(i){return _i(n.singleLanguageIconsTextareaData,i)||(n.singleLanguageIconsTextareaData=i),i}),y$2(288,`label`,23),ie$1(289,`Single Language Icon Textarea`),v()()(),j(290,`clr-code-snippet`,17)(291,`clr-code-snippet`,17)(292,`clr-code-snippet`,18)(293,`clr-code-snippet`,17)(294,`clr-code-snippet`,17),v()()()),E&2&&(A(`title`,n.title),f(153),A(`formGroup`,n.exampleForm),f(),Ri(),f(7),A(`rows`,3),Ri(),f(14),gt(` EN: `,n.exampleForm.get(`sample1`).value.get(`EN`)),f(2),gt(` DE: `,n.exampleForm.get(`sample1`).value.get(`DE`)),f(2),gt(` FR: `,n.exampleForm.get(`sample1`).value.get(`FR`),` `),f(5),gt(` EN: `,n.exampleForm.get(`sample2`).value.get(`EN`)),f(2),gt(` DE: `,n.exampleForm.get(`sample2`).value.get(`DE`)),f(2),gt(` FR: `,n.exampleForm.get(`sample2`).value.get(`FR`),` `),f(),A(`clrCode`,n.reactiveExample),f(),A(`clrCode`,n.reactiveTSExample),f(6),ri(`ngModel`,n.data1),A(`ngModelOptions`,FT(51,ie)),Ri(),f(7),ri(`ngModel`,n.data2),A(`rows`,3)(`ngModelOptions`,FT(52,ie)),Ri(),f(14),gt(` EN: `,n.data1.get(`EN`)),f(2),gt(` DE: `,n.data1.get(`DE`)),f(2),gt(` FR: `,n.data1.get(`FR`),` `),f(5),gt(` EN: `,n.data2.get(`EN`)),f(2),gt(` DE: `,n.data2.get(`DE`)),f(2),gt(` FR: `,n.data2.get(`FR`),` `),f(3),A(`clrCode`,n.templateExample),f(),A(`clrCode`,n.templateTSExample),f(24),ri(`ngModel`,n.templateNa),A(`clrLanguages`,n.languagesNa),Ri(),f(3),A(`clrCode`,n.naExample),f(),A(`clrCode`,n.naTSExample),f(),ri(`ngModel`,n.templateNa2),A(`clrLanguages`,n.languagesNa2),Ri(),f(3),A(`clrCode`,n.na2Example),f(),A(`clrCode`,n.na2TSExample),f(11),ri(`ngModel`,n.iconsData),A(`clrLanguages`,FT(53,re))(`clrLanguageIcons`,n.languageIcons),Ri(),f(3),ri(`ngModel`,n.iconsTextareaData),A(`clrLanguages`,FT(54,re))(`clrLanguageIcons`,n.languageIcons)(`rows`,3),Ri(),f(3),ri(`ngModel`,n.singleLanguageIconsData),A(`clrLanguages`,FT(55,oe))(`clrLanguageIcons`,n.singleLanguageIcons),Ri(),f(3),ri(`ngModel`,n.singleLanguageIconsTextareaData),A(`clrLanguages`,FT(56,oe))(`clrLanguageIcons`,n.singleLanguageIcons)(`rows`,3),Ri(),f(3),A(`clrCode`,n.iconsExample),f(),A(`clrCode`,n.iconsTextareaExample),f(),A(`clrCode`,n.iconsTSExample),f(),A(`clrCode`,n.singleLanguageIconsExample),f(),A(`clrCode`,n.singleLanguageIconsTextareaExample))},dependencies:[z,Zn,Uoe,mr,zoe,R1,$R,ot,Xe,Pj,Fj,nde,Woe,qR,nN,Pg,pu,Fg,O$1,Ag,K,Nhe,II,_e,y$1],encapsulation:2,changeDetection:1})}return g})();var Ge=(()=>{class g{static ɵfac=function(E){return new(E||g)};static ɵmod=$({type:g});static ɵinj=B({imports:[K,Zn,Woe,Nhe,II,_e,y$1,Lp.forChild([{path:``,component:y}]),y]})}return g})();export{Ge as MultilingualInputDemoModule};