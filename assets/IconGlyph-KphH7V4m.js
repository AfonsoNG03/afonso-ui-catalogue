import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-DtLoohsj.js";import{n as o,t as s}from"./ReferenceMarkdown-BeqZjc4h.js";var c;function l(){return(l=e((()=>{c=`# IconGlyph

Consumer-defined icon registry with named or decorative semantics, fallback and theme-aware styling.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<IconGlyph name="project" registry={{ project: <ProjectIcon /> }} label="Project" size={24} />
\`\`\`

## Library parameters

| Parameter  | Type                                  | Required | Default  | Behaviour                                                                                                      |
| ---------- | ------------------------------------- | -------- | -------- | -------------------------------------------------------------------------------------------------------------- |
| \`name\`     | \`string\`                              | Yes      | Required | Registry key to render; inherited object properties are never treated as icons.                                |
| \`registry\` | \`Readonly<Record<string, ReactNode>>\` | Yes      | Required | Readonly string-to-ReactNode mapping supplied by the consumer. Category/domain enums stay outside the library. |
| \`fallback\` | \`ReactNode\`                           | No       | —        | Optional decorative fallback for unknown names.                                                                |
| \`label\`    | \`string \\| undefined\`                 | No       | —        | Optional accessible icon name. Without it the icon is decorative and hidden from assistive technology.         |
| \`size\`     | \`string \\| number \\| undefined\`       | No       | 20       | Icon CSS size; nested SVG glyphs inherit it. Colour remains customizable with sx/theme.                        |

## Inherited API

Compatible underlying MUI props, DOM attributes, refs where supplied by the base contract and theme-aware sx remain supported. Native primitives are also available from @afonsong03/ui/primitives. Structured item fields are documented in Guides/Data contracts.

## Usage and accessibility

- Labels, prepared values, icons and callbacks come from the consumer. Routing, authorization, formatting, requests, validation of persisted data and storage stay outside the library.
- Keep interactive secondary actions outside a primary clickable surface. Test long content, keyboard navigation, disabled/loading states and narrow screens in both themes.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/patterns-catalogue--navigation).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/IconGlyph`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};