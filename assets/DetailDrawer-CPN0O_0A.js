import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-DtLoohsj.js";import{n as o,t as s}from"./ReferenceMarkdown-BeqZjc4h.js";var c;function l(){return(l=e((()=>{c=`# DetailDrawer

Controlled responsive detail surface, right/left/bottom placement and semantic modal content.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<DetailDrawer
  open={selected !== undefined}
  title="Record details"
  onRequestClose={close}
  actions={<Button>Edit</Button>}
>
  <Details />
</DetailDrawer>
\`\`\`

## Library parameters

| Parameter        | Type                                                         | Required | Default                 | Behaviour                                                                                                       |
| ---------------- | ------------------------------------------------------------ | -------- | ----------------------- | --------------------------------------------------------------------------------------------------------------- |
| \`title\`          | \`ReactNode\`                                                  | Yes      | —                       | Visible localized title. For dialogs, use meaningful text so the generated heading supplies an accessible name. |
| \`onRequestClose\` | \`() => void\`                                                 | Yes      | —                       | Optional unified close request. Adds a close icon; handles Escape/backdrop only when onClose is not supplied.   |
| \`closeLabel\`     | \`string \\| undefined\`                                        | No       | Localized close message | Accessible name for the optional close icon.                                                                    |
| \`actions\`        | \`ReactNode\`                                                  | No       | —                       | Optional dialog footer actions. Keep a clear primary action and a smaller cancel action.                        |
| \`placement\`      | \`"bottom" \\| "left" \\| "right" \\| "responsive" \\| undefined\` | No       | top                     | Preferred tooltip side; automatically flips and avoids viewport overflow.                                       |
| \`width\`          | \`string \\| number \\| undefined\`                              | No       | 440                     | Side-drawer width in CSS pixels or a CSS length, constrained to the viewport. Bottom placement uses full width. |

## Inherited API

Compatible underlying MUI props, DOM attributes, refs where supplied by the base contract and theme-aware sx remain supported. Native primitives are also available from @afonsong03/ui/primitives. Structured item fields are documented in Guides/Data contracts.

## Usage and accessibility

- Labels, prepared values, icons and callbacks come from the consumer. Routing, authorization, formatting, requests, validation of persisted data and storage stay outside the library.
- Keep interactive secondary actions outside a primary clickable surface. Test long content, keyboard navigation, disabled/loading states and narrow screens in both themes.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/patterns-catalogue--overlays).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/DetailDrawer`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};