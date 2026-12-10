import{t as y}from"./chunk-DP9vT-u8.js";import{n as z,t as N}from"./chunk-BaXGv2w2.js";import{$g as ne,Af as Fn,Am as W,Ap as O,C_ as qhe,Cf as Dae,Cv as y$1,Fv as zj,Jg as me,Kd as _e,Mv as zB,Nl as q4,Om as Vh,Ov as ye,Qd as A,Qh as g,Rh as ee$1,Sp as N$1,Tf as E,Tg as j,Uf as I,Ug as m2,V_ as tM,W_ as te$1,Wd as O$1,ap as K,b_ as q,bf as D8e,eh as Zt,em as Rt,ev as v,if as BB,jv as z$1,mv as we,nf as At,of as Be,rm as S,vg as ie$1,vp as M,xv as xp}from"./main-YLS5CCA4.js";function Q(r,s){r&1&&(y$1(0,`div`,7),ie$1(1,`Click to select me`),v())}function Y(r,s){r&1&&(y$1(0,`div`,7),ie$1(1,`I am the selected card`),v())}function Z(r,s){if(r&1){let a=ye();y$1(0,`div`,4)(1,`div`,19),N$1(`click`,function(){let n=te$1(a).$index,J=M();return ne(J.activateCard(n))}),y$1(2,`div`,6),ie$1(3),v(),S(4,Q,2,0,`div`,7),S(5,Y,2,0,`div`,7),v()()}if(r&2){let a=s.$implicit;g(),E(`card-active`,a.active),g(2),we(a.title),g(),I(a.active?-1:4),g(),I(a.active?5:-1)}}function ee(r,s){r&1&&(y$1(0,`clr-dropdown-menu`,20)(1,`button`,21),ie$1(2,`Edit`),v(),y$1(3,`button`,21),ie$1(4,`Duplicate`),v(),y$1(5,`button`,21),ie$1(6,`Delete`),v()())}var te=`
<div class="clr-row">
    <div class="clr-col-4">
        <div class="card card-active clickable">
            <div class="card-header">
                I am an active card
            </div>
            <div class="card-block">
                I am also clickable
            </div>
        </div>
    </div>
    <div class="clr-col-4">
        <div class="card clickable">
            <div class="card-header">
                I am a non active card
            </div>
            <div class="card-block">
                But I am clickable
            </div>
        </div>
    </div>
    <div class="clr-col-4">
        <div class="card">
            <div class="card-header">
                I am a non active card
            </div>
            <div class="card-block">
                And I am also not clickable
            </div>
        </div>
    </div>
</div>
`;var ie=`
<div class="card card-placeholder">
    <div class="card-header">
        Placeholder card
    </div>
    <div class="card-block">
        Card block
        <div>
            <a class="btn btn-link">Action</a>
        </div>
    </div>
</div>
`;var re=`
<div class="card">
    <div class="card-header">
        Card header with custom actions
        <clr-dropdown class="card-actions">
            <button type="button" class="btn btn-icon btn-link card-action dropdown-toggle" clrDropdownTrigger>
                <cds-icon shape="ellipsis-vertical"></cds-icon>
            </button>
            <clr-dropdown-menu clrPosition="bottom-right" *clrIfOpen>
                ...
            </clr-dropdown-menu>
        </clr-dropdown>
    </div>
    <div class="card-block">
        Card Block
    </div>
</div>
`;me.addIcons(tM);var x=(()=>{class r extends N{htmlExample=te;htmlExamplePlaceholder=ie;htmlExampleCustomActions=re;cards=[{title:`Selectable card`,active:!0},{title:`Selectable card`,active:!1},{title:`Selectable card`,active:!1}];activateCard(a){for(let l of this.cards)l.active=!1;this.cards[a].active=!0}constructor(){super(`cards`)}static ɵfac=function(l){return new(l||r)};static ɵcmp=O({type:r,selectors:[[`clr-cards-demo`]],hostVars:4,hostBindings:function(l,n){l&2&&E(`content-area`,!0)(`dox-content-panel`,!0)},features:[ee$1],decls:86,vars:4,consts:[[3,`title`],[`id`,`cards-header`,1,`component-summary`],[`id`,`design-guidelines`],[1,`clr-row`],[1,`clr-col-4`],[1,`card`,`clickable`],[1,`card-header`],[1,`card-block`],[`href`,`https://clarity.design/documentation/card`],[1,`clr-code`],[`id`,`examples`],[3,`clrCode`],[1,`card`,`card-placeholder`],[1,`btn`,`btn-link`],[1,`card`],[1,`card-actions`],[`type`,`button`,`clrDropdownTrigger`,``,1,`btn`,`btn-icon`,`btn-link`,`card-action`,`dropdown-toggle`],[`shape`,`ellipsis-vertical`],[`clrPosition`,`bottom-right`,4,`clrIfOpen`],[1,`card`,`selectable`,3,`click`],[`clrPosition`,`bottom-right`],[`type`,`button`,`clrDropdownItem`,``]],template:function(l,n){l&1&&(y$1(0,`clr-doc-wrapper`,0)(1,`article`)(2,`h5`,1),ie$1(3,` The Addons extend the default Clarity cards by providing following additional types: `),v(),y$1(4,`ul`)(5,`li`),ie$1(6,`Selectable card. The selected stays visually highlighted.`),v(),y$1(7,`li`),ie$1(8,`Placeholder card. Represents an empty card which can be filled by user actions.`),v()(),y$1(9,`h2`),ie$1(10,`Selectable card`),v(),y$1(11,`div`,2)(12,`h3`),ie$1(13,`Behavior`),v(),y$1(14,`p`),ie$1(15,` Only one card at the time can have the selection indicator. Compare this behavior to a radio button. Note the different hover style in the example below. `),v(),y$1(16,`h6`),ie$1(17,`Default clickable card (Standard Clarity)`),v(),y$1(18,`div`,3)(19,`div`,4)(20,`div`,5)(21,`div`,6),ie$1(22,`Default card`),v(),y$1(23,`div`,7),ie$1(24,` See the official `),y$1(25,`a`,8),ie$1(26,`Clarity documentation`),v(),ie$1(27,` for details. `),v()()()(),y$1(28,`h6`),ie$1(29,`Selectable card (Clarity Addons)`),v(),y$1(30,`div`,3),At(31,Z,6,5,`div`,4,Zt),v(),y$1(33,`h3`),ie$1(34,`Usage`),v(),y$1(35,`p`),ie$1(36,` On contrast to the default clickable-cards, the selectable card does not start an action, it is only marked as selected. Note that multiple selection is not supported. If you depend on multi-selection, use a different element such as a checkbox. A selectable card should have the class `),y$1(37,`code`,9),ie$1(38,`selectable`),v(),ie$1(39,` instead of the clarity-default `),y$1(40,`code`,9),ie$1(41,`clickable`),v(),ie$1(42,` class. Use the `),y$1(43,`code`,9),ie$1(44,`card-active`),v(),ie$1(45,` class to mark the currently selected one. `),v()(),y$1(46,`div`,10),j(47,`clr-code-snippet`,11),v(),y$1(48,`h2`),ie$1(49,`Placeholder card`),v(),ie$1(50,` The placeholder card represents an empty card by a dashed border. The style is provided by class `),y$1(51,`code`,9),ie$1(52,`card-placeholder`),v(),ie$1(53,`. All buttons inside a placeholder card should be flat (btn-link). `),y$1(54,`div`,3)(55,`div`,4)(56,`div`,12)(57,`div`,6),ie$1(58,`Placeholder card`),v(),y$1(59,`div`,7),ie$1(60,` Card block `),y$1(61,`div`)(62,`a`,13),ie$1(63,`Action`),v()()()()()(),j(64,`clr-code-snippet`,11),y$1(65,`h2`),ie$1(66,`Card with custom actions`),v(),ie$1(67,` To use a card with custom actions, use the classes `),y$1(68,`code`,9),ie$1(69,`card-actions`),v(),ie$1(70,` on the dropdown itself and `),y$1(71,`code`,9),ie$1(72,`card-action`),v(),ie$1(73,` on the dropdown-toggle. `),y$1(74,`div`,3)(75,`div`,4)(76,`div`,14)(77,`div`,6),ie$1(78,` Card header with custom actions `),y$1(79,`clr-dropdown`,15)(80,`button`,16),j(81,`cds-icon`,17),v(),Be(82,ee,7,0,`clr-dropdown-menu`,18),v()(),y$1(83,`div`,7),ie$1(84,`Card Block`),v()()()(),j(85,`clr-code-snippet`,11),v()()),l&2&&(A(`title`,n.title),g(31),Rt(n.cards),g(16),A(`clrCode`,n.htmlExample),g(17),A(`clrCode`,n.htmlExamplePlaceholder),g(21),A(`clrCode`,n.htmlExampleCustomActions))},dependencies:[z,O$1,m2,Vh,BB,D8e,zB,zj,q,q4,K,Fn,qhe,Dae,_e,y],encapsulation:2,changeDetection:1})}return r})();var ke=(()=>{class r{static ɵfac=function(l){return new(l||r)};static ɵmod=W({type:r});static ɵinj=z$1({imports:[K,Fn,qhe,_e,y,xp.forChild([{path:``,component:x}]),x]})}return r})();export{ke as CardsDemoModule};