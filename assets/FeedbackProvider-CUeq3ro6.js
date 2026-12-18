import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-DyWvC8l_.js";import{n as o,t as s}from"./ReferenceMarkdown-COOhTrxW.js";var c;function l(){return(l=e((()=>{c=`# FeedbackProvider

Coordinates visible local feedback, dismissed issues and issue review within a task boundary.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<UIProvider>
  <FeedbackProvider>
    <ProjectWorkspace />
  </FeedbackProvider>
</UIProvider>
\`\`\`

## Library parameters

| Parameter  | Type        | Required | Default | Behaviour                                                                            |
| ---------- | ----------- | -------- | ------- | ------------------------------------------------------------------------------------ |
| \`children\` | \`ReactNode\` | Yes      | —       | Content rendered inside the component. Supply accessible, localized product content. |

## Usage and accessibility

- Place inside UIProvider; UIProvider does not add it automatically.
- Choose the intended task boundary. Do not mount a provider per error just to bypass the one-banner rule.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/feedback-states--local-errors).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/FeedbackProvider`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};