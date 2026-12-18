import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-ZcbNavW1.js";import{n as o,t as s}from"./ReferenceMarkdown-ibmCs7h0.js";var c;function l(){return(l=e((()=>{c=`# Surface

A shared outlined MUI Paper surface with responsive padding and safe minimum width.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<Surface component="section" aria-labelledby="projects-title">
  <h2 id="projects-title">Projects</h2>
</Surface>
\`\`\`

## Library parameters

This export adds no library-specific parameters. It preserves the underlying MUI API.

## Frequently used inherited parameters

| Parameter                               | Type              | Default                          | Behaviour                                             |
| --------------------------------------- | ----------------- | -------------------------------- | ----------------------------------------------------- |
| \`variant\`                               | MUI Paper variant | outlined                         | May be overridden; avoid unnecessary nested surfaces. |
| \`component / elevation / sx / children\` | MUI Paper props   | MUI defaults; responsive padding | Semantic element, elevation, styling and content.     |

## Inherited API

All MUI Paper props are supported: https://mui.com/material-ui/api/paper/ . Default padding is 2 spacing units on narrow screens and 2.5 from sm.

## Usage and accessibility

- Choose a semantic component and accessible heading for meaningful sections. Not every content group needs another box.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/foundations-themes--two-brands).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/Surface`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};