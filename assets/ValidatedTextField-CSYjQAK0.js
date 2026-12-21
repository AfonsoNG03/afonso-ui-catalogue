import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-DtLoohsj.js";import{n as o,t as s}from"./ReferenceMarkdown-BeqZjc4h.js";var c;function l(){return(l=e((()=>{c=`# ValidatedTextField

Controlled raw-text field with consumer-owned domain validation, native form validity and persistent empty placeholders.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<ValidatedTextField
  label="Reference"
  value={reference}
  onValueChange={setReference}
  errorText={referenceError}
  required
  placeholder="REF-001"
/>
\`\`\`

## Library parameters

| Parameter         | Type                                                                                                                                                                                                | Required | Default                    | Behaviour                                                                                                          |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| \`prefix\`          | \`string \\| (string & ReactElement<unknown, string \\| JSXElementConstructor<any>>) \\| (string & Iterable<ReactNode>) \\| (string & ReactPortal) \\| (string & Promise<AwaitedReactNode>) \\| undefined\` | No       | —                          | Optional decorative leading adornment. Keep the actual editable value free of that prefix.                         |
| \`inputMode\`       | \`"text" \\| "numeric" \\| "decimal" \\| undefined\`                                                                                                                                                     | No       | text                       | Native keyboard hint: text, numeric or decimal. It does not coerce the editing string.                             |
| \`value\`           | \`string\`                                                                                                                                                                                            | Yes      | —                          | Controlled editing text; use an empty string for a new empty draft.                                                |
| \`onValueChange\`   | \`(value: string) => void\`                                                                                                                                                                           | Yes      | —                          | Receives the next raw string. Update the controlled value; saving and persistence belong to the consumer.          |
| \`errorText\`       | \`string \\| undefined\`                                                                                                                                                                               | No       | —                          | Consumer-owned validation or domain error; takes precedence over the built-in message and makes the value invalid. |
| \`requiredMessage\` | \`string \\| undefined\`                                                                                                                                                                               | No       | Localized required message | Local required-field feedback shown after blur or clearing. External errorText takes precedence.                   |

## Frequently used inherited parameters

| Parameter     | Type                | Default | Behaviour                                                                       |
| ------------- | ------------------- | ------- | ------------------------------------------------------------------------------- |
| \`label\`       | ReactNode           | —       | Visible accessible field label; keep it visible while editing.                  |
| \`placeholder\` | string              | —       | Example shown whenever the field is empty, including without focus.             |
| \`disabled\`    | boolean             | false   | Prevent editing; do not use this to hide a validation failure.                  |
| \`fullWidth\`   | boolean             | false   | Fill the available parent width.                                                |
| \`size\`        | 'small' or 'medium' | medium  | Field density; theme overrides can change the default.                          |
| \`helperText\`  | ReactNode           | —       | Essential instructions or local error context, not passive explanatory banners. |
| \`slotProps\`   | MUI slot props      | —       | Customize MUI slots while retaining input semantics and error associations.     |
| \`sx\`          | SxProps             | —       | Local theme-aware escape hatch; use theme tokens for repeated changes.          |

## Inherited API

MUI TextField props and refs remain available except value, onChange, error and type. NumericField composes this primitive for numeric policies.

## Usage and accessibility

- Supply errorText from a domain validator and repeat validation in the submit handler and server. Native validity blocks interactive invalid submission, including Enter; it is not authorization.
- Do not silently remove invalid characters. Disabled fields suppress errors and clear stale custom validity. Required feedback appears after editing or blur.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/forms-fields--domain-validation).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/ValidatedTextField`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};