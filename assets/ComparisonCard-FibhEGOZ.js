import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-DyWvC8l_.js";import{n as o,t as s}from"./ReferenceMarkdown-COOhTrxW.js";var c;function l(){return(l=e((()=>{c=`# ComparisonCard

Compact labelled comparison bars generalized from monthly comparison, without imposing month or financial calculations.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<ComparisonCard
  title="Activity"
  emptyLabel="No activity yet"
  items={[
    { key: "a", label: "This week", value: 42, valueLabel: "42 tasks" },
    { key: "b", label: "Last week", value: 30, valueLabel: "30 tasks" },
  ]}
  summary="12 more tasks"
/>
\`\`\`

## Library parameters

| Parameter      | Type                        | Required | Default | Behaviour                                                                                                                                                                                                     |
| -------------- | --------------------------- | -------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| \`title\`        | \`ReactNode\`                 | Yes      | —       | Visible accessible section/chart title, supplied in the consumer's language.                                                                                                                                  |
| \`description\`  | \`ReactNode\`                 | No       | —       | Optional concise localized explanation; not a replacement for the title.                                                                                                                                      |
| \`actions\`      | \`ReactNode\`                 | No       | —       | Header action/filter slot. Keep data selection controlled by the consumer; avoid nested clickable cards.                                                                                                      |
| \`headingLevel\` | \`2 \\| 3 \\| 4 \\| undefined\`  | No       | 2       | Semantic heading level: 2, 3 or 4. Choose it to match the surrounding page structure.                                                                                                                         |
| \`items\`        | \`readonly ComparisonItem[]\` | Yes      | —       | Readonly items { key: unique string, label: string, value: finite nonnegative number, valueLabel: string, color?: theme-aware CSS colour }. Bars share a common maximum; zero entries remain visible as text. |
| \`emptyLabel\`   | \`string\`                    | Yes      | —       | Localized illustrated empty-state title. Missing data is distinct from a legitimate zero value or loading.                                                                                                    |
| \`summary\`      | \`ReactNode\`                 | No       | —       | Optional concise consumer-calculated comparison summary in the footer.                                                                                                                                        |

## Inherited API

Supported SectionCard/Surface MUI Paper props retain their semantics: https://mui.com/material-ui/api/paper/ . Theme-aware sx is an escape hatch; use shared tokens for repeated changes.

## Usage and accessibility

- No expense model, currency assumption, product translation, aggregation, forecast or persistence is included. Prepare data and localized display labels in the consumer.
- Zero remains a real value. Preserve missing data as null; do not silently replace it with zero or invent observations.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/cards-overview--comparison).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/ComparisonCard`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};