import{t as y}from"./chunk-DP9vT-u8.js";import{n as z,t as N$1}from"./chunk-BaXGv2w2.js";import{$d as Ae,$g as ne,$p as Rpe,A_ as rT,Af as Fn$1,Am as W$1,Ap as O,Bl as qg,C_ as qhe,Cv as y$1,Dp as Nl,En as Kg,Ep as Nde,F_ as si,Fp as Oz,Fr as Pn,Ft as Gg,Gg as m4,Gi as V8,Hf as Hz,Hn as M8,Kd as _e,Kr as Qg,Mm as W9e,Og as je$1,Oh as dA,Ov as ye,Qd as A,Qh as g,Rh as ee,Sp as N$2,Sv as xv,T_ as qle,Tf as E$1,Tg as j,Tt as Fn,Vi as Un,Vo as d2,W_ as te,Wd as O$1,Yg as ms,_m as UT,ap as K,b_ as q,bd as y0,ch as _s,ci as S8,dc as jg,dp as L,eg as g4,em as Rt$1,ev as v,h_ as pT,jv as z$1,kl as pu,kp as Nz,la as Wg,mh as at$1,mr as O6,mv as we,nf as At,nm as Rz,od as x8,of as Be,og as gr,pc as jn,ph as are,qh as fD,s as $g,s_ as oi,sg as gs,sv as vt$1,tf as Ape,uf as CA,up as Ke$1,vg as ie,vp as M,xp as Mi,xv as xp,zh as en}from"./main-YLS5CCA4.js";function Xe(a,d){if(a&1){let i=ye();y$1(0,`clr-checkbox-wrapper`)(1,`input`,3),N$2(`change`,function(){let r=te(i).$implicit,x=M();return ne(x.toggleSelection(r.value))}),v(),y$1(2,`label`,4),ie(3),gr(4,`titlecase`),v()()}if(a&2){let i=d.$implicit,m=M();g(),A(`name`,i.key)(`checked`,m.isSelected(i.value)),g(),A(`for`,i.key),g(),we(_s(4,4,i.key))}}var N=(()=>{class a{RoleEnum=E;selectedRoles=Ae(/* @__PURE__ */ new Set);changes=W9e(this.selectedRoles).pipe(je$1(i=>Array.from(i)));isActive(){return this.selectedRoles().size>0}accepts(i){return this.isSelected(i?.value?.roleType)}isSelected(i){return this.selectedRoles().has(i)}toggleSelection(i){if(this.isSelected(i)){this.selectedRoles.update(m=>(m.delete(i),new Set(m)));return}this.selectedRoles.update(m=>(m.add(i),new Set(m)))}clearFilter(){this.selectedRoles.set(/* @__PURE__ */ new Set)}static ɵfac=function(m){return new(m||a)};static ɵcmp=O({type:a,selectors:[[`clr-role-type-filter`]],decls:6,vars:2,consts:[[1,`btn`,`btn-sm`,`btn-icon`,`btn-link`,`btn-trash`,3,`click`],[`shape`,`trash`],[`cds-layout`,`m-t:xs`],[`type`,`checkbox`,`clrCheckbox`,``,3,`change`,`name`,`checked`],[3,`for`]],template:function(m,r){m&1&&(y$1(0,`button`,0),N$2(`click`,function(){return r.clearFilter()}),j(1,`cds-icon`,1),v(),y$1(2,`clr-checkbox-container`,2),At(3,Xe,5,6,`clr-checkbox-wrapper`,null,rT),gr(5,`keyvalue`),v()),m&2&&(g(3),Rt$1(_s(5,0,r.RoleEnum)))},dependencies:[q,m4,Ke$1,Nl,Nde,g4,jn,at$1,pu,dA,CA],styles:[`.btn-trash[_ngcontent-%COMP%]{position:absolute;top:15px;right:40px;padding:0}`]})}return a})();var We=[`exportTreetable`];var Ve=()=>({hidden:!1});var Ge=()=>({hidden:!0});function Ke(a,d){if(a&1&&(y$1(0,`clr-tab-content`),j(1,`clr-code-snippet`,30),v()),a&2){let i=M();g(),A(`clrCode`,i.htmlExampleColumnResizing)}}function Ye(a,d){if(a&1&&(y$1(0,`clr-tab-content`),j(1,`clr-code-snippet`,86),v()),a&2){let i=M();g(),A(`clrCode`,i.tsExampleColumnResizing)(`clrLanguage`,`typescript`)}}function qe(a,d){if(a&1&&(y$1(0,`clr-tt-row`,87)(1,`clr-tt-cell`),ie(2),v(),y$1(3,`clr-tt-cell`),ie(4),v(),j(5,`clr-tt-cell`),v()),a&2){let i=d.$implicit,m=d.clrTtNode,r=d.isLeaf;A(`clrExpandable`,!r)(`clrExpanded`,!0)(`clrTtItem`,m),g(2),we(i.value?.name),g(2),we(i.value?.role)}}function je(a,d){if(a&1&&(y$1(0,`clr-tt-row`,87)(1,`clr-tt-cell`),ie(2),v(),y$1(3,`clr-tt-cell`),ie(4),v(),j(5,`clr-tt-cell`),v()),a&2){let i=d.$implicit,m=d.clrTtNode,r=d.isLeaf;A(`clrExpandable`,!r)(`clrExpanded`,!0)(`clrTtItem`,m),g(2),we(i.value?.name),g(2),we(i.value?.role)}}function Je(a,d){if(a&1&&(y$1(0,`clr-tt-row`,87)(1,`clr-tt-cell`),ie(2),v(),y$1(3,`clr-tt-cell`),ie(4),v(),y$1(5,`clr-tt-cell`),ie(6),gr(7,`titlecase`),v()()),a&2){let i=d.$implicit,m=d.clrTtNode,r=d.isLeaf;A(`clrExpandable`,!r)(`clrExpanded`,!0)(`clrTtItem`,m),g(2),we(i.value.name),g(2),we(i.value.role),g(2),we(_s(7,6,i.value.roleType))}}function Qe(a,d){if(a&1&&(y$1(0,`clr-tt-row`,87)(1,`clr-tt-cell`),ie(2),v(),y$1(3,`clr-tt-cell`),ie(4),v(),y$1(5,`clr-tt-cell`),ie(6),gr(7,`titlecase`),v()()),a&2){let i=d.$implicit,m=d.clrTtNode,r=d.isLeaf;A(`clrExpandable`,!r)(`clrExpanded`,!0)(`clrTtItem`,m),g(2),we(i.value.name),g(2),we(i.value.role),g(2),we(_s(7,6,i.value.roleType))}}function $e(a,d){if(a&1&&(y$1(0,`clr-tt-row`,87)(1,`clr-tt-cell`),ie(2),v(),y$1(3,`clr-tt-cell`),ie(4),v(),y$1(5,`clr-tt-cell`),ie(6),gr(7,`titlecase`),v()()),a&2){let i=d.$implicit,m=d.clrTtNode,r=d.isLeaf;A(`clrExpandable`,!r)(`clrExpanded`,!0)(`clrTtItem`,m),g(2),we(i.value.name),g(2),we(i.value.role),g(2),we(_s(7,6,i.value.roleType))}}function Ze(a,d){if(a&1&&(y$1(0,`clr-tt-row`,87)(1,`clr-tt-cell`),ie(2),v(),y$1(3,`clr-tt-cell`),ie(4),v(),y$1(5,`clr-tt-cell`),ie(6),gr(7,`titlecase`),v()()),a&2){let i=d.$implicit,m=d.clrTtNode,r=d.isLeaf;A(`clrExpandable`,!r)(`clrExpanded`,!0)(`clrTtItem`,m),g(2),we(i.value.name),g(2),we(i.value.role),g(2),we(_s(7,6,i.value.roleType))}}function et(a,d){if(a&1&&(y$1(0,`clr-tab-content`),j(1,`clr-code-snippet`,30),v()),a&2){let i=M();g(),A(`clrCode`,i.htmlExampleBuiltInFilter)}}function tt(a,d){if(a&1&&(y$1(0,`clr-tab-content`),j(1,`clr-code-snippet`,86),v()),a&2){let i=M();g(),A(`clrCode`,i.tsExampleBuiltInFilterFunction)(`clrLanguage`,`typescript`)}}function lt(a,d){if(a&1&&(y$1(0,`clr-tt-row`,87)(1,`clr-tt-cell`),ie(2),v(),y$1(3,`clr-tt-cell`),ie(4),v(),y$1(5,`clr-tt-cell`),ie(6),gr(7,`titlecase`),v()()),a&2){let i=d.$implicit,m=d.clrTtNode,r=d.isLeaf;A(`clrExpandable`,!r)(`clrExpanded`,!0)(`clrTtItem`,m),g(2),we(i.value.name),g(2),we(i.value.role),g(2),we(_s(7,6,i.value.roleType))}}function rt(a,d){if(a&1&&(y$1(0,`clr-tab-content`),j(1,`clr-code-snippet`,30),v()),a&2){let i=M();g(),A(`clrCode`,i.htmlExampleCustomFilter)}}function it(a,d){if(a&1&&(y$1(0,`clr-tab-content`),j(1,`clr-code-snippet`,86),v()),a&2){let i=M();g(),A(`clrCode`,i.tsExampleCustomFilter)(`clrLanguage`,`typescript`)}}function nt(a,d){a&1&&(gs(0),ie(1,`Name`),ms())}function at(a,d){a&1&&ie(0,` Role `)}function ct(a,d){a&1&&(gs(0),ie(1,`Type`),ms())}function ot(a,d){if(a&1&&(y$1(0,`clr-tt-row`,88)(1,`clr-tt-cell`),ie(2),v(),y$1(3,`clr-tt-cell`),ie(4),v(),y$1(5,`clr-tt-cell`),ie(6),gr(7,`titlecase`),v()()),a&2){let i=d.$implicit,m=d.clrTtNode;A(`clrExpandable`,!!i.children?.length)(`clrTtItem`,m),g(2),we(i.value.name),g(2),we(i.value.role),g(2),we(_s(7,5,i.value.roleType))}}var mt=`
<clr-treetable>
    <clr-tt-column>Name</clr-tt-column>
    <clr-tt-column>Role</clr-tt-column>
    <clr-tt-column>Random Number</clr-tt-column>
    <clr-tt-column>Random Date</clr-tt-column>

    <clr-tt-row>
        <clr-tt-cell>David Wallace</clr-tt-cell>
        <clr-tt-cell>CFO</clr-tt-cell>
        <clr-tt-cell>2</clr-tt-cell>
        <clr-tt-cell>2nd of August</clr-tt-cell>

        <clr-tt-row>
            <clr-tt-cell>Michael Scott</clr-tt-cell>
            <clr-tt-cell>Regional Manager</clr-tt-cell>
            <clr-tt-cell>19</clr-tt-cell>
            <clr-tt-cell>3rd of April</clr-tt-cell>

            <clr-tt-row>
                <clr-tt-cell>Dwight K. Schrute</clr-tt-cell>
                <clr-tt-cell>Assistant to the Regional Manager</clr-tt-cell>
                <clr-tt-cell>290</clr-tt-cell>
                <clr-tt-cell>17th of May</clr-tt-cell>
            </clr-tt-row>
            ...
        </clr-tt-row>
    </clr-tt-row>
</clr-treetable>`;var dt=`
<clr-treetable [clrClickableRows]="false">
    <clr-tt-column>Name</clr-tt-column>
    <clr-tt-column>Role</clr-tt-column>
    <clr-tt-column>Actor</clr-tt-column>

    <clr-tt-row [clrExpanded]="true">
        <clr-tt-cell>David Wallace</clr-tt-cell>
        <clr-tt-cell>CFO</clr-tt-cell>
        <clr-tt-cell><a target="_blank" href="https://www.google.com">Some actor</a></clr-tt-cell>
    </clr-tt-row>
    ...
</clr-treetable>`;var st=`
<clr-treetable>
    <clr-tt-column class="clr-col-9">Some column</clr-tt-column>
    <clr-tt-column class="clr-col-3">Some other column</clr-tt-column>
    <clr-tt-row clrExpandable="true">
        ...
    </clr-tt-row>
</clr-treetable>`;var pt=`
<clr-treetable>
  <clr-tt-column
    [clrTtColumnSize]="width()"
    (clrTtColumnResize)="onColumnResize($event)"
  >
    Some column
  </clr-tt-column>
  <clr-tt-column [clrTtColumnSize]="400"> Some other column </clr-tt-column>

  <clr-tt-row clrExpandable="true">
    <clr-tt-cell>Lorem ipsum dolor sit amet</clr-tt-cell>
    <clr-tt-cell>2</clr-tt-cell>

    <clr-tt-row>
      <clr-tt-cell>Lorem ipsum dolor sit amet</clr-tt-cell>
      <clr-tt-cell>3</clr-tt-cell>
    </clr-tt-row>
  </clr-tt-row>

  <clr-tt-row>
    <clr-tt-cell>Lorem ipsum dolor sit amet</clr-tt-cell>
    <clr-tt-cell>1</clr-tt-cell>
  </clr-tt-row>
</clr-treetable>
`;var ut=`
export class TreetableDemo {
  protected readonly width = signal(400);

  protected onColumnResize(width: number): void {
    // width is the new column width in px (min 48px)
    this.width.set(width);
  }
}`;var Et=`
<clr-treetable>
  <clr-tt-column>Some column</clr-tt-column>
  <clr-tt-column>Some other column</clr-tt-column>
  <clr-tt-row clrExpandable="true">
    <clr-tt-action-overflow>
      <button class="action-item">Test Action</button>
    </clr-tt-action-overflow>
    <clr-tt-cell>Lorem ipsum dolor sit amet</clr-tt-cell>
    <clr-tt-cell>2</clr-tt-cell>
    <clr-tt-row>
      <clr-tt-cell>Lorem ipsum dolor sit amet</clr-tt-cell>
      <clr-tt-cell>3</clr-tt-cell>
    </clr-tt-row>
  </clr-tt-row>
  <clr-tt-row>
    <clr-tt-cell>Lorem ipsum dolor sit amet</clr-tt-cell>
    <clr-tt-cell>1</clr-tt-cell>
  </clr-tt-row>
</clr-treetable>
`;var xt=`
<clr-treetable>
  <clr-tt-column>Name</clr-tt-column>
  <clr-tt-column>Role</clr-tt-column>
  <clr-tt-column>Supervisor</clr-tt-column>

  <clr-tt-row
    *clrTtItems="let employee of hierarchy; getChildren: getChildren; clrTtNode as item; isLeaf as isLeaf"
    [clrExpandable]="!isLeaf"
    [clrExpanded]="true"
    [clrTtItem]="item"
  >
    <clr-tt-cell>{{ employee.value.name }}</clr-tt-cell>
    <clr-tt-cell>{{ employee.value.role }}</clr-tt-cell>
    <clr-tt-cell></clr-tt-cell>
  </clr-tt-row>
</clr-treetable>
`;var St=`
<clr-treetable [(clrTtSelected)]="selected">
  <clr-tt-column>Name</clr-tt-column>
  <clr-tt-column>Role</clr-tt-column>
  <clr-tt-column>Supervisor</clr-tt-column>

  <clr-tt-row
    *clrTtItems="let employee of hierarchy; getChildren: getChildren; clrTtNode as item; isLeaf as isLeaf"
    [clrExpandable]="!isLeaf"
    [clrExpanded]="true"
    [clrTtItem]="item"
  >
    <clr-tt-cell>{{ employee.value.name }}</clr-tt-cell>
    <clr-tt-cell>{{ employee.value.role }}</clr-tt-cell>
    <clr-tt-cell></clr-tt-cell>
  </clr-tt-row>
</clr-treetable>
`;var ht=`
<clr-treetable [(clrTtSelected)]="selected" [clrTtAutoParentSelection]="false">
  <clr-tt-column>Name</clr-tt-column>
  <clr-tt-column>Role</clr-tt-column>
  <clr-tt-column>Supervisor</clr-tt-column>

  <clr-tt-row
    *clrTtItems="let employee of hierarchy; getChildren: getChildren; clrTtNode as item; isLeaf as isLeaf"
    [clrExpandable]="!isLeaf"
    [clrExpanded]="true"
    [clrTtItem]="item"
  >
    <clr-tt-cell>{{ employee.value.name }}</clr-tt-cell>
    <clr-tt-cell>{{ employee.value.role }}</clr-tt-cell>
    <clr-tt-cell></clr-tt-cell>
  </clr-tt-row>
</clr-treetable>
`;var bt=`
<clr-treetable>
  <clr-tt-column [clrTtSortBy]="nameComparator" [(clrTtSortOrder)]="sortOrder">Name</clr-tt-column>
  <clr-tt-column>Role</clr-tt-column>
  <clr-tt-column>Supervisor</clr-tt-column>

  <clr-tt-row
    *clrTtItems="let employee of hierarchy; getChildren: getChildren; clrTtNode as item; isLeaf as isLeaf"
    [clrExpandable]="!isLeaf"
    [clrExpanded]="true"
    [clrTtItem]="item"
  >
    <clr-tt-cell>{{ employee.value.name }}</clr-tt-cell>
    <clr-tt-cell>{{ employee.value.role }}</clr-tt-cell>
    <clr-tt-cell></clr-tt-cell>
  </clr-tt-row>
</clr-treetable>
`;var Tt=`
<clr-treetable>
  <clr-tt-column [clrTtSortBy]="nameComparator" [(clrTtSortOrder)]="descOrder">Name</clr-tt-column>
  <clr-tt-column>Role</clr-tt-column>
  <clr-tt-column>Supervisor</clr-tt-column>

  <clr-tt-row
    *clrTtItems="let employee of hierarchy; getChildren: getChildren; clrTtNode as item; isLeaf as isLeaf"
    [clrExpandable]="!isLeaf"
    [clrExpanded]="true"
    [clrTtItem]="item"
  >
    <clr-tt-cell>{{ employee.value.name }}</clr-tt-cell>
    <clr-tt-cell>{{ employee.value.role }}</clr-tt-cell>
    <clr-tt-cell></clr-tt-cell>
  </clr-tt-row>
</clr-treetable>
`;var ft=`
<clr-treetable>
  <clr-tt-column>
    Name
    <clr-tt-string-filter [clrTtStringFilter]="nameFilter" [clrTtFilterPlaceholder]="'Name'"></clr-tt-string-filter>
  </clr-tt-column>
  <clr-tt-column>
    Role
    <clr-tt-string-filter [clrTtStringFilter]="roleFilter" [clrTtFilterPlaceholder]="'Role'"></clr-tt-string-filter>
  </clr-tt-column>
  <clr-tt-column>Supervisor</clr-tt-column>

  <clr-tt-row
    *clrTtItems="let member of orgUnitHierarchy; getChildren: getChildren; clrTtNode as item; isLeaf as isLeaf"
    [clrExpandable]="!isLeaf"
    [clrExpanded]="true"
    [clrTtItem]="item"
  >
    <clr-tt-cell>{{ member.value.name }}</clr-tt-cell>
    <clr-tt-cell>{{ member.value.role }}</clr-tt-cell>
    <clr-tt-cell></clr-tt-cell>
  </clr-tt-row>
</clr-treetable>
`;var yt=`
nameFilter: ClrTreetableStringFilterFunction<OrganizationUnitMember> = (item: OrganizationUnitMember, search: string): boolean =>
  item?.value?.name?.toLowerCase().includes(search.toLowerCase());

roleFilter: ClrTreetableStringFilterFunction<OrganizationUnitMember> = (item: OrganizationUnitMember, search: string): boolean =>
  item?.value?.role?.toLowerCase().includes(search.toLowerCase());
`;var gt=`
<clr-treetable>
  <clr-tt-column>Name</clr-tt-column>
  <clr-tt-column>Role</clr-tt-column>
  <clr-tt-column>
    Type
    <clr-tt-filter [clrTtFilter]="roleTypeFilter">
      <clr-role-type-filter #roleTypeFilter />
    </clr-tt-filter>
  </clr-tt-column>

  <clr-tt-row
    *clrTtItems="let member of orgUnitMemberHierarchy; getChildren: getChildren; clrTtNode as item; isLeaf as isLeaf"
    [clrExpandable]="!isLeaf"
    [clrExpanded]="true"
    [clrTtItem]="item"
  >
    <clr-tt-cell>{{ member.value.name }}</clr-tt-cell>
    <clr-tt-cell>{{ member.value.role }}</clr-tt-cell>
    <clr-tt-cell>{{ member.value.roleType | titlecase }}</clr-tt-cell>
  </clr-tt-row>
</clr-treetable>
`;var wt=`
<clr-treetable>
  <clr-tt-column>Name</clr-tt-column>
</clr-treetable>
`;var Ct=`
<clr-treetable>
  <clr-tt-column>Name</clr-tt-column>
  <clr-tt-placeholder>No entries found</clr-tt-placeholder>
</clr-treetable>
`;var vt=`
<clr-treetable class="treetable-placeholder-wide">
  <clr-tt-column>Name</clr-tt-column>
</clr-treetable>
`;var _t=`
<clr-export-treetable-button [treetable]="treetable()" [treetableRef]="treetableRef()" exportTitlePrefix="employees" />

<clr-treetable #exportTreetable [(clrTtSelected)]="selectedForExport">
  <clr-tt-column clrTtField="value.name">Name</clr-tt-column>
  <clr-tt-column clrTtField="value.role">Role</clr-tt-column>
  <clr-tt-column clrTtField="value.roleType">Type</clr-tt-column>

  <clr-tt-row
    *clrTtItems="let member of orgUnitMemberHierarchy; getChildren: getChildren; clrTtNode as item"
    [clrExpandable]="!!member.children?.length"
    [clrTtItem]="item"
  >
    <clr-tt-cell>{{ member.value.name }}</clr-tt-cell>
    <clr-tt-cell>{{ member.value.role }}</clr-tt-cell>
    <clr-tt-cell>{{ member.value.roleType }}</clr-tt-cell>
  </clr-tt-row>
</clr-treetable>
`;var Lt=`
export class MyComponent {
  readonly treetable = viewChild<ClrTreetable<OrganizationUnitMember>>('exportTreetable');
  readonly treetableRef = viewChild('exportTreetable', { read: ElementRef });
}
`;var Rt=`
<clr-treetable>
  <clr-tt-column>
    <ng-container *clrTtHideableColumn="{ hidden: false }">Name</ng-container>
  </clr-tt-column>
  <clr-tt-column>
    <ng-template [clrTtHideableColumn]="{ hidden: false }" (clrTtHiddenChange)="log('HiddenChange', $event)">
      Role
    </ng-template>
  </clr-tt-column>
  <clr-tt-column>
    <ng-container *clrTtHideableColumn="{ hidden: true }">Type</ng-container>
  </clr-tt-column>

  <clr-tt-row clrExpandable="true">
    <clr-tt-cell>Bob</clr-tt-cell>
    <clr-tt-cell>CEO</clr-tt-cell>
    <clr-tt-cell>Lead</clr-tt-cell>

    <clr-tt-row clrExpandable="true">
      <clr-tt-cell>Alice</clr-tt-cell>
      <clr-tt-cell>Head of Sales</clr-tt-cell>
      <clr-tt-cell>Lead</clr-tt-cell>

      <clr-tt-row>
        <clr-tt-cell>Frank</clr-tt-cell>
        <clr-tt-cell>Sales Manager 1</clr-tt-cell>
        <clr-tt-cell>Manager</clr-tt-cell>
      </clr-tt-row>

      <clr-tt-row>
        <clr-tt-cell>Charlie</clr-tt-cell>
        <clr-tt-cell>Sales Manager 2</clr-tt-cell>
        <clr-tt-cell>Manager</clr-tt-cell>
      </clr-tt-row>
    </clr-tt-row>

    <clr-tt-row clrExpandable="true">
      <clr-tt-cell>Grace</clr-tt-cell>
      <clr-tt-cell>Head of Engineering</clr-tt-cell>
      <clr-tt-cell>Lead</clr-tt-cell>

      <clr-tt-row>
        <clr-tt-cell>Hank</clr-tt-cell>
        <clr-tt-cell>Engineering Manager 1</clr-tt-cell>
        <clr-tt-cell>Manager</clr-tt-cell>
      </clr-tt-row>

      <clr-tt-row>
        <clr-tt-cell>Karen</clr-tt-cell>
        <clr-tt-cell>Engineering Manager 2</clr-tt-cell>
        <clr-tt-cell>Manager</clr-tt-cell>
      </clr-tt-row>
    </clr-tt-row>
  </clr-tt-row>

  <clr-tt-footer></clr-tt-footer>
</clr-treetable>
`;var Mt=`
const RoleEnum = {
  Ceo: 'CEO',
  Lead: 'LEAD',
  Manager: 'MANAGER',
  Employee: 'EMPLOYEE',
} as const satisfies Record<string, string>;
type Role = (typeof RoleEnum)[keyof typeof RoleEnum];

@Component({
  selector: 'clr-role-type-filter',
  template: \`
    <button class="btn btn-sm btn-icon btn-link btn-trash" (click)="clearFilter()">
      <cds-icon shape="trash"></cds-icon>
    </button>
    <clr-checkbox-container cds-layout="m-t:xs">
      @for (role of RoleEnum | keyvalue; track $index) {
        <clr-checkbox-wrapper>
          <input
            type="checkbox"
            clrCheckbox
            [name]="role.key"
            [checked]="isSelected(role.value)"
            (change)="toggleSelection(role.value)"
          />
          <label [for]="role.key">{{ role.key | titlecase }}</label>
        </clr-checkbox-wrapper>
      }
    </clr-checkbox-container>
  \`,
  styles: \`
    .btn-trash {
      position: absolute;
      top: 10px;
      right: 40px;
      padding: 0;
    }
  \`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TreetableRoleTypeFilterComponent implements ClrTreetableFilterInterface<OrganizationUnitMember, Role[]> {
  protected readonly RoleEnum = RoleEnum;

  protected readonly selectedRoles = signal<Set<Role>>(new Set());
  readonly changes: Observable<Role[]> = toObservable(this.selectedRoles).pipe(
    map((roleSet) => Array.from(roleSet)),
  );

  isActive(): boolean {
    return this.selectedRoles().size > 0;
  }

  accepts(item: OrganizationUnitMember): boolean {
    return this.isSelected(item?.value?.roleType);
  }

  protected isSelected(role: Role) {
    return this.selectedRoles().has(role);
  }

  protected toggleSelection(role: Role) {
    if (this.isSelected(role)) {
      this.selectedRoles.update((current) => {
        current.delete(role);
        return new Set<Role>(current);
      });
      return;
    }

    this.selectedRoles.update((current) => {
      current.add(role);
      return new Set<Role>(current);
    });
  }

  protected clearFilter(): void {
    this.selectedRoles.set(new Set())
  }
}
`;var E={Ceo:`CEO`,Lead:`LEAD`,Manager:`MANAGER`,Employee:`EMPLOYEE`};var U=class{compare(d,i){return d.value.name.localeCompare(i.value.name)}};var W=(()=>{class a extends N$1{htmlExampleClickableRows=mt;htmlExampleClickableCaret=dt;htmlExampleCustomSize=st;htmlExampleColumnResizing=pt;tsExampleColumnResizing=ut;htmlExampleSingleRowAction=Et;htmlExampleSmartIterator=xt;htmlExampleSelection=St;htmlExampleNoAutoParentSelection=ht;htmlExampleCustomSorting=bt;htmlExamplePresorting=Tt;htmlExampleBuiltInFilter=ft;tsExampleBuiltInFilterFunction=yt;htmlExampleCustomFilter=gt;tsExampleCustomFilter=Mt;htmlExampleHideShow=Rt;htmlExampleEmptyPlaceholder=wt;htmlExampleEmptyPlaceholderWide=vt;htmlExampleEmptyPlaceholderContent=Ct;htmlExampleExport=_t;tsExampleExport=Lt;treetable=are(`exportTreetable`);treetableRef=are(`exportTreetable`,{read:L});constructor(){super(`treetable`)}orgUnitMemberHierarchy=[{id:`ceo`,value:{role:`CEO`,roleType:E.Ceo,name:`Bob`},children:[{id:`sales`,value:{role:`Head of Sales`,roleType:E.Lead,name:`Alice`},parent:{role:`CEO`,roleType:E.Ceo,name:`Bob`},children:[{id:`sales1`,value:{role:`Sales Manager 1`,roleType:E.Manager,name:`Frank`},parent:{role:`Head of Sales`,roleType:E.Lead,name:`Alice`},children:[]},{id:`sales2`,value:{role:`Sales Manager 2`,roleType:E.Manager,name:`Charlie`},parent:{role:`Head of Sales`,roleType:E.Lead,name:`Alice`},children:[]}]},{id:`engineering`,value:{role:`Head of Engineering`,roleType:E.Lead,name:`Grace`},parent:{role:`CEO`,roleType:E.Ceo,name:`Bob`},children:[{id:`eng1`,value:{role:`Engineering Manager 1`,roleType:E.Manager,name:`Hank`},parent:{role:`Head of Engineering`,roleType:E.Lead,name:`Grace`},children:[]},{id:`eng2`,value:{role:`Engineering Manager 2`,roleType:E.Manager,name:`Karen`},parent:{role:`Head of Engineering`,roleType:E.Lead,name:`Grace`},children:[]}]}]}];selected=[];selectedForExport=[];nameComparator=new U;sortOrder=0;descOrder=d2.DESC;width=Ae(400);getChildren=i=>i?.children??[];orgUnitMemberNameFilter=(i,m)=>i?.value?.name?.toLowerCase().includes(m.toLowerCase());orgUnitMemberRoleFilter=(i,m)=>i?.value?.role?.toLowerCase().includes(m.toLowerCase());onColumnResize(i){this.width.set(i)}onResetResize(){this.width.set(400)}log(i,...m){console.log(`Log: ${i}`,...m)}static ɵfac=function(m){return new(m||a)};static ɵcmp=O({type:a,selectors:[[`clr-treetable-demo`]],viewQuery:function(m,r){m&1&&xv(r.treetable,We,5)(r.treetableRef,We,5,L),m&2&&pT(2)},hostVars:4,hostBindings:function(m,r){m&2&&E$1(`content-area`,!0)(`dox-content-panel`,!0)},features:[ee],decls:1288,vars:61,consts:[[`roleTypeFilter`,``],[`exportTreetable`,``],[3,`title`],[1,`component-summary`],[`id`,`design-guidelines`],[`aria-labelledby`,`use-when`],[`id`,`use-when`],[`aria-labelledby`,`do-not-use`],[`id`,`do-not-use`],[1,`list`],[`href`,`https://clarity.design/documentation/tree-view`],[`aria-labelledby`,`behavior`],[`id`,`behavior`],[`aria-labelledby`,`behavior-sorting`],[`id`,`behavior-sorting`],[`aria-labelledby`,`behavior-filtering`],[`id`,`behavior-filtering`],[`aria-labelledby`,`technical-limitations`],[`id`,`technical-limitations`],[`aria-labelledby`,`summary-of-options`],[`id`,`summary-of-options`],[1,`table`],[1,`left`],[1,`left`,`clr-hidden-xs-down`],[1,`clr-hidden-xs-down`],[1,`clr-hidden-sm-up`],[`id`,`examples`],[`aria-labelledby`,`clickable-rows`],[`id`,`clickable-rows`],[`clrExpandable`,`true`],[3,`clrCode`],[`aria-labelledby`,`clickable-carets`],[`id`,`clickable-carets`],[1,`clr-code`],[3,`clrClickableRows`],[`clrExpandable`,`true`,3,`clrExpanded`],[`target`,`_blank`,`href`,`https://www.google.com`],[`aria-labelledby`,`single-row-actions`],[`id`,`single-row-actions`],[1,`action-item`],[`aria-labelledby`,`custom-column-sizing`],[`id`,`custom-column-sizing`],[1,`clr-col-9`],[1,`clr-col-3`],[`aria-labelledby`,`custom-column-resizing`],[`id`,`custom-column-resizing`],[3,`clrTtColumnResize`,`clrTtColumnSize`],[3,`clrTtColumnSize`],[`cds-layout`,`m-t:md`],[`cds-layout`,`m-t:sm`,1,`btn`,`btn-sm`,`btn-secondary`,3,`click`],[`clrTabLink`,``],[4,`clrIfActive`],[`aria-labelledby`,`smart-iterator`],[`id`,`smart-iterator`],[3,`clrExpandable`,`clrExpanded`,`clrTtItem`,4,`clrTtItems`,`clrTtItemsOf`,`clrTtItemsGetChildren`],[`aria-labelledby`,`selection`],[`id`,`selection`],[3,`clrTtSelectedChange`,`clrTtSelected`],[`aria-labelledby`,`auto-parent-selection`],[`id`,`auto-parent-selection`],[3,`clrTtSelectedChange`,`clrTtSelected`,`clrTtAutoParentSelection`],[`aria-labelledby`,`custom-sorting`],[`id`,`custom-sorting`],[1,`btn`,`btn-secondary`,3,`click`,`disabled`],[3,`clrTtSortOrderChange`,`clrTtSortBy`,`clrTtSortOrder`],[`aria-labelledby`,`pre-sorted`],[`id`,`pre-sorted`],[`aria-labelledby`,`filtering`],[`id`,`filtering`],[3,`clrTtStringFilter`,`clrTtFilterPlaceholder`],[`cds-layout`,`m-t:lg`],[3,`clrTtFilter`],[`aria-labelledby`,`empty-placeholder`],[`id`,`empty-placeholder`],[1,`treetable-placeholder-wide`],[`aria-labelledby`,`hide-show`],[`id`,`hide-show`],[4,`clrTtHideableColumn`],[3,`clrTtHiddenChange`,`clrTtHideableColumn`],[`aria-labelledby`,`export-treetable-button`],[`id`,`export-treetable-button`],[`exportTitlePrefix`,`employees`,3,`treetable`,`treetableRef`],[`clrTtField`,`value.name`],[`clrTtField`,`value.role`],[`clrTtField`,`value.roleType`],[3,`clrExpandable`,`clrTtItem`,4,`clrTtItems`,`clrTtItemsOf`,`clrTtItemsGetChildren`],[3,`clrCode`,`clrLanguage`],[3,`clrExpandable`,`clrExpanded`,`clrTtItem`],[3,`clrExpandable`,`clrTtItem`]],template:function(m,r){if(m&1){let x=ye();y$1(0,`clr-doc-wrapper`,2)(1,`article`)(2,`h5`,3),ie(3,`Treetables are for organizing hierarchical data with multiple columns.`),v(),y$1(4,`section`,4)(5,`section`,5)(6,`h3`,6),ie(7,`Use When`),v(),y$1(8,`p`),ie(9,` Use this component when you need to display a hierarchical data structure with multiple columns per entry. Make sure all entries use the same columns. E.g. the parent has a name and a description column, the child cannot have a name and a date column. `),v()(),y$1(10,`section`,7)(11,`h3`,8),ie(12,`Do not use`),v(),y$1(13,`p`),ie(14,`Avoid using this component in any of the following cases:`),v(),y$1(15,`ul`,9)(16,`li`),ie(17,`You require using a pagination. The treetable does not support paging.`),v(),y$1(18,`li`),ie(19,` The entries in your datastructure do not have multiple values (columns). Consider using a `),y$1(20,`a`,10),ie(21,`TreeView`),v(),ie(22,`. `),v(),y$1(23,`li`),ie(24,` Your elements need to be sorted. Since the data-rows are indented, a change of the order would cause confusion. `),v()()(),y$1(25,`section`,11)(26,`h3`,12),ie(27,`Behavior`),v(),y$1(28,`p`),ie(29,` Each entry can have none, one or multiple descendants. The first column of a descendant-row is indented to visualize the hierarchy. Parent rows are collapsed, i.e. all children rows are hidden initially. To display the children the user can either click on the leading caret-icon or the whole parent row, depending on the row-selection mode. Avoid the row-selection mode when the row contains individually clickable items. `),v(),y$1(30,`section`,13)(31,`h4`,14),ie(32,`Sorting`),v(),y$1(33,`p`),ie(34,` You can enable custom sorting by using recursive rendering. A treetable can have multiple root rows (top level). Sorting only occurs within the same level under the same parent: root rows are sorted among themselves and siblings are only sorted against each other. `),v()(),y$1(35,`section`,15)(36,`h4`,16),ie(37,`Filtering`),v(),y$1(38,`p`),ie(39,` You can enable filtering by using recursive rendering. A filter or multiple filters will be applied to all nodes. The lowest level node clearing the filters is relevant in this case, because it and all its' ancestors will be displayed in the treetable. Descendents will be cut off. `),v()()(),y$1(40,`section`,17)(41,`h3`,18),ie(42,`Technical limitations`),v(),y$1(43,`p`),ie(44,`Note that up to 6 levels of nesting are supported.`),v()(),y$1(45,`section`,19)(46,`h3`,20),ie(47,`Summary of Options`),v(),y$1(48,`h4`),ie(49,`clr-treetable`),v(),y$1(50,`table`,21)(51,`thead`)(52,`tr`)(53,`th`,22),ie(54,`Input/Output`),v(),y$1(55,`th`,23),ie(56,`Values`),v(),y$1(57,`th`,24),ie(58,`Default`),v(),y$1(59,`th`,22),ie(60,`Effect`),v()()(),y$1(61,`tbody`)(62,`tr`)(63,`td`,22)(64,`strong`),ie(65,`[clrClickableRows]`),v(),y$1(66,`div`,25),ie(67,`Type: boolean`),v(),y$1(68,`div`,25),ie(69,`Default: true`),v()(),y$1(70,`td`,23),ie(71,`boolean`),v(),y$1(72,`td`,24),ie(73,`true`),v(),y$1(74,`td`,22),ie(75,`Sets the [clrClickable] for every row`),v()(),y$1(76,`tr`)(77,`td`,22)(78,`strong`),ie(79,`[clrHideHeader]`),v(),y$1(80,`div`,25),ie(81,`Type: boolean`),v(),y$1(82,`div`,25),ie(83,`Default: false`),v()(),y$1(84,`td`,23),ie(85,`boolean`),v(),y$1(86,`td`,24),ie(87,`false`),v(),y$1(88,`td`,22),ie(89,`Hides the header row`),v()(),y$1(90,`tr`)(91,`td`,22)(92,`strong`),ie(93,`[clrTtLoading]`),v(),y$1(94,`div`,25),ie(95,`Type: boolean`),v(),y$1(96,`div`,25),ie(97,`Default: false`),v()(),y$1(98,`td`,23),ie(99,`boolean`),v(),y$1(100,`td`,24),ie(101,`false`),v(),y$1(102,`td`,22),ie(103,`Displays a loading spinner/state`),v()(),y$1(104,`tr`)(105,`td`,22)(106,`strong`),ie(107,`[(clrTtSelected)]`),v(),y$1(108,`div`,25),ie(109,`Type: T[]`),v(),y$1(110,`div`,25),ie(111,`Default: undefined`),v()(),y$1(112,`td`,23),ie(113,`T[]`),v(),y$1(114,`td`,24),ie(115,`undefined`),v(),y$1(116,`td`,22),ie(117,`An array of all selected items`),v()(),y$1(118,`tr`)(119,`td`,22)(120,`strong`),ie(121,`[clrTtAutoParentSelection]`),v(),y$1(122,`div`,25),ie(123,`Type: boolean`),v(),y$1(124,`div`,25),ie(125,`Default: true`),v()(),y$1(126,`td`,23),ie(127,`boolean`),v(),y$1(128,`td`,24),ie(129,`true`),v(),y$1(130,`td`,22),ie(131,` Set false to disable automatic selection of parent row, if all child rows where manually selected `),v()(),y$1(132,`tr`)(133,`td`,22)(134,`strong`),ie(135,`(clrTtRefresh)`),v(),y$1(136,`div`,25),ie(137,`Type: ClrTreetableState<T>`),v(),y$1(138,`div`,25),ie(139,`Default: n/a`),v()(),y$1(140,`td`,23),ie(141,`ClrTreetableState<T>`),v(),y$1(142,`td`,24),ie(143,`n/a`),v(),y$1(144,`td`,22),ie(145,` Output emitted whenever the data needs to be refreshed, based on user action or external ones `),v()()()(),y$1(146,`h4`),ie(147,`clr-tt-column`),v(),y$1(148,`table`,21)(149,`thead`)(150,`tr`)(151,`th`,22),ie(152,`Input/Output`),v(),y$1(153,`th`,23),ie(154,`Values`),v(),y$1(155,`th`,24),ie(156,`Default`),v(),y$1(157,`th`,22),ie(158,`Effect`),v()()(),y$1(159,`tbody`)(160,`tr`)(161,`td`,22)(162,`strong`),ie(163,`[clrTtSortBy]`),v(),y$1(164,`div`,25),ie(165,`Type: ClrTreetableComparatorInterface<T>`),v(),y$1(166,`div`,25),ie(167,`Default: null`),v()(),y$1(168,`td`,23),ie(169,`ClrTreetableComparatorInterface<T>`),v(),y$1(170,`td`,24),ie(171,`null`),v(),y$1(172,`td`,22),ie(173,`Comparator used to compare the column cells`),v()(),y$1(174,`tr`)(175,`td`,22)(176,`strong`),ie(177,`[(clrTtSortOrder)]`),v(),y$1(178,`div`,25),ie(179,`Type: ClrTreetableSortOrder`),v(),y$1(180,`div`,25),ie(181,`Default: ClrTreetableSortOrder.UNSORTED`),v()(),y$1(182,`td`,23),ie(183,`ClrTreetableSortOrder`),v(),y$1(184,`td`,24),ie(185,`ClrTreetableSortOrder.UNSORTED`),v(),y$1(186,`td`,22),ie(187,`The order the column is sorted in`),v()(),y$1(188,`tr`)(189,`td`,22)(190,`strong`),ie(191,`[clrTtField]`),v(),y$1(192,`div`,25),ie(193,`Type: string`),v(),y$1(194,`div`,25),ie(195,`Default: null`),v()(),y$1(196,`td`,23),ie(197,`string`),v(),y$1(198,`td`,24),ie(199,`null`),v(),y$1(200,`td`,22),ie(201,` Property path of the item rendered in this column, e.g. `),y$1(202,`code`),ie(203,`name`),v(),ie(204,` or `),y$1(205,`code`),ie(206,`address.city`),v(),ie(207,`. Not used for rendering, it is metadata consumed by `),y$1(208,`code`),ie(209,`clr-export-treetable-button`),v(),ie(210,`. Setting it is the opt-in for the export: only columns that declare `),y$1(211,`code`),ie(212,`clrTtField`),v(),ie(213,` are exported, a column without it is omitted entirely. `),v()(),y$1(214,`tr`)(215,`td`,22)(216,`strong`),ie(217,`[clrTtColType]`),v(),y$1(218,`div`,25),ie(219,`Type: 'string' | 'number'`),v(),y$1(220,`div`,25),ie(221,`Default: 'string'`),v()(),y$1(222,`td`,23),ie(223,`'string' | 'number'`),v(),y$1(224,`td`,24),ie(225,`'string'`),v(),y$1(226,`td`,22),ie(227,` Type of the values of this column. Only used as metadata by `),y$1(228,`code`),ie(229,`clr-export-treetable-button`),v(),ie(230,`, where it determines the type of the exported cells. Unlike the Clarity datagrid, it has no effect on filtering or sorting. `),v()(),y$1(231,`tr`)(232,`td`,22)(233,`strong`),ie(234,`(clrTtColumnResize)`),v(),y$1(235,`div`,25),ie(236,`Type: number`),v(),y$1(237,`div`,25),ie(238,`Default: n/a`),v()(),y$1(239,`td`,23),ie(240,`number`),v(),y$1(241,`td`,24),ie(242,`n/a`),v(),y$1(243,`td`,22),ie(244,`Emitted with the new column width (px) when the column is resized (min width 48px)`),v()()()(),y$1(245,`h4`),ie(246,`clr-tt-row`),v(),y$1(247,`table`,21)(248,`thead`)(249,`tr`)(250,`th`,22),ie(251,`Input/Output`),v(),y$1(252,`th`,23),ie(253,`Values`),v(),y$1(254,`th`,24),ie(255,`Default`),v(),y$1(256,`th`,22),ie(257,`Effect`),v()()(),y$1(258,`tbody`)(259,`tr`)(260,`td`,22)(261,`strong`),ie(262,`[(clrExpanded)]`),v(),y$1(263,`div`,25),ie(264,`Type: boolean`),v(),y$1(265,`div`,25),ie(266,`Default: false`),v()(),y$1(267,`td`,23),ie(268,`boolean`),v(),y$1(269,`td`,24),ie(270,`false`),v(),y$1(271,`td`,22),ie(272,`Whether the row is expanded or not`),v()(),y$1(273,`tr`)(274,`td`,22)(275,`strong`),ie(276,`[clrExpandable]`),v(),y$1(277,`div`,25),ie(278,`Type: boolean`),v(),y$1(279,`div`,25),ie(280,`Default: false`),v()(),y$1(281,`td`,23),ie(282,`boolean`),v(),y$1(283,`td`,24),ie(284,`false`),v(),y$1(285,`td`,22),ie(286,`Whether the row is expandable (also shows caret icons)`),v()(),y$1(287,`tr`)(288,`td`,22)(289,`strong`),ie(290,`[clrClickable]`),v(),y$1(291,`div`,25),ie(292,`Type: boolean`),v(),y$1(293,`div`,25),ie(294,`Default: true`),v()(),y$1(295,`td`,23),ie(296,`boolean`),v(),y$1(297,`td`,24),ie(298,`true`),v(),y$1(299,`td`,22),ie(300,`Whether the whole row is clickable to expand it`),v()(),y$1(301,`tr`)(302,`td`,22)(303,`strong`),ie(304,`[clrTtItem]`),v(),y$1(305,`div`,25),ie(306,`Type: TreetableTreeNode<T>`),v(),y$1(307,`div`,25),ie(308,`Default: undefined`),v()(),y$1(309,`td`,23),ie(310,`TreetableTreeNode<T>`),v(),y$1(311,`td`,24),ie(312,`undefined`),v(),y$1(313,`td`,22),ie(314,`A model of the row, used for selection, filtering, sorting and recursive rendering.`),v()()()()()(),y$1(315,`section`,26)(316,`h3`),ie(317,`Code & Examples`),v(),y$1(318,`section`,27)(319,`h4`,28),ie(320,`Treetable with clickable rows`),v(),y$1(321,`p`),ie(322,`Click on a row to display its children.`),v(),y$1(323,`clr-treetable`)(324,`clr-tt-column`),ie(325,`Name`),v(),y$1(326,`clr-tt-column`),ie(327,`Role`),v(),y$1(328,`clr-tt-column`),ie(329,`Random Number`),v(),y$1(330,`clr-tt-column`),ie(331,`Random Date`),v(),y$1(332,`clr-tt-row`,29)(333,`clr-tt-cell`),ie(334,`David Wallace`),v(),y$1(335,`clr-tt-cell`),ie(336,`CFO`),v(),y$1(337,`clr-tt-cell`),ie(338,`2`),v(),y$1(339,`clr-tt-cell`),ie(340,`2nd of August`),v(),y$1(341,`clr-tt-row`,29)(342,`clr-tt-cell`),ie(343,`Michael Scott`),v(),y$1(344,`clr-tt-cell`),ie(345,`Regional Manager`),v(),y$1(346,`clr-tt-cell`),ie(347,`19`),v(),y$1(348,`clr-tt-cell`),ie(349,`3rd of April`),v(),y$1(350,`clr-tt-row`)(351,`clr-tt-cell`),ie(352,`Dwight K. Schrute`),v(),y$1(353,`clr-tt-cell`),ie(354,`Assistant to the Regional Manager`),v(),y$1(355,`clr-tt-cell`),ie(356,`290`),v(),y$1(357,`clr-tt-cell`),ie(358,`17th of May`),v()(),y$1(359,`clr-tt-row`,29)(360,`clr-tt-cell`),ie(361,`Jim Halpert`),v(),y$1(362,`clr-tt-cell`),ie(363,`Head of Sales`),v(),y$1(364,`clr-tt-cell`),ie(365,`Lucky 7`),v(),y$1(366,`clr-tt-cell`),ie(367,`21st of December`),v(),y$1(368,`clr-tt-row`)(369,`clr-tt-cell`),ie(370,`Andy Bernard`),v(),j(371,`clr-tt-cell`),y$1(372,`clr-tt-cell`),ie(373,`13`),v(),y$1(374,`clr-tt-cell`),ie(375,`1st of December`),v()(),y$1(376,`clr-tt-row`)(377,`clr-tt-cell`),ie(378,`Stanley Hudson`),v(),j(379,`clr-tt-cell`),y$1(380,`clr-tt-cell`),ie(381,`3`),v(),y$1(382,`clr-tt-cell`),ie(383,`15th of November`),v()(),y$1(384,`clr-tt-row`)(385,`clr-tt-cell`),ie(386,`Phyllis Vance`),v(),j(387,`clr-tt-cell`)(388,`clr-tt-cell`)(389,`clr-tt-cell`),v(),y$1(390,`clr-tt-row`)(391,`clr-tt-cell`),ie(392,`Todd Packer`),v(),y$1(393,`clr-tt-cell`),ie(394,`The Packman`),v(),y$1(395,`clr-tt-cell`),ie(396,`96`),v(),y$1(397,`clr-tt-cell`),ie(398,`6th of September`),v()()(),y$1(399,`clr-tt-row`,29)(400,`clr-tt-cell`),ie(401,`Angela Martin`),v(),y$1(402,`clr-tt-cell`),ie(403,`Head of Accounting`),v(),y$1(404,`clr-tt-cell`),ie(405,`29`),v(),y$1(406,`clr-tt-cell`),ie(407,`7th of September`),v(),y$1(408,`clr-tt-row`)(409,`clr-tt-cell`),ie(410,`Kevin Malone`),v(),j(411,`clr-tt-cell`),y$1(412,`clr-tt-cell`),ie(413,`10`),v(),y$1(414,`clr-tt-cell`),ie(415,`4th of June`),v()(),y$1(416,`clr-tt-row`)(417,`clr-tt-cell`),ie(418,`Oscar Martinez`),v(),j(419,`clr-tt-cell`),y$1(420,`clr-tt-cell`),ie(421,`11`),v(),y$1(422,`clr-tt-cell`),ie(423,`9th of June`),v()()(),y$1(424,`clr-tt-row`,29)(425,`clr-tt-cell`),ie(426,`Kelly Kapoor`),v(),y$1(427,`clr-tt-cell`),ie(428,`Head of Customer Service`),v(),y$1(429,`clr-tt-cell`),ie(430,`1`),v(),j(431,`clr-tt-cell`),y$1(432,`clr-tt-row`)(433,`clr-tt-cell`),ie(434,`Ryan Howard`),v(),y$1(435,`clr-tt-cell`),ie(436,`Temp`),v(),j(437,`clr-tt-cell`)(438,`clr-tt-cell`),v()(),y$1(439,`clr-tt-row`)(440,`clr-tt-cell`),ie(441,`Creed Bratton`),v(),y$1(442,`clr-tt-cell`),ie(443,`Quality Assurance`),v(),y$1(444,`clr-tt-cell`),ie(445,`3`),v(),y$1(446,`clr-tt-cell`),ie(447,`Early 1900s`),v()(),y$1(448,`clr-tt-row`)(449,`clr-tt-cell`),ie(450,`Meredith Palmer`),v(),y$1(451,`clr-tt-cell`),ie(452,`Supplier Relations`),v(),j(453,`clr-tt-cell`)(454,`clr-tt-cell`),v(),y$1(455,`clr-tt-row`)(456,`clr-tt-cell`),ie(457,`Toby Flenderson`),v(),y$1(458,`clr-tt-cell`),ie(459,`Human Resources`),v(),y$1(460,`clr-tt-cell`),ie(461,`0`),v(),y$1(462,`clr-tt-cell`),ie(463,`Ugh...`),v()(),y$1(464,`clr-tt-row`)(465,`clr-tt-cell`),ie(466,`Pam Beesly`),v(),y$1(467,`clr-tt-cell`),ie(468,`Reception`),v(),y$1(469,`clr-tt-cell`),ie(470,`10`),v(),y$1(471,`clr-tt-cell`),ie(472,`4th of July`),v()(),y$1(473,`clr-tt-row`)(474,`clr-tt-cell`),ie(475,`Darryl Philbin`),v(),y$1(476,`clr-tt-cell`),ie(477,`Warehouse`),v(),y$1(478,`clr-tt-cell`),ie(479,`99`),v(),y$1(480,`clr-tt-cell`),ie(481,`31st of August`),v()()()(),y$1(482,`clr-tt-row`)(483,`clr-tt-cell`),ie(484,`Some Dude - you probably know him, but he definitely knows you!`),v(),y$1(485,`clr-tt-cell`),ie(486,`N/A`),v(),y$1(487,`clr-tt-cell`),ie(488,`-1`),v(),y$1(489,`clr-tt-cell`),ie(490,`1st of April`),v()()(),j(491,`clr-code-snippet`,30),v(),y$1(492,`section`,31)(493,`h4`,32),ie(494,`Treetable with clickable carets and expanded rows`),v(),y$1(495,`p`),ie(496,` Sometimes you might want to have links or buttons inside your rows. Click event bubbling might prevent clicking on said links without expanding or contracting that row. Additionally, you can have rows that are expanded by default using the `),y$1(497,`code`,33),ie(498,`clrExpanded`),v(),ie(499,` input property. `),v(),y$1(500,`clr-treetable`,34)(501,`clr-tt-column`),ie(502,`Name`),v(),y$1(503,`clr-tt-column`),ie(504,`Role`),v(),y$1(505,`clr-tt-column`),ie(506,`Actor`),v(),y$1(507,`clr-tt-row`,35)(508,`clr-tt-cell`),ie(509,`David Wallace`),v(),y$1(510,`clr-tt-cell`),ie(511,`CFO`),v(),y$1(512,`clr-tt-cell`)(513,`a`,36),ie(514,`Some actor`),v()(),y$1(515,`clr-tt-row`,29)(516,`clr-tt-cell`),ie(517,`Michael Scott`),v(),y$1(518,`clr-tt-cell`),ie(519,`Regional Manager`),v(),y$1(520,`clr-tt-cell`)(521,`a`,36),ie(522,`Some actor`),v()(),y$1(523,`clr-tt-row`)(524,`clr-tt-cell`),ie(525,`Dwight K. Schrute`),v(),y$1(526,`clr-tt-cell`),ie(527,`Assistant to the Regional Manager`),v(),y$1(528,`clr-tt-cell`)(529,`a`,36),ie(530,`Some actor`),v()()(),y$1(531,`clr-tt-row`)(532,`clr-tt-cell`),ie(533,`Jim Halpert`),v(),y$1(534,`clr-tt-cell`),ie(535,`Head of Sales`),v(),y$1(536,`clr-tt-cell`)(537,`a`,36),ie(538,`Some actor`),v()(),y$1(539,`clr-tt-row`)(540,`clr-tt-cell`),ie(541,`Andy Bernard`),v(),j(542,`clr-tt-cell`),y$1(543,`clr-tt-cell`)(544,`a`,36),ie(545,`Some actor`),v()()(),y$1(546,`clr-tt-row`)(547,`clr-tt-cell`),ie(548,`Stanley Hudson`),v(),j(549,`clr-tt-cell`),y$1(550,`clr-tt-cell`)(551,`a`,36),ie(552,`Some actor`),v()()(),y$1(553,`clr-tt-row`)(554,`clr-tt-cell`),ie(555,`Phyllis Vance`),v(),j(556,`clr-tt-cell`),y$1(557,`clr-tt-cell`)(558,`a`,36),ie(559,`Some actor`),v()()(),y$1(560,`clr-tt-row`)(561,`clr-tt-cell`),ie(562,`Todd Packer`),v(),y$1(563,`clr-tt-cell`),ie(564,`The Packman`),v(),y$1(565,`clr-tt-cell`)(566,`a`,36),ie(567,`Some actor`),v()()()(),y$1(568,`clr-tt-row`,29)(569,`clr-tt-cell`),ie(570,`Angela Martin`),v(),y$1(571,`clr-tt-cell`),ie(572,`Head of Accounting`),v(),y$1(573,`clr-tt-cell`)(574,`a`,36),ie(575,`Some actor`),v()(),y$1(576,`clr-tt-row`)(577,`clr-tt-cell`),ie(578,`Kevin Malone`),v(),j(579,`clr-tt-cell`),y$1(580,`clr-tt-cell`)(581,`a`,36),ie(582,`Some actor`),v()()(),y$1(583,`clr-tt-row`)(584,`clr-tt-cell`),ie(585,`Oscar Martinez`),v(),j(586,`clr-tt-cell`),y$1(587,`clr-tt-cell`)(588,`a`,36),ie(589,`Some actor`),v()()()(),y$1(590,`clr-tt-row`,29)(591,`clr-tt-cell`),ie(592,`Kelly Kapoor`),v(),y$1(593,`clr-tt-cell`),ie(594,`Head of Customer Service`),v(),y$1(595,`clr-tt-cell`)(596,`a`,36),ie(597,`Some actor`),v()(),y$1(598,`clr-tt-row`)(599,`clr-tt-cell`),ie(600,`Ryan Howard`),v(),y$1(601,`clr-tt-cell`),ie(602,`Temp`),v(),y$1(603,`clr-tt-cell`)(604,`a`,36),ie(605,`Some actor`),v()()()(),y$1(606,`clr-tt-row`)(607,`clr-tt-cell`),ie(608,`Creed Bratton`),v(),y$1(609,`clr-tt-cell`),ie(610,`Quality Assurance`),v(),y$1(611,`clr-tt-cell`)(612,`a`,36),ie(613,`Some actor`),v()()(),y$1(614,`clr-tt-row`)(615,`clr-tt-cell`),ie(616,`Meredith Palmer`),v(),y$1(617,`clr-tt-cell`),ie(618,`Supplier Relations`),v(),y$1(619,`clr-tt-cell`)(620,`a`,36),ie(621,`Some actor`),v()()(),y$1(622,`clr-tt-row`)(623,`clr-tt-cell`),ie(624,`Toby Flenderson`),v(),y$1(625,`clr-tt-cell`),ie(626,`Human Resources`),v(),y$1(627,`clr-tt-cell`)(628,`a`,36),ie(629,`Some actor`),v()()(),y$1(630,`clr-tt-row`)(631,`clr-tt-cell`),ie(632,`Pam Beesly`),v(),y$1(633,`clr-tt-cell`),ie(634,`Reception`),v(),y$1(635,`clr-tt-cell`)(636,`a`,36),ie(637,`Some actor`),v()()(),y$1(638,`clr-tt-row`)(639,`clr-tt-cell`),ie(640,`Darryl Philbin`),v(),y$1(641,`clr-tt-cell`),ie(642,`Warehouse`),v(),y$1(643,`clr-tt-cell`)(644,`a`,36),ie(645,`Some actor`),v()()()()(),y$1(646,`clr-tt-row`)(647,`clr-tt-cell`),ie(648,`Some Dude`),v(),y$1(649,`clr-tt-cell`),ie(650,`N/A`),v(),y$1(651,`clr-tt-cell`),ie(652,`You know him, nothing more to see`),v()()(),j(653,`clr-code-snippet`,30),v(),y$1(654,`section`,37)(655,`h4`,38),ie(656,`Treetable with single row actions`),v(),y$1(657,`p`),ie(658,` To show single row actions add `),y$1(659,`code`,33),ie(660,`clr-tt-action-overflow`),v(),ie(661,` inside a `),y$1(662,`code`,33),ie(663,`clr-tt-row`),v()(),y$1(664,`clr-treetable`)(665,`clr-tt-column`),ie(666,`Some column`),v(),y$1(667,`clr-tt-column`),ie(668,`Some other column`),v(),y$1(669,`clr-tt-row`,29)(670,`clr-tt-action-overflow`)(671,`button`,39),ie(672,`Test Action`),v()(),y$1(673,`clr-tt-cell`),ie(674,`Lorem ipsum dolor sit amet`),v(),y$1(675,`clr-tt-cell`),ie(676,`2`),v(),y$1(677,`clr-tt-row`)(678,`clr-tt-cell`),ie(679,`Lorem ipsum dolor sit amet`),v(),y$1(680,`clr-tt-cell`),ie(681,`3`),v()()(),y$1(682,`clr-tt-row`)(683,`clr-tt-cell`),ie(684,`Lorem ipsum dolor sit amet`),v(),y$1(685,`clr-tt-cell`),ie(686,`1`),v()()(),j(687,`clr-code-snippet`,30),v(),y$1(688,`section`,40)(689,`h4`,41),ie(690,`Custom column sizing`),v(),y$1(691,`p`),ie(692,` For custom column widths use the `),y$1(693,`code`,33),ie(694,`clr-col-`),v(),ie(695,` classes on the header columns `),y$1(696,`code`,33),ie(697,`clr-tt-column`),v(),ie(698,`. The cells in the body will adjust accordingly automatically. `),v(),y$1(699,`clr-treetable`)(700,`clr-tt-column`,42),ie(701,`Some column`),v(),y$1(702,`clr-tt-column`,43),ie(703,`Some other column`),v(),y$1(704,`clr-tt-row`,29)(705,`clr-tt-cell`),ie(706,`Lorem ipsum dolor sit amet, consectetur adipisicing elit. Animi delectus dignissimos, ducimus... `),v(),y$1(707,`clr-tt-cell`),ie(708,`2`),v(),y$1(709,`clr-tt-row`)(710,`clr-tt-cell`),ie(711,`Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aspernatur assumenda, at atque dignissimos ... `),v(),y$1(712,`clr-tt-cell`),ie(713,`3`),v()()(),y$1(714,`clr-tt-row`)(715,`clr-tt-cell`),ie(716,`Lorem ipsum dolor sit amet, consectetur adipisicing elit. At aut cumque ex libero, minus ... `),v(),y$1(717,`clr-tt-cell`),ie(718,`1`),v()()(),j(719,`clr-code-snippet`,30),v(),y$1(720,`section`,44)(721,`h4`,45),ie(722,`Column resizing`),v(),y$1(723,`p`),ie(724,` The `),y$1(725,`code`,33),ie(726,`clr-tt-column`),v(),ie(727,` but the last displayed component automatically renders a resize handle. Users can resize columns via drag-and-drop or by using the arrow keys while the handle is focused. Columns will not shrink below their `),y$1(728,`code`,33),ie(729,`min-content`),v(),ie(730,` width, with an absolute minimum of `),y$1(731,`code`,33),ie(732,`48px`),v(),ie(733,`. `),v(),y$1(734,`p`),ie(735,` To set a custom (initial/max) width use `),y$1(736,`code`,33),ie(737,`[clrTtColumnSize]`),v(),ie(738,` on the `),y$1(739,`code`,33),ie(740,`clr-tt-column`),v(),ie(741,`. The cells in the body will adjust accordingly automatically. To react to resizing, use the `),y$1(742,`code`,33),ie(743,`(clrTtColumnResize)`),v(),ie(744,` output on the same element. It emits the new column width in px as a `),y$1(745,`code`,33),ie(746,`number`),v(),ie(747,`. `),v(),y$1(748,`clr-treetable`)(749,`clr-tt-column`,46),N$2(`clrTtColumnResize`,function(p){return r.onColumnResize(p)}),ie(750,` Some column `),v(),y$1(751,`clr-tt-column`,47),ie(752,` Some other column`),v(),y$1(753,`clr-tt-row`,29)(754,`clr-tt-cell`),ie(755,`Lorem ipsum dolor sit amet`),v(),y$1(756,`clr-tt-cell`),ie(757,`2`),v(),y$1(758,`clr-tt-row`)(759,`clr-tt-cell`),ie(760,`Lorem ipsum dolor sit amet`),v(),y$1(761,`clr-tt-cell`),ie(762,`3`),v()()(),y$1(763,`clr-tt-row`)(764,`clr-tt-cell`),ie(765,`Lorem ipsum dolor sit amet`),v(),y$1(766,`clr-tt-cell`),ie(767,`1`),v()()(),y$1(768,`p`,48),ie(769),v(),y$1(770,`button`,49),N$2(`click`,function(){return r.onResetResize()}),ie(771,`Reset`),v(),y$1(772,`div`,48)(773,`clr-tabs`)(774,`clr-tab`)(775,`button`,50),ie(776,`HTML`),v(),Be(777,Ke,2,1,`clr-tab-content`,51),v(),y$1(778,`clr-tab`)(779,`button`,50),ie(780,`TS`),v(),Be(781,Ye,2,2,`clr-tab-content`,51),v()()()(),y$1(782,`section`,52)(783,`h4`,53),ie(784,`Recursive smart iterator`),v(),y$1(785,`p`),ie(786,` If you want to let the treetable handle data processing needed by its various features, you will need to use the `),y$1(787,`code`,33),ie(788,`*clrTtItems`),v(),ie(789,` structural directive instead of creating a template and looping over it. This directive makes it possible to recursively render trees and enables features like sorting, filtering & selection for the rendered dataset. `),j(790,`br`),ie(791,` It has the same syntax as `),y$1(792,`code`,33),ie(793,`*ngFor`),v(),ie(794,` and accepts an additional `),y$1(795,`code`,33),ie(796,`getChildren`),v(),ie(797,` parameter that receives a node and should return its children. Like `),y$1(798,`code`,33),ie(799,`*ngFor`),v(),ie(800,`s `),y$1(801,`code`,33),ie(802,`index`),v(),ie(803,` exported value, `),y$1(804,`code`,33),ie(805,`*clrTtItems`),v(),ie(806,` also provides exported values. `),j(807,`br`),ie(808,` The following exported values can be aliased to local variables: `),v(),y$1(809,`ul`)(810,`li`)(811,`code`,33),ie(812,`$implicit: T`),v(),ie(813,`: The value of the individual items in the iterable (`),y$1(814,`code`,33),ie(815,`clrTtItemsOf`),v(),ie(816,`) `),v(),y$1(817,`li`)(818,`code`,33),ie(819,`clrTtNode`),v(),ie(820,`: The value of the model of the row. This needs to be passed to the `),y$1(821,`code`,33),ie(822,`[clrTtItem]`),v(),ie(823,` input of the treetable-row, to further render the child rows. `),v(),y$1(824,`li`)(825,`code`,33),ie(826,`isLeaf`),v(),ie(827,`: True if the current node is a leaf and has no children.`),v()(),j(828,`br`),y$1(829,`clr-treetable`)(830,`clr-tt-column`),ie(831,`Name`),v(),y$1(832,`clr-tt-column`),ie(833,`Role`),v(),y$1(834,`clr-tt-column`),ie(835,`Supervisor`),v(),Be(836,qe,6,5,`clr-tt-row`,54),v(),j(837,`clr-code-snippet`,30),v(),y$1(838,`section`,55)(839,`h4`,56),ie(840,`Selection`),v(),y$1(841,`p`),ie(842,` To allow actions on multiple items at once, the treetable provides the ability for the user to select rows. To make rows selectable in your treetable, you need to use `),y$1(843,`code`,33),ie(844,`*clrTtItems`),v(),ie(845,` and do the following: `),v(),y$1(846,`ul`)(847,`li`),ie(848,` Add a `),y$1(849,`code`,33),ie(850,`[clrTtItem]`),v(),ie(851,` input on each `),y$1(852,`code`,33),ie(853,`<clr-tt-row>`),v(),ie(854,` component `),v(),y$1(855,`li`),ie(856,` Add a `),y$1(857,`code`,33),ie(858,`[(clrTtSelected)]`),v(),ie(859,` two-way binding on the treetable itself, to have access to the list of currently selected items. Note that by adding items to this list yourself, you can dynamically select elements if you need to. `),v()(),y$1(860,`p`),ie(861,` This will enable the default Clarity selection model used in the `),y$1(862,`a`,10),ie(863,`TreeView`),v(),ie(864,`. Parent rows will be automatically selected, if all of its child rows are selected. `),v(),y$1(865,`clr-treetable`,57),si(`clrTtSelectedChange`,function(p){return te(x),Mi(r.selected,p)||(r.selected=p),ne(p)}),y$1(866,`clr-tt-column`),ie(867,`Name`),v(),y$1(868,`clr-tt-column`),ie(869,`Role`),v(),y$1(870,`clr-tt-column`),ie(871,`Supervisor`),v(),Be(872,je,6,5,`clr-tt-row`,54),v(),j(873,`clr-code-snippet`,30),v(),y$1(874,`section`,58)(875,`h4`,59),ie(876,`Selection without automatic parent selection`),v(),y$1(877,`p`),ie(878,` If needed this selection behaviour can be changed, to no longer automatically select parent rows, if all the child rows are selected. To achieve this the `),y$1(879,`code`,33),ie(880,`[clrTtAutoParentSelection]`),v(),ie(881,` input of the treetable must be set to `),y$1(882,`code`,33),ie(883,`false`),v(),ie(884,`. Now the parent row will stay in status `),y$1(885,`code`,33),ie(886,`INDETERMINATE`),v(),ie(887,` when all of its children are selected as long as the parent was not manually selected. `),v(),y$1(888,`clr-treetable`,60),si(`clrTtSelectedChange`,function(p){return te(x),Mi(r.selected,p)||(r.selected=p),ne(p)}),y$1(889,`clr-tt-column`),ie(890,`Name`),v(),y$1(891,`clr-tt-column`),ie(892,`Role`),v(),y$1(893,`clr-tt-column`),ie(894,`Type`),v(),Be(895,Je,8,8,`clr-tt-row`,54),v(),j(896,`clr-code-snippet`,30),v(),y$1(897,`section`,61)(898,`h4`,62),ie(899,`Custom Sorting`),v(),y$1(900,`p`),ie(901,` This can be done by providing a comparator, which implements `),y$1(902,`code`,33),ie(903,` ClrTreetableComparatorInterface`),v(),ie(904,`, through the `),y$1(905,`code`,33),ie(906,`[clrTtSortBy]`),v(),ie(907,` input. `),v(),y$1(908,`p`)(909,`button`,63),N$2(`click`,function(){return r.sortOrder=1}),ie(910,` Sort ascendingly `),v(),y$1(911,`button`,63),N$2(`click`,function(){return r.sortOrder=-1}),ie(912,` Sort descendingly `),v(),y$1(913,`button`,63),N$2(`click`,function(){return r.sortOrder=0}),ie(914,`Clear sort`),v()(),y$1(915,`clr-treetable`)(916,`clr-tt-column`,64),si(`clrTtSortOrderChange`,function(p){return te(x),Mi(r.sortOrder,p)||(r.sortOrder=p),ne(p)}),ie(917,`Name`),v(),y$1(918,`clr-tt-column`),ie(919,`Role`),v(),y$1(920,`clr-tt-column`),ie(921,`Type`),v(),Be(922,Qe,8,8,`clr-tt-row`,54),v(),j(923,`clr-code-snippet`,30),v(),y$1(924,`section`,65)(925,`h4`,66),ie(926,`Pre-Sorted Columns`),v(),y$1(927,`p`),ie(928,` Columns can be pre-sorted ascending or descending by declaring the `),y$1(929,`code`,33),ie(930,`[(clrTtSortOrder)]`),v(),ie(931,` input on `),y$1(932,`code`,33),ie(933,`clr-tt-column`),v(),ie(934,`. Use the `),y$1(935,`code`,33),ie(936,`ClrTreetableSortOrder`),v(),ie(937,` enum for such a scenario. `),v(),y$1(938,`clr-treetable`)(939,`clr-tt-column`,64),si(`clrTtSortOrderChange`,function(p){return te(x),Mi(r.descOrder,p)||(r.descOrder=p),ne(p)}),ie(940,`Name`),v(),y$1(941,`clr-tt-column`),ie(942,`Role`),v(),y$1(943,`clr-tt-column`),ie(944,`Type`),v(),Be(945,$e,8,8,`clr-tt-row`,54),v(),j(946,`clr-code-snippet`,30),v(),y$1(947,`section`,67)(948,`h4`,68),ie(949,`Filtering`),v(),y$1(950,`p`),ie(951,` This can be done by providing either a built-in filter or a custom filter, which implements `),y$1(952,`code`,33),ie(953,`ClrTreetableFilterInterface`),v(),ie(954,`. `),j(955,`br`),ie(956,` Currently there is only one built-in filter component, a string filter. This component requires that a `),y$1(957,`code`,33),ie(958,`ClrTreetableStringFilterFunction`),v(),ie(959,` is passed to it. This is needed to determine which field on the original object has to be filtered for. `),v(),y$1(960,`clr-treetable`)(961,`clr-tt-column`),ie(962,` Name `),j(963,`clr-tt-string-filter`,69),v(),y$1(964,`clr-tt-column`),ie(965,` Role `),j(966,`clr-tt-string-filter`,69),v(),y$1(967,`clr-tt-column`),ie(968,`Type`),v(),Be(969,Ze,8,8,`clr-tt-row`,54),v(),y$1(970,`div`,70)(971,`clr-tabs`)(972,`clr-tab`)(973,`button`,50),ie(974,`HTML`),v(),Be(975,et,2,1,`clr-tab-content`,51),v(),y$1(976,`clr-tab`)(977,`button`,50),ie(978,`TS`),v(),Be(979,tt,2,2,`clr-tab-content`,51),v()()(),y$1(980,`p`),ie(981,` A custom filter can be created by implementing the `),y$1(982,`code`,33),ie(983,`ClrTreetableFilterInterface`),v(),ie(984,`. The custom implementation then has to be passed as an `),y$1(985,`code`,33),ie(986,`[clrTtFilter]`),v(),ie(987,` for a treetable-filter element to add it to a treetable-column. The filter will be applied to the dataset. If you want to make this filter server driven, then you have to return true in the `),y$1(988,`code`,33),ie(989,`accept()`),v(),ie(990,` method in the interface and react to the filter state changes in the `),y$1(991,`code`,33),ie(992,`(clrTtRefresh)`),v(),ie(993,` output of the treetable. `),v(),y$1(994,`clr-treetable`)(995,`clr-tt-column`),ie(996,`Name`),v(),y$1(997,`clr-tt-column`),ie(998,`Role`),v(),y$1(999,`clr-tt-column`),ie(1e3,` Type `),y$1(1001,`clr-tt-filter`,71),j(1002,`clr-role-type-filter`,null,0),v()(),Be(1004,lt,8,8,`clr-tt-row`,54),v(),y$1(1005,`div`,48)(1006,`clr-tabs`)(1007,`clr-tab`)(1008,`button`,50),ie(1009,`HTML`),v(),Be(1010,rt,2,1,`clr-tab-content`,51),v(),y$1(1011,`clr-tab`)(1012,`button`,50),ie(1013,`TS`),v(),Be(1014,it,2,2,`clr-tab-content`,51),v()()()(),y$1(1015,`section`,72)(1016,`h4`,73),ie(1017,`Empty placeholder`),v(),y$1(1018,`p`),ie(1019,` An empty treetable shows a compact placeholder (icon and text side by side) by default, consistent with the datagrid. To use the regular placeholder, add the class `),y$1(1020,`code`,33),ie(1021,`treetable-placeholder-wide`),v(),ie(1022,` to the `),y$1(1023,`code`,33),ie(1024,`clr-treetable`),v(),ie(1025,`. `),v(),y$1(1026,`clr-treetable`)(1027,`clr-tt-column`),ie(1028,`Name`),v()(),j(1029,`clr-code-snippet`,30),y$1(1030,`clr-treetable`)(1031,`clr-tt-column`),ie(1032,`Name`),v(),y$1(1033,`clr-tt-placeholder`),ie(1034,`No entries found`),v()(),j(1035,`clr-code-snippet`,30),y$1(1036,`clr-treetable`,74)(1037,`clr-tt-column`),ie(1038,`Name`),v()(),j(1039,`clr-code-snippet`,30),v(),y$1(1040,`section`,75)(1041,`h4`,76),ie(1042,`Hide/Show Columns`),v(),y$1(1043,`p`),ie(1044,` Treetable columns are hideable with the `),y$1(1045,`code`,33),ie(1046,`*clrTtHideableColumn`),v(),ie(1047,` structural directive. Because this is a structural directive it cannot be used on the `),y$1(1048,`code`,33),ie(1049,`clr-tt-column`),v(),ie(1050,` component directly. Instead, use `),y$1(1051,`code`,33),ie(1052,`*clrTtHideableColumn`),v(),ie(1053,` on an `),y$1(1054,`code`,33),ie(1055,`ng-container`),v(),ie(1056,` inside your `),y$1(1057,`code`,33),ie(1058,`clr-tt-column`),v(),ie(1059,`. The structural directive renders the column title in both the column header and the column manager toggle list. `),v(),y$1(1060,`p`),ie(1061,` The directive accepts an object with a `),y$1(1062,`code`,33),ie(1063,`hidden`),v(),ie(1064,` property property. `),y$1(1065,`code`,33),ie(1066,`hidden`),v(),ie(1067,` controls whether the column is currently visible. `),v(),y$1(1068,`p`),ie(1069,` To react to visibility changes—for example (e.g., for local storage syncing) you must wrap the column title in an `),y$1(1070,`code`,33),ie(1071,`ng-template`),v(),ie(1072,` instead. Apply the directive as an attribute `),y$1(1073,`code`,33),ie(1074,`[clrTtHideableColumn]`),v(),ie(1075,` and listen for state changes using the `),y$1(1076,`code`,33),ie(1077,`(clrTtHiddenChange)`),v(),ie(1078,` output event. `),v(),y$1(1079,`p`),ie(1080,` The column manager is rendered automatically inside `),y$1(1081,`code`,33),ie(1082,`clr-tt-footer`),v(),ie(1083,` whenever at least one column has the `),y$1(1084,`code`,33),ie(1085,`*clrTtHideableColumn`),v(),ie(1086,` directive applied. No additional configuration is required — simply add `),y$1(1087,`code`,33),ie(1088,`<clr-tt-footer>`),v(),ie(1089,` to the treetable. `),v(),y$1(1090,`p`),ie(1091,` In the manager the visibility of all hideable columns can be toggled. Additionally the `),y$1(1092,`code`,33),ie(1093,`SELECT ALL`),v(),ie(1094,` button makes all columns visible. `),v(),j(1095,`br`),y$1(1096,`clr-treetable`)(1097,`clr-tt-column`),Be(1098,nt,2,0,`ng-container`,77),v(),y$1(1099,`clr-tt-column`),Be(1100,at,1,0,`ng-template`,78),N$2(`clrTtHiddenChange`,function(p){return r.log(`HiddenChange`,p)}),v(),y$1(1101,`clr-tt-column`),Be(1102,ct,2,0,`ng-container`,77),v(),y$1(1103,`clr-tt-row`,29)(1104,`clr-tt-cell`),ie(1105,`Bob`),v(),y$1(1106,`clr-tt-cell`),ie(1107,`CEO`),v(),y$1(1108,`clr-tt-cell`),ie(1109,`Lead`),v(),y$1(1110,`clr-tt-row`,29)(1111,`clr-tt-cell`),ie(1112,`Alice`),v(),y$1(1113,`clr-tt-cell`),ie(1114,`Head of Sales`),v(),y$1(1115,`clr-tt-cell`),ie(1116,`Lead`),v(),y$1(1117,`clr-tt-row`)(1118,`clr-tt-cell`),ie(1119,`Frank`),v(),y$1(1120,`clr-tt-cell`),ie(1121,`Sales Manager 1`),v(),y$1(1122,`clr-tt-cell`),ie(1123,`Manager`),v()(),y$1(1124,`clr-tt-row`)(1125,`clr-tt-cell`),ie(1126,`Charlie`),v(),y$1(1127,`clr-tt-cell`),ie(1128,`Sales Manager 2`),v(),y$1(1129,`clr-tt-cell`),ie(1130,`Manager`),v()()(),y$1(1131,`clr-tt-row`,29)(1132,`clr-tt-cell`),ie(1133,`Grace`),v(),y$1(1134,`clr-tt-cell`),ie(1135,`Head of Engineering`),v(),y$1(1136,`clr-tt-cell`),ie(1137,`Lead`),v(),y$1(1138,`clr-tt-row`)(1139,`clr-tt-cell`),ie(1140,`Hank`),v(),y$1(1141,`clr-tt-cell`),ie(1142,`Engineering Manager 1`),v(),y$1(1143,`clr-tt-cell`),ie(1144,`Manager`),v()(),y$1(1145,`clr-tt-row`)(1146,`clr-tt-cell`),ie(1147,`Karen`),v(),y$1(1148,`clr-tt-cell`),ie(1149,`Engineering Manager 2`),v(),y$1(1150,`clr-tt-cell`),ie(1151,`Manager`),v()()()(),j(1152,`clr-tt-footer`),v(),j(1153,`clr-code-snippet`,30),v(),y$1(1154,`section`,79)(1155,`h3`,80),ie(1156,`Export Treetable Button`),v(),y$1(1157,`p`),ie(1158,` The `),y$1(1159,`code`,33),ie(1160,`clr-export-treetable-button`),v(),ie(1161,` component provides an excel export button for the treetable. It is placed as a sibling of the treetable and receives the treetable instance and its `),y$1(1162,`code`),ie(1163,`ElementRef`),v(),ie(1164,`. It is standalone and part of `),y$1(1165,`code`),ie(1166,`CLR_TREETABLE_DIRECTIVES`),v(),ie(1167,`; import `),y$1(1168,`code`),ie(1169,`ExportTreetableButtonComponent`),v(),ie(1170,` or the whole set into your component. `),v(),y$1(1171,`p`),ie(1172,`The button offers the same export types as the datagrid export button:`),v(),y$1(1173,`ul`)(1174,`li`)(1175,`code`),ie(1176,`ALL`),v(),ie(1177,`: all rows, ignoring active filters. The active sort is applied.`),v(),y$1(1178,`li`)(1179,`code`),ie(1180,`FILTERED`),v(),ie(1181,`: the rows that pass the active filters. Only offered while at least one filter is active, because it is identical to `),y$1(1182,`code`),ie(1183,`ALL`),v(),ie(1184,` otherwise. `),v(),y$1(1185,`li`)(1186,`code`),ie(1187,`SELECTED`),v(),ie(1188,`: the currently selected rows. Only offered while at least one row is selected. Selection is tracked on the displayed rows, so a selected row that is hidden by an active filter is not part of the export. `),v()(),y$1(1189,`p`),ie(1190,` The rows are written in the same depth-first order in which they are rendered, without an additional hierarchy indicator. `),v(),y$1(1191,`p`)(1192,`strong`)(1193,`code`),ie(1194,`clrTtField`),v(),ie(1195,` is the opt-in for the export: only columns that declare it are exported.`),v(),ie(1196,` A column without `),y$1(1197,`code`),ie(1198,`clrTtField`),v(),ie(1199,` is omitted from the export entirely, header and values alike. Hidden columns are excluded as well. `),v(),y$1(1200,`p`),ie(1201,` Column titles are read from the rendered treetable. Cell values are resolved via the `),y$1(1202,`code`),ie(1203,`clrTtField`),v(),ie(1204,` property path of the corresponding column, which may be nested, e.g. `),y$1(1205,`code`),ie(1206,`address.city`),v(),ie(1207,`. The type of the exported cells is taken from `),y$1(1208,`code`),ie(1209,`clrTtColType`),v(),ie(1210,` of the column, which is `),y$1(1211,`code`),ie(1212,`string`),v(),ie(1213,` by default. `),v(),y$1(1214,`p`),ie(1215,`The export requires the optional `),y$1(1216,`code`),ie(1217,`zipcelx`),v(),ie(1218,` dependency (`),y$1(1219,`code`),ie(1220,`npm install zipcelx`),v(),ie(1221,`).`),v(),y$1(1222,`ul`)(1223,`li`)(1224,`b`),ie(1225,`Inputs:`),v(),y$1(1226,`ul`)(1227,`li`)(1228,`code`),ie(1229,`treetable`),v(),ie(1230,`: Reference to the `),y$1(1231,`code`),ie(1232,`ClrTreetable`),v(),ie(1233,` instance.`),v(),y$1(1234,`li`)(1235,`code`),ie(1236,`treetableRef`),v(),ie(1237,`: `),y$1(1238,`code`),ie(1239,`ElementRef`),v(),ie(1240,` of the same treetable.`),v(),y$1(1241,`li`)(1242,`code`),ie(1243,`exportTypesToShow`),v(),ie(1244,`: Array of export types to show (ALL, FILTERED, SELECTED). For each type a custom display value (e.g. a translated label) can be provided. `),v(),y$1(1245,`li`)(1246,`code`),ie(1247,`isBackendExport`),v(),ie(1248,`: If true, emits an event for backend export; if false, exports on the client. `),v(),y$1(1249,`li`)(1250,`code`),ie(1251,`exportTitlePrefix`),v(),ie(1252,`: File name of the exported file. Default is `),y$1(1253,`code`),ie(1254,`export-treetable`),v(),ie(1255,`. `),v(),y$1(1256,`li`)(1257,`code`),ie(1258,`exportButtonPosition`),v(),ie(1259,`: Position of the export button ('left' or 'right').`),v(),y$1(1260,`li`)(1261,`code`),ie(1262,`exportButtonText`),v(),ie(1263,`: Custom or translated text of the button, the default is 'EXPORT'.`),v()()(),y$1(1264,`li`)(1265,`b`),ie(1266,`Outputs:`),v(),y$1(1267,`ul`)(1268,`li`)(1269,`code`),ie(1270,`backendExport`),v(),ie(1271,`: Emitted when export is triggered and `),y$1(1272,`code`),ie(1273,`isBackendExport`),v(),ie(1274,` is true. The event provides the requested export type. `),v()()()(),j(1275,`clr-export-treetable-button`,81),y$1(1276,`clr-treetable`,57,1),si(`clrTtSelectedChange`,function(p){return te(x),Mi(r.selectedForExport,p)||(r.selectedForExport=p),ne(p)}),y$1(1278,`clr-tt-column`,82),ie(1279,`Name`),v(),y$1(1280,`clr-tt-column`,83),ie(1281,`Role`),v(),y$1(1282,`clr-tt-column`,84),ie(1283,`Type`),v(),Be(1284,ot,8,7,`clr-tt-row`,85),j(1285,`clr-tt-footer`),v(),j(1286,`clr-code-snippet`,30)(1287,`clr-code-snippet`,30),v()()()()}if(m&2){let x=en(1003);A(`title`,r.title),g(491),A(`clrCode`,r.htmlExampleClickableRows),g(9),A(`clrClickableRows`,!1),g(7),A(`clrExpanded`,!0),g(146),A(`clrCode`,r.htmlExampleClickableCaret),g(34),A(`clrCode`,r.htmlExampleSingleRowAction),g(32),A(`clrCode`,r.htmlExampleCustomSize),g(30),A(`clrTtColumnSize`,r.width()),g(2),A(`clrTtColumnSize`,400),g(18),vt$1(`Last resized width: `,r.width(),`px`),g(67),A(`clrTtItemsOf`,r.orgUnitMemberHierarchy)(`clrTtItemsGetChildren`,r.getChildren),g(),A(`clrCode`,r.htmlExampleSmartIterator),g(28),oi(`clrTtSelected`,r.selected),g(7),A(`clrTtItemsOf`,r.orgUnitMemberHierarchy)(`clrTtItemsGetChildren`,r.getChildren),g(),A(`clrCode`,r.htmlExampleSelection),g(15),oi(`clrTtSelected`,r.selected),A(`clrTtAutoParentSelection`,!1),g(7),A(`clrTtItemsOf`,r.orgUnitMemberHierarchy)(`clrTtItemsGetChildren`,r.getChildren),g(),A(`clrCode`,r.htmlExampleNoAutoParentSelection),g(13),A(`disabled`,r.sortOrder===1),g(2),A(`disabled`,r.sortOrder===-1),g(2),A(`disabled`,r.sortOrder===0),g(3),A(`clrTtSortBy`,r.nameComparator),oi(`clrTtSortOrder`,r.sortOrder),g(6),A(`clrTtItemsOf`,r.orgUnitMemberHierarchy)(`clrTtItemsGetChildren`,r.getChildren),g(),A(`clrCode`,r.htmlExampleCustomSorting),g(16),A(`clrTtSortBy`,r.nameComparator),oi(`clrTtSortOrder`,r.descOrder),g(6),A(`clrTtItemsOf`,r.orgUnitMemberHierarchy)(`clrTtItemsGetChildren`,r.getChildren),g(),A(`clrCode`,r.htmlExamplePresorting),g(17),A(`clrTtStringFilter`,r.orgUnitMemberNameFilter)(`clrTtFilterPlaceholder`,`Name`),g(3),A(`clrTtStringFilter`,r.orgUnitMemberRoleFilter)(`clrTtFilterPlaceholder`,`Role`),g(3),A(`clrTtItemsOf`,r.orgUnitMemberHierarchy)(`clrTtItemsGetChildren`,r.getChildren),g(32),A(`clrTtFilter`,x),g(3),A(`clrTtItemsOf`,r.orgUnitMemberHierarchy)(`clrTtItemsGetChildren`,r.getChildren),g(25),A(`clrCode`,r.htmlExampleEmptyPlaceholder),g(6),A(`clrCode`,r.htmlExampleEmptyPlaceholderContent),g(4),A(`clrCode`,r.htmlExampleEmptyPlaceholderWide),g(59),A(`clrTtHideableColumn`,UT(58,Ve)),g(2),A(`clrTtHideableColumn`,UT(59,Ve)),g(2),A(`clrTtHideableColumn`,UT(60,Ge)),g(51),A(`clrCode`,r.htmlExampleHideShow),g(122),A(`treetable`,r.treetable())(`treetableRef`,r.treetableRef()),g(),oi(`clrTtSelected`,r.selectedForExport),g(8),A(`clrTtItemsOf`,r.orgUnitMemberHierarchy)(`clrTtItemsGetChildren`,r.getChildren),g(2),A(`clrCode`,r.htmlExampleExport),g(),A(`clrCode`,r.tsExampleExport)}},dependencies:[z,Fn,Wg,O6,S8,M8,V8,jg,x8,O$1,y0,fD,Hz,Nz,Ape,Rz,Oz,Rpe,qle,Qg,Kg,Un,N,Pn,qg,$g,Gg,K,_e,y,Fn$1,qhe,dA],encapsulation:2,changeDetection:1})}return a})();var xl=(()=>{class a{static ɵfac=function(m){return new(m||a)};static ɵmod=W$1({type:a});static ɵinj=z$1({imports:[K,_e,y,xp.forChild([{path:``,component:W}]),Fn$1,qhe,W,N]})}return a})();export{xl as TreetableDemoModule};