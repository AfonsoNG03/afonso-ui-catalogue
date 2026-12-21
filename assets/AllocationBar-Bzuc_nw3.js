import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-DtLoohsj.js";import{n as o,t as s}from"./ReferenceMarkdown-BeqZjc4h.js";var c;function l(){return(l=e((()=>{c=`# AllocationBar

Generic multi-segment allocation with honest overrun, common scale and accessible real values.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<AllocationBar
  label="Capacity"
  maximum={100}
  segments={[
    { key: "design", label: "Design", value: 60 },
    { key: "build", label: "Build", value: 55 },
  ]}
  status="15 units above capacity"
/>
\`\`\`

## Library parameters

| Parameter       | Type                                                            | Required | Default                       | Behaviour                                                                                                                  |
| --------------- | --------------------------------------------------------------- | -------- | ----------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| \`label\`         | \`string\`                                                        | Yes      | —                             | Localized accessible label identifying this field or operation.                                                            |
| \`maximum\`       | \`number\`                                                        | Yes      | Required                      | Finite nonnegative reference value. Over-allocation remains editable and is shown honestly in red.                         |
| \`segments\`      | \`readonly AllocationSegment[]\`                                  | Yes      | Required                      | Prepared nonnegative finite AllocationSegment values. Colours are optional; labels/values remain accessible in the legend. |
| \`formatValue\`   | \`((value: number) => string) \\| undefined\`                      | No       | UI-locale number format       | Format finite display-unit values; currencies or units belong to the consumer.                                             |
| \`formatSummary\` | \`((allocated: number, maximum: number) => string) \\| undefined\` | No       | Formatted allocated / maximum | Build the accessible total/reference summary from two finite numbers, including an honest overrun.                         |
| \`status\`        | \`ReactNode\`                                                     | No       | —                             | Optional essential allocation status beside the visual bar; overrun styling uses the error palette.                        |
| \`showLegend\`    | \`boolean \\| undefined\`                                          | No       | true                          | Show textual series/category labels alongside theme-aware colour markers.                                                  |

## Inherited API

Compatible underlying MUI props, DOM attributes, refs where supplied by the base contract and theme-aware sx remain supported. Native primitives are also available from @afonsong03/ui/primitives. Structured item fields are documented in Guides/Data contracts.

## Usage and accessibility

- Labels, prepared values, icons and callbacks come from the consumer. Routing, authorization, formatting, requests, validation of persisted data and storage stay outside the library.
- Keep interactive secondary actions outside a primary clickable surface. Test long content, keyboard navigation, disabled/loading states and narrow screens in both themes.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/patterns-catalogue--values).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/AllocationBar`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};