import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-DyWvC8l_.js";import{n as o,t as s}from"./ReferenceMarkdown-COOhTrxW.js";var c;function l(){return(l=e((()=>{c=`# Sparkline

Small responsive SVG trend, generalized from the dashboard KPI mini chart without introducing a chart dependency.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<Sparkline label="Six weekly observations" values={[12, 15, 11, 24, 29, 37]} height={64} />
\`\`\`

## Library parameters

| Parameter | Type                  | Required | Default              | Behaviour                                                                                                                              |
| --------- | --------------------- | -------- | -------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| \`values\`  | \`readonly number[]\`   | Yes      | —                    | Ordered readonly finite numbers. Empty arrays render nothing; a single or constant series is centred. Invalid values throw RangeError. |
| \`label\`   | \`string\`              | Yes      | —                    | Required localized accessible summary for the SVG image.                                                                               |
| \`color\`   | \`string \\| undefined\` | No       | Theme primary colour | Optional CSS colour for the line; no semantic meaning is inferred.                                                                     |
| \`height\`  | \`number \\| undefined\` | No       | 64                   | Finite CSS pixel height of at least 16. Width follows the parent.                                                                      |

## Usage and accessibility

- No expense model, currency assumption, product translation, aggregation, forecast or persistence is included. Prepare data and localized display labels in the consumer.
- Zero remains a real value. Preserve missing data as null; do not silently replace it with zero or invent observations.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/cards-overview--sections-and-sparklines).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/Sparkline`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};