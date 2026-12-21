import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-DtLoohsj.js";import{n as o,t as s}from"./ReferenceMarkdown-BeqZjc4h.js";var c;function l(){return(l=e((()=>{c=`# RecordRow

Compact list row with title, metadata, leading/value/action/detail slots and safe optional primary activation.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<RecordRow
  title="Design review"
  metadata="Team A"
  value="12 tasks"
  action={{ label: "Open review", onActivate: open }}
  actions={<Button>Edit</Button>}
/>
\`\`\`

## Library parameters

| Parameter  | Type                        | Required | Default | Behaviour                                                                                                                      |
| ---------- | --------------------------- | -------- | ------- | ------------------------------------------------------------------------------------------------------------------------------ |
| \`title\`    | \`ReactNode\`                 | Yes      | —       | Visible localized title. For dialogs, use meaningful text so the generated heading supplies an accessible name.                |
| \`metadata\` | \`ReactNode\`                 | No       | —       | Compact prepared supporting content, without domain formatting assumptions.                                                    |
| \`value\`    | \`ReactNode\`                 | No       | —       | Prepared display/value slot, including a real zero or a separate interactive ValueBreakdown. It is outside the primary action. |
| \`leading\`  | \`ReactNode\`                 | No       | —       | Optional leading decorative icon/avatar slot.                                                                                  |
| \`actions\`  | \`ReactNode\`                 | No       | —       | Optional dialog footer actions. Keep a clear primary action and a smaller cancel action.                                       |
| \`detail\`   | \`ReactNode\`                 | No       | —       | Optional prepared supporting content; do not hide essential errors in collapsed details.                                       |
| \`action\`   | \`RecordAction \\| undefined\` | No       | —       | Optional recovery action node. The consumer owns retry safety and idempotency.                                                 |

## Inherited API

Compatible underlying MUI props, DOM attributes, refs where supplied by the base contract and theme-aware sx remain supported. Native primitives are also available from @afonsong03/ui/primitives. Structured item fields are documented in Guides/Data contracts.

## Usage and accessibility

- Labels, prepared values, icons and callbacks come from the consumer. Routing, authorization, formatting, requests, validation of persisted data and storage stay outside the library.
- Keep interactive secondary actions outside a primary clickable surface. Test long content, keyboard navigation, disabled/loading states and narrow screens in both themes.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/patterns-catalogue--collections).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/RecordRow`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};