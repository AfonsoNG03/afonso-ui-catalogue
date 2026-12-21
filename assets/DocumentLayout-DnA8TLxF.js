import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-DtLoohsj.js";import{n as o,t as s}from"./ReferenceMarkdown-BeqZjc4h.js";var c;function l(){return(l=e((()=>{c=`# DocumentLayout

Readable semantic document shell with metadata, navigation/actions and footer slots.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<DocumentLayout title="Guide" metadata="Updated today" navigation={<Link href="/">Back</Link>}>
  <h2>Getting started</h2>
  <p>Consumer-owned content.</p>
</DocumentLayout>
\`\`\`

## Library parameters

| Parameter      | Type                            | Required | Default | Behaviour                                                                                                       |
| -------------- | ------------------------------- | -------- | ------- | --------------------------------------------------------------------------------------------------------------- |
| \`title\`        | \`ReactNode\`                     | Yes      | —       | Visible localized title. For dialogs, use meaningful text so the generated heading supplies an accessible name. |
| \`metadata\`     | \`ReactNode\`                     | No       | —       | Compact prepared supporting content, without domain formatting assumptions.                                     |
| \`navigation\`   | \`ReactNode\`                     | No       | —       | Navigation or document-index slot; routes/hrefs are supplied by the consumer.                                   |
| \`actions\`      | \`ReactNode\`                     | No       | —       | Optional dialog footer actions. Keep a clear primary action and a smaller cancel action.                        |
| \`footer\`       | \`ReactNode\`                     | No       | —       | Optional bottom slot, aligned after the content without another nested surface.                                 |
| \`headingLevel\` | \`2 \\| 3 \\| 4 \\| 1 \\| undefined\` | No       | 1       | Semantic document-heading level: 1, 2, 3 or 4, so embedded guides can fit the host hierarchy.                   |

## Inherited API

Compatible underlying MUI props, DOM attributes, refs where supplied by the base contract and theme-aware sx remain supported. Native primitives are also available from @afonsong03/ui/primitives. Structured item fields are documented in Guides/Data contracts.

## Usage and accessibility

- Labels, prepared values, icons and callbacks come from the consumer. Routing, authorization, formatting, requests, validation of persisted data and storage stay outside the library.
- Keep interactive secondary actions outside a primary clickable surface. Test long content, keyboard navigation, disabled/loading states and narrow screens in both themes.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/patterns-catalogue--content).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/DocumentLayout`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};