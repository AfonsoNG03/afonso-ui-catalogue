import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-BfQERh9b.js";import{n as o,t as s}from"./ReferenceMarkdown-COofHiSF.js";var c;function l(){return(l=e((()=>{c=`# Dialog

Named MUI dialog shell with a consistent heading, optional close icon and responsive footer.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<Dialog
  open={open}
  title="Edit project"
  onRequestClose={close}
  actions={<Button onClick={save}>Save</Button>}
>
  <ProjectFields />
</Dialog>
\`\`\`

## Library parameters

| Parameter        | Type                        | Required | Default                 | Behaviour                                                                                                       |
| ---------------- | --------------------------- | -------- | ----------------------- | --------------------------------------------------------------------------------------------------------------- |
| \`title\`          | \`ReactNode\`                 | Yes      | —                       | Visible localized title. For dialogs, use meaningful text so the generated heading supplies an accessible name. |
| \`actions\`        | \`ReactNode\`                 | No       | —                       | Optional dialog footer actions. Keep a clear primary action and a smaller cancel action.                        |
| \`closeLabel\`     | \`string \\| undefined\`       | No       | Localized close message | Accessible name for the optional close icon.                                                                    |
| \`onRequestClose\` | \`(() => void) \\| undefined\` | No       | —                       | Optional unified close request. Adds a close icon; handles Escape/backdrop only when onClose is not supplied.   |

## Frequently used inherited parameters

| Parameter                            | Type                     | Default                | Behaviour                                                           |
| ------------------------------------ | ------------------------ | ---------------------- | ------------------------------------------------------------------- |
| \`open\`                               | boolean                  | Required               | Consumer-controlled visibility.                                     |
| \`children\`                           | ReactNode                | —                      | Dialog body.                                                        |
| \`onClose\`                            | MUI close callback       | —                      | If supplied, owns backdrop/Escape close instead of onRequestClose.  |
| \`fullWidth / maxWidth\`               | boolean / MUI breakpoint | true / sm              | Default responsive sizing; callers can override.                    |
| \`aria-labelledby / aria-describedby\` | string                   | Generated title id / — | Override only when naming/describing the dialog with real elements. |
| \`slotProps / sx\`                     | MUI props                | —                      | Compatible customization.                                           |

## Inherited API

Other MUI Dialog props except title remain supported: https://mui.com/material-ui/api/dialog/ . Focus management and portal behavior remain MUI's responsibility.

## Usage and accessibility

- Keep a concise accessible title, focus return and keyboard escape. The shared InfoHint consumes Escape first while help is open.
- UIProvider baseline opts into stable scrollbar styles. Review host compensation rather than adding duplicate padding fixes.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/overlays-dialog--focus-and-help).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/Dialog`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};