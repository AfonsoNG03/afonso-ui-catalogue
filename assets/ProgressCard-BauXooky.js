import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-Cdv1d6-3.js";import{n as o,t as s}from"./ReferenceMarkdown-CnDFGZti.js";var c;function l(){return(l=e((()=>{c=`# ProgressCard

Visual progress/allocation card which can honestly show an overrun instead of blocking the consumer's editing workflow.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<ProgressCard
  title="Allocated capacity"
  value={115}
  max={100}
  valueText="115% allocated · 15% above capacity"
/>
\`\`\`

## Library parameters

| Parameter      | Type                                                          | Required | Default | Behaviour                                                                                                                                          |
| -------------- | ------------------------------------------------------------- | -------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| \`footer\`       | \`ReactNode\`                                                   | No       | —       | Optional bottom slot, aligned after the content without another nested surface.                                                                    |
| \`title\`        | \`ReactNode\`                                                   | Yes      | —       | Visible accessible section/chart title, supplied in the consumer's language.                                                                       |
| \`description\`  | \`ReactNode\`                                                   | No       | —       | Optional concise localized explanation; not a replacement for the title.                                                                           |
| \`actions\`      | \`ReactNode\`                                                   | No       | —       | Header action/filter slot. Keep data selection controlled by the consumer; avoid nested clickable cards.                                           |
| \`headingLevel\` | \`2 \\| 3 \\| 4 \\| undefined\`                                    | No       | 2       | Semantic heading level: 2, 3 or 4. Choose it to match the surrounding page structure.                                                              |
| \`value\`        | \`number\`                                                      | Yes      | —       | Finite nonnegative progress in the same units as max. Values above max are allowed and highlighted as an overrun.                                  |
| \`max\`          | \`number\`                                                      | Yes      | —       | Finite positive reference maximum. Invalid inputs throw RangeError.                                                                                |
| \`valueText\`    | \`string\`                                                      | Yes      | —       | Required localized display and aria-valuetext, including actual overrun when relevant.                                                             |
| \`tone\`         | \`"primary" \\| "success" \\| "warning" \\| "error" \\| undefined\` | No       | primary | primary, success, warning or error for normal progress; an overrun always uses error styling. The visual bar clamps to 100%, not the actual value. |

## Inherited API

Supported SectionCard/Surface MUI Paper props retain their semantics: https://mui.com/material-ui/api/paper/ . Theme-aware sx is an escape hatch; use shared tokens for repeated changes.

## Usage and accessibility

- No expense model, currency assumption, product translation, aggregation, forecast or persistence is included. Prepare data and localized display labels in the consumer.
- Zero remains a real value. Preserve missing data as null; do not silently replace it with zero or invent observations.
- Do not hide over-allocation by clamping saved data. The display label must describe the real value.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/cards-overview--progress).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/ProgressCard`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};