import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-D0Ex1IVc.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{r,t as i}from"./Button-BQwVqG3n.js";import{n as a,t as o}from"./TaskFeedback-CbvCIMas.js";import{n as s,r as c,t as l}from"./FeedbackState-Dv6VMu4s.js";import{r as u,t as d}from"./Surface-B5SiccTr.js";import{n as f,r as p}from"./iframe-CzW-mujN.js";function m(){let[e,t]=(0,h.useState)(0);return(0,g.jsxs)(f,{spacing:2,children:[(0,g.jsx)(i,{variant:`outlined`,onClick:()=>t(e=>e+1),children:`Simulate a new failed action`}),(0,g.jsx)(o,{owner:`catalogue.save`,issueKey:`attempt-${e}`,label:`Save project`,action:(0,g.jsx)(i,{onClick:()=>t(e=>e+1),children:`Try again`}),children:`The project could not be saved. Your changes are still available.`}),(0,g.jsx)(o,{owner:`catalogue.background`,severity:`warning`,label:`Connection`,children:`Some data may be out of date.`})]})}var h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{h=t(),p(),r(),c(),a(),u(),g=n(),_={title:`Feedback/States`,parameters:{docs:{description:{component:`Use illustrated EmptyState only after a successful empty read. Loading and failures are distinct. TaskFeedback is owned by a local operation; at most one banner is visible, and other issues remain discoverable. Dismissing an error does not clear a draft or make an invalid action valid.`}}}},v={render:()=>(0,g.jsx)(l,{title:`No projects yet`,description:`Create your first project to organize your work.`,actionLabel:`Create project`,onAction:()=>void 0})},y={render:()=>(0,g.jsx)(d,{minColumnWidth:`15rem`,children:[`records`,`search`,`notifications`,`checklist`,`calendar`,`rules`,`chart`,`goals`].map(e=>(0,g.jsx)(l,{title:e,illustration:e,compact:!0},e))})},b={render:()=>(0,g.jsx)(s,{label:`Loading projects`})},x={render:()=>(0,g.jsx)(m,{})},S=[`Empty`,`Illustrations`,`Loading`,`LocalErrors`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => (
    <EmptyState
      title="No projects yet"
      description="Create your first project to organize your work."
      actionLabel="Create project"
      onAction={() => undefined}
    />
  ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ResponsiveGrid minColumnWidth="15rem">
      {(
        [
          "records",
          "search",
          "notifications",
          "checklist",
          "calendar",
          "rules",
          "chart",
          "goals",
        ] as EmptyStateVariant[]
      ).map((illustration) => (
        <EmptyState key={illustration} title={illustration} illustration={illustration} compact />
      ))}
    </ResponsiveGrid>
  ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{ render: () => <LoadingState label="Loading projects" /> }`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ render: () => <LocalFailure /> }`,...x.parameters?.docs?.source}}}})))()}C();export{v as Empty,y as Illustrations,b as Loading,x as LocalErrors,S as __namedExportsOrder,_ as default};