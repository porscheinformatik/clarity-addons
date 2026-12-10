import{t as y}from"./chunk-DP9vT-u8.js";import{n as z,t as N}from"./chunk-BaXGv2w2.js";import{Af as Fn,Am as W,Ap as O,C_ as qhe,Cv as y$1,Jg as me,Kd as _e,Qd as A$1,Qh as g,Rh as ee,Tf as E,Tg as j,Wd as O$1,ap as K$1,bh as c3e,et as Dg,ev as v,jv as z$1,vg as ie,xv as xp}from"./main-YLS5CCA4.js";var A=`
<div class="parent">
    <clr-icon-avatar class="demo-avatar"></clr-icon-avatar>
    <span>John Doe</span>
</div>

.parent {
    display: flex;
    align-items: center;
}

.demo-avatar {
    margin-right: .5rem;
}
`;var P=`
<div class="parent">
    <clr-icon-avatar class="demo-avatar avatar-large" clrSize="48"></clr-icon-avatar>
    <span>John Doe</span>
</div>
`;var w=`
<div class="parent">
    <clr-icon-avatar class="demo-avatar avatar-large" clrSize="48" clrShape="factory"></clr-icon-avatar>
    <span>Smith Inc.</span>
</div>
`;var L=`

ClarityIcons.addIcons(factoryIcon);
`;me.addIcons(c3e);var h=(()=>{class a extends N{htmlExample=A;htmlExample2=P;htmlExample3=w;tsExample1=L;constructor(){super(`icon-avatar`)}static ɵfac=function(n){return new(n||a)};static ɵcmp=O({type:a,selectors:[[`clr-icon-avatar-demo`]],hostVars:4,hostBindings:function(n,o){n&2&&E(`content-area`,!0)(`dox-content-panel`,!0)},features:[ee],decls:89,vars:5,consts:[[3,`title`],[1,`component-summary`],[`id`,`design-guidelines`],[1,`table`],[1,`left`],[1,`left`,`clr-hidden-xs-down`],[1,`clr-hidden-xs-down`],[1,`clr-hidden-sm-up`],[`id`,`code-examples`],[`id`,`examples`],[2,`display`,`flex`],[1,`parent`],[1,`demo-avatar`],[`href`,`#`],[3,`clrCode`],[1,`clr-code`],[`clrSize`,`48`,1,`demo-avatar`,`avatar-large`],[`clrSize`,`48`,`clrShape`,`factory`,1,`demo-avatar`,`avatar-large`],[`clrLanguage`,`typescript`,3,`clrCode`]],template:function(n,o){n&1&&(y$1(0,`clr-doc-wrapper`,0)(1,`article`)(2,`h5`,1),ie(3,`The icon avatar is used to display an avatar containing a Clarity icon.`),v(),y$1(4,`div`,2)(5,`h3`),ie(6,`Summary of Options`),v(),y$1(7,`table`,3)(8,`thead`)(9,`tr`)(10,`th`,4),ie(11,`Input`),v(),y$1(12,`th`,5),ie(13,`Values`),v(),y$1(14,`th`,6),ie(15,`Default`),v(),y$1(16,`th`,4),ie(17,`Effect`),v()()(),y$1(18,`tbody`)(19,`tr`)(20,`td`,4)(21,`b`),ie(22,`clrShape`),v(),y$1(23,`div`,7),ie(24,`Type: string`),v(),y$1(25,`div`,7),ie(26,`Default: 'user'`),v()(),y$1(27,`td`,5),ie(28,`String`),v(),y$1(29,`td`,6),ie(30,`undefined`),v(),y$1(31,`td`,4),ie(32,`The shape of the Clarity icon that gets displayed`),v()(),y$1(33,`tr`)(34,`td`,4)(35,`b`),ie(36,`clrSize`),v(),y$1(37,`div`,7),ie(38,`Type: Number`),v(),y$1(39,`div`,7),ie(40,`Default: 24`),v()(),y$1(41,`td`,5),ie(42,`Number`),v(),y$1(43,`td`,6),ie(44,`24`),v(),y$1(45,`td`,4),ie(46,`Defines the size of the icon avatar in px`),v()()()()(),y$1(47,`div`,8)(48,`h3`,9),ie(49,`Code & Examples`),v(),y$1(50,`h4`),ie(51,`Standard behaviour`),v(),y$1(52,`p`),ie(53,` The icon avatar gets a hover effect when hovering over anything inside his direct parent. See it in action by hovering over the name. Default icon shape is "user". `),v(),y$1(54,`div`,10)(55,`div`,11),j(56,`clr-icon-avatar`,12),y$1(57,`a`,13),ie(58,`John Doe`),v()()(),j(59,`clr-code-snippet`,14),y$1(60,`h4`),ie(61,`Larger size`),v(),y$1(62,`p`),ie(63,`For a larger size of the avatar set the `),y$1(64,`code`,15),ie(65,`clrSize`),v(),ie(66,` attribute.`),v(),y$1(67,`div`,10)(68,`div`,11),j(69,`clr-icon-avatar`,16),y$1(70,`a`,13),ie(71,`John Doe`),v()()(),j(72,`clr-code-snippet`,14),y$1(73,`h4`),ie(74,`Setting a different shape`),v(),y$1(75,`p`),ie(76,`For a different shape of the avatar set the `),y$1(77,`code`,15),ie(78,`clrShape`),v(),ie(79,` attribute`),v(),y$1(80,`div`,10)(81,`div`,11),j(82,`clr-icon-avatar`,17),y$1(83,`a`,13),ie(84,`Smith Inc.`),v()()(),j(85,`clr-code-snippet`,14),y$1(86,`p`),ie(87,`In order to use icons which are not part of the Core Clarity Icons, import the icon as follows:`),v(),j(88,`clr-code-snippet`,18),v()()()),n&2&&(A$1(`title`,o.title),g(59),A$1(`clrCode`,o.htmlExample),g(13),A$1(`clrCode`,o.htmlExample2),g(13),A$1(`clrCode`,o.htmlExample3),g(3),A$1(`clrCode`,o.tsExample1))},dependencies:[z,Dg,O$1,K$1,Fn,qhe,_e,y],styles:[`.parent[_ngcontent-%COMP%]{cursor:pointer;display:flex;align-items:center}.demo-avatar[_ngcontent-%COMP%]{margin-right:.5rem}.avatar-large[_ngcontent-%COMP%]{font-size:1rem}`],changeDetection:1})}return a})();var K=(()=>{class a{static ɵfac=function(n){return new(n||a)};static ɵmod=W({type:a});static ɵinj=z$1({imports:[K$1,Fn,qhe,_e,y,xp.forChild([{path:``,component:h}]),h]})}return a})();export{K as IconAvatarDemoModule};