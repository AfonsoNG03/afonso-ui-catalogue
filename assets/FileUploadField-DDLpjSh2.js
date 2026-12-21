import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-DtLoohsj.js";import{n as o,t as s}from"./ReferenceMarkdown-BeqZjc4h.js";var c;function l(){return(l=e((()=>{c=`# FileUploadField

Native keyboard file selection with controlled summary and local error; no parsing or uploads.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<FileUploadField
  label="Select file"
  accept=".csv,.txt"
  selection={filename}
  onFilesChange={selectFiles}
  errorText={fileError}
/>
\`\`\`

## Library parameters

| Parameter       | Type                               | Required | Default           | Behaviour                                                                                                             |
| --------------- | ---------------------------------- | -------- | ----------------- | --------------------------------------------------------------------------------------------------------------------- |
| \`label\`         | \`string\`                           | Yes      | —                 | Localized accessible label identifying this field or operation.                                                       |
| \`onFilesChange\` | \`(files: readonly File[]) => void\` | Yes      | Required          | Receives selected File objects without parsing/network access. Input is reset so the same file can be selected again. |
| \`accept\`        | \`string \\| undefined\`              | No       | —                 | Native file-input accepted extensions/MIME hint. Consumer still validates file content and size before processing.    |
| \`multiple\`      | \`boolean \\| undefined\`             | No       | false             | Whether native selection allows multiple files.                                                                       |
| \`disabled\`      | \`boolean \\| undefined\`             | No       | false             | Prevent activation/editing while unavailable. Consumers still own validation and authorization.                       |
| \`selection\`     | \`ReactNode\`                        | No       | —                 | Prepared selected-file label/summary; the library does not read, upload or store file contents.                       |
| \`errorText\`     | \`string \\| undefined\`              | No       | —                 | Consumer-owned validation or domain error; takes precedence over the built-in message and makes the value invalid.    |
| \`icon\`          | \`ReactNode\`                        | No       | Component default | Optional icon node. Preserve the control's accessible name and avoid decorative announcements.                        |

## Inherited API

Compatible underlying MUI props, DOM attributes, refs where supplied by the base contract and theme-aware sx remain supported. Native primitives are also available from @afonsong03/ui/primitives. Structured item fields are documented in Guides/Data contracts.

## Usage and accessibility

- Labels, prepared values, icons and callbacks come from the consumer. Routing, authorization, formatting, requests, validation of persisted data and storage stay outside the library.
- Keep interactive secondary actions outside a primary clickable surface. Test long content, keyboard navigation, disabled/loading states and narrow screens in both themes.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/patterns-catalogue--forms).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/FileUploadField`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};