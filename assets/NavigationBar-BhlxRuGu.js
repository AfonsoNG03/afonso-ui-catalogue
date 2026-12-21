import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-DtLoohsj.js";import{n as o,t as s}from"./ReferenceMarkdown-BeqZjc4h.js";var c;function l(){return(l=e((()=>{c=`# NavigationBar

Responsive destination bar with native links, bounded feedback and a keyboard/touch mobile overflow menu.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<NavigationBar
  label="Main"
  moreLabel="More"
  items={[{ id: "projects", label: "Projects", href: "/projects", mobile: true }]}
  activeId={active}
  onNavigate={navigate}
/>
\`\`\`

## Library parameters

| Parameter           | Type                               | Required | Default         | Behaviour                                                                                                                        |
| ------------------- | ---------------------------------- | -------- | --------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| \`label\`             | \`string\`                           | Yes      | —               | Localized accessible label identifying this field or operation.                                                                  |
| \`items\`             | \`readonly NavigationItem[]\`        | Yes      | Required        | Prepared NavigationItem[]; choose mobile destinations explicitly and provide real hrefs for native-link behavior.                |
| \`activeId\`          | \`string\`                           | Yes      | Required        | Current navigation item ID, supplied by the router adapter.                                                                      |
| \`onNavigate\`        | \`(id: string) => void\`             | Yes      | Required        | Receives an item ID for unmodified activation. Items with href retain native modified/middle-click behavior.                     |
| \`moreLabel\`         | \`string\`                           | Yes      | Required        | Localized accessible label for the mobile overflow menu trigger.                                                                 |
| \`moreIcon\`          | \`ReactNode\`                        | No       | Three-dot glyph | Optional decorative mobile-overflow icon.                                                                                        |
| \`desktopBreakpoint\` | \`Breakpoint \\| undefined\`          | No       | lg              | Host-theme breakpoint at which all destinations are shown in the desktop bar.                                                    |
| \`mobilePosition\`    | \`"fixed" \\| "static" \\| undefined\` | No       | fixed           | fixed uses bottom safe-area positioning; static lets the consumer own placement. Reserve main-content clearance for a fixed bar. |

## Inherited API

Compatible underlying MUI props, DOM attributes, refs where supplied by the base contract and theme-aware sx remain supported. Native primitives are also available from @afonsong03/ui/primitives. Structured item fields are documented in Guides/Data contracts.

## Usage and accessibility

- Labels, prepared values, icons and callbacks come from the consumer. Routing, authorization, formatting, requests, validation of persisted data and storage stay outside the library.
- Keep interactive secondary actions outside a primary clickable surface. Test long content, keyboard navigation, disabled/loading states and narrow screens in both themes.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/patterns-catalogue--navigation).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/NavigationBar`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};