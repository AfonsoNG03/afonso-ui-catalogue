import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-D0Ex1IVc.js";import{n,t as r}from"./Typography-BfzOPyLO.js";import{t as i}from"./jsx-runtime-MKhVqBIO.js";import{n as a,t as o}from"./TextField-CBT_pv4X.js";import{n as s,t as c}from"./InfoHint-ChgqBIqO.js";import{r as l,t as u}from"./Button-jog4NO1u.js";import{n as d,r as f}from"./FeedbackState-L5CumVBD.js";import{n as p,r as m,t as h}from"./Surface-Bd6as-Qt.js";import{_ as g,g as _,h as v,n as y,r as b,v as x}from"./iframe-DK7kLFck.js";function S(){let[e,t]=(0,C.useState)(`en`);return(0,w.jsxs)(y,{spacing:2,sx:{maxWidth:560},children:[(0,w.jsxs)(u,{onClick:()=>t(e===`en`?`pt-PT`:`en`),children:[`Switch messages: `,e]}),(0,w.jsx)(o,{label:`Preserved draft`,placeholder:`Type before switching`}),(0,w.jsx)(g,{locale:e,children:(0,w.jsx)(d,{variant:`surface`})})]})}var C,w,T,E,D,O;function k(){return(k=e((()=>{C=t(),b(),n(),l(),_(),m(),s(),x(),f(),a(),w=i(),T={title:`Foundations/Themes`,parameters:{docs:{description:{component:`Branding comes from semantic theme tokens. The provider does not read or write local storage. Global baseline/scrollbar styles are opt-in. Pass createUITheme overrides or a complete compatible MUI theme; supported per-instance sx styling is retained. The toolbar also changes theme, brand and UI messages for every story.`}}}},E={render:()=>(0,w.jsx)(S,{})},D={render:()=>(0,w.jsx)(h,{equalHeight:!0,children:[`violet`,`ocean`].map(e=>(0,w.jsx)(v,{brand:e,mode:`light`,children:(0,w.jsx)(p,{children:(0,w.jsxs)(y,{spacing:2,children:[(0,w.jsx)(r,{variant:`h5`,children:e===`violet`?`Violet studio`:`Ocean workspace`}),(0,w.jsx)(r,{color:`text.secondary`,children:`The same components with a different identity.`}),(0,w.jsxs)(y,{direction:`row`,spacing:1,useFlexGap:!0,sx:{flexWrap:`wrap`,alignItems:`center`},children:[(0,w.jsx)(u,{variant:`contained`,children:`Continue`}),(0,w.jsx)(u,{variant:`outlined`,color:`secondary`,children:`Details`}),(0,w.jsx)(c,{label:`branding`,text:`Configure semantic tokens instead of copying components.`})]})]})})},e))})},O=[`MessagesWithoutTheme`,`TwoBrands`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{ render: () => <MessageDemo /> }`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ResponsiveGrid equalHeight>
      {(["violet", "ocean"] as const).map((brand) => (
        <UIProvider key={brand} brand={brand} mode="light">
          <Surface>
            <Stack spacing={2}>
              <Typography variant="h5">
                {brand === "violet" ? "Violet studio" : "Ocean workspace"}
              </Typography>
              <Typography color="text.secondary">
                The same components with a different identity.
              </Typography>
              <Stack
                direction="row"
                spacing={1}
                useFlexGap
                sx={{ flexWrap: "wrap", alignItems: "center" }}
              >
                <Button variant="contained">Continue</Button>
                <Button variant="outlined" color="secondary">
                  Details
                </Button>
                <InfoHint
                  label="branding"
                  text="Configure semantic tokens instead of copying components."
                />
              </Stack>
            </Stack>
          </Surface>
        </UIProvider>
      ))}
    </ResponsiveGrid>
  ),
}`,...D.parameters?.docs?.source}}}})))()}k();export{E as MessagesWithoutTheme,D as TwoBrands,O as __namedExportsOrder,T as default};