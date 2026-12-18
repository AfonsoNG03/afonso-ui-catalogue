import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-D0Ex1IVc.js";import{At as r,B as i,D as a,Dt as o,Et as s,F as c,H as l,I as ee,J as u,L as te,N as d,O as f,Ot as p,P as m,R as h,c as g,jt as _,kt as ne,ln as v,n as y,q as re,s as b,sn as x,st as ie,t as S,w as C}from"./Typography-71dlLeh5.js";import{t as w}from"./jsx-runtime-MKhVqBIO.js";import{r as ae,t as oe}from"./Button-DmFbeg_T.js";import{r as se,t as T}from"./FeedbackState-Dd7ubDxY.js";import{r as ce,t as E}from"./Surface-Ct7SwNLG.js";import{i as D,n as le,r as O,t as ue}from"./ChartFrame-C_nzPxLt.js";import{C as de,c as k,l as A,n as j,r as fe,w as pe}from"./iframe-PZ963o_q.js";function me(e){return p(`MuiLinearProgress`,e)}function he(){return(he=t((()=>{o(),ne(),s(`MuiLinearProgress`,[`root`,`colorPrimary`,`colorSecondary`,`determinate`,`indeterminate`,`buffer`,`query`,`dashed`,`bar`,`bar1`,`bar2`])})))()}var ge,M,N,P,F,I,L,R,z,_e,ve,B,ye,be,xe,Se,Ce;function we(){return(we=t((()=>{ge=e(n(),1),_(),de(),i(),te(),g(),c(),m(),f(),he(),M=w(),N=4,P={},F=v`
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
`,I=typeof F==`string`?null:x`
        animation: ${F} 2.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite;
      `,L=v`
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
`,R=typeof L==`string`?null:x`
        animation: ${L} 2.1s cubic-bezier(0.165, 0.84, 0.44, 1) 1.15s infinite;
      `,z=v`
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
`,_e=typeof z==`string`?null:x`
        animation: ${z} 3s infinite linear;
      `,ve=e=>{let{classes:t,variant:n,color:r}=e,i={root:[`root`,`color${d(r)}`,n],dashed:[`dashed`],bar1:[`bar`,`bar1`],bar2:[`bar`,`bar2`,n===`buffer`&&`color${d(r)}`]};return ie(i,me,t)},B=(e,t)=>e.vars?e.vars.palette.LinearProgress[`${t}Bg`]:e.palette.mode===`light`?e.lighten(e.palette[t].main,.62):e.darken(e.palette[t].main,.5),ye=l(`span`,{name:`MuiLinearProgress`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,t[`color${d(n.color)}`],t[n.variant]]}})(h(({theme:e})=>({position:`relative`,overflow:`hidden`,display:`block`,height:4,zIndex:0,"@media print":{colorAdjust:`exact`},variants:[...Object.entries(e.palette).filter(b()).map(([t])=>({props:{color:t},style:{backgroundColor:B(e,t)}})),{props:({ownerState:e})=>e.color===`inherit`&&e.variant!==`buffer`,style:{"&::before":{content:`""`,position:`absolute`,left:0,top:0,right:0,bottom:0,backgroundColor:`currentColor`,opacity:.3}}},{props:{variant:`buffer`},style:{backgroundColor:`transparent`}},{props:{variant:`query`},style:{transform:`rotate(180deg)`}}]}))),be=l(`span`,{name:`MuiLinearProgress`,slot:`Dashed`})(h(({theme:e})=>({position:`absolute`,marginTop:0,height:`100%`,width:`100%`,backgroundSize:`10px 10px`,backgroundPosition:`0 -23px`,variants:[{props:{color:`inherit`},style:{opacity:.3,backgroundImage:`radial-gradient(currentColor 0%, currentColor 16%, transparent 42%)`}},...Object.entries(e.palette).filter(b()).map(([t])=>{let n=B(e,t);return{props:{color:t},style:{backgroundImage:`radial-gradient(${n} 0%, ${n} 16%, transparent 42%)`}}})]})),_e||{animation:`${z} 3s infinite linear`},h(({theme:e})=>C(e,{animation:`none`})||P)),xe=l(`span`,{name:`MuiLinearProgress`,slot:`Bar1`,overridesResolver:(e,t)=>[t.bar,t.bar1]})(h(({theme:e})=>{let t=C(e,{animation:`none`,left:`30%`,right:`auto`,width:`40%`});return{width:`100%`,position:`absolute`,left:0,bottom:0,top:0,...a(e,`transform`,{duration:`0.2s`,easing:`linear`}),transformOrigin:`left`,variants:[{props:{color:`inherit`},style:{backgroundColor:`currentColor`}},...Object.entries(e.palette).filter(b()).map(([t])=>({props:{color:t},style:{backgroundColor:(e.vars||e).palette[t].main}})),{props:{variant:`determinate`},style:{...a(e,`transform`,{duration:`.${N}s`,easing:`linear`})}},{props:{variant:`buffer`},style:{zIndex:1,...a(e,`transform`,{duration:`.${N}s`,easing:`linear`})}},{props:({ownerState:e})=>e.variant===`indeterminate`||e.variant===`query`,style:{width:`auto`}},{props:({ownerState:e})=>e.variant===`indeterminate`||e.variant===`query`,style:I||{animation:`${F} 2.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite`}},...t?[{props:({ownerState:e})=>e.variant===`indeterminate`||e.variant===`query`,style:t}]:[]]}})),Se=l(`span`,{name:`MuiLinearProgress`,slot:`Bar2`,overridesResolver:(e,t)=>[t.bar,t.bar2]})(h(({theme:e})=>{let t=C(e,{animation:`none`,display:`none`});return{width:`100%`,position:`absolute`,left:0,bottom:0,top:0,...a(e,`transform`,{duration:`0.2s`,easing:`linear`}),transformOrigin:`left`,variants:[...Object.entries(e.palette).filter(b()).map(([t])=>({props:{color:t},style:{"--LinearProgressBar2-barColor":(e.vars||e).palette[t].main}})),{props:({ownerState:e})=>e.variant!==`buffer`&&e.color!==`inherit`,style:{backgroundColor:`var(--LinearProgressBar2-barColor, currentColor)`}},{props:({ownerState:e})=>e.variant!==`buffer`&&e.color===`inherit`,style:{backgroundColor:`currentColor`}},{props:{color:`inherit`},style:{opacity:.3}},...Object.entries(e.palette).filter(b()).map(([t])=>({props:{color:t,variant:`buffer`},style:{backgroundColor:B(e,t),...a(e,`transform`,{duration:`.${N}s`,easing:`linear`})}})),{props:({ownerState:e})=>e.variant===`indeterminate`||e.variant===`query`,style:{width:`auto`}},{props:({ownerState:e})=>e.variant===`indeterminate`||e.variant===`query`,style:R||{animation:`${L} 2.1s cubic-bezier(0.165, 0.84, 0.44, 1) 1.15s infinite`}},...t?[{props:({ownerState:e})=>e.variant===`indeterminate`||e.variant===`query`,style:t}]:[]]}})),Ce=ge.forwardRef(function(e,t){let n=ee({props:e,name:`MuiLinearProgress`}),{className:i,color:a=`primary`,max:o,min:s,value:c,valueBuffer:l,variant:u=`indeterminate`,...te}=n,d={...n,color:a,variant:u},f=s??0,p=o??100,m=ve(d),h=pe(),g={},_={bar1:{},bar2:{}};if((u===`determinate`||u===`buffer`)&&c!==void 0){let e=p-f,t=(c-f)/e*100-100;h&&(t=-t),_.bar1.transform=e>0?`translateX(${t}%)`:`translateX(-100%)`,g[`aria-valuenow`]=c,g[`aria-valuemin`]=f,g[`aria-valuemax`]=p}if(u===`buffer`&&l!==void 0){let e=p-f,t=(l-f)/e*100-100;h&&(t=-t),_.bar2.transform=e>0?`translateX(${t}%)`:`translateX(-100%)`}return(0,M.jsxs)(ye,{className:r(m.root,i),ownerState:d,role:`progressbar`,...g,ref:t,...te,children:[u===`buffer`?(0,M.jsx)(be,{className:m.dashed,ownerState:d}):null,(0,M.jsx)(xe,{className:m.bar1,ownerState:d,style:_.bar1}),u===`determinate`?null:(0,M.jsx)(Se,{className:m.bar2,ownerState:d,style:_.bar2})]})})})))()}function Te({values:e,label:t,color:n,height:r=64}){let i=u();if(!Number.isFinite(r)||r<16||e.some(e=>!Number.isFinite(e)))throw RangeError(`Sparkline needs finite values and a height of at least 16.`);if(!e.length)return null;let a=e.reduce((e,t)=>Math.min(e,t),1/0),o=e.reduce((e,t)=>Math.max(e,t),-1/0),s=Math.max(Math.abs(a),Math.abs(o),1),c=o/s-a/s,l=e.length===1?`0,32 320,32`:e.map((t,n)=>`${n/(e.length-1)*320},${c===0?32:60-(t/s-a/s)/c*56}`).join(` `);return(0,V.jsx)(k,{component:`svg`,role:`img`,"aria-label":t,viewBox:`0 0 320 64`,preserveAspectRatio:`none`,sx:{display:`block`,width:`100%`,height:r},children:(0,V.jsx)(`polyline`,{points:l,fill:`none`,stroke:n??i.palette.primary.main,strokeWidth:`2.5`,vectorEffect:`non-scaling-stroke`,strokeLinecap:`round`,strokeLinejoin:`round`})})}var V;function H(){return(H=t((()=>{A(),re(),V=w()})))()}function U({value:e,emptyLabel:t,subject:n,icon:r,context:i,change:a,trend:o,...s}){let c=a?.tone===`positive`?`success.main`:a?.tone===`negative`?`error.main`:`text.secondary`;return(0,W.jsx)(O,{...s,footer:e!=null&&o?.values.length?(0,W.jsxs)(k,{sx:{borderTop:1,borderColor:`divider`,pt:1.5},children:[(0,W.jsx)(S,{variant:`caption`,color:`text.secondary`,children:o.label}),(0,W.jsx)(Te,{values:o.values,label:o.label,color:o.color})]}):void 0,children:e==null?(0,W.jsx)(T,{embedded:!0,compact:!0,illustration:`chart`,title:t}):(0,W.jsxs)(j,{direction:{xs:`column`,sm:`row`},useFlexGap:!0,sx:{gap:2,justifyContent:`space-between`,alignItems:`start`},children:[(0,W.jsxs)(k,{sx:{minWidth:0},children:[n&&(0,W.jsxs)(S,{variant:`subtitle1`,component:`div`,sx:{display:`flex`,gap:1,alignItems:`center`,overflowWrap:`anywhere`},children:[r&&(0,W.jsx)(k,{component:`span`,"aria-hidden":`true`,children:r}),n]}),(0,W.jsx)(S,{variant:`h4`,component:`div`,sx:{fontWeight:750,overflowWrap:`anywhere`,fontVariantNumeric:`tabular-nums`},children:e})]}),(i||a)&&(0,W.jsxs)(j,{spacing:1,sx:{flexShrink:0,maxWidth:`100%`,borderLeft:{sm:1},borderColor:{sm:`divider`},pl:{sm:2}},children:[i&&(0,W.jsxs)(k,{children:[(0,W.jsx)(S,{variant:`caption`,color:`text.secondary`,children:i.label}),(0,W.jsx)(S,{variant:`subtitle2`,component:`div`,children:i.value})]}),a&&(0,W.jsxs)(k,{sx:{color:c},children:[(0,W.jsx)(S,{variant:`caption`,color:`text.secondary`,children:a.label}),(0,W.jsxs)(S,{variant:`subtitle2`,children:[(0,W.jsxs)(`span`,{"aria-hidden":`true`,children:[a.direction===`up`?`↗`:a.direction===`down`?`↘`:`→`,` `]}),a.value]})]})]})]})})}var W;function Ee(){return(Ee=t((()=>{A(),fe(),y(),D(),se(),H(),W=w()})))()}function De({value:e,max:t,valueText:n,tone:r=`primary`,...i}){if(!Number.isFinite(e)||e<0||!Number.isFinite(t)||t<=0)throw RangeError(`Progress needs a nonnegative finite value and a positive finite maximum.`);let a=e>t;return(0,G.jsx)(O,{...i,children:(0,G.jsxs)(k,{sx:{color:a?`error.main`:`text.primary`},children:[(0,G.jsx)(S,{variant:`h5`,component:`p`,sx:{mb:1.5,fontWeight:700},children:n}),(0,G.jsx)(Ce,{variant:`determinate`,value:Math.min(100,e/t*100),color:a?`error`:r,"aria-label":typeof i.title==`string`?i.title:n,"aria-valuetext":n,sx:{height:10,borderRadius:10}})]})})}var G;function Oe(){return(Oe=t((()=>{A(),we(),y(),D(),G=w()})))()}function ke({items:e,emptyLabel:t,summary:n,...r}){if(new Set(e.map(e=>e.key)).size!==e.length||e.some(e=>!Number.isFinite(e.value)||e.value<0))throw RangeError(`Comparison items need unique keys and nonnegative finite values.`);let i=e.reduce((e,t)=>Math.max(e,t.value),0);return(0,K.jsx)(O,{...r,footer:n,children:e.length===0?(0,K.jsx)(T,{embedded:!0,compact:!0,illustration:`chart`,title:t}):(0,K.jsx)(j,{component:`ul`,spacing:2,sx:{listStyle:`none`,m:0,p:0},children:e.map((e,t)=>(0,K.jsxs)(k,{component:`li`,children:[(0,K.jsxs)(j,{direction:`row`,useFlexGap:!0,sx:{justifyContent:`space-between`,gap:1,flexWrap:`wrap`},children:[(0,K.jsx)(S,{variant:`body2`,color:`text.secondary`,children:e.label}),(0,K.jsx)(S,{variant:`body2`,sx:{fontWeight:700},children:e.valueLabel})]}),(0,K.jsx)(k,{"aria-hidden":`true`,sx:{mt:.75,bgcolor:`action.hover`,height:10,borderRadius:10,overflow:`hidden`},children:(0,K.jsx)(k,{sx:{width:`${e.value/(i||1)*100}%`,height:`100%`,bgcolor:e.color??(t%2?`secondary.main`:`primary.main`),borderRadius:`inherit`}})})]},e.key))})})}var K;function q(){return(q=t((()=>{A(),fe(),y(),D(),se(),K=w()})))()}var J,Ae,Y,X,Z,Q,$,je;function Me(){return(Me=t((()=>{ae(),le(),q(),Ee(),Oe(),ce(),D(),H(),J=w(),Ae={title:`Cards/Overview`,parameters:{docs:{description:{component:`Generalized from dashboard highlights, month comparisons and budget allocation. Values and labels belong to the consumer; an upward trend is not inherently good or bad. The same cards work for projects, performance or financial summaries.`}}}},Y={render:()=>(0,J.jsxs)(E,{equalHeight:!0,children:[(0,J.jsx)(U,{title:`Completed projects`,subject:`Studio workspace`,value:`128`,emptyLabel:`No project data yet`,context:{label:`Previous period`,value:`112`},change:{label:`Compared with previous period`,value:`+14.3%`,direction:`up`,tone:`positive`},trend:{label:`Last six weeks`,values:[12,15,11,24,29,37]}}),(0,J.jsx)(U,{title:`Response time`,value:`240 ms`,emptyLabel:`No response data yet`,change:{label:`Previous release`,value:`−18 ms`,direction:`down`,tone:`positive`},trend:{label:`Last six releases`,values:[310,280,290,260,258,240]}})]})},X={render:()=>(0,J.jsx)(ke,{title:`Workspace activity`,emptyLabel:`No activity yet`,summary:`12 more completed tasks this week`,items:[{key:`current`,label:`This week`,value:42,valueLabel:`42 tasks`},{key:`previous`,label:`Last week`,value:30,valueLabel:`30 tasks`}]})},Z={render:()=>(0,J.jsxs)(E,{equalHeight:!0,children:[(0,J.jsx)(De,{title:`Delivery target`,value:72,max:100,valueText:`72 of 100 tasks`,description:`Current release`}),(0,J.jsx)(De,{title:`Allocated capacity`,value:115,max:100,valueText:`115% allocated · 15% above capacity`,description:`Over-allocation remains editable`})]})},Q={render:()=>(0,J.jsx)(O,{title:`Recent activity`,actions:(0,J.jsx)(oe,{variant:`outlined`,size:`small`,children:`View activity`}),footer:`Synthetic demonstration data`,children:(0,J.jsx)(Te,{label:`Activity over six days`,values:[4,8,6,12,9,15]})})},$={render:()=>(0,J.jsxs)(E,{equalHeight:!0,children:[(0,J.jsx)(U,{title:`Project health`,value:null,emptyLabel:`No project metrics yet`}),(0,J.jsx)(ue,{title:`Activity`,state:`loading`,emptyLabel:`No activity yet`,loadingLabel:`Loading activity`}),(0,J.jsx)(ue,{title:`Activity`,state:`empty`,emptyLabel:`No activity yet`})]})},je=[`Metrics`,`Comparison`,`Progress`,`SectionsAndSparklines`,`EmptyAndLoading`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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