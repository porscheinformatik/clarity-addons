import{t as y}from"./chunk-DP9vT-u8.js";import{n as z$1,t as N$1}from"./chunk-BaXGv2w2.js";import{Af as Fn,Am as W$1,Ap as O$1,C_ as qhe,Cv as y$1,Kd as _e,Qd as A$1,Qh as g,Rh as ee,Tf as E,Tg as j$1,Wd as O$2,_m as UT,ap as K$1,ev as v,fi as SV,jv as z$2,vg as ie,xv as xp}from"./main-YLS5CCA4.js";var h=()=>[.6];var I=()=>[.72];var _=()=>[`var(--cds-alias-status-success)`];var N=()=>[.35];var D=()=>[`var(--cds-alias-status-info)`];var T=()=>[.75,.4,.2];var B=()=>[`var(--cds-alias-status-success)`,`var(--cds-alias-status-info)`,`var(--cds-alias-status-warning)`];var H=()=>[.9,.7,.5,.3];var R=()=>[`var(--cds-alias-status-info)`,`var(--cds-alias-status-success)`];var A=()=>[.55];var U=()=>[`var(--cds-alias-status-danger)`];var O=()=>[0];var P=()=>[1.4];var z=`
<clr-circle-progress-bar [progress]="[0.6]"></clr-circle-progress-bar>
`;var G=`
<clr-circle-progress-bar
  style="width: 160px; height: 160px"
  [progress]="[0.72]"
  [label]="0.72"
  [colors]="['var(--cds-alias-status-success)']">
</clr-circle-progress-bar>
`;var W=`
<clr-circle-progress-bar
  style="width: 160px; height: 160px"
  [progress]="[0.35]"
  [label]="'Loading'"
  [colors]="['var(--cds-alias-status-info)']">
</clr-circle-progress-bar>
`;var Z=`
<clr-circle-progress-bar
  style="width: 180px; height: 180px"
  [progress]="[0.75, 0.4, 0.2]"
  [label]="'Layered'"
  [colors]="['var(--cds-alias-status-success)', 'var(--cds-alias-status-info)', 'var(--cds-alias-status-warning)']">
</clr-circle-progress-bar>
`;var V=`
<clr-circle-progress-bar
  style="width: 200px; height: 200px"
  [progress]="[0.75, 0.4, 0.2]"
  [label]="'Concentric'"
  [colors]="['var(--cds-alias-status-success)', 'var(--cds-alias-status-info)', 'var(--cds-alias-status-warning)']"
  [layoutStrategy]="'concentric'">
</clr-circle-progress-bar>
`;var j=`
<clr-circle-progress-bar
  style="width: 200px; height: 200px"
  [progress]="[0.9, 0.7, 0.5, 0.3]"
  [colors]="['var(--cds-alias-status-info)', 'var(--cds-alias-status-success)']"
  [layoutStrategy]="'concentric'">
</clr-circle-progress-bar>
`;var Y=`
<clr-circle-progress-bar
  style="width: 160px; height: 160px"
  [progress]="[0.55]"
  [label]="0.55"
  [colors]="['var(--cds-alias-status-danger)']"
  [backgroundColorCircle]="'var(--cds-alias-status-danger-tint)'">
</clr-circle-progress-bar>
`;var K=`
<clr-circle-progress-bar
  style="width: 160px; height: 160px"
  [progress]="[0]"
  [label]="0"
  [colors]="['var(--cds-alias-status-info)']">
</clr-circle-progress-bar>
`;var q=`
<clr-circle-progress-bar
  style="width: 160px; height: 160px"
  [progress]="[1.4]"
  [label]="1"
  [colors]="['var(--cds-alias-status-success)']">
</clr-circle-progress-bar>
`;var J=`
<clr-circle-progress-bar style="width: 80px; height: 80px"  [progress]="[0.6]"></clr-circle-progress-bar>
<clr-circle-progress-bar style="width: 140px; height: 140px" [progress]="[0.6]"></clr-circle-progress-bar>
<clr-circle-progress-bar style="width: 220px; height: 220px" [progress]="[0.6]"></clr-circle-progress-bar>
`;var b=(()=>{class a extends N$1{htmlBasic=z;htmlNumericLabel=G;htmlStringLabel=W;htmlLayered=Z;htmlConcentric=V;htmlCyclingColors=j;htmlCustomBackground=Y;htmlZero=K;htmlFull=q;htmlSizes=J;constructor(){super(`progress-circle`)}static ɵfac=function(c){return new(c||a)};static ɵcmp=O$1({type:a,selectors:[[`clr-progress-circle-demo`]],hostVars:4,hostBindings:function(c,s){c&2&&E(`content-area`,!0)(`dox-content-panel`,!0)},features:[ee],decls:173,vars:61,consts:[[3,`title`],[1,`component-summary`],[`id`,`design-guidelines`],[1,`table`],[1,`left`],[1,`left`,`clr-hidden-xs-down`],[1,`clr-hidden-xs-down`],[`id`,`code-examples`],[`id`,`examples`],[3,`progress`],[3,`clrCode`],[2,`width`,`160px`,`height`,`160px`,3,`progress`,`label`,`colors`],[2,`width`,`180px`,`height`,`180px`,3,`progress`,`label`,`colors`],[2,`width`,`200px`,`height`,`200px`,3,`progress`,`label`,`colors`,`layoutStrategy`],[2,`width`,`200px`,`height`,`200px`,3,`progress`,`colors`,`layoutStrategy`],[2,`width`,`160px`,`height`,`160px`,3,`progress`,`label`,`colors`,`backgroundColorCircle`],[2,`display`,`flex`,`align-items`,`center`,`gap`,`1rem`],[2,`width`,`80px`,`height`,`80px`,3,`progress`],[2,`width`,`140px`,`height`,`140px`,3,`progress`],[2,`width`,`220px`,`height`,`220px`,3,`progress`]],template:function(c,s){c&1&&(y$1(0,`clr-doc-wrapper`,0)(1,`article`)(2,`h5`,1),ie(3,` The progress circle renders one or more progress values (each between 0 and 1) as circular rings. Use the `),y$1(4,`b`),ie(5,`layered`),v(),ie(6,` layout to stack rings on top of each other, or the `),y$1(7,`b`),ie(8,`concentric`),v(),ie(9,` layout to draw them as nested rings with a reducing radius. `),v(),y$1(10,`div`,2)(11,`h3`),ie(12,`Summary of Options`),v(),y$1(13,`table`,3)(14,`thead`)(15,`tr`)(16,`th`,4),ie(17,`Input`),v(),y$1(18,`th`,5),ie(19,`Type`),v(),y$1(20,`th`,6),ie(21,`Default`),v(),y$1(22,`th`,4),ie(23,`Effect`),v()()(),y$1(24,`tbody`)(25,`tr`)(26,`td`,4)(27,`b`),ie(28,`progress`),v()(),y$1(29,`td`,5),ie(30,`number[]`),v(),y$1(31,`td`,6),ie(32,`[0]`),v(),y$1(33,`td`,4),ie(34,` Array of progress values between 0 and 1. Each entry becomes a ring. Values above 1 are capped at 100%. `),v()(),y$1(35,`tr`)(36,`td`,4)(37,`b`),ie(38,`colors`),v()(),y$1(39,`td`,5),ie(40,`string[]`),v(),y$1(41,`td`,6),ie(42,` ['var(--cds-global-color-green-100)', 'var(--cds-global-color-blue-100)', 'var(--cds-global-color-red-100)'] `),v(),y$1(43,`td`,4),ie(44,` Colors for the rings. If there are fewer colors than progress values, the color array cycles. `),v()(),y$1(45,`tr`)(46,`td`,4)(47,`b`),ie(48,`backgroundColorCircle`),v()(),y$1(49,`td`,5),ie(50,`string`),v(),y$1(51,`td`,6),ie(52,`var(--cds-global-color-gray-100)`),v(),y$1(53,`td`,4),ie(54,`Color of the background ring behind the progress ring(s).`),v()(),y$1(55,`tr`)(56,`td`,4)(57,`b`),ie(58,`label`),v()(),y$1(59,`td`,5),ie(60,`number | string`),v(),y$1(61,`td`,6),ie(62,`undefined`),v(),y$1(63,`td`,4),ie(64,` Text shown in the center of the circle. Numeric values are formatted as a percentage (e.g. `),y$1(65,`code`),ie(66,`0.72 → "72%"`),v(),ie(67,`). String values are shown as-is. If not set, no label is rendered. `),v()(),y$1(68,`tr`)(69,`td`,4)(70,`b`),ie(71,`layoutStrategy`),v()(),y$1(72,`td`,5),ie(73,`'layered' | 'concentric'`),v(),y$1(74,`td`,6),ie(75,`'layered'`),v(),y$1(76,`td`,4)(77,`b`),ie(78,`layered`),v(),ie(79,`: all rings share the same radius and overlap. Best for comparing progress values against the same reference. `),y$1(80,`b`),ie(81,`concentric`),v(),ie(82,`: rings are nested with reducing radius. Best for showing multiple independent progress values in one visual. `),v()(),y$1(83,`tr`)(84,`td`,4)(85,`b`),ie(86,`Styling (CSS)`),v()(),y$1(87,`td`,5),ie(88,`width / height`),v(),y$1(89,`td`,6),ie(90,`100px / 100px`),v(),y$1(91,`td`,4),ie(92,` Size the circle by setting `),y$1(93,`code`),ie(94,`width`),v(),ie(95,` and `),y$1(96,`code`),ie(97,`height`),v(),ie(98,` on the `),y$1(99,`code`),ie(100,`clr-circle-progress-bar`),v(),ie(101,` element with plain CSS (any unit: px, %, rem, …). Ring thickness is derived automatically from the size and layout. `),v()()()()(),y$1(102,`div`,7)(103,`h3`,8),ie(104,`Code & Examples`),v(),y$1(105,`h4`),ie(106,`Basic`),v(),y$1(107,`p`),ie(108,`Minimal usage — a single progress value with defaults.`),v(),j$1(109,`clr-circle-progress-bar`,9)(110,`clr-code-snippet`,10),y$1(111,`h4`),ie(112,`Numeric label (auto-formatted as %)`),v(),y$1(113,`p`),ie(114,`When `),y$1(115,`code`),ie(116,`label`),v(),ie(117,` is a number, it is rendered as a percentage.`),v(),j$1(118,`clr-circle-progress-bar`,11)(119,`clr-code-snippet`,10),y$1(120,`h4`),ie(121,`Custom string label`),v(),y$1(122,`p`),ie(123,`Any string can be shown in the center.`),v(),j$1(124,`clr-circle-progress-bar`,11)(125,`clr-code-snippet`,10),y$1(126,`h4`),ie(127,`Layered layout`),v(),y$1(128,`p`),ie(129,`All rings share the same radius. Useful when comparing multiple values against the same reference.`),v(),j$1(130,`clr-circle-progress-bar`,12)(131,`clr-code-snippet`,10),y$1(132,`h4`),ie(133,`Concentric layout`),v(),y$1(134,`p`),ie(135,`Rings are nested with reducing radius. Good for showing several independent metrics at once.`),v(),j$1(136,`clr-circle-progress-bar`,13)(137,`clr-code-snippet`,10),y$1(138,`h4`),ie(139,`Cycling colors`),v(),y$1(140,`p`),ie(141,`If there are fewer colors than progress values, the color array cycles.`),v(),j$1(142,`clr-circle-progress-bar`,14)(143,`clr-code-snippet`,10),y$1(144,`h4`),ie(145,`Custom background color`),v(),y$1(146,`p`),ie(147,`Match the background ring to your palette.`),v(),j$1(148,`clr-circle-progress-bar`,15)(149,`clr-code-snippet`,10),y$1(150,`h4`),ie(151,`Different sizes`),v(),y$1(152,`p`),ie(153,`Ring thickness is derived automatically from the element's `),y$1(154,`code`),ie(155,`width`),v(),ie(156,`/`),y$1(157,`code`),ie(158,`height`),v(),ie(159,`.`),v(),y$1(160,`div`,16),j$1(161,`clr-circle-progress-bar`,17)(162,`clr-circle-progress-bar`,18)(163,`clr-circle-progress-bar`,19),v(),j$1(164,`clr-code-snippet`,10),y$1(165,`h4`),ie(166,`Empty / zero state`),v(),j$1(167,`clr-circle-progress-bar`,11)(168,`clr-code-snippet`,10),y$1(169,`h4`),ie(170,`Values above 1 are capped`),v(),j$1(171,`clr-circle-progress-bar`,11)(172,`clr-code-snippet`,10),v()()()),c&2&&(A$1(`title`,s.title),g(109),A$1(`progress`,UT(41,h)),g(),A$1(`clrCode`,s.htmlBasic),g(8),A$1(`progress`,UT(42,I))(`label`,.72)(`colors`,UT(43,_)),g(),A$1(`clrCode`,s.htmlNumericLabel),g(5),A$1(`progress`,UT(44,N))(`label`,`Loading`)(`colors`,UT(45,D)),g(),A$1(`clrCode`,s.htmlStringLabel),g(5),A$1(`progress`,UT(46,T))(`label`,`Layered`)(`colors`,UT(47,B)),g(),A$1(`clrCode`,s.htmlLayered),g(5),A$1(`progress`,UT(48,T))(`label`,`Concentric`)(`colors`,UT(49,B))(`layoutStrategy`,`concentric`),g(),A$1(`clrCode`,s.htmlConcentric),g(5),A$1(`progress`,UT(50,H))(`colors`,UT(51,R))(`layoutStrategy`,`concentric`),g(),A$1(`clrCode`,s.htmlCyclingColors),g(5),A$1(`progress`,UT(52,A))(`label`,.55)(`colors`,UT(53,U))(`backgroundColorCircle`,`var(--cds-alias-status-danger-tint)`),g(),A$1(`clrCode`,s.htmlCustomBackground),g(12),A$1(`progress`,UT(54,h)),g(),A$1(`progress`,UT(55,h)),g(),A$1(`progress`,UT(56,h)),g(),A$1(`clrCode`,s.htmlSizes),g(3),A$1(`progress`,UT(57,O))(`label`,0)(`colors`,UT(58,D)),g(),A$1(`clrCode`,s.htmlZero),g(3),A$1(`progress`,UT(59,P))(`label`,1)(`colors`,UT(60,_)),g(),A$1(`clrCode`,s.htmlFull))},dependencies:[z$1,SV,O$2,K$1,Fn,qhe,_e,y],encapsulation:2,changeDetection:1})}return a})();var ue=(()=>{class a{static ɵfac=function(c){return new(c||a)};static ɵmod=W$1({type:a});static ɵinj=z$2({imports:[K$1,Fn,qhe,_e,y,xp.forChild([{path:``,component:b}]),b]})}return a})();export{ue as ProgressCircleDemoModule};