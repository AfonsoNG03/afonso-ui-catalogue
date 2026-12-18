import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-DQk7YsJR.js";import{n as o,t as s}from"./ReferenceMarkdown-Bkyy-0u4.js";var c;function l(){return(l=e((()=>{c=`# createUITheme

Create a compatible MUI theme from shared design tokens and consumer overrides.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
const theme = createUITheme({
  brand: "ocean",
  mode: "light",
  density: "compact",
  overrides: { palette: { primary: { main: "#155e75" } } },
});
\`\`\`

## Library parameters

| Parameter   | Type                                      | Required | Default     | Behaviour                                                                                      |
| ----------- | ----------------------------------------- | -------- | ----------- | ---------------------------------------------------------------------------------------------- |
| \`mode\`      | \`ColorMode \\| undefined\`                  | No       | light       | light or dark theme palette.                                                                   |
| \`brand\`     | \`Brand \\| undefined\`                      | No       | violet      | violet or ocean semantic palette. Custom branding can use theme overrides or a complete theme. |
| \`density\`   | \`"compact" \\| "comfortable" \\| undefined\` | No       | comfortable | comfortable or compact spacing/density defaults.                                               |
| \`overrides\` | \`ThemeOptions \\| undefined\`               | No       | {}          | MUI ThemeOptions overrides. Preserve accessible contrast, focus and state semantics.           |

## Usage and accessibility

- Returns a MUI Theme. Supported options are shown below; no product state or global locale is accessed.
- After changing palette, test contrast in every supported mode and interactive state. Use tokens for repeated styling decisions.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/foundations-themes--two-brands).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/createUITheme`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};