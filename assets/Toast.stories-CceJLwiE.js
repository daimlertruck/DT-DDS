var _=Object.defineProperty;var s=(e,a)=>_(e,"name",{value:a,configurable:!0});import{n as y}from"./rolldown-runtime-U5DCo86l.js";import{t as w}from"./jsx-runtime-BC8B5N_x.js";import{t as k,u as x}from"./core-BA8DRRYk.js";import{St as b,_t as f,bt as B,dt as v,ft as C,ht as E,pt as O,xt as r,yt as j}from"./iframe-DgafIk4U.js";var t,m,p,u,l,D,o,n,i,S;function d(){return(d=y((()=>{E(),k(),b(),B(),v(),t=w(),{expect:m,userEvent:p,waitFor:u,within:l}=__STORYBOOK_MODULE_TEST__,D={title:"Data Display/Toast",component:j,argTypes:{type:{mapping:r,options:Object.values(r).filter(e=>typeof e=="string"),control:{type:"inline-radio"}}},render:s(({children:e,type:a,title:c,message:g,dismissible:T,...h})=>(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("button",{onClick:s(()=>O({type:a,title:c,message:g,dismissible:T,children:e}),"onClick"),type:"button",children:"Click me"}),(0,t.jsx)(x,{isOpen:!0,children:(0,t.jsx)(C,{...h})})]}),"render")},o={args:{type:r.Success,title:"success",dismissible:!0,message:"This is a success message showed in the Toast.",onClose:s(()=>console.log("clicked"),"onClose")}},n={...o,play:s(async({canvasElement:e})=>{const a=l(e),c=l(e.ownerDocument.body);await p.click(a.getByRole("button",{name:"Click me"})),await u(()=>m(c.getByText("This is a success message showed in the Toast.")).toBeVisible())},"play")},i={args:{type:r.Error,title:"error",message:"This is an error message showed in the Toast.",onClose:s(()=>console.log("clicked"),"onClose"),children:(0,t.jsx)(f,{onClick:s(()=>console.log("clicked"),"onClick"),children:"Action 2"})}},S=["Default","Open","WithActions"],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    type: ToastType.Success,
    title: 'success',
    dismissible: true,
    message: 'This is a success message showed in the Toast.',
    onClose: () => console.log('clicked')
  }
}`,...o.parameters?.docs?.source}}},n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  ...Default,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Click me'
    }));
    await waitFor(() => expect(page.getByText('This is a success message showed in the Toast.')).toBeVisible());
  }
}`,...n.parameters?.docs?.source}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    type: ToastType.Error,
    title: 'error',
    message: 'This is an error message showed in the Toast.',
    onClose: () => console.log('clicked'),
    children: <Button onClick={() => console.log('clicked')}>Action 2</Button>
  }
}`,...i.parameters?.docs?.source}}}})))()}s(d,"init_Toast_stories");d();export{o as Default,n as Open,i as WithActions,S as __namedExportsOrder,D as default};
