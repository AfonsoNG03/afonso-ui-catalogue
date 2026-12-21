import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-D0Ex1IVc.js";import{$ as r,C as i,It as a,O as o,Pt as s,R as c,_ as ee,a as l,d as te,et as u,g as d,h as f,it as p,k as m,m as h,n as g,nt as ne,o as re,rt as ie,s as _,t as v,tt as ae,u as y,v as oe,x as se,y as b}from"./Typography-BfzOPyLO.js";import{t as x}from"./jsx-runtime-MKhVqBIO.js";import{r as ce,t as le}from"./Button-jog4NO1u.js";import{r as S,t as ue}from"./FeedbackState-L5CumVBD.js";import{r as de,t as C}from"./Surface-Bd6as-Qt.js";import{i as w,n as fe,r as T,t as pe}from"./ChartFrame-D7SklmTp.js";import{C as me,c as E,l as D,n as O,r as he,w as ge}from"./iframe-DK7kLFck.js";function _e(e){return ae(`MuiLinearProgress`,e)}function ve(){return(ve=t((()=>{u(),ne(),r(`MuiLinearProgress`,[`root`,`colorPrimary`,`colorSecondary`,`determinate`,`indeterminate`,`buffer`,`query`,`dashed`,`bar`,`bar1`,`bar2`])})))()}var k,A,j,M,N,P,F,I,L,R,z,B,ye,be,xe,Se,Ce;function we(){return(we=t((()=>{k=e(n(),1),p(),me(),se(),oe(),re(),d(),f(),te(),ve(),A=x(),j=4,M={},N=a`
  0% {
    left: -35%;
    right: 100%;
  }

  60% {
    left: 100%;
    right: -90%;
  }

  100% {
    left: 100%;
    right: -90%;
  }
`,P=typeof N==`string`?null:s`
        animation: ${N} 2.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite;
      `,F=a`
  0% {
    left: -200%;
    right: 100%;
  }

  60% {
    left: 107%;
    right: -8%;
  }

  100% {
    left: 107%;
    right: -8%;
  }
`,I=typeof F==`string`?null:s`
        animation: ${F} 2.1s cubic-bezier(0.165, 0.84, 0.44, 1) 1.15s infinite;
      `,L=a`
  0% {
    opacity: 1;
    background-position: 0 -23px;
  }

  60% {
    opacity: 0;
    background-position: 0 -23px;
  }

  100% {
    opacity: 1;
    background-position: -200px -23px;
  }
`,R=typeof L==`string`?null:s`
        animation: ${L} 3s infinite linear;
      `,z=e=>{let{classes:t,variant:n,color:r}=e,i={root:[`root`,`color${h(r)}`,n],dashed:[`dashed`],bar1:[`bar`,`bar1`],bar2:[`bar`,`bar2`,n===`buffer`&&`color${h(r)}`]};return c(i,_e,t)},B=(e,t)=>e.vars?e.vars.palette.LinearProgress[`${t}Bg`]:e.palette.mode===`light`?e.lighten(e.palette[t].main,.62):e.darken(e.palette[t].main,.5),ye=i(`span`,{name:`MuiLinearProgress`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,t[`color${h(n.color)}`],t[n.variant]]}})(b(({theme:e})=>({position:`relative`,overflow:`hidden`,display:`block`,height:4,zIndex:0,"@media print":{colorAdjust:`exact`},variants:[...Object.entries(e.palette).filter(l()).map(([t])=>({props:{color:t},style:{backgroundColor:B(e,t)}})),{props:({ownerState:e})=>e.color===`inherit`&&e.variant!==`buffer`,style:{"&::before":{content:`""`,position:`absolute`,left:0,top:0,right:0,bottom:0,backgroundColor:`currentColor`,opacity:.3}}},{props:{variant:`buffer`},style:{backgroundColor:`transparent`}},{props:{variant:`query`},style:{transform:`rotate(180deg)`}}]}))),be=i(`span`,{name:`MuiLinearProgress`,slot:`Dashed`})(b(({theme:e})=>({position:`absolute`,marginTop:0,height:`100%`,width:`100%`,backgroundSize:`10px 10px`,backgroundPosition:`0 -23px`,variants:[{props:{color:`inherit`},style:{opacity:.3,backgroundImage:`radial-gradient(currentColor 0%, currentColor 16%, transparent 42%)`}},...Object.entries(e.palette).filter(l()).map(([t])=>{let n=B(e,t);return{props:{color:t},style:{backgroundImage:`radial-gradient(${n} 0%, ${n} 16%, transparent 42%)`}}})]})),R||{animation:`${L} 3s infinite linear`},b(({theme:e})=>_(e,{animation:`none`})||M)),xe=i(`span`,{name:`MuiLinearProgress`,slot:`Bar1`,overridesResolver:(e,t)=>[t.bar,t.bar1]})(b(({theme:e})=>{let t=_(e,{animation:`none`,left:`30%`,right:`auto`,width:`40%`});return{width:`100%`,position:`absolute`,left:0,bottom:0,top:0,...y(e,`transform`,{duration:`0.2s`,easing:`linear`}),transformOrigin:`left`,variants:[{props:{color:`inherit`},style:{backgroundColor:`currentColor`}},...Object.entries(e.palette).filter(l()).map(([t])=>({props:{color:t},style:{backgroundColor:(e.vars||e).palette[t].main}})),{props:{variant:`determinate`},style:{...y(e,`transform`,{duration:`.${j}s`,easing:`linear`})}},{props:{variant:`buffer`},style:{zIndex:1,...y(e,`transform`,{duration:`.${j}s`,easing:`linear`})}},{props:({ownerState:e})=>e.variant===`indeterminate`||e.variant===`query`,style:{width:`auto`}},{props:({ownerState:e})=>e.variant===`indeterminate`||e.variant===`query`,style:P||{animation:`${N} 2.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite`}},...t?[{props:({ownerState:e})=>e.variant===`indeterminate`||e.variant===`query`,style:t}]:[]]}})),Se=i(`span`,{name:`MuiLinearProgress`,slot:`Bar2`,overridesResolver:(e,t)=>[t.bar,t.bar2]})(b(({theme:e})=>{let t=_(e,{animation:`none`,display:`none`});return{width:`100%`,position:`absolute`,left:0,bottom:0,top:0,...y(e,`transform`,{duration:`0.2s`,easing:`linear`}),transformOrigin:`left`,variants:[...Object.entries(e.palette).filter(l()).map(([t])=>({props:{color:t},style:{"--LinearProgressBar2-barColor":(e.vars||e).palette[t].main}})),{props:({ownerState:e})=>e.variant!==`buffer`&&e.color!==`inherit`,style:{backgroundColor:`var(--LinearProgressBar2-barColor, currentColor)`}},{props:({ownerState:e})=>e.variant!==`buffer`&&e.color===`inherit`,style:{backgroundColor:`currentColor`}},{props:{color:`inherit`},style:{opacity:.3}},...Object.entries(e.palette).filter(l()).map(([t])=>({props:{color:t,variant:`buffer`},style:{backgroundColor:B(e,t),...y(e,`transform`,{duration:`.${j}s`,easing:`linear`})}})),{props:({ownerState:e})=>e.variant===`indeterminate`||e.variant===`query`,style:{width:`auto`}},{props:({ownerState:e})=>e.variant===`indeterminate`||e.variant===`query`,style:I||{animation:`${F} 2.1s cubic-bezier(0.165, 0.84, 0.44, 1) 1.15s infinite`}},...t?[{props:({ownerState:e})=>e.variant===`indeterminate`||e.variant===`query`,style:t}]:[]]}})),Ce=k.forwardRef(function(e,t){let n=ee({props:e,name:`MuiLinearProgress`}),{className:r,color:i=`primary`,max:a,min:o,value:s,valueBuffer:c,variant:l=`indeterminate`,...te}=n,u={...n,color:i,variant:l},d=o??0,f=a??100,p=z(u),m=ge(),h={},g={bar1:{},bar2:{}};if((l===`determinate`||l===`buffer`)&&s!==void 0){let e=f-d,t=(s-d)/e*100-100;m&&(t=-t),g.bar1.transform=e>0?`translateX(${t}%)`:`translateX(-100%)`,h[`aria-valuenow`]=s,h[`aria-valuemin`]=d,h[`aria-valuemax`]=f}if(l===`buffer`&&c!==void 0){let e=f-d,t=(c-d)/e*100-100;m&&(t=-t),g.bar2.transform=e>0?`translateX(${t}%)`:`translateX(-100%)`}return(0,A.jsxs)(ye,{className:ie(p.root,r),ownerState:u,role:`progressbar`,...h,ref:t,...te,children:[l===`buffer`?(0,A.jsx)(be,{className:p.dashed,ownerState:u}):null,(0,A.jsx)(xe,{className:p.bar1,ownerState:u,style:g.bar1}),l===`determinate`?null:(0,A.jsx)(Se,{className:p.bar2,ownerState:u,style:g.bar2})]})})})))()}function Te({values:e,label:t,color:n,height:r=64}){let i=m();if(!Number.isFinite(r)||r<16||e.some(e=>!Number.isFinite(e)))throw RangeError(`Sparkline needs finite values and a height of at least 16.`);if(!e.length)return null;let a=e.reduce((e,t)=>Math.min(e,t),1/0),o=e.reduce((e,t)=>Math.max(e,t),-1/0),s=Math.max(Math.abs(a),Math.abs(o),1),c=o/s-a/s,ee=e.length===1?`0,32 320,32`:e.map((t,n)=>`${n/(e.length-1)*320},${c===0?32:60-(t/s-a/s)/c*56}`).join(` `);return(0,V.jsx)(E,{component:`svg`,role:`img`,"aria-label":t,viewBox:`0 0 320 64`,preserveAspectRatio:`none`,sx:{display:`block`,width:`100%`,height:r},children:(0,V.jsx)(`polyline`,{points:ee,fill:`none`,stroke:n??i.palette.primary.main,strokeWidth:`2.5`,vectorEffect:`non-scaling-stroke`,strokeLinecap:`round`,strokeLinejoin:`round`})})}var V;function H(){return(H=t((()=>{D(),o(),V=x()})))()}function U({value:e,emptyLabel:t,subject:n,icon:r,context:i,change:a,trend:o,...s}){let c=a?.tone===`positive`?`success.main`:a?.tone===`negative`?`error.main`:`text.secondary`;return(0,W.jsx)(T,{...s,footer:e!=null&&o?.values.length?(0,W.jsxs)(E,{sx:{borderTop:1,borderColor:`divider`,pt:1.5},children:[(0,W.jsx)(v,{variant:`caption`,color:`text.secondary`,children:o.label}),(0,W.jsx)(Te,{values:o.values,label:o.label,color:o.color})]}):void 0,children:e==null?(0,W.jsx)(ue,{embedded:!0,compact:!0,illustration:`chart`,title:t}):(0,W.jsxs)(O,{direction:{xs:`column`,sm:`row`},useFlexGap:!0,sx:{gap:2,justifyContent:`space-between`,alignItems:`start`},children:[(0,W.jsxs)(E,{sx:{minWidth:0},children:[n&&(0,W.jsxs)(v,{variant:`subtitle1`,component:`div`,sx:{display:`flex`,gap:1,alignItems:`center`,overflowWrap:`anywhere`},children:[r&&(0,W.jsx)(E,{component:`span`,"aria-hidden":`true`,children:r}),n]}),(0,W.jsx)(v,{variant:`h4`,component:`div`,sx:{fontWeight:750,overflowWrap:`anywhere`,fontVariantNumeric:`tabular-nums`},children:e})]}),(i||a)&&(0,W.jsxs)(O,{spacing:1,sx:{flexShrink:0,maxWidth:`100%`,borderLeft:{sm:1},borderColor:{sm:`divider`},pl:{sm:2}},children:[i&&(0,W.jsxs)(E,{children:[(0,W.jsx)(v,{variant:`caption`,color:`text.secondary`,children:i.label}),(0,W.jsx)(v,{variant:`subtitle2`,component:`div`,children:i.value})]}),a&&(0,W.jsxs)(E,{sx:{color:c},children:[(0,W.jsx)(v,{variant:`caption`,color:`text.secondary`,children:a.label}),(0,W.jsxs)(v,{variant:`subtitle2`,children:[(0,W.jsxs)(`span`,{"aria-hidden":`true`,children:[a.direction===`up`?`↗`:a.direction===`down`?`↘`:`→`,` `]}),a.value]})]})]})]})})}var W;function Ee(){return(Ee=t((()=>{D(),he(),g(),w(),S(),H(),W=x()})))()}function De({value:e,max:t,valueText:n,tone:r=`primary`,...i}){if(!Number.isFinite(e)||e<0||!Number.isFinite(t)||t<=0)throw RangeError(`Progress needs a nonnegative finite value and a positive finite maximum.`);let a=e>t;return(0,G.jsx)(T,{...i,children:(0,G.jsxs)(E,{sx:{color:a?`error.main`:`text.primary`},children:[(0,G.jsx)(v,{variant:`h5`,component:`p`,sx:{mb:1.5,fontWeight:700},children:n}),(0,G.jsx)(Ce,{variant:`determinate`,value:Math.min(100,e/t*100),color:a?`error`:r,"aria-label":typeof i.title==`string`?i.title:n,"aria-valuetext":n,sx:{height:10,borderRadius:10}})]})})}var G;function Oe(){return(Oe=t((()=>{D(),we(),g(),w(),G=x()})))()}function ke({items:e,emptyLabel:t,summary:n,...r}){if(new Set(e.map(e=>e.key)).size!==e.length||e.some(e=>!Number.isFinite(e.value)||e.value<0))throw RangeError(`Comparison items need unique keys and nonnegative finite values.`);let i=e.reduce((e,t)=>Math.max(e,t.value),0);return(0,K.jsx)(T,{...r,footer:n,children:e.length===0?(0,K.jsx)(ue,{embedded:!0,compact:!0,illustration:`chart`,title:t}):(0,K.jsx)(O,{component:`ul`,spacing:2,sx:{listStyle:`none`,m:0,p:0},children:e.map((e,t)=>(0,K.jsxs)(E,{component:`li`,children:[(0,K.jsxs)(O,{direction:`row`,useFlexGap:!0,sx:{justifyContent:`space-between`,gap:1,flexWrap:`wrap`},children:[(0,K.jsx)(v,{variant:`body2`,color:`text.secondary`,children:e.label}),(0,K.jsx)(v,{variant:`body2`,sx:{fontWeight:700},children:e.valueLabel})]}),(0,K.jsx)(E,{"aria-hidden":`true`,sx:{mt:.75,bgcolor:`action.hover`,height:10,borderRadius:10,overflow:`hidden`},children:(0,K.jsx)(E,{sx:{width:`${e.value/(i||1)*100}%`,height:`100%`,bgcolor:e.color??(t%2?`secondary.main`:`primary.main`),borderRadius:`inherit`}})})]},e.key))})})}var K;function q(){return(q=t((()=>{D(),he(),g(),w(),S(),K=x()})))()}var J,Ae,Y,X,Z,Q,$,je;function Me(){return(Me=t((()=>{ce(),fe(),q(),Ee(),Oe(),de(),w(),H(),J=x(),Ae={title:`Cards/Overview`,parameters:{docs:{description:{component:`Generalized from dashboard highlights, month comparisons and budget allocation. Values and labels belong to the consumer; an upward trend is not inherently good or bad. The same cards work for projects, performance or financial summaries.`}}}},Y={render:()=>(0,J.jsxs)(C,{equalHeight:!0,children:[(0,J.jsx)(U,{title:`Completed projects`,subject:`Studio workspace`,value:`128`,emptyLabel:`No project data yet`,context:{label:`Previous period`,value:`112`},change:{label:`Compared with previous period`,value:`+14.3%`,direction:`up`,tone:`positive`},trend:{label:`Last six weeks`,values:[12,15,11,24,29,37]}}),(0,J.jsx)(U,{title:`Response time`,value:`240 ms`,emptyLabel:`No response data yet`,change:{label:`Previous release`,value:`−18 ms`,direction:`down`,tone:`positive`},trend:{label:`Last six releases`,values:[310,280,290,260,258,240]}})]})},X={render:()=>(0,J.jsx)(ke,{title:`Workspace activity`,emptyLabel:`No activity yet`,summary:`12 more completed tasks this week`,items:[{key:`current`,label:`This week`,value:42,valueLabel:`42 tasks`},{key:`previous`,label:`Last week`,value:30,valueLabel:`30 tasks`}]})},Z={render:()=>(0,J.jsxs)(C,{equalHeight:!0,children:[(0,J.jsx)(De,{title:`Delivery target`,value:72,max:100,valueText:`72 of 100 tasks`,description:`Current release`}),(0,J.jsx)(De,{title:`Allocated capacity`,value:115,max:100,valueText:`115% allocated · 15% above capacity`,description:`Over-allocation remains editable`})]})},Q={render:()=>(0,J.jsx)(T,{title:`Recent activity`,actions:(0,J.jsx)(le,{variant:`outlined`,size:`small`,children:`View activity`}),footer:`Synthetic demonstration data`,children:(0,J.jsx)(Te,{label:`Activity over six days`,values:[4,8,6,12,9,15]})})},$={render:()=>(0,J.jsxs)(C,{equalHeight:!0,children:[(0,J.jsx)(U,{title:`Project health`,value:null,emptyLabel:`No project metrics yet`}),(0,J.jsx)(pe,{title:`Activity`,state:`loading`,emptyLabel:`No activity yet`,loadingLabel:`Loading activity`}),(0,J.jsx)(pe,{title:`Activity`,state:`empty`,emptyLabel:`No activity yet`})]})},je=[`Metrics`,`Comparison`,`Progress`,`SectionsAndSparklines`,`EmptyAndLoading`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ResponsiveGrid equalHeight>
      <MetricCard
        title="Completed projects"
        subject="Studio workspace"
        value="128"
        emptyLabel="No project data yet"
        context={{ label: "Previous period", value: "112" }}
        change={{
          label: "Compared with previous period",
          value: "+14.3%",
          direction: "up",
          tone: "positive",
        }}
        trend={{ label: "Last six weeks", values: [12, 15, 11, 24, 29, 37] }}
      />
      <MetricCard
        title="Response time"
        value="240 ms"
        emptyLabel="No response data yet"
        change={{ label: "Previous release", value: "−18 ms", direction: "down", tone: "positive" }}
        trend={{ label: "Last six releases", values: [310, 280, 290, 260, 258, 240] }}
      />
    </ResponsiveGrid>
  ),
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ComparisonCard
      title="Workspace activity"
      emptyLabel="No activity yet"
      summary="12 more completed tasks this week"
      items={[
        { key: "current", label: "This week", value: 42, valueLabel: "42 tasks" },
        { key: "previous", label: "Last week", value: 30, valueLabel: "30 tasks" },
      ]}
    />
  ),
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ResponsiveGrid equalHeight>
      <ProgressCard
        title="Delivery target"
        value={72}
        max={100}
        valueText="72 of 100 tasks"
        description="Current release"
      />
      <ProgressCard
        title="Allocated capacity"
        value={115}
        max={100}
        valueText="115% allocated · 15% above capacity"
        description="Over-allocation remains editable"
      />
    </ResponsiveGrid>
  ),
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: () => (
    <SectionCard
      title="Recent activity"
      actions={
        <Button variant="outlined" size="small">
          View activity
        </Button>
      }
      footer="Synthetic demonstration data"
    >
      <Sparkline label="Activity over six days" values={[4, 8, 6, 12, 9, 15]} />
    </SectionCard>
  ),
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ResponsiveGrid equalHeight>
      <MetricCard title="Project health" value={null} emptyLabel="No project metrics yet" />
      <ChartFrame
        title="Activity"
        state="loading"
        emptyLabel="No activity yet"
        loadingLabel="Loading activity"
      />
      <ChartFrame title="Activity" state="empty" emptyLabel="No activity yet" />
    </ResponsiveGrid>
  ),
}`,...$.parameters?.docs?.source}}}})))()}Me();export{X as Comparison,$ as EmptyAndLoading,Y as Metrics,Z as Progress,Q as SectionsAndSparklines,je as __namedExportsOrder,Ae as default};