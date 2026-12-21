import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-DtLoohsj.js";import{n as o,t as s}from"./ReferenceMarkdown-BeqZjc4h.js";var c;function l(){return(l=e((()=>{c=`# CalendarGrid

Prepared calendar/agenda with explicit selection and roving keyboard focus; dates and values remain consumer-owned.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<CalendarGrid
  label="Activity calendar"
  weekdayLabels={weekdays}
  cells={cells}
  selectedKey={selected}
  onSelect={setSelected}
  emptyLabel="No calendar data"
/>
\`\`\`

## Library parameters

| Parameter       | Type                              | Required | Default                | Behaviour                                                                                                                         |
| --------------- | --------------------------------- | -------- | ---------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| \`label\`         | \`string\`                          | Yes      | —                      | Localized accessible label identifying this field or operation.                                                                   |
| \`weekdayLabels\` | \`readonly string[]\`               | Yes      | Required               | One to seven localized column headings; locale/week-start policy belongs to the consumer.                                         |
| \`cells\`         | \`readonly CalendarCell[]\`         | Yes      | Required               | Prepared CalendarCell records. The library does not calculate financial totals, timezones, future-day policy or month boundaries. |
| \`selectedKey\`   | \`string \\| undefined\`             | No       | —                      | Controlled selected cell ID. Rendering or opening the calendar never selects a day implicitly.                                    |
| \`onSelect\`      | \`(key: string) => void\`           | Yes      | Required               | Receives a cell key on explicit activation only. Arrow/Home/End navigation moves focus without changing selection.                |
| \`emptyLabel\`    | \`string\`                          | Yes      | —                      | Localized illustrated empty-state title. Missing data is distinct from a legitimate zero value or loading.                        |
| \`mobileView\`    | \`"grid" \\| "agenda" \\| undefined\` | No       | agenda                 | agenda renders only in-period cells as a touch-friendly list below sm; grid keeps the calendar at all sizes.                      |
| \`accentColor\`   | \`string \\| undefined\`             | No       | Theme secondary colour | Theme-compatible CSS colour used for the normalized intensity fill.                                                               |

## Inherited API

Compatible underlying MUI props, DOM attributes, refs where supplied by the base contract and theme-aware sx remain supported. Native primitives are also available from @afonsong03/ui/primitives. Structured item fields are documented in Guides/Data contracts.

## Usage and accessibility

- Labels, prepared values, icons and callbacks come from the consumer. Routing, authorization, formatting, requests, validation of persisted data and storage stay outside the library.
- Keep interactive secondary actions outside a primary clickable surface. Test long content, keyboard navigation, disabled/loading states and narrow screens in both themes.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/patterns-catalogue--calendar).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/CalendarGrid`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};