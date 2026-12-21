import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-DtLoohsj.js";import{n as o,t as s}from"./ReferenceMarkdown-BeqZjc4h.js";var c;function l(){return(l=e((()=>{c=`# SelectField

Labelled controlled single-select with adjacent essential helper/error content.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<SelectField
  label="Team"
  value={team}
  options={teams}
  onValueChange={setTeam}
  errorText={teamError}
/>
\`\`\`

## Library parameters

| Parameter       | Type                                                                                                                | Required | Default  | Behaviour                                                                                                                        |
| --------------- | ------------------------------------------------------------------------------------------------------------------- | -------- | -------- | -------------------------------------------------------------------------------------------------------------------------------- |
| \`label\`         | \`string\`                                                                                                            | Yes      | —        | Localized accessible label identifying this field or operation.                                                                  |
| \`value\`         | \`string\`                                                                                                            | Yes      | Required | Controlled string option ID or empty string.                                                                                     |
| \`options\`       | \`readonly SelectOption[]\`                                                                                           | Yes      | Required | Readonly options with stable value, localized label and optional disabled state. See the structured data contracts.              |
| \`onValueChange\` | \`(value: string) => void\`                                                                                           | Yes      | Required | Receives the selected option ID without persistence or numeric coercion.                                                         |
| \`helperText\`    | \`ReactNode\`                                                                                                         | No       | —        | Essential local help shown when there is no internal or external date error.                                                     |
| \`errorText\`     | \`string \\| undefined\`                                                                                               | No       | —        | Consumer-owned validation or domain error; takes precedence over the built-in message and makes the value invalid.               |
| \`emptyOption\`   | \`string \\| undefined\`                                                                                               | No       | —        | Optional empty-value label for a controlled single-select. Empty string remains a real editing value.                            |
| \`selectProps\`   | \`Omit<SelectProps<string>, "children" \\| "label" \\| "onChange" \\| "value" \\| "labelId" \\| "multiple"> \\| undefined\` | No       | —        | MUI Select presentation/rendering props. Value, selection mode, options and change handlers remain controlled by this component. |

## Inherited API

Compatible underlying MUI props, DOM attributes, refs where supplied by the base contract and theme-aware sx remain supported. Native primitives are also available from @afonsong03/ui/primitives. Structured item fields are documented in Guides/Data contracts.

## Usage and accessibility

- Labels, prepared values, icons and callbacks come from the consumer. Routing, authorization, formatting, requests, validation of persisted data and storage stay outside the library.
- Keep interactive secondary actions outside a primary clickable surface. Test long content, keyboard navigation, disabled/loading states and narrow screens in both themes.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/patterns-catalogue--forms).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/SelectField`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};