import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-Cdv1d6-3.js";import{n as o,t as s}from"./ReferenceMarkdown-CnDFGZti.js";var c;function l(){return(l=e((()=>{c=`# InfoHint

Adjacent passive help with hover, keyboard focus, touch, click-away and Escape support.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<InfoHint
  label="monthly limit"
  text={
    <>
      Choose a positive amount.<p>You can change it later.</p>
    </>
  }
  placement="top"
/>
\`\`\`

## Library parameters

| Parameter    | Type                                                  | Required | Default                        | Behaviour                                                                                                                           |
| ------------ | ----------------------------------------------------- | -------- | ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| \`aria-label\` | \`string \\| undefined\`                                 | No       | Localized help name from label | Optional complete accessible name, useful when a consuming application owns translations. Supply a meaningful nonempty string.      |
| \`label\`      | \`string\`                                              | Yes      | —                              | Localized accessible label identifying this field or operation.                                                                     |
| \`text\`       | \`ReactNode\`                                           | Yes      | —                              | Passive explanatory text or formatted paragraphs/lists. Essential errors or decision-critical instructions remain directly visible. |
| \`icon\`       | \`ReactNode\`                                           | No       | Component default              | Optional icon node. Preserve the control's accessible name and avoid decorative announcements.                                      |
| \`placement\`  | \`"bottom" \\| "left" \\| "right" \\| "top" \\| undefined\` | No       | top                            | Preferred tooltip side; automatically flips and avoids viewport overflow.                                                           |

## Usage and accessibility

- Keep the icon adjacent to its subject and use short paragraphs/lists. Built-in spacing formats those blocks consistently.
- Do not hide required instructions, errors or important warnings inside a tooltip. Escape closes help before its containing dialog.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/help-infohint--structured-content).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/InfoHint`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};