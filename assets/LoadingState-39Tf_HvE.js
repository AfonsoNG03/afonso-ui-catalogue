import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-DyWvC8l_.js";import{n as o,t as s}from"./ReferenceMarkdown-COOhTrxW.js";var c;function l(){return(l=e((()=>{c=`# LoadingState

A progress indicator and localized status, distinct from an empty collection.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<LoadingState label="Loading projects" compact />
\`\`\`

## Library parameters

| Parameter | Type                   | Required | Default                   | Behaviour                                                                          |
| --------- | ---------------------- | -------- | ------------------------- | ---------------------------------------------------------------------------------- |
| \`label\`   | \`string \\| undefined\`  | No       | Localized loading message | Optional localized status text; default comes from UIProvider messages.            |
| \`compact\` | \`boolean \\| undefined\` | No       | false                     | Use a smaller illustration, spacing or progress indicator for an embedded context. |

## Usage and accessibility

- The component supplies role=status and a polite live region. Avoid duplicate announcements from a surrounding live region.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/feedback-states--loading).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/LoadingState`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};