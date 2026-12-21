import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-DtLoohsj.js";import{n as o,t as s}from"./ReferenceMarkdown-BeqZjc4h.js";var c;function l(){return(l=e((()=>{c=`# OptionPair

Two controlled selections with duplicate-aware swapping; no month/product assumptions.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<OptionPair
  labels={["Baseline", "Compare"]}
  values={pair}
  options={periods}
  onValueChange={setPair}
  swapLabel="Swap"
/>
\`\`\`

## Library parameters

| Parameter       | Type                                 | Required | Default  | Behaviour                                                                                                           |
| --------------- | ------------------------------------ | -------- | -------- | ------------------------------------------------------------------------------------------------------------------- |
| \`labels\`        | \`readonly [string, string]\`          | Yes      | Required | Two localized visible labels in stable left-to-right order.                                                         |
| \`values\`        | \`readonly [string, string]\`          | Yes      | Required | Two controlled option IDs; these are not assumed to be months, categories or any product model.                     |
| \`options\`       | \`readonly SelectOption[]\`            | Yes      | Required | Readonly options with stable value, localized label and optional disabled state. See the structured data contracts. |
| \`onValueChange\` | \`(values: [string, string]) => void\` | Yes      | —        | Receives the next raw string. Update the controlled value; saving and persistence belong to the consumer.           |
| \`allowSame\`     | \`boolean \\| undefined\`               | No       | false    | Allow the same option on both sides. Otherwise selecting the opposite value swaps the pair.                         |
| \`disabled\`      | \`boolean \\| undefined\`               | No       | false    | Prevent activation/editing while unavailable. Consumers still own validation and authorization.                     |
| \`swapLabel\`     | \`string \\| undefined\`                | No       | —        | Optional localized swap-button label. Omit to hide that action.                                                     |

## Inherited API

Compatible underlying MUI props, DOM attributes, refs where supplied by the base contract and theme-aware sx remain supported. Native primitives are also available from @afonsong03/ui/primitives. Structured item fields are documented in Guides/Data contracts.

## Usage and accessibility

- Labels, prepared values, icons and callbacks come from the consumer. Routing, authorization, formatting, requests, validation of persisted data and storage stay outside the library.
- Keep interactive secondary actions outside a primary clickable surface. Test long content, keyboard navigation, disabled/loading states and narrow screens in both themes.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/patterns-catalogue--forms).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/OptionPair`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};