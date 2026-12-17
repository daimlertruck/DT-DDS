var y=Object.defineProperty;var r=(t,n)=>y(t,"name",{value:n,configurable:!0});import{n as _}from"./rolldown-runtime-U5DCo86l.js";import{t as O}from"./react-sDv663Po.js";import{t as b}from"./jsx-runtime-BC8B5N_x.js";import{t as f,u as g}from"./core-BA8DRRYk.js";import{Jt as x,Xt as h,Yt as i,qt as l}from"./iframe-Cm-4lXmq.js";var d,e,m,u,c,B,a,o,v,w;function k(){return(k=_((()=>{d=O(),f(),x(),h(),e=b(),{expect:m,userEvent:u,within:c}=__STORYBOOK_MODULE_TEST__,B=r(({...t})=>{const[n,s]=(0,d.useState)(!1),p=r(()=>s(!n),"toggleBackdrop");return(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("button",{onClick:p,type:"button",children:"Open Backdrop"}),(0,e.jsx)(g,{isOpen:n,children:(0,e.jsxs)(l,{...t,isOpen:n,children:[(0,e.jsx)(e.Fragment,{children:t.children}),(0,e.jsx)("button",{onClick:p,type:"button",children:"Close Backdrop"})]})})]})},"Template"),a={args:{isOpen:!1,type:i.Dark,children:(0,e.jsx)("div",{children:"Example content."})}},o={...a,play:r(async({canvasElement:t})=>{const n=c(t),s=c(t.ownerDocument.body);await u.click(n.getByRole("button",{name:"Open Backdrop"})),await m(await s.findByRole("button",{name:"Close Backdrop"})).toBeVisible()},"play")},v={title:"Data Display/Backdrop",component:l,render:B,argTypes:{type:{mapping:i,options:Object.values(i).filter(t=>typeof t=="string"),control:{type:"inline-radio"}},children:{table:{disable:!0}},isOpen:{table:{disable:!0}}}},w=["Default","Open"],a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    isOpen: false,
    type: BackdropType.Dark,
    children: <div>Example content.</div>
  }
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  ...Default,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Open Backdrop'
    }));
    await expect(await page.findByRole('button', {
      name: 'Close Backdrop'
    })).toBeVisible();
  }
}`,...o.parameters?.docs?.source}}}})))()}r(k,"init_Backdrop_stories");k();export{a as Default,o as Open,w as __namedExportsOrder,v as default};
