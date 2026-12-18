import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-DQk7YsJR.js";import{n as o,t as s}from"./ReferenceMarkdown-Bkyy-0u4.js";var c;function l(){return(l=e((()=>{c=`# EmptyState

Illustrated empty collection, no-results or all-done state, with accessible real text and an optional next action.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<EmptyState
  title="No projects yet"
  description="Create your first project to get started."
  actionLabel="Create project"
  onAction={openCreate}
  illustration="records"
/>
\`\`\`

## Library parameters

| Parameter           | Type                                                                                            | Required | Default | Behaviour                                                                                                                                |
| ------------------- | ----------------------------------------------------------------------------------------------- | -------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| \`title\`             | \`string\`                                                                                        | Yes      | —       | Visible localized title. For dialogs, use meaningful text so the generated heading supplies an accessible name.                          |
| \`description\`       | \`ReactNode\`                                                                                     | No       | —       | Optional concise localized explanation; not a replacement for the title.                                                                 |
| \`illustration\`      | \`ReactElement<unknown, string \\| JSXElementConstructor<any>> \\| EmptyStateVariant \\| undefined\` | No       | records | Built-in scene name or custom decorative React element. The illustration remains hidden from assistive technology.                       |
| \`actionLabel\`       | \`string \\| undefined\`                                                                           | No       | —       | Visible label of the single suggested next action. Only rendered together with onAction.                                                 |
| \`onAction\`          | \`(() => void) \\| undefined\`                                                                     | No       | —       | Consumer action handler, only rendered with actionLabel. Navigation and mutations remain outside the library.                            |
| \`compact\`           | \`boolean \\| undefined\`                                                                          | No       | false   | Use a smaller illustration, spacing or progress indicator for an embedded context.                                                       |
| \`embedded\`          | \`boolean \\| undefined\`                                                                          | No       | false   | Remove the nested surface border/background when already inside a card.                                                                  |
| \`actionButtonProps\` | \`Omit<ButtonProps, "children" \\| "onClick"> \\| undefined\`                                       | No       | —       | MUI-compatible empty-state action customization, including icon, size and sx. children and onClick remain owned by actionLabel/onAction. |

## Inherited API

Other MUI Paper props except title are forwarded: https://mui.com/material-ui/api/paper/ . The section's generated title/description associations are retained.

## Usage and accessibility

- Render only after a successful empty read. Loading and failed requests are separate states.
- Choose a relevant scene or decorative custom illustration; the title/explanation carry the meaning for assistive technology.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/feedback-states--illustrations).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/EmptyState`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};