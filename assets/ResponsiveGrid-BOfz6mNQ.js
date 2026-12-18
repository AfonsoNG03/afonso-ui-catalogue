import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-Cr9rwvx4.js";import{n as o,t as s}from"./ReferenceMarkdown-DTJQiZAR.js";var c;function l(){return(l=e((()=>{c=`# ResponsiveGrid

Auto-fitting responsive columns, with optional equal row heights.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<ResponsiveGrid minColumnWidth="18rem" equalHeight>
  <Surface>First</Surface>
  <Surface>Second</Surface>
</ResponsiveGrid>
\`\`\`

## Library parameters

| Parameter        | Type                   | Required | Default | Behaviour                                                                                       |
| ---------------- | ---------------------- | -------- | ------- | ----------------------------------------------------------------------------------------------- |
| \`minColumnWidth\` | \`string \\| undefined\`  | No       | 20rem   | Preferred minimum column width. Columns wrap automatically and remain within narrow containers. |
| \`equalHeight\`    | \`boolean \\| undefined\` | No       | false   | Stretch siblings to the same grid-row height; leave false for natural-height content.           |

## Inherited API

Other MUI Box props are forwarded: https://mui.com/material-ui/api/box/ . The default column gap uses the shared card spacing token.

## Usage and accessibility

- Test long translated content at narrow widths. equalHeight applies within a row, not a fixed height for the entire page.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/foundations-themes--two-brands).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/ResponsiveGrid`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};