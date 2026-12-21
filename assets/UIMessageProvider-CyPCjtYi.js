import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-Cdv1d6-3.js";import{n as o,t as s}from"./ReferenceMarkdown-CnDFGZti.js";var c;function l(){return(l=e((()=>{c=`# UIMessageProvider

UI locale and message overrides for an existing application's theme, without another ThemeProvider, CSS reset or storage.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<UIMessageProvider locale="pt-PT" messages={{ close: "Fechar" }}>
  {children}
</UIMessageProvider>
\`\`\`

## Library parameters

| Parameter  | Type                               | Required | Default                           | Behaviour                                                                                                                   |
| ---------- | ---------------------------------- | -------- | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| \`children\` | \`ReactNode\`                        | Yes      | —                                 | Content rendered inside the component. Supply accessible, localized product content.                                        |
| \`locale\`   | \`string \\| undefined\`              | No       | Inherited locale                  | Omit to inherit the parent locale/messages. An explicit locale selects the corresponding library defaults before overrides. |
| \`messages\` | \`Partial<UIMessages> \\| undefined\` | No       | English or Portuguese UI messages | Partial typed UIMessages overrides, merged with the locale's defaults. Product labels are passed directly to components.    |

## Usage and accessibility

- Use inside the existing application theme when adopting components incrementally. This provider never creates a MUI theme.
- Keep message callbacks and object identity stable where possible. Locale changes preserve child editing state.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/foundations-themes--messages-without-theme).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/UIMessageProvider`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};