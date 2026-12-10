import{t as y}from"./chunk-DP9vT-u8.js";import{n as z,t as N}from"./chunk-BaXGv2w2.js";import{Am as W,Ap as O,C_ as qhe,Ca as Xx,Cv as y$1,Iv as zn,K_ as tn,Kd as _e,Lo as cu,Qd as A,Qh as g,R_ as t2,Rh as ee,Sp as N$1,Tf as E,Tg as j,Uf as I,Wd as O$1,Xo as du,ag as ge,ap as K,ev as v,fm as T,jv as z$1,of as Be,q_ as u,rm as S,rs as eV,sv as vt,vg as ie$1,vn as Jx,vp as M,xv as xp,zh as en}from"./main-YLS5CCA4.js";var m=class extends Xx{id;constructor(p){super(),this.id=p}equals(p){return this.id===p.id}};var x=class extends Xx{id;name;code;constructor(p,o,r){super(),this.id=p,this.name=o,this.code=r}equals(p){return this.id===p.id&&this.name===p.name&&this.code===p.code}};var R=(()=>{class a extends Jx{searchPerformed$=new zn(1);constructor(){super()}getLazyChildren(o){return o.id.id===`lazy`?ge([new cu(new m(`lazyChild`),`Lazy child`)]):ge([])}searchPerformed(o){this.searchPerformed$.next(o)}getSearchPerformed(){return this.searchPerformed$}static ɵfac=function(r){return new(r||a)};static ɵprov=T({token:a,factory:a.ɵfac,providedIn:`root`})}return a})();var oe=a=>({minCharacters:3,searchResultItemRef:a,placeholder:`My demo placeholder`});function ie(a,p){if(a&1&&(y$1(0,`span`,16),ie$1(1),v()),a&2){let o=M().$implicit;g(),vt(` `,o.label)}}function re(a,p){if(a&1&&(ie$1(0),S(1,ie,2,1,`span`,16)),a&2){let o=p.$implicit;vt(` `,o.name,` `),g(),I(o.label?1:-1)}}var ae=`
<clr-location-bar [clrRoots]="roots1"></clr-location-bar>
`;var le=`
private buildRoots1() {
  const l1 = new LocationBarNode<DemoLocationBarNodeId>(new DemoLocationBarNodeId("l1"), "L1");
  const l11 = new LocationBarNode<DemoLocationBarNodeId>(new DemoLocationBarNodeId("l1.1"), "L1.1");
  const l111 = new LocationBarNode<DemoLocationBarNodeId>(new DemoLocationBarNodeId("l1.1.1"), "L1.1.1");
  const l112 = new LocationBarNode<DemoLocationBarNodeId>(new DemoLocationBarNodeId("l1.1.2"), "L1.1.2");
  const l12 = new LocationBarNode<DemoLocationBarNodeId>(new DemoLocationBarNodeId("l1.2"), "L1.2");
  const l121 = new LocationBarNode<DemoLocationBarNodeId>(new DemoLocationBarNodeId("l1.2.1"), "L1.2.1");

  const l2 = new LocationBarNode<DemoLocationBarNodeId>(new DemoLocationBarNodeId("l2"), "L2");
  const l21 = new LocationBarNode<DemoLocationBarNodeId>(new DemoLocationBarNodeId("l2.1"), "L2.1");

  l12.setChildren([l121]);
  l11.setChildren([l111, l112]);
  l1.setChildren([l11, l12]);

  l2.setChildren([l21]);

  this.roots1 = [l1, l2];
}
`;var de=`
export class DemoLocationBarNodeId extends NodeId {
  constructor(public id: string) {
    super();
  }

  equals(other: DemoLocationBarNodeId): boolean {
    return this.id === other.id;
  }
}
`;var ce=`
<clr-location-bar [clrRoots]="roots2"></clr-location-bar>
`;var se=`
private buildRoots2() {
  const l1 = new LocationBarNode<DemoLocationBarNodeId>(new DemoLocationBarNodeId("l1"), "L1", false, true);
  const l11 = new LocationBarNode<DemoLocationBarNodeId>(new DemoLocationBarNodeId("l1.1"), "L1.1", true, true);
  const l111 = new LocationBarNode<DemoLocationBarNodeId>(new DemoLocationBarNodeId("l1.1.1"), "L1.1.1");
  const l112 = new LocationBarNode<DemoLocationBarNodeId>(new DemoLocationBarNodeId("l1.1.2"), "L1.1.2");

  l11.setChildren([l111, l112]);
  l1.setChildren([l11]);

  this.roots2 = [l1];
}
`;var me=`
<clr-location-bar [clrRoots]="rootsLazy"></clr-location-bar>
`;var he=`
private buildRootsLazy() {
  const l1 = new LocationBarNode<DemoLocationBarNodeId>(new DemoLocationBarNodeId("l1"), "L1");
  const lazy = new LocationBarNode<DemoLocationBarNodeId>(new DemoLocationBarNodeId("lazy"), "Not lazy");

  l1.setChildren([lazy]);

  this.rootsLazy = [l1];
}
`;var pe=`
@Injectable({ providedIn: "root" })
export class DemoLocationBarContentProvider extends LocationBarContentProvider<DemoLocationBarNodeId> {
  constructor() {
    super();
  }

  getLazyChildren(node: LocationBarNode<DemoLocationBarNodeId>): Observable<LocationBarNode<DemoLocationBarNodeId>[]> {
    if (node.id.id === "lazy") {
      return of([new LocationBarNode(new DemoLocationBarNodeId("lazyChild"), "Lazy child")]);
    }
    return of([]);
  }
}
`;var ue=`
@NgModule({
  ...
  providers: [{ provide: CONTENT_PROVIDER, useExisting: DemoLocationBarContentProvider }]
})
export class LocationBarDemoModule {}
`;var Se=`
<clr-location-bar [clrRoots]="searchableRoot"
                  [clrSearchRequest]="{ minCharacters: 3,
                          searchResultItemRef: searchResultItemRef,
                          placeholder: 'My demo placeholder'}"
                  [clrSearchResultItems]="searchResultItems"
                  (clrSearchItemChanged)="searchChanged($event)">
  <ng-template #searchResultItemRef let-searchResultItem>
   {{searchResultItem.name}}
   <span *ngIf="searchResultItem.label" class="label label-light-blue"> {{searchResultItem.label}}</span>
  </ng-template>
</clr-location-bar>
`;var xe=`
 ngOnInit() {
    this.buildSearchableRoot();

    /* receive search event */
    this.contentProvider.getSearchPerformed().subscribe(response => this.onSearch(response));
  }

   private buildSearchableRoot(): void {
    const child1 = new LocationBarNode<DemoLocationBarComplexNodeId>(new DemoLocationBarComplexNodeId('1', 'Searchable child 1', 'child 1 code'), 'Searchable child 1');
    const child11 = new LocationBarNode<DemoLocationBarComplexNodeId>(new DemoLocationBarComplexNodeId('11', 'Searchable child 1 child 1', 'child 11 code'), 'Searchable child 1 child 1');
    const child12 = new LocationBarNode<DemoLocationBarComplexNodeId>(new DemoLocationBarComplexNodeId('12', 'Searchable child 1 child 2', 'child 12 code'), 'Searchable child 1 child 2');


    const child2 = new LocationBarNode<DemoLocationBarComplexNodeId>(new DemoLocationBarComplexNodeId('2', 'Searchable child 2', 'child 2 code'), 'Searchable child 2');
    const child21 = new LocationBarNode<DemoLocationBarComplexNodeId>(new DemoLocationBarComplexNodeId('21', 'Searchable child 2 child 1', 'child 21 code'), 'Searchable child 2 child 1');

    const root = new LocationBarNode<DemoLocationBarComplexNodeId>(new DemoLocationBarComplexNodeId('0', 'Searchable root', 'root code'), 'Searchable root');

    child1.setChildren([child11, child12]);
    child2.setChildren([child21]);
    root.setChildren([child1, child2]);
    this.searchableRoot = [root]
  }
`;var te={labelPrefix:``,value:``};var fe=`
 onSearch(response: SearchResponseModel<DemoLocationBarComplexNodeId>): void {
    if (!response?.text) {
      this.searchResultItems = [];
      return;
    }

    const resultItems: SearchResultModel[] = [];
    const searchNode = (node: LocationBarNode<DemoLocationBarComplexNodeId>, path: string): boolean => {
      if (!node) {
        return false;
      }

      const { id, name, code } = node.id;
      const attributes = [
        { value: name, labelPrefix: '' },
        { value: id, labelPrefix: 'Id' },
        { value: code, labelPrefix: 'Code' },
      ];
      const currentPath = path ? \` / ${name}\` : name;
      const found = attributes.find(attr => attr.value.toUpperCase().includes(response.text.toUpperCase()));
      if (found) {
        resultItems.push({
          id: id,
          name: currentPath,
          code: code,
          label: found.labelPrefix ? \`${te.labelPrefix}: ${te.value}\` : '',
        });
      }

      // Recursively search the node's children
      if (node.getChildren()) {
        for (const child of node.getChildren()) {
          searchNode(child, currentPath);
        }
      }
      return !!found;
    };

    response.searchableNodes.forEach(node => searchNode(node, ''));
    this.searchResultItems = this.reduceSortedResultItems(resultItems);
  }

  private reduceSortedResultItems(resultItems: SearchResultModel[]): SearchResultModel[] {
    if (resultItems.length === 0) {
      return [];
    }

    resultItems.sort((r1, r2) => {
      return r1.name?.localeCompare(r2.name);
    });
    return resultItems.slice(0, 20);
  }

  searchChanged(item: SearchResultModel) {
    console.log("Searched item: " + item);
  }
`;var be=`
@Injectable({ providedIn: "root" })
export class DemoLocationBarContentProvider extends LocationBarContentProvider<DemoLocationBarComplexNodeId> {
  private searchPerformed$ = new ReplaySubject<SearchResponseModel<DemoLocationBarComplexNodeId>>(1);

  constructor() {
    super();
  }

  getLazyChildren(node: LocationBarNode<DemoLocationBarComplexNodeId>): Observable<LocationBarNode<DemoLocationBarComplexNodeId>[]> {
    if (node.id.id === "lazy") {
      return of([new LocationBarNode(new DemoLocationBarComplexNodeId("lazyChild"), "Lazy child")]);
    }
    return of([]);
  }

  searchPerformed(response: SearchResponseModel<DemoLocationBarComplexNodeId>): void {
    this.searchPerformed$.next(response);
  }

  getSearchPerformed(): Observable<SearchResponseModel<DemoLocationBarComplexNodeId>> {
    return this.searchPerformed$;
  }
`;var D=(()=>{class a extends N{contentProvider;standardExample=ae;standardTSExample=le;standardIDExample=de;preExample=ce;preTSExample=se;lazyExample=me;lazyTSExample=he;lazyContentProvider=pe;providerModule=ue;searchExample=Se;searchTSExample=xe;searchAlgExample=fe;searchContentProvider=be;roots1;roots2;rootsLazy;searchableRoot;searchResultItems=[];constructor(o){super(`location-bar`),this.contentProvider=o}ngOnInit(){this.buildRoots1(),this.buildRoots2(),this.buildRootsLazy(),this.buildSearchableRoot([]),this.contentProvider.getSearchPerformed().subscribe(o=>this.onSearch(o))}buildRoots1(){let o=new cu(new m(`l1`),`L1`),r=new cu(new m(`l1.1`),`L1.1`),i=new cu(new m(`l1.1.1`),`L1.1.1`),s=new cu(new m(`l1.1.2`),`L1.1.2`),u=new cu(new m(`l1.2`),`L1.2`),f=new cu(new m(`l1.2.1`),`L1.2.1`),S=new cu(new m(`l2`),`L2`),h=new cu(new m(`l2.1`),`L2.1`);u.setChildren([f]),r.setChildren([i,s]),o.setChildren([r,u]),S.setChildren([h]),this.roots1=[o,S]}buildRoots2(){let o=new cu(new m(`l1`),`L1`,!1,!0),r=new cu(new m(`l1.1`),`L1.1`,!0,!0),i=new cu(new m(`l1.1.1`),`L1.1.1`),s=new cu(new m(`l1.1.2`),`L1.1.2`);r.setChildren([i,s]),o.setChildren([r]),this.roots2=[o]}buildRootsLazy(){let o=new cu(new m(`l1`),`L1`),r=new cu(new m(`lazy`),`Not lazy`);o.setChildren([r]),this.rootsLazy=[o]}buildSearchableRoot(o){let r=new cu(new x(`1`,`Searchable child 1`,`child 1 code`),`Searchable child 1`,!0,o.some(h=>h===`1`)),i=new cu(new x(`11`,`Searchable child 1 child 1`,`child 11 code`),`Searchable child 1 child 1`,!0,o.some(h=>h===`11`)),s=new cu(new x(`12`,`Searchable child 1 child 2`,`child 12 code`),`Searchable child 1 child 2`,!0,o.some(h=>h===`12`)),u=new cu(new x(`2`,`Searchable child 2`,`child 2 code`),`Searchable child 2`,!0,o.some(h=>h===`2`)),f=new cu(new x(`21`,`Searchable child 2 child 1`,`child 21 code`),`Searchable child 2 child 1`,!0,o.some(h=>h===`21`)),S=new cu(new x(`0`,`Searchable root`,`root code`),`Searchable root`);r.setChildren([i,s]),u.setChildren([f]),S.setChildren([r,u]),this.searchableRoot=[S]}onSearch(o){if(!o?.text){this.searchResultItems=[];return}let r=[],i=(s,u)=>{if(!s)return!1;let{id:f,name:S,code:h}=s.id,ne=[{value:S,labelPrefix:``},{value:f,labelPrefix:`Id`},{value:h,labelPrefix:`Code`}],g=u?`${u} / ${S}`:S,b=ne.find(v=>v.value.toUpperCase().includes(o.text.toUpperCase()));if(b&&r.push({id:f,name:g,code:h,label:b.labelPrefix?`${b.labelPrefix}: ${b.value}`:``}),s.getChildren())for(let v of s.getChildren())i(v,g);return!!b};o.searchableNodes.forEach(s=>i(s,``)),this.searchResultItems=this.reduceSortedResultItems(r)}reduceSortedResultItems(o){return o.length===0?[]:(o.sort((r,i)=>r.name?.localeCompare(i.name)),o.slice(0,20))}searchChanged(o){console.log(`Searched item:`,JSON.stringify(o)),this.buildSearchableRoot(this.getSelectedNodes(this.searchableRoot[0],o))}getSelectedNodes(o,r){if(!o.getChildren())return[];for(let i of o.getChildren()){let s=this.getSelectedNodes(i,r);if(i.id.id===r.id||s.length>0)return s.push(i.id.id),s}return[]}static ɵfac=function(r){return new(r||a)(u(R))};static ɵcmp=O({type:a,selectors:[[`clr-location-bar-demo`]],hostVars:4,hostBindings:function(r,i){r&2&&E(`content-area`,!0)(`dox-content-panel`,!0)},features:[ee],decls:369,vars:23,consts:[[`searchResultItemRef`,``],[3,`title`],[1,`component-summary`],[`id`,`design-guidelines`],[1,`clr-code`],[1,`table`],[1,`left`],[1,`left`,`clr-hidden-xs-down`],[1,`clr-hidden-sm-up`],[1,`clr-hidden-xs-down`],[`id`,`code-examples`],[`id`,`examples`],[3,`clrRoots`],[3,`clrCode`],[`clrLanguage`,`typescript`,3,`clrCode`],[3,`clrSearchItemChanged`,`clrRoots`,`clrSearchRequest`,`clrSearchResultItems`],[1,`label`,`label-light-blue`]],template:function(r,i){if(r&1&&(y$1(0,`clr-doc-wrapper`,1)(1,`article`)(2,`h5`,2),ie$1(3,`The location bar is used to select a node in hierarchical data.`),v(),y$1(4,`div`,3)(5,`h3`),ie$1(6,`Features`),v(),y$1(7,`p`),ie$1(8,` Preselection: Nodes can be preselected by simply setting their `),y$1(9,`code`,4),ie$1(10,`preselected`),v(),ie$1(11,` attribute to `),y$1(12,`code`,4),ie$1(13,`true`),v(),ie$1(14,`. `),v(),y$1(15,`p`),ie$1(16,` Unselectable nodes: Only makes sense in combination with preselection. Preselect some parent nodes and set them unselectable to give some context, without allowing the user to change it. Attribute `),y$1(17,`code`,4),ie$1(18,`selectable`),v(),ie$1(19,` controls this behavior. `),v(),y$1(20,`p`),ie$1(21,` Lazy Loading: When loading of all data in advance is too expensive, the component also supports lazy loading of children. As soon as a node has an undefined children array, it will try to lazy load its children via the injected `),y$1(22,`code`,4),ie$1(23,`LocationBarContentProvider`),v(),ie$1(24,`, which needs to be provided via injection token `),y$1(25,`code`,4),ie$1(26,`CONTENT_PROVIDER`),v(),ie$1(27,`. See example below for implementation details. `),v(),y$1(28,`h6`),ie$1(29,`Search`),v(),y$1(30,`p`),ie$1(31,` Location bar offers node search. In order to enable search, `),y$1(32,`code`,4),ie$1(33,`SearchRequestModel`),v(),ie$1(34,` need to be defined. When the search is performed, `),y$1(35,`code`,4),ie$1(36,`LocationBarContentProvider`),v(),ie$1(37,`, offers the method `),y$1(38,`code`,4),ie$1(39,`searchPerformed`),v(),ie$1(40,` to notify client that search if performed. `),y$1(41,`code`,4),ie$1(42,`SearchResponseModel`),v(),ie$1(43,` is returned as a result of a user search. Client need to implement own search functionality and pass `),y$1(44,`code`,4),ie$1(45,`SearchResultModel`),v(),ie$1(46,` to the location-bar again. `),v(),y$1(47,`h3`),ie$1(48,`Usage`),v(),y$1(49,`p`),ie$1(50,` The component uses `),y$1(51,`code`,4),ie$1(52,`LocationBarNode≺T extends NodeId≻ `),v(),ie$1(53,` for its values. The generic type `),y$1(54,`code`,4),ie$1(55,`T`),v(),ie$1(56,` represents the id of a node. `),v(),y$1(57,`h4`),ie$1(58,`LocationBarNode description`),v(),y$1(59,`table`,5)(60,`thead`)(61,`tr`)(62,`th`,6),ie$1(63,`attribute`),v(),y$1(64,`th`,7),ie$1(65,`Values`),v(),y$1(66,`th`,6),ie$1(67,`Effect`),v()()(),y$1(68,`tbody`)(69,`tr`)(70,`td`,6)(71,`b`),ie$1(72,`id`),v(),y$1(73,`div`,8),ie$1(74,`Type: T`),v()(),y$1(75,`td`,7)(76,`code`,4),ie$1(77,`T extends NodeId`),v()(),y$1(78,`td`,6),ie$1(79,`The generic identifier of a node`),v()(),y$1(80,`tr`)(81,`td`,6)(82,`b`),ie$1(83,`label`),v(),y$1(84,`div`,8),ie$1(85,`Type: string`),v()(),y$1(86,`td`,7),ie$1(87,`string`),v(),y$1(88,`td`,6),ie$1(89,`The label that will be displayed for a node/td>`),v()(),y$1(90,`tr`)(91,`td`,6)(92,`b`),ie$1(93,`preSelected`),v(),y$1(94,`div`,8),ie$1(95,`Type: boolean`),v()(),y$1(96,`td`,7),ie$1(97,`boolean`),v(),y$1(98,`td`,6),ie$1(99,`Whether the node is preselected`),v()(),y$1(100,`tr`)(101,`td`,6)(102,`b`),ie$1(103,`selectable`),v(),y$1(104,`div`,8),ie$1(105,`Type: boolean`),v()(),y$1(106,`td`,7),ie$1(107,`boolean`),v(),y$1(108,`td`,6),ie$1(109,`Whether the node is selectable`),v()(),y$1(110,`tr`)(111,`td`,6)(112,`b`),ie$1(113,`setChildren(children: LocationBarNode<T>[])`),v(),y$1(114,`div`,8),ie$1(115,`Type: method`),v()(),y$1(116,`td`,7),ie$1(117,`method`),v(),y$1(118,`td`,6),ie$1(119,`Sets the children for the node`),v()()()(),y$1(120,`h4`),ie$1(121,`SearchRequestModel description`),v(),y$1(122,`table`,5)(123,`thead`)(124,`tr`)(125,`th`,6),ie$1(126,`attribute`),v(),y$1(127,`th`,7),ie$1(128,`Values`),v(),y$1(129,`th`,6),ie$1(130,`Effect`),v()()(),y$1(131,`tbody`)(132,`tr`)(133,`td`,6)(134,`b`),ie$1(135,`placeholder`),v(),y$1(136,`div`,8),ie$1(137,`Type: string`),v()(),y$1(138,`td`,7),ie$1(139,`string`),v(),y$1(140,`td`,6),ie$1(141,`Placeholder for input field`),v()(),y$1(142,`tr`)(143,`td`,6)(144,`b`),ie$1(145,`noResultsText`),v(),y$1(146,`div`,8),ie$1(147,`Type: string`),v()(),y$1(148,`td`,7),ie$1(149,`string`),v(),y$1(150,`td`,6),ie$1(151,`Text displays that no search result found`),v()(),y$1(152,`tr`)(153,`td`,6)(154,`b`),ie$1(155,`minCharacters`),v(),y$1(156,`div`,8),ie$1(157,`Type: number`),v()(),y$1(158,`td`,7),ie$1(159,`number`),v(),y$1(160,`td`,6),ie$1(161,`How many characters is needed to start search`),v()(),y$1(162,`tr`)(163,`td`,6)(164,`b`),ie$1(165,`minCharacterText`),v(),y$1(166,`div`,8),ie$1(167,`Type: string`),v()(),y$1(168,`td`,7),ie$1(169,`string`),v(),y$1(170,`td`,6),ie$1(171,`Warning that search not performed because minCharacters not satisfied`),v()(),y$1(172,`tr`)(173,`td`,6)(174,`b`),ie$1(175,`searchResultItemRef`),v(),y$1(176,`div`,8),ie$1(177,`Type: TemplateRef`),v()(),y$1(178,`td`,7),ie$1(179,`TemplateRef`),v(),y$1(180,`td`,6),ie$1(181,`Custom display for search result`),v()()()(),y$1(182,`h4`),ie$1(183,`SearchResponseModel description`),v(),y$1(184,`table`,5)(185,`thead`)(186,`tr`)(187,`th`,6),ie$1(188,`attribute`),v(),y$1(189,`th`,7),ie$1(190,`Values`),v(),y$1(191,`th`,6),ie$1(192,`Effect`),v()()(),y$1(193,`tbody`)(194,`tr`)(195,`td`,6)(196,`b`),ie$1(197,`text`),v(),y$1(198,`div`,8),ie$1(199,`Type: string`),v()(),y$1(200,`td`,7),ie$1(201,`string`),v(),y$1(202,`td`,6),ie$1(203,`Search text`),v()(),y$1(204,`tr`)(205,`td`,6)(206,`b`),ie$1(207,`searchableNodes`),v(),y$1(208,`div`,8),ie$1(209,`Type: LocationBarNode[]`),v()(),y$1(210,`td`,7),ie$1(211,`LocationBarNode[]`),v(),y$1(212,`td`,6),ie$1(213,`Which nodes should be filtered based on search text`),v()()()(),y$1(214,`h4`),ie$1(215,`SearchResultModel description`),v(),y$1(216,`table`,5)(217,`thead`)(218,`tr`)(219,`th`,6),ie$1(220,`attribute`),v(),y$1(221,`th`,7),ie$1(222,`Values`),v(),y$1(223,`th`,6),ie$1(224,`Effect`),v()()(),y$1(225,`tbody`)(226,`tr`)(227,`td`,6)(228,`b`),ie$1(229,`[key: string]`),v(),y$1(230,`div`,8),ie$1(231,`Type: [key: string]`),v()(),y$1(232,`td`,7),ie$1(233,`[key: string]`),v(),y$1(234,`td`,6),ie$1(235,`Attributes for display after search is performed`),v()()()(),y$1(236,`h3`),ie$1(237,`Summary of Options`),v(),y$1(238,`table`,5)(239,`thead`)(240,`tr`)(241,`th`,6),ie$1(242,`Parameter`),v(),y$1(243,`th`,7),ie$1(244,`Values`),v(),y$1(245,`th`,9),ie$1(246,`Default`),v(),y$1(247,`th`,6),ie$1(248,`Effect`),v()()(),y$1(249,`tbody`)(250,`tr`)(251,`td`,6)(252,`b`),ie$1(253,`[clrRoots]`),v(),y$1(254,`div`,8),ie$1(255,`Type: LocationBarNode<T>[]`),v(),y$1(256,`div`,8),ie$1(257,`Default: []`),v()(),y$1(258,`td`,7),ie$1(259,`LocationBarNode<T>[]`),v(),y$1(260,`td`,9),ie$1(261,`[]`),v(),y$1(262,`td`,6),ie$1(263,`Value binding for control represented by a list of LocationBarNode<T>.`),v()(),y$1(264,`tr`)(265,`td`,6)(266,`b`),ie$1(267,`[clrIconShape]`),v(),y$1(268,`div`,8),ie$1(269,`Type: string`),v(),y$1(270,`div`,8),ie$1(271,`Default: "organization"`),v()(),y$1(272,`td`,7),ie$1(273,`string`),v(),y$1(274,`td`,9),ie$1(275,`"organization"`),v(),y$1(276,`td`,6),ie$1(277,`Name of the shape displayed before the location bar. Can be null to hide the icon.`),v()(),y$1(278,`tr`)(279,`td`,6)(280,`b`),ie$1(281,`[clrIconTitle]`),v(),y$1(282,`div`,8),ie$1(283,`Type: string`),v(),y$1(284,`div`,8),ie$1(285,`Default: ""`),v()(),y$1(286,`td`,7),ie$1(287,`string`),v(),y$1(288,`td`,9),ie$1(289,`""`),v(),y$1(290,`td`,6),ie$1(291,`Title attribute of the icon displayed before the location bar.`),v()(),y$1(292,`tr`)(293,`td`,6)(294,`b`),ie$1(295,`[clrSearchRequest]`),v(),y$1(296,`div`,8),ie$1(297,`Type: SearchRequestModel`),v(),y$1(298,`div`,8),ie$1(299,`Default: undefined`),v()(),y$1(300,`td`,7),ie$1(301,`SearchRequestModel`),v(),y$1(302,`td`,9),ie$1(303,`undefined`),v(),y$1(304,`td`,6),ie$1(305,`Request attributes for search.`),v()(),y$1(306,`tr`)(307,`td`,6)(308,`b`),ie$1(309,`[clrSearchRequest]`),v(),y$1(310,`div`,8),ie$1(311,`Type: SearchRequestModel`),v(),y$1(312,`div`,8),ie$1(313,`Default: undefined`),v()(),y$1(314,`td`,7),ie$1(315,`SearchRequestModel`),v(),y$1(316,`td`,9),ie$1(317,`undefined`),v(),y$1(318,`td`,6),ie$1(319,`Request attributes for search.`),v()(),y$1(320,`tr`)(321,`td`,6)(322,`b`),ie$1(323,`[clrSearchResultItems]`),v(),y$1(324,`div`,8),ie$1(325,`Type: SearchResultModel`),v(),y$1(326,`div`,8),ie$1(327,`Default: []`),v()(),y$1(328,`td`,7),ie$1(329,`SearchResultModel`),v(),y$1(330,`td`,9),ie$1(331,`[]`),v(),y$1(332,`td`,6),ie$1(333,`Result of the performed search`),v()()()()(),y$1(334,`div`,10)(335,`h3`,11),ie$1(336,`Code & Examples`),v(),y$1(337,`h4`),ie$1(338,`Standard behavior`),v(),y$1(339,`div`),j(340,`clr-location-bar`,12),v(),j(341,`clr-code-snippet`,13)(342,`clr-code-snippet`,14)(343,`clr-code-snippet`,14),y$1(344,`h4`),ie$1(345,`Preselected nodes`),v(),y$1(346,`div`),j(347,`clr-location-bar`,12),v(),j(348,`clr-code-snippet`,13)(349,`clr-code-snippet`,14),y$1(350,`h4`),ie$1(351,`Lazy loading children`),v(),y$1(352,`div`),j(353,`clr-location-bar`,12),v(),j(354,`clr-code-snippet`,13)(355,`clr-code-snippet`,14)(356,`clr-code-snippet`,14)(357,`clr-code-snippet`,14),y$1(358,`h4`),ie$1(359,`Search`),v(),y$1(360,`div`)(361,`clr-location-bar`,15),N$1(`clrSearchItemChanged`,function(u){return i.searchChanged(u)}),Be(362,re,2,2,`ng-template`,null,0,tn),v()(),j(364,`clr-code-snippet`,13)(365,`clr-code-snippet`,14)(366,`clr-code-snippet`,14)(367,`clr-code-snippet`,14)(368,`clr-code-snippet`,14),v()()()),r&2){let s=en(363);A(`title`,i.title),g(340),A(`clrRoots`,i.roots1),g(),A(`clrCode`,i.standardExample),g(),A(`clrCode`,i.standardTSExample),g(),A(`clrCode`,i.standardIDExample),g(4),A(`clrRoots`,i.roots2),g(),A(`clrCode`,i.preExample),g(),A(`clrCode`,i.preTSExample),g(4),A(`clrRoots`,i.rootsLazy),g(),A(`clrCode`,i.lazyExample),g(),A(`clrCode`,i.lazyTSExample),g(),A(`clrCode`,i.lazyContentProvider),g(),A(`clrCode`,i.providerModule),g(4),A(`clrRoots`,i.searchableRoot)(`clrSearchRequest`,t2(21,oe,s))(`clrSearchResultItems`,i.searchResultItems),g(3),A(`clrCode`,i.searchExample),g(),A(`clrCode`,i.searchTSExample),g(),A(`clrCode`,i.searchAlgExample),g(),A(`clrCode`,i.searchContentProvider),g(),A(`clrCode`,i.providerModule)}},dependencies:[z,eV,O$1,K,qhe,_e,y],encapsulation:2,changeDetection:1})}return a})();var ke=(()=>{class a{static ɵfac=function(r){return new(r||a)};static ɵmod=W({type:a});static ɵinj=z$1({providers:[{provide:du,useExisting:R}],imports:[K,qhe,_e,y,xp.forChild([{path:``,component:D}]),D]})}return a})();export{ke as LocationBarDemoModule};