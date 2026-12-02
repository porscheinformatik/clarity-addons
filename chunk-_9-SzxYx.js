import{t as y}from"./chunk-Cs5WwWsH.js";import{n as z,t as N}from"./chunk-B3SVoLcy.js";import{$g as me,Av as yh,Cm as Uoe,D_ as q9,Dg as ie,Dl as pn,Dv as yI,E_ as q,Ef as DB,Ep as MI,F_ as ri,Hf as Goe,If as FT,Ig as jj,Ip as Nl,Jd as $,Kd as _e,Mf as E,N_ as rb,Nr as Pg,Of as Dde,Og as il,Oh as cI,Ol as pu,Om as V4,P_ as rh,Ph as dI,Qd as $R,Qh as f4,Qp as R1,Rp as O$1,Sh as bI,Sp as Lp,St as Fg,Tf as D7,Uh as ee,Um as Xe,Vh as e5e,W_ as sde,Wd as O$2,Wp as Phe,X_ as t5e,Xh as f,Y_ as t4e,Yo as dn,Zf as II,__ as ob,ah as Zj,ap as Jj,b_ as oi,bm as Ud,cg as gae,dc as jn,dh as _i,ff as Be,fm as T5e,gv as wB,hf as C4,iv as uI,jg as j,jm as Vp,jp as N$1,l_ as na,lf as B,lp as K,mv as w4,n_ as mr,of as Ai,oh as Zn,op as Jr,pg as gt,pp as Kj,rf as A,rm as Ri,sg as gI,sr as Ng,sv as v,th as ZR,uf as B5e,uh as _h,v as Ag,v_ as ode,vh as ade,vp as L7,wf as D5e,wv as y$1,x_ as ot,yp as LB,z_ as s3e,zg as k5e}from"./main-EKLHKFB3.js";var x=()=>({updateOn:`blur`});function Ze(u,F){u&1&&(y$1(0,`clr-control-error`),ie(1,`Error message about being required`),v())}function Ke(u,F){u&1&&(y$1(0,`clr-control-error`),ie(1,`Error message about requiring 5 characters`),v())}function Qe(u,F){u&1&&(y$1(0,`clr-control-error`),ie(1,`Error message about being required`),v())}me.addIcons(s3e);var Ye=`
<form clrForm clrLayout="horizontal" class="clr-row">
    <clr-input-container class="clr-col-12">
        <label class="clr-col-12 clr-col-sm-4 clr-col-md-3 clr-col-xl-2 clr-required-mark">Input label</label>
        <input clrInput class="clr-col-6 clr-col-md-5 clr-col-lg-4 clr-col-xl-3" type="text"
               [(ngModel)]="inputText" [ngModelOptions]="{ updateOn: 'blur' }"
               name="inputName" required minlength="5"/>
        <clr-control-helper>Helper text that shows while it is pristine and valid</clr-control-helper>
        <clr-control-error *clrIfError="'required'">Error message about being required</clr-control-error>
        <clr-control-error *clrIfError="'minlength'">Error message about requiring 5 characters
        </clr-control-error>
    </clr-input-container>
    <clr-textarea-container class="clr-col-12">
        <label class="clr-col-12 clr-col-sm-4 clr-col-md-3 clr-col-xl-2 clr-required-mark">Textarea label</label>
        <textarea clrTextarea class="clr-col-6 clr-col-md-5 clr-col-lg-4 clr-col-xl-3"
                  [(ngModel)]="textareaText" [ngModelOptions]="{ updateOn: 'blur' }"
                  name="description" required></textarea>
        <clr-control-error *clrIfError="'required'">Error message about being required</clr-control-error>
    </clr-textarea-container>
    <clr-password-container class="clr-col-12">
        <label class="clr-col-12 clr-col-sm-4 clr-col-md-3 clr-col-xl-2">Password label</label>
        <input clrPassword class="clr-col-6 clr-col-md-5 clr-col-lg-4 clr-col-xl-3"
               placeholder="Password please!" type="text"
               [(ngModel)]="passwordText" [ngModelOptions]="{ updateOn: 'blur' }" name="passwordName"/>
    </clr-password-container>
    <clr-select-container class="clr-col-12">
        <label class="clr-col-12 clr-col-sm-4 clr-col-md-3 clr-col-xl-2 clr-required-mark">Select label</label>
        <select clrSelect class="clr-col-6 clr-col-sm-3 clr-col-md-2" name="options"
                [(ngModel)]="selectOption">
            <option value="one">One</option>
            <option value="two">Two</option>
            <option value="three">Three</option>
        </select>
    </clr-select-container>
    <clr-combobox-container class="clr-col-12">
        <label class="clr-col-12 clr-col-sm-4 clr-col-md-3 clr-col-xl-2">Combobox label</label>
        <clr-combobox class="clr-col-6 clr-col-sm-3 clr-col-md-2">
            <clr-options>
                <clr-option [clrValue]="'Option 1'">Option 1</clr-option>
                <clr-option [clrValue]="'Option 2'">Option 2</clr-option>
                <clr-option [clrValue]="'Option 3'">Option 3</clr-option>
            </clr-options>
        </clr-combobox>
    </clr-combobox-container>
    <clr-radio-container class="clr-col-12">
        <label class="clr-col-12 clr-col-sm-4 clr-col-md-3 clr-col-xl-2 clr-required-mark">Radio label</label>
        <clr-radio-wrapper>
            <input type="radio" class="clr-col-6 clr-col-md-5 clr-col-lg-4 clr-col-xl-3"
                clrRadio name="options" value="1" required [(ngModel)]="radioOption"/>
            <label>Option 1</label>
        </clr-radio-wrapper>
        <clr-radio-wrapper>
            <input type="radio" clrRadio name="options" value="2" required [(ngModel)]="radioOption"/>
            <label>Option 2</label>
        </clr-radio-wrapper>
        <clr-control-helper>Helper text</clr-control-helper>
        <clr-control-error>This field is required!</clr-control-error>
    </clr-radio-container>
    <clr-date-container class="clr-col-12">
        <label class="clr-col-12 clr-col-sm-4 clr-col-md-3 clr-col-xl-2 ">Date label</label>
        <input class="clr-col-6 clr-col-md-5 clr-col-lg-4 clr-col-xl-3" type="text" [(ngModel)]="date"
               [ngModelOptions]="{ updateOn: 'blur' }" name="date" clrDate>
    </clr-date-container>
    <clr-input-container class="clr-col-12">
        <label class="clr-col-12 clr-col-sm-4 clr-col-md-3 clr-col-xl-2 ">Time label</label>
        <input class="clr-col-6 clr-col-md-5 clr-col-lg-4 clr-col-xl-3" type="time" [(ngModel)]="time"
               [ngModelOptions]="{ updateOn: 'blur' }" name="time" clrInput>
    </clr-input-container>
    <clr-date-time-container class="clr-col-12 clr-row">
        <clr-date-container>
            <label class="clr-col-12 clr-col-sm-4 clr-col-md-3 clr-col-xl-2">Date & time label</label>
            <input class="clr-col-8" clrDate type="text" [(ngModel)]="date"
                   [ngModelOptions]="{ updateOn: 'blur' }" name="date">
        </clr-date-container>
        <input type="time" [(ngModel)]="time" [ngModelOptions]="{ updateOn: 'blur' }" name="time" clrTime>
    </clr-date-time-container>
    <clr-input-container class="clr-col-12">
        <label class="clr-col-12 clr-col-sm-4 clr-col-md-3 clr-col-xl-2 ">Money label</label>
        <input class="clr-col-6 clr-col-md-5 clr-col-lg-4 clr-col-xl-3" clrInput clrNumeric
               class="clr-col-2" type="text" [(clrNumericValue)]="money" />
        <span clrInputSuffix>\u20AC</span>
    </clr-input-container>
    <clr-checkbox-container class="clr-col-12">
        <label class="clr-col-12 clr-col-sm-4 clr-col-md-3 clr-col-xl-2 ">Checkbox label</label>
        <clr-checkbox-wrapper>
            <label>Option</label>
            <input clrCheckbox class="clr-col-6 clr-col-md-5 clr-col-lg-4 clr-col-xl-3"
                type="checkbox" [(ngModel)]="checkboxValue" name="checkboxName"/>
        </clr-checkbox-wrapper>
    </clr-checkbox-container>
    <clr-toggle-container class="clr-col-12">
        <label class="clr-col-12 clr-col-sm-4 clr-col-md-3 clr-col-xl-2">Toggle label</label>
        <clr-toggle-wrapper>
            <input type="checkbox" class="clr-col-6 clr-col-md-5 clr-col-lg-4 clr-col-xl-3"
                id="toggle" name="toggle" [(ngModel)]="toggleValue" clrToggle/>
            <label for="toggle" class="clr-col-none"></label>
        </clr-toggle-wrapper>
    </clr-toggle-container>
    <clr-multilingual-input class="clr-col-12 clr-row" clrSelectedLang="EN" [(ngModel)]="data"
                            [ngModelOptions]="{ updateOn: 'blur' }"
                            clrRequiredAllMultilang
                            clrControlClasses="clr-col-6 clr-col-md-5 clr-col-lg-4 clr-col-xl-3"
                            name="template">
        <label class="clr-col-12 clr-col-sm-4 clr-col-md-3 clr-col-xl-2 clr-required-mark">Multilingual Input</label>
        <clr-control-error>Please translate in every language!</clr-control-error>
        <clr-control-helper>Helper text</clr-control-helper>
    </clr-multilingual-input>
    <clr-multilingual-textarea class="clr-col-12 clr-row" clrSelectedLang="EN" [(ngModel)]="data2"
                               [ngModelOptions]="{ updateOn: 'blur' }"
                               clrRequiredAllMultilang
                               clrControlClasses="clr-col-6 clr-col-md-5 clr-col-lg-4 clr-col-xl-3"
                               name="template2">
        <label class="clr-col-12 clr-col-sm-4 clr-col-md-3 clr-col-xl-2 clr-required-mark">Multilingual Input</label>
        <clr-control-error>Please translate in every language!</clr-control-error>
        <clr-control-helper>Helper text</clr-control-helper>
    </clr-multilingual-textarea>
</form>
`;var $e=`
<form ... (submit)="onFormSubmit()">
    ...
    <input type="submit" style="display: none"> <!-- Not needed, if you already have a submit button-->
</form>
`;var el=`
onFormSubmit() {
    (<HTMLElement>document.activeElement).blur();
    ...
}
`;var ll=`
@ViewChild(ClrForm, { static: true }) clrForm: ClrForm;

onFormSubmit() {
    (<HTMLElement>document.activeElement).blur(); // to correctly handle invalid inputs when hitting enter
    this.form.updateValueAndValidity(); // form is the instance to the FormGroup (reactive) or ngForm (template)

    if (this.form.valid) {
      // save the form
    } else {
      this.clrForm.markAsTouched(); // to show validation errors for not-touched fields
    }
}
`;var tl=`
<form clrForm [clrLayout]="'horizontal'" class="clr-row">
    <div class="clr-col-12 clr-form-control clr-row">
        <label class="clr-control-label clr-col-xs-12 clr-col-sm-3 clr-col-lg-2">First name</label>
        <span class="clr-col-xs-12 clr-col-sm-9 clr-col-lg-10">John</span>
    </div>

    <div class="clr-col-12 clr-form-control clr-row">
        <label class="clr-control-label clr-col-xs-12 clr-col-sm-3 clr-col-lg-2">Lastname</label>
        <span class="clr-col-xs-12 clr-col-sm-9 clr-col-lg-10">Doe</span>
    </div>
</form>
`;var rl=`
<form clrForm [clrLayout]="'horizontal'" class="clr-row">
    <div class="clr-col-6 clr-form-control clr-row">
        <label class="clr-control-label clr-col-xs-12 clr-col-sm-3 clr-col-lg-1">First name</label>
        <span class="clr-col-xs-12 clr-col-sm-9 clr-col-lg-10">John</span>
    </div>
    <div class="clr-col-6 clr-form-control clr-row">
        <label class="clr-control-label clr-col-xs-12 clr-col-sm-3 clr-col-lg-1">Last name</label>
        <span class="clr-col-xs-12 clr-col-sm-9 clr-col-lg-10">Doe</span>
    </div>
    <div class="clr-col-6 clr-form-control clr-row">
        <label class="clr-control-label clr-col-xs-12 clr-col-sm-3 clr-col-lg-2">Email</label>
        <span class="clr-col-xs-12 clr-col-sm-9 clr-col-lg-10">john.doe@mail.com</span>
    </div>
    <div class="clr-col-6 clr-form-control clr-row">
        <label class="clr-control-label clr-col-xs-12 clr-col-sm-3 clr-col-lg-2">Phone</label>
        <span class="clr-col-xs-12 clr-col-sm-9 clr-col-lg-10">1234567890123</span>
    </div>
</form>
`;var ol=`
<form clrForm [clrLayout]="'vertical'">
    <div class="clr-form-control">
        <label class="clr-control-label">First name</label>
        <span>John</span>
    </div>
    <div class="clr-form-control">
        <label class="clr-control-label">Lastname</label>
        <span>Doe</span>
    </div>
</form>
`;var nl=`
<form clrForm [clrLayout]="'vertical'" class="clr-row">
    <div class="clr-form-control clr-col-6">
        <label class="clr-control-label">First name</label>
        <span>John</span>
    </div>
    <div class="clr-form-control clr-col-6">
        <label class="clr-control-label">Lastname</label>
        <span>Doe</span>
    </div>
    <div class="clr-form-control clr-col-6">
        <label class="clr-control-label">Email</label>
        <span>john.doe@mail.com</span>
    </div>
    <div class="clr-form-control clr-col-6">
        <label class="clr-control-label">Phone</label>
        <span>1234567890123</span>
    </div>
</form>
`;var O=(()=>{class u extends N{codeExampleFullForm=Ye;codeExampleFormSubmit=$e;codeExampleFormSubmitBlur=el;codeExampleFormSubmitGeneral=ll;codeExampleROHorizontal=tl;codeExampleROHorizontal2=rl;codeExampleROVertical=ol;codeExampleROVertical2=nl;inputText;textareaText;passwordText;toggleValue;checkboxValue;date;time;money;radioOption;selectOption;isDisabled;data=/* @__PURE__ */ new Map;data2=/* @__PURE__ */ new Map;inputTextSubmit;submittedText;constructor(){super(`forms`),this.data.set(`EN`,`english text`),this.data.set(`DE`,`deutscher text`),this.data.set(`FR`,`texte français`),this.data2.set(`EN`,`english text`),this.data2.set(`DE`,`deutscher text`),this.data2.set(`FR`,`texte français`)}onFormSubmit(){document.activeElement.blur(),this.submittedText=this.inputTextSubmit}static ɵfac=function(h){return new(h||u)};static ɵcmp=O$1({type:u,selectors:[[`clr-forms-demo`]],hostVars:4,hostBindings:function(h,o){h&2&&E(`content-area`,!0)(`dox-content-panel`,!0)},features:[ee],decls:270,vars:57,consts:[[3,`title`],[1,`component-summary`],[`href`,`https://clarity.design/documentation/forms`],[`id`,`design-guidelines`],[1,`clr-code`],[`id`,`code-examples`],[`id`,`examples`],[`clrForm`,``,`clrLayout`,`horizontal`,1,`clr-row`],[1,`clr-col-12`],[1,`clr-col-12`,`clr-col-sm-4`,`clr-col-md-3`,`clr-col-xl-2`,`clr-required-mark`],[`clrInput`,``,`type`,`text`,`name`,`inputName`,`required`,``,`minlength`,`5`,1,`clr-col-6`,`clr-col-md-5`,`clr-col-lg-4`,`clr-col-xl-3`,3,`ngModelChange`,`ngModel`,`ngModelOptions`],[4,`clrIfError`],[`clrTextarea`,``,`name`,`description`,`required`,``,1,`clr-col-6`,`clr-col-md-5`,`clr-col-lg-4`,`clr-col-xl-6`,2,`height`,`100px`,3,`ngModelChange`,`ngModel`,`ngModelOptions`],[1,`clr-col-12`,`clr-col-sm-4`,`clr-col-md-3`,`clr-col-xl-2`],[`clrPassword`,``,`placeholder`,`Password please!`,`type`,`text`,`name`,`passwordName`,1,`clr-col-6`,`clr-col-md-5`,`clr-col-lg-4`,`clr-col-xl-3`,3,`ngModelChange`,`ngModel`,`ngModelOptions`],[`clrSelect`,``,`name`,`options`,1,`clr-col-6`,`clr-col-sm-3`,`clr-col-md-2`,3,`ngModelChange`,`ngModel`],[`value`,`one`],[`value`,`two`],[`value`,`three`],[1,`clr-col-6`,`clr-col-sm-3`,`clr-col-md-2`],[3,`clrValue`],[`type`,`radio`,`clrRadio`,``,`name`,`options`,`value`,`1`,`required`,``,1,`clr-col-6`,`clr-col-md-5`,`clr-col-lg-4`,`clr-col-xl-3`,3,`ngModelChange`,`ngModel`],[`type`,`radio`,`clrRadio`,``,`name`,`options`,`value`,`2`,`required`,``,3,`ngModelChange`,`ngModel`],[`type`,`text`,`name`,`date`,`clrDate`,``,1,`clr-col-6`,`clr-col-md-5`,`clr-col-lg-4`,`clr-col-xl-3`,3,`ngModelChange`,`ngModel`,`ngModelOptions`],[`type`,`time`,`name`,`time`,`clrInput`,``,`clrTime`,``,1,`time-width`,3,`ngModelChange`,`ngModel`,`ngModelOptions`],[1,`clr-col-12`,`clr-row`],[`clrDate`,``,`type`,`text`,`name`,`date`,1,`clr-col-8`,3,`ngModelChange`,`ngModel`,`ngModelOptions`],[`type`,`time`,`name`,`time`,`clrTime`,``,3,`ngModelChange`,`ngModel`,`ngModelOptions`],[`clrInput`,``,`clrNumeric`,``,`type`,`text`,1,`clr-col-2`,3,`clrNumericValueChange`,`clrNumericValue`],[`clrInputSuffix`,``],[`clrCheckbox`,``,`type`,`checkbox`,`name`,`checkboxName`,1,`clr-col-6`,`clr-col-md-5`,`clr-col-lg-4`,`clr-col-xl-3`,3,`ngModelChange`,`ngModel`],[`type`,`checkbox`,`id`,`toggle`,`name`,`toggle`,`clrToggle`,``,1,`clr-col-6`,`clr-col-md-5`,`clr-col-lg-4`,`clr-col-xl-3`,3,`ngModelChange`,`ngModel`],[`for`,`toggle`,1,`clr-col-none`],[`clrSelectedLang`,`EN`,`clrRequiredAllMultilang`,``,`clrControlClasses`,`clr-col-6 clr-col-md-5 clr-col-lg-4 clr-col-xl-3`,`name`,`template`,1,`clr-col-12`,`clr-row`,3,`ngModelChange`,`ngModel`,`ngModelOptions`],[`clrSelectedLang`,`EN`,`clrRequiredAllMultilang`,``,`clrControlClasses`,`clr-col-6 clr-col-md-5 clr-col-lg-4 clr-col-xl-6`,`name`,`template2`,1,`clr-col-12`,`clr-row`,3,`ngModelChange`,`ngModel`,`ngModelOptions`,`rows`],[3,`clrCode`],[`shape`,`display`],[`routerLink`,`/full-page-layouts/basepage-layout-sub1/forms`,`routerLinkActive`,`active`],[1,`nav-text`],[`routerLink`,`/full-page-layouts/basepage-layout-sub1/ves`,`routerLinkActive`,`active`],[`clrForm`,``,1,`clr-row`,3,`submit`],[1,`clr-col-12`,`clr-col-sm-4`,`clr-col-md-3`,`clr-col-xl-2`,`clr-col-md-2`],[`clrInput`,``,`type`,`text`,`name`,`inputNameSubmit`,1,`clr-col-2`,3,`ngModelChange`,`ngModel`,`ngModelOptions`],[`type`,`submit`,2,`display`,`none`],[`clrForm`,``,1,`clr-row`,3,`clrLayout`],[1,`clr-col-12`,`clr-form-control`,`clr-row`],[1,`clr-control-label`,`clr-col-xs-12`,`clr-col-sm-3`,`clr-col-lg-1`],[1,`clr-col-xs-12`,`clr-col-sm-9`,`clr-col-lg-10`],[1,`clr-col-6`,`clr-form-control`,`clr-row`],[1,`clr-control-label`,`clr-col-xs-12`,`clr-col-sm-3`,`clr-col-lg-2`],[`clrForm`,``,3,`clrLayout`],[1,`clr-form-control`],[1,`clr-control-label`],[1,`clr-form-control`,`clr-col-6`]],template:function(h,o){h&1&&(y$1(0,`clr-doc-wrapper`,0)(1,`article`)(2,`h5`,1),ie(3,`This describes clarity forms in more detail. Official documentation:`),v(),y$1(4,`p`)(5,`a`,2),ie(6,`Clarity Forms documentation`),v()(),y$1(7,`p`),ie(8,` Find below our recommendation how to use every input component.`),j(9,`br`),ie(10,` Please also check back frequently to get updates of the recommended way. `),v(),y$1(11,`div`,3)(12,`h3`),ie(13,`Usage`),v(),y$1(14,`ul`)(15,`li`)(16,`strong`),ie(17,`Don't mix core (webcomponents) and angular components inside a form, as they have different layout philosophies.`),v()(),y$1(18,`li`)(19,`strong`),ie(20,`Always use forms.`),v(),ie(21,` Don't display multiple labels and input fields outside of a form.`),v(),y$1(22,`li`),ie(23,`When adding subheaders inside a form, use `),y$1(24,`code`,4),ie(25,`h4`),v(),ie(26,` elements.`),v(),y$1(27,`li`),ie(28,` Control the width of labels and inputs by adding `),y$1(29,`code`,4),ie(30,`clr-col-*`),v(),ie(31,` classes inside the `),y$1(32,`code`,4),ie(33,`clr-*-container`),v(),ie(34,`. `),v(),y$1(35,`li`),ie(36,` Forms in a `),y$1(37,`code`,4),ie(38,`clr-view-edit-section`),v(),ie(39,` should also be displayed using the below examples. `),v(),y$1(40,`li`),ie(41,` Make your forms responsive. Use the correct `),y$1(42,`code`,4),ie(43,`clr-col-*`),v(),ie(44,` classes to make your forms fit every screen size. `),v(),y$1(45,`li`),ie(46,`Always use 1 column layouts on screen sizes below 768px. (md-breakpoint)`),v()()(),y$1(47,`div`,5)(48,`h3`,6),ie(49,`Code & Examples`),v(),y$1(50,`h4`),ie(51,`Standard form`),v(),y$1(52,`form`,7)(53,`clr-input-container`,8)(54,`label`,9),ie(55,`Input label`),v(),y$1(56,`input`,10),Ai(),oi(`ngModelChange`,function(r){return _i(o.inputText,r)||(o.inputText=r),r}),v(),y$1(57,`clr-control-helper`),ie(58,`Helper text that shows while it is pristine and valid`),v(),Be(59,Ze,2,0,`clr-control-error`,11)(60,Ke,2,0,`clr-control-error`,11),v(),y$1(61,`clr-textarea-container`,8)(62,`label`,9),ie(63,`Textarea label`),v(),y$1(64,`textarea`,12),Ai(),oi(`ngModelChange`,function(r){return _i(o.textareaText,r)||(o.textareaText=r),r}),v(),Be(65,Qe,2,0,`clr-control-error`,11),v(),y$1(66,`clr-password-container`,8)(67,`label`,13),ie(68,`Password label`),v(),y$1(69,`input`,14),Ai(),oi(`ngModelChange`,function(r){return _i(o.passwordText,r)||(o.passwordText=r),r}),v()(),y$1(70,`clr-select-container`,8)(71,`label`,9),ie(72,`Select label`),v(),y$1(73,`select`,15),Ai(),oi(`ngModelChange`,function(r){return _i(o.selectOption,r)||(o.selectOption=r),r}),y$1(74,`option`,16),ie(75,`One`),v(),y$1(76,`option`,17),ie(77,`Two`),v(),y$1(78,`option`,18),ie(79,`Three`),v()()(),y$1(80,`clr-combobox-container`,8)(81,`label`,13),ie(82,`Combobox label`),v(),y$1(83,`clr-combobox`,19)(84,`clr-options`)(85,`clr-option`,20),ie(86,`Option 1`),v(),y$1(87,`clr-option`,20),ie(88,`Option 2`),v(),y$1(89,`clr-option`,20),ie(90,`Option 3`),v()()()(),y$1(91,`clr-radio-container`,8)(92,`label`,9),ie(93,`Radio label`),v(),y$1(94,`clr-radio-wrapper`)(95,`input`,21),Ai(),oi(`ngModelChange`,function(r){return _i(o.radioOption,r)||(o.radioOption=r),r}),v(),y$1(96,`label`),ie(97,`Option 1`),v()(),y$1(98,`clr-radio-wrapper`)(99,`input`,22),Ai(),oi(`ngModelChange`,function(r){return _i(o.radioOption,r)||(o.radioOption=r),r}),v(),y$1(100,`label`),ie(101,`Option 2`),v()(),y$1(102,`clr-control-helper`),ie(103,`Helper text`),v(),y$1(104,`clr-control-error`),ie(105,`This field is required!`),v()(),y$1(106,`clr-date-container`,8)(107,`label`,13),ie(108,`Date label`),v(),y$1(109,`input`,23),Ai(),oi(`ngModelChange`,function(r){return _i(o.date,r)||(o.date=r),r}),v()(),y$1(110,`clr-input-container`,8)(111,`label`,13),ie(112,`Time label`),v(),y$1(113,`input`,24),Ai(),oi(`ngModelChange`,function(r){return _i(o.time,r)||(o.time=r),r}),v()(),y$1(114,`clr-date-time-container`,25)(115,`clr-date-container`)(116,`label`,13),ie(117,`Date & time label`),v(),y$1(118,`input`,26),Ai(),oi(`ngModelChange`,function(r){return _i(o.date,r)||(o.date=r),r}),v()(),y$1(119,`input`,27),Ai(),oi(`ngModelChange`,function(r){return _i(o.time,r)||(o.time=r),r}),v()(),y$1(120,`clr-input-container`,8)(121,`label`,13),ie(122,`Money label`),v(),y$1(123,`input`,28),oi(`clrNumericValueChange`,function(r){return _i(o.money,r)||(o.money=r),r}),v(),y$1(124,`span`,29),ie(125,`€`),v()(),y$1(126,`clr-checkbox-container`,8)(127,`label`,13),ie(128,`Checkbox label`),v(),y$1(129,`clr-checkbox-wrapper`)(130,`label`),ie(131,`Option`),v(),y$1(132,`input`,30),Ai(),oi(`ngModelChange`,function(r){return _i(o.checkboxValue,r)||(o.checkboxValue=r),r}),v()()(),y$1(133,`clr-toggle-container`,8)(134,`label`,13),ie(135,`Toggle label`),v(),y$1(136,`clr-toggle-wrapper`)(137,`input`,31),Ai(),oi(`ngModelChange`,function(r){return _i(o.toggleValue,r)||(o.toggleValue=r),r}),v(),j(138,`label`,32),v()(),y$1(139,`clr-multilingual-input`,33),Ai(),oi(`ngModelChange`,function(r){return _i(o.data,r)||(o.data=r),r}),y$1(140,`label`,9),ie(141,`Multilingual Input`),v(),y$1(142,`clr-control-error`),ie(143,`Please translate in every language!`),v(),y$1(144,`clr-control-helper`),ie(145,`Helper text`),v()(),y$1(146,`clr-multilingual-textarea`,34),Ai(),oi(`ngModelChange`,function(r){return _i(o.data2,r)||(o.data2=r),r}),y$1(147,`label`,9),ie(148,`Multilingual Textarea`),v(),y$1(149,`clr-control-error`),ie(150,`Please translate in every language!`),v(),y$1(151,`clr-control-helper`),ie(152,`Helper text`),v()()(),j(153,`br`)(154,`clr-code-snippet`,35),y$1(155,`h4`),ie(156,`Demo`),v(),y$1(157,`div`),j(158,`cds-icon`,36),ie(159,`\xA0 `),y$1(160,`a`,37)(161,`span`,38),ie(162,`Full Page Forms Layout`),v()()(),y$1(163,`div`),j(164,`cds-icon`,36),ie(165,`\xA0 `),y$1(166,`a`,39)(167,`span`,38),ie(168,`Full Page View Edit Section Layout`),v()()(),y$1(169,`h4`),ie(170,`Submit form on enter`),v(),y$1(171,`p`),ie(172,`To enable form submit on enter, following prerequisites need to be done:`),v(),y$1(173,`ul`)(174,`li`),ie(175,` Add hidden submit button to your form to activate 'enter' key handling in browser (only needed if you not already have one) `),v(),y$1(176,`li`),ie(177,`React to submit of form`),v()(),y$1(178,`form`,40),N$1(`submit`,function(){return o.onFormSubmit()}),y$1(179,`clr-input-container`,8)(180,`label`,41),ie(181,`Input label`),v(),y$1(182,`input`,42),Ai(),oi(`ngModelChange`,function(r){return _i(o.inputTextSubmit,r)||(o.inputTextSubmit=r),r}),v()(),j(183,`input`,43),v(),ie(184),j(185,`clr-code-snippet`,35),y$1(186,`h5`),ie(187,`Special case for updateOn: blur`),v(),y$1(188,`p`),ie(189,` Hitting the enter key doesn't trigger the blur event, so the form field is not up to date. To overcome this, blur the field manually. `),v(),j(190,`clr-code-snippet`,35),y$1(191,`h4`),ie(192,`General form submit pattern`),v(),j(193,`clr-code-snippet`,35),y$1(194,`h4`),ie(195,`Read-only fields (horizontal)`),v(),y$1(196,`form`,44)(197,`div`,45)(198,`label`,46),ie(199,`First name`),v(),y$1(200,`span`,47),ie(201,`John`),v()(),y$1(202,`div`,45)(203,`label`,46),ie(204,`Last name`),v(),y$1(205,`span`,47),ie(206,`Doe`),v()()(),j(207,`clr-code-snippet`,35),y$1(208,`h4`),ie(209,`Read-only fields (horizontal 2 columns)`),v(),y$1(210,`form`,44)(211,`div`,48)(212,`label`,49),ie(213,`First name`),v(),y$1(214,`span`,47),ie(215,`John`),v()(),y$1(216,`div`,48)(217,`label`,49),ie(218,`Last name`),v(),y$1(219,`span`,47),ie(220,`Doe`),v()(),y$1(221,`div`,48)(222,`label`,49),ie(223,`Email`),v(),y$1(224,`span`,47),ie(225,`john.doe@mail.com`),v()(),y$1(226,`div`,48)(227,`label`,49),ie(228,`Phone`),v(),y$1(229,`span`,47),ie(230,`1234567890123`),v()()(),j(231,`clr-code-snippet`,35),y$1(232,`h4`),ie(233,`Read-only fields (vertical)`),v(),y$1(234,`form`,50)(235,`div`,51)(236,`label`,52),ie(237,`First name`),v(),y$1(238,`span`),ie(239,`John`),v()(),y$1(240,`div`,51)(241,`label`,52),ie(242,`Lastname`),v(),y$1(243,`span`),ie(244,`Doe`),v()()(),j(245,`clr-code-snippet`,35),y$1(246,`h4`),ie(247,`Read-only fields (vertical 2 columns)`),v(),y$1(248,`form`,44)(249,`div`,53)(250,`label`,52),ie(251,`First name`),v(),y$1(252,`span`),ie(253,`John`),v()(),y$1(254,`div`,53)(255,`label`,52),ie(256,`Lastname`),v(),y$1(257,`span`),ie(258,`Doe`),v()(),y$1(259,`div`,53)(260,`label`,52),ie(261,`Email`),v(),y$1(262,`span`),ie(263,`john.doe@mail.com`),v()(),y$1(264,`div`,53)(265,`label`,52),ie(266,`Phone`),v(),y$1(267,`span`),ie(268,`1234567890123`),v()()(),j(269,`clr-code-snippet`,35),v()()()),h&2&&(A(`title`,o.title),f(56),ri(`ngModel`,o.inputText),A(`ngModelOptions`,FT(47,x)),Ri(),f(3),A(`clrIfError`,`required`),f(),A(`clrIfError`,`minlength`),f(4),ri(`ngModel`,o.textareaText),A(`ngModelOptions`,FT(48,x)),Ri(),f(),A(`clrIfError`,`required`),f(4),ri(`ngModel`,o.passwordText),A(`ngModelOptions`,FT(49,x)),Ri(),f(4),ri(`ngModel`,o.selectOption),Ri(),f(12),A(`clrValue`,`Option 1`),f(2),A(`clrValue`,`Option 2`),f(2),A(`clrValue`,`Option 3`),f(6),ri(`ngModel`,o.radioOption),Ri(),f(4),ri(`ngModel`,o.radioOption),Ri(),f(10),ri(`ngModel`,o.date),A(`ngModelOptions`,FT(50,x)),Ri(),f(4),ri(`ngModel`,o.time),A(`ngModelOptions`,FT(51,x)),Ri(),f(5),ri(`ngModel`,o.date),A(`ngModelOptions`,FT(52,x)),Ri(),f(),ri(`ngModel`,o.time),A(`ngModelOptions`,FT(53,x)),Ri(),f(4),ri(`clrNumericValue`,o.money),f(9),ri(`ngModel`,o.checkboxValue),Ri(),f(5),ri(`ngModel`,o.toggleValue),Ri(),f(2),ri(`ngModel`,o.data),A(`ngModelOptions`,FT(54,x)),Ri(),f(7),ri(`ngModel`,o.data2),A(`ngModelOptions`,FT(55,x))(`rows`,3),Ri(),f(8),A(`clrCode`,o.codeExampleFullForm),f(28),ri(`ngModel`,o.inputTextSubmit),A(`ngModelOptions`,FT(56,x)),Ri(),f(2),gt(` Submitted text (hit enter to submit): `,o.submittedText,` `),f(),A(`clrCode`,o.codeExampleFormSubmit),f(5),A(`clrCode`,o.codeExampleFormSubmitBlur),f(3),A(`clrCode`,o.codeExampleFormSubmitGeneral),f(3),A(`clrLayout`,`horizontal`),f(11),A(`clrCode`,o.codeExampleROHorizontal),f(3),A(`clrLayout`,`horizontal`),f(21),A(`clrCode`,o.codeExampleROHorizontal2),f(3),A(`clrLayout`,`vertical`),f(11),A(`clrCode`,o.codeExampleROVertical),f(3),A(`clrLayout`,`vertical`),f(21),A(`clrCode`,o.codeExampleROVertical2))},dependencies:[z,Zn,Goe,rb,ob,Jr,il,q9,L7,mr,Uoe,D7,ZR,R1,$R,ot,Xe,Zj,jj,sde,ode,ade,q,na,uI,rh,pu,jn,MI,B5e,LB,bI,D5e,DB,w4,k5e,wB,dI,t4e,cI,Jj,Kj,V4,_h,T5e,yh,yI,e5e,gI,t5e,pn,dn,Ng,f4,Nl,Dde,C4,Pg,Ag,Fg,O$2,Ud,Vp,K,Phe,gae,II,_e,y],encapsulation:2,changeDetection:1})}return u})();var Pl=(()=>{class u{static ɵfac=function(h){return new(h||u)};static ɵmod=$({type:u});static ɵinj=B({imports:[K,Zn,Phe,II,_e,y,Lp.forChild([{path:``,component:O}]),O]})}return u})();export{Pl as FormsDemoModule};