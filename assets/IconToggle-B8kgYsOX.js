import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-DtLoohsj.js";import{n as o,t as s}from"./ReferenceMarkdown-BeqZjc4h.js";var c;function l(){return(l=e((()=>{c=`# IconToggle

Accessible controlled icon action with tooltip and native button semantics.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<IconToggle
  active={active}
  label="Change appearance"
  activeIcon={<MoonIcon />}
  inactiveIcon={<SunIcon />}
  onToggle={toggle}
/>
\`\`\`

## Library parameters

| Parameter      | Type                                                   | Required | Default  | Behaviour                                                                                                      |
| -------------- | ------------------------------------------------------ | -------- | -------- | -------------------------------------------------------------------------------------------------------------- |
| \`onToggle\`     | \`ToggleEventHandler<HTMLButtonElement> & (() => void)\` | Yes      | Required | Requests a state change; consumer controls the state and persistence.                                          |
| \`active\`       | \`boolean\`                                              | Yes      | Required | Consumer-controlled active state; the component does not read theme, router or application storage implicitly. |
| \`label\`        | \`string\`                                               | Yes      | —        | Localized accessible label identifying this field or operation.                                                |
| \`activeIcon\`   | \`ReactNode\`                                            | Yes      | Required | Decorative node shown in the active state. The separate label names the next action.                           |
| \`inactiveIcon\` | \`ReactNode\`                                            | Yes      | Required | Decorative node shown in the inactive state. Accepts any compatible icon, not a fixed vendor glyph.            |

## Inherited API

Compatible underlying MUI props, DOM attributes, refs where supplied by the base contract and theme-aware sx remain supported. Native primitives are also available from @afonsong03/ui/primitives. Structured item fields are documented in Guides/Data contracts.

## Usage and accessibility

- Labels, prepared values, icons and callbacks come from the consumer. Routing, authorization, formatting, requests, validation of persisted data and storage stay outside the library.
- Keep interactive secondary actions outside a primary clickable surface. Test long content, keyboard navigation, disabled/loading states and narrow screens in both themes.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/patterns-catalogue--forms).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/IconToggle`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};