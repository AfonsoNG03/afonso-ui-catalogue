import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-D0Ex1IVc.js";import{E as r,Ft as i,Lt as a,S as o,W as s,_ as c,at as l,b as ee,c as u,ct as d,f,i as p,l as m,lt as te,m as h,n as g,ot as _,r as v,s as y,st as ne,t as b,ut as re,v as ie,w as ae,x as oe,y as se}from"./Box-CgghoBwX.js";import{t as x}from"./jsx-runtime-MKhVqBIO.js";import{r as ce,t as le}from"./Button-BQwVqG3n.js";import{r as ue,t as de}from"./FeedbackState-Dv6VMu4s.js";import{r as fe,t as S}from"./Surface-B5SiccTr.js";import{n as C,t as w}from"./SectionCard--Nd9T8Cj.js";import{i as pe,n as me,r as he,t as T}from"./MetricCard-DbP8djFM.js";import{n as ge,t as E}from"./ChartFrame-k8xVFqaZ.js";import{S as _e,n as D,r as ve,x as ye}from"./iframe-CzW-mujN.js";function be(e){return ne(`MuiLinearProgress`,e)}function O(){return(O=t((()=>{_(),d(),l(`MuiLinearProgress`,[`root`,`colorPrimary`,`colorSecondary`,`determinate`,`indeterminate`,`buffer`,`query`,`dashed`,`bar`,`bar1`,`bar2`])})))()}var k,A,j,M,N,P,F,I,L,R,xe,z,B,V,H,U,W;function Se(){return(Se=t((()=>{k=e(n(),1),re(),ye(),ae(),oe(),u(),se(),ie(),h(),O(),A=x(),j=4,M={},N=a`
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
`,P=typeof N==`string`?null:i`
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
`,I=typeof F==`string`?null:i`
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
`,R=typeof L==`string`?null:i`
        animation: ${L} 3s infinite linear;
      `,xe=e=>{let{classes:t,variant:n,color:r}=e,i={root:[`root`,`color${c(r)}`,n],dashed:[`dashed`],bar1:[`bar`,`bar1`],bar2:[`bar`,`bar2`,n===`buffer`&&`color${c(r)}`]};return s(i,be,t)},z=(e,t)=>e.vars?e.vars.palette.LinearProgress[`${t}Bg`]:e.palette.mode===`light`?e.lighten(e.palette[t].main,.62):e.darken(e.palette[t].main,.5),B=r(`span`,{name:`MuiLinearProgress`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,t[`color${c(n.color)}`],t[n.variant]]}})(o(({theme:e})=>({position:`relative`,overflow:`hidden`,display:`block`,height:4,zIndex:0,"@media print":{colorAdjust:`exact`},variants:[...Object.entries(e.palette).filter(y()).map(([t])=>({props:{color:t},style:{backgroundColor:z(e,t)}})),{props:({ownerState:e})=>e.color===`inherit`&&e.variant!==`buffer`,style:{"&::before":{content:`""`,position:`absolute`,left:0,top:0,right:0,bottom:0,backgroundColor:`currentColor`,opacity:.3}}},{props:{variant:`buffer`},style:{backgroundColor:`transparent`}},{props:{variant:`query`},style:{transform:`rotate(180deg)`}}]}))),V=r(`span`,{name:`MuiLinearProgress`,slot:`Dashed`})(o(({theme:e})=>({position:`absolute`,marginTop:0,height:`100%`,width:`100%`,backgroundSize:`10px 10px`,backgroundPosition:`0 -23px`,variants:[{props:{color:`inherit`},style:{opacity:.3,backgroundImage:`radial-gradient(currentColor 0%, currentColor 16%, transparent 42%)`}},...Object.entries(e.palette).filter(y()).map(([t])=>{let n=z(e,t);return{props:{color:t},style:{backgroundImage:`radial-gradient(${n} 0%, ${n} 16%, transparent 42%)`}}})]})),R||{animation:`${L} 3s infinite linear`},o(({theme:e})=>m(e,{animation:`none`})||M)),H=r(`span`,{name:`MuiLinearProgress`,slot:`Bar1`,overridesResolver:(e,t)=>[t.bar,t.bar1]})(o(({theme:e})=>{let t=m(e,{animation:`none`,left:`30%`,right:`auto`,width:`40%`});return{width:`100%`,position:`absolute`,left:0,bottom:0,top:0,...f(e,`transform`,{duration:`0.2s`,easing:`linear`}),transformOrigin:`left`,variants:[{props:{color:`inherit`},style:{backgroundColor:`currentColor`}},...Object.entries(e.palette).filter(y()).map(([t])=>({props:{color:t},style:{backgroundColor:(e.vars||e).palette[t].main}})),{props:{variant:`determinate`},style:{...f(e,`transform`,{duration:`.${j}s`,easing:`linear`})}},{props:{variant:`buffer`},style:{zIndex:1,...f(e,`transform`,{duration:`.${j}s`,easing:`linear`})}},{props:({ownerState:e})=>e.variant===`indeterminate`||e.variant===`query`,style:{width:`auto`}},{props:({ownerState:e})=>e.variant===`indeterminate`||e.variant===`query`,style:P||{animation:`${N} 2.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite`}},...t?[{props:({ownerState:e})=>e.variant===`indeterminate`||e.variant===`query`,style:t}]:[]]}})),U=r(`span`,{name:`MuiLinearProgress`,slot:`Bar2`,overridesResolver:(e,t)=>[t.bar,t.bar2]})(o(({theme:e})=>{let t=m(e,{animation:`none`,display:`none`});return{width:`100%`,position:`absolute`,left:0,bottom:0,top:0,...f(e,`transform`,{duration:`0.2s`,easing:`linear`}),transformOrigin:`left`,variants:[...Object.entries(e.palette).filter(y()).map(([t])=>({props:{color:t},style:{"--LinearProgressBar2-barColor":(e.vars||e).palette[t].main}})),{props:({ownerState:e})=>e.variant!==`buffer`&&e.color!==`inherit`,style:{backgroundColor:`var(--LinearProgressBar2-barColor, currentColor)`}},{props:({ownerState:e})=>e.variant!==`buffer`&&e.color===`inherit`,style:{backgroundColor:`currentColor`}},{props:{color:`inherit`},style:{opacity:.3}},...Object.entries(e.palette).filter(y()).map(([t])=>({props:{color:t,variant:`buffer`},style:{backgroundColor:z(e,t),...f(e,`transform`,{duration:`.${j}s`,easing:`linear`})}})),{props:({ownerState:e})=>e.variant===`indeterminate`||e.variant===`query`,style:{width:`auto`}},{props:({ownerState:e})=>e.variant===`indeterminate`||e.variant===`query`,style:I||{animation:`${F} 2.1s cubic-bezier(0.165, 0.84, 0.44, 1) 1.15s infinite`}},...t?[{props:({ownerState:e})=>e.variant===`indeterminate`||e.variant===`query`,style:t}]:[]]}})),W=k.forwardRef(function(e,t){let n=ee({props:e,name:`MuiLinearProgress`}),{className:r,color:i=`primary`,max:a,min:o,value:s,valueBuffer:c,variant:l=`indeterminate`,...u}=n,d={...n,color:i,variant:l},f=o??0,p=a??100,m=xe(d),h=_e(),g={},_={bar1:{},bar2:{}};if((l===`determinate`||l===`buffer`)&&s!==void 0){let e=p-f,t=(s-f)/e*100-100;h&&(t=-t),_.bar1.transform=e>0?`translateX(${t}%)`:`translateX(-100%)`,g[`aria-valuenow`]=s,g[`aria-valuemin`]=f,g[`aria-valuemax`]=p}if(l===`buffer`&&c!==void 0){let e=p-f,t=(c-f)/e*100-100;h&&(t=-t),_.bar2.transform=e>0?`translateX(${t}%)`:`translateX(-100%)`}return(0,A.jsxs)(B,{className:te(m.root,r),ownerState:d,role:`progressbar`,...g,ref:t,...u,children:[l===`buffer`?(0,A.jsx)(V,{className:m.dashed,ownerState:d}):null,(0,A.jsx)(H,{className:m.bar1,ownerState:d,style:_.bar1}),l===`determinate`?null:(0,A.jsx)(U,{className:m.bar2,ownerState:d,style:_.bar2})]})})})))()}function Ce({value:e,max:t,valueText:n,tone:r=`primary`,...i}){if(!Number.isFinite(e)||e<0||!Number.isFinite(t)||t<=0)throw RangeError(`Progress needs a nonnegative finite value and a positive finite maximum.`);let a=e>t;return(0,G.jsx)(w,{...i,children:(0,G.jsxs)(b,{sx:{color:a?`error.main`:`text.primary`},children:[(0,G.jsx)(v,{variant:`h5`,component:`p`,sx:{mb:1.5,fontWeight:700},children:n}),(0,G.jsx)(W,{variant:`determinate`,value:Math.min(100,e/t*100),color:a?`error`:r,"aria-label":typeof i.title==`string`?i.title:n,"aria-valuetext":n,sx:{height:10,borderRadius:10}})]})})}var G;function we(){return(we=t((()=>{g(),Se(),p(),C(),G=x()})))()}function Te({items:e,emptyLabel:t,summary:n,...r}){if(new Set(e.map(e=>e.key)).size!==e.length||e.some(e=>!Number.isFinite(e.value)||e.value<0))throw RangeError(`Comparison items need unique keys and nonnegative finite values.`);let i=e.reduce((e,t)=>Math.max(e,t.value),0);return(0,K.jsx)(w,{...r,footer:n,children:e.length===0?(0,K.jsx)(de,{embedded:!0,compact:!0,illustration:`chart`,title:t}):(0,K.jsx)(D,{component:`ul`,spacing:2,sx:{listStyle:`none`,m:0,p:0},children:e.map((e,t)=>(0,K.jsxs)(b,{component:`li`,children:[(0,K.jsxs)(D,{direction:`row`,useFlexGap:!0,sx:{justifyContent:`space-between`,gap:1,flexWrap:`wrap`},children:[(0,K.jsx)(v,{variant:`body2`,color:`text.secondary`,children:e.label}),(0,K.jsx)(v,{variant:`body2`,sx:{fontWeight:700},children:e.valueLabel})]}),(0,K.jsx)(b,{"aria-hidden":`true`,sx:{mt:.75,bgcolor:`action.hover`,height:10,borderRadius:10,overflow:`hidden`},children:(0,K.jsx)(b,{sx:{width:`${e.value/(i||1)*100}%`,height:`100%`,bgcolor:e.color??(t%2?`secondary.main`:`primary.main`),borderRadius:`inherit`}})})]},e.key))})})}var K;function Ee(){return(Ee=t((()=>{g(),ve(),p(),C(),ue(),K=x()})))()}var q,De,J,Y,X,Z,Q,Oe;function $(){return($=t((()=>{ce(),ge(),Ee(),me(),we(),fe(),C(),pe(),q=x(),De={title:`Cards/Overview`,parameters:{docs:{description:{component:`Generalized from dashboard highlights, month comparisons and budget allocation. Values and labels belong to the consumer; an upward trend is not inherently good or bad. The same cards work for projects, performance or financial summaries.`}}}},J={render:()=>(0,q.jsxs)(S,{equalHeight:!0,children:[(0,q.jsx)(T,{title:`Completed projects`,subject:`Studio workspace`,value:`128`,emptyLabel:`No project data yet`,context:{label:`Previous period`,value:`112`},change:{label:`Compared with previous period`,value:`+14.3%`,direction:`up`,tone:`positive`},trend:{label:`Last six weeks`,values:[12,15,11,24,29,37]}}),(0,q.jsx)(T,{title:`Response time`,value:`240 ms`,emptyLabel:`No response data yet`,change:{label:`Previous release`,value:`−18 ms`,direction:`down`,tone:`positive`},trend:{label:`Last six releases`,values:[310,280,290,260,258,240]}})]})},Y={render:()=>(0,q.jsx)(Te,{title:`Workspace activity`,emptyLabel:`No activity yet`,summary:`12 more completed tasks this week`,items:[{key:`current`,label:`This week`,value:42,valueLabel:`42 tasks`},{key:`previous`,label:`Last week`,value:30,valueLabel:`30 tasks`}]})},X={render:()=>(0,q.jsxs)(S,{equalHeight:!0,children:[(0,q.jsx)(Ce,{title:`Delivery target`,value:72,max:100,valueText:`72 of 100 tasks`,description:`Current release`}),(0,q.jsx)(Ce,{title:`Allocated capacity`,value:115,max:100,valueText:`115% allocated · 15% above capacity`,description:`Over-allocation remains editable`})]})},Z={render:()=>(0,q.jsx)(w,{title:`Recent activity`,actions:(0,q.jsx)(le,{variant:`outlined`,size:`small`,children:`View activity`}),footer:`Synthetic demonstration data`,children:(0,q.jsx)(he,{label:`Activity over six days`,values:[4,8,6,12,9,15]})})},Q={render:()=>(0,q.jsxs)(S,{equalHeight:!0,children:[(0,q.jsx)(T,{title:`Project health`,value:null,emptyLabel:`No project metrics yet`}),(0,q.jsx)(E,{title:`Activity`,state:`loading`,emptyLabel:`No activity yet`,loadingLabel:`Loading activity`}),(0,q.jsx)(E,{title:`Activity`,state:`empty`,emptyLabel:`No activity yet`})]})},Oe=[`Metrics`,`Comparison`,`Progress`,`SectionsAndSparklines`,`EmptyAndLoading`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}}})))()}$();export{Y as Comparison,Q as EmptyAndLoading,J as Metrics,X as Progress,Z as SectionsAndSparklines,Oe as __namedExportsOrder,De as default};