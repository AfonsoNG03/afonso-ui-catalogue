import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-DtLoohsj.js";import{n as o,t as s}from"./ReferenceMarkdown-BeqZjc4h.js";var c;function l(){return(l=e((()=>{c=`# DisclosureDialog

Controlled button-triggered detail dialog with native focus return and normal dialog customization.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<DisclosureDialog
  open={open}
  onOpenChange={setOpen}
  triggerLabel="View details"
  title="Project details"
>
  <Details />
</DisclosureDialog>
\`\`\`

## Library parameters

| Parameter      | Type                                                      | Required | Default                 | Behaviour                                                                                                          |
| -------------- | --------------------------------------------------------- | -------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------ |
| \`title\`        | \`ReactNode\`                                               | Yes      | —                       | Visible localized title. For dialogs, use meaningful text so the generated heading supplies an accessible name.    |
| \`actions\`      | \`ReactNode\`                                               | No       | —                       | Optional dialog footer actions. Keep a clear primary action and a smaller cancel action.                           |
| \`closeLabel\`   | \`string \\| undefined\`                                     | No       | Localized close message | Accessible name for the optional close icon.                                                                       |
| \`open\`         | \`boolean\`                                                 | Yes      | Required                | Consumer-controlled overlay visibility.                                                                            |
| \`onOpenChange\` | \`(open: boolean) => void\`                                 | Yes      | Required                | Requests controlled overlay visibility. The consumer owns drafts and errors.                                       |
| \`triggerLabel\` | \`string\`                                                  | Yes      | Required                | Localized accessible name for the detail trigger.                                                                  |
| \`triggerProps\` | \`Omit<ButtonProps, "children" \\| "onClick"> \\| undefined\` | No       | —                       | MUI-compatible trigger styling, variant, size and optional icons. Click and content remain owned by the component. |

## Inherited API

Compatible underlying MUI props, DOM attributes, refs where supplied by the base contract and theme-aware sx remain supported. Native primitives are also available from @afonsong03/ui/primitives. Structured item fields are documented in Guides/Data contracts.

## Usage and accessibility

- Labels, prepared values, icons and callbacks come from the consumer. Routing, authorization, formatting, requests, validation of persisted data and storage stay outside the library.
- Keep interactive secondary actions outside a primary clickable surface. Test long content, keyboard navigation, disabled/loading states and narrow screens in both themes.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/patterns-catalogue--overlays).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/DisclosureDialog`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};