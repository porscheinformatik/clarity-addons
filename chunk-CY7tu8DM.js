import{t as y}from"./chunk-V7duKzL9.js";import{n as z,t as N}from"./chunk-DD_TmuOT.js";import{A_ as qj,Bp as O,Cm as Si,Ev as xI,Gd as O$1,If as E,Kd as _e$1,Kn as Li,Lg as j,Mg as ie,Pa as YV,Pg as ise,Ph as b7e,Qm as Xe,Rh as br,Rp as Np,Sa as XV,Tg as i2,V_ as si,Vm as W,Vp as O1,W_ as st,Wm as Whe,Xf as Gj,Yd as $,Zr as QV,__ as oi,_p as K,bs as f2,cg as fA,cm as R7,da as WV,dm as Ri,dp as J,jn as KV,jp as M7e,kv as y$1,lf as Ai,m_ as nse,mg as g,mp as JR,mv as vt,og as ese,oh as Yj,ph as Zn,rf as A,sv as v,vf as Be$1,vr as Nu,wn as Ju,xg as hde,xh as _s,yg as gr,ym as S7e,yt as F3,za as Yu}from"./main-MP2HHC26.js";function ue(o,h){if(o&1&&(y$1(0,`clr-control-error`),ie(1),gr(2,`date`),v()),o&2){let m=h.error;g(),vt(` Daterange minimum is `,_s(2,1,m.min.toDate()),` `)}}function he(o,h){if(o&1&&(y$1(0,`clr-control-error`),ie(1),gr(2,`date`),v()),o&2){let m=h.error;g(),vt(` Daterange maximum is `,_s(2,1,m.max.toDate()),` `)}}function fe(o,h){o&1&&(y$1(0,`clr-control-error`),ie(1,`Daterange is mandatory!`),v())}function De(o,h){o&1&&(y$1(0,`clr-control-error`),ie(1,` Date "from" must be before date "to"! `),v())}function xe(o,h){if(o&1&&(y$1(0,`clr-control-error`),ie(1),gr(2,`date`),v()),o&2){let m=h.error;g(),vt(` Daterange minimum is `,_s(2,1,m.min.toDate()),` `)}}function Ee(o,h){if(o&1&&(y$1(0,`clr-control-error`),ie(1),gr(2,`date`),v()),o&2){let m=h.error;g(),vt(` Daterange maximum is `,_s(2,1,m.max.toDate()),` `)}}function Se(o,h){o&1&&(y$1(0,`clr-control-error`),ie(1,`No valid daterange value!`),v())}var ye=`
<form clrForm>
  <clr-daterangepicker-container>
    <label>Basic demo</label>
    <input clrDaterangepicker type="date" name="demo" [(ngModel)]="demo" />
  </clr-daterangepicker-container>
</form>
`;var be=`
<form clrForm>
  <clr-daterangepicker-container [timeSelection]="true">
    <label>Basic demo</label>
    <input clrDaterangepicker type="date" name="demo" [(ngModel)]="demo" />
  </clr-daterangepicker-container>
</form>
`;var we=`
    <clr-daterangepicker-container class="inline" [timeSelection]="true" [activateSeconds]="true">
      <input clrDaterangepicker type="date" [(ngModel)]="absolute" (ngModelChange)="emitModelChange()"/>
    </clr-daterangepicker-container>
`;var Te=`
  absolute = <NullableTimerange>{
        from: fromDate ? new DayModel(fromDate) : null,
        fromTime: fromDate ? new TimeModel(fromDate) : null,
        to: toDate ? new DayModel(toDate) : null,
        toTime: toDate ? new TimeModel(toDate) : null
      };

  public emitModelChange(): void {
    const fromDate = this.absolute?.from ? new Date(this.absolute.from.toDate()) : new Date();
    const fromTime = this.absolute?.fromTime ? this.absolute.fromTime.toDate() : null;
    if (fromTime) {
      fromDate.setHours(fromTime.getHours(), fromTime.getMinutes(), fromTime.getSeconds(), 0);
    } else {
      fromDate.setHours(0, 0, 0, 0);
    }

    const toDate = this.absolute?.to ? new Date(this.absolute.to.toDate()) : new Date();
    const toTime = this.absolute?.toTime ? this.absolute.toTime.toDate() : null;
    if (toTime) {
      toDate.setHours(toTime.getHours(), toTime.getMinutes(), toTime.getSeconds(), 999);
    } else {
      toDate.setHours(23, 59, 59, 99);
    }
  }
`;var ve=`
<form clrForm>
  <clr-daterangepicker-container>
    <label>Min date: 2023-05-03 AND Max date: 2023-06-20</label>
    <input clrDaterangepicker type="date" name="demo" [(ngModel)]="demo" min="2023-05-03" max="2023-06-20" />
    <clr-control-error *clrIfDaterangeError="'min'; error as err">Daterange minimum is {{ err.min.toDate() | date }}</clr-control-error>
    <clr-control-error *clrIfDaterangeError="'max'; error as err">Daterange maximum is {{ err.max.toDate() | date }}</clr-control-error>
  </clr-daterangepicker-container>
</form>
`;var Me=`
<form clrForm>
  <clr-daterangepicker-container [presets]="presets">
    <label>Presets</label>
    <input clrDaterangepicker type="date" name="demo" [(ngModel)]="demo" />
  </clr-daterangepicker-container>
</form>
`;var Ce=`
<form clrForm>
  <clr-daterangepicker-container [presets]="presetsTime" [timeSelection]="true">
    <label>Presets</label>
    <input clrDaterangepicker type="date" name="demo" [(ngModel)]="demo" />
  </clr-daterangepicker-container>
</form>
`;var ke=`
presets: Array<DaterangePreset> = [
  {
    text: 'Last 30 days',
    range: () => ({
      from: new DayModel(new Date()).incrementBy(-29),
      to: new DayModel(new Date()),
    }),
  },
  {
    text: 'From today',
    range: () => ({
      from: new DayModel(new Date()),
      to: null,
    }),
  },
  {
    text: 'Until today',
    range: () => ({
      from: null,
      to: new DayModel(new Date()),
    }),
  },
  {
    text: 'Clear',
    range: () => ({
      from: null,
      to: null,
    }),
  },
];
`;var _e=`
presets: Array<DaterangePreset> = [
  {
    text: 'Last 5 minute',
    range: () => ({
      from: new DayModel(new Date()),
      to: new DayModel(new Date()),
      fromTime: new TimeModel(new Date(new Date().getTime() - 5000 * 60)),
      toTime: new TimeModel(new Date()),
    }),
  },
  {
    text: 'Last 1 hour',
    range: () => ({
      from: new DayModel(new Date()),
      to: new DayModel(new Date()),
      fromTime: new TimeModel(new Date(new Date().getTime() - 60000 * 60)),
      toTime: new TimeModel(new Date()),
    }),
  },
];
`;var Pe=[{text:`Last 30 days`,range:()=>({from:new f2(/* @__PURE__ */ new Date).incrementBy(-29),to:new f2(/* @__PURE__ */ new Date)})},{text:`From today`,range:()=>({from:new f2(/* @__PURE__ */ new Date),to:null})},{text:`Until today`,range:()=>({from:null,to:new f2(/* @__PURE__ */ new Date)})},{text:`Clear`,range:()=>({from:null,to:null})}];var Ie=[{text:`Last 5 minute`,range:()=>({from:new f2(/* @__PURE__ */ new Date),to:new f2(/* @__PURE__ */ new Date),fromTime:new F3(/* @__PURE__ */ new Date((/* @__PURE__ */ new Date()).getTime()-3e5)),toTime:new F3(/* @__PURE__ */ new Date)})},{text:`Last 1 hour`,range:()=>({from:new f2(/* @__PURE__ */ new Date),to:new f2(/* @__PURE__ */ new Date),fromTime:new F3(/* @__PURE__ */ new Date((/* @__PURE__ */ new Date()).getTime()-36e5)),toTime:new F3(/* @__PURE__ */ new Date)})}];var Ae=`
<form clrForm>
  <clr-daterangepicker-container [clrPosition]="'left-top'">
    <label>Position</label>
    <input clrDaterangepicker type="date" name="demo" [(ngModel)]="demo" />
  </clr-daterangepicker-container>
</form>
`;var Le=`
<form clrForm>
  <clr-daterangepicker-container labelFrom="Van" labelTo="Tot">
    <label>Labels "from" and "to"</label>
    <input clrDaterangepicker type="date" name="demo" [(ngModel)]="demo" />
  </clr-daterangepicker-container>
</form>
`;var We=`
<form clrForm>
  <clr-daterangepicker-container>
    <label>Separator</label>
    <input clrDaterangepicker type="date" name="demo" [(ngModel)]="demo" separatorText=" tot " />
  </clr-daterangepicker-container>
</form>
`;var Oe=`
<form clrForm>
  <clr-daterangepicker-container>
    <label>Placeholder</label>
    <input clrDaterangepicker type="date" name="demo" [(ngModel)]="demo" placeholder="Custom placeholder" />
  </clr-daterangepicker-container>
</form>
`;var Be=`
<form clrForm>
  <clr-daterangepicker-container>
    <label>Validation</label>
    <input clrDaterangepicker type="date" name="demo" [(ngModel)]="demo" min="2023-05-03" max="2023-06-20" required />
    <clr-control-helper>Helper text.</clr-control-helper>
    <clr-control-error *clrIfDaterangeError="'required'">Daterange is mandatory!</clr-control-error>
    <clr-control-error *clrIfDaterangeError="'fromIsAfterTo'">Date "from" must be before date "to"!</clr-control-error>
    <clr-control-error *clrIfDaterangeError="'min'; error as err">Daterange minimum is {{ err.min.toDate() | date }}</clr-control-error>
    <clr-control-error *clrIfDaterangeError="'max'; error as err">Daterange maximum is {{ err.max.toDate() | date }}</clr-control-error>
    <clr-control-error *clrIfDaterangeError="'invalid'">No valid daterange value!</clr-control-error>
    <clr-control-success>\u2705 Valid.</clr-control-success>
  </clr-daterangepicker-container>
</form>
`;var I=(()=>{class o extends N{value;valueTime;basicDemo=ye;basicTimeDemo=be;minMaxDemo=ve;presets=Pe;presetsTime=Ie;presetsDemo=Me;presetsTimeDemo=Ce;presetsTypescriptDemo=ke;presetsTimeTypescriptDemo=_e;positionsDemo=Ae;labelsTranslationDemo=Le;separatorDemo=We;placeholderDemo=Oe;validationDemo=Be;modelChangeDemoUsageHtml=we;modelChangeDemoUsageTs=Te;constructor(){super(`daterangepicker`)}static ɵfac=function(x){return new(x||o)};static ɵcmp=O({type:o,selectors:[[`clr-daterangepicker-demo`]],hostVars:4,hostBindings:function(x,n){x&2&&E(`content-area`,!0)(`dox-content-panel`,!0)},features:[J],decls:543,vars:39,consts:[[3,`title`],[1,`component-summary`],[3,`clrAlertType`,`clrAlertClosable`],[1,`alert-text`],[`href`,`https://clarity.design/documentation/date-range-picker`,`target`,`_blank`,`rel`,`noopener`],[1,`clr-code`],[`id`,`design-guidelines`],[1,`clrweb-DoxMedia`],[1,`clrweb-DoxMedia-block`],[1,`clrweb-DoxMedia-img`],[`src`,`assets/images/documentation/daterangepicker-screenshot.png`,`alt`,`Screenshot of daterangepicker`],[1,`clrweb-DoxMedia-text`],[1,`table`],[1,`left`],[1,`left`,`clr-hidden-xs-down`],[1,`clr-hidden-xs-down`],[`id`,`code-examples`],[`id`,`examples`],[`clrForm`,``],[`clrDaterangepicker`,``,`type`,`date`,`name`,`daterange`,3,`ngModelChange`,`ngModel`],[3,`clrCode`],[3,`timeSelection`],[`href`,`https://clarity.design/documentation/datepicker`],[`clrDaterangepicker`,``,`type`,`date`,`name`,`daterange`,`min`,`2023-05-03`,`max`,`2023-06-20`,3,`ngModelChange`,`ngModel`],[4,`clrIfDaterangeError`],[1,`clr-row`],[1,`clr-col-12`,`clr-col-md-6`],[`src`,`assets/images/documentation/daterangepicker-presets-screenshot.png`,`alt`,`Screenshot of daterangepicker with presets option`],[3,`presets`],[`clrDaterangepicker`,``,`type`,`date`,`name`,`daterange-preset`,3,`ngModelChange`,`ngModel`],[`clrLanguage`,`typescript`,3,`clrCode`],[3,`presets`,`timeSelection`],[3,`clrPosition`],[`clrDaterangepicker`,``,`type`,`date`,`name`,`daterange-position`,3,`ngModelChange`,`ngModel`],[`labelFrom`,`Van`,`labelTo`,`Tot`],[`clrDaterangepicker`,``,`type`,`date`,`name`,`daterange-labels`,3,`ngModelChange`,`ngModel`],[`clrDaterangepicker`,``,`type`,`date`,`name`,`daterange-separator`,`separatorText`,` tot `,3,`ngModelChange`,`ngModel`],[`clrDaterangepicker`,``,`type`,`date`,`name`,`daterange-placeholder`,`placeholder`,`Custom placeholder`,3,`ngModelChange`,`ngModel`],[`clrDaterangepicker`,``,`type`,`date`,`name`,`daterange-validation`,`min`,`2023-05-03`,`max`,`2023-06-20`,`required`,``,3,`ngModelChange`,`ngModel`]],template:function(x,n){x&1&&(y$1(0,`clr-doc-wrapper`,0)(1,`article`)(2,`h5`,1),ie(3,`DateRangePicker is a popover control for picking a date range value for an input.`),v(),y$1(4,`clr-alert`,2)(5,`clr-alert-item`)(6,`span`,3),ie(7,` Deprecated: Clarity now ships its own `),y$1(8,`a`,4),ie(9,`DateRangePicker`),v(),ie(10,` (`),y$1(11,`code`,5),ie(12,`clr-date-range-container`),v(),ie(13,`). Please use it for new code and migrate existing usages. If you also need a time of day, use the `),y$1(14,`code`,5),ie(15,`clr-date-time-range-picker`),v(),ie(16,` instead. `),v()()(),y$1(17,`div`,6)(18,`h2`),ie(19,`Usage`),v(),y$1(20,`p`),ie(21,` Use the daterangepicker whenever you want to select a date range. The default Clarity Date Picker allows selecting only one date. This component uses two Clarity Date Pickers to select a start and end date. As an addition, the time selection can be activated. See options for details. `),v(),y$1(22,`div`,7)(23,`div`,8)(24,`div`,9),j(25,`img`,10),v()(),y$1(26,`div`,11)(27,`p`),ie(28,`Screenshot of a basic daterangepicker.`),v()()(),y$1(29,`h3`),ie(30,`Summary of Options`),v(),y$1(31,`h4`)(32,`code`,5),ie(33,`clr-daterangepicker-container`),v(),ie(34,` element`),v(),y$1(35,`table`,12)(36,`thead`)(37,`tr`)(38,`th`,13),ie(39,`Input`),v(),y$1(40,`th`,14),ie(41,`Values`),v(),y$1(42,`th`,15),ie(43,`Default`),v(),y$1(44,`th`,13),ie(45,`Effect`),v()()(),y$1(46,`tbody`)(47,`tr`)(48,`td`,13)(49,`strong`),ie(50,`[clrPosition]`),v()(),y$1(51,`td`,14),ie(52,`ClrPopoverPosition (from @clr/angular)`),v(),y$1(53,`td`,15)(54,`code`,5),ie(55,`ClrPopoverPosition.BOTTOM_LEFT`),v()(),y$1(56,`td`,13),ie(57,` Set the position of the popover containing the two Date Pickers relative to the input field. `),v()(),y$1(58,`tr`)(59,`td`,13)(60,`strong`),ie(61,`[labelFrom]`),v()(),y$1(62,`td`,14)(63,`code`,5),ie(64,`String`),v()(),y$1(65,`td`,15)(66,`code`,5),ie(67,`'From'`),v()(),y$1(68,`td`,13),ie(69,`Translatable "from" label.`),v()(),y$1(70,`tr`)(71,`td`,13)(72,`strong`),ie(73,`[LabelTo]`),v()(),y$1(74,`td`,14)(75,`code`,5),ie(76,`String`),v()(),y$1(77,`td`,15)(78,`code`,5),ie(79,`'To'`),v()(),y$1(80,`td`,13),ie(81,`Translatable "to" label.`),v()(),y$1(82,`tr`)(83,`td`,13)(84,`strong`),ie(85,`[presets]`),v()(),y$1(86,`td`,14)(87,`code`,5),ie(88,`Array<DaterangePreset>`),v()(),y$1(89,`td`,15)(90,`code`,5),ie(91,`[]`),v()(),y$1(92,`td`,13),ie(93,` List of presets. By default this list is empty, which hides the presets section in the UI. `),v()(),y$1(94,`tr`)(95,`td`,13)(96,`strong`),ie(97,`[timeSelection]`),v()(),y$1(98,`td`,14)(99,`code`,5),ie(100,`Boolean`),v()(),y$1(101,`td`,15),j(102,`code`,5),v(),y$1(103,`td`,13),ie(104,`Set to true, if time selection should be activated.`),v()(),y$1(105,`tr`)(106,`td`,13)(107,`strong`),ie(108,`[activateSeconds]`),v()(),y$1(109,`td`,14)(110,`code`,5),ie(111,`Boolean`),v()(),y$1(112,`td`,15),j(113,`code`,5),v(),y$1(114,`td`,13),ie(115,`Set to true, if seconds should be shown on timeselection.`),v()(),y$1(116,`tr`)(117,`td`,13)(118,`strong`),ie(119,`[presetsDateTime]`),v()(),y$1(120,`td`,14)(121,`code`,5),ie(122,`Array<DateTimerangePreset>`),v()(),y$1(123,`td`,15)(124,`code`,5),ie(125,`[]`),v()(),y$1(126,`td`,13),ie(127,` List of time/date presets. By default this list is empty, which hides the presets section in the UI. If you active timeSelection, please only provide presetsDateTime. `),v()()()(),y$1(128,`h4`)(129,`code`,5),ie(130,`clrDaterangepicker`),v(),ie(131,` directive`),v(),y$1(132,`table`,12)(133,`thead`)(134,`tr`)(135,`th`,13),ie(136,`Input`),v(),y$1(137,`th`,14),ie(138,`Values`),v(),y$1(139,`th`,15),ie(140,`Default`),v(),y$1(141,`th`,13),ie(142,`Effect`),v()()(),y$1(143,`tbody`)(144,`tr`)(145,`td`,13)(146,`strong`),ie(147,`[min]`),v()(),y$1(148,`td`,14)(149,`code`,5),ie(150,`String`),v()(),y$1(151,`td`,15),ie(152,`N/A`),v(),y$1(153,`td`,13),ie(154,` Sets the earliest acceptable date and must be in the `),y$1(155,`code`,5),ie(156,`YYYY-MM-DD`),v(),ie(157,` format. `),v()(),y$1(158,`tr`)(159,`td`,13)(160,`strong`),ie(161,`[max]`),v()(),y$1(162,`td`,14)(163,`code`,5),ie(164,`String`),v()(),y$1(165,`td`,15),ie(166,`N/A`),v(),y$1(167,`td`,13),ie(168,` Sets the latest acceptable date and must be in the `),y$1(169,`code`,5),ie(170,`YYYY-MM-DD`),v(),ie(171,` format. `),v()(),y$1(172,`tr`)(173,`td`,13)(174,`strong`),ie(175,`[separatorText]`),v()(),y$1(176,`td`,14)(177,`code`,5),ie(178,`String`),v()(),y$1(179,`td`,15)(180,`code`,5),ie(181,`' - '`),v()(),y$1(182,`td`,13),ie(183,`The value between the "from" and "to" dates is the separator.`),v()(),y$1(184,`tr`)(185,`td`,13)(186,`strong`),ie(187,`[placeholder]`),v()(),y$1(188,`td`,14)(189,`code`,5),ie(190,`String`),v()(),y$1(191,`td`,15),ie(192,` Concat of "from" format, plus separator, plus "to" format.`),j(193,`br`),ie(194,` E.g. `),y$1(195,`code`,5),ie(196,`MM/DD/YYYY - MM/DD/YYYY`),v()(),y$1(197,`td`,13),ie(198,`Placeholder attribute for the input.`),v()(),y$1(199,`tr`)(200,`td`,13)(201,`strong`),ie(202,`(valueChange)`),v()(),y$1(203,`td`,14)(204,`code`,5),ie(205,`NullableDaterange | NullableTimerange`),v()(),y$1(206,`td`,15),ie(207,`N/A`),v(),y$1(208,`td`,13),ie(209,`Event triggered when the input value changes.`),v()()()()(),y$1(210,`div`,16)(211,`h2`,17),ie(212,`Code & Examples`),v(),y$1(213,`h3`)(214,`code`,5),ie(215,`clrDaterangepicker`),v(),ie(216,` directive`),v(),y$1(217,`p`),ie(218,` To use the daterangepicker, add the `),y$1(219,`code`,5),ie(220,`clrDaterangepicker`),v(),ie(221,` directive to an `),y$1(222,`code`,5),ie(223,`input`),v(),ie(224,` field. Then, place the input inside the `),y$1(225,`code`,5),ie(226,`clr-daterangepicker-container`),v(),ie(227,` container element. `),v(),y$1(228,`form`,18)(229,`clr-daterangepicker-container`)(230,`label`),ie(231,`Basic demo`),v(),y$1(232,`input`,19),Ai(),si(`ngModelChange`,function(a){return Si(n.value,a)||(n.value=a),a}),v()()(),j(233,`clr-code-snippet`,20),y$1(234,`h3`),ie(235,`TimeSelection`),v(),y$1(236,`p`),ie(237,` To use the daterangepicker, add the `),y$1(238,`code`,5),ie(239,`clrDaterangepicker`),v(),ie(240,` directive to an `),y$1(241,`code`,5),ie(242,`input`),v(),ie(243,` field. Then, place the input inside the `),y$1(244,`code`,5),ie(245,`clr-daterangepicker-container`),v(),ie(246,` container element. To use the daterangepicker with time selection, set `),y$1(247,`code`,5),ie(248,`[timeSelection]="true"`),v(),ie(249,` additionally. The value will be be returned as a NullableTimerange containing time information. `),v(),y$1(250,`form`,18)(251,`clr-daterangepicker-container`,21)(252,`label`),ie(253,`Basic time demo`),v(),y$1(254,`input`,19),Ai(),si(`ngModelChange`,function(a){return Si(n.valueTime,a)||(n.valueTime=a),a}),v()()(),j(255,`clr-code-snippet`,20),y$1(256,`h4`),ie(257,`Example usage of ngModelChange`),v(),y$1(258,`p`),ie(259,`See the following code example for consuming and using the time and date from the DateRangePicker`),v(),j(260,`clr-code-snippet`,20)(261,`clr-code-snippet`,20),y$1(262,`h3`),ie(263,`Configuration`),v(),y$1(264,`h4`),ie(265,`Min/Max attributes`),v(),y$1(266,`p`),ie(267,` Just like `),y$1(268,`a`,22),ie(269,`Clarity Date Picker`),v(),ie(270,`, you can set earliest and latest acceptable dates. Just like the native HTML5 date spec a `),y$1(271,`code`,5),ie(272,`yyyy-mm-dd`),v(),ie(273,` string can be used in the value for min or max. If the max value isn't a possible date then that the input has no max value. Similar for min values, if the string used is not a possible date then the input will not have a min value. `),v(),y$1(274,`p`),ie(275,` Only dates inside the min/max range will be selectable for the input when there is a bound placed for the min or max attribute. `),v(),y$1(276,`p`),ie(277,` Showing validation errors for min & max attributes work the same as Clarity with `),y$1(278,`code`,5),ie(279,`clr-control-error`),v(),ie(280,`. Only one big difference, it requires an different directive. Use `),y$1(281,`code`,5),ie(282,`*clrIfDaterangeError`),v(),ie(283,` instead of `),y$1(284,`code`,5),ie(285,`*clrIfError`),v(),ie(286,`. `),v(),y$1(287,`form`,18)(288,`clr-daterangepicker-container`)(289,`label`),ie(290,`Min & max attributes`),v(),y$1(291,`input`,23),Ai(),si(`ngModelChange`,function(a){return Si(n.value,a)||(n.value=a),a}),v(),y$1(292,`clr-control-helper`),ie(293,`Min date: 2023-05-03 AND Max date: 2023-06-20`),v(),Be$1(294,ue,3,3,`clr-control-error`,24)(295,he,3,3,`clr-control-error`,24),v()(),j(296,`clr-code-snippet`,20),y$1(297,`h4`),ie(298,`Presets`),v(),y$1(299,`div`,25)(300,`div`,26)(301,`p`),ie(302,` To quicker set fixed dateranges, it is possible to set a list of presets. Any preset will create an button in the popover next to the Date Pickers. Once pressed, the preset will fill the "from" and "to" Date Pickers with an hard-coded or dynamic date. You can choose to fill both dates, for example with the last 30 days. Or you can set only one date of the daterange, for example if you want today to be pre-filled. Only when both values are present, the popover will close and update the model. You can set as many presets as you want, but an maximum of 4 is advised. `),v()(),y$1(303,`div`,26)(304,`div`,7)(305,`div`,8)(306,`div`,9),j(307,`img`,27),v()(),y$1(308,`div`,11)(309,`p`),ie(310,`Screenshot of daterangepicker with presets option.`),v()()()()(),y$1(311,`p`),ie(312,` To add presets, you can use the `),y$1(313,`code`,5),ie(314,`DaterangePreset`),v(),ie(315,` interface. It contains an property for text of the button: `),y$1(316,`code`,5),ie(317,`text`),v(),ie(318,`. And it contains an function that returns an `),y$1(319,`code`,5),ie(320,`Daterange`),v(),ie(321,`, which will be called once the preset button is clicked. `),v(),y$1(322,`form`,18)(323,`clr-daterangepicker-container`,28)(324,`label`),ie(325,`Presets`),v(),y$1(326,`input`,29),Ai(),si(`ngModelChange`,function(a){return Si(n.value,a)||(n.value=a),a}),v()()(),j(327,`clr-code-snippet`,20)(328,`clr-code-snippet`,30),y$1(329,`p`),ie(330,`Preset are also available for time selection, see example:`),v(),y$1(331,`form`,18)(332,`clr-daterangepicker-container`,31)(333,`label`),ie(334,`Presets Time`),v(),y$1(335,`input`,29),Ai(),si(`ngModelChange`,function(a){return Si(n.value,a)||(n.value=a),a}),v()()(),j(336,`clr-code-snippet`,20)(337,`clr-code-snippet`,30),y$1(338,`h4`),ie(339,`Position`),v(),y$1(340,`p`),ie(341,` It is possible to change the position of the popover, which contains the two Date Pickers. This works the same as the `),y$1(342,`a`,22),ie(343,`Clarity Date Pickers`),v(),ie(344,`, although this option is not documented. `),v(),y$1(345,`p`),ie(346,`The `),y$1(347,`code`,5),ie(348,`clrPosition`),v(),ie(349,` attribute accepts one of the following strings:`),v(),y$1(350,`ul`)(351,`li`)(352,`code`,5),ie(353,`'bottom-left'`),v()(),y$1(354,`li`)(355,`code`,5),ie(356,`'bottom-right'`),v()(),y$1(357,`li`)(358,`code`,5),ie(359,`'left-bottom'`),v()(),y$1(360,`li`)(361,`code`,5),ie(362,`'left-top'`),v()(),y$1(363,`li`)(364,`code`,5),ie(365,`'right-bottom'`),v()(),y$1(366,`li`)(367,`code`,5),ie(368,`'right-top'`),v()(),y$1(369,`li`)(370,`code`,5),ie(371,`'top-left'`),v()(),y$1(372,`li`)(373,`code`,5),ie(374,`'top-right'`),v()()(),y$1(375,`form`,18)(376,`clr-daterangepicker-container`,32)(377,`label`),ie(378,`Position`),v(),y$1(379,`input`,33),Ai(),si(`ngModelChange`,function(a){return Si(n.value,a)||(n.value=a),a}),v()()(),j(380,`clr-code-snippet`,20),y$1(381,`h3`),ie(382,`Internationalization`),v(),y$1(383,`p`),ie(384,` As the Date Pickers inside the popover are `),y$1(385,`a`,22),ie(386,`Clarity Date Pickers`),v(),ie(387,`, they use the same locale identifiers supported by Angular for getting the date format, first day of the week, month and day names. These values are used to generate the input field placeholder and the calendar. `),v(),y$1(388,`h3`),ie(389,`Translation`),v(),y$1(390,`p`),ie(391,`The following options are available to help with multilingual applications:`),v(),y$1(392,`h4`),ie(393,`Labels "from" and "to"`),v(),y$1(394,`p`),ie(395,` Both the "from" and "to" input labels inside the modal are translatable via respectively `),y$1(396,`code`,5),ie(397,`labelFrom`),v(),ie(398,` and `),y$1(399,`code`,5),ie(400,`labelTo`),v(),ie(401,` attributes. `),v(),y$1(402,`form`,18)(403,`clr-daterangepicker-container`,34)(404,`label`),ie(405,`Labels "from" and "to"`),v(),y$1(406,`input`,35),Ai(),si(`ngModelChange`,function(a){return Si(n.value,a)||(n.value=a),a}),v()()(),j(407,`clr-code-snippet`,20),y$1(408,`h4`)(409,`code`,5),ie(410,`separatorText`),v(),ie(411,` attribute`),v(),y$1(412,`p`),ie(413,` The value between the "from" and "to" dates is the separator. By default it uses a dash `),y$1(414,`code`,5),ie(415,`-`),v(),ie(416,` character, surrounded by a whitespace. This attribute is used in the input field, the default placeholder and the hover titles. Any whitespace between the dates you'll need to add to this separator option.`),j(417,`br`),ie(418,` The example below uses the Dutch word for "until" between the "from" and "to" dates. `),v(),y$1(419,`form`,18)(420,`clr-daterangepicker-container`)(421,`label`),ie(422,`Separator`),v(),y$1(423,`input`,36),Ai(),si(`ngModelChange`,function(a){return Si(n.value,a)||(n.value=a),a}),v()()(),j(424,`clr-code-snippet`,20),y$1(425,`h4`)(426,`code`,5),ie(427,`placeholder`),v(),ie(428,` attribute`),v(),y$1(429,`p`),ie(430,`A whole different placeholder can be set via the `),y$1(431,`code`,5),ie(432,`placeholder`),v(),ie(433,` attribute.`),v(),y$1(434,`form`,18)(435,`clr-daterangepicker-container`)(436,`label`),ie(437,`Placeholder`),v(),y$1(438,`input`,37),Ai(),si(`ngModelChange`,function(a){return Si(n.value,a)||(n.value=a),a}),v()()(),j(439,`clr-code-snippet`,20),y$1(440,`h3`),ie(441,`Validation`),v(),y$1(442,`p`),ie(443,` The daterangepicker has multiple validations. Each validation is enabled by default (if conditions are met), but can individually disabled. `),v(),y$1(444,`p`),ie(445,`The following validations are present:`),v(),y$1(446,`ul`)(447,`li`),ie(448,` Daterange is required. Key `),y$1(449,`code`,5),ie(450,`required`),v(),ie(451,`. When the `),y$1(452,`code`,5),ie(453,`input`),v(),ie(454,` element contains the `),y$1(455,`code`,5),ie(456,`required`),v(),ie(457,` attribute, this validation is enabled. When the control is touched and no value is present, this validation is activated. `),j(458,`br`),ie(459,` This validation is also activated when the model receives an partial daterange. `),j(460,`br`),ie(461,` This validation can be disabled with `),y$1(462,`code`,5),ie(463,`[clrDaterangeRequired]="false"`),v(),ie(464,`. `),v(),y$1(465,`li`),ie(466,` Date "from" is after "to" date. Key `),y$1(467,`code`,5),ie(468,`fromIsAfterTo`),v(),ie(469,`. This validation is always enabled, and triggered when the "from" is not after the "to" date. `),j(470,`br`),ie(471,` This validation can be disabled with `),y$1(472,`code`,5),ie(473,`[clrDaterangeOrder]="false"`),v(),ie(474,`. `),v(),y$1(475,`li`),ie(476,` Daterange cannot start before minium date. Key `),y$1(477,`code`,5),ie(478,`min`),v(),ie(479,`. This validation is enabled when the `),y$1(480,`code`,5),ie(481,`min`),v(),ie(482,` property is set. `),j(483,`br`),ie(484,` This validation can be disabled with `),y$1(485,`code`,5),ie(486,`[clrDaterangeMin]="false"`),v(),ie(487,`. `),v(),y$1(488,`li`),ie(489,` Daterange cannot end after maximum date. Key `),y$1(490,`code`,5),ie(491,`max`),v(),ie(492,`. This validation is enabled when the `),y$1(493,`code`,5),ie(494,`max`),v(),ie(495,` property is set. `),j(496,`br`),ie(497,` This validation can be disabled with `),y$1(498,`code`,5),ie(499,`[clrDaterangeMax]="false"`),v(),ie(500,`. `),v(),y$1(501,`li`),ie(502,` Invalid daterange. Key `),y$1(503,`code`,5),ie(504,`invalid`),v(),ie(505,`. When the manually entered daterange in the `),y$1(506,`code`,5),ie(507,`input`),v(),ie(508,` element is invalid, this validation is activated. `),v()(),y$1(509,`p`),ie(510,` Showing validation errors work the same as Clarity with `),y$1(511,`code`,5),ie(512,`clr-control-error`),v(),ie(513,`. Only one big difference, it requires an different directive. Use `),y$1(514,`code`,5),ie(515,`*clrIfDaterangeError`),v(),ie(516,` instead of `),y$1(517,`code`,5),ie(518,`*clrIfError`),v(),ie(519,`. `),v(),y$1(520,`p`),ie(521,` The `),y$1(522,`code`,5),ie(523,`clr-control-helper`),v(),ie(524,` and `),y$1(525,`code`,5),ie(526,`clr-control-success`),v(),ie(527,` are also supported. `),v(),y$1(528,`form`,18)(529,`clr-daterangepicker-container`)(530,`label`),ie(531,`Validation`),v(),y$1(532,`input`,38),Ai(),si(`ngModelChange`,function(a){return Si(n.value,a)||(n.value=a),a}),v(),y$1(533,`clr-control-helper`),ie(534,`Helper text.`),v(),Be$1(535,fe,2,0,`clr-control-error`,24)(536,De,2,0,`clr-control-error`,24)(537,xe,3,3,`clr-control-error`,24)(538,Ee,3,3,`clr-control-error`,24)(539,Se,2,0,`clr-control-error`,24),y$1(540,`clr-control-success`),ie(541,`✅ Valid.`),v()()(),j(542,`clr-code-snippet`,20),v()()()),x&2&&(A(`title`,n.title),g(4),A(`clrAlertType`,`warning`)(`clrAlertClosable`,!1),g(228),oi(`ngModel`,n.value),Ri(),g(),A(`clrCode`,n.basicDemo),g(18),A(`timeSelection`,!0),g(3),oi(`ngModel`,n.valueTime),Ri(),g(),A(`clrCode`,n.basicTimeDemo),g(5),A(`clrCode`,n.modelChangeDemoUsageHtml),g(),A(`clrCode`,n.modelChangeDemoUsageTs),g(30),oi(`ngModel`,n.value),Ri(),g(3),A(`clrIfDaterangeError`,`min`),g(),A(`clrIfDaterangeError`,`max`),g(),A(`clrCode`,n.minMaxDemo),g(27),A(`presets`,n.presets),g(3),oi(`ngModel`,n.value),Ri(),g(),A(`clrCode`,n.presetsDemo),g(),A(`clrCode`,n.presetsTypescriptDemo),g(4),A(`presets`,n.presetsTime)(`timeSelection`,!0),g(3),oi(`ngModel`,n.value),Ri(),g(),A(`clrCode`,n.presetsTimeDemo),g(),A(`clrCode`,n.presetsTimeTypescriptDemo),g(39),A(`clrPosition`,`left-top`),g(3),oi(`ngModel`,n.value),Ri(),g(),A(`clrCode`,n.positionsDemo),g(26),oi(`ngModel`,n.value),Ri(),g(),A(`clrCode`,n.labelsTranslationDemo),g(16),oi(`ngModel`,n.value),Ri(),g(),A(`clrCode`,n.separatorDemo),g(14),oi(`ngModel`,n.value),Ri(),g(),A(`clrCode`,n.placeholderDemo),g(93),oi(`ngModel`,n.value),Ri(),g(3),A(`clrIfDaterangeError`,`required`),g(),A(`clrIfDaterangeError`,`fromIsAfterTo`),g(),A(`clrIfDaterangeError`,`min`),g(),A(`clrIfDaterangeError`,`max`),g(),A(`clrIfDaterangeError`,`invalid`),g(3),A(`clrCode`,n.validationDemo))},dependencies:[z,Zn,nse,i2,br,ese,R7,O1,JR,st,Xe,Gj,Yj,qj,hde,Ju,Nu,Li,YV,Yu,O$1,KV,QV,WV,XV,K,ise,Whe,b7e,M7e,S7e,xI,_e$1,y,fA],encapsulation:2,changeDetection:1})}return o})();var at=(()=>{class o{static ɵfac=function(x){return new(x||o)};static ɵmod=W({type:o});static ɵinj=$({imports:[K,Zn,ise,Whe,xI,_e$1,y,Np.forChild([{path:``,component:I}]),I]})}return o})();export{at as DaterangepickerDemoModule};