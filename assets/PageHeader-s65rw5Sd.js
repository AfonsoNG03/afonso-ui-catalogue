import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-DtLoohsj.js";import{n as o,t as s}from"./ReferenceMarkdown-BeqZjc4h.js";var c;function l(){return(l=e((()=>{c=`# PageHeader

Responsive heading, optional decorative icon, description and action slots.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<PageHeader
  title="Projects"
  description="Manage your work."
  icon={<ProjectIcon />}
  actions={<Button>Create</Button>}
/>
\`\`\`

## Library parameters

| Parameter      | Type                                                                                                                                                                  | Required | Default             | Behaviour                                                                                                                       |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| \`title\`        | \`ReactNode\`                                                                                                                                                           | Yes      | —                   | Visible localized title. For dialogs, use meaningful text so the generated heading supplies an accessible name.                 |
| \`titleId\`      | \`string \\| undefined\`                                                                                                                                                 | No       | Generated stable ID | ID applied to the heading, useful for an enclosing region's aria-labelledby.                                                    |
| \`description\`  | \`ReactNode\`                                                                                                                                                           | No       | —                   | Optional concise localized explanation; not a replacement for the title.                                                        |
| \`icon\`         | \`ReactNode\`                                                                                                                                                           | No       | Component default   | Optional icon node. Preserve the control's accessible name and avoid decorative announcements.                                  |
| \`actions\`      | \`ReactNode\`                                                                                                                                                           | No       | —                   | Optional dialog footer actions. Keep a clear primary action and a smaller cancel action.                                        |
| \`headingLevel\` | \`2 \\| 3 \\| 4 \\| 1 \\| 5 \\| 6 \\| undefined\`                                                                                                                             | No       | 2                   | Semantic heading level: 2, 3 or 4. Choose it to match the surrounding page structure.                                           |
| \`slotProps\`    | \`{ icon?: BoxProps \\| undefined; heading?: TypographyProps \\| undefined; description?: TypographyProps \\| undefined; actions?: BoxProps \\| undefined; } \\| undefined\` | No       | —                   | Typed presentation slots; customize through the underlying MUI props/sx without removing accessible names or keyboard behavior. |

## Inherited API

Compatible underlying MUI props, DOM attributes, refs where supplied by the base contract and theme-aware sx remain supported. Native primitives are also available from @afonsong03/ui/primitives. Structured item fields are documented in Guides/Data contracts.

## Usage and accessibility

- Labels, prepared values, icons and callbacks come from the consumer. Routing, authorization, formatting, requests, validation of persisted data and storage stay outside the library.
- Keep interactive secondary actions outside a primary clickable surface. Test long content, keyboard navigation, disabled/loading states and narrow screens in both themes.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/patterns-catalogue--navigation).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/PageHeader`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};