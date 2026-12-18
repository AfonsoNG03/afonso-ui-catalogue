import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-DyWvC8l_.js";import{n as o,t as s}from"./ReferenceMarkdown-COOhTrxW.js";var c;function l(){return(l=e((()=>{c=`# Button

A MUI-compatible action with the shared theme. It intentionally preserves MUI's props and overloads rather than introducing a second button vocabulary.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
import { Button } from "@afonsong03/ui";

<Button
  variant="contained"
  color="primary"
  size="medium"
  startIcon={<span aria-hidden="true">+</span>}
>
  Create project
</Button>;
\`\`\`

## Library parameters

This export adds no library-specific parameters. It preserves the underlying MUI API.

## Frequently used inherited parameters

| Parameter              | Type                          | Default   | Behaviour                                                                 |
| ---------------------- | ----------------------------- | --------- | ------------------------------------------------------------------------- |
| \`variant\`              | contained / outlined / text   | MUI: text | Choose primary, secondary or low-emphasis presentation.                   |
| \`color\`                | MUI colour or theme extension | primary   | Use semantic theme colours; custom colours belong in theme configuration. |
| \`size\`                 | small / medium / large        | medium    | Action density.                                                           |
| \`startIcon / endIcon\`  | ReactNode                     | —         | Optional adjacent icons.                                                  |
| \`loading\`              | boolean                       | false     | Show progress and disable activation.                                     |
| \`disabled / fullWidth\` | boolean                       | false     | Availability and responsive width.                                        |
| \`children\`             | ReactNode                     | —         | Visible action label.                                                     |
| \`onClick\`              | MouseEventHandler             | —         | Consumer action callback.                                                 |
| \`href / component\`     | MUI link/polymorphic props    | button    | Native links and supported element overloads are preserved.               |
| \`sx / slotProps\`       | MUI props                     | —         | Theme-aware and slot customization.                                       |

## Inherited API

All MUI Button props, refs, ARIA and DOM semantics remain available. Full inherited reference: https://mui.com/material-ui/api/button/ . MUI theme defaultProps may change the inherited defaults listed above.

## Usage and accessibility

- Prefer visible verb labels. For icon-only actions use IconButton with an accessible name.
- The consumer owns pending state and mutation safety; disabled presentation is not authorization.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/actions-button--playground).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/Button`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};