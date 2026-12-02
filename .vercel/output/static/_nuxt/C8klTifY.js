import{i as c,a as s,x as f}from"./0n3N7Foz.js";import"./D5K219Cv.js";import{c as a}from"./GVOzri_u.js";import"./Ht67myIN.js";import"./DHLj1r_L.js";import"./C7pIj7tC.js";import"./DeTLHcmb.js";import"./DlAUqK2U.js";import"./CM9rDdHZ.js";import"./DArlItBf.js";import"./CNIbfEMZ.js";import"./1GmLq-iM.js";import"./DAQY-7xd.js";import"./r0dUpJYU.js";import"./D-J2oV9_.js";const d=c`
  :host > wui-flex:first-child {
    height: 500px;
    overflow-y: auto;
    overflow-x: hidden;
    scrollbar-width: none;
  }

  :host > wui-flex:first-child::-webkit-scrollbar {
    display: none;
  }
`;var u=function(o,i,e,r){var n=arguments.length,t=n<3?i:r===null?r=Object.getOwnPropertyDescriptor(i,e):r,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")t=Reflect.decorate(o,i,e,r);else for(var m=o.length-1;m>=0;m--)(l=o[m])&&(t=(n<3?l(t):n>3?l(i,e,t):l(i,e))||t);return n>3&&t&&Object.defineProperty(i,e,t),t};let p=class extends s{render(){return f`
      <wui-flex flexDirection="column" .padding=${["0","m","m","m"]} gap="s">
        <w3m-activity-list page="activity"></w3m-activity-list>
      </wui-flex>
    `}};p.styles=d;p=u([a("w3m-transactions-view")],p);export{p as W3mTransactionsView};
