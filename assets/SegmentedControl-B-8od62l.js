import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-DtLoohsj.js";import{n as o,t as s}from"./ReferenceMarkdown-BeqZjc4h.js";var c;function l(){return(l=e((()=>{c=`# SegmentedControl

Theme-consistent exclusive options with a stable selected value.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<SegmentedControl label="View" value={view} options={views} onValueChange={setView} />
\`\`\`

## Library parameters

| Parameter       | Type                                          | Required | Default  | Behaviour                                                                                                           |
| --------------- | --------------------------------------------- | -------- | -------- | ------------------------------------------------------------------------------------------------------------------- |
| \`label\`         | \`string\`                                      | Yes      | —        | Localized accessible label identifying this field or operation.                                                     |
| \`value\`         | \`string\`                                      | Yes      | Required | Controlled selected option ID; reactivating it does not clear the selection.                                        |
| \`options\`       | \`readonly SelectOption[]\`                     | Yes      | Required | Readonly options with stable value, localized label and optional disabled state. See the structured data contracts. |
| \`onValueChange\` | \`(value: string) => void\`                     | Yes      | Required | Receives a non-null selected ID.                                                                                    |
| \`disabled\`      | \`boolean \\| undefined\`                        | No       | false    | Prevent activation/editing while unavailable. Consumers still own validation and authorization.                     |
| \`size\`          | \`"small" \\| "medium" \\| "large" \\| undefined\` | No       | medium   | small or medium field density.                                                                                      |

## Inherited API

Compatible underlying MUI props, DOM attributes, refs where supplied by the base contract and theme-aware sx remain supported. Native primitives are also available from @afonsong03/ui/primitives. Structured item fields are documented in Guides/Data contracts.

## Usage and accessibility

- Labels, prepared values, icons and callbacks come from the consumer. Routing, authorization, formatting, requests, validation of persisted data and storage stay outside the library.
- Keep interactive secondary actions outside a primary clickable surface. Test long content, keyboard navigation, disabled/loading states and narrow screens in both themes.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/patterns-catalogue--forms).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/SegmentedControl`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};