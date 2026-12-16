var h=Object.defineProperty;var s=(t,o)=>h(t,"name",{value:o,configurable:!0});import{n as y}from"./rolldown-runtime-U5DCo86l.js";import{n as v,t as x}from"./emotion-styled.browser.esm-CFwLYThO.js";import{t as f}from"./jsx-runtime-BC8B5N_x.js";import{a as d,i as w,n as B,o as b,r as m,t as l}from"./Tooltip-BOHQ55D7.js";import{_t as D,ht as O}from"./iframe-BNKmEpUY.js";var i,c,u,p,_,j,e,n,E;function g(){return(g=y((()=>{x(),O(),w(),b(),B(),i=f(),{expect:c,userEvent:u,within:p}=__STORYBOOK_MODULE_TEST__,_=v.div`
  text-align: center;
  margin-top: 100px;
`,j={component:l,title:"Data Display/Tooltip",argTypes:{background:{options:Object.values(m),control:{type:"radio"}},direction:{options:Object.values(d),control:{type:"select"}},children:{table:{disable:!0}}},render:s(({children:t,hideDelay:o,background:r,direction:a,message:T})=>(0,i.jsx)(_,{children:(0,i.jsxs)(l,{hideDelay:o,children:[t,(0,i.jsx)(l.Content,{background:r,direction:a,children:T})]})}),"render")},e={args:{hideDelay:0,children:(0,i.jsx)(D,{children:"Hover or focus me"}),direction:d.Top,background:m.Full,message:"This is a tooltip message."}},n={...e,play:s(async({canvasElement:t})=>{const o=p(t),r=p(t.ownerDocument.body);await u.hover(o.getByTestId("tooltip-container"));const a=await r.findByRole("tooltip");await c(a).toBeVisible(),await c(a).toHaveTextContent("This is a tooltip message.")},"play")},E=["Default","Open"],e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    hideDelay: 0,
    children: <Button>Hover or focus me</Button>,
    direction: OTooltipDirection.Top,
    background: OTooltipBackground.Full,
    message: 'This is a tooltip message.'
  }
}`,...e.parameters?.docs?.source}}},n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  ...Default,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.hover(canvas.getByTestId('tooltip-container'));
    const tooltip = await page.findByRole('tooltip');
    await expect(tooltip).toBeVisible();
    await expect(tooltip).toHaveTextContent('This is a tooltip message.');
  }
}`,...n.parameters?.docs?.source}}}})))()}s(g,"init_Tooltip_stories");g();export{e as Default,n as Open,E as __namedExportsOrder,j as default};
