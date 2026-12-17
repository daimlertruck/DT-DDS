var d=Object.defineProperty;var t=(s,i)=>d(s,"name",{value:i,configurable:!0});import{n as b}from"./rolldown-runtime-U5DCo86l.js";import{t as F}from"./jsx-runtime-BC8B5N_x.js";import{t as a}from"./TextField-BMQYT915.js";import{ut as c,v as x,y as o}from"./iframe-Cm-4lXmq.js";var e,_,n,r,m,l,f;function p(){return(p=b((()=>{c(),x(),e=F(),_={title:"Data Display/Form",component:o},n=t(()=>(0,e.jsx)(o,{children:(0,e.jsx)(a,{label:"label 1"})}),"Template"),r=n.bind({}),r.args={},m=t(({isDisabled:s,title:i,tooltip:u})=>(0,e.jsxs)(o,{children:[(0,e.jsx)(o.Group,{title:i,tooltip:u,children:(0,e.jsx)(a,{label:"label 1"})}),(0,e.jsxs)(o.Group,{isDisabled:s,children:[(0,e.jsx)(a,{label:"label 2"}),(0,e.jsx)(a,{label:"label 3"})]})]}),"TemplateFormGroup"),l=m.bind({}),l.args={title:"",tooltip:"",isDisabled:!1},f=["Default","FormGroup"],r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => {
  return <Form>
      <TextField label='label 1' />
    </Form>;
}`,...r.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`({
  isDisabled,
  title,
  tooltip
}: GroupProps) => <Form>
    <Form.Group title={title} tooltip={tooltip}>
      <TextField label='label 1' />
    </Form.Group>
    <Form.Group isDisabled={isDisabled}>
      <TextField label='label 2' />
      <TextField label='label 3' />
    </Form.Group>
  </Form>`,...l.parameters?.docs?.source}}}})))()}t(p,"init_Form_stories");p();export{r as Default,l as FormGroup,f as __namedExportsOrder,_ as default};
