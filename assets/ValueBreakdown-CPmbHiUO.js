import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-DtLoohsj.js";import{n as o,t as s}from"./ReferenceMarkdown-BeqZjc4h.js";var c;function l(){return(l=e((()=>{c=`# ValueBreakdown

Compact value with an accessible pointer/keyboard details popover, or an inline definition list.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<ValueBreakdown
  value="128 units"
  title="Details"
  triggerLabel="Show value details"
  items={breakdown}
/>
\`\`\`

## Library parameters

| Parameter      | Type                                 | Required | Default           | Behaviour                                                                                                                  |
| -------------- | ------------------------------------ | -------- | ----------------- | -------------------------------------------------------------------------------------------------------------------------- |
| \`value\`        | \`ReactNode\`                          | Yes      | Required          | Prepared displayed value; zero is retained. The item list controls the breakdown content.                                  |
| \`title\`        | \`string\`                             | Yes      | —                 | Visible localized title. For dialogs, use meaningful text so the generated heading supplies an accessible name.            |
| \`triggerLabel\` | \`string\`                             | Yes      | Required          | Localized accessible name for the detail trigger.                                                                          |
| \`description\`  | \`ReactNode\`                          | No       | —                 | Optional concise localized explanation; not a replacement for the title.                                                   |
| \`items\`        | \`readonly DefinitionItem[]\`          | Yes      | Required          | Prepared readonly item array; stable keys, localized labels and display values are documented in the structured contracts. |
| \`icon\`         | \`ReactNode\`                          | No       | Component default | Optional icon node. Preserve the control's accessible name and avoid decorative announcements.                             |
| \`variant\`      | \`"popover" \\| "inline" \\| undefined\` | No       | popover           | popover displays a compact trigger; inline displays only the semantic item list.                                           |
| \`align\`        | \`"left" \\| "right" \\| undefined\`     | No       | right             | left or right inline/value-popover alignment.                                                                              |

## Inherited API

Compatible underlying MUI props, DOM attributes, refs where supplied by the base contract and theme-aware sx remain supported. Native primitives are also available from @afonsong03/ui/primitives. Structured item fields are documented in Guides/Data contracts.

## Usage and accessibility

- Labels, prepared values, icons and callbacks come from the consumer. Routing, authorization, formatting, requests, validation of persisted data and storage stay outside the library.
- Keep interactive secondary actions outside a primary clickable surface. Test long content, keyboard navigation, disabled/loading states and narrow screens in both themes.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/patterns-catalogue--values).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/ValueBreakdown`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};