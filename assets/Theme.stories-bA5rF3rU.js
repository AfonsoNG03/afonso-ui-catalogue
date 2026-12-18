import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./Typography-71dlLeh5.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{n as i,t as a}from"./InfoHint-BMowuYLK.js";import{r as o,t as s}from"./Button-C7YJc-mo.js";import{n as c,r as l,t as u}from"./Surface-DrS-9gQT.js";import{a as d,g as f,h as p,o as m}from"./iframe-BLdyrthe.js";var h,g,_,v;function y(){return(y=e((()=>{m(),t(),o(),f(),l(),i(),h=r(),g={title:`Foundations/Themes`,parameters:{docs:{description:{component:`Branding comes from semantic theme tokens. The provider does not read or write local storage. Global baseline/scrollbar styles are opt-in. Pass createUITheme overrides or a complete compatible MUI theme; supported per-instance sx styling is retained. The toolbar also changes theme, brand and UI messages for every story.`}}}},_={render:()=>(0,h.jsx)(u,{equalHeight:!0,children:[`violet`,`ocean`].map(e=>(0,h.jsx)(p,{brand:e,mode:`light`,children:(0,h.jsx)(c,{children:(0,h.jsxs)(d,{spacing:2,children:[(0,h.jsx)(n,{variant:`h5`,children:e===`violet`?`Violet studio`:`Ocean workspace`}),(0,h.jsx)(n,{color:`text.secondary`,children:`The same components with a different identity.`}),(0,h.jsxs)(d,{direction:`row`,spacing:1,useFlexGap:!0,sx:{flexWrap:`wrap`,alignItems:`center`},children:[(0,h.jsx)(s,{variant:`contained`,children:`Continue`}),(0,h.jsx)(s,{variant:`outlined`,color:`secondary`,children:`Details`}),(0,h.jsx)(a,{label:`branding`,text:`Configure semantic tokens instead of copying components.`})]})]})})},e))})},v=[`TwoBrands`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as TwoBrands,v as __namedExportsOrder,g as default};