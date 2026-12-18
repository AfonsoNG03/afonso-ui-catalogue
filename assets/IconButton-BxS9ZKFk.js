import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-Cr9rwvx4.js";import{n as o,t as s}from"./ReferenceMarkdown-DTJQiZAR.js";var c;function l(){return(l=e((()=>{c=`# IconButton

A compact native icon action with a required nonempty accessible label and forwarded button ref.

**Status:** Alpha. **Import:** \`@afonsong03/ui\`.

## Example

\`\`\`tsx
<IconButton aria-label="Delete project" color="error" onClick={remove}>
  <DeleteIcon />
</IconButton>
\`\`\`

## Library parameters

| Parameter    | Type     | Required | Default | Behaviour                                                                                                            |
| ------------ | -------- | -------- | ------- | -------------------------------------------------------------------------------------------------------------------- |
| \`aria-label\` | \`string\` | Yes      | —       | Required nonempty accessible action name. Missing/blank labels throw rather than silently creating unnamed controls. |

## Frequently used inherited parameters

| Parameter                                | Type                    | Default      | Behaviour                            |
| ---------------------------------------- | ----------------------- | ------------ | ------------------------------------ |
| \`type\`                                   | button / submit / reset | button       | Explicit safe default inside forms.  |
| \`children\`                               | ReactNode               | —            | Icon content.                        |
| \`size / color / disabled / onClick / sx\` | MUI IconButton props    | MUI defaults | Presentation and native interaction. |

## Inherited API

All other MUI IconButton props remain supported: https://mui.com/material-ui/api/icon-button/ .

## Usage and accessibility

- Localize aria-label. A tooltip alone is not the accessible name.
- Use meaningful action icons; retain visible keyboard focus and adequate touch targets.

[Try the interactive examples](https://afonsong03.github.io/afonso-ui-catalogue/?path=/story/actions-button--sizes-and-icons).
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`API/IconButton`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};