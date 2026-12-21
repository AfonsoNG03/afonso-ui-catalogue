import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-DtLoohsj.js";import{n as o,t as s}from"./ReferenceMarkdown-BeqZjc4h.js";var c;function l(){return(l=e((()=>{c=`# AppHeader

Generic branding, identity and action toolbar.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<AppHeader brand="Workspace" identity="Alex" actions={<Button>Account</Button>} />
\`\`\`

## Library parameters

| Parameter      | Type                        | Required | Default | Behaviour                                                                                       |
| -------------- | --------------------------- | -------- | ------- | ----------------------------------------------------------------------------------------------- |
| \`brand\`        | \`ReactNode\`                 | Yes      | violet  | violet or ocean semantic palette. Custom branding can use theme overrides or a complete theme.  |
| \`identity\`     | \`ReactNode\`                 | No       | —       | Optional identity slot, hidden on the narrowest screens; no authentication lookup is performed. |
| \`actions\`      | \`ReactNode\`                 | No       | —       | Optional dialog footer actions. Keep a clear primary action and a smaller cancel action.        |
| \`toolbarProps\` | \`ToolbarProps \\| undefined\` | No       | —       | Compatible MUI Toolbar props and sx, including responsive spacing/alignment.                    |

## Inherited API

Compatible underlying MUI props, DOM attributes, refs where supplied by the base contract and theme-aware sx remain supported. Native primitives are also available from @afonsong03/ui/primitives. Structured item fields are documented in Guides/Data contracts.

## Usage and accessibility

- Labels, prepared values, icons and callbacks come from the consumer. Routing, authorization, formatting, requests, validation of persisted data and storage stay outside the library.
- Keep interactive secondary actions outside a primary clickable surface. Test long content, keyboard navigation, disabled/loading states and narrow screens in both themes.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/patterns-catalogue--navigation).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/AppHeader`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};