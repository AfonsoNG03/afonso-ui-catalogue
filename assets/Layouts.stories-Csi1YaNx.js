import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./Typography-BfzOPyLO.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{n as i,r as a,t as o}from"./Surface-Bd6as-Qt.js";import{c as s,l as c,n as l,r as u}from"./iframe-DK7kLFck.js";function d(){return Array.from({length:5},(e,t)=>(0,f.jsxs)(i,{children:[(0,f.jsxs)(n,{variant:`h6`,children:[`Panel `,t+1]}),Array.from({length:t+1},(e,t)=>(0,f.jsx)(n,{children:`A line of synthetic content.`},t))]},t))}var f,p,m,h,g,_;function v(){return(v=e((()=>{c(),u(),t(),a(),f=r(),p={title:`Foundations/Layouts`,component:o,parameters:{docs:{description:{component:`One grid primitive for auto-fit, proportional columns and named areas. Heights follow content by default; equalHeight=true equalizes each row and equalHeight=all equalizes all implicit rows. Responsive tracks follow the host MUI theme. DOM order stays meaningful without visually rearranging keyboard focus.`}}}},m={args:{minColumnWidth:`18rem`,children:(0,f.jsx)(d,{})}},h={render:()=>(0,f.jsx)(l,{spacing:3,children:[!1,!0,`all`].map(e=>(0,f.jsxs)(s,{children:[(0,f.jsx)(n,{variant:`h6`,children:e===!1?`Natural`:e===!0?`Equal within each row`:`Equal across all rows`}),(0,f.jsx)(o,{minColumnWidth:`18rem`,equalHeight:e,children:(0,f.jsx)(d,{})})]},String(e)))})},g={args:{gap:{xs:2,lg:3},gridTemplateColumns:{xs:`minmax(0, 1fr)`,lg:`minmax(0, 2fr) minmax(0, 3fr)`},gridTemplateAreas:{xs:`"intro" "detail" "summary"`,lg:`"intro detail" "summary detail"`},gridTemplateRows:{lg:`max-content max-content`},children:[(0,f.jsx)(i,{sx:{gridArea:`intro`},children:`Introduction`},`intro`),(0,f.jsx)(i,{sx:{gridArea:`detail`},children:Array.from({length:10},(e,t)=>(0,f.jsxs)(n,{children:[`Detail row `,t+1]},t))},`detail`),(0,f.jsx)(i,{sx:{gridArea:`summary`},children:`Following summary`},`summary`)]}},_=[`AutoFit`,`HeightModes`,`NamedAreas`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ args: { minColumnWidth: "18rem", children: <Tiles /> } }`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Stack spacing={3}>
      {([false, true, "all"] as const).map((height) => (
        <Box key={String(height)}>
          <Typography variant="h6">
            {height === false
              ? "Natural"
              : height === true
                ? "Equal within each row"
                : "Equal across all rows"}
          </Typography>
          <ResponsiveGrid minColumnWidth="18rem" equalHeight={height}>
            <Tiles />
          </ResponsiveGrid>
        </Box>
      ))}
    </Stack>
  ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    gap: { xs: 2, lg: 3 },
    gridTemplateColumns: { xs: "minmax(0, 1fr)", lg: "minmax(0, 2fr) minmax(0, 3fr)" },
    gridTemplateAreas: { xs: '"intro" "detail" "summary"', lg: '"intro detail" "summary detail"' },
    gridTemplateRows: { lg: "max-content max-content" },
    children: [
      <Surface key="intro" sx={{ gridArea: "intro" }}>
        Introduction
      </Surface>,
      <Surface key="detail" sx={{ gridArea: "detail" }}>
        {Array.from({ length: 10 }, (_, index) => (
          <Typography key={index}>Detail row {index + 1}</Typography>
        ))}
      </Surface>,
      <Surface key="summary" sx={{ gridArea: "summary" }}>
        Following summary
      </Surface>,
    ],
  },
}`,...g.parameters?.docs?.source}}}})))()}v();export{m as AutoFit,h as HeightModes,g as NamedAreas,_ as __namedExportsOrder,p as default};