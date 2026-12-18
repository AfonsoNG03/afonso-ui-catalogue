import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DRf3Fy3U.js";import{o as i,s as a}from"./blocks-Cr9rwvx4.js";import{n as o,t as s}from"./ReferenceMarkdown-DTJQiZAR.js";var c;function l(){return(l=e((()=>{c=`# Afonso UI

Composable React components and interaction standards by Afonso Guerreiro. Explore the components here without installing or running the library. This is the public catalogue; source and the npm-compatible package are currently private.

## Find your way

- **API**: a page for each export, with types, required parameters, defaults, examples and accessibility rules. Library-owned parameters are generated from the TypeScript contracts; inherited MUI APIs are linked explicitly.
- **Actions, Forms, Help, Feedback and Overlays**: live examples. Use Controls where provided to experiment with variants, sizes and states.
- **Foundations**: compare Violet and Ocean branding. The preview toolbar switches light/dark mode, brand and English/Portuguese library messages. Example product copy is English.

Everything here uses synthetic demonstration data. There is no account, backend or financial information. Changes in a playground are not saved.

## Installation

The current release is \`@afonsong03/ui@0.1.0-alpha.4\`, hosted in GitHub Packages. Installation requires access granted by the owner and an appropriate package-read credential; a public website does not make the package public.

Configure the scope in your developer/CI setup, keeping credentials outside Git and browser code:

\`\`\`ini
@afonsong03:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=\${NODE_AUTH_TOKEN}
\`\`\`

\`\`\`sh
npm install @afonsong03/ui@0.1.0-alpha.4
\`\`\`

Install compatible React 19, MUI 9 and Emotion peers. Use the exact supported ranges in the package manifest. Optional date components need MUI X/Day.js; optional charts need Recharts; policy checking needs Babel's parser. Core cards and sparklines do not import a chart engine. The library is currently alpha, React web only; React Native and SSR are not advertised integrations.

\`\`\`tsx
import { UIProvider, Button, FeedbackProvider } from "@afonsong03/ui";

<UIProvider brand="violet" mode="dark" locale="en" baseline>
  <FeedbackProvider>
    <Button variant="contained">Create project</Button>
  </FeedbackProvider>
</UIProvider>;
\`\`\`

## Shared design rules

Use the existing component before adding a copy. Customize through the theme, supported props, slots and documented styling escape hatches. Keep product models, authentication, routing, network requests and persistence in the consuming application.

- Preserve raw input, show local validation as the user edits, and block invalid saving. The application still validates on submit/server.
- Place errors beside their originating operation. Keep one dismissible feedback banner per active task and unresolved issues discoverable.
- Use adjacent InfoHint for passive help, with hover, keyboard and touch support. Essential instructions and errors remain visible.
- Use illustrated EmptyState for empty collections, filtered results and completed lists; distinguish loading and failures.
- Keep semantic actions, visible focus, meaningful labels, adequate touch targets and stable dialog alignment. Review narrow layouts and long translations.

## Extending the library

Add the component to the private UI repository, define a typed product-free API, document every owned parameter in \`docs/api-spec.mjs\`, add relevant stories/tests, then run \`npm run docs:build\` and \`npm run check\`. Publish a new immutable version and adopt it explicitly in each consumer. This website does not automatically upgrade deployed applications.

The published runtime source remains the alpha tag; this catalogue may contain newer documentation and tooling. API pages describe that current compatible contract. Access to the website and rights to reuse the package are separate; the current package is proprietary/UNLICENSED.

## Hosting

This static catalogue uses GitHub Pages at its supplied github.io address. No paid host, custom domain, analytics service or runtime server is required. Hosting remains subject to GitHub's published Pages limits: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits .
`})))()}function u(e){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`Start here/Welcome`}),`
`,(0,f.jsx)(s,{children:c})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),r(),a(),o(),l()})))()}p();export{d as default};