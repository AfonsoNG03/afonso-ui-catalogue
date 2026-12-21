import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./Typography-BfzOPyLO.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{n as i,r as a,t as o}from"./Button-jog4NO1u.js";import{n as s,r as c}from"./Surface-Bd6as-Qt.js";import{n as l,r as u}from"./iframe-DK7kLFck.js";var d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{u(),t(),a(),c(),d=r(),f={title:`Actions/Button`,component:o,args:{children:`Save changes`,variant:`contained`,color:`primary`,size:`medium`},argTypes:{variant:{control:`select`,options:[`contained`,`outlined`,`text`]},color:{control:`select`,options:[`primary`,`secondary`,`error`,`success`,`warning`,`info`]},size:{control:`select`,options:[`small`,`medium`,`large`]},loading:{control:`boolean`},disabled:{control:`boolean`},fullWidth:{control:`boolean`}},parameters:{docs:{description:{component:`Use the existing MUI variants and typed props. Theme tokens define branding; sx remains an escape hatch. Actions without visible text use IconButton with a required accessible name. Loading prevents duplicate activation.`}}}},p={},m={args:{children:`Saving`,loading:!0}},h={render:()=>(0,d.jsx)(l,{spacing:2,children:[`contained`,`outlined`,`text`].map(e=>(0,d.jsxs)(l,{direction:`row`,useFlexGap:!0,spacing:1,sx:{flexWrap:`wrap`},children:[(0,d.jsx)(o,{variant:e,children:`Primary`}),(0,d.jsx)(o,{variant:e,color:`secondary`,children:`Secondary`}),(0,d.jsx)(o,{variant:e,color:`error`,children:`Destructive`}),(0,d.jsx)(o,{variant:e,disabled:!0,children:`Unavailable`})]},e))})},g={render:()=>(0,d.jsxs)(l,{spacing:2,children:[(0,d.jsx)(l,{direction:`row`,spacing:1,useFlexGap:!0,sx:{alignItems:`center`,flexWrap:`wrap`},children:[`small`,`medium`,`large`].map(e=>(0,d.jsx)(o,{size:e,variant:`outlined`,startIcon:(0,d.jsx)(`span`,{"aria-hidden":`true`,children:`+`}),children:e},e))}),(0,d.jsxs)(l,{direction:`row`,spacing:1,children:[(0,d.jsx)(o,{variant:`contained`,endIcon:(0,d.jsx)(`span`,{"aria-hidden":`true`,children:`→`}),children:`Continue`}),(0,d.jsx)(i,{"aria-label":`Add item`,color:`primary`,children:(0,d.jsx)(`span`,{"aria-hidden":`true`,children:`+`})})]})]})},_={render:()=>(0,d.jsxs)(l,{spacing:2,children:[(0,d.jsx)(n,{component:`p`,children:`Hover, press and focus the first and last actions.`}),(0,d.jsx)(s,{sx:{p:0,borderRadius:999,overflow:`hidden`,width:`fit-content`,maxWidth:`100%`},children:(0,d.jsxs)(l,{direction:`row`,sx:{overflowX:`auto`},children:[(0,d.jsx)(o,{sx:{borderRadius:`999px 0 0 999px`},children:`Overview`}),(0,d.jsx)(o,{sx:{borderRadius:0},children:`Projects`}),(0,d.jsx)(o,{sx:{borderRadius:`0 999px 999px 0`},children:`Settings`})]})})]})},v=[`Playground`,`Loading`,`Variants`,`SizesAndIcons`,`ContainedToolbar`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ args: { children: "Saving", loading: true } }`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Stack spacing={2}>
      {(["contained", "outlined", "text"] as const).map((variant) => (
        <Stack key={variant} direction="row" useFlexGap spacing={1} sx={{ flexWrap: "wrap" }}>
          <Button variant={variant}>Primary</Button>
          <Button variant={variant} color="secondary">
            Secondary
          </Button>
          <Button variant={variant} color="error">
            Destructive
          </Button>
          <Button variant={variant} disabled>
            Unavailable
          </Button>
        </Stack>
      ))}
    </Stack>
  ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Stack spacing={2}>
      <Stack direction="row" spacing={1} useFlexGap sx={{ alignItems: "center", flexWrap: "wrap" }}>
        {(["small", "medium", "large"] as const).map((size) => (
          <Button
            key={size}
            size={size}
            variant="outlined"
            startIcon={<span aria-hidden="true">+</span>}
          >
            {size}
          </Button>
        ))}
      </Stack>
      <Stack direction="row" spacing={1}>
        <Button variant="contained" endIcon={<span aria-hidden="true">→</span>}>
          Continue
        </Button>
        <IconButton aria-label="Add item" color="primary">
          <span aria-hidden="true">+</span>
        </IconButton>
      </Stack>
    </Stack>
  ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Stack spacing={2}>
      <Typography component="p">Hover, press and focus the first and last actions.</Typography>
      <Surface
        sx={{ p: 0, borderRadius: 999, overflow: "hidden", width: "fit-content", maxWidth: "100%" }}
      >
        <Stack direction="row" sx={{ overflowX: "auto" }}>
          <Button sx={{ borderRadius: "999px 0 0 999px" }}>Overview</Button>
          <Button sx={{ borderRadius: 0 }}>Projects</Button>
          <Button sx={{ borderRadius: "0 999px 999px 0" }}>Settings</Button>
        </Stack>
      </Surface>
    </Stack>
  ),
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as ContainedToolbar,m as Loading,p as Playground,g as SizesAndIcons,h as Variants,v as __namedExportsOrder,f as default};