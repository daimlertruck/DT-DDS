var u=Object.defineProperty;var t=(n,s)=>u(n,"name",{value:s,configurable:!0});import{n as d}from"./rolldown-runtime-U5DCo86l.js";import{t as _}from"./jsx-runtime-BC8B5N_x.js";import{Mt as h,Nt as i,Pt as g,_t as y,ht as f,jt as r}from"./iframe-DgafIk4U.js";var o,M,e,x;function a(){return(a=d((()=>{f(),h(),g(),o=_(),M={title:"Data Display/Message",component:r,argTypes:{type:{options:Object.values(i),control:{type:"inline-radio"}},onClose:{options:[!0,void 0],control:{type:"radio",labels:{true:"Has onClose",undefined:"Does not have onClose"}}},orientation:{options:["horizontal","vertical"],control:{type:"inline-radio"}}},render:t(({hasActions:n,onClose:s,title:l,description:p,type:c,orientation:m})=>(0,o.jsx)(r,{...s&&{onClose:t(()=>console.log("closed"),"onClose")},description:p,orientation:m,title:l,type:c,children:n?(0,o.jsx)(r.Actions,{children:(0,o.jsx)(y,{size:"small",variant:"text",children:"Action"})}):null}),"render")},e={args:{type:i.Error,hasActions:!0,title:"This is a title",description:"Some important information will appear here.",onClose:!0,orientation:"horizontal"}},x=["Default"],e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    type: OMessageType.Error,
    hasActions: true,
    title: 'This is a title',
    description: 'Some important information will appear here.',
    onClose: true as unknown as MessageStory['onClose'],
    orientation: 'horizontal'
  }
}`,...e.parameters?.docs?.source}}}})))()}t(a,"init_Message_stories");a();export{e as Default,x as __namedExportsOrder,M as default};
