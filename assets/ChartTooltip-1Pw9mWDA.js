import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-DtLoohsj.js";import{n as o,t as s}from"./ReferenceMarkdown-BeqZjc4h.js";var c;function l(){return(l=e((()=>{c=`# ChartTooltip

Theme-aware, accessible chart tooltip generalized from the application's shared tooltip. Normalized rows keep Recharts internals out of the public prop contract.

**Status:** Alpha. **Import:** \`@afonsong03/ui/charts\`.

## Example

\`\`\`tsx
<ChartTooltip
  label="Week 1"
  items={[{ key: "completed", label: "Completed", value: "18 tasks", color: "#7c3aed" }]}
/>
\`\`\`

## Library parameters

| Parameter   | Type                                                                                                                                                                                                                                    | Required | Default | Behaviour                                                                                                                                                                   |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| \`active\`    | \`boolean \\| undefined\`                                                                                                                                                                                                                  | No       | true    | Whether to show the tooltip. Inactive or empty items render nothing.                                                                                                        |
| \`label\`     | \`ReactNode\`                                                                                                                                                                                                                             | No       | —       | Optional localized group/observation label.                                                                                                                                 |
| \`items\`     | \`readonly ChartTooltipItem[]\`                                                                                                                                                                                                           | Yes      | —       | Readonly ChartTooltipItem[]: { key: unique string, label: string, value: ReactNode, color?: CSS colour }. Formatting is supplied by the consumer; zero values are retained. |
| \`slotProps\` | \`{ label?: TypographyProps \\| undefined; list?: StackProps \\| undefined; row?: StackProps \\| undefined; marker?: BoxProps \\| undefined; itemLabel?: TypographyProps \\| undefined; value?: TypographyProps \\| undefined; } \\| undefined\` | No       | —       | Typed presentation slots; customize through the underlying MUI props/sx without removing accessible names or keyboard behavior.                                             |

## Usage and accessibility

- Labels are real text, colours are decorative, and updates use a polite atomic status region. Keep tooltip content concise.
- Use normalized items for standalone reuse. CartesianChart and DonutChart adapt their own Recharts payloads.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/charts-analytics--tooltip).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/ChartTooltip`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};