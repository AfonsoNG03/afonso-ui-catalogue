import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-Cdv1d6-3.js";import{n as o,t as s}from"./ReferenceMarkdown-CnDFGZti.js";var c;function l(){return(l=e((()=>{c=`# TextField

MUI TextField with a persistent empty placeholder and the shared field theme.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<TextField
  label="Project name"
  placeholder="My next project"
  value={name}
  onChange={(event) => setName(event.target.value)}
/>
\`\`\`

## Library parameters

This export adds no library-specific parameters. It preserves the underlying MUI API.

## Frequently used inherited parameters

| Parameter          | Type                       | Default | Behaviour                                                                       |
| ------------------ | -------------------------- | ------- | ------------------------------------------------------------------------------- |
| \`label\`            | ReactNode                  | —       | Visible accessible field label; keep it visible while editing.                  |
| \`placeholder\`      | string                     | —       | Example shown whenever the field is empty, including without focus.             |
| \`disabled\`         | boolean                    | false   | Prevent editing; do not use this to hide a validation failure.                  |
| \`fullWidth\`        | boolean                    | false   | Fill the available parent width.                                                |
| \`size\`             | 'small' or 'medium'        | medium  | Field density; theme overrides can change the default.                          |
| \`helperText\`       | ReactNode                  | —       | Essential instructions or local error context, not passive explanatory banners. |
| \`slotProps\`        | MUI slot props             | —       | Customize MUI slots while retaining input semantics and error associations.     |
| \`sx\`               | SxProps                    | —       | Local theme-aware escape hatch; use theme tokens for repeated changes.          |
| \`value / onChange\` | MUI controlled input props | —       | Consumer-owned editing state.                                                   |
| \`error\`            | boolean                    | false   | Marks a local field error; pair it with useful helperText.                      |
| \`required\`         | boolean                    | false   | Visible and native required semantics.                                          |

## Inherited API

Full MUI TextField API: https://mui.com/material-ui/api/text-field/ . Standard, filled and outlined variants and their slot contracts remain supported.

## Usage and accessibility

- Always supply an accessible visible label. Place field errors next to the field.
- Use NumericField, MoneyField or IntegerField for numeric policies instead of silently coercing text.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/forms-fields--validation).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/TextField`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};