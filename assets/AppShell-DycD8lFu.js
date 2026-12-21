import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-DtLoohsj.js";import{n as o,t as s}from"./ReferenceMarkdown-BeqZjc4h.js";var c;function l(){return(l=e((()=>{c=`# AppShell

Semantic page shell with header, navigation, main/footer slots and optional skip link.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<AppShell
  header={<AppHeader brand="Workspace" />}
  navigation={<ProjectNavigation />}
  skipLinkLabel="Skip to content"
>
  <ProjectPage />
</AppShell>
\`\`\`

## Library parameters

| Parameter       | Type                    | Required | Default             | Behaviour                                                                       |
| --------------- | ----------------------- | -------- | ------------------- | ------------------------------------------------------------------------------- |
| \`header\`        | \`ReactNode\`             | No       | —                   | Application header slot; authentication and action state remain consumer-owned. |
| \`navigation\`    | \`ReactNode\`             | No       | —                   | Navigation or document-index slot; routes/hrefs are supplied by the consumer.   |
| \`footer\`        | \`ReactNode\`             | No       | —                   | Optional bottom slot, aligned after the content without another nested surface. |
| \`skipLinkLabel\` | \`string \\| undefined\`   | No       | —                   | Optional localized skip-to-main link, visible on keyboard focus.                |
| \`mainId\`        | \`string \\| undefined\`   | No       | Generated stable ID | Main-content target for the optional skip link.                                 |
| \`mainProps\`     | \`BoxProps \\| undefined\` | No       | —                   | Semantic main-content Box props/sx; root ID stays aligned with the skip link.   |

## Inherited API

Compatible underlying MUI props, DOM attributes, refs where supplied by the base contract and theme-aware sx remain supported. Native primitives are also available from @afonsong03/ui/primitives. Structured item fields are documented in Guides/Data contracts.

## Usage and accessibility

- Labels, prepared values, icons and callbacks come from the consumer. Routing, authorization, formatting, requests, validation of persisted data and storage stay outside the library.
- Keep interactive secondary actions outside a primary clickable surface. Test long content, keyboard navigation, disabled/loading states and narrow screens in both themes.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/patterns-catalogue--navigation).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/AppShell`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};