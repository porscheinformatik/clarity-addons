import{n as z,t as N}from"./chunk-BaXGv2w2.js";import{Am as W,Ap as O,Cv as y,Qd as A,Qh as g,Rh as ee,Sp as N$1,Tf as E,Tg as j,Wd as O$1,Xf as Ie,ev as v,jv as z$1,q_ as u,vg as ie,xv as xp}from"./main-YLS5CCA4.js";var T=`
<html lang="en" clr-density="compact">
  ...
</html>
`;var I=`
import { DOCUMENT, Inject, Injectable } from '@angular/core';

export type Density = 'regular' | 'compact';

@Injectable({ providedIn: 'root' })
export class DensityService {
  constructor(@Inject(DOCUMENT) private document: Document) {}

  setDensity(density: Density): void {
    this.document.documentElement.setAttribute('clr-density', density);
  }
}
`;var w=`
<a class="nav-link nav-icon" role="button" tabindex="0" aria-label="Toggle density" (click)="toggleDensity()">
  <cds-icon [shape]="density === 'compact' ? 'ca-compact' : 'portrait'"></cds-icon>
</a>
`;var M=`
import { ClarityIcons, portraitIcon } from '@clr/angular';
import { compactIcon } from '@porscheinformatik/clr-addons';

ClarityIcons.addIcons(portraitIcon, compactIcon);
`;var p=(()=>{class o extends N{document;htmlExample=T;tsExample=I;menuExample=w;iconExample=M;constructor(a){super(`density`),this.document=a}get density(){return this.document.documentElement.getAttribute(`clr-density`)??`regular`}setDensity(a){this.document.documentElement.setAttribute(`clr-density`,a)}static ɵfac=function(r){return new(r||o)(u(Ie))};static ɵcmp=O({type:o,selectors:[[`clr-density-demo-docu`]],hostVars:4,hostBindings:function(r,n){r&2&&E(`content-area`,!0)(`dox-content-panel`,!0)},features:[ee],decls:77,vars:10,consts:[[3,`title`,`showTabs`],[1,`component-summary`],[1,`clr-code`],[`id`,`try-it`],[1,`btn-group`,`btn-outline`],[`type`,`button`,1,`btn`,3,`click`],[`id`,`integrate`],[`clrLanguage`,`html`,3,`clrCode`],[`clrLanguage`,`typescript`,3,`clrCode`],[`id`,`notes`],[1,`list`]],template:function(r,n){r&1&&(y(0,`clr-doc-wrapper`,0)(1,`article`)(2,`h5`,1),ie(3,` Density controls how much space components take up. Clarity offers `),y(4,`code`,2),ie(5,`regular`),v(),ie(6,` and `),y(7,`code`,2),ie(8,`compact`),v(),ie(9,`. Components, including the Datagrid and the TreeTable, adapt their row height, spacing and font size automatically. `),v(),y(10,`h2`,3),ie(11,`Try it`),v(),y(12,`div`,4)(13,`button`,5),N$1(`click`,function(){return n.setDensity(`regular`)}),ie(14,` Regular `),v(),y(15,`button`,5),N$1(`click`,function(){return n.setDensity(`compact`)}),ie(16,` Compact `),v()(),y(17,`h2`,6),ie(18,`Integrate density into your application`),v(),y(19,`p`),ie(20,` Density is driven by the `),y(21,`code`,2),ie(22,`clr-density`),v(),ie(23,` attribute. Clarity switches its CSS variables (row heights, paddings, font sizes) according to the attribute's value on any ancestor element. The Addons components, e.g. the TreeTable, read the same variables, so no additional configuration is needed. `),v(),y(24,`h3`),ie(25,`1. Set the attribute`),v(),y(26,`p`),ie(27,`Set the attribute on the `),y(28,`code`,2),ie(29,`<html>`),v(),ie(30,` element to apply it to the whole app:`),v(),j(31,`clr-code-snippet`,7),y(32,`p`),ie(33,` Without the attribute, the regular density is used. You can also set it on a single container to change the density of only that part of the page. `),v(),y(34,`h3`),ie(35,`2. Switch it at runtime`),v(),y(36,`p`),ie(37,`Change the attribute from code, e.g. in a small service:`),v(),j(38,`clr-code-snippet`,8),y(39,`p`),ie(40,`Persist the choice (e.g. in `),y(41,`code`,2),ie(42,`localStorage`),v(),ie(43,`) and apply it at startup if needed.`),v(),y(44,`h3`),ie(45,`3. Offer a density switch (optional)`),v(),y(46,`p`),ie(47,`For example as a toggle button in the header actions:`),v(),j(48,`clr-code-snippet`,7),y(49,`p`),ie(50,` The button shows the `),y(51,`code`,2),ie(52,`portrait`),v(),ie(53,` icon for regular and the `),y(54,`code`,2),ie(55,`ca-compact`),v(),ie(56,` icon (from the addons icon set) for compact. Both have to be registered: `),v(),j(57,`clr-code-snippet`,8),y(58,`h2`,9),ie(59,`Notes`),v(),y(60,`ul`,10)(61,`li`),ie(62,` The attribute value must be exactly `),y(63,`code`,2),ie(64,`compact`),v(),ie(65,` or `),y(66,`code`,2),ie(67,`regular`),v(),ie(68,`. `),v(),y(69,`li`),ie(70,` Use the Clarity CSS variables (e.g. `),y(71,`code`,2),ie(72,`--clr-base-*`),v(),ie(73,`, `),y(74,`code`,2),ie(75,`--clr-table-cell-height`),v(),ie(76,`) instead of fixed sizes in your own styles, so they follow the density as well. `),v()()()()),r&2&&(A(`title`,n.title)(`showTabs`,!1),g(13),E(`active`,n.density===`regular`),g(2),E(`active`,n.density===`compact`),g(16),A(`clrCode`,n.htmlExample),g(7),A(`clrCode`,n.tsExample),g(10),A(`clrCode`,n.menuExample),g(9),A(`clrCode`,n.iconExample))},dependencies:[z,O$1],encapsulation:2})}return o})();var F=(()=>{class o{static ɵfac=function(r){return new(r||o)};static ɵmod=W({type:o});static ɵinj=z$1({imports:[xp.forChild([{path:``,component:p}]),p]})}return o})();export{F as DensityDemoModule};