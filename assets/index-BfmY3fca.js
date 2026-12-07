const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/MockExamCanvas-BS_AZ8GD.js","assets/react-vendor-DUB23byM.js","assets/PracticeCanvas-BImPzCw1.js","assets/SyncModal-8daRaZzB.js","assets/qrcode-DpynCwP9.js"])))=>i.map(i=>d[i]);
var Bt=Object.defineProperty;var $t=(t,r,p)=>r in t?Bt(t,r,{enumerable:!0,configurable:!0,writable:!0,value:p}):t[r]=p;var oe=(t,r,p)=>$t(t,typeof r!="symbol"?r+"":r,p);import{r as Ot,a as zt,g as Lt,b as o,S as Ke,X as We,T as Ut,P as Kt,c as qt,R as Ht,d as Gt,B as Jt,e as Yt,M as Wt,f as nt,h as bt,i as Xt,j as Ze,k as Vt,L as rt,A as Zt,C as _t,l as Qt,m as en,n as pe,o as Xe,p as tn,q as nn,s as rn,t as sn,u as on,v as an,w as ln,Z as cn,E as dn,x as pn}from"./react-vendor-DUB23byM.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const m of document.querySelectorAll('link[rel="modulepreload"]'))y(m);new MutationObserver(m=>{for(const I of m)if(I.type==="childList")for(const l of I.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&y(l)}).observe(document,{childList:!0,subtree:!0});function p(m){const I={};return m.integrity&&(I.integrity=m.integrity),m.referrerPolicy&&(I.referrerPolicy=m.referrerPolicy),m.crossOrigin==="use-credentials"?I.credentials="include":m.crossOrigin==="anonymous"?I.credentials="omit":I.credentials="same-origin",I}function y(m){if(m.ep)return;m.ep=!0;const I=p(m);fetch(m.href,I)}})();var Ye={exports:{}},ve={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var st;function hn(){if(st)return ve;st=1;var t=Ot(),r=Symbol.for("react.element"),p=Symbol.for("react.fragment"),y=Object.prototype.hasOwnProperty,m=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,I={key:!0,ref:!0,__self:!0,__source:!0};function l(_,S,E){var f,P={},D=null,B=null;E!==void 0&&(D=""+E),S.key!==void 0&&(D=""+S.key),S.ref!==void 0&&(B=S.ref);for(f in S)y.call(S,f)&&!I.hasOwnProperty(f)&&(P[f]=S[f]);if(_&&_.defaultProps)for(f in S=_.defaultProps,S)P[f]===void 0&&(P[f]=S[f]);return{$$typeof:r,type:_,key:D,ref:B,props:P,_owner:m.current}}return ve.Fragment=p,ve.jsx=l,ve.jsxs=l,ve}var ot;function mn(){return ot||(ot=1,Ye.exports=hn()),Ye.exports}var e=mn(),Le={},it;function un(){if(it)return Le;it=1;var t=zt();return Le.createRoot=t.createRoot,Le.hydrateRoot=t.hydrateRoot,Le}var xn=un();const fn=Lt(xn),bn="modulepreload",_n=function(t){return"/international-finance-study-console/"+t},at={},Qe=function(r,p,y){let m=Promise.resolve();if(p&&p.length>0){let l=function(E){return Promise.all(E.map(f=>Promise.resolve(f).then(P=>({status:"fulfilled",value:P}),P=>({status:"rejected",reason:P}))))};document.getElementsByTagName("link");const _=document.querySelector("meta[property=csp-nonce]"),S=(_==null?void 0:_.nonce)||(_==null?void 0:_.getAttribute("nonce"));m=l(p.map(E=>{if(E=_n(E),E in at)return;at[E]=!0;const f=E.endsWith(".css"),P=f?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${E}"]${P}`))return;const D=document.createElement("link");if(D.rel=f?"stylesheet":bn,f||(D.as="script"),D.crossOrigin="",D.href=E,S&&D.setAttribute("nonce",S),document.head.appendChild(D),f)return new Promise((B,N)=>{D.addEventListener("load",B),D.addEventListener("error",()=>N(new Error(`Unable to preload CSS for ${E}`)))})}))}function I(l){const _=new Event("vite:preloadError",{cancelable:!0});if(_.payload=l,window.dispatchEvent(_),!_.defaultPrevented)throw l}return m.then(l=>{for(const _ of l||[])_.status==="rejected"&&I(_.reason);return r().catch(I)})},lt=14,ct=24,gt=17,gn=[{id:"ivory",name:"道林考卷",swatch:"#f9f5eb",darkSwatch:"#191815",previewPattern:"linear-gradient(135deg, rgba(255,255,255,0.45) 0%, rgba(176,158,128,0.12) 100%)"},{id:"parchment",name:"古典羊皮纸",swatch:"#f2e5c6",darkSwatch:"#1c1813",previewPattern:"radial-gradient(circle at 50% 45%, transparent 45%, rgba(139,98,42,0.22) 100%)"},{id:"sage",name:"豆沙护眼",swatch:"#edf5ee",darkSwatch:"#141b17",previewPattern:"linear-gradient(135deg, rgba(255,255,255,0.35) 0%, rgba(114,148,124,0.14) 100%)"},{id:"kraft",name:"温润牛皮",swatch:"#eadac0",darkSwatch:"#1b1713",previewPattern:"radial-gradient(circle at 50% 50%, transparent 40%, rgba(110,80,42,0.2) 100%)"},{id:"grid",name:"康奈尔方格",swatch:"#fbf9f3",darkSwatch:"#141820",previewPattern:"linear-gradient(to right, rgba(100,116,139,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(100,116,139,0.22) 1px, transparent 1px)"},{id:"lined",name:"横线稿纸",swatch:"#fcfaf3",darkSwatch:"#171614",previewPattern:"linear-gradient(to right, transparent 6px, rgba(225,29,72,0.32) 6px, rgba(225,29,72,0.32) 7px, transparent 7px), repeating-linear-gradient(to bottom, transparent 0px, transparent 5px, rgba(59,130,246,0.22) 5px, rgba(59,130,246,0.22) 6px)"},{id:"default",name:"极简白纸",swatch:"#fcfcfd",darkSwatch:"#151b26",previewPattern:"linear-gradient(135deg, rgba(255,255,255,0.6) 0%, rgba(148,163,184,0.1) 100%)"}],In=[{id:"system",name:"现代黑体",previewFont:'-apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif'},{id:"song",name:"印刷宋体",previewFont:'"Songti SC", "SimSun", "Source Han Serif SC", "Noto Serif SC", serif'},{id:"kai",name:"标准正楷",previewFont:'"KaiTi", "STKaiti", "Kaiti SC", "Kaiyuan Kai SC", "cwTeXKai", serif'},{id:"fangsong",name:"清秀仿宋",previewFont:'"FangSong", "STFangsong", "FangSong_GB2312", "Noto Serif SC", serif'},{id:"yuanti",name:"柔和圆体",previewFont:'"Hiragino Sans GB", "YouYuan", "STYuanti", "Microsoft YaHei", sans-serif'},{id:"serif-mix",name:"学术混排",previewFont:'"Times New Roman", "Songti SC", "SimSun", "Noto Serif SC", serif'},{id:"mono-clean",name:"等宽精读",previewFont:'"JetBrains Mono", "Cascadia Code", "Consolas", "Microsoft YaHei", monospace'}],yn=({searchQuery:t,onSearchChange:r,onOpenSync:p,onToggleMobileMenu:y,onToggleMobileRightDrawer:m,isLeftCollapsed:I=!1,onToggleLeftCollapsed:l,isRightCollapsed:_=!1,onToggleRightCollapsed:S,paperTheme:E="ivory",onChangePaperTheme:f,fontTheme:P="system",onChangeFontTheme:D,fontSize:B=gt,onChangeFontSize:N})=>{const[q,K]=o.useState(()=>document.documentElement.classList.contains("dark")),L=()=>{const k=!q;K(k);const v=document.querySelector('meta[name="theme-color"]');k?(document.documentElement.classList.add("dark"),localStorage.setItem("if_theme","dark"),v&&v.setAttribute("content","#0f0d0a")):(document.documentElement.classList.remove("dark"),localStorage.setItem("if_theme","light"),v&&v.setAttribute("content","#e7dfd0"))},[u,i]=o.useState("stopwatch"),[c,n]=o.useState(0),[s,h]=o.useState(1500),[d,w]=o.useState(!1),[x,C]=o.useState(!1),[R,F]=o.useState(!1),[X,W]=o.useState(!1),z=o.useRef(null),T=o.useRef(null),g=o.useRef(null),j=o.useRef(null);o.useEffect(()=>{const k=v=>{const V=v.target,te=V&&(["INPUT","TEXTAREA","SELECT"].includes(V.tagName)||V.isContentEditable);v.key==="/"&&!te&&!v.ctrlKey&&!v.metaKey&&!v.altKey?(v.preventDefault(),z.current&&z.current.offsetParent!==null?z.current.focus():(W(!0),requestAnimationFrame(()=>{var he;return(he=T.current)==null?void 0:he.focus()}))):v.key==="Escape"&&(x&&C(!1),R&&F(!1),V&&(V===z.current||V===T.current)&&(t&&r(""),V.blur(),W(!1)))};return window.addEventListener("keydown",k),()=>window.removeEventListener("keydown",k)},[x,R,t,r]),o.useEffect(()=>{if(!x&&!R)return;const k=v=>{x&&g.current&&!g.current.contains(v.target)&&C(!1),R&&j.current&&!j.current.contains(v.target)&&F(!1)};return document.addEventListener("mousedown",k),()=>document.removeEventListener("mousedown",k)},[x,R]),o.useEffect(()=>{let k=null;return d&&(k=setInterval(()=>{u==="stopwatch"?n(v=>v+1):h(v=>v<=1?(w(!1),0):v-1)},1e3)),()=>clearInterval(k)},[d,u]);const $=k=>{const v=Math.floor(k/60),V=k%60;return`${v.toString().padStart(2,"0")}:${V.toString().padStart(2,"0")}`},Z=()=>{w(!1),u==="stopwatch"?n(0):h(1500)};return e.jsxs("header",{className:"sticky top-0 z-40 w-full backdrop-blur-md paper-chrome-surface transition-colors",children:[e.jsxs("div",{className:"w-full px-2.5 sm:px-6 h-14 flex items-center justify-between gap-1.5 sm:gap-4",children:[e.jsx("div",{className:"flex items-center gap-2 min-w-0 shrink-0",children:e.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[e.jsx("div",{className:"w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-sky-600 to-blue-500 text-white flex items-center justify-center font-bold text-base sm:text-lg clay-button-shadow select-none shrink-0",children:"国"}),e.jsx("h1",{className:"text-base sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap",children:"国际金融"})]})}),e.jsx("div",{className:"flex-1 max-w-xs lg:max-w-md hidden md:block relative",children:e.jsxs("div",{className:"relative",children:[e.jsx(Ke,{className:"w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500","aria-hidden":"true"}),e.jsx("input",{ref:z,type:"text",name:"globalSearch","aria-label":"搜索题目或关键词",autoComplete:"off",value:t,onChange:k=>r(k.target.value),placeholder:"搜索题目或关键词…",className:"w-full pl-10 pr-9 py-1.5 text-sm rounded-xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/60 focus:border-sky-500 transition-colors clay-inset-groove"}),t&&e.jsx("button",{onClick:()=>r(""),"aria-label":"清空搜索",className:"absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200",children:e.jsx(We,{className:"w-3.5 h-3.5","aria-hidden":"true"})})]})}),e.jsxs("div",{className:"flex items-center gap-1.5 sm:gap-3 shrink-0",children:[e.jsx("button",{onClick:()=>{W(k=>!k),requestAnimationFrame(()=>{var k;return(k=T.current)==null?void 0:k.focus()})},"aria-label":"搜索题目","aria-expanded":X,className:"md:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/60 dark:border-slate-700/60 clay-button-shadow clay-squash",children:e.jsx(Ke,{className:"w-4 h-4","aria-hidden":"true"})}),e.jsxs("div",{className:"hidden sm:block relative",ref:g,children:[e.jsxs("div",{className:"flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/60 dark:border-slate-700/60 text-xs font-mono font-medium clay-badge-shadow",children:[e.jsxs("button",{onClick:()=>C(!x),"aria-label":"切换计时模式","aria-expanded":x,"aria-haspopup":"menu",className:"flex items-center gap-1.5 text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors",children:[e.jsx(Ut,{className:"w-3.5 h-3.5 text-sky-500","aria-hidden":"true"}),e.jsx("span",{className:"tabular-nums",children:$(u==="stopwatch"?c:s)})]}),e.jsx("button",{onClick:()=>w(!d),"aria-label":d?"暂停计时":"开始计时",className:"p-1 text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400",children:d?e.jsx(Kt,{className:"w-3.5 h-3.5","aria-hidden":"true"}):e.jsx(qt,{className:"w-3.5 h-3.5","aria-hidden":"true"})}),e.jsx("button",{onClick:Z,"aria-label":"重置计时",className:"p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200",children:e.jsx(Ht,{className:"w-3 h-3","aria-hidden":"true"})})]}),x&&e.jsxs("div",{className:"absolute right-0 mt-2 w-48 p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl z-50 text-xs",children:[e.jsx("div",{className:"font-semibold text-slate-700 dark:text-slate-300 mb-1.5 px-2",children:"计时模式"}),e.jsx("button",{onClick:()=>{i("stopwatch"),w(!1),n(0),C(!1)},className:`w-full text-left px-2 py-1.5 rounded-lg transition-colors ${u==="stopwatch"?"bg-sky-500/10 text-sky-600 dark:text-sky-400 font-medium":"hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400"}`,children:"正向计时"}),e.jsx("button",{onClick:()=>{i("pomodoro"),w(!1),h(1500),C(!1)},className:`w-full text-left px-2 py-1.5 rounded-lg transition-colors ${u==="pomodoro"&&s===1500?"bg-sky-500/10 text-sky-600 dark:text-sky-400 font-medium":"hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400"}`,children:"番茄钟 25m"}),e.jsx("button",{onClick:()=>{i("pomodoro"),w(!1),h(2700),C(!1)},className:`w-full text-left px-2 py-1.5 rounded-lg transition-colors ${u==="pomodoro"&&s===2700?"bg-sky-500/10 text-sky-600 dark:text-sky-400 font-medium":"hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400"}`,children:"长专注 45m"})]})]}),e.jsx("button",{onClick:p,"aria-label":"跨设备同步与数据备份",className:"p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/60 dark:border-slate-700/60 hover:bg-slate-200/60 dark:hover:bg-slate-700/60 clay-button-shadow clay-squash",children:e.jsx(Gt,{className:"w-4 h-4","aria-hidden":"true"})}),(f||D||N)&&e.jsxs("div",{className:"relative",ref:j,children:[e.jsx("button",{type:"button",onClick:()=>F(k=>!k),"aria-label":"纸张与字体设置","aria-expanded":R,"aria-haspopup":"menu",className:`p-2 rounded-xl border clay-button-shadow clay-squash transition-colors cursor-pointer ${R?"bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-700":"text-slate-600 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 bg-slate-100/90 dark:bg-slate-800/90 border-slate-200/60 dark:border-slate-700/60 hover:bg-slate-200/60 dark:hover:bg-slate-700/60"}`,children:e.jsx(Jt,{className:"w-4 h-4","aria-hidden":"true"})}),R&&e.jsxs("div",{role:"menu","aria-label":"纸张质感与阅读字体",className:"absolute right-0 mt-2 w-[calc(100vw-1.5rem)] max-w-80 sm:w-80 p-3.5 rounded-2xl bg-white dark:bg-[#151b26] border border-slate-200 dark:border-slate-700 shadow-2xl z-50 space-y-3.5 overscroll-contain",children:[f&&e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"text-[11px] font-bold text-slate-500 dark:text-slate-400",children:"纸张质感 (7)"}),e.jsx("div",{className:"grid grid-cols-2 gap-1.5",children:gn.map(k=>{const v=E===k.id;return e.jsxs("button",{type:"button",role:"menuitemradio","aria-checked":v,onClick:()=>f(k.id),className:`flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer text-left ${v?"border-sky-500 bg-sky-50/70 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300":"border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70"}`,children:[e.jsx("span",{className:"w-4 h-4 rounded-md border border-black/15 dark:border-white/20 shrink-0",style:{backgroundColor:q?k.darkSwatch:k.swatch,backgroundImage:k.previewPattern},"aria-hidden":"true"}),e.jsx("span",{className:"truncate",children:k.name})]},k.id)})})]}),D&&e.jsxs("div",{className:"space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800",children:[e.jsx("div",{className:"text-[11px] font-bold text-slate-500 dark:text-slate-400",children:"阅读字体 (7)"}),e.jsx("div",{className:"grid grid-cols-2 gap-1.5",children:In.map(k=>{const v=P===k.id;return e.jsx("button",{type:"button",role:"menuitemradio","aria-checked":v,onClick:()=>D(k.id),style:{fontFamily:k.previewFont},className:`px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer text-left truncate ${v?"border-sky-500 bg-sky-50/70 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300":"border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70"}`,children:k.name},k.id)})})]}),N&&e.jsxs("div",{className:"space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800",children:[e.jsx("div",{className:"text-[11px] font-bold text-slate-500 dark:text-slate-400",children:"正文字号"}),e.jsxs("div",{className:"grid grid-cols-3 gap-1.5",children:[e.jsx("button",{type:"button",onClick:()=>N(Math.max(13,B-1)),disabled:B<=13,"aria-label":"减小字号",className:"py-1.5 rounded-xl text-xs font-bold border border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70 disabled:opacity-40 transition-colors cursor-pointer",children:"A-"}),e.jsxs("button",{type:"button",onClick:()=>N(16),"aria-label":"恢复默认字号 16px","aria-live":"polite",className:"py-1.5 rounded-xl text-xs font-semibold border border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors cursor-pointer tabular-nums",children:["A ",B,"px"]}),e.jsx("button",{type:"button",onClick:()=>N(Math.min(22,B+1)),disabled:B>=22,"aria-label":"增大字号",className:"py-1.5 rounded-xl text-xs font-bold border border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70 disabled:opacity-40 transition-colors cursor-pointer",children:"A+"})]})]})]})]}),e.jsx("button",{onClick:L,"aria-label":q?"切换至明亮模式":"切换至暗黑模式",className:"p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-amber-500 dark:hover:text-amber-400 bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/60 dark:border-slate-700/60 hover:bg-slate-200/60 dark:hover:bg-slate-700/60 clay-button-shadow clay-squash",children:q?e.jsx(Yt,{className:"w-4 h-4","aria-hidden":"true"}):e.jsx(Wt,{className:"w-4 h-4","aria-hidden":"true"})}),S&&e.jsx("button",{onClick:S,"aria-label":_?"展开右侧栏":"折叠右侧栏",className:"hidden lg:inline-flex p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/60 dark:border-slate-700/60 hover:bg-slate-200/60 dark:hover:bg-slate-700/60 clay-button-shadow clay-squash transition-colors cursor-pointer",children:_?e.jsx(nt,{className:"w-4 h-4","aria-hidden":"true"}):e.jsx(bt,{className:"w-4 h-4","aria-hidden":"true"})}),m&&e.jsx("button",{onClick:m,"aria-label":"打开题号矩阵与大纲",className:"lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/60 dark:border-slate-700/60 hover:bg-slate-200/60 dark:hover:bg-slate-700/60 clay-button-shadow clay-squash",children:e.jsx(nt,{className:"w-4 h-4","aria-hidden":"true"})})]})]}),X&&e.jsx("div",{className:"sm:hidden px-4 pb-3",children:e.jsxs("div",{className:"relative",children:[e.jsx(Ke,{className:"w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500","aria-hidden":"true"}),e.jsx("input",{ref:T,type:"text",name:"mobileGlobalSearch","aria-label":"搜索题目或关键词",autoComplete:"off",value:t,onChange:k=>r(k.target.value),placeholder:"搜索题目或关键词…",className:"w-full pl-10 pr-9 py-2 text-sm rounded-xl bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/60 focus:border-sky-500 clay-inset-groove"}),t&&e.jsx("button",{onClick:()=>r(""),"aria-label":"清空搜索",className:"absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200",children:e.jsx(We,{className:"w-4 h-4","aria-hidden":"true"})})]})})]})},Cn=({currentMode:t,onSelectMode:r,chapters:p,selectedChapterId:y,onSelectChapter:m,memorizedList:I,recitationQuestions:l,homeworkCompleted:_,homeworkQuestions:S,className:E="",onCloseMobile:f,isCollapsed:P=!1,onToggleCollapse:D,onQuickFilter:B,activeQuickFilter:N=null})=>{const q=[{id:"recitation",name:"全书速记",icon:Ze,color:"text-blue-600 dark:text-blue-400"},{id:"homework",name:"平时作业本",icon:Vt,color:"text-emerald-600 dark:text-emerald-400"},{id:"practice",name:"题型专项",icon:rt,color:"text-indigo-600 dark:text-indigo-400"},{id:"mock-exam",name:"期末模考",icon:Zt,color:"text-amber-600 dark:text-amber-400"}],K=u=>{if(t==="homework"){const i=S.filter(h=>h.chapterId===u),c=i.length,n=i.filter(h=>_.includes(h.id)).length,s=c>0?Math.round(n/c*100):0;return{completed:n,total:c,pct:s}}else{const i=l.filter(h=>h.chapterId===u),c=i.length,n=i.filter(h=>I.includes(h.id)).length,s=c>0?Math.round(n/c*100):0;return{completed:n,total:c,pct:s}}},L=u=>["🏛️","⚖️","📑","🏦","📈","💳","🎯","🛠️","🔄","🛡️","🔍"][u-1]||"📌";if(P){const u=t==="homework",i=u?_.length:I.length,c=u?S.length:l.length,n=Math.max(0,c-i);return e.jsxs("aside",{className:`w-11 sm:w-12 flex-shrink-0 flex flex-col items-center h-[calc(100dvh-3.5rem)] sticky top-14 border-r paper-chrome-surface backdrop-blur-md pt-2 pb-4 px-1 gap-2.5 transition-colors duration-200 ${E}`,children:[D&&e.jsx("button",{type:"button",onClick:D,"aria-label":"展开左侧导航栏",className:"w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center text-stone-600 dark:text-stone-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-stone-200/60 dark:hover:bg-stone-800/70 transition-colors cursor-pointer",children:e.jsx(Xt,{className:"w-4 h-4 sm:w-[18px] sm:h-[18px]"})}),e.jsx("div",{className:"w-6 h-px bg-[var(--paper-border)]"}),e.jsx("div",{className:"flex flex-col gap-2",children:q.map(s=>{const h=s.icon,d=t===s.id;return e.jsx("button",{onClick:()=>r(s.id),"aria-label":s.name,title:s.name,className:`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center transition-all cursor-pointer ${d?"bg-blue-600 text-white shadow-md shadow-blue-500/25":"text-stone-600 dark:text-stone-400 hover:bg-stone-200/60 dark:hover:bg-stone-800/70"}`,children:e.jsx(h,{className:`w-4 h-4 sm:w-[18px] sm:h-[18px] ${d?"text-white":s.color}`})},s.id)})}),e.jsx("div",{className:"w-6 h-px bg-[var(--paper-border)] my-0.5"}),e.jsxs("div",{className:"flex flex-col items-center gap-3",children:[e.jsxs("button",{type:"button",onClick:()=>B==null?void 0:B("pending"),"aria-label":u?`筛选未做 (${n} 题)`:`筛选未背 (${n} 题)`,"aria-pressed":N==="pending",title:u?`未做 ${n} 题`:`未背 ${n} 题`,className:`relative w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${N==="pending"?"bg-rose-500/15 text-rose-600 dark:text-rose-400 ring-1 ring-rose-400/60":"text-stone-500 dark:text-stone-400 hover:bg-stone-200/60 dark:hover:bg-stone-800/70"}`,children:[e.jsx(_t,{className:"w-4 h-4"}),e.jsx("span",{className:"absolute -top-1 -right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center tabular-nums",children:n})]}),e.jsxs("button",{type:"button",onClick:()=>B==null?void 0:B("done"),"aria-label":u?`筛选已做 (${i} 题)`:`筛选已背 (${i} 题)`,"aria-pressed":N==="done",title:u?`已做 ${i} 题`:`已背 ${i} 题`,className:`relative w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${N==="done"?"bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 ring-1 ring-emerald-500/60":"text-stone-500 dark:text-stone-400 hover:bg-stone-200/60 dark:hover:bg-stone-800/70"}`,children:[e.jsx(Qt,{className:"w-4 h-4"}),e.jsx("span",{className:"absolute -top-1 -right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-emerald-600 text-white text-[9px] font-bold flex items-center justify-center tabular-nums",children:i})]})]})]})}return e.jsxs("aside",{className:`w-76 lg:w-80 flex-shrink-0 flex flex-col h-[calc(100dvh-3.5rem)] sticky top-14 border-r paper-chrome-surface backdrop-blur-md p-4 overflow-y-auto overscroll-contain gap-5 transition-colors duration-200 ${E}`,children:[e.jsxs("div",{className:"flex items-center justify-between px-1 pb-2 border-b border-[var(--paper-border)]",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(rt,{className:"w-4 h-4 text-amber-700 dark:text-amber-400"}),e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400",children:"目录"})]}),D&&e.jsx("button",{type:"button",onClick:D,"aria-label":"折叠左侧导航栏",className:"inline-flex p-1.5 rounded-lg text-stone-500 dark:text-stone-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-stone-200/60 dark:hover:bg-stone-800/70 transition-colors cursor-pointer",children:e.jsx(en,{className:"w-4 h-4"})})]}),e.jsx("div",{className:"flex flex-col",children:e.jsx("div",{className:"flex flex-col",children:q.map(u=>{const i=u.icon,c=t===u.id;return e.jsx("button",{onClick:()=>{r(u.id),f&&f()},className:`flex items-center justify-between px-3 py-2.5 text-xs sm:text-sm font-semibold border-b border-dashed border-stone-300/70 dark:border-stone-800 border-l-2 transition-colors cursor-pointer ${c?"border-l-amber-600 dark:border-l-amber-400 bg-amber-500/10 text-stone-900 dark:text-amber-100 font-bold":"border-l-transparent text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200 hover:bg-stone-200/40 dark:hover:bg-stone-800/40"}`,children:e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx(i,{className:`w-4 h-4 ${c?"text-amber-700 dark:text-amber-400":u.color}`}),e.jsx("span",{children:u.name})]})},u.id)})})}),e.jsxs("div",{className:"flex flex-col gap-2 flex-1 min-h-0",children:[e.jsxs("div",{className:"flex items-center justify-between px-1",children:[e.jsxs("span",{className:"text-[11px] font-semibold text-stone-600 dark:text-stone-400",children:["章节 (",p.length,")"]}),e.jsx("button",{onClick:()=>m(null),className:`text-xs font-semibold transition-colors cursor-pointer ${y===null?"text-amber-700 dark:text-amber-400 font-bold":"text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200"}`,children:"全部章节"})]}),e.jsx("div",{className:"flex flex-col overflow-y-auto overscroll-contain pr-0.5",children:p.map(u=>{const i=y===u.id,c=K(u.id),n=u.title.replace(/^第[一二三四五六七八九十0-9]+章\s*/,"");return e.jsxs("button",{onClick:()=>{m(i?null:u.id),f&&f()},className:`text-left px-2.5 py-2.5 border-b border-dashed border-stone-300/70 dark:border-stone-800/90 border-l-2 transition-colors flex flex-col gap-1.5 text-xs cursor-pointer ${i?"border-l-amber-600 dark:border-l-amber-400 bg-amber-500/10 font-semibold text-stone-900 dark:text-amber-100":"border-l-transparent text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200 hover:bg-stone-200/40 dark:hover:bg-stone-800/40"}`,children:[e.jsxs("div",{className:"flex items-center justify-between gap-1.5 w-full",children:[e.jsxs("div",{className:"flex items-center gap-2 truncate",children:[e.jsx("span",{className:"text-sm shrink-0",children:L(u.id)}),e.jsxs("span",{className:"truncate font-semibold",children:["第",u.id,"章 ",n]})]}),e.jsxs("span",{className:`text-[11px] font-mono font-bold flex-shrink-0 tabular-nums ${c.pct===100?"text-emerald-700 dark:text-emerald-400":"text-stone-600 dark:text-stone-400"}`,children:[c.completed,"/",c.total]})]}),e.jsx("div",{className:"w-full h-1 rounded-full bg-stone-300/70 dark:bg-stone-800 overflow-hidden",children:e.jsx("div",{className:`h-full rounded-full transition-colors duration-300 ${c.pct===100?"bg-emerald-500":c.pct>0?"bg-amber-600 dark:bg-amber-500":"bg-transparent"}`,style:{width:`${c.pct}%`}})})]},u.id)})})]})]})},kn={1:["国际收支","BOP","居民与非居民","经济交易"],2:["流量","经济交易","居民","非居民","系统记录"],3:["经济指示器","贸易政策依据","对外经济交易"],4:["国际收支平衡表","复式记账","权责发生制","借方与贷方","BPM6"],5:["经常账户","资本账户","金融账户","直接投资","BPM6与BPM5"],6:["综合差额","基本差额","自主性交易","补偿性交易","国民收入恒等式"],7:["自主性交易标准","周期性失衡","收入性失衡","货币性失衡","结构性失衡"],8:["持续逆差影响","持续顺差影响","货币危机","通货膨胀","贸易摩擦"],9:["浮动汇率制","自动调节机制","本币贬值","本币升值"],10:["外汇缓冲政策","财政政策","贴现政策","存款准备金率","公开市场业务","汇率政策","直接管制"],11:["重商主义","黄金输送点","弹性分析","吸收分析法","货币分析法"],12:["货币分析法","M^d=Pf(Y,i)","R=M^d-D","货币现象","货币供给政策"],13:["弹性分析理论","马歇尔-勒纳条件","|Ex+Em|>1","J曲线效应"],14:["美元报价法","单位元法","单位镑法","银行间外汇交易"],15:["基本汇率","套算汇率","交叉汇率","关键货币"],16:["买入汇率","卖出汇率","中间汇率","现钞价","双向报价","点"],17:["即期汇率","远期汇率","升水","贴水","平价","远期差价"],18:["固定汇率","浮动汇率","官方汇率","市场汇率","单一汇率","复汇率","开盘汇率","收盘汇率"],19:["名义汇率","实际汇率","有效汇率","加权平均","BIS"],20:["铸币平价","黄金输送点","纸币购买力","购买力平价"],21:["相对通货膨胀率","国际收支","相对利率","经济增长率","汇率政策","外汇投机","心理预期","外汇干预"],22:["贸易收支","外汇储备","国际资本流动","对外债务","物价水平","资源配置"],23:["市场预测法","随机游走","无偏估计","基础因素预测法","一元回归","多元回归"],24:["预测评估","误差率","预测调整","随机游走","实务预测"],25:["汇率超调","Overshooting","价格粘性","货币扩张"],26:["购买力平价","PPP","卡塞尔","一价定律","绝对购买力平价","相对购买力平价","汇率传递","巨无霸指数"],27:["利率平价","CIP","凯恩斯","抛补套利","升水","贴水","交叉汇率"],28:["资产市场说","弹性价格货币分析法","黏性价格货币分析法","资产组合平衡分析法","蒙代尔-弗莱明模型","固定汇率制","浮动汇率制"],29:["货币局制度","联系汇率制度","USD1=HK$7.8","100%外汇储备","投机攻击"],30:["美元化","法定货币","货币同盟","汇率制度"],31:["外汇管制","经常账户管制","金融账户管制","汇率管制"],32:["数量管制","价格管制","外汇平准基金","复汇率制","寻租行为"],33:["货币自由兑换","第八条款国","自由兑换条件","汇率操纵"],34:["人民币汇率","双重汇率","汇率并轨","1994年汇改","2005年7.21汇改"],35:["8.11汇改","中间价报价机制","参考一篮子货币","参考收盘价"],36:["货币国际化","交易媒介","计价单位","价值储藏","区域化"],37:["人民币国际化","货币错配","广义铸币税","宏观调控难度","反洗钱"],38:["外汇市场","交易时区","24小时运转"],39:["日均交易额","交易中心","货币对份额"],40:["即期外汇交易","T+2","价值抵偿原则"],41:["远期外汇交易","期汇交易","套期保值","外汇投机"],42:["直接套汇","间接套汇","三角套汇","交叉汇率"],43:["掉期交易","外汇头寸","保值"],44:["套利交易","抛补套利","掉期率","利差"],45:["外汇期货","标准化合约","清算所","空头套期保值"],46:["外汇期权","看涨期权","看跌期权","跨式期权"],47:["货币互换","利率互换","比较优势","本金互换"],48:["会计风险","交易风险","经济风险","外汇风险构成因素"],49:["本币计价法","软硬货币结合","平衡法","提前或拖延收付"],50:["加价保值","压价保值","一篮子货币保值法"],51:["BSI法","应收账款保值","借贷即期投资"],52:["交易风险估计","标准差","相关系数","外汇风险管理程序"],53:["投资总收益率","汇率收益","资产增值收益"],54:["外汇储备规模","国家外汇管理局","新闻导入"],55:["国际储备","官方储备","可得性","流动性","普遍接受性"],56:["国际清偿力","无条件国际清偿力","有条件国际清偿力","借入储备"],57:["国际储备来源","国际收支盈余","调节本币汇率","信用保证"],58:["黄金储备","黄金非货币化","储备头寸","特别提款权"],59:["外汇储备","储备货币条件","特里芬难题","COFER"],60:["普通提款权","储备头寸","份额公式","信用档"],61:["特别提款权","SDR","纸黄金","货币篮子权重"],62:["国际储备管理","储备供给因素","储备需求因素"],63:["规模管理","适度规模","机会成本","支付危机"],64:["适度规模确定方法","经济增长率区间法","合理储备区间"],65:["相关因素比例法","外汇平准基金","超额储备测算"],66:["拇指法则","特里芬比率","IMF客观指标"],67:["结构管理","安全性流动性盈利性","主权财富基金","币种结构"],68:["均值-方差模型","一级储备","二级储备","三级储备"],69:["我国国际储备","黄金储备政策","外汇储备演变"],70:["外汇储备规模比较","全球外汇储备","亚洲经济体"],71:["保值增值","中央汇金","中投公司","丝路基金","10+3储备库"],72:["总量管理","管理策略","适度规模"],73:["国际资本流动","金融账户","资本流出","资本流入"],74:["长期资本流动","国际直接投资","FDI","经营管理权"],75:["国际证券投资","外国债券","欧洲债券","存托凭证"],76:["国际贷款","政府贷款","国际金融机构贷款","国际银行贷款","出口信贷"],77:["短期资本流动","资本外逃","保值性资本流动","投机性资本流动"],78:["金融危机","货币危机","银行危机","系统性金融危机","债务危机"],79:["投机性冲击","国际游资","热钱","Hot Money"],80:["立体投机策略","对冲基金","利率互换","空头股指期货"],81:["次贷危机","次级抵押贷款","MBS","CDO"],82:["亚洲金融危机","美国次贷危机","欧洲债务危机","金融监管"],83:["外债定义","契约性偿还义务","外债种类","硬贷款","软贷款"],84:["外债衡量指标","债务率","负债率","偿债率","短期债务比率"],85:["国际货币体系","国际储备资产","汇率制度安排","国际收支调节机制"],86:["金本位制","自由铸造","布雷顿森林协定","怀特计划","牙买加体系"],87:["布雷顿森林体系","双挂钩","可调整钉住汇率","IMF","国际清偿力"],88:["欧洲货币体系","ECU","双重中心汇率制","±1.125%","欧洲货币基金"],89:["最优货币区","货币政策独立性","不对称冲击","搭便车问题","经济一体化"],90:["安提瓜岛","离岸金融中心","避税港型","银行保密性"],91:["伦敦","纽约","苏黎世","国际贸易","清算清偿系统"],92:["交易主体","在岸金融市场","离岸金融市场","货币市场","资本市场"],93:["形成条件","政局稳定","外汇管制","金融制度","专业队伍"],94:["投资组合分散化","系统性风险","外汇风险","最优国际投资组合","真实收益率"],95:["国际资本市场","长期资金市场","股票市场","债券市场","长期信贷市场"],96:["国际股票市场","NASDAQ","纽约证券交易所","场外交易市场"],97:["欧洲货币市场","离岸金融市场","欧洲货币","非居民交易","欧洲美元"],98:["离岸金融中心","伦敦","巴林","东京香港新加坡","加勒比海群"],99:["欧洲债券","一体型","分离型","簿记型","亚洲货币市场"],100:["金融创新","狭义金融创新","广义金融创新"],101:["票据发行便利","NIFs","循环发行","包销承诺","期限错配"],102:["远期利率协议","FRA","协议利率","参考利率","LIBOR","3×6","场外交易"],103:["FRA案例","3×6","利率保值","资金流向"],104:["存托凭证","ADR","GDR","CDR","中概股"],105:["ETF","SPDR","盈富基金","上证50ETF","指数基金"],106:["双重交易机制","实物申赎","ETF套利","IOPV","SPY"],107:["中国平安","富通集团","ICSID","海外投资风险"],108:["美国金融危机","次级贷款","MBS","CDO","CDS","LIBOR","多层证券化"]},Sn=["Overshooting","2005年7.21汇改","M^d=Pf(Y,i)","USD1=HK$7.8","BPM6与BPM5","Hot Money","|Ex+Em|>1","安全性流动性盈利性","弹性价格货币分析法","蒙代尔-弗莱明模型","资产组合平衡分析法","黏性价格货币分析法","100%外汇储备","一篮子货币保值法","国际收支调节机制","国际金融机构贷款","外汇储备规模比较","外汇风险构成因素","外汇风险管理程序","无条件国际清偿力","最优国际投资组合","有条件国际清偿力","经济增长率区间法","适度规模确定方法","马歇尔-勒纳条件","10+3储备库","1994年汇改","IMF客观指标","R=M^d-D","±1.125%","上证50ETF","东京香港新加坡","中间价报价机制","保值性资本流动","参考一篮子货币","双重中心汇率制","可调整钉住汇率","国家外汇管理局","国民收入恒等式","国际收支平衡表","均值-方差模型","基础因素预测法","契约性偿还义务","布雷顿森林体系","布雷顿森林协定","投机性资本流动","投资组合分散化","提前或拖延收付","相关因素比例法","相对购买力平价","相对通货膨胀率","系统性金融危机","纽约证券交易所","绝对购买力平价","自主性交易标准","货币政策独立性","银行间外汇交易","24小时运转","8.11汇改","NASDAQ","主权财富基金","亚洲货币市场","亚洲金融危机","交易风险估计","人民币国际化","价值抵偿原则","借贷即期投资","储备供给因素","储备货币条件","储备需求因素","全球外汇储备","公开市场业务","即期外汇交易","双重交易机制","合理储备区间","国际储备来源","国际储备管理","国际储备资产","国际收支盈余","国际直接投资","国际股票市场","国际证券投资","国际货币体系","国际资本市场","国际资本流动","国际银行贷款","在岸金融市场","场外交易市场","外债衡量指标","外汇储备演变","外汇储备规模","外汇平准基金","外汇缓冲政策","存款准备金率","宏观调控难度","对外经济交易","居民与非居民","广义金融创新","应收账款保值","弹性分析理论","我国国际储备","投资总收益率","持续逆差影响","持续顺差影响","次级抵押贷款","欧洲债务危机","欧洲货币体系","欧洲货币基金","欧洲货币市场","汇率制度安排","海外投资风险","清算清偿系统","狭义金融创新","短期债务比率","短期资本流动","票据发行便利","离岸金融中心","离岸金融市场","空头套期保值","空头股指期货","立体投机策略","经常账户管制","美国次贷危机","美国金融危机","联系汇率制度","自动调节机制","自由兑换条件","调节本币汇率","货币供给政策","货币篮子权重","货币自由兑换","贸易政策依据","资产增值收益","超额储备测算","软硬货币结合","远期利率协议","远期外汇交易","金融账户管制","长期信贷市场","长期资本流动","长期资金市场","黄金储备政策","黄金非货币化","COFER","ETF套利","FRA案例","ICSID","J曲线效应","LIBOR","不对称冲击","亚洲经济体","人民币汇率","借方与贷方","加勒比海群","参考收盘价","吸收分析法","周期性失衡","固定汇率制","国际清偿力","多层证券化","巨无霸指数","市场预测法","广义铸币税","投机性冲击","搭便车问题","收入性失衡","日均交易额","普通提款权","普遍接受性","最优货币区","本币计价法","权责发生制","标准化合约","浮动汇率制","牙买加体系","特别提款权","特里芬比率","特里芬难题","真实收益率","第八条款国","系统性风险","纸币购买力","经济一体化","经济增长率","经济指示器","经营管理权","结构性失衡","美元报价法","自主性交易","补偿性交易","货币分析法","货币国际化","货币对份额","货币局制度","货币性失衡","购买力平价","资产市场说","银行保密性","非居民交易","黄金输送点","BPM6","BSI法","IOPV","NIFs","SPDR","一价定律","一元回归","一级储备","三级储备","三角套汇","专业队伍","丝路基金","中国平安","中央汇金","中投公司","中间汇率","买入汇率","二级储备","交叉汇率","交易中心","交易主体","交易媒介","交易时区","交易风险","价值储藏","价格管制","价格粘性","份额公式","会计风险","保值增值","信用保证","借入储备","债券市场","债务危机","储备头寸","关键货币","出口信贷","利率互换","利率保值","利率平价","加价保值","加权平均","包销承诺","协议利率","单一汇率","单位元法","单位镑法","卖出汇率","即期汇率","压价保值","参考利率","双向报价","双重汇率","名义汇率","固定汇率","国际储备","国际收支","国际游资","国际贷款","国际贸易","场外交易","基本差额","基本汇率","复式记账","复汇率制","外债定义","外债种类","外国债券","外汇储备","外汇头寸","外汇市场","外汇干预","外汇投机","外汇期权","外汇期货","外汇管制","外汇风险","多元回归","套利交易","套期保值","套算汇率","存托凭证","安提瓜岛","官方储备","官方汇率","实务预测","实物申赎","实际汇率","富通集团","对冲基金","对外债务","寻租行为","币种结构","市场汇率","开盘汇率","弹性分析","形成条件","循环发行","心理预期","怀特计划","总量管理","投机攻击","抛补套利","拇指法则","指数基金","掉期交易","支付危机","收盘汇率","政局稳定","政府贷款","数量管制","新闻导入","无偏估计","有效汇率","期汇交易","期限错配","本币升值","本币贬值","本金互换","机会成本","次级贷款","次贷危机","欧洲债券","欧洲美元","欧洲货币","比较优势","汇率传递","汇率制度","汇率并轨","汇率操纵","汇率收益","汇率政策","汇率管制","汇率超调","法定货币","浮动汇率","物价水平","盈富基金","直接套汇","直接投资","直接管制","相关系数","相对利率","看涨期权","看跌期权","管理策略","系统记录","经常账户","经济交易","经济风险","结构管理","综合差额","股票市场","自由铸造","规模管理","计价单位","财政政策","货币互换","货币危机","货币同盟","货币市场","货币扩张","货币现象","货币错配","贴现政策","贸易摩擦","贸易收支","资本外逃","资本市场","资本流入","资本流出","资本账户","资源配置","资金流向","跨式期权","远期差价","远期汇率","适度规模","通货膨胀","避税港型","重商主义","金本位制","金融创新","金融制度","金融危机","金融监管","金融账户","银行危机","铸币平价","间接套汇","随机游走","预测评估","预测调整","黄金储备","3×6","ADR","BIS","BOP","CDO","CDR","CDS","CIP","ECU","ETF","FDI","FRA","GDR","IMF","MBS","PPP","SDR","SPY","T+2","一体型","中概股","信用档","债务率","偿债率","凯恩斯","分离型","区域化","卡塞尔","双挂钩","反洗钱","可得性","复汇率","平衡法","掉期率","标准差","流动性","清算所","现钞价","硬贷款","簿记型","纸黄金","美元化","苏黎世","误差率","负债率","软贷款","非居民","伦敦","保值","利差","升水","居民","巴林","平价","流量","热钱","纽约","贴水","点"],It=Sn,wn=It.slice().sort((t,r)=>r.length-t.length).map(t=>t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")),Tn=new RegExp(`(${wn.join("|")})`,"g"),et=({content:t,keywords:r,maskKeywords:p=!1,maskHeadings:y=!1,onToggleClozeAll:m=!1})=>{const[I,l]=o.useState(new Set),[_,S]=o.useState(new Set),E=pe.useMemo(()=>r&&r.length>0?r.slice().sort((i,c)=>c.length-i.length):It,[r]),f=pe.useMemo(()=>{if(r&&r.length>0){const i=E.map(c=>c.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"));return new RegExp(`(${i.join("|")})`,"g")}return Tn},[E,r]);pe.useEffect(()=>{p||l(new Set)},[p,t]),pe.useEffect(()=>{S(new Set)},[y,t]);const P=(i,c)=>{c.stopPropagation(),S(n=>{const s=new Set(n);return s.has(i)?s.delete(i):s.add(i),s})},D=(i,c)=>y&&!_.has(c)?e.jsx("h4",{className:"font-extrabold text-[1.06em] text-emerald-600 dark:text-emerald-400 tracking-wide",children:e.jsxs("span",{role:"button",tabIndex:0,"aria-label":"点击显露要点标题","aria-pressed":!1,onClick:s=>P(c,s),onKeyDown:s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),P(c,s))},className:"inline-flex items-center justify-center relative px-2 py-0.5 rounded cursor-pointer select-none transition-transform duration-150 hover:scale-[1.01] align-baseline",style:{background:"repeating-linear-gradient(135deg, rgba(167, 243, 208, 0.85) 0px, rgba(167, 243, 208, 0.85) 6px, rgba(209, 250, 229, 0.9) 6px, rgba(209, 250, 229, 0.9) 12px)",boxShadow:"inset 0 0 0 1px rgba(16, 185, 129, 0.35)"},children:[e.jsx("span",{className:"opacity-0 select-none pointer-events-none",children:i}),e.jsx("span",{className:"absolute inset-0 flex items-center justify-center text-xs text-emerald-700/80 font-bold pointer-events-none select-none tracking-widest",children:"···"})]})}):e.jsx("h4",{onClick:y?s=>P(c,s):void 0,className:`font-extrabold text-[1.06em] text-emerald-600 dark:text-emerald-400 tracking-wide ${y?"cursor-pointer":""}`,children:i});let B=0;const N=(i,c)=>{c.stopPropagation(),l(n=>{const s=new Set(n);return s.has(i)?s.delete(i):s.add(i),s})},q=(i,c)=>{(c.key==="Enter"||c.key===" ")&&(c.preventDefault(),N(i,c))},K=(i,c=!1,n="kw")=>i?i.split(f).map((h,d)=>{if(!h)return null;if(E.includes(h)){const x=B++,C=!p||m||I.has(x);return C?e.jsx("strong",{onClick:R=>p&&N(x,R),className:`font-semibold text-rose-600 dark:text-rose-400 transition-colors ${p?"cursor-pointer hover:opacity-75":""}`,children:h},`${n}-${d}`):e.jsxs("span",{role:"button",tabIndex:0,"aria-pressed":C,onClick:R=>N(x,R),onKeyDown:R=>q(x,R),className:"inline-flex items-center justify-center relative mx-1 px-1.5 py-0.5 rounded cursor-pointer select-none transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97] align-baseline shadow-xs",style:{background:"repeating-linear-gradient(135deg, rgba(254, 215, 170, 0.95) 0px, rgba(254, 215, 170, 0.95) 6px, rgba(251, 207, 232, 0.95) 6px, rgba(251, 207, 232, 0.95) 12px)",boxShadow:"0 1px 2px rgba(244, 63, 94, 0.15), inset 0 0 0 1px rgba(244, 114, 182, 0.35)",borderRadius:"3px",verticalAlign:"baseline"},children:[e.jsx("span",{className:"opacity-0 select-none pointer-events-none font-bold inline-block leading-normal",children:h}),e.jsx("span",{className:"absolute inset-0 flex items-center justify-center text-[10px] text-rose-400/80 font-bold pointer-events-none select-none tracking-widest",children:"···"})]},`${n}-${d}`)}return c?e.jsx("strong",{className:"font-bold text-slate-900 dark:text-slate-100",children:h},`${n}-${d}`):e.jsx("span",{children:h},`${n}-${d}`)}):null,L=i=>{const c=i.match(/\t*==(\d+)==/);let n=i,s=null;c?(n=i.replace(/\t*==(\d+)==/,""),s=c[1]):n=i.replace(/\t*==\d+==/g,"");const h=n.split(/(\*\*[^*]+\*\*)/g);return e.jsxs("span",{className:"leading-relaxed",children:[h.map((d,w)=>{if(d.startsWith("**")&&d.endsWith("**")&&d.length>=4){const C=d.slice(2,-2),R=h[w+1]||"";if(/^[：:]/.test(R)||C.endsWith("：")||C.endsWith(":"))return e.jsx("strong",{className:"font-bold text-indigo-700 dark:text-indigo-300",children:C},w);if(C.length<=15&&!C.includes("。")&&!C.includes("；")){const z=B++,T=!p||m||I.has(z);return T?e.jsx("strong",{onClick:g=>p&&N(z,g),className:`font-semibold text-rose-600 dark:text-rose-400 transition-colors ${p?"cursor-pointer hover:opacity-75":""}`,children:C},w):e.jsxs("span",{role:"button",tabIndex:0,"aria-pressed":T,onClick:g=>N(z,g),onKeyDown:g=>q(z,g),className:"inline-flex items-center justify-center relative mx-1 px-1.5 py-0.5 rounded cursor-pointer select-none transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97] align-baseline shadow-xs",style:{background:"repeating-linear-gradient(135deg, rgba(254, 215, 170, 0.95) 0px, rgba(254, 215, 170, 0.95) 6px, rgba(251, 207, 232, 0.95) 6px, rgba(251, 207, 232, 0.95) 12px)",boxShadow:"0 1px 2px rgba(244, 63, 94, 0.15), inset 0 0 0 1px rgba(244, 114, 182, 0.35)",borderRadius:"3px",verticalAlign:"baseline"},children:[e.jsx("span",{className:"opacity-0 select-none pointer-events-none font-bold inline-block leading-normal",children:C}),e.jsx("span",{className:"absolute inset-0 flex items-center justify-center text-[10px] text-rose-400/80 font-bold pointer-events-none select-none tracking-widest",children:"···"})]},w)}return e.jsx(pe.Fragment,{children:K(C,!0,`bold-${w}`)},w)}const x=d.split(/(\*[^*]+\*)/g);return e.jsx(pe.Fragment,{children:x.map((C,R)=>{if(C.startsWith("*")&&C.endsWith("*")&&C.length>=2){const F=C.slice(1,-1);return e.jsx("span",{className:"font-semibold text-slate-800 dark:text-slate-200",children:K(F,!1,`it-${w}-${R}`)},R)}return e.jsx(pe.Fragment,{children:K(C,!1,`txt-${w}-${R}`)},R)})},w)}),s&&e.jsxs("span",{className:"ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 border border-amber-200 dark:border-amber-800 select-none align-middle",children:["共 ",s," 点"]})]})},u=t.split(`
`);return e.jsx("div",{className:"space-y-2 text-slate-700 dark:text-slate-300",children:u.map((i,c)=>{const n=i.trim();if(!n)return null;const s=i.search(/\S|$/),h=s>=4||i.startsWith("    -"),w=!(s>=2&&s<4||i.startsWith("  -"))&&!h;let x=n;if(x.startsWith("- ")&&(x=x.slice(2)),/^(根据课件|根据教材)/.test(x)){const F=x.match(/\t*==(\d+)==/),X=F?F[1]:null,W=x.replace(/\t*==\d+==/g,"").replace(/\*\*([^*]+)\*\*/g,"$1").replace(/\*([^*]+)\*/g,"$1");return e.jsxs("div",{className:"text-[0.92em] text-slate-500 dark:text-slate-400 leading-relaxed mb-2.5",children:[e.jsx("span",{children:W}),X&&e.jsxs("span",{className:"ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 border border-amber-200 dark:border-amber-800 select-none align-middle",children:["共 ",X," 点"]})]},c)}const C=/[:：].+$/.test(x);if(!h&&C){const F=x.match(/^([（\(][一二三四五六七八九十0-9]+[）\)][^：:]{1,30}|\d+[\.、]\s*\*\*[^*]+\*\*|\d+[\.、]\s*[^：:]{1,30}|[一二三四五六七八九十]+[、.][^：:]{1,30}|\*[^*]+\*|[^*。；\n：:]{2,25})[：:]([\s\S]+)$/);if(F){const X=F[1].replace(/[:：]$/,"").replace(/\*\*([^*]+)\*\*/g,"$1").replace(/\*([^*]+)\*/g,"$1").replace(/^[*_]+|[*_]+$/g,"").trim(),z=F[2].trim().split(/[；;]\s*/).map(T=>T.trim()).filter(Boolean);return e.jsxs("div",{className:"mt-3.5 mb-1 pt-0.5 first:mt-0 first:pt-0 space-y-1",children:[D(X,c),e.jsx("div",{className:"space-y-1",children:z.map((T,g)=>e.jsxs("div",{className:"flex items-start gap-2 text-[1em] leading-relaxed pl-4 py-0.5 text-slate-800 dark:text-slate-200",children:[e.jsx("span",{className:"text-slate-400 mt-1 select-none text-xs font-mono shrink-0",children:"•"}),e.jsx("div",{className:"flex-1 min-w-0",children:L(T)})]},g))})]},c)}}if((/^[\\*]*[（\(][一二三四五六七八九十0-9]+[）\)][^。；\n]*[:：]?$/.test(x)||/^[\\*]*[一二三四五六七八九十]+[、.][^。；\n]*[:：]?$/.test(x)||/^\*[^*]+\*[:：]?$/.test(x)&&!x.includes("**")||/^\*\*[^*]+\*\*[:：]?$/.test(x)&&x.length<=40||/^\d+[\.、][^。；\n]{1,30}[:：]?$/.test(x)&&!x.includes("。")&&!x.includes("；"))&&!C){const F=x.replace(/[:：]$/,"").replace(/\*\*([^*]+)\*\*/g,"$1").replace(/\*([^*]+)\*/g,"$1").replace(/^[*_]+|[*_]+$/g,"").trim();return e.jsx("div",{className:"mt-4 mb-1 pt-1 first:mt-0 first:pt-0",children:D(F,c)},c)}return w?e.jsx("div",{className:"text-[1.02em] font-medium text-slate-800 dark:text-slate-200 leading-relaxed mb-2.5",children:L(x)},c):e.jsxs("div",{className:`flex items-start gap-2 text-[1em] leading-relaxed ${h?"pl-4 py-0.5 text-slate-700 dark:text-slate-300":"pl-1 py-0.5 text-slate-800 dark:text-slate-200"}`,children:[e.jsx("span",{className:"text-slate-400 mt-1 select-none text-xs font-mono shrink-0",children:"•"}),e.jsx("div",{className:"flex-1 min-w-0",children:L(x)})]},c)})})},vn=[{id:"sec-terms",title:"一、名词解释",meta:"5题 · 15分"},{id:"sec-fill",title:"二、填空题",meta:"15题 · 15分"},{id:"sec-choice",title:"三、单项选择题",meta:"15题 · 15分"},{id:"sec-tf",title:"四、判断改错题",meta:"15题 · 15分"},{id:"sec-short",title:"五、简答题",meta:"3题 · 20分"},{id:"sec-essay",title:"六、论述题",meta:"1题 · 20分"}],dt=({currentMode:t,recitationQuestions:r,currentRecitationQuestionId:p,onSelectRecitationQuestionId:y,memorizedList:m,starredList:I,homeworkQuestions:l,currentHomeworkQuestionId:_,onSelectHomeworkQuestionId:S,homeworkCompletedList:E,selectedHomeworkChapter:f,terminologyList:P,currentTermId:D,onSelectTermId:B,termMemorizedList:N,termStarredList:q=[],choiceMemorizedList:K=[],choiceStarredList:L=[],tfMemorizedList:u=[],tfStarredList:i=[],fillMemorizedList:c=[],fillStarredList:n=[],shortMemorizedList:s=[],shortStarredList:h=[],essayMemorizedList:d=[],essayStarredList:w=[],practiceTab:x="terms",choiceCount:C=40,tfCount:R=30,fillCount:F=40,shortCount:X=20,essayCount:W=6,currentChoiceIndex:z=0,onSelectChoiceIndex:T,currentTfIndex:g=0,onSelectTfIndex:j,currentFillIndex:$=0,onSelectFillIndex:Z,currentShortIndex:k=0,onSelectShortIndex:v,currentEssayIndex:V=0,onSelectEssayIndex:te,currentChapterId:he,currentSectionId:ie,currentQuestionText:Ce="",chapters:re=[],onSelectSection:ae,onJumpToPracticeTerm:ke,isCollapsed:Fe=!1,onToggleCollapse:me,className:ge=""})=>{const[ue,qe]=o.useState("matrix"),[le,xe]=o.useState(""),[Ae,He]=o.useState(null),Re=o.useMemo(()=>{const b=new Map,A=new Set(m);for(const Q of r){const U=`${Q.chapterId}:${Q.sectionId}`,J=b.get(U)||{total:0,memorized:0};J.total+=1,A.has(Q.id)&&(J.memorized+=1),b.set(U,J)}return b},[r,m]),Se=o.useMemo(()=>{const b=le.trim().toLowerCase(),A=Ce.toLowerCase();return(b?P.filter(U=>U.term.toLowerCase().includes(b)||U.definition.toLowerCase().includes(b)):P).map(U=>{const J=U.term.split(/[（(]/)[0].trim().toLowerCase(),Y=!!A&&(A.includes(U.term.toLowerCase())||J.length>=2&&A.includes(J));return{term:U,isRelated:Y}}).sort((U,J)=>U.isRelated!==J.isRelated?U.isRelated?-1:1:U.term.id-J.term.id)},[P,le,Ce]),ce=o.useMemo(()=>{if(t==="exam")return null;if(t==="recitation"){const J=new Set(m),Y=new Set(I);return{summaryLabel:"全书速记",progressText:`已背 ${m.length}/${r.length}`,showStarLegend:!0,cells:r.map(O=>({key:O.id,label:O.id,isCurr:p===O.id,isDone:J.has(O.id),isStar:Y.has(O.id),onClick:()=>y(O.id)}))}}if(t==="homework"){const J=new Set(E),Y=f?l.filter(O=>O.chapterId===f):l;return{summaryLabel:f?`第 ${f} 章作业`:"平时作业",progressText:`已做 ${E.length}/${l.length}`,showStarLegend:!1,cells:Y.map(O=>({key:O.id,label:O.id,isCurr:_===O.id,isDone:J.has(O.id),isStar:!1,onClick:()=>S(O.id)}))}}if(x==="terms"){const J=new Set(N),Y=new Set(q);return{summaryLabel:"名词解释",progressText:`已掌握 ${N.length}/${P.length}`,showStarLegend:!0,cells:P.map(O=>({key:O.id,label:O.id,isCurr:D===O.id,isDone:J.has(O.id),isStar:Y.has(O.id),onClick:()=>B(O.id)}))}}const A={fill:{label:"填空题",count:F,currentIdx:$,memorized:c,starred:n,onSelect:Z},choice:{label:"单选题",count:C,currentIdx:z,memorized:K,starred:L,onSelect:T},truefalse:{label:"判断改错",count:R,currentIdx:g,memorized:u,starred:i,onSelect:j},short:{label:"简答题",count:X,currentIdx:k,memorized:s,starred:h,onSelect:v},essay:{label:"论述题",count:W,currentIdx:V,memorized:d,starred:w,onSelect:te}}[x],Q=new Set(A.memorized),U=new Set(A.starred);return{summaryLabel:A.label,progressText:`已掌握 ${A.memorized.length}/${A.count}`,showStarLegend:!0,cells:Array.from({length:A.count},(J,Y)=>{const O=Y+1;return{key:O,label:O,isCurr:A.currentIdx===Y,isDone:Q.has(O),isStar:U.has(O),onClick:()=>{var ne;return(ne=A.onSelect)==null?void 0:ne.call(A,Y)}}})}},[t,r,p,y,m,I,l,_,S,E,f,x,P,D,B,N,q,F,$,c,n,Z,C,z,K,L,T,R,g,u,i,j,X,k,s,h,v,W,V,d,w,te]);if(Fe)return null;const Ge=b=>{const A=document.getElementById(b);A&&A.scrollIntoView({behavior:"smooth",block:"start"})};return e.jsxs("aside",{"aria-label":"辅助导航栏",className:`w-80 shrink-0 h-[calc(100vh-4rem)] sticky top-16 paper-chrome-surface border-l flex flex-col overflow-hidden text-stone-800 dark:text-stone-200 backdrop-blur-md transition-colors duration-200 ${ge}`,children:[e.jsxs("div",{className:"px-3 py-2.5 border-b border-[var(--paper-border)] flex items-center gap-2 shrink-0",children:[e.jsx("div",{role:"tablist","aria-label":"右侧栏视图",className:"flex-1 grid grid-cols-3 p-0.5 rounded-md bg-stone-200/70 dark:bg-stone-800/80",children:[{id:"matrix",label:"题号"},{id:"outline",label:"大纲"},{id:"terms",label:"名词"}].map(b=>{const A=ue===b.id;return e.jsx("button",{type:"button",role:"tab","aria-selected":A,onClick:()=>qe(b.id),className:`py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${A?"bg-[#fbf8f1] dark:bg-stone-900 text-stone-900 dark:text-amber-300 shadow-xs":"text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200"}`,children:b.label},b.id)})}),me&&e.jsx("button",{type:"button",onClick:me,"aria-label":"折叠右侧栏",className:"hidden lg:inline-flex w-8 h-8 rounded-md items-center justify-center text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200 hover:bg-stone-200/60 dark:hover:bg-stone-800 transition-colors cursor-pointer shrink-0",children:e.jsx(bt,{className:"w-4 h-4"})})]}),ue==="matrix"&&e.jsx("div",{role:"tabpanel",className:"flex-1 flex flex-col min-h-0 overflow-hidden",children:t==="exam"?e.jsxs("div",{className:"flex-1 overflow-y-auto overscroll-contain p-3.5 space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between pb-2 border-b border-stone-300/70 dark:border-stone-800",children:[e.jsxs("span",{className:"text-xs font-semibold text-stone-700 dark:text-stone-300 flex items-center gap-1.5",children:[e.jsx(_t,{className:"w-3.5 h-3.5 text-purple-600 dark:text-purple-400"}),e.jsx("span",{children:"试卷大题跳转"})]}),e.jsx("span",{className:"text-xs font-mono tabular-nums text-stone-500 dark:text-stone-400",children:"100分"})]}),e.jsx("div",{className:"divide-y divide-stone-200/80 dark:divide-stone-800/80",children:vn.map(b=>e.jsxs("button",{type:"button",onClick:()=>Ge(b.id),className:"w-full px-2 py-2.5 hover:bg-stone-200/50 dark:hover:bg-stone-800/50 flex items-center justify-between text-left transition-colors cursor-pointer",children:[e.jsx("span",{className:"text-xs font-semibold text-stone-800 dark:text-stone-200",children:b.title}),e.jsx("span",{className:"text-xs font-mono tabular-nums text-purple-600 dark:text-purple-400",children:b.meta})]},b.id))})]}):ce&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"px-3.5 py-2.5 border-b border-slate-200/80 dark:border-slate-800 space-y-2 shrink-0",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs",children:[e.jsx("span",{className:"font-semibold text-slate-700 dark:text-slate-300",children:ce.summaryLabel}),e.jsx("span",{className:"font-mono tabular-nums font-semibold text-blue-600 dark:text-blue-400",children:ce.progressText})]}),e.jsxs("div",{className:"flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400",children:[e.jsxs("span",{className:"inline-flex items-center gap-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-xs bg-blue-600"}),"当前"]}),e.jsxs("span",{className:"inline-flex items-center gap-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-xs bg-emerald-500"}),"已掌握"]}),ce.showStarLegend&&e.jsxs("span",{className:"inline-flex items-center gap-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-xs bg-amber-400"}),"收藏"]})]})]}),e.jsx("div",{className:"flex-1 overflow-y-auto overscroll-contain p-3.5",children:e.jsx("div",{className:"grid grid-cols-6 gap-1.5",children:ce.cells.map(b=>{let A="bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700";return b.isCurr?A="bg-blue-600 text-white ring-2 ring-blue-400/70 font-semibold":b.isDone?A="bg-emerald-500/90 text-white hover:bg-emerald-600":b.isStar&&(A="bg-amber-400/90 text-amber-950 hover:bg-amber-400"),e.jsx("button",{type:"button",onClick:b.onClick,"aria-label":`第 ${b.label} 题`,"aria-current":b.isCurr?"true":void 0,className:`h-8 rounded-lg text-xs font-mono tabular-nums flex items-center justify-center transition-colors cursor-pointer ${A}`,children:b.label},b.key)})})})]})}),ue==="outline"&&e.jsxs("div",{role:"tabpanel",className:"flex-1 flex flex-col min-h-0 overflow-hidden",children:[e.jsxs("div",{className:"px-3.5 py-2.5 border-b border-stone-300/70 dark:border-stone-800 flex items-center justify-between shrink-0",children:[e.jsx("span",{className:"text-xs font-semibold text-stone-700 dark:text-stone-300",children:"章节大纲"}),e.jsxs("span",{className:"text-xs font-mono tabular-nums text-stone-500 dark:text-stone-400",children:[re.length," 章"]})]}),e.jsx("div",{className:"flex-1 overflow-y-auto overscroll-contain px-3 divide-y divide-stone-200/80 dark:divide-stone-800/80",children:re.map(b=>{var U,J;const A=b.id===he,Q=((J=(U=b.sections)==null?void 0:U[0])==null?void 0:J.id)||"";return e.jsxs("div",{className:`py-2 transition-colors ${A?"border-l-2 border-l-amber-600 dark:border-l-amber-400 pl-2":""}`,children:[e.jsxs("button",{type:"button",onClick:()=>ae==null?void 0:ae(b.id,Q),className:`w-full px-1 py-1 text-left text-xs font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer ${A?"text-amber-800 dark:text-amber-300":"text-stone-800 dark:text-stone-200 hover:text-amber-700 dark:hover:text-amber-400"}`,children:[e.jsx("span",{className:"truncate",children:b.title}),e.jsxs("span",{className:"text-[11px] font-mono tabular-nums text-stone-400 shrink-0",children:[b.totalQuestions,"题"]})]}),b.sections&&b.sections.length>0&&e.jsx("div",{className:"pl-2 pt-1 space-y-0.5",children:b.sections.map(Y=>{const O=A&&Y.id===ie,ne=Re.get(`${b.id}:${Y.id}`),Be=(ne==null?void 0:ne.total)??Y.questionCount,de=(ne==null?void 0:ne.memorized)??0;return e.jsxs("button",{type:"button",onClick:()=>ae==null?void 0:ae(b.id,Y.id),className:`w-full px-2 py-1 rounded text-left text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${O?"bg-amber-600 text-white font-medium":"text-stone-600 dark:text-stone-400 hover:bg-stone-200/60 dark:hover:bg-stone-800 hover:text-stone-900 dark:hover:text-stone-200"}`,children:[e.jsx("span",{className:"truncate",children:Y.title}),e.jsxs("span",{className:`text-[11px] font-mono tabular-nums shrink-0 ${O?"text-amber-100":"text-stone-400 dark:text-stone-500"}`,children:[de,"/",Be]})]},Y.id)})})]},b.id)})})]}),ue==="terms"&&e.jsxs("div",{role:"tabpanel",className:"flex-1 flex flex-col min-h-0 overflow-hidden",children:[e.jsxs("div",{className:"p-3 border-b border-stone-300/70 dark:border-stone-800 space-y-2 shrink-0",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs",children:[e.jsxs("span",{className:"font-semibold text-stone-700 dark:text-stone-300 tabular-nums",children:["名词 (",P.length,")"]}),le.trim()&&e.jsxs("span",{className:"text-[11px] font-mono tabular-nums text-stone-500 dark:text-stone-400",children:["匹配 ",Se.length," 条"]})]}),e.jsxs("div",{className:"relative",children:[e.jsx(Ke,{className:"w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none"}),e.jsx("input",{type:"text","aria-label":"搜索核心名词",placeholder:"搜索名词或释义…",value:le,onChange:b=>xe(b.target.value),className:"w-full pl-8 pr-8 py-1.5 text-xs rounded-md bg-white/70 dark:bg-stone-900 border border-stone-300/80 dark:border-stone-700 text-stone-800 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:border-amber-600 transition-colors"}),le&&e.jsx("button",{type:"button",onClick:()=>xe(""),"aria-label":"清空搜索",className:"absolute right-2 top-1/2 -translate-y-1/2 p-0.5 rounded text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 cursor-pointer",children:e.jsx(We,{className:"w-3.5 h-3.5"})})]})]}),e.jsx("div",{className:"flex-1 overflow-y-auto overscroll-contain px-3 divide-y divide-stone-200/80 dark:divide-stone-800/80",children:Se.length===0?e.jsx("div",{className:"py-8 text-center text-xs text-stone-400 dark:text-stone-500",children:"未找到匹配名词"}):Se.map(({term:b,isRelated:A})=>{const Q=N.includes(b.id),U=Ae===b.id;return e.jsxs("div",{className:`transition-colors ${U?"bg-amber-500/5 dark:bg-amber-500/5":""}`,children:[e.jsxs("button",{type:"button","aria-expanded":U,onClick:()=>He(U?null:b.id),className:"w-full px-1 py-2.5 text-left flex items-center justify-between gap-2 cursor-pointer",children:[e.jsxs("div",{className:"flex items-center gap-1.5 min-w-0",children:[e.jsx("span",{className:"text-[11px] font-mono tabular-nums text-stone-400 shrink-0",children:b.id}),e.jsx("span",{className:"text-xs font-semibold text-stone-800 dark:text-stone-100 truncate",children:b.term}),A&&e.jsx("span",{className:"px-1.5 py-0.5 rounded text-[10px] font-medium bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 shrink-0",children:"相关"})]}),e.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[Q&&e.jsx(Xe,{className:"w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400"}),e.jsx(tn,{className:`w-3.5 h-3.5 text-stone-400 transition-transform duration-150 ${U?"rotate-180":""}`})]})]}),U&&e.jsxs("div",{className:"px-2 pb-3 pt-1.5 border-t border-dashed border-stone-200/80 dark:border-stone-800 space-y-2.5 text-xs leading-relaxed text-stone-600 dark:text-stone-300",children:[e.jsx(et,{content:b.definition,maskKeywords:!1}),ke&&e.jsx("div",{className:"flex justify-end",children:e.jsxs("button",{type:"button",onClick:()=>ke(b.id),className:"inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold text-amber-700 dark:text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 transition-colors cursor-pointer",children:[e.jsx("span",{children:"专项练习"}),e.jsx(nn,{className:"w-3 h-3"})]})})]})]},b.id)})})]})]})},yt=({currentIndex:t,totalFiltered:r,onPrev:p,onNext:y,onJumpToIndex:m,allItemIds:I,completedItemIds:l,starredItemIds:_=[],isMemorized:S,onToggleMemorized:E,actionLabel:f="背会",isStarred:P,onToggleStar:D,revealed:B,onToggleRevealed:N,toggleLabel:q="遮挡",onCopy:K,isCopied:L,modeBadge:u})=>{const[i,c]=o.useState(!1);return e.jsxs("div",{className:"flex flex-col gap-2",children:[e.jsxs("div",{className:"sticky top-0 z-10 flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-2 sm:py-2.5 rounded-2xl bg-[var(--paper-surface,#fbf8f1)]/92 dark:bg-[#191815]/92 backdrop-blur-md border border-[var(--paper-border,rgba(162,142,112,0.35))] shadow-sm transition-colors",children:[e.jsxs("div",{className:"flex items-center gap-1 sm:gap-2",children:[u&&e.jsx("span",{className:"hidden sm:inline-flex px-2.5 py-1 rounded-xl text-xs font-bold bg-sky-50/90 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300 border border-sky-200/80 dark:border-sky-800/80",children:u}),e.jsxs("button",{onClick:p,disabled:t<=0,"aria-label":"上一题",className:"px-2 sm:px-3 py-1.5 rounded-xl text-xs font-bold bg-white/60 dark:bg-stone-800/60 text-stone-700 dark:text-stone-300 hover:bg-white dark:hover:bg-stone-800 border border-stone-300/70 dark:border-stone-700 disabled:opacity-30 transition-colors flex items-center gap-1 cursor-pointer",children:[e.jsx(rn,{className:"w-4 h-4"}),e.jsx("span",{className:"hidden sm:inline",children:"上一题"})]}),e.jsx("button",{onClick:()=>c(!i),"aria-expanded":i,className:"px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/60 dark:bg-stone-800/60 text-stone-700 dark:text-stone-300 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-white dark:hover:bg-stone-800 border border-stone-300/70 dark:border-stone-700 flex items-center gap-1 transition-colors cursor-pointer tabular-nums",children:e.jsxs("span",{children:[t+1," / ",r," ▾"]})}),e.jsxs("button",{onClick:y,disabled:t>=r-1,"aria-label":"下一题",className:"px-2 sm:px-3 py-1.5 rounded-xl text-xs font-bold bg-white/60 dark:bg-stone-800/60 text-stone-700 dark:text-stone-300 hover:bg-white dark:hover:bg-stone-800 border border-stone-300/70 dark:border-stone-700 disabled:opacity-30 transition-colors flex items-center gap-1 cursor-pointer",children:[e.jsx("span",{className:"hidden sm:inline",children:"下一题"}),e.jsx(sn,{className:"w-4 h-4"})]})]}),e.jsxs("div",{className:"flex items-center gap-1.5 sm:gap-2",children:[N&&e.jsxs("button",{onClick:N,className:`px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors flex items-center gap-1.5 cursor-pointer ${B?"bg-emerald-600 text-white border-emerald-700":"bg-white/60 dark:bg-stone-800/60 text-stone-700 dark:text-stone-300 hover:bg-white dark:hover:bg-stone-800 border-stone-300/70 dark:border-stone-700"}`,children:[e.jsx(on,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:q||"遮挡"})]}),e.jsxs("button",{onClick:E,className:`px-2.5 py-1.5 rounded-xl border transition-colors flex items-center gap-1 text-xs font-bold cursor-pointer ${S?"bg-emerald-600 text-white border-emerald-700":"bg-white/60 dark:bg-stone-800/60 text-stone-600 dark:text-stone-300 hover:text-emerald-600 hover:bg-white dark:hover:bg-stone-800 border-stone-300/70 dark:border-stone-700"}`,children:[e.jsx(Xe,{className:`w-3.5 h-3.5 ${S?"stroke-[3]":""}`}),e.jsx("span",{children:f||"背会"})]}),e.jsxs("button",{onClick:D,className:`px-2.5 py-1.5 rounded-xl border transition-colors flex items-center gap-1 text-xs font-bold cursor-pointer ${P?"bg-amber-500 text-white border-amber-600":"bg-white/60 dark:bg-stone-800/60 text-stone-600 dark:text-stone-300 hover:text-amber-600 hover:bg-white dark:hover:bg-stone-800 border-stone-300/70 dark:border-stone-700"}`,children:[e.jsx(an,{className:`w-3.5 h-3.5 ${P?"fill-white text-white":""}`}),e.jsx("span",{children:"收藏"})]}),e.jsxs("button",{onClick:K,className:`px-2.5 py-1.5 rounded-xl border transition-colors flex items-center gap-1 text-xs font-bold cursor-pointer ${L?"bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 border-emerald-300 dark:border-emerald-700":"bg-white/60 dark:bg-stone-800/60 text-stone-600 dark:text-stone-300 hover:text-sky-600 hover:bg-white dark:hover:bg-stone-800 border-stone-300/70 dark:border-stone-700"}`,children:[e.jsx(Xe,{className:`w-3.5 h-3.5 ${L?"text-emerald-600":"hidden"}`}),!L&&e.jsx(ln,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"复制"})]})]})]}),i&&e.jsxs("div",{className:"bg-[#fbf8f1] dark:bg-[#191815] rounded-lg p-3.5 border border-stone-300/80 dark:border-stone-800 shadow-sm",children:[e.jsxs("div",{className:"flex items-center justify-between pb-2 mb-2 border-b border-slate-100 dark:border-slate-800",children:[e.jsx("span",{className:"text-xs font-bold text-slate-700 dark:text-slate-300",children:"快速定位题目"}),e.jsxs("div",{className:"flex items-center gap-3 text-[11px] text-slate-500",children:[e.jsxs("span",{className:"flex items-center gap-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-500 inline-block"}),f!=null&&f.startsWith("已")?f:`已${f||"背会"}`]}),_.length>0&&e.jsxs("span",{className:"flex items-center gap-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-amber-400 inline-block"}),"已收藏"]}),e.jsxs("span",{className:"flex items-center gap-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-blue-600 inline-block"}),"当前"]})]})]}),e.jsx("div",{className:"flex flex-wrap gap-1.5 max-h-52 overflow-y-auto overscroll-contain p-1",children:I.map((n,s)=>{const h=s===t,d=l.includes(n),w=_.includes(n);let x="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200";return h?x="bg-blue-600 text-white ring-2 ring-blue-400 font-bold":d?x="bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-400 font-bold":w&&(x="bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-300"),e.jsxs("button",{onClick:()=>{m(s),c(!1)},className:`w-7 h-7 rounded-lg text-xs font-bold font-mono transition-colors relative cursor-pointer ${x}`,children:[s+1,d&&!h&&e.jsx("span",{className:"absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full text-[8px] text-white flex items-center justify-center font-bold",children:"✓"})]},n)})})]})]})},pt={1:"p1_2",2:"p1_3-4",3:"p1_5",4:"p1_6-8",5:"p1_9-13",6:"p1_14-16",7:"p1_19-20",8:"p1_21-22",9:"p1_23",10:"p1_24-30",11:"p1_31",12:"p1_32-36",13:"p1_37-42",14:"p2_1-2",15:"p2_3-4",16:"p2_5-7",17:"p2_8-13",18:"p2_14-17",19:"p2_18-21",20:"p2_22-28",21:"p2_29-35",22:"p2_35-37",23:"p2_38-43",24:"p2_44-47",25:"p2_49",26:"p2_50-59",27:"p2_60-67",28:"p2_68-73",29:"p3_1-2",30:"p3_3-4",31:"p3_5",32:"p3_6-7",33:"p3_8-10",34:"p3_11-19",35:"p3_20-21",36:"p3_22-23",37:"p3_24-26",38:"p4_2-3",39:"p4_4-7",40:"p4_8-9",41:"p4_10-17",42:"p4_18-26",43:"p4_27-29",44:"p4_30-33",45:"p4_34-37",46:"p4_38-44",47:"p4_45-53",48:"p4_54-58",49:"p4_56, p4_59",50:"p4_60-63",51:"p4_64-66",52:"p4_67-71",53:"p4_72-73",54:"p5_2-8",55:"p5_10",56:"p5_11-14",57:"p5_15-16",58:"p5_17-20",59:"p5_21-26",60:"p5_27-29",61:"p5_30-31",62:"p5_32-34",63:"p5_35-36",64:"p5_37-39",65:"p5_40-43",66:"p5_44-45",67:"p5_46-47",68:"p5_48-49",69:"p5_50-53",70:"p5_54-56",71:"p5_57-59",72:"p5_60",73:"p6_4-5",74:"p6_6-7",75:"p6_8-10",76:"p6_11-15",77:"p6_16-18",78:"p6_19-21",79:"p6_22-23",80:"p6_24-27",81:"p6_28-31",82:"p6_32-33",83:"p6_34-35",84:"p6_36",85:"p7_2-3",86:"p7_4-7",87:"p7_8-9",88:"p7_10",89:"p7_11-13",90:"p8_1",91:"p8_2",92:"p8_3",93:"p8_4",94:"p8_5-11",95:"p8_12",96:"p8_13",97:"p8_14-15",98:"p8_16-17",99:"p8_18-19",100:"p8_20-21",101:"p8_22-24",102:"p8_25-32",103:"p8_33-34",104:"p8_35-37",105:"p8_38-42",106:"p8_43-49",107:"p8_50-51",108:"p8_52-62"},ht={1:"p2_10-11",2:"p2_5-7",3:"p2_29-35",4:"p4_74",5:"p4_75",6:"p4_77",7:"p1_17",8:"p1_17",9:"p1_18",10:"p1_26",11:"p1_37-42",12:"p2_6",13:"p2_10-11",14:"p2_11",15:"p2_24",16:"p2_42",17:"p2_43",18:"p2_44",19:"p2_55",20:"p2_62",21:"p2_64",22:"p3_27",23:"p3_11-13",24:"p3_1-6",25:"p4_76",26:"p4_31-52",27:"p5_10-31",28:"p5_21-26",29:"p5_35-45",30:"p5_46-60",31:"p6_6-18",32:"p6_22-27",33:"p6_34-36",34:"p7_8-9",35:"p7_2-7",36:"p7_10-13",37:"p8_33-34",38:"p8_14-19",39:"p8_38-62"},Ln={},Un={},Kn={},qn={},Hn={},Gn={};function Ct(t){return t.replace(/\s*[（(]p\d+_[0-9\-]+[)）]\s*$/u,"").trim()}function kt(t,r){const[p,y]=o.useState(""),m=o.useRef(t),I=o.useRef(r);return o.useEffect(()=>{const l=m.current,_=I.current;if(m.current=t,I.current=r,l===t&&_===r)return;if(r>_)y("book-turn-next");else if(r<_)y("book-turn-prev");else{y("");return}const S=window.setTimeout(()=>{y("")},320);return()=>{window.clearTimeout(S)}},[t,r]),p}const Mn=({questions:t,currentIndex:r,onPrev:p,onNext:y,onJumpToIndex:m,memorizedList:I,starredList:l,onToggleMemorized:_,onToggleStar:S,activeFilter:E="all",onSelectFilter:f,totalCount:P,memorizedCount:D,starredCount:B,chapters:N=[],selectedChapterId:q=null,onSelectChapter:K})=>{const[L,u]=o.useState(!0),[i,c]=o.useState(!1),n=Math.min(Math.max(0,r),Math.max(0,t.length-1)),s=t[n]||t[0],h=kt((s==null?void 0:s.id)??0,n),d=()=>{if(!s)return;const T=`【第 ${s.id} 题】${s.title} (${s.points}点)

${s.content}`;navigator.clipboard.writeText(T),c(!0),setTimeout(()=>c(!1),2e3)};o.useEffect(()=>{const T=g=>{["INPUT","TEXTAREA","SELECT"].includes(g.target.tagName)||(g.code==="Space"?(g.preventDefault(),u(j=>!j)):g.key==="j"||g.key==="J"||g.key==="ArrowLeft"?(g.preventDefault(),p()):g.key==="k"||g.key==="K"||g.key==="ArrowRight"?(g.preventDefault(),y()):g.key==="m"||g.key==="M"?s&&(g.preventDefault(),_(s.id)):(g.key==="s"||g.key==="S")&&s&&(g.preventDefault(),S(s.id)))};return window.addEventListener("keydown",T),()=>window.removeEventListener("keydown",T)},[p,y,s,_,S]);const w=P??t.length,x=D??I.length,C=Math.max(0,w-x),R=B??l.length,F=f||K?e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 px-1",children:[f&&e.jsx("div",{role:"group","aria-label":"背诵题筛选",className:"flex flex-wrap items-center gap-1.5",children:[{key:"all",label:"全部",count:w},{key:"unmemorized",label:"未背",count:C},{key:"memorized",label:"已背",count:x},{key:"starred",label:"收藏",count:R}].map(T=>{const g=E===T.key;return e.jsxs("button",{type:"button",onClick:()=>f(T.key),"aria-pressed":g,className:`px-3 py-1 rounded-full text-xs font-semibold border transition-colors flex items-center gap-1.5 cursor-pointer ${g?"bg-sky-600 text-white border-sky-700":"bg-transparent text-stone-600 dark:text-stone-400 border-stone-300/80 dark:border-stone-700/80 hover:border-sky-400 dark:hover:border-sky-600 hover:text-sky-700 dark:hover:text-sky-300"}`,children:[e.jsx("span",{children:T.label}),e.jsx("span",{className:`tabular-nums text-[11px] ${g?"text-sky-100":"text-stone-400 dark:text-stone-500"}`,children:T.count})]},T.key)})}),K&&N.length>0&&e.jsxs("select",{"aria-label":"选择章节",value:q??"",onChange:T=>{const g=T.target.value;K(g?Number(g):null)},className:"ml-auto px-3 py-1 rounded-full text-xs font-semibold bg-white/80 dark:bg-[#1c1917] text-stone-700 dark:text-stone-200 border border-stone-300/80 dark:border-stone-700/80 hover:border-sky-400 dark:hover:border-sky-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/60 cursor-pointer max-w-[220px] truncate",children:[e.jsx("option",{value:"",children:"全部章节"}),N.map(T=>{const g=T.title.replace(/^第[一二三四五六七八九十0-9]+章\s*/,"");return e.jsxs("option",{value:T.id,children:["第",T.id,"章 ",g]},T.id)})]})]}):null;if(!s)return e.jsxs("div",{className:"flex-1 min-w-0 flex flex-col gap-3 p-3 sm:p-5 lg:p-6 overflow-y-auto max-h-[calc(100vh-4rem)]",children:[F,e.jsx("div",{className:"book-stage flex-1 flex flex-col items-center justify-center",children:e.jsxs("div",{className:"book-page w-full max-w-2xl p-10 text-center flex flex-col items-center text-stone-600 dark:text-stone-400",children:[e.jsx(Ze,{className:"w-12 h-12 mb-3 text-stone-300 dark:text-stone-600"}),e.jsx("p",{className:"text-base font-medium mb-3",children:"未找到符合条件的背诵题"}),f&&e.jsx("button",{type:"button",onClick:()=>f("all"),className:"px-4 py-1.5 rounded-md text-xs font-bold bg-sky-600 text-white hover:bg-sky-700 transition-colors cursor-pointer",children:"查看全部"})]})})]});const X=I.includes(s.id),W=l.includes(s.id),z=t.map(T=>T.id);return e.jsxs("div",{className:"flex-1 min-w-0 flex flex-col gap-3 p-2.5 sm:p-5 lg:p-6 overflow-y-auto max-h-[calc(100dvh-3.5rem)] sm:max-h-[calc(100vh-4rem)] select-text",children:[e.jsx(yt,{currentIndex:n,totalFiltered:t.length,onPrev:p,onNext:y,onJumpToIndex:m,allItemIds:z,completedItemIds:I,starredItemIds:l,isMemorized:X,onToggleMemorized:()=>_(s.id),actionLabel:"背会",isStarred:W,onToggleStar:()=>S(s.id),revealed:L,onToggleRevealed:()=>u(T=>!T),toggleLabel:"遮挡",onCopy:d,isCopied:i,modeBadge:"全书速记"}),F,e.jsx("div",{className:"book-stage",children:e.jsxs("article",{className:`book-page ${h} p-4 sm:p-9 lg:px-11 lg:py-9`,children:[e.jsxs("div",{className:"book-marginalia flex flex-wrap items-center justify-between gap-2.5 pb-3 text-[0.82em] text-stone-600 dark:text-stone-400",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[e.jsx("span",{className:"font-bold text-stone-800 dark:text-stone-200",children:s.chapterTitle}),s.isCore&&e.jsxs("span",{className:"inline-flex items-center gap-1 font-semibold text-rose-600 dark:text-rose-400",children:[e.jsx(cn,{className:"w-3.5 h-3.5"}),"核心必背"]})]}),e.jsx("div",{className:"font-medium text-stone-600 dark:text-stone-400",children:s.sectionTitle})]}),e.jsxs("h2",{className:"py-4 text-[1.24em] font-bold leading-relaxed text-slate-900 dark:text-white",children:[e.jsxs("span",{className:"font-mono font-bold mr-1.5 text-slate-900 dark:text-white",children:[s.id,"."]}),e.jsx("span",{children:Ct(s.title)}),pt[s.id]&&e.jsxs("span",{className:"font-mono text-[0.78em] font-semibold text-stone-600 dark:text-stone-400 ml-1",children:["（",pt[s.id],"）"]})]}),e.jsx("hr",{className:"book-divider-double my-3"}),e.jsx("div",{className:"pt-2",children:e.jsx(et,{content:s.content,keywords:s.keywords,maskHeadings:L})})]})})]})},Pn=({questions:t,currentIndex:r,onPrev:p,onNext:y,onJumpToIndex:m,completedList:I,onToggleCompleted:l,starredList:_=[],onToggleStar:S=()=>{},activeFilter:E="all",onSelectFilter:f,totalCount:P,completedCount:D,starredCount:B,chapters:N=[],selectedChapterId:q=null,onSelectChapter:K})=>{const[L,u]=o.useState(!1),[i,c]=o.useState(!1),[n,s]=o.useState(!1),h=Math.min(Math.max(0,r),Math.max(0,t.length-1)),d=t[h]||t[0],w=kt((d==null?void 0:d.id)??0,h),x=()=>{if(!d)return;const j=`【第 ${d.chapterId} 章 · 第 ${d.id} 题】${d.question}

参考答案：
${d.answer}`;navigator.clipboard.writeText(j),s(!0),setTimeout(()=>s(!1),2e3)};o.useEffect(()=>{const j=$=>{["INPUT","TEXTAREA","SELECT"].includes($.target.tagName)||($.code==="Space"?($.preventDefault(),u(Z=>!Z)):$.key==="j"||$.key==="J"||$.key==="ArrowLeft"?($.preventDefault(),p()):$.key==="k"||$.key==="K"||$.key==="ArrowRight"?($.preventDefault(),y()):($.key==="m"||$.key==="M")&&d&&($.preventDefault(),l(d.id)))};return window.addEventListener("keydown",j),()=>window.removeEventListener("keydown",j)},[p,y,d,l]);const C=P??t.length,R=D??I.length,F=Math.max(0,C-R),X=B??_.length,W=f||K?e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 px-1",children:[f&&e.jsx("div",{role:"group","aria-label":"作业题筛选",className:"flex flex-wrap items-center gap-1.5",children:[{key:"all",label:"全部",count:C},{key:"uncompleted",label:"未做",count:F},{key:"completed",label:"已做",count:R},{key:"starred",label:"收藏",count:X}].map(j=>{const $=E===j.key;return e.jsxs("button",{type:"button",onClick:()=>f(j.key),"aria-pressed":$,className:`px-3 py-1 rounded-full text-xs font-semibold border transition-colors flex items-center gap-1.5 cursor-pointer ${$?"bg-sky-600 text-white border-sky-700":"bg-transparent text-stone-600 dark:text-stone-400 border-stone-300/80 dark:border-stone-700/80 hover:border-sky-400 dark:hover:border-sky-600 hover:text-sky-700 dark:hover:text-sky-300"}`,children:[e.jsx("span",{children:j.label}),e.jsx("span",{className:`tabular-nums text-[11px] ${$?"text-sky-100":"text-stone-400 dark:text-stone-500"}`,children:j.count})]},j.key)})}),K&&N.length>0&&e.jsxs("select",{"aria-label":"选择章节",value:q??"",onChange:j=>{const $=j.target.value;K($?Number($):null)},className:"ml-auto px-3 py-1 rounded-full text-xs font-semibold bg-white/80 dark:bg-[#1c1917] text-stone-700 dark:text-stone-200 border border-stone-300/80 dark:border-stone-700/80 hover:border-sky-400 dark:hover:border-sky-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/60 cursor-pointer max-w-[220px] truncate",children:[e.jsx("option",{value:"",children:"全部章节"}),N.map(j=>{const $=j.title.replace(/^第[一二三四五六七八九十0-9]+章\s*/,"");return e.jsxs("option",{value:j.id,children:["第",j.id,"章 ",$]},j.id)})]})]}):null;if(!d)return e.jsxs("div",{className:"flex-1 min-w-0 flex flex-col gap-3 p-3 sm:p-5 lg:p-6 overflow-y-auto max-h-[calc(100vh-4rem)]",children:[W,e.jsx("div",{className:"book-stage flex-1 flex flex-col items-center justify-center",children:e.jsxs("div",{className:"book-page w-full max-w-2xl p-10 text-center flex flex-col items-center text-stone-600 dark:text-stone-400",children:[e.jsx(Ze,{className:"w-12 h-12 mb-3 text-stone-300 dark:text-stone-600"}),e.jsx("p",{className:"text-base font-medium mb-3",children:"当前章节暂无作业题"}),f&&e.jsx("button",{type:"button",onClick:()=>f("all"),className:"px-4 py-1.5 rounded-md text-xs font-bold bg-sky-600 text-white hover:bg-sky-700 transition-colors cursor-pointer",children:"查看全部"})]})})]});const z=I.includes(d.id),T=_.includes(d.id),g=t.map(j=>j.id);return e.jsxs("div",{className:"flex-1 min-w-0 flex flex-col gap-3 p-2.5 sm:p-5 lg:p-6 overflow-y-auto max-h-[calc(100dvh-3.5rem)] sm:max-h-[calc(100vh-4rem)] select-text",children:[e.jsx(yt,{currentIndex:h,totalFiltered:t.length,onPrev:p,onNext:y,onJumpToIndex:m,allItemIds:g,completedItemIds:I,starredItemIds:_,isMemorized:z,onToggleMemorized:()=>l(d.id),actionLabel:"已做",isStarred:T,onToggleStar:()=>S(d.id),revealed:!L,onToggleRevealed:()=>u(j=>!j),toggleLabel:"答案",onCopy:x,isCopied:n,modeBadge:"平时作业本"}),W,e.jsx("div",{className:"book-stage",children:e.jsxs("article",{className:`book-page ${w} p-4 sm:p-9 lg:px-11 lg:py-9`,children:[e.jsx("div",{className:"book-marginalia flex flex-wrap items-center justify-between gap-2.5 pb-3 text-[0.82em] text-stone-600 dark:text-stone-400",children:e.jsx("span",{className:"font-bold text-stone-800 dark:text-stone-200",children:d.chapterTitle||"国际金融"})}),e.jsxs("h2",{className:"py-4 text-[1.24em] font-bold leading-relaxed text-slate-900 dark:text-white",children:[e.jsxs("span",{className:"font-mono font-bold mr-1.5 text-slate-900 dark:text-white",children:[d.id,"."]}),e.jsx("span",{children:Ct(d.question)}),ht[d.id]&&e.jsxs("span",{className:"font-mono text-[0.78em] font-semibold text-stone-600 dark:text-stone-400 ml-1",children:["（",ht[d.id],"）"]})]}),e.jsx("hr",{className:"book-divider-double my-3"}),e.jsxs("div",{className:"pt-2",children:[e.jsxs("div",{className:"flex items-center justify-between pb-3 mb-3",children:[e.jsx("span",{className:"text-xs font-bold text-stone-600 dark:text-stone-400 tracking-wider",children:"参考解析"}),e.jsx("button",{type:"button",onClick:()=>c(j=>!j),"aria-label":i?"显露关键词":"挖空遮挡","aria-pressed":i,className:`w-8 h-8 rounded-lg border transition-colors flex items-center justify-center cursor-pointer ${i?"bg-rose-500 text-white border-rose-600":"bg-transparent text-stone-600 dark:text-stone-300 border-stone-300 dark:border-stone-700 hover:text-rose-500 hover:border-rose-400"}`,children:i?e.jsx(dn,{className:"w-4 h-4","aria-hidden":"true"}):e.jsx(pn,{className:"w-4 h-4","aria-hidden":"true"})})]}),e.jsx(et,{content:d.answer,keywords:d.keywords,maskKeywords:i,maskHeadings:L})]})]})})]})},Dn="https://api.textdb.online/update/",jn="https://api.textdb.online/",mt="cb-study-console-nwafu:",ut=async t=>{const r=new TextEncoder().encode(t),p=await crypto.subtle.digest("SHA-256",r);return Array.from(new Uint8Array(p)).map(m=>m.toString(16).padStart(2,"0")).join("")};class En{constructor(){oe(this,"accountKey","if_sync_account");oe(this,"autoSyncKey","if_auto_sync_enabled");oe(this,"lastSyncedKey","if_last_synced_time");oe(this,"channel",null);oe(this,"debounceTimer",null);oe(this,"listeners",new Set);oe(this,"isSyncing",!1);oe(this,"lastSyncedDigest","");oe(this,"onExternalUpdate",null);if(typeof window<"u"&&"BroadcastChannel"in window)try{this.channel=new BroadcastChannel("if_study_sync_channel"),this.channel.onmessage=r=>{var p,y,m;((p=r.data)==null?void 0:p.type)==="STATE_UPDATE"&&((y=r.data)!=null&&y.state)&&((m=this.onExternalUpdate)==null||m.call(this,r.data.state),this.emitStatus("已与同设备其他标签页同步"))}}catch(r){console.warn("BroadcastChannel error",r)}}registerExternalUpdateHandler(r){this.onExternalUpdate=r}subscribe(r){return this.listeners.add(r),r(this.getStatus()),()=>this.listeners.delete(r)}getStatus(){return{account:this.getAccount(),autoSyncEnabled:this.isAutoSyncEnabled(),isSyncing:this.isSyncing,lastSyncedAt:this.getLastSyncedAt(),statusText:this.isSyncing?"正在同步中...":this.getAccount()?"云端就绪":"未绑定账号"}}emitStatus(r){const p=this.getStatus();r&&(p.statusText=r),this.listeners.forEach(y=>y(p))}getAccount(){return(localStorage.getItem(this.accountKey)||"").trim()}setAccount(r){localStorage.setItem(this.accountKey,r.trim()),this.emitStatus(r?`已绑定账号: ${r.trim()}`:"已解绑账号")}isAutoSyncEnabled(){return localStorage.getItem(this.autoSyncKey)!=="false"}setAutoSyncEnabled(r){localStorage.setItem(this.autoSyncKey,r?"true":"false"),this.emitStatus(r?"自动同步已开启":"自动同步已暂停")}getLastSyncedAt(){const r=localStorage.getItem(this.lastSyncedKey);return r?parseInt(r,10):null}setLastSyncedAt(r){localStorage.setItem(this.lastSyncedKey,r.toString())}triggerAutoSync(r){!this.isAutoSyncEnabled()||!this.getAccount()||(this.debounceTimer&&clearTimeout(this.debounceTimer),this.debounceTimer=setTimeout(()=>{this.pushToCloud(r).catch(p=>console.warn("Auto sync fail",p))},1500))}broadcastLocalChange(r){var p;try{(p=this.channel)==null||p.postMessage({type:"STATE_UPDATE",state:r})}catch(y){console.warn("Broadcast error",y)}}async pushToCloud(r){const p=this.getAccount();if(!p)return{ok:!1,error:"未输入账号"};const y=JSON.stringify({m:r.memorized,s:r.starred,h:r.homeworkCompleted,t:r.termMemorized,ts:r.termStarred||[],cm:r.choiceMemorized||[],cs:r.choiceStarred||[],tm:r.tfMemorized||[],tfs:r.tfStarred||[],fm:r.fillMemorized||[],fs:r.fillStarred||[],sm:r.shortMemorized||[],ss:r.shortStarred||[],em:r.essayMemorized||[],es:r.essayStarred||[],e:r.examHistory.length});if(y===this.lastSyncedDigest)return{ok:!0,updatedAt:this.getLastSyncedAt()||Date.now()};this.isSyncing=!0,this.emitStatus("正在备份到云端...");try{const m=await ut(mt+p.toLowerCase()),I={v:2,ts:Date.now(),data:r},l=JSON.stringify(I),_=await fetch(Dn+m,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:"textcontent="+encodeURIComponent(l)});if(!_.ok)throw new Error("HTTP "+_.status);const S=Date.now();return this.lastSyncedDigest=y,this.setLastSyncedAt(S),this.isSyncing=!1,this.emitStatus("云端备份成功"),{ok:!0,updatedAt:S}}catch(m){return this.isSyncing=!1,this.emitStatus("备份失败: "+(m.message||"网络错误")),{ok:!1,error:m.message}}}async pullFromCloud(){const r=this.getAccount();if(!r)return{ok:!1,error:"未输入账号"};this.isSyncing=!0,this.emitStatus("正在从云端拉取...");try{const p=await ut(mt+r.toLowerCase()),y=jn+p+"?t="+Date.now(),m=await fetch(y,{cache:"no-store"});if(m.status===404)return this.isSyncing=!1,this.emitStatus("云端暂无此账号存档"),{ok:!0,found:!1};if(!m.ok)throw new Error("HTTP "+m.status);const I=await m.text();if(!I||!I.trim())return this.isSyncing=!1,this.emitStatus("云端存档为空"),{ok:!0,found:!1};let l;try{l=JSON.parse(I.trim())}catch{l=JSON.parse(decodeURIComponent(I.trim()))}const _=l.data||l;return this.isSyncing=!1,this.setLastSyncedAt(l.ts||Date.now()),this.emitStatus("拉取云端成功"),{ok:!0,found:!0,state:_,updatedAt:l.ts}}catch(p){return this.isSyncing=!1,this.emitStatus("拉取失败: "+(p.message||"网络错误")),{ok:!1,error:p.message}}}}const Ne=new En,xt="if_study_state_v2",Ve={memorized:[],starred:[],homeworkCompleted:[],termMemorized:[],termStarred:[],choiceMemorized:[],choiceStarred:[],tfMemorized:[],tfStarred:[],fillMemorized:[],fillStarred:[],shortMemorized:[],shortStarred:[],essayMemorized:[],essayStarred:[],examHistory:[]};function ft(t){return t?{memorized:Array.isArray(t.memorized)?t.memorized:[],starred:Array.isArray(t.starred)?t.starred:[],homeworkCompleted:Array.isArray(t.homeworkCompleted)?t.homeworkCompleted:[],termMemorized:Array.isArray(t.termMemorized)?t.termMemorized:[],termStarred:Array.isArray(t.termStarred)?t.termStarred:[],choiceMemorized:Array.isArray(t.choiceMemorized)?t.choiceMemorized:[],choiceStarred:Array.isArray(t.choiceStarred)?t.choiceStarred:[],tfMemorized:Array.isArray(t.tfMemorized)?t.tfMemorized:[],tfStarred:Array.isArray(t.tfStarred)?t.tfStarred:[],fillMemorized:Array.isArray(t.fillMemorized)?t.fillMemorized:[],fillStarred:Array.isArray(t.fillStarred)?t.fillStarred:[],shortMemorized:Array.isArray(t.shortMemorized)?t.shortMemorized:[],shortStarred:Array.isArray(t.shortStarred)?t.shortStarred:[],essayMemorized:Array.isArray(t.essayMemorized)?t.essayMemorized:[],essayStarred:Array.isArray(t.essayStarred)?t.essayStarred:[],examHistory:Array.isArray(t.examHistory)?t.examHistory:[]}:Ve}function Nn(){const[t,r]=o.useState(()=>{try{const n=localStorage.getItem(xt);if(n)return ft(JSON.parse(n))}catch(n){console.error("Failed to load study state:",n)}return Ve});o.useEffect(()=>{try{localStorage.setItem(xt,JSON.stringify(t)),Ne.triggerAutoSync(t),Ne.broadcastLocalChange(t)}catch(n){console.error("Failed to persist study state:",n)}},[t]),o.useEffect(()=>{Ne.registerExternalUpdateHandler(n=>{r(s=>({...s,...n}))})},[]);const p=o.useCallback(n=>{r(s=>{const h=s.memorized.includes(n);return{...s,memorized:h?s.memorized.filter(d=>d!==n):[...s.memorized,n]}})},[]),y=o.useCallback(n=>{r(s=>{const h=s.starred.includes(n);return{...s,starred:h?s.starred.filter(d=>d!==n):[...s.starred,n]}})},[]),m=o.useCallback(n=>{r(s=>{const h=s.homeworkCompleted.includes(n);return{...s,homeworkCompleted:h?s.homeworkCompleted.filter(d=>d!==n):[...s.homeworkCompleted,n]}})},[]),I=o.useCallback(n=>{r(s=>{const h=s.termMemorized.includes(n);return{...s,termMemorized:h?s.termMemorized.filter(d=>d!==n):[...s.termMemorized,n]}})},[]),l=o.useCallback((n,s)=>{r(h=>{const d=Array.isArray(h[n])?h[n]:[],w=d.includes(s);return{...h,[n]:w?d.filter(x=>x!==s):[...d,s]}})},[]),_=o.useCallback(n=>l("termStarred",n),[l]),S=o.useCallback(n=>l("choiceMemorized",n),[l]),E=o.useCallback(n=>l("choiceStarred",n),[l]),f=o.useCallback(n=>l("tfMemorized",n),[l]),P=o.useCallback(n=>l("tfStarred",n),[l]),D=o.useCallback(n=>l("fillMemorized",n),[l]),B=o.useCallback(n=>l("fillStarred",n),[l]),N=o.useCallback(n=>l("shortMemorized",n),[l]),q=o.useCallback(n=>l("shortStarred",n),[l]),K=o.useCallback(n=>l("essayMemorized",n),[l]),L=o.useCallback(n=>l("essayStarred",n),[l]),u=o.useCallback(n=>{r(s=>({...s,examHistory:[n,...s.examHistory]}))},[]),i=o.useCallback(n=>{r(ft(n))},[]),c=o.useCallback(()=>{r(Ve)},[]);return{state:t,toggleMemorized:p,toggleStarred:y,toggleHomeworkCompleted:m,toggleTermMemorized:I,toggleTermStarred:_,toggleChoiceMemorized:S,toggleChoiceStarred:E,toggleTfMemorized:f,toggleTfStarred:P,toggleFillMemorized:D,toggleFillStarred:B,toggleShortMemorized:N,toggleShortStarred:q,toggleEssayMemorized:K,toggleEssayStarred:L,addExamRecord:u,importState:i,resetAllProgress:c}}const Ue=[{id:1,title:"第一章 国际收支",totalQuestions:13,totalPoints:58,sections:[{id:"1.1",title:"第一节 国际收支的概念",questionCount:3,points:11},{id:"1.2",title:"第二节 国际收支平衡表",questionCount:3,points:18},{id:"1.3",title:"第三节 国际收支失衡与调节",questionCount:4,points:12},{id:"1.4",title:"第四节 国际收支理论",questionCount:3,points:17}]},{id:2,title:"第二章 外汇与汇率",totalQuestions:15,totalPoints:84,sections:[{id:"2.1",title:"第一节 外汇与汇率基础（标价法与汇率种类）",questionCount:6,points:32},{id:"2.2",title:"第二节 汇率的决定及其影响因素",questionCount:5,points:30},{id:"2.3",title:"第三节 西方汇率理论简介",questionCount:4,points:22}]},{id:3,title:"第三章 汇率制度与外汇管制",totalQuestions:9,totalPoints:33,sections:[{id:"3.1",title:"货币局制度、香港联系汇率制度与美元化",questionCount:2,points:8},{id:"3.2",title:"第二节 外汇管制与货币自由兑换",questionCount:3,points:9},{id:"3.3",title:"人民币汇率的发展与汇率改革",questionCount:2,points:10},{id:"3.4",title:"货币国际化与利弊分析",questionCount:2,points:6}]},{id:4,title:"第四章 外汇交易与外汇风险",totalQuestions:16,totalPoints:72,sections:[{id:"4.1",title:"第一节 外汇市场概述",questionCount:2,points:7},{id:"4.2",title:"第二节 外汇交易",questionCount:8,points:40},{id:"4.3",title:"第三节 外汇风险与管理",questionCount:6,points:25}]},{id:5,title:"第五章 国际储备",totalQuestions:19,totalPoints:62,sections:[{id:"5.1",title:"第一节 国际储备概述",questionCount:8,points:27},{id:"5.2",title:"第二节 国际储备管理",questionCount:7,points:22},{id:"5.3",title:"第三节 我国的国际储备",questionCount:4,points:13}]},{id:6,title:"第六章 国际资本流动与国际金融危机",totalQuestions:12,totalPoints:41,sections:[{id:"6.1",title:"第一节 国际资本流动概述",questionCount:5,points:20},{id:"6.2",title:"第二节 国际资本流动下的国际金融危机",questionCount:5,points:17},{id:"6.3",title:"第三节 外债管理",questionCount:2,points:4}]},{id:7,title:"第七章 国际货币体系",totalQuestions:5,totalPoints:15,sections:[{id:"7.1",title:"第一节 国际货币体系概述",questionCount:2,points:7},{id:"7.2",title:"第二节 布雷顿森林体系",questionCount:1,points:3},{id:"7.4",title:"第四节 欧洲货币体系与货币区分析",questionCount:2,points:5}]},{id:8,title:"第八章 国际金融市场",totalQuestions:19,totalPoints:76,sections:[{id:"8.1",title:"国际金融市场概述（形成、分类、条件与投资组合分散化）",questionCount:5,points:22},{id:"8.2",title:"国际资本市场",questionCount:2,points:6},{id:"8.3",title:"第三节 欧洲货币市场",questionCount:3,points:10},{id:"8.4",title:"第四节 金融创新",questionCount:9,points:38}]}],Fn=[{id:1,chapterId:1,chapterTitle:"第一章 国际收支",sectionId:"1.1",sectionTitle:"第一节 国际收支的概念",title:"国际收支的发展与概念 (p1_2)",points:2,content:`- 根据课件核心内容，本知识点包括以下 2 个要点：	==2==

  - *（一）发展历经3个阶段*
    - **发展历经3个阶段**：贸易收支 → 外汇收支 → 国际收支。
  - *（二）国际货币基金组织（IMF）概念*
    - **国际货币基金组织（IMF）概念**：国际收支（The Balance of Payment, BOP）是指某个时期内一个经济体的居民（Resident）与非居民之间经济交易的统计记录。`,isCore:!1},{id:2,chapterId:1,chapterTitle:"第一章 国际收支",sectionId:"1.1",sectionTitle:"第一节 国际收支的概念",title:"国际收支的特征与居民界定 (p1_3-4)",points:5,content:`- 根据课件核心内容，本知识点包括以下 5 个要点：	==5==

  - *（一）流量概念*
    - **流量概念**：反映一定时期（一般是一年）内的经济交易流量。
  - *（二）经济交易包括4类*
    - **经济交易包括4类**：(1)交换；(2)转移；(3)移居；(4)其他交易。
  - *（三）居民（经济学含义）*
    - **居民（经济学含义）**：指在一国（或地区）居住或营业的自然人或法人（2个简单判断标准）；在一国（或地区）以外居住或营业的自然人或法人即为非居民。
  - *（四）居民例外情况*
    - **居民例外情况**：一国外交使节、驻外军事人员不论在国外时间长短都属派出国的居民；国际机构是所有国家的非居民。居民由政府、个人、非盈利团体和企业构成。
  - *（五）系统记录*
    - **系统记录**：按照特定复式记账系统进行统计。`,isCore:!0},{id:3,chapterId:1,chapterTitle:"第一章 国际收支",sectionId:"1.1",sectionTitle:"第一节 国际收支的概念",title:"国际收支的意义 (p1_5)",points:4,content:`- 根据课件核心内容，本知识点包括以下 4 个要点：	==4==

  - *（一）反映一国在一定时期对外经济交易的情况*
    - **反映一国在一定时期对外经济交易的情况**。
  - *（二）一国国内经济状况和该国经济发展趋势的指示器*
    - **一国国内经济状况和该国经济发展趋势的指示器**。
  - *（三）一国制定经济政策*
    - **一国制定经济政策**，尤其是贸易政策的依据。
  - *（四）影响世界经济的发展*
    - **影响世界经济的发展**。`,isCore:!0},{id:4,chapterId:1,chapterTitle:"第一章 国际收支",sectionId:"1.2",sectionTitle:"第二节 国际收支平衡表",title:"国际收支平衡表的概念与编制原则 (p1_6-8)",points:5,content:`- 根据课件核心内容，本知识点包括以下 5 个要点：	==5==

  - *（一）概念*
    - **概念**：按照复式簿记原理，以某一特定货币为计量单位，运用简明的表格形式总括地反映一个经济体在特定时期内与世界其他经济体间发生的全部经济交易的统计报表。
  - *（二）标准演进*
    - **标准演进**：1948年《国际收支手册》(BPM)；2009年《国际收支和国际投资头寸手册》（第6版，BPM6）；我国从2015年开始按BPM6标准编制和公布平衡表；2025年3月IMF发布BPM7执行摘要（计划2029-2030年实施）。
  - *（三）编制原则*
    - **编制原则**：(1)记录的必须是国际经济交易；(2)复式记账法记录；(3)必须区分贷方和借方两类不同的交易；(4)记录的日期以所有权变更日期为准（权责发生制）。
  - *（四）记账法则*
    - **记账法则**：借方反映①进口实际资源的经常账户、②资产增加或负债减少的资本与金融账户；贷方反映①出口实际资源的经常账户、②资产减少或负债增加的资本与金融账户。
  - *（五）简单法则*
    - **简单法则**：(1)凡引起本国外汇收入的项目，记入贷方，记为“＋”；(2)凡引起本国外汇支出的项目，记入借方，记为“－”。`,isCore:!0},{id:5,chapterId:1,chapterTitle:"第一章 国际收支",sectionId:"1.2",sectionTitle:"第二节 国际收支平衡表",title:"国际收支平衡表的格式与账户内容 (p1_9-13)",points:6,content:`- 根据课件核心内容，本知识点包括以下 6 个要点：	==6==

  - *（一）经常账户（Current Account, …*
    - **经常账户（Current Account, CA）**：反映居民与非居民间经常发生的经济交易内容，反映收入流，与国民收入账户联系密切。包括：1.货物和服务（贸易收支）；2.初次收入（职工报酬与投资收益）；3.二次收入（经常转移，含政府无偿转移与私人无偿转移）。
  - *（二）资本账户（Capital Account, …*
    - **资本账户（Capital Account, KA）**：(1)非生产、非金融资产的收买/出售；(2)资本转移（固定资产所有权转移、投资捐赠和债务注销的外汇收支）。
  - *（三）金融账户（Financial Account…*
    - **金融账户（Financial Account, FA）**：记录金融资产与负债交易（变化），反映资本流出入，采用净额记录。包括：(1)直接投资（拥有10%或以上普通股或投票权，含股本投资、其他资产投资及利润收益再投资等）；(2)证券投资（股票、债券、大额存单、商业票据及衍生工具等）；(3)金融衍生工具和雇员认股权；(4)其他投资（货币、存款、贷款等）；(5)储备资产。
  - *（四）误差与遗漏净额（Net errors…*
    - **误差与遗漏净额（Net errors and omissions）：平衡统计偏差的净额项目。**
  - *（五）账户相互联系*
    - **账户相互联系**：经常账户和资本与金融账户借贷方含义需具体分析；平衡表最终差额恒等于零；每项账户反映一定性质的经济行为。
  - *（六）BPM6与BPM5对照*
    - **BPM6与BPM5对照**：BPM6将“资本账户”与“金融账户”分列，金融账户按“金融资产的净获得/负债的净发生”列示并单列“金融衍生工具和雇员认股权”，净差额为“净贷出(+)/净借入(-)”；BPM5则合称“资本和金融账户”。`,isCore:!0},{id:6,chapterId:1,chapterTitle:"第一章 国际收支",sectionId:"1.2",sectionTitle:"第二节 国际收支平衡表",title:"国际收支平衡表的差额分析与恒等关系 (p1_14-16)",points:7,content:`- 根据课件核心内容，本知识点包括以下 7 个要点：	==7==

  - *（一）差额=贷方-借方*
    - **差额=贷方-借方**，分为平衡、盈余、赤字。
  - *（二）局部差额（partial balance）*
    - **局部差额（partial balance）**：个别项目或账户的差额，如贸易差额、经常账户差额、资本账户差额、金融账户差额和综合差额。
  - *（三）基本差额*
    - **基本差额**：按交易目的或动机划分，基本差额 = 经常项目差额 + 长期资本项目差额。
  - *（四）自主性交易与补偿性交易*
    - **自主性交易与补偿性交易**：自主性交易基于商业（利润）动机独立发生（事前交易、线上项目）；补偿性交易（融通性交易）为弥补自主性交易收支不平衡而发生（事后交易、线下项目）。
  - *（五）综合差额（Overall Balan…*
    - **综合差额（Overall Balance, OB）= 经常账户差额(CB) + 资本账户差额(KB) + 金融账户差额(剔除储备资产)(FB) + 误差与遗漏净额(NE&O) = -储备资产账户差额(RB)。反映一国通过动用（或增加）储备来弥补的压力，对固定汇率制国家尤为重要。**
  - *（六）账户恒等式*
    - **账户恒等式**：若所有账户完整记录，CB + KB + FB = 0；若忽略误差与遗漏及较小的资本账户差额，则 CB = -FB。
  - *（七）国际收支与国民收入关系*
    - **国际收支与国民收入关系**：Y = C + I + G - M + X，X - M = (S - I) + (T - G)，国际收支是国民收入的组成部分。`,isCore:!0},{id:7,chapterId:1,chapterTitle:"第一章 国际收支",sectionId:"1.3",sectionTitle:"第三节 国际收支失衡与调节",title:"国际收支不平衡的标准与原因 (p1_19-20)",points:2,content:`- 根据课件核心内容，本知识点包括以下 2 个要点：	==2==

  - *（一）判断标准*
    - **判断标准**：理论上以自主性交易是否平衡为标准；平常所说的国际收支不平衡针对各个具体差额而言；需区分表面平衡与实际不平衡。
  - *（二）不平衡原因*
    - **不平衡原因**：经济周期（周期性失衡）、国民收入（收入性失衡）、货币价值（货币性失衡）、世界经济结构（结构性失衡）及其他原因（偶发性原因、国际游资流动等）。`,isCore:!1},{id:8,chapterId:1,chapterTitle:"第一章 国际收支",sectionId:"1.3",sectionTitle:"第三节 国际收支失衡与调节",title:"国际收支失衡对经济的影响 (p1_21-22)",points:2,content:`- 根据课件核心内容，本知识点包括以下 2 个要点：	==2==

  - *（一）持续大量逆差的影响*
    - **持续大量逆差的影响**：(1)本币贬值压力，短期资本外流倾向，引发货币危机；(2)动用储备干预导致国内货币紧缩、产出下降和失业提高；(3)储备大量流失削弱对外支付能力和金融实力，降低信用；(4)若借款解决，引发国家债务危机。
  - *（二）持续大量顺差的影响*
    - **持续大量顺差的影响**：(1)本币升值压力；(2)若干预，货币供给增长引发通胀压力，制约货币调控自主性与有效性；(3)大量资源流向外向型经济部门，不利于产业结构和地区结构调整；(4)引起贸易摩擦和冲突，国际贸易成本上升。`,isCore:!1},{id:9,chapterId:1,chapterTitle:"第一章 国际收支",sectionId:"1.3",sectionTitle:"第三节 国际收支失衡与调节",title:"纸币浮动汇率制度下的自动调节机制 (p1_23)",points:2,content:`- 根据课件核心内容，本知识点包括以下 2 个要点：	==2==

  - *（一）逆差自动调节*
    - **逆差自动调节**：逆差 → 外汇需求大于外汇供给 → 本币贬值 → 本国商品相对价格下降 → 出口增加、进口减少 → 逆差改善。
  - *（二）顺差自动调节*
    - **顺差自动调节**：顺差 → 外汇需求小于外汇供给 → 本币升值 → 本国商品相对价格上升 → 出口减少、进口增加 → 顺差改善。`,isCore:!1},{id:10,chapterId:1,chapterTitle:"第一章 国际收支",sectionId:"1.3",sectionTitle:"第三节 国际收支失衡与调节",title:"国际收支失衡的政策调节措施 (p1_24-30)",points:6,content:`- 根据课件核心内容，本知识点包括以下 6 个要点：	==6==

  - *（一）外汇缓冲政策*
    - **外汇缓冲政策**：政府将黄金外汇储备作为缓冲体（Buffer），通过央行在外汇市场买卖外汇消除供求缺口，使影响仅限于外汇储备增减。
  - *（二）财政政策（Fiscal Policy）*
    - **财政政策（Fiscal Policy）**：逆差时实行紧缩性财政政策（削减开支、提高税率、调整出口退税/进口加税等），降低社会总需求、迫使物价下降，促进出口、抑制进口；顺差时实行扩张性财政政策。
  - *（三）金融政策（货币政策）*
    - **金融政策（货币政策）**：(1)贴现政策：逆差时调高再贴现率↑ → 利率↑ → 外资流入↑、本国资金流出↓ → 逆差↓；同时利率↑ → 投资与消费需求↓ → 社会总需求↓ → 物价↓ → 出口↑、进口↓ → 逆差↓（顺差时反之）。(2)调整存款准备金率：顺差时调低准备金率↓ → 放贷资金规模↑ → 信用规模与货币供应量↑ → 社会总需求↑ → 物价↑ → 出口↓、进口↑ → 顺差↓（逆差时反之），亦可用于抑制或鼓励外资流入。(3)公开市场业务：逆差 → 抛售有价证券、收进本币 → 流通中货币供应量↓ → 社会总需求↓ → 物价↓ → 出口↑、进口↓ → 逆差↓。
  - *（四）汇率政策*
    - **汇率政策**：逆差 → 本币贬值 → 国内物价不变下出口商品变便宜（竞争力增强）、进口商品变昂贵（需求降低）→ 出口增加、进口减少 → 改善逆差；顺差 → 本币升值 → 进口增加、出口减少 → 改善顺差。
  - *（五）直接管制（Direct Control）*
    - **直接管制（Direct Control）**：政府通过发布行政命令对国际经济交易进行行政干预，包括外汇管制和外贸管制及其他奖出限入措施。
  - *（六）国际经济合作*
    - **国际经济合作**：(1)推行区域经济一体化与经济政策协调；(2)完善加强IMF等国际金融组织职能；(3)完善加强WTO职能，提倡贸易自由化；(4)加强各国金融信贷合作。`,isCore:!0},{id:11,chapterId:1,chapterTitle:"第一章 国际收支",sectionId:"1.4",sectionTitle:"第四节 国际收支理论",title:"国际收支理论演进脉络 (p1_31)",points:7,content:`- 根据课件核心内容，本知识点包括以下 7 个要点：	==7==

  - *（一）15-16世纪*
    - **15-16世纪**：重商主义 —— 贸易收支。
  - *（二）19世纪*
    - **19世纪**：金本位制 —— 黄金输送点自动调节。
  - *（三）20世纪30年代*
    - **20世纪30年代**：浮动汇率制 —— 弹性分析 / 外贸乘数。
  - *（四）50-60年代*
    - **50-60年代**：凯恩斯 —— 吸收分析法。
  - *（五）60年代*
    - **60年代**：经济一体化 —— 蒙代尔政策配合。
  - *（六）60-70年代*
    - **60-70年代**：货币主义 —— 货币分析法。
  - *（七）80年代*
    - **80年代**：结构分析法 / 财政分析。`,isCore:!0},{id:12,chapterId:1,chapterTitle:"第一章 国际收支",sectionId:"1.4",sectionTitle:"第四节 国际收支理论",title:"国际收支调节的货币分析法 (p1_32-36)",points:4,content:`- 根据课件核心内容，本知识点包括以下 4 个要点：	==4==

  - *（一）三个基本假定*
    - **三个基本假定**：(1)充分就业下，实际货币需求是收入和利率的稳定函数；(2)长期来看货币需求稳定，货币供给不影响实物产量；(3)贸易商品价格由世界市场决定，长期一国价格水平和利率水平接近世界市场水平。
  - *（二）基本模型*
    - **基本模型**：M^s = M^d；M^d = Pf(Y, i)（P为价格水平，Y为国民收入，i为利率）；M^s = m(D + R)（D为国内货币供应基数，R为外国货币供应基数，代表国际收支，m为货币乘数）。
  - *（三）当m=1时，R = M^d - D*
    - **当m=1时，R = M^d - D**：(1) M^d > D，国内货币需求大于国内货币供给，R > 0，国际收支顺差；(2) M^d < D，国内货币需求小于国内货币供给，R < 0，国际收支逆差；(3) M^d = D，R = 0，国际收支平衡。
  - *（四）核心观点与政策主张*
    - **核心观点与政策主张**：国际收支本质上是一个货币现象；不平衡本质上由货币原因引起，可通过货币政策（货币供给政策）解决——膨胀性货币政策减少顺差，紧缩性货币政策减少逆差。`,isCore:!0},{id:13,chapterId:1,chapterTitle:"第一章 国际收支",sectionId:"1.4",sectionTitle:"第四节 国际收支理论",title:"弹性分析理论与马歇尔-勒纳条件 (p1_37-42)",points:6,content:`- 根据课件核心内容，本知识点包括以下 6 个要点：	==6==

  - *（一）创立发展*
    - **创立发展**：主要创建人为琼·罗宾逊（Joan V. Robinson）、马歇尔（Marshall）、勒纳（A.P.Lerner）。关键词：价格弹性 → 汇率调整。基本思路：持续性逆差 → 本币贬值 → 进出口商品价格变化 → 出口↑、进口↓ → 国际收支平衡。
  - *（二）前提条件*
    - **前提条件**：进出口商品供给弹性 → ∞；商品价格、消费者偏好不变；不考虑资本流动；初始国际收支为均衡状态（X = EM）。
  - *（三）公式推导*
    - **公式推导**：国际收支差额 B = P_x Q_x - E P_m Q_m = X - E M（E为直接标价法汇率，X为本币计量出口值，M为外币计量进口值）。对E求导得 dB/dE = dX/dE - M - E(dM/dE) = M[E_x · (X/(EM)) + E_m - 1]；令初始贸易平衡 X = EM，且出口需求价格弹性 E_x = +(dX/dE)·(E/X)，进口需求价格弹性 E_m = -(dM/dE)·(E/M)，则 dB/dE = M(E_x + E_m - 1)。
  - *（四）马歇尔-勒纳条件（Marshall-…*
    - **马歇尔-勒纳条件（Marshall-Lerner Condition）：|Ex + Em| > 1 时，贬值改善国际收支；|Ex + Em| < 1 时，贬值恶化国际收支；|Ex + Em| = 1 时，国际收支不变。**
  - *（五）理论局限性*
    - **理论局限性**：(1)局限于贸易收支；(2)以小于“充分就业”为条件；(3)采用“局部均衡”分析方法，未考虑继发的通货膨胀；(4)存在“J曲线效应”。
  - *（六）J曲线效应（J-curve effect）*
    - **J曲线效应（J-curve effect）**：由于“时滞”，本币贬值促进出口的效应要到一定时期才能反映出来；初期由于过去合同履行等原因，外汇收支反而恶化。`,isCore:!0},{id:14,chapterId:2,chapterTitle:"第二章 外汇与汇率",sectionId:"2.1",sectionTitle:"第一节 外汇与汇率基础（标价法与汇率种类）",title:"美元报价法（US Dollar Quotation） (p2_1-2)",points:5,content:`- 根据课件核心内容，本知识点包括以下 5 个要点：	==5==

  - *（一）背景说明*
    - **背景说明**：直接标价法与间接标价法仅适用于本外币间的兑换（银行与客户间），外币间兑换则不满足。
  - *（二）含义*
    - **含义**：以有关国家的货币直接针对美元来报送价格的标价方法。
  - *（三）两种形式*
    - **两种形式**：a. 单位元法：以美元为基准货币（1美元折合若干其他货币）；b. 单位镑法：以美元为报价货币，作为基准货币的分别是英镑（GBP）、欧元（EUR）、澳元（AUD）、新西兰元（NZD）。
  - *（四）适用范围*
    - **适用范围**：银行间外汇交易（外币间兑换）。
  - *（五）实务数据示例（p2_2）*
    - **实务数据示例（p2_2）**：世界银行统计的2010—2013年各国货币对美元汇率年度数据（如 China: 2010年 6.77, 2011年 6.46, 2012年 6.31, 2013年 6.20）。`,isCore:!0},{id:15,chapterId:2,chapterTitle:"第二章 外汇与汇率",sectionId:"2.1",sectionTitle:"第一节 外汇与汇率基础（标价法与汇率种类）",title:"汇率的种类总览与基本汇率、套算汇率 (p2_3-4)",points:4,content:`- 根据课件核心内容，本知识点包括以下 4 个要点：	==4==

  - *（一）汇率的八大分类标准*
    - **汇率的八大分类标准**：1. 基本汇率与套算汇率（Cross Rate）；2. 买入汇率、卖出汇率、中间汇率、现钞汇率（Bid Rate; Offer Rate）；3. 电汇汇率、信汇汇率、票汇汇率；4. 即期汇率、远期汇率（Spot Rate; Forward Rate）；5. 固定汇率、浮动汇率；6. 官方汇率、市场汇率；7. 单一汇率、复汇率；8. 名义汇率、实际汇率、有效汇率。
  - *（二）按制定汇率的方法划分——基本汇率*
    - **按制定汇率的方法划分——基本汇率**：是一国货币对其关键货币的汇率。
  - *（三）关键货币必须具备三个基本条件*
    - **关键货币必须具备三个基本条件**：1) 本国国际收支中使用最多的货币；2) 外汇储备中比重最大的货币；3) 具有充分的可兑换性（自由兑换）。
  - *（四）按制定汇率的方法划分——套算汇率（Cross…*
    - **按制定汇率的方法划分——套算汇率（Cross Rate）**：又称交叉汇率或介率，是指两种货币通过第三种货币为中介，而间接套算出来的汇率。`,isCore:!0},{id:16,chapterId:2,chapterTitle:"第二章 外汇与汇率",sectionId:"2.1",sectionTitle:"第一节 外汇与汇率基础（标价法与汇率种类）",title:"买入汇率、卖出汇率、中间汇率与现钞价 (p2_5-7)",points:6,content:`- 根据课件核心内容，本知识点包括以下 6 个要点：	==6==

  - *（一）按银行买卖外汇的价格不同划分*
    - **按银行买卖外汇的价格不同划分**：买入汇率、卖出汇率、中间汇率。
  - *（二）买入汇率（Buying Rate / Bid…*
    - **买入汇率（Buying Rate / Bid Rate）**：又称买入价，即银行从同业或客户买入外汇时所使用的汇率，亦称“出口汇率”。
  - *（三）卖出汇率（Selling Rate / Of…*
    - **卖出汇率（Selling Rate / Offer Rate）**：又称卖出价，即银行向同业或客户卖出外汇时所使用的汇率，亦称“进口汇率”。
  - *（四）理解买卖价的五个要点*
    - **理解买卖价的五个要点**：①双向报价；②小/大（前小后大）；③省略报价（如瑞士苏黎世银行报出欧元买入价和卖出价为 2.2545/75，即 2.2545/2.2575）；④买卖价区分原则为“贱买贵卖”：直接标价法下为“买价/卖价”，间接标价法下为“卖价/买价”；⑤兑换收益：买卖价差即银行收益，一般为 1‰~5‰，外汇市场上买卖价差通常以“点”表示，每一点为 0.0001。
  - *（五）中间汇率*
    - **中间汇率**：中间汇率 =（买入汇率 + 卖出汇率）/ 2。主要作用：说明、分析汇率走势；企业核算时的折算标准。
  - *（六）现钞价*
    - **现钞价**：是银行买卖外币现钞中使用的汇率。银行买入现钞价比买入现汇价要低些，但银行卖出外币现钞时一般同卖出现汇的价钱相同。`,isCore:!0},{id:17,chapterId:2,chapterTitle:"第二章 外汇与汇率",sectionId:"2.1",sectionTitle:"第一节 外汇与汇率基础（标价法与汇率种类）",title:"即期汇率、远期汇率与远期差价计算 (p2_8-13)",points:8,content:`- 根据课件核心内容，本知识点包括以下 8 个要点：	==8==

  - *（一）按外汇买卖交割期限不同划分*
    - **按外汇买卖交割期限不同划分**：即期汇率与远期汇率。
  - *（二）即期汇率（Spot Rate）*
    - **即期汇率（Spot Rate）**：即期外汇交易所采用的汇率，是外汇市场上用得最多的汇率。
  - *（三）远期汇率（Forward Rate）*
    - **远期汇率（Forward Rate）**：指外汇买卖成交后，在约定的到期日进行外汇交割所使用的汇率，一般为1—6个月或12个月进行交割的为多。
  - *（四）远期汇率的两种报价方法*
    - **远期汇率的两种报价方法**：☆直接报价（直接报出不同交割期限的远期买入价和卖出价，如东京某银行报6个月期美元兑日元汇价为 USD1=JPY110.10/30，银行对一般客户以及日本、瑞士等国银行间远期外汇买卖采用此法）；☆远期差价（报出远期汇率比即期汇率高或低的点数，用升水、贴水、平价表示，升、贴水是针对外汇而言的）。
  - *（五）远期汇率的含义与计算结论*
    - **远期汇率的含义与计算结论**：以即期汇率为基础，高出的差额称作升水（Premium）；低出的差额称作贴水（Discount）；相等称作平价（Par）。
  - *（六）直接标价法下计算公式*
    - **直接标价法下计算公式**：远期汇率 = 即期汇率 + 升水点数；或 远期汇率 = 即期汇率 - 贴水点数（点数前大后小为贴水，前小后大为升水）。
  - *（七）间接标价法下计算公式*
    - **间接标价法下计算公式**：远期汇率 = 即期汇率 - 升水点数；或 远期汇率 = 即期汇率 + 贴水点数（点数前大后小为外币升水/本币贴水，前小后大为外币贴水/本币升水）。
  - *（八）实务报价表（p2_13）*
    - **实务报价表（p2_13）**：Euro ($/€) 与 Yen (¥/$) 的即期、Cash rates（1 week 至 1 yr）及 Swap rates（2 yr 至 5 yr）的 Mid Rates、Bid、Ask 报价，其中 Mid rates 为 Bid 和 Ask 的算术平均。`,isCore:!0},{id:18,chapterId:2,chapterTitle:"第二章 外汇与汇率",sectionId:"2.1",sectionTitle:"第一节 外汇与汇率基础（标价法与汇率种类）",title:"固定/浮动汇率、官方/市场汇率、单一/复汇率与开盘/收盘汇率 (p2_14-17)",points:4,content:`- 根据课件核心内容，本知识点包括以下 4 个要点：	==4==

  - *（一）按汇率制度划分（p2_14）*
    - **按汇率制度划分（p2_14）**：固定汇率（Fixed Exchange Rate）指汇率基本固定，波动仅限定在一定的幅度内，当波动超出规定界限，中央银行有义务进行干预与维持；浮动汇率（Float Exchange Rate）指各国货币之间的汇率波动不受限制，而听任外汇市场供求关系自发波动的汇率。
  - *（二）按国家对汇率管制的宽严程度划分（p2_15）*
    - **按国家对汇率管制的宽严程度划分（p2_15）**：官方汇率（Official Rate）指一国货币当局对本币规定并公开发布的汇率，凡规定官方汇率的国家，除有关法令允许外的一切外汇交易均须据此进行；市场汇率（Market Rate）是在外汇市场上买卖外汇的实际汇率，由外汇的供求关系而形成。
  - *（三）按政府允许存在的汇率种类划分（p2_16）*
    - **按政府允许存在的汇率种类划分（p2_16）**：单一汇率（Single Rate）指无论对贸易或非贸易用途、经常项目或资本项目的交易都按同一汇率买卖外汇；多重汇率（Multiple Rate）也称复汇率，指在一个国家内，就一种货币而言，政府规定几种同时并存的官方汇率。
  - *（四）按银行营业时间划分（p2_17）*
    - **按银行营业时间划分（p2_17）**：开盘汇率（开盘价）是外汇银行在一个营业日刚开始营业、进行外汇买卖时使用的汇率；收盘汇率（收盘价）是外汇银行在一个营业日外汇交易终了时使用的汇率。`,isCore:!0},{id:19,chapterId:2,chapterTitle:"第二章 外汇与汇率",sectionId:"2.1",sectionTitle:"第一节 外汇与汇率基础（标价法与汇率种类）",title:"名义汇率、实际汇率与有效汇率 (p2_18-21)",points:5,content:`- 根据课件核心内容，本知识点包括以下 5 个要点：	==5==

  - *（一）从衡量货币价值的角度划分*
    - **从衡量货币价值的角度划分**：名义汇率、实际汇率、有效汇率。
  - *（二）名义汇率（Nominal Exchange …*
    - **名义汇率（Nominal Exchange Rate）**：公开使用、未经调整的汇率（官方公布汇率、含有通货膨胀因素的汇率、显性汇率），随外汇市场变化而变动，不能完全真实反映两国货币的实际购买力。
  - *（三）实际汇率（Real Exchange Rate）*
    - **实际汇率（Real Exchange Rate）**：又称真实汇率，是一种对价格进行调整的名义汇率。
  - *（四）有效汇率（Effective Rate）*
    - **有效汇率（Effective Rate）**：是各种双边汇率的加权平均（如美元指数）。计算公式：A币的有效汇率 = Σ(A币对i币的汇率 × 权数)。
  - *（五）实务数据示例（p2_21）*
    - **实务数据示例（p2_21）**：国际清算银行（BIS）编制的各国名义有效汇率（Nominal effective exchange rates）与实际有效汇率月度指数表（基期 2010=100）。`,isCore:!0},{id:20,chapterId:2,chapterTitle:"第二章 外汇与汇率",sectionId:"2.2",sectionTitle:"第二节 汇率的决定及其影响因素",title:"金本位制与纸币本位制下的汇率决定 (p2_22-28)",points:5,content:`- 根据课件核心内容，本知识点包括以下 5 个要点：	==5==

  - *（一）金本位制下的汇率（1816~1936年）*
    - **金本位制下的汇率（1816~1936年）**：各国铸币都有法定的含金量，铸币平价（Mint Par / Specie Par）是两国铸币的含金量之比，构成金本位制度下汇率决定的基础。
  - *（二）黄金输送点（Gold Transport P…*
    - **黄金输送点（Gold Transport Point）**：铸币平价加上各项费用（运费、保险费等）为外汇输出点（黄金输出点），铸币平价减去各项费用为外汇输入点（黄金输入点）。市场汇率随外汇供求关系围绕铸币平价在黄金输送点之间上下波动。
  - *（三）纸币本位制下的汇率*
    - **纸币本位制下的汇率**：纸币是价值的一种代表，两国纸币之间的汇率可用两国纸币各自所代表的价值量之比来确定，受外汇市场供求状况和各国社会经济条件影响。
  - *（四）纸币购买力的概念*
    - **纸币购买力的概念**：指单位纸币购买商品或劳务的能力，是纸币所代表的价值和商品价值对比的结果。单位纸币买回的同种商品越多，购买力越高，所代表的价值量越大。
  - *（五）核心结论（p2_28）*
    - **核心结论（p2_28）**：金本位制下汇率决定基础是铸币平价；纸币本位制下汇率决定基础是购买力平价。`,isCore:!0},{id:21,chapterId:2,chapterTitle:"第二章 外汇与汇率",sectionId:"2.2",sectionTitle:"第二节 汇率的决定及其影响因素",title:"影响汇率变动的九大主要因素 (p2_29-35)",points:9,content:`- 根据课件核心内容，本知识点包括以下 9 个要点：	==9==

  - *（一）(一) 相对通货膨胀率*
    - **(一) 相对通货膨胀率**：1) 若一国通胀率高于他国，短期内外国商品显得相对便宜 → 出口↓ 进口↑ → 本币汇率↓；2) 预期该国货币还将进一步贬值 → 纷纷抛出该国货币 → 该国货币汇率↓。
  - *（二）(二) 国际收支*
    - **(二) 国际收支**：国际收支顺差 → 本币↑；国际收支逆差 → 本币↓。
  - *（三）(三) 相对利率水平*
    - **(三) 相对利率水平**：利率水平高于他国 → 资本流入（资本流出↓）→ 本币↑；反之，本币汇率下跌。
  - *（四）(四) 经济增长率*
    - **(四) 经济增长率**：1) 从短期来看，经济高增长 → 进口↑ → 本币↓；2) 从长期来看，投资收益率较高 → 外资流入↑，且劳动生产率↑ → 出口↑ → 本币↑。
  - *（五）(五) 汇率政策*
    - **(五) 汇率政策**：为扩大出口、限制进口，往往压低本币汇率；为鼓励资本输出、增强本币信心、提高本币国际地位，往往高估本币汇率。
  - *（六）(六) 外汇投机力量的影响*
    - **(六) 外汇投机力量的影响**：大投机家的一句话、一个动作都会对汇市产生影响（如1997年6月下旬索罗斯预言泰铢贬值）。投机者预计某币将升值 → 买进该币；预计将贬值 → 抛出该币。
  - *（七）(七) 心理预期因素*
    - **(七) 心理预期因素**：盲目跟风（与股市类似），人人看好A币（预期A币将涨）→ 买入A币 → 升势难以遏制；反之，跌势难以遏制。
  - *（八）(八) 政治因素*
    - **(八) 政治因素**：政权更迭、战争、领导人的身体状况、领导人辞职等因素都会影响汇率。
  - *（九）(九) 外汇干预*
    - **(九) 外汇干预**：中央银行干预外汇市场影响汇率。`,isCore:!0},{id:22,chapterId:2,chapterTitle:"第二章 外汇与汇率",sectionId:"2.2",sectionTitle:"第二节 汇率的决定及其影响因素",title:"汇率变动对经济的影响 (p2_35-37)",points:7,content:`- 根据课件核心内容，本知识点包括以下 7 个要点：	==7==

  - *（一）(一) 对进出口贸易收支的影响*
    - **(一) 对进出口贸易收支的影响**：本币↓ → 出口↑ 进口↓；本币↑ → 出口↓ 进口↑。
  - *（二）(二) 对外汇储备的影响*
    - **(二) 对外汇储备的影响**：1. 对储备规模的影响；2. 对外汇储备实际价值的影响。
  - *（三）(三) 对国际资本流动与对外债务的影响*
    - **(三) 对国际资本流动与对外债务的影响**：1. 短期资本：预期某国货币汇率将↓ → 抛出其货币及金融资产 → 短期资本流出↑；2. 直接投资：本币↓ → 同样数额的外币可兑换更多的本币 → 可购买更多的生产要素（土地、劳力）→ 外资流入↑；3. 对外债务：本币↓ → 不利于本国还债。
  - *（四）(四) 对国内就业、国民收入的影响*
    - **(四) 对国内就业、国民收入的影响**：本币贬值 → 出口↑ 进口↓ → 国内生产扩大（如果存在闲置生产要素）→ 就业↑ 国民收入↑。
  - *（五）(五) 对国内物价水平的影响*
    - **(五) 对国内物价水平的影响**：1. 本币↓ → 出口↑ 进口↓ → 物价↑；2. 本币↓ → 以本币表示的进口商品价格↑、进口原材料与中间品本币价格↑ → 物价↑。
  - *（六）(六) 对国内资源配置的影响*
    - **(六) 对国内资源配置的影响**：1. 本币↓ → 出口↑ → 出口部门利润↑ → 出口部门发展较快 → 流入出口部门的资源↑；2. 本币↓ → 进口商品本币价格↑ → 进口替代品价格↑ → 生产进口替代品部门的利润↑ → 其发展较快 → 资源流入↑。
  - *（七）(七) 对世界经济的影响（主要针对大国）*
    - **(七) 对世界经济的影响（主要针对大国）**：1. 汇率不稳定不利于成本和收益核算，不利于国际贸易和国际投资的发展；2. 通过金融交易以对资产保值或投机易引起国际金融形势动荡；3. 对国际储备货币体系影响较大（不断贬值的储备货币在国际储备货币体系中所占份额下降）。`,isCore:!0},{id:23,chapterId:2,chapterTitle:"第二章 外汇与汇率",sectionId:"2.2",sectionTitle:"第二节 汇率的决定及其影响因素",title:"汇率预测方法：市场预测法与基础因素预测法 (p2_38-43)",points:5,content:`- 根据课件核心内容，本知识点包括以下 5 个要点：	==5==

  - *（一）市场预测法——即期汇率预测法（随机游走模型）*
    - **市场预测法——即期汇率预测法（随机游走模型）**：如果某种货币汇率波动较小、外汇市场较平稳，当期即期汇率就是下一期即期汇率的预期：ES_{t+1} = S_t。
  - *（二）市场预测法——远期汇率预测法*
    - **市场预测法——远期汇率预测法**：在国际金融市场套利机制作用下，远期汇率应该是未来即期汇率的无偏估计，即 ES_{t+1} = F_t（F_t 为第 t 期市场上标示的第 t+1 期的远期汇率）。
  - *（三）基础因素预测法（一元回归模型）步骤*
    - **基础因素预测法（一元回归模型）步骤**：(1) 建立数学模型；(2) 选择变量；(3) 进行回归分析，确定参数；(4) 方程检验（R²与F检验）；(5) 利用模型进行预测。
  - *（四）一元回归模型（利率平价理论模型，p2_41）*
    - **一元回归模型（利率平价理论模型，p2_41）**：ES_{t+1} = a·F_{t+1} + b，F_{t+1} = (1+ρ)·S_t，ρ = (i_{t+1} - i*_{t+1}) / (1 + i*_{t+1})。其中 b 为随机误差（合理预期下 Eb=0）。以1984—1996年法郎季度数据回归得 S_{t+1} = 0.351·F_{t+1} + 3.367（F=23.312>4.08通过显著性检验，但 R²=0.322 拟合优度较低）。
  - *（五）多元回归模型预测（p2_43）*
    - **多元回归模型预测（p2_43）**：ES_{t+1} = a·F_{t+1} + b·(y - y*)，其中 y、y* 表示第 t 期本国和外国的 GDP 增长率，a、b 为参数。`,isCore:!0},{id:24,chapterId:2,chapterTitle:"第二章 外汇与汇率",sectionId:"2.2",sectionTitle:"第二节 汇率的决定及其影响因素",title:"汇率预测评估、预测调整与实务预测方法 (p2_44-47)",points:4,content:`- 根据课件核心内容，本知识点包括以下 4 个要点：	==4==

  - *（一）预测评估*
    - **预测评估**：检验预测准确性，一般置信度为95%（特殊情况90%）。用误差额 = |(1)预测值 - (2)实际值| 和误差率 = 误差额 / 实际值 反映偏差。
  - *（二）预测调整*
    - **预测调整**：若检验发现预测模型存在系统偏差，且计算出偏差数量大小，应对预测值进行修正（例如实证得实际值 S = 0.88·Ŝ，则调整后预测值 = 模型预测值 × 0.88）。
  - *（三）实务汇率预测方法框架（p2_45*
    - **实务汇率预测方法框架（p2_45**，Exchange Rate Forecasting in Practice）：按 Short run / Long run 与 Fixed rate / Floating rate 四种组合推荐方法。例如：短期浮动汇率下 <30天采用随机游走（random walk），30~90天采用远期汇率，90~360天结合趋势技术分析与基本面分析；长期浮动汇率聚焦通胀基本面与PPP、经济增长与稳定性指标、长期趋势波浪分析。
  - *（四）摩根大通（JPMC）预测准确度实证（p2_4…*
    - **摩根大通（JPMC）预测准确度实证（p2_46-47）**：展示90天远期预测与月度实际平均汇率（US$/€ 与 ¥/$）的对比曲线。`,isCore:!0},{id:25,chapterId:2,chapterTitle:"第二章 外汇与汇率",sectionId:"2.3",sectionTitle:"第三节 西方汇率理论简介",title:"汇率超调理论（Exchange Rate Overshooting） (p2_49)",points:3,content:`- 根据课件核心内容，本知识点包括以下 3 个要点：	==3==

  - *（一）核心机制*
    - **核心机制**：当货币当局（如美联储）在 t_1 时刻宣布扩张性货币政策（增加货币供给）时，本币利率立即下降。
  - *（二）短期反应*
    - **短期反应**：外汇市场立即对较低的利差作出反应，驱动汇率从初始均衡 S_0 迅速贬值至 S_1，贬值幅度超过长期均衡水平 S_2，这种现象称为“汇率超调”（Overshooting）。
  - *（三）长期回调*
    - **长期回调**：随着时间推移（至 t_2），货币政策的物价效应逐步传导，商品价格粘性消除，购买力平价（PPP）发挥作用，汇率从 S_1 回调并收敛至长期均衡水平 S_2（S_2 弱于 S_0，但强于超调点 S_1）。`,isCore:!1},{id:26,chapterId:2,chapterTitle:"第二章 外汇与汇率",sectionId:"2.3",sectionTitle:"第三节 西方汇率理论简介",title:"购买力平价学说（Purchasing Power Parity, PPP） (p2_50-59)",points:9,content:`- 根据课件核心内容，本知识点包括以下 9 个要点：	==9==

  - *（一）理论渊源与核心思想*
    - **理论渊源与核心思想**：由瑞典经济学家卡塞尔（Gustav Cassel）于1922年系统论述。基本观点：人们接受一国货币是因为它具有对商品和劳务的购买力；两国货币的汇率就是两国货币内在购买力之比，即两国物价水平之反比。
  - *（二）前提条件——一价定律（One Price R…*
    - **前提条件——一价定律（One Price Rule）**：如果不考虑交易成本等因素，同种可贸易商品在各地的价格是一致的。前提：①位于不同地区的该商品同质；②该商品价格能够灵活调整，不存在价格粘性。
  - *（三）绝对购买力平价*
    - **绝对购买力平价**：在某一时点上，两国货币的汇率等于两国货币购买力之比。直接标价法下：e = P_d / P_f（P_d 为用本币表示的本国一篮子商品价格，P_f 为用外币表示的外国一篮子商品价格）。
  - *（四）相对购买力平价*
    - **相对购买力平价**：汇率会随着两国通货膨胀率的差异而调整。公式：e = (P_d / P_f) × Θ（Θ为常数）；两边取对数再求导得：Δe / e = ΔP_d / P_d - ΔP_f / P_f。短期汇率会偏离购买力平价，长期名义汇率与购买力存在长期均衡关系。
  - *（五）汇率传递（Exchange Rate…*
    - **汇率传递（Exchange Rate Pass-Through，p2_55）：衡量进出口产品价格对汇率变动的反应程度，即产品价格变动百分比除以汇率变动百分比（不完全传递时部分汇率变动由厂商吸收）。**
  - *（六）中国应用与实证（p2_56-57）*
    - **中国应用与实证（p2_56-57）**：我国建国初期（1949—1952年）采用“国内外物价对比法”和“参照出口换汇成本变化调整”方法（1981年内部贸易结算价 US$1=RMB2.8000 即基于1978年出口平均换汇成本 RMB2.5300 加10%利润）。何泽荣、邹宏元（1995）实证表明1978—1994年中美两国物价水平变动确实是影响 RMB 与 US$ 汇率的主要因素。
  - *（七）理论贡献（p2_58）*
    - **理论贡献（p2_58）**：1. 开辟了从货币数量角度分析汇率的先河；2. 为各国纸币定值和比较提供了共同基础；3. 揭示了汇率变动的长期原因在于通货膨胀。
  - *（八）理论缺陷（p2_58）*
    - **理论缺陷（p2_58）**：1. 过分强调物价水平决定汇率的唯一作用，忽视其他因素；2. 商品价格变动较缓慢、汇率变动迅速，理论与实际相背离；3. 实际运算（物价指数与商品篮子选择）有一定困难。
  - *（九）巨无霸汉堡指数（The Big Ma…*
    - **巨无霸汉堡指数（The Big Mac Hamburger Standard，p2_59）：《经济学人》利用全球各地麦当劳巨无霸汉堡售价测算购买力平价与汇率高估/低估程度的著名实证案例。**`,isCore:!0},{id:27,chapterId:2,chapterTitle:"第二章 外汇与汇率",sectionId:"2.3",sectionTitle:"第三节 西方汇率理论简介",title:"利率平价说（Covered Interest-Rate Parity, CIP） (p2_60-67)",points:5,content:`- 根据课件核心内容，本知识点包括以下 5 个要点：	==5==

  - *（一）理论提出与基本观点*
    - **理论提出与基本观点**：由英国经济学家凯恩斯首先提出。基本观点：汇率的远期差价是由两国利率差异决定的；高利率国家货币在期汇市场上必定贴水，低利率国家货币在期汇市场上必定升水。
  - *（二）数学推导（p2_61, 65-66）*
    - **数学推导（p2_61, 65-66）**：设本国利率 Ia，外国利率 Ib，即期汇率 Es，远期汇率 Ef（直接标价法）。1单位本币国内投资收益为 (1 + Ia)；国外投资并做远期套期保值收益为 (1/Es)·(1 + Ib)·Ef。抛补套利均衡时：1 + Ia = (Ef / Es)·(1 + Ib)，即 Ef / Es = (1 + Ia) / (1 + Ib)。
  - *（三）远期汇率水率公式*
    - **远期汇率水率公式**：令远期汇率水率 P = (Ef - Es) / Es，整理得 P·(1 + Ib) = Ia - Ib。因 P 和 Ib 都是小于1的小数，省略高阶小项 P×Ib，得近似公式：P ≈ Ia - Ib。若 Ia > Ib，P > 0，远期外汇升水；若 Ia < Ib，P < 0，远期外汇贴水。
  - *（四）交叉汇率计算经验法则（p2_63）*
    - **交叉汇率计算经验法则（p2_63）**：(1) 两种汇率的标价方法相同（即其标价的被报价货币相同），将竖号左右的相应数字交叉相除；(2) 两种汇率的标价方法不同（即其标价的被报价货币不同），将竖号左右的相应数字同边相乘。
  - *（五）利率平价说的三大缺陷（p2_67）*
    - **利率平价说的三大缺陷（p2_67）**：(1) 没有考虑交易成本因素（如银行手续费、邮费等），抛补套利在达到利率平价前就会停止；(2) 假定不存在资本流动障碍，事实上各国存在不同程度的外汇管制；(3) 假定套利资金规模是无限的，而现实中资金是有限的。`,isCore:!0},{id:28,chapterId:2,chapterTitle:"第二章 外汇与汇率",sectionId:"2.3",sectionTitle:"第三节 西方汇率理论简介",title:"资产市场说与蒙代尔-弗莱明模型（IS-LM-BP）政策效应 (p2_68-73)",points:5,content:`- 根据课件核心内容，本知识点包括以下 5 个要点：	==5==

  - *（一）资产市场说三大分支（p2_68）*
    - **资产市场说三大分支（p2_68）**：1. 弹性价格货币分析法；2. 黏性价格货币分析法；3. 资产组合平衡分析法。
  - *（二）附实证图表（p2_69-71）*
    - **附实证图表（p2_69-71）**：物价与汇率变动对比（1973年1月—1990年1月）及各国 GDP_PPP（2009、2014）对比图。
  - *（三）蒙代尔-弗莱明模型（IS-LM-BP*
    - **蒙代尔-弗莱明模型（IS-LM-BP**，资本完全流动即 BP=0 为水平线）下不同汇率制度的宏观政策效应对比（p2_72-73）：
  - *（四）固定汇率制（财政政策有效，货币政策无效，p2…*
    - **固定汇率制（财政政策有效，货币政策无效，p2_72）**：①扩张货币政策：LM右移至LM'，利率下降、资本外流、BP逆差；为维持固定汇率，货币当局抛外汇、收本币，LM左移回原点E，国民收入Y没有增加（无效）。②扩张财政政策：IS右移至IS'，投资增加、利率上升、资本流入→BP顺差→本币升值压力；为维持固定汇率，货币当局抛本币、买外汇，LM右移至新均衡点E'，国民收入从Y_0增至Y_1（有效）。
  - *（五）浮动汇率制（货币政策有效，财政政策无效，p2…*
    - **浮动汇率制（货币政策有效，财政政策无效，p2_73）**：①扩张财政政策：IS右移至IS'，利率上升、资本流入、BP顺差→本币汇率上升（升值）→进口↑、出口↓→IS左移回原点E，国民收入Y没有增加（无效）。②扩张货币政策：货币供给增加，利率下降、资本流出、BP逆差→本币汇率下降（贬值）→出口↑、进口↓→IS右移至IS'，达到新均衡点E'，国民收入从Y_0增至Y_1（有效）。`,isCore:!0},{id:29,chapterId:3,chapterTitle:"第三章 汇率制度与外汇管制",sectionId:"3.1",sectionTitle:"货币局制度、香港联系汇率制度与美元化",title:"香港联系汇率制度与货币局制度运行机制 (p3_1-2)",points:6,content:`- 根据课件核心内容，本知识点包括以下 6 个要点：	==6==

  - *（一）固定汇率锚定*
    - **固定汇率锚定**：USD 1 = HK$ 7.8，核心原则为“HK$ = Confidence（信心）”。
  - *（二）发行市场与外汇市场双层机制*
    - **发行市场与外汇市场双层机制**：发钞银行（3家）向货币当局以 USD 1 = HK$ 7.8 换取负债证明书发行港币；外汇市场上持牌银行间汇率围绕7.8上下波动。
  - *（三）自动套利稳定机制*
    - **自动套利稳定机制**：(1)当香港出现逆差时，美元汇率上升（如升至8.0），银行开始套汇（向货币当局以7.8兑美元后在市场卖出），促使汇率回落；(2)套汇导致港币回笼、汇率下降（如降至7.6）时反向套汇。
  - *（四）货币局制度特征*
    - **货币局制度特征**：1. 100%外汇储备发行准备；2. 货币自由兑换；3. 汇率固定。
  - *（五）优缺点*
    - **优缺点**：优点是有利于国际贸易和投资，巩固金融中心地位；缺点是1. 易受外部利率冲击影响；2. 完全丧失货币政策独立性；3. 固定汇率容易招致投机攻击。
  - *（六）应对投机攻击（p3_2）*
    - **应对投机攻击（p3_2）**：投机者以少量自有资金并大量借入港币在外汇市场抛售港币买入美元（企图压低港币汇率赚取差价）；货币当局维持港币汇率稳定的两项措施：①向市场抛售美元；②提高港币拆借（借入）利率。`,isCore:!0},{id:30,chapterId:3,chapterTitle:"第三章 汇率制度与外汇管制",sectionId:"3.1",sectionTitle:"货币局制度、香港联系汇率制度与美元化",title:"美元化汇率制度及采用国家和地区 (p3_3-4)",points:2,content:`- 根据课件核心内容，本知识点包括以下 2 个要点：	==2==

  - *（一）美元化（Dollarization）…*
    - **美元化（Dollarization）指一国放弃本国货币，采用美元（或其他强币）作为法定货币流通。**
  - *（二）表13-4（截至2011年5月11日）统计*
    - **表13-4（截至2011年5月11日）统计**：单独采用美元（10个，如厄瓜多尔、萨尔瓦多、巴拿马等）；美元和其他共同货币（4个，如柬埔寨、黎巴嫩、利比里亚、津巴布韦）；采用欧元（6个，如安道尔、科索沃、梵蒂冈、黑山、圣马力诺、摩洛哥）；新西兰元（4个）；澳大利亚元（3个）；南非兰特（4个）；其他（7个）；以及东加勒比货币同盟（6个）、西非经济货币联盟（8个）、中非经济与货币共同体（6个）。`,isCore:!1},{id:31,chapterId:3,chapterTitle:"第三章 汇率制度与外汇管制",sectionId:"3.2",sectionTitle:"第二节 外汇管制与货币自由兑换",title:"外汇管制的概念与内容 (p3_5)",points:2,content:`- 根据课件核心内容，本知识点包括以下 2 个要点：	==2==

  - *（一）外汇管制（Exchange Rest…*
    - **外汇管制（Exchange Restriction，又称外汇管理 Exchange administration）：广义指一国政府对外汇的收支、存储、买卖、借贷、转移等所采取的法令、法规及制度、措施等；狭义指一国对经常项目、资本和金融项目所采取的有限制性意义的管制措施。**
  - *（二）外汇管制内容*
    - **外汇管制内容**：1. 对经常账户的外汇管制；2. 对金融账户的外汇管制；3. 对汇率和外汇市场的管制；4. 对金融机构外汇业务的管理。`,isCore:!1},{id:32,chapterId:3,chapterTitle:"第三章 汇率制度与外汇管制",sectionId:"3.2",sectionTitle:"第二节 外汇管制与货币自由兑换",title:"外汇管制的方式与效应 (p3_6-7)",points:3,content:`- 根据课件核心内容，本知识点包括以下 3 个要点：	==3==

  - *（一）管制方式*
    - **管制方式**：1. 数量管制（对外汇买卖的数量进行限制，包括外汇结汇控制和外汇配给控制）；2. 价格管制（对外汇买卖的价格即汇率进行限制），分为(1)间接管制（以外汇平准基金为缓冲体直接干预外汇市场稳定汇率）和(2)直接管制（规定各项外汇收支按何种汇率交易，通常采取本币定值过高 Currency Overvaluation 和复汇率制 Multiple Exchange Rate System）。
  - *（二）收益*
    - **收益**：保护本国产业；维持币值稳定或汇率平稳变动以利国内经济；防止资本大量涌入或外逃；便于国内财政、货币政策推行；有利于实现政治、经济意图。
  - *（三）成本*
    - **成本**：阻碍国际贸易正常发展；阻碍国际投资正常发展；降低资源有效分配和利用；破坏正常价格关系，阻碍公平竞争市场建立；增加交易成本及行政费用；增加国际贸易摩擦；导致寻租行为、滋生腐败等。`,isCore:!1},{id:33,chapterId:3,chapterTitle:"第三章 汇率制度与外汇管制",sectionId:"3.2",sectionTitle:"第二节 外汇管制与货币自由兑换",title:"货币自由兑换与汇率操纵 (p3_8-10)",points:4,content:`- 根据课件核心内容，本知识点包括以下 4 个要点：	==4==

  - *（一）货币自由兑换定义*
    - **货币自由兑换定义**：一国的货币当局对该国及外国的居民与非居民的货币兑换以及资金流出入不做限制。
  - *（二）有限自由兑换与完全自由兑换*
    - **有限自由兑换与完全自由兑换**：经常账户对应IMF“第八条款国”；资本账户按IMF《汇兑安排与汇兑限制年报》（七大类40项）评估，我国处于可兑换、基本可兑换、部分可兑换、不可兑换混合状态。
  - *（三）货币自由兑换的4个条件*
    - **货币自由兑换的4个条件**：健康的宏观经济环境、健全的微观经济主体、良好的国际收支状况、合适的汇率制度与汇率水平。
  - *（四）汇率操纵（Exchange Rate…*
    - **汇率操纵（Exchange Rate Manipulation，又称货币操纵 Currency Manipulation）：《国际货币基金协定》第4条规定成员国应避免操纵汇率或国际货币体系以阻碍国际收支有效调整或取得不公平竞争优势；2007年《对成员国政策双边监督的决定》指出，当一国以汇率为目标，通过引致汇率变动或阻止汇率变动、采取低估方式保持低估汇率以达到增加净出口目的时，即认定为汇率操纵。**`,isCore:!0},{id:34,chapterId:3,chapterTitle:"第三章 汇率制度与外汇管制",sectionId:"3.3",sectionTitle:"人民币汇率的发展与汇率改革",title:"人民币汇率的七个历史发展阶段 (p3_11-19)",points:7,content:`- 根据课件核心内容，本知识点包括以下 7 个要点：	==7==

  - *（一）第一阶段（1949—1952）*
    - **第一阶段（1949—1952）**：频繁波动。无含金量，汇率无法按两国货币黄金平价确定；1. 汇率安排钉住美元，实行浮动；2. 调整依据国内外物价对比变动；3. 人民币币值不断提高，外汇水平呈下降趋势。
  - *（二）第二阶段（1953—1973）*
    - **第二阶段（1953—1973）**：相对稳定。实行汇率“压制”和高估，主要采取与主要国家货币挂钩办法，汇率对贸易调节功能基本消失。1955年1月15日，US$1 = RMB 2.4618，保持近16年未变；直到1971年12月美元贬值7.89%时调至 US$1 = RMB 2.2673。
  - *（三）第三阶段（1973—1980）*
    - **第三阶段（1973—1980）**：钉住一篮子货币（A Basket of Currencies）。1973年2月后改用一篮子货币，期间权重七次调整，仅反映人民币相对变动，未反映自身价值含量。
  - *（四）第四阶段（1981—1984）*
    - **第四阶段（1981—1984）**：双重官方汇率。1978年外贸体制改革后，1981年1月1日起实行两种牌价：贸易内部结算价 USD1 = RMB 2.8，官方牌价（非贸易价格）2.50；1985年1月1日公开牌价与内部结算价持平，取消结算价。
  - *（五）第五阶段（1985—1993）*
    - **第五阶段（1985—1993）**：官方与市场汇率并存。1979年实行外汇留成，1986年起开办调剂业务，1988年设立调剂中心形成调剂价格；官方汇率多次较大幅度贬值（1986年7月调至3.70，1989年11月4.72，1990年12月5.21），外汇调剂价最高达10元以上（1993年1:8.7）。
  - *（六）第六阶段（1994—2005）*
    - **第六阶段（1994—2005）**：汇率并轨，保持稳定。1993年12月28日人民银行发布公告，1994年1月1日起汇率并轨，实行以市场供求为基础的、单一的、有管理的浮动汇率制（1997年亚洲金融危机后基本钉住美元在1:8.28左右）。
  - *（七）第七阶段（2005年7月21日以来）*
    - **第七阶段（2005年7月21日以来）**：稳中有升。2005年7月21日19时美元对人民币调整为1:8.11元，开始实行以市场供求为基础、参考一篮子货币进行调节、有管理的浮动汇率制度。`,isCore:!0},{id:35,chapterId:3,chapterTitle:"第三章 汇率制度与外汇管制",sectionId:"3.3",sectionTitle:"人民币汇率的发展与汇率改革",title:"人民币汇率改革与8.11汇改机制 (p3_20-21)",points:3,content:`- 根据课件核心内容，本知识点包括以下 3 个要点：	==3==

  - *（一）2005年汇改篮子货币确定原则*
    - **2005年汇改篮子货币确定原则**：着重考虑商品和服务的贸易权重，可能包含11种货币（美元、欧元、英镑、日元、韩元、新加坡元、俄罗斯卢布、澳元、马来西亚林吉特、泰国铢、加元等）。
  - *（二）11汇改（2015年8月11日起）*
    - **11汇改（2015年8月11日起）**：做市商在每日银行间外汇市场开盘前，参考上日银行间外汇市场收盘汇率，综合考虑外汇供求及国际主要货币汇率变化向中国外汇交易中心提供中间价报价。
  - *（三）2016年2月央行明确中间价形成机制*
    - **2016年2月央行明确中间价形成机制**：“参考一篮子货币” + “参考收盘价”。目前由14家做市银行负责报价，交易中心去掉最高和最低报价后对其他报价求平均，每日9:15公布官方中间价。`,isCore:!1},{id:36,chapterId:3,chapterTitle:"第三章 汇率制度与外汇管制",sectionId:"3.4",sectionTitle:"货币国际化与利弊分析",title:"货币国际化定义与国际经验借鉴 (p3_22-23)",points:2,content:`- 根据课件核心内容，本知识点包括以下 2 个要点：	==2==

  - *（一）货币国际化功能矩阵*
    - **货币国际化功能矩阵**：交易媒介（私人：外汇市场交易货币、国际贸易/金融交易货币；官方：外汇市场干预货币）；计价单位（私人：国际贸易和国际金融交易计价货币；官方：钉住的名义锚）；价值储藏（私人：外汇资产；官方：外汇储备）。
  - *（二）货币国际化的经验借鉴*
    - **货币国际化的经验借鉴**：1. 以发展本国经济为基础；2. 完善金融市场，建立功能完备的外汇市场；3. 推进人民币的区域化进而逐步推进国际化发展；4. 逐步推进资本项目完全自由兑换；5. 在日益开放的环境中保持货币政策的独立性。`,isCore:!1},{id:37,chapterId:3,chapterTitle:"第三章 汇率制度与外汇管制",sectionId:"3.4",sectionTitle:"货币国际化与利弊分析",title:"人民币国际化的利弊分析 (p3_24-26)",points:4,content:`- 根据课件核心内容，本知识点包括以下 4 个要点：	==4==

  - *（一）对企业而言*
    - **对企业而言**：1. 人民币贸易结算，降低汇率风险和节省汇兑成本；2. 降低企业融资成本，解决货币错配问题；3. 提高企业竞争力，助力企业走出去，融入经济全球化。
  - *（二）对金融机构而言*
    - **对金融机构而言**：1. 增加人民币海外业务，提高金融机构利润；2. 提高中国金融机构的竞争力，增加市场流动性，央行可为金融机构提供最后贷款人保护；3. 促进人民币衍生品市场发展；4. 增加金融市场的广度和深度，促进上海国际金融中心建设和香港离岸金融中心发展。
  - *（三）从战略角度来看*
    - **从战略角度来看**：1. 获取广义铸币税（若取得大宗商品市场定价权，可在世界范围内用人民币购买资源，避免美元流动性限制）；2. 缓解外汇储备积累压力，降低储备资产缩水风险，减少对美国经济体的依赖；3. 成为储备货币，提升中国国际地位。
  - *（四）弊端分析*
    - **弊端分析**：1. 对中国经济金融稳定产生一定影响（实际汇率与名义汇率、即期/利率与预期偏离会引发套利与短期投机性资本流动）；2. 增加宏观调控的难度（境外流通的人民币会在国内紧缩加息时择机而入，增加供给从而削弱货币政策效应）；3. 加大人民币现金管理和监测的难度（跨境现金异常流动影响金融稳定并增加反假币、反洗钱困难）。`,isCore:!0},{id:38,chapterId:4,chapterTitle:"第四章 外汇交易与外汇风险",sectionId:"4.1",sectionTitle:"第一节 外汇市场概述",title:"外汇市场概述框架与24小时全球交易时区 (p4_2-3)",points:3,content:`- 根据课件核心内容，本知识点包括以下 3 个要点：	==3==

  - *（一）外汇市场概述内容包括*
    - **外汇市场概述内容包括**：一、外汇市场概念；二、外汇市场种类；三、外汇市场特征；四、外汇市场参与者；五、外汇市场作用（数据参考 www.FT.com）。
  - *（二）主要国际金融中心与交易时区（24小时不间断运转）*
    - **主要国际金融中心与交易时区（24小时不间断运转）**：从北京时间早晨5点起，新西兰、澳大利亚汇市开市，然后新加坡、香港、东京等相继开市；下午3点起，欧洲的巴黎、法兰克福、伦敦等相继加入；至晚上8点，北美的纽约、温哥华也开市运转，直到第二天凌晨4点北美收市，外汇市场周而复始地不停运转。
  - *（三）主要中心相对格林威治标准时间（GMT）时差*
    - **主要中心相对格林威治标准时间（GMT）时差**：旧金山（-8）、纽约（-5）、伦敦（0）、巴林（+3）、新加坡（+8）、香港（+8）、东京（+9）。`,isCore:!1},{id:39,chapterId:4,chapterTitle:"第四章 外汇交易与外汇风险",sectionId:"4.1",sectionTitle:"第一节 外汇市场概述",title:"外汇市场交易量特征与分布（BIS统计） (p4_4-7)",points:4,content:`- 根据课件核心内容，本知识点包括以下 4 个要点：	==4==

  - *（一）日内交易活跃度（按小时平均电子外汇转换笔数）*
    - **日内交易活跃度（按小时平均电子外汇转换笔数）**：欧洲开市、伦敦开市及美洲开市重叠时段交易最活跃，亚洲收市及北美下午时段相对回落（据纽约联储2001年统计）。
  - *（二）全球外汇市场日均交易额（1989-2007年…*
    - **全球外汇市场日均交易额（1989-2007年4月日均，十亿美元）**：由即期（Spot）、远期（Forwards）、掉期（Swaps）构成，掉期交易占比最高且整体规模持续快速增长。
  - *（三）全球前十大外汇交易中心（1992-2007年）*
    - **全球前十大外汇交易中心（1992-2007年）**：英国、美国、瑞士、日本、新加坡、香港、澳大利亚、法国、德国、丹麦，其中英国和美国位居前两位。
  - *（四）按货币对统计的外汇市场日均交易份额（…*
    - **按货币对统计的外汇市场日均交易份额（2001、2004、2007年）：均以美元为基准货币对（vs. U.S. Dollar），主要交易货币包括欧元（Euro）、日元（Japanese Yen）、英镑（Pound Sterling）、瑞士法郎（Swiss Franc）、加元（Canadian Dollar）、澳元（Australian Dollar），其中美元/欧元占比最高。**`,isCore:!0},{id:40,chapterId:4,chapterTitle:"第四章 外汇交易与外汇风险",sectionId:"4.2",sectionTitle:"第二节 外汇交易",title:"即期外汇交易（Spot Exchange Transaction） (p4_8-9)",points:3,content:`- 根据课件核心内容，本知识点包括以下 3 个要点：	==3==

  - *（一）含义*
    - **含义**：又称现汇交易，是指买卖双方约定成交后的两个营业日内交割的外汇交易。
  - *（二）交割日（“结算日”、“起息日”）*
    - **交割日（“结算日”、“起息日”）**：(1) 标准交割日：T+2，国际主要外汇市场；(2) 隔日交割：T+1，亚洲、加拿大外汇市场；(3) 当日交割：T+0，香港外汇市场美元对港元交易。
  - *（三）交割规则*
    - **交割规则**：(1) 交割日必须是收款地和付款地的共同营业日，至少应该是付款地的营业日；(2) 遵循“价值抵偿原则”：一项合同的双方必须在同一时间进行交割，以免任何一方因交割不同时而蒙受损失。`,isCore:!1},{id:41,chapterId:4,chapterTitle:"第四章 外汇交易与外汇风险",sectionId:"4.2",sectionTitle:"第二节 外汇交易",title:"远期外汇交易的概念、目的与保值/投机 (p4_10-17)",points:7,content:`- 根据课件核心内容，本知识点包括以下 7 个要点：	==7==

  - *（一）含义*
    - **含义**：也称期汇交易，买卖双方在成交时先就交易的币种、汇率、数额、交割日等达成协议，并以合约形式确定下来，在规定的交割日（到期日）再由双方履行合约、结清有关货币金额收付的外汇交易。
  - *（二）交易运作方式与期限*
    - **交易运作方式与期限**：通过经纪公司进行；交割期通常为1、2、3、6、9、12个月，最常见的是3个月。
  - *（三）目的与作用*
    - **目的与作用**：将一定期限内的浮动汇率变为固定汇率，以规避或减轻汇率变动可能造成的损失。
  - *（四）案例1（进出口商套期保值）*
    - **案例1（进出口商套期保值）**：德国出口商向美国出口10万美元商品，3个月后收款，签合同时汇率$1=€1.20，卖出10万$、3个月期、汇率$1=€1.20的远期合约，无论到期汇率变为€1.25、€1.20或€1.15，均可锁定€120,000收入，避免美元下跌损失；同理，德国进口商进口10万$商品，可签订远期买进10万$期汇合约锁定本币成本，避免美元上涨损失。
  - *（五）案例2（投资者跨市场套利保值）*
    - **案例2（投资者跨市场套利保值）**：伦敦存款利率13%，纽约10%，投资者以10万￡投资赚取3%利差，为避免汇率风险，与银行签订卖出10万￡、3个月期、汇率1￡=1.78$的远期合约（同时即期买10万￡存三个月、远期卖出10万￡卖17.8万$，构成掉期交易）。
  - *（六）套期保值作用*
    - **套期保值作用**：(1) 将合同中规定的将来某时支付或收到的外汇数额进行买卖，避免合同到期时可能出现的汇率风险；(2) 在签订合同时即可计算出本币价值，便于成本核算。
  - *（七）外汇投机*
    - **外汇投机**：不必持有充足的外汇，只需支付少量的保证金即可进行（买空卖空）。`,isCore:!0},{id:42,chapterId:4,chapterTitle:"第四章 外汇交易与外汇风险",sectionId:"4.2",sectionTitle:"第二节 外汇交易",title:"套汇交易：直接套汇与间接套汇（三角套汇） (p4_18-26)",points:7,content:`- 根据课件核心内容，本知识点包括以下 7 个要点：	==7==

  - *（一）概念*
    - **概念**：套汇者利用两个或两个以上外汇市场某些货币在汇率上的差异进行外汇买卖，以套取汇率差额利润的行为。
  - *（二）直接套汇（两地套汇 Space Arbitr…*
    - **直接套汇（两地套汇 Space Arbitrage）**：套汇者利用两个外汇市场汇率差异，贱买贵卖从中赚取汇率差额利润的套汇交易。
  - *（三）直接套汇案例*
    - **直接套汇案例**：纽约市场 USD 1 = € 1.1510 - 1.1540，巴黎市场 USD 1 = € 1.1550 - 1.1580。按贱买贵卖原理，在巴黎市场卖出1美元兑换1.1550欧元，然后在纽约市场卖出1.1540欧元购回1美元，差额0.001欧元即为汇差利润。
  - *（四）间接套汇（三角套汇 Three Po…*
    - **间接套汇（三角套汇 Three Point Arbitrage）判断方法：① 统一标价方法下，把被表示货币的单位统一成1；② 将三个汇率相乘，如果不等于1，有套汇机会；③ 根据乘积大于1还是小于1，判断买卖方向（也可通过交叉汇率 Cross rates 与市场报价对比判断）。**
  - *（五）三角套汇图示示例*
    - **三角套汇图示示例**：纽约 $1=DM1.9100（卖出$100,000买进DM191,000）→ 法兰克福 £1=DM3.7800（卖出DM191,000买进£50,529）→ 伦敦 £1=$2.040（卖出£50,529买进$101,260）。
  - *（六）间接套汇案例*
    - **间接套汇案例**：伦敦 1£=USD 1.6558-1.6578，纽约 1£=€1.6965-1.6975，巴黎 1USD=€1.1503-1.1521。① 在纽约市场卖出美元买入欧元：100,000×1.1503=115,030€；② 在巴黎市场卖出欧元买入英镑：115,030÷1.6975=67,764£；③ 在伦敦市场卖出英镑买入美元：67,764×1.6558=112,203.63$。最终获利12,203.63美元。
  - *（七）英文三角套汇示例（Citibank …*
    - **英文三角套汇示例（Citibank NY / Barclays London / Deutsche Frankfurt）：初始$1,000,000在Barclays按$1.8410/£换得£543,183 → 在Deutsche按€1.5100/£换得€820,206 → 在Citibank按$1.2223/€换得$1,002,538。**`,isCore:!0},{id:43,chapterId:4,chapterTitle:"第四章 外汇交易与外汇风险",sectionId:"4.2",sectionTitle:"第二节 外汇交易",title:"掉期交易（Swap Transaction） (p4_27-29)",points:4,content:`- 根据课件核心内容，本知识点包括以下 4 个要点：	==4==

  - *（一）概念*
    - **概念**：将币种相同但交易方向相反、金额相等、交割日不同的两笔或两笔以上的外汇交易结合起来进行的交易。主要功能是保值，适应于有返回性的外汇交易。
  - *（二）目的*
    - **目的**：通过轧平外汇头寸，避免外汇风险，而不是为了投机。
  - *（三）外汇头寸（exchange position）*
    - **外汇头寸（exchange position）**：所持有的各种外币账户余额状况。
  - *（四）掉期交易示例*
    - **掉期交易示例**：1. 即期按£1=$2.0845~2.0855买入£10,000现汇进行投资；2. 同时按远期汇率£1=$2.0860~2.0880卖出£10,000的二月期期汇，预期2个月收回投资。`,isCore:!0},{id:44,chapterId:4,chapterTitle:"第四章 外汇交易与外汇风险",sectionId:"4.2",sectionTitle:"第二节 外汇交易",title:"套利交易（Interest Arbitrage）与抛补套利 (p4_30-33)",points:4,content:`- 根据课件核心内容，本知识点包括以下 4 个要点：	==4==

  - *（一）概念*
    - **概念**：交易者利用不同国家金融市场上的利率差异将资金从低利率的市场转移到高利率的市场，以赚取利差利润的外汇交易。
  - *（二）抛补套利（Cover Interest Ar…*
    - **抛补套利（Cover Interest Arbitrage）**：与远期外汇交易结合起来进行的套利，用以防范套利过程中存在的汇率风险。
  - *（三）套利可行条件*
    - **套利可行条件**：利差大于掉期成本则套利可行；利差等于或小于掉期成本则不可行。掉期成本用掉期率表示（取绝对值）：掉期率 = [(远期汇率 - 即期汇率) × 12] ÷ (即期汇率 × 远期月数)。即：利差 - 掉期率 > 0 可行；利差 - 掉期率 ≤ 0 不可行。
  - *（四）套利交易案例*
    - **套利交易案例**：香港市场美元存款利率10%，日元贷款利率7.5%，即期汇率 1USD=140J¥，6个月远期汇率 1USD=139.40J¥，以1.4亿日元套利。(1) 掉期率(%) = (0.6×12)/(140×6)×100% = 0.85%，利差2.5% > 0.85%，可行；(2) 以7.5%借1.4亿日元换得100万$，按10%存6个月得本利和105万$，按远期汇率换回 105×139.40 = 14,637万J¥；(3) 扣除成本本利和 1.4亿×(1+7.5%÷12×6) = 14,525万J¥，净获利 14,637 - 14,525 = 112万J¥。`,isCore:!0},{id:45,chapterId:4,chapterTitle:"第四章 外汇交易与外汇风险",sectionId:"4.2",sectionTitle:"第二节 外汇交易",title:"外汇期货交易（Future） (p4_34-37)",points:4,content:`- 根据课件核心内容，本知识点包括以下 4 个要点：	==4==

  - *（一）概念*
    - **概念**：外汇期货交易是金融期货的一种，是在有形的交易场所，通过结算所的下属成员公司或经纪人，根据成交单位、交割时间标准化的原则，按约定价格买进或卖出远期外汇的一种外汇业务。
  - *（二）交易流程*
    - **交易流程**：买方/卖方委托 → 经纪商 → 场内经纪商 → 交易所指定交易专柜（采用公开喊价方式交易，成交合同立即登录）→ 场内经纪商（成交单上背书）→ 经纪商 → 清算所（担任买方客户的“卖方”、卖方客户的“买方”）。
  - *（三）作用——卖出套期保值（空头套期保值）*
    - **作用——卖出套期保值（空头套期保值）**：在期货市场上先卖出后买进。
  - *（四）卖出套期保值案例*
    - **卖出套期保值案例**：美国跨国公司3月12日向英国分支机构汇出625万£（即期£1=US$1.5790，价值987.875万US$），同时卖出100份6月到期£期货合约（每份62,500£，£1=1.5800，价值987.5万US$）；6月12日收回贷款按即期£1=$1.5746卖出625万£得984.125万US$（现汇亏损3.75万US$），同时按£1=$1.5733买进100份6月到期£期货合约（价值983.3125万US$，期货盈利4.1875万US$），净盈亏 = 4.1875 - 3.75 = +0.4375万US$。`,isCore:!0},{id:46,chapterId:4,chapterTitle:"第四章 外汇交易与外汇风险",sectionId:"4.2",sectionTitle:"第二节 外汇交易",title:"外汇期权交易（Option）与跨式期权策略 (p4_38-44)",points:6,content:`- 根据课件核心内容，本知识点包括以下 6 个要点：	==6==

  - *（一）概念*
    - **概念**：拥有履行或不履行远期外汇合约选择权的一种外汇业务。
  - *（二）作用1——保值性外汇期权交易*
    - **作用1——保值性外汇期权交易**：美国公司3个月后需支付1,250万德国马克，按US$1=DM2.5购买看涨期权，期权费5万US$。若到期升值至US$1=DM2.3，执行合约需付500万$+5万$，比即期543万$节省38万US$（543-500-5）；若贬值至US$1=DM2.6，放弃合约按即期支付480万$+5万$，节省15万$（500-480-5）。
  - *（三）作用2——投机性外汇期权交易*
    - **作用2——投机性外汇期权交易**：预期汇率涨做“多头”投机（购买“买权”）；预期汇率跌做“空头”投机（购买“卖权”）。案例：预期德国马克升值，按US$1=DM1.7购买1份美式马克买权（12.5万马克），期权费0.01US$/DM（共1,250US$）；两个月后升至US$1=DM1.6，执行合约获利0.3346万US$（7.8125 - 7.3529 - 0.1250）；若不变或下跌则放弃合约，损失期权费1,250US$。
  - *（四）看跌期权损益图要素*
    - **看跌期权损益图要素**：F为期权费，S为协议价格，B为盈亏平衡点。
  - *（五）组合交易策略——跨式期权（straddle）*
    - **组合交易策略——跨式期权（straddle）**：以相同协议价格同时购买或卖出相同标的资产的看涨期权和看跌期权，分为多头跨式和空头跨式。
  - *（六）多头跨式期权交易策略*
    - **多头跨式期权交易策略**：预期市场价格有显著波动但方向不明朗时，同时买入看跌期权和看涨期权；收益无限，风险完全限制在所支付的期权费范围内。案例：同时买入3月期协议汇率EUR1=USD1.30欧式看涨和看跌期权（期权费各0.10美元/欧元，总期权费0.20美元/欧元），当欧元现汇汇率低于1.10美元或高于1.50美元时即可盈利。`,isCore:!0},{id:47,chapterId:4,chapterTitle:"第四章 外汇交易与外汇风险",sectionId:"4.2",sectionTitle:"第二节 外汇交易",title:"互换交易（Swap）：货币互换与利率互换 (p4_45-53)",points:5,content:`- 根据课件核心内容，本知识点包括以下 5 个要点：	==5==

  - *（一）概念*
    - **概念**：20世纪70年代中期创新的金融产品，互换当事人双方在预先约定的时间内交换一连串付款义务的金融活动，基本形式包括货币互换和利率互换。
  - *（二）货币互换概念与作用*
    - **货币互换概念与作用**：双方按固定汇率在期初交换两种不同货币的本金，然后按预先规定日期进行利息和本金的分期交换。作用：(1) 降低筹资成本；(2) 预先固定汇率、利率，规避了汇率和利率风险；(3) 逃避外汇管制。
  - *（三）货币互换三步流程（A需美元但在日元有优势*
    - **货币互换三步流程（A需美元但在日元有优势**，B需日元但在美元有优势）：第一步期初本金互换（即期USD/JPY=96.00，A在日元市场以4.4%固定利率筹9.6亿日元通过C银行换给B换1,000万美元；B在美元市场以6M LIBOR-0.3%筹1,000万美元通过C银行换给A换9.6亿日元）；第二步期中利息互换（5年内每半年，A按6M LIBOR向C支付1,000万美元利息、从C收4.4%的9.6亿日元利息；B向C支付5%的9.6亿日元利息、从C收6M LIBOR的1,000万美元利息）；第三步期末本金再换回（到期A以1,000万美元通过C换回9.6亿日元偿还日元债务，B以9.6亿日元通过C换回1,000万美元偿还美元债务）。
  - *（四）利率互换概念*
    - **利率互换概念**：双方约定互为对方支付利息的金融交易（不交换本金，本金只是计算利息的基数）。
  - *（五）利率互换案例（比较利益平分）*
    - **利率互换案例（比较利益平分）**：甲公司（固定10.80%，浮动LIBOR+0.25%），乙公司（固定12%，浮动LIBOR+0.75%）；甲在固定利率筹资有1.2%相对优势，乙在浮动利率筹资有0.5%相对优势，相对优势利率差0.7%。约定乙付给甲固定利率10.9%，甲付给乙浮动利率LIBOR。互换后甲实际成本 LIBOR+10.8%-10.9% = LIBOR-0.1%（节约0.35%），乙实际成本 LIBOR+0.75%+10.9%-LIBOR = 11.65%（节约0.35%）。另附投资基金（以LIBOR+0.1%发美元债券）与B银行（互换付3个月LIBOR、收3.55%）的利率互换示例。`,isCore:!0},{id:48,chapterId:4,chapterTitle:"第四章 外汇交易与外汇风险",sectionId:"4.3",sectionTitle:"第三节 外汇风险与管理",title:"外汇风险的概念、种类与构成因素 (p4_54-58)",points:6,content:`- 根据课件核心内容，本知识点包括以下 6 个要点：	==6==

  - *（一）外汇风险概念*
    - **外汇风险概念**：因汇率变动对以外币计价的资产或负债的价值产生影响而可能造成的损失。
  - *（二）外汇风险的三大种类：*
    - **外汇风险的三大种类：**
  - *（三）（一）会计风险*
    - **（一）会计风险**：由于汇率变化而引起资产负债表中某些以外币计量的资产、负债、收入和费用在折算成以本国货币表示的项目时可能产生的账面损失（影响财务报表）。
  - *（四）（二）交易风险*
    - **（二）交易风险**：由于汇率变动而引起应收资产与应付债务价值变化的风险，发生在进出口贸易、资本输出入及外汇银行外汇买卖中（影响结算）。
  - *（五）（三）经济风险*
    - **（三）经济风险**：由于汇率波动而引起国际企业（跨国企业）未来收益减少的一种潜在损失，影响企业未来的现金流量（收支），是对企业整体价值的影响（影响企业未来的现金流量）。
  - *（六）外汇风险的构成因素*
    - **外汇风险的构成因素**：本币、外币、时间。`,isCore:!0},{id:49,chapterId:4,chapterTitle:"第四章 外汇交易与外汇风险",sectionId:"4.3",sectionTitle:"第三节 外汇风险与管理",title:"外汇风险防范措施：货币选择与货币组合 (p4_56, p4_59)",points:6,content:`- 根据课件核心内容，本知识点包括以下 6 个要点：	==6==

  - *（一）本币计价法*
    - **本币计价法**：用本币收付无外汇风险。
  - *（二）出口选硬币*
    - **出口选硬币**，进口选软币。
  - *（三）软、硬货币结合法*
    - **软、硬货币结合法**：出口商选“硬币”，进口商选“软币”，对立的结果是软、硬币结合。
  - *（四）多种货币结合法*
    - **多种货币结合法**：如美元40%、欧元30%、英镑30%，按订合同时的汇率折算，有升有跌可减少风险。
  - *（五）平衡法*
    - **平衡法**：在同一时期内，创造一个与存在风险相同货币、相同金额、相同期限的资金反方向流动（如一个月后应付100万美元与一个月后应收100万美元）。
  - *（六）提前收付或拖延收付法*
    - **提前收付或拖延收付法**：出口时计价货币预计将贬值则提前收款；进口时计价货币预计将贬值则推迟付款；预计计价货币将升值，则反之。`,isCore:!0},{id:50,chapterId:4,chapterTitle:"第四章 外汇交易与外汇风险",sectionId:"4.3",sectionTitle:"第三节 外汇风险与管理",title:"外汇风险防范措施：保值条款与一篮子货币保值法 (p4_60-63)",points:4,content:`- 根据课件核心内容，本知识点包括以下 4 个要点：	==4==

  - *（一）黄金保值条款*
    - **黄金保值条款**：用于固定汇率时期，货币有法定含金量，现在很少用。
  - *（二）价格调整保值条款*
    - **价格调整保值条款**：(1) 加价保值：主要用于出口贸易用“软币”计价，将汇价损失计入出口商品价格中，加价后的单价 = 原单价 × (1 + 货币的预期贬值率)；(2) 压价保值：主要用于商品进口贸易用“硬币”计价，将汇价损失从进口商品价格中剔除，压价后的单价 = 原单价 × (1 - 货币的预期升值率)。
  - *（三）一篮子货币保值法*
    - **一篮子货币保值法**：一篮子货币是由多种货币分别按一定比重构成的一组货币。签订合同时按当时汇率将货款折算成各保值货币，货款支付日再按此时汇率折回计价结算货币结算。
  - *（四）一篮子货币保值例题*
    - **一篮子货币保值例题**：德国出口商出口100万US$商品，篮子比重为US$ 40%、DM 30%、£ 30%，订合同时汇率分别为1:1、1:2、1:0.5，折算为40万US$+60万DM+15万£；付款时美元贬值，汇率变为1:1、1:1.5、1:0.4，折回美元为40万US$+40万US$+37.5万US$=117.5万US$，避免17.5万US$损失。`,isCore:!0},{id:51,chapterId:4,chapterTitle:"第四章 外汇交易与外汇风险",sectionId:"4.3",sectionTitle:"第三节 外汇风险与管理",title:"综合防范措施：BSI法（Borrow—Spot—Invest） (p4_64-66)",points:3,content:`- 根据课件核心内容，本知识点包括以下 3 个要点：	==3==

  - *（一）BSI法在应收外汇账款中的具体运用*
    - **BSI法在应收外汇账款中的具体运用**：借外汇（Borrow）→ 通过即期交易把借入的外汇换成本币（Spot）→ 将本币投资（Invest）→ 到期应收外汇账款收回，还银行外汇借款。
  - *（二）BSI法案例*
    - **BSI法案例**：日本某公司在60天后有一笔100万$应收账款，向银行借60天期100万$，即期按$1=JPY100卖出换入1亿JPY并投资日本货币市场60天；60天后收回100万$应收账款归还银行借款，收回JPY投资1亿。
  - *（三）成本效益比较*
    - **成本效益比较**：要对投资收益与应付利息的差额与汇率风险进行比较。如果（应付利息 - 投资收益）> 汇率风险损失，还不如不做BSI操作。`,isCore:!1},{id:52,chapterId:4,chapterTitle:"第四章 外汇交易与外汇风险",sectionId:"4.3",sectionTitle:"第三节 外汇风险与管理",title:"外汇风险的估计（以交易风险为例）与管理程序 (p4_67-71)",points:4,content:`- 根据课件核心内容，本知识点包括以下 4 个要点：	==4==

  - *（一）交易风险估计的两个步骤*
    - **交易风险估计的两个步骤**：第一，确定每种货币头寸的大小，即外汇风险头寸，用净现金流量计量；第二，确定各种货币头寸如何影响企业的未来现金流量，通过估计货币的标准差和相关系数来完成。
  - *（二）汇率波动标准差与相关性特征*
    - **汇率波动标准差与相关性特征**：任何外币的交易风险不仅取决于该货币的净现金流量，也取决于汇率波动范围（标准差）及货币相关性（相关系数）。
  - *（三）货币相关性结论*
    - **货币相关性结论**：① 不同货币之间的相关性有很大差异（如1986-1992年英镑与瑞士法郎相关性高达0.9，而与加元之间仅0.087）；② 货币之间的相关性不是一成不变的，经常随时间发生变化；③ 自1993年以来，主要货币兑美元汇率变动之间的相关系数多表现为负相关，货币波动更加不规律。
  - *（四）外汇风险管理程序（五步）*
    - **外汇风险管理程序（五步）**：风险识别 → 风险衡量 → 风险管理方法选择 → 风险管理实施 → 监督与调整。`,isCore:!0},{id:53,chapterId:4,chapterTitle:"第四章 外汇交易与外汇风险",sectionId:"4.3",sectionTitle:"第三节 外汇风险与管理",title:"跨境股票投资总收益率与构成比率计算例题 (p4_72-73)",points:2,content:`- 根据课件核心内容，本知识点包括以下 2 个要点：	==2==

  - *（一）例题条件*
    - **例题条件**：2012年1月1日，美国投资者用100万美元按¥130/$换得1.3亿日元，购买东京证交所股票6,500股（每股2万日元），持有1年；年底以每股2.5万日元出售共获1.625亿日元，2013年1月1日按即期汇率¥125/$换回130万美元。
  - *（二）计算与构成比率*
    - **计算与构成比率**：总收益率 = (130 - 100) / 100 = 30%；其中日元升值收益（130→125）：升4%；股票升值收益（2万→2.5万）：升25%；总收益率 = (1 + 4%)(1 + 25%) - 1 = 30%。`,isCore:!1},{id:54,chapterId:5,chapterTitle:"第五章 国际储备",sectionId:"5.1",sectionTitle:"第一节 国际储备概述",title:"我国外汇储备规模最新动态（新闻导入） (p5_2-8)",points:1,content:`- 根据课件核心内容，本知识点核心要点如下：	==1==

  - *（一）国家外汇管理局统计数据显示*
    - **国家外汇管理局统计数据显示**，截至2026年10月末，我国外汇储备规模为34052亿美元，较9月末上升49亿美元，升幅为0.14%（环比上升0.14%）。`,isCore:!1},{id:55,chapterId:5,chapterTitle:"第五章 国际储备",sectionId:"5.1",sectionTitle:"第一节 国际储备概述",title:"国际储备的含义与基本特征 (p5_10)",points:2,content:`- 根据课件核心内容，本知识点包括以下 2 个要点：	==2==

  - *（一）国际储备（International…*
    - **国际储备（International Reserves）又称“官方储备”，是指一国政府所持有的、备用以弥补国际收支赤字、维持本币汇率等的国际普遍接受的一切资产。**
  - *（二）国际储备具备三大基本特征*
    - **国际储备具备三大基本特征**：1. 可得性（Availability）；2. 流动性（Liquidity）；3. 普遍接受性（Acceptability）。`,isCore:!1},{id:56,chapterId:5,chapterTitle:"第五章 国际储备",sectionId:"5.1",sectionTitle:"第一节 国际储备概述",title:"国际清偿力与国际储备的区别与联系 (p5_11-14)",points:5,content:`- 根据课件核心内容，本知识点包括以下 5 个要点：	==5==

  - *（一）国际清偿力（Internationa…*
    - **国际清偿力（International Liquidity）是指一国在不影响本国经济正常运行的情况下，结算对外债务的金融能力。**
  - *（二）国际清偿力包括货币当局持有的各种国际储备*
    - **国际清偿力包括货币当局持有的各种国际储备**，以及该国从国际金融机构和国际资本市场融通资金的能力、该国商业银行所持有的外汇、其他国家希望持有该国资产的愿望以及该国提高利率时可以引起资金流入的程度等。
  - *（三）国际清偿力由两部分内容组成*
    - **国际清偿力由两部分内容组成**：1. 无条件国际清偿力，即国际储备；2. 有条件国际清偿力，即筹措对外支付手段的能力。
  - *（四）关系公式*
    - **关系公式**：国际清偿力 = 自有储备 + 借入储备。其中借入储备包括：一国向国外借款的能力（从国际金融机构和国际金融市场借款）、商业银行持有的外汇资产，以及在国际收支逆差时国外持有逆差国货币的意愿或提高利率/改变利率期限结构吸引外资流入的意愿。
  - *（五）结构差异*
    - **结构差异**：国际储备货币供应国（如1995年美国国际储备占国际清偿力不到5%，德国仅占7%），金融机构对外负债成为其最大清偿能力来源；非国际储备货币供应国（如1995年泰国占38%、中国占60%），国际储备是其国际清偿力的重要组成部分，比例越高表明无条件运用的清偿能力越强。`,isCore:!0},{id:57,chapterId:5,chapterTitle:"第五章 国际储备",sectionId:"5.1",sectionTitle:"第一节 国际储备概述",title:"国际储备的来源与作用 (p5_15-16)",points:4,content:`- 根据课件核心内容，本知识点包括以下 4 个要点：	==4==

  - *（一）一国视角下的国际储备来源*
    - **一国视角下的国际储备来源**：（1）国际收支盈余（根本上讲是最主要来源）；（2）中央银行在进行外汇干预时购进的外汇；（3）一国政府对外借款的净额；（4）中央银行购买的黄金；（5）接受他国支付的特别提款权；（6）其它。
  - *（二）全球视角下的国际储备来源*
    - **全球视角下的国际储备来源**：储备货币发行国的货币输出是全球国际储备的最主要来源。
  - *（三）国际储备的四大作用*
    - **国际储备的四大作用**：（1）弥补国际收支赤字；（2）调节本币汇率；（3）充当信用保证；（4）防患突发事件。
  - *（四）2013年IMF《外汇储备管理指南》…*
    - **2013年IMF《外汇储备管理指南》修订版将“支持、维持和提供信心”放在核心地位，外汇储备“弥补国际收支赤字”的作用有所弱化。**`,isCore:!0},{id:58,chapterId:5,chapterTitle:"第五章 国际储备",sectionId:"5.1",sectionTitle:"第一节 国际储备概述",title:"国际储备的四种类型：黄金储备 (p5_17-20)",points:3,content:`- 根据课件核心内容，本知识点包括以下 3 个要点：	==3==

  - *（一）国际储备的四种类型*
    - **国际储备的四种类型**：A. 货币性黄金（Gold Reserves）；B. 外汇储备（Foreign Exchange Reserves）；C. 在国际货币基金组织中的储备头寸（Reserve Position，25%为可兑换货币，75%为本国货币）；D. 特别提款权（Special Drawing Rights, SDRs，又称“纸黄金”）。
  - *（二）黄金储备在国际储备中的比重在减少*
    - **黄金储备在国际储备中的比重在减少**：1950年占69%，2000年降至10.87%，体现IMF的“黄金非货币化”。
  - *（三）世界黄金协会（WGC）公布数据显示*
    - **世界黄金协会（WGC）公布数据显示**，美国黄金储备稳居全球第一（持有量为8133.5吨，占外汇储备比重为75.4%）；德国第二（3396吨）；中国黄金储备为1054吨，占比1.7%，排名全球第六。纽约是主要的国际黄金交易中心和世界黄金存放中心。`,isCore:!1},{id:59,chapterId:5,chapterTitle:"第五章 国际储备",sectionId:"5.1",sectionTitle:"第一节 国际储备概述",title:"外汇储备与特里芬难题 (p5_21-26)",points:4,content:`- 根据课件核心内容，本知识点包括以下 4 个要点：	==4==

  - *（一）外汇储备构成国际储备主要组成部分的原因*
    - **外汇储备构成国际储备主要组成部分的原因**：1. 使用频率最高、最方便；2. 普遍作为国际贸易结算工具，长期形成定价观念；3. 有国家的经济形象作为后盾，具有物质基础。
  - *（二）一国货币成为储备货币必须具备以下条件*
    - **一国货币成为储备货币必须具备以下条件**：（1）自由兑换（必须是可兑换货币）；（2）在国际贸易与国际支付中占有较大比重；（3）币值稳定。
  - *（三）特里芬难题（Triffin Dilemma）*
    - **特里芬难题（Triffin Dilemma）**：1960年由美国耶鲁大学特里芬教授在《黄金与美元危机》中提出。为满足世界经济和国际贸易增长需要，国际储备必须有相应增长，要求各国拥有越来越多的美元，而美元供应过多会发生不能兑换黄金的风险，动摇对美元的信心危机；若美元供给量太少，又会发生国际清偿力不足的问题。信心和清偿力这一无法解决的矛盾存在布雷顿森林体系中，成为其致命缺陷。
  - *（四）根据IMF官方外汇储备货币构成（CO…*
    - **根据IMF官方外汇储备货币构成（COFER）数据（2022Q3-2023Q3），全球外汇储备中美元（Claims in U.S. dollars）仍占最大比重，其次为欧元、日元、英镑、人民币、加元、澳元、瑞士法郎等。**`,isCore:!0},{id:60,chapterId:5,chapterTitle:"第五章 国际储备",sectionId:"5.1",sectionTitle:"第一节 国际储备概述",title:"普通提款权（在IMF的储备头寸） (p5_27-29)",points:4,content:`- 根据课件核心内容，本知识点包括以下 4 个要点：	==4==

  - *（一）普通提款权（IMF's Drawin…*
    - **普通提款权（IMF's Drawing Right）指会员国在IMF的普通资金账户中可自由提取和使用的资产，目前约占国际储备总额的4%左右。**
  - *（二）加入时缴纳份额的构成*
    - **加入时缴纳份额的构成**：25%为可兑换货币，75%为本国货币。
  - *（三）国际收支困难时可提款*
    - **国际收支困难时可提款**：1. Reserve Tranche（原Gold Tranche，25%）无条件提取；2. Credit Tranche（分四档，每档为认缴份额的25%，在25%-125%之间）条件随提款增多而严厉。2010年底中国持有份额从3.72%升至6.19%，居世界第三位。
  - *（四）份额公式*
    - **份额公式**：现行份额公式为变量加权平均值，包含GDP（权重50%）、开放度（30%，主要衡量经常项目收支总和）、经济波动性（15%，经常项目收入和资本净流动的波动度）以及国际储备（5%）。其中GDP为市场汇率计算的GDP（权重60%）与购买力平价（PPP）计算的GDP（权重40%）的混合变量，还包含压缩因子（0.95）。`,isCore:!0},{id:61,chapterId:5,chapterTitle:"第五章 国际储备",sectionId:"5.1",sectionTitle:"第一节 国际储备概述",title:"特别提款权（SDR） (p5_30-31)",points:4,content:`- 根据课件核心内容，本知识点包括以下 4 个要点：	==4==

  - *（一）特别提款权（Special Draw…*
    - **特别提款权（Special Drawing Rights, SDRs）于1969年9月由IMF正式创建，是人为创造的纯粹账面资产，由IMF按会员国份额不定期、无偿分配，目前约占国际储备总额的2%左右。**
  - *（二）使用限制*
    - **使用限制**：SDRs只能在各国政府之间发挥作用，不能直接用于贸易与非贸易支付；可用于向成员国换取外汇、支付逆差、偿还国际债务，但不能兑换黄金。
  - *（三）SDR定值演变*
    - **SDR定值演变**：1974年7月1日开始采用“一篮子”16种货币定值；1980年9月18日起改用美元、德国马克、法国法郎、英镑、日元等组成货币篮子，每五年调整一次。
  - *（四）篮子权重调整*
    - **篮子权重调整**：2006年1月（美元44%、欧元34%、日元11%、英镑11%）；2011年1月（美元41.9%、欧元37.4%、日元11.3%、英镑9.4%）；2016年10月（美元41.73%、欧元30.93%、人民币10.92%、日元8.33%、英镑8.09%）；2022年8月（美元43.38%、欧元29.31%、人民币12.28%、日元7.59%、英镑7.44%）。`,isCore:!0},{id:62,chapterId:5,chapterTitle:"第五章 国际储备",sectionId:"5.2",sectionTitle:"第二节 国际储备管理",title:"国际储备管理的概念与供需影响因素 (p5_32-34)",points:3,content:`- 根据课件核心内容，本知识点包括以下 3 个要点：	==3==

  - *（一）国际储备管理指货币当局根据一定时期的…*
    - **国际储备管理指货币当局根据一定时期的本国经济发展要求和国际收支状况，对国际储备的规模、结构等进行确定和调整，以实现储备资产规模适度化、结构最优化的整个过程，是量的管理和质的管理的统一，主要是外汇储备管理。**
  - *（二）国际储备供给的影响因素*
    - **国际储备供给的影响因素**：（1）国际收支顺差；（2）干预外汇市场；（3）国际借贷；（4）收购黄金；（5）在IMF的储备头寸和特别提款权的分配；（6）储备资产的收益。
  - *（三）国际储备需求的影响因素*
    - **国际储备需求的影响因素**：（1）国际收支冲击；（2）国际收支的调整速度（进出口供求弹性、边际进口倾向、汇率制度）；（3）进出口规模；（4）持有储备的成本；（5）对外筹资资金的应急能力；（6）货币地位；（7）国际政策协调。`,isCore:!1},{id:63,chapterId:5,chapterTitle:"第五章 国际储备",sectionId:"5.2",sectionTitle:"第二节 国际储备管理",title:"国际储备规模管理与适度规模影响因素 (p5_35-36)",points:3,content:`- 根据课件核心内容，本知识点包括以下 3 个要点：	==3==

  - *（一）国际储备的规模管理指对国际储备规模的确定和调整*
    - **国际储备的规模管理指对国际储备规模的确定和调整**，以保持足够的、适量的国际储备水平。
  - *（二）规模需要适度*
    - **规模需要适度**：储备过多会导致机会成本上升、利息损失、本币有升值压力及易遭受汇率风险；储备过少则易引起国际支付危机，难对付突发事件。
  - *（三）确定一国储备规模通常需考虑*
    - **确定一国储备规模通常需考虑**：（1）经济增长率；（2）一国经济的对外依赖程度；（3）国际收支调节效率；（4）汇率制度；（5）央行拥有的储备以外的国际清偿能力；（6）未偿外债总额及其偿还期特点；（7）其他。`,isCore:!1},{id:64,chapterId:5,chapterTitle:"第五章 国际储备",sectionId:"5.2",sectionTitle:"第二节 国际储备管理",title:"确定国际储备适度规模的方法：经济增长率区间法 (p5_37-39)",points:3,content:`- 根据课件核心内容，本知识点包括以下 3 个要点：	==3==

  - *（一）确定国际储备适度规模的六种方法*
    - **确定国际储备适度规模的六种方法**：1. 以经济增长率确定区域值；2. 相关因素比例法；3. 拇指法则；4. IMF方法；5. 回归分析法；6. 成本收益法。
  - *（二）以经济增长率确定区域值法*
    - **以经济增长率确定区域值法**：根据经济增长率与储备量关系曲线，上限 b 是最高储备量（保证万无一失的对外清偿能力，但机会成本最高）；下限 a 是最低储备量（使机会成本保持最低，但经济增长变动将使其在一定程度上丧失对外清偿能力）。
  - *（三）最高储备量与最低储备量之间的任意一点…*
    - **最高储备量与最低储备量之间的任意一点（如 c 点）都可能成为一国的合理储备规模。**`,isCore:!1},{id:65,chapterId:5,chapterTitle:"第五章 国际储备",sectionId:"5.2",sectionTitle:"第二节 国际储备管理",title:"相关因素比例法及学者测算案例 (p5_40-43)",points:3,content:`- 根据课件核心内容，本知识点包括以下 3 个要点：	==3==

  - *（一）相关因素比例法*
    - **相关因素比例法**：分别测算外汇储备与需要对外支付的进口、外债还本付息额、利润汇出、央行外汇平准基金及其他支付金额的比例，相加得出适度规模：
  - *（二）进口所需外汇储备*
    - **进口所需外汇储备**：一般应维持年度进口额的25%左右（3个月左右的进口额）；（2）还本付息所需外汇储备：一般需满足14-16周（3.5-4个月）当年还本付息额；（3）外商直接投资利润汇出额：通常为外商直接投资余额的5%-10%（中国取10%为上限）；（4）外汇平准基金：约为一国外汇储备的5%-10%；（5）满足特殊需要的外汇储备：一般应占到外汇总量的10%左右。
  - *（三）学者测算案例（2000-2004年中…*
    - **学者测算案例（2000-2004年中国适度外汇储备与超额储备测算）：设 R1 = 30%W + 10%X + 15%Y + 10%R（W为年度进口额，X为年度外债余额，Y为年度实际利用外资总额，Z=10%R为平准基金及特殊需要）。以2004年为例（单位亿美元）：R=6099.38，W=5087.70，X=2232.73，Y=575.53，测算得适度外汇储备额 R1=2615.44，超额储备 R2=R-R1=3483.94。**`,isCore:!1},{id:66,chapterId:5,chapterTitle:"第五章 国际储备",sectionId:"5.2",sectionTitle:"第二节 国际储备管理",title:"拇指法则与IMF客观指标 (p5_44-45)",points:4,content:`- 根据课件核心内容，本知识点包括以下 4 个要点：	==4==

  - *（一）拇指法则（rule of thumb）*
    - **拇指法则（rule of thumb）**：结合进口规模的比率分析法（特里芬教授观点），公式：国际储备 / 进口额 ≈ 外汇储备 / 3个月进口额。
  - *（二）特里芬观察结论*
    - **特里芬观察结论**：一国国际储备与进口比率在40%以上时具有充分能力维持货币可兑换性，低于30%时政府很可能采取管制措施；后推广为满足3-4个月进口支付（即25%-30%的储备与进口比率）为标准，过度偏离即认为短缺或过剩。
  - *（三）拇指法则特点*
    - **拇指法则特点**：经验性强，便于操作，被IMF和多数发展中国家采纳。
  - *（四）IMF评估成员国国际储备不足的客观指标*
    - **IMF评估成员国国际储备不足的客观指标**：（1）国内利率太高；（2）强化国际交易的限制；（3）把累积储备作为经济政策的首要目标；（4）持续的汇率不稳定；（5）新增储备主要源自信用安排。`,isCore:!0},{id:67,chapterId:5,chapterTitle:"第五章 国际储备",sectionId:"5.2",sectionTitle:"第二节 国际储备管理",title:"国际储备的结构管理原则与内容 (p5_46-47)",points:4,content:`- 根据课件核心内容，本知识点包括以下 4 个要点：	==4==

  - *（一）国际储备结构管理指一国如何最佳地配置国际储备…*
    - **国际储备结构管理指一国如何最佳地配置国际储备资产，分为两个层次**：1. 国际储备资产四个组成部分的比例确定；2. 各部分储备资产内部构成要素的比例确定（结合为外汇储备的币种结构管理和资产结构管理）。
  - *（二）结构管理原则*
    - **结构管理原则**：必须遵循安全性、流动性和盈利性原则，货币当局必须以安全性与流动性为第一原则，其次才是争取盈利。
  - *（三）外汇储备币种结构管理要点*
    - **外汇储备币种结构管理要点**：第一，储备货币应与贸易支付和金融支付所需货币保持一致；第二，储备货币应与干预市场所需要的货币保持一致；第三，应选择多种储备货币，“不要把所有鸡蛋放进同一只篮子里”。
  - *（四）外汇储备资产结构管理新趋势*
    - **外汇储备资产结构管理新趋势**：（1）已有20多个国家将部分外汇储备交由声誉高、实力雄厚的大型商业公司运作；（2）部分国家和地区通过主权财富基金（Sovereign Wealth Funds, SWFs）进行全球战略投资。`,isCore:!0},{id:68,chapterId:5,chapterTitle:"第五章 国际储备",sectionId:"5.2",sectionTitle:"第二节 国际储备管理",title:"储备货币结构管理与资产投资组合 (p5_48-49)",points:2,content:`- 根据课件核心内容，本知识点包括以下 2 个要点：	==2==

  - *（一）储备货币结构选择可采用资产选择与组合…*
    - **储备货币结构选择可采用资产选择与组合理论或多模型（如“均值-方差”分析方法）：资产组合的预期收益为各资产预期收益的加权平均值，风险由预期收益方差表示；通过拉格朗日函数求条件极值并联立方程可得唯一解。现实中各国外汇储备货币组合受国内经济发展和储备货币实用性影响，降低风险和扩大收益属于次要选择。**
  - *（二）按变现能力划分，储备资产投资组合分为三部分*
    - **按变现能力划分，储备资产投资组合分为三部分**：（1）一级储备：由现金和准现金构成，流动性高、收益低（如活期存款、短期国库券、商业票据）；（2）二级储备：如定期存款、中期债券（1-5年）；（3）三级储备：主要是长期投资工具，如长期债券。`,isCore:!1},{id:69,chapterId:5,chapterTitle:"第五章 国际储备",sectionId:"5.3",sectionTitle:"第三节 我国的国际储备",title:"我国国际储备的构成与历史演变 (p5_50-53)",points:3,content:`- 根据课件核心内容，本知识点包括以下 3 个要点：	==3==

  - *（一）我国国际储备由黄金储备、外汇储备、在…*
    - **我国国际储备由黄金储备、外汇储备、在IMF的储备头寸和特别提款权四部分组成。在IMF的储备头寸及SDRs取决于我国在IMF的份额（截至2020年7月底合计约210亿美元，占比很小）。**
  - *（二）我国黄金储备政策分为两个阶段*
    - **我国黄金储备政策分为两个阶段**：1978-2000年奉行稳定黄金储备政策；2001年至今实行增加黄金储备政策（截至2018年末达1852吨，位居全球第六）。
  - *（三）我国外汇储备演变*
    - **我国外汇储备演变**：第一阶段（1978-1993年）增长较快但年际波动明显；第二阶段（1994年至今）保持持续高增长，1994年建立全国统一银行间外汇交易市场后，央行通过买进外汇保持人民币汇率基本稳定（截至2020年7月底外汇储备余额为31543.91亿美元；2021年2月国际储备合计33360.18亿美元，其中外汇储备32049.94亿美元）。`,isCore:!1},{id:70,chapterId:5,chapterTitle:"第五章 国际储备",sectionId:"5.3",sectionTitle:"第三节 我国的国际储备",title:"全球与我国外汇储备规模比较 (p5_54-56)",points:3,content:`- 根据课件核心内容，本知识点包括以下 3 个要点：	==3==

  - *（一）2013年各国与地区外汇储备量*
    - **2013年各国与地区外汇储备量**：中国大陆3.8395万亿美元，日本1.2372万亿美元，瑞士4959.58亿美元，美国1335.335亿美元，英国924.038亿美元，德国673.651亿美元，法国508.488亿美元。
  - *（二）2014年我国外汇储备达到峰值38430亿美元*
    - **2014年我国外汇储备达到峰值38430亿美元**；根据IMF统计，2018年我国外汇储备规模占全球外汇储备规模的近30%。
  - *（三）2013年末全球外汇储备（不含黄金、…*
    - **2013年末全球外汇储备（不含黄金、SDR及在IMF的储备头寸）为121276.3505亿美元，亚洲经济体占五成，亚洲经济体外汇储备高增长是世界经济运行中的突出表现。**`,isCore:!1},{id:71,chapterId:5,chapterTitle:"第五章 国际储备",sectionId:"5.3",sectionTitle:"第三节 我国的国际储备",title:"我国外汇储备的投资与管理实践 (p5_57-59)",points:4,content:`- 根据课件核心内容，本知识点包括以下 4 个要点：	==4==

  - *（一）我国外汇储备以实现资产“安全、流动、…*
    - **我国外汇储备以实现资产“安全、流动、保值增值”为经营管理原则，以“规范化、专业化、国际化”为发展方向；2005-2014年10年平均收益率为3.68%，且货币结构日益分散（2014年我国非美元占比42%，美元占比58%，比全球平均水平65%美元/35%非美元更为多元）。**
  - *（二）中央汇金公司*
    - **中央汇金公司**：2003年12月16日注册成立，注册资本450亿美元（来自国家外汇储备），代表国家行使股东权利，集中管理国有商业银行、证券和保险等金融资产。
  - *（三）中国投资有限责任公司（中投公司，CIC）*
    - **中国投资有限责任公司（中投公司，CIC）**：2007年9月29日成立，注册资本金2000亿美元（以670亿美元收购中央汇金公司），旨在实现国家外汇资金多元化投资。目前形成中央汇金、中投海外和中投国际“三驾马车”格局。
  - *（四）管理创新举措*
    - **管理创新举措**：成立外汇储备委托贷款办公室（通过国开行等进行境外贷款）、牵头设立丝路基金及中非/中拉/中欧产能合作基金、注资亚投行/金砖新开发银行等国际多边机构、参与国际金融公司等联合融资，以及参与东盟10国与中、日、韩（10+3）区域外汇储备库和金砖国家应急储备安排。`,isCore:!0},{id:72,chapterId:5,chapterTitle:"第五章 国际储备",sectionId:"5.3",sectionTitle:"第三节 我国的国际储备",title:"我国外汇储备的总量管理与策略 (p5_60)",points:3,content:`- 根据课件核心内容，本知识点包括以下 3 个要点：	==3==

  - *（一）2019年12月底中国大陆和日本持有…*
    - **2019年12月底中国大陆和日本持有的外汇储备占全球外汇储备的36.90%，在前10个经济体中亚洲经济体占7席。**
  - *（二）鉴于我国外汇储备规模巨大且对宏观经济影响深远*
    - **鉴于我国外汇储备规模巨大且对宏观经济影响深远**，加强总量管理、合理确定适度规模具有重要意义。
  - *（三）我国外汇储备总量管理策略*
    - **我国外汇储备总量管理策略**：1. 管理好现有外汇储备；2. 用好现有外汇储备。`,isCore:!1},{id:73,chapterId:6,chapterTitle:"第六章 国际资本流动与国际金融危机",sectionId:"6.1",sectionTitle:"第一节 国际资本流动概述",title:"国际资本流动的含义 (p6_4-5)",points:4,content:`- 根据课件核心内容，本知识点包括以下 4 个要点：	==4==

  - *（一）国际资本流动（Internation…*
    - **国际资本流动（International Capital Flows）是指资本从一个国家或地区转移到另一个国家和地区，主要反映在一国国际收支平衡表的金融账户中。**
  - *（二）不同于以所有权转移为特征的商品交易*
    - **不同于以所有权转移为特征的商品交易**，国际资本流动以使用权的转让为特征，以盈利或平衡国际收支为目的，包括资本流出和资本流入两个方面。
  - *（三）资本流出（资本流向外国）*
    - **资本流出（资本流向外国）**：意味着外国在本国的资产减少、外国对本国的负债增加、本国对外国的负债减少、本国在外国的资产增加。
  - *（四）资本流入（外国资本流入本国）*
    - **资本流入（外国资本流入本国）**：意味着外国对本国的负债减少、本国对外国的负债增加、外国在本国的资产增加、本国在外国的资产减少。`,isCore:!0},{id:74,chapterId:6,chapterTitle:"第六章 国际资本流动与国际金融危机",sectionId:"6.1",sectionTitle:"第一节 国际资本流动概述",title:"长期资本流动：国际直接投资（FDI） (p6_6-7)",points:3,content:`- 根据课件核心内容，本知识点包括以下 3 个要点：	==3==

  - *（一）长期资本流动是指使用期限在一年以上或…*
    - **长期资本流动是指使用期限在一年以上或未规定使用期限的资本流动，包括国际直接投资、国际证券投资和国际贷款三种主要方式。**
  - *（二）国际直接投资（Foreign Dir…*
    - **国际直接投资（Foreign Direct Investment, FDI）是指一国居民以一定生产要素投入到另一国并相应获得经营管理权的跨国投资活动。**
  - *（三）国际直接投资的三种主要形式*
    - **国际直接投资的三种主要形式**：（1）创建新企业；（2）收购（兼并）外国企业；（3）利润再投资。`,isCore:!1},{id:75,chapterId:6,chapterTitle:"第六章 国际资本流动与国际金融危机",sectionId:"6.1",sectionTitle:"第一节 国际资本流动概述",title:"长期资本流动：国际证券投资 (p6_8-10)",points:3,content:`- 根据课件核心内容，本知识点包括以下 3 个要点：	==3==

  - *（一）国际证券投资（Internation…*
    - **国际证券投资（International Portfolio Investment）也称国际间接投资，是指投资者通过在国际证券市场上购买中长期债券，或购买外国企业发行的股票所进行的投资。**
  - *（二）主要包括两类*
    - **主要包括两类**：（1）国际债券，分为外国债券（Foreign Bonds，以市场所在国货币为面额）和欧洲债券（Euro Bonds，在某货币发行国以外以该国货币为面额发行）；（2）国际股票，主要有直接在海外上市的股票、存托凭证、欧洲股权（Euro-equities）三种。
  - *（三）特点*
    - **特点**：①涉及金融资本的国际转移；②目的是收取债券或股票的利息或红利，对投资企业无实际控制权和管理权；③必须有健全的国际证券市场，可随时转让与买卖；④债券发行构成筹资国的债务。`,isCore:!1},{id:76,chapterId:6,chapterTitle:"第六章 国际资本流动与国际金融危机",sectionId:"6.1",sectionTitle:"第一节 国际资本流动概述",title:"长期资本流动：国际贷款 (p6_11-15)",points:5,content:`- 根据课件核心内容，本知识点包括以下 5 个要点：	==5==

  - *（一）国际贷款主要指1年以上的政府贷款、国…*
    - **国际贷款主要指1年以上的政府贷款、国际金融机构贷款、国际银行贷款和出口信贷。**
  - *（二）政府贷款*
    - **政府贷款**：一国政府利用财政或国库资金向另一国提供的援助性、长期优惠性贷款（多为发达国家向发展中国家提供），特点：专门机构负责、程序较复杂、资金来自财政预算、条件优惠、限制性采购、政治性强。
  - *（三）国际金融机构贷款*
    - **国际金融机构贷款**：IMF、世界银行集团（IBRD、IDA、IFC）、亚行、非行、泛美开发银行等向会员国提供的贷款，特点：具有援助性质、贷款利率较低且期限较长、与特定建设项目相联、手续严格且按规定逐步提取。
  - *（四）国际银行贷款*
    - **国际银行贷款**：分为外国贷款（市场所在国银行或海外分行以本国货币贷给境外借款人）和欧洲贷款（欧洲银行从事的境外货币存贷业务），特点：贷款用途较自由、借款人可获得大额资金、筹资成本较高。
  - *（五）出口信贷（Export Credit）*
    - **出口信贷（Export Credit）**：一国为支持大型设备出口，鼓励本国银行对本国出口商或外国进口商（或银行）提供优惠利率贷款，特点：专款专用的限制性贷款、利率低于市场利率（利差由国家补贴）、期限较长（一般5-8年，最长不超10年）、与信贷保险相结合。`,isCore:!0},{id:77,chapterId:6,chapterTitle:"第六章 国际资本流动与国际金融危机",sectionId:"6.1",sectionTitle:"第一节 国际资本流动概述",title:"短期资本流动的类型 (p6_16-18)",points:5,content:`- 根据课件核心内容，本知识点包括以下 5 个要点：	==5==

  - *（一）短期资本流动（Short-term …*
    - **短期资本流动（Short-term Capital Flows）是指期限为一年或一年以内的资本流动，主要包括以下四类：**
  - *（二）贸易性资本流动*
    - **贸易性资本流动**：由国际贸易引起的国际资本流动。
  - *（三）金融性资本流动（银行资本流动）*
    - **金融性资本流动（银行资本流动）**：各国经营外汇的银行和其他金融机构之间的资金融通而引起的国际间资本转移。
  - *（四）保值性资本流动*
    - **保值性资本流动**，又称资本外逃（Capital Flight）：金融资产的持有者为了资金的安全或保持其价值不下降而进行的向境外转移所形成的短期资本流动。
  - *（五）投机性资本流动*
    - **投机性资本流动**：指在不采取抛补性交易的情况下，利用汇率、利率、资产或商品价格的变动，伺机买卖，追逐高额利润的短期资本流动。`,isCore:!0},{id:78,chapterId:6,chapterTitle:"第六章 国际资本流动与国际金融危机",sectionId:"6.2",sectionTitle:"第二节 国际资本流动下的国际金融危机",title:"金融危机的概念、类型与引发过程 (p6_19-21)",points:3,content:`- 根据课件核心内容，本知识点包括以下 3 个要点：	==3==

  - *（一）金融危机是指一个国家或几个国家与地区…*
    - **金融危机是指一个国家或几个国家与地区的全部或大部分金融指标，如短期利率、资产价格（包括证券、房地产、土地）、商业破产数和金融机构倒闭数急剧、短暂和超周期的恶化。**
  - *（二）金融危机的四种类型*
    - **金融危机的四种类型**：1. 货币危机；2. 银行危机；3. 系统性金融危机；4. 债务危机。
  - *（三）国际资本流动引发金融危机的三阶段过程*
    - **国际资本流动引发金融危机的三阶段过程**：1. 初始阶段：国际资本大规模流入；2. 发展阶段：巨额资本流入导致的内外经济失衡；3. 爆发阶段：资本流动倒转导致货币危机的爆发。`,isCore:!1},{id:79,chapterId:6,chapterTitle:"第六章 国际资本流动与国际金融危机",sectionId:"6.2",sectionTitle:"第二节 国际资本流动下的国际金融危机",title:"投机性冲击与国际投机资本（热钱） (p6_22-23)",points:2,content:`- 根据课件核心内容，本知识点包括以下 2 个要点：	==2==

  - *（一）国际投机资本又称国际游资（Hot Money）*
    - **国际投机资本又称国际游资（Hot Money）**，是指没有固定的投资领域，以追逐高额短期利润而在各市场之间频繁移动的短期资本。
  - *（二）国际投机资本的内涵*
    - **国际投机资本的内涵**：1. 从期限上看是“短期资本”，故称“热钱”；2. 从动机上看追求短期高额利润；3. 从活动范围上看无固定投资领域，在各金融市场迅速移动；4. 特指在国际金融市场上流动的短期资本，而非国内游资。`,isCore:!1},{id:80,chapterId:6,chapterTitle:"第六章 国际资本流动与国际金融危机",sectionId:"6.2",sectionTitle:"第二节 国际资本流动下的国际金融危机",title:"投机性冲击的立体投机策略 (p6_24-27)",points:4,content:`- 根据课件核心内容，本知识点包括以下 4 个要点：	==4==

  - *（一）投机者利用各类金融工具（即期交易、远…*
    - **投机者利用各类金融工具（即期交易、远期交易、期货交易、期权交易、互换交易等）同时在各类市场（外汇市场、证券市场及各类衍生品市场）做全方位投机，构成立体投机策略：**
  - *（二）利用即期外汇交易在现货市场的投机性冲击*
    - **利用即期外汇交易在现货市场的投机性冲击**：对冲基金通过①当地银行贷款、②出售本币资产、③离岸市场融资筹措本币资金，在外汇现货市场抛售本币；或④从股票托管机构借入股票并在股票市场卖出，待危机爆发后低价购回股票与外汇归还，赚取巨额差价。
  - *（三）利用货币当局干预措施的投机*
    - **利用货币当局干预措施的投机**：对冲基金在互换市场购买利率互换合约，同时在外汇市场抛售本币；中央银行为维护本币而提高利率，导致市场利率上升，对冲基金从互换市场获取利差收益。
  - *（四）股票市场联动投机盈利*
    - **股票市场联动投机盈利**：抛售本币引发本币贬值压力，央行提高利率维护本币，高利率使股票价格和股指期货下跌；对冲基金提前借入股票在现货市场抛售并买入空头股指期货，待股市下跌后补回股票、平仓对冲股指期货获利。`,isCore:!0},{id:81,chapterId:6,chapterTitle:"第六章 国际资本流动与国际金融危机",sectionId:"6.2",sectionTitle:"第二节 国际资本流动下的国际金融危机",title:"美国次贷危机及其影响 (p6_28-31)",points:4,content:`- 根据课件核心内容，本知识点包括以下 4 个要点：	==4==

  - *（一）次级抵押贷款是指一些贷款机构向信用程…*
    - **次级抵押贷款是指一些贷款机构向信用程度较差和收入不高的借款人提供的贷款。**
  - *（二）次级抵押贷款的基本特征*
    - **次级抵押贷款的基本特征**：（1）个人信用记录比较差，信用评级得分比较低；（2）贷款房产价值比和月供收入比较高；（3）少数族群占比高，且多为可调利率，或只支付利息和无收入证明文件贷款；（4）拖欠率和取消抵押赎回权比率较高。
  - *（三）次贷危机产生原理*
    - **次贷危机产生原理**：房价上涨时，贷款机构向低信用客户发放贷款，打包成住房抵押贷款证券（MBS）与担保债务凭证（CDO）并经资产评估机构高评级，卖给投资银行、保险公司、对冲基金等机构；当利率上升、房价下跌（房地产市场不景气），低信用居民违约增加，导致抵押证券投资者和贷款机构出现巨额亏损并陷入危机。
  - *（四）次贷危机对我国政府、银行、资本市场及…*
    - **次贷危机对我国政府、银行、资本市场及房地产市场等均产生不同程度的影响，特别是对我国房地产市场具有警示作用。**`,isCore:!0},{id:82,chapterId:6,chapterTitle:"第六章 国际资本流动与国际金融危机",sectionId:"6.2",sectionTitle:"第二节 国际资本流动下的国际金融危机",title:"三次国际金融危机的比较与对我国的启示 (p6_32-33)",points:4,content:`- 根据课件核心内容，本知识点包括以下 4 个要点：	==4==

  - *（一）亚洲金融危机（1997年，东南亚）*
    - **亚洲金融危机（1997年，东南亚）**：高利率与资本市场开放吸引外资涌入、国内信贷过热；在经济增速放缓下，房价下跌、外资撤离、国际投机资本做空泰铢，导致信贷收缩与银行系统性风险，泰国政府无力救市致泰铢贬值并殃及东盟成员国。后果：东盟国家货币大幅贬值、大量资本外流、冲击世界经济贸易、转变国际市场竞争格局。
  - *（二）美国次贷危机（2007年，美国与欧洲）*
    - **美国次贷危机（2007年，美国与欧洲）**：利率上升与房价泡沫破裂引发次级贷款违约增加、银行本金受损，导致银行次级贷款危机（保险公司遭受巨额赔付、投行等级产品持有人巨额亏损），银行出售资产致流动性紧张，引发股市暴跌、经济下滑并殃及全球。后果：美国进出口贸易萎缩、加大全球资本流动波动性与不确定性、加大新兴市场金融风险、造成全球性通胀。
  - *（三）欧洲债务危机（2009年，欧洲）*
    - **欧洲债务危机（2009年，欧洲）**：受次贷危机殃及与自身高福利高负债影响，银行业受损、经济下滑、高失业率与债务集中到期；评级公司调低主权评级后，希腊最先爆发债务危机并引发信任危机殃及欧洲诸国（银行评级下降、德夏银行倒闭、欧洲主要银行风险上升）。后果：相关经济体面临政策两难，全球经济复苏步伐放缓，加剧金融市场动荡与全球资本流动不确定性，加大欧元体系发展战略不确定性。
  - *（四）对我国的启示*
    - **对我国的启示**：（一）建立完善国家金融体系，实现经济的可持续发展；（二）金融发展要更好的服务于实体经济；（三）金融监管与金融创新要协调发展；（四）扩大出口贸易对象，步步调整其贸易结构保持竞争力。`,isCore:!0},{id:83,chapterId:6,chapterTitle:"第六章 国际资本流动与国际金融危机",sectionId:"6.3",sectionTitle:"第三节 外债管理",title:"外债的涵义和种类 (p6_34-35)",points:3,content:`- 根据课件核心内容，本知识点包括以下 3 个要点：	==3==

  - *（一）外债是在任何特定的时间*
    - **外债是在任何特定的时间**，一国居民对非居民的已拨付尚未清偿的具有契约性偿还义务的全部债务，包括需要偿还的本金及需支付的利息。
  - *（二）外债定义的四个要点*
    - **外债定义的四个要点**：1. 居民对非居民的债务；2. 可以外币表示、本币表示或实物形态构成；3. 具有契约性偿还义务（经法人代表正式签订具法律效力，明确偿还责任、条件与期限）；4. 必须是某一时点上的存量。
  - *（三）外债的种类*
    - **外债的种类**：（1）按期限分：短期外债和中长期外债；（2）按形式分：国际金融组织贷款、外国政府贷款、外国银行贷款、买方信贷、外国企业贷款、外币债券、国际金融租赁、延期付款、补偿贸易中直接用外债偿还的债务等；（3）按债务人或使用情况分：政府机构借款、金融机构借款、企业单位借款和其它机构借款；（4）按利率分：无息贷款、低息贷款和市场利率贷款；（5）按贷款条件分：硬贷款（如亚行硬贷款为浮动利率，期限10-30年）和软贷款（优惠贷款，不收利息，只收1%手续费，期限达40年）。`,isCore:!1},{id:84,chapterId:6,chapterTitle:"第六章 国际资本流动与国际金融危机",sectionId:"6.3",sectionTitle:"第三节 外债管理",title:"外债的衡量指标 (p6_36)",points:1,content:`- 根据课件核心内容，本知识点核心要点如下：	==1==

  - *（一）外债的衡量主要有四个指标*
    - **外债的衡量主要有四个指标**：债务率、负债率、偿债率和短期债务比率。`,isCore:!1},{id:85,chapterId:7,chapterTitle:"第七章 国际货币体系",sectionId:"7.1",sectionTitle:"第一节 国际货币体系概述",title:"国际货币体系的含义与主要内容 (p7_2-3)",points:3,content:`- 根据课件核心内容，本知识点包括以下 3 个要点：	==3==

  - *（一）含义*
    - **含义**：国际货币体系是指国际经济关系中，为满足各类国际交易的需求，各国政府对货币的国际职能及其他有关国际货币金融问题所制定的协定、规则和建立的相关组织机构的总称。
  - *（二）形成方式*
    - **形成方式**：可以自发形成而为各国所普遍接受（如金本位制）；也可以通过国际会议用协定的形式建立和确定下来（如布雷顿森林体系）。
  - *（三）主要内容*
    - **主要内容**：1)国际货币及国际储备资产；2)汇率制度安排；3)国际收支调节机制；4)各国货币的兑换性和各国对国际支付所采取的措施；5)国际货币事务的协调和管理。`,isCore:!1},{id:86,chapterId:7,chapterTitle:"第七章 国际货币体系",sectionId:"7.1",sectionTitle:"第一节 国际货币体系概述",title:"国际货币体系的演进历程 (p7_4-7)",points:4,content:`- 根据课件核心内容，本知识点包括以下 4 个要点：	==4==

  - *（一）1816—1937年 金本位制货币体系*
    - **1816—1937年 金本位制货币体系**：以一定量黄金为本位货币的货币制度，是一种商品货币本位。特点与优点：自由铸造、自由兑换、自由输出，比较稳定。
  - *（二）金本位制的三大缺陷*
    - **金本位制的三大缺陷**：(1)赖以生存的基础不稳定，即黄金存量的增长跟不上生产和流通的不断扩大；(2)黄金的自由流入和流出，调节负担落在逆差国身上，带有紧缩倾向；(3)开采黄金的耗费巨大。
  - *（三）1944—1973年 布雷顿森林体系*
    - **1944—1973年 布雷顿森林体系**：1944年7月44国代表在美国布雷顿森林召开国际金融会议，通过以“怀特计划”为基础的《布雷顿森林协定》（含《国际货币基金会议决议》及《国际复兴开发银行协定》两个附件），确立了美元的霸权地位和以美元为中心的世界货币体系。
  - *（四）1974年至今 牙买加体系*
    - **1974年至今 牙买加体系**。`,isCore:!0},{id:87,chapterId:7,chapterTitle:"第七章 国际货币体系",sectionId:"7.2",sectionTitle:"第二节 布雷顿森林体系",title:"布雷顿森林体系的作用、主要内容与特点 (p7_8-9)",points:3,content:`- 根据课件核心内容，本知识点包括以下 3 个要点：	==3==

  - *（一）四大作用*
    - **四大作用**：a)为稳定国际金融环境和扩大国际贸易提供了有利条件；b)美元供应弥补了黄金储备的不足，一定程度上解决了国际清偿力不足的问题；c)实施可调整的钉住汇率制度，具有较好的稳定性和一定的灵活性，便利国际经济活动开展和各国执行独立经济政策；d)提供了磋商和协调国际货币事务的机构，即国际货币基金组织（IMF）。
  - *（二）五大主要内容（Bretton Woods S…*
    - **五大主要内容（Bretton Woods System）**：(1)美元与黄金挂钩，成为最主要的国际储备货币，即只有美元可以与黄金兑换；(2)实行可调整的钉住汇率制，即以美元为中心的固定汇率制；(3)由国际货币基金组织保障提供短期资金融资；(4)取消经常项目管制，但允许资本流动限制；(5)提供多渠道的国际收支平衡机制。
  - *（三）体系特点*
    - **体系特点**：一固定、双挂钩、上下限、政府干预、允许调整。`,isCore:!1},{id:88,chapterId:7,chapterTitle:"第七章 国际货币体系",sectionId:"7.4",sectionTitle:"第四节 欧洲货币体系与货币区分析",title:"欧洲货币体系的主要内容 (p7_10)",points:3,content:`- 根据课件核心内容，本知识点包括以下 3 个要点：	==3==

  - *（一）（一）创设欧洲货币单位（Europe…*
    - **（一）创设欧洲货币单位（European Currency Unit, ECU）：按“一篮子”原则由共同市场各国货币复合构成的货币单位。**
  - *（二）（二）建立双重的中心汇率制*
    - **（二）建立双重的中心汇率制**：欧洲货币体系在成员国的货币之间（不包括英镑）实行固定汇率，对非成员国的货币（包括英镑）则实行浮动汇率。成员国之间的波动幅度为 ±1.125%，成员国整体对美元的浮动幅度为 ±2.25%。
  - *（三）（三）建立欧洲货币基金*
    - **（三）建立欧洲货币基金**：1973年4月欧洲经济共同体已设立欧洲货币合作基金，向成员国提供贷款，借以干预外汇市场，稳定其货币汇率，平衡国际收支。`,isCore:!1},{id:89,chapterId:7,chapterTitle:"第七章 国际货币体系",sectionId:"7.4",sectionTitle:"第四节 欧洲货币体系与货币区分析",title:"货币区参加者的好处与缺陷 (p7_11-13)",points:2,content:`- 根据课件核心内容，本知识点包括以下 2 个要点：	==2==

  - *（一）货币区参加者的好处*
    - **货币区参加者的好处**：(1)消除了由于汇率不固定而产生的不确定性，刺激了国际分工及成员国或区域内的贸易与投资流动；(2)降低交易成本，可获得生产的规模经济利益，促进经济一体化；(3)金融状况不稳、币值波动较大、通货膨胀较高的国家将享受到价格稳定、货币流动性增强的收益；(4)提供一种风险分摊机制，如国际储备；(5)增强货币信誉，减少汇率不确定性。
  - *（二）货币区参加者的六大缺陷*
    - **货币区参加者的六大缺陷**：1. 失去货币政策独立性（无法根据自身经济状况制定利率、货币供应量，如经济衰退时无法通过降息或贬值刺激经济）；2. 无法通过汇率调整应对不对称经济冲击（只能依赖降低工资、裁员等内部调整，痛苦且缓慢）；3. 财政政策协调难度大（不协调易导致“搭便车”问题，如一国过度举债拖累整个货币区）；4. 劳动力和资本流动性不足（语言、文化、法律差异限制了最优货币区理论要求的要素自由流动）；5. 经济结构差异大（制造业国与农业国、通胀应对与宽松需求冲突，如德国与南欧国家）；6. 政治分歧和治理问题（统一货币需要高度政治合作与制度安排，如欧洲央行、财政稳定机制等，缺乏政治意愿面临分裂风险）。`,isCore:!1},{id:90,chapterId:8,chapterTitle:"第八章 国际金融市场",sectionId:"8.1",sectionTitle:"国际金融市场概述（形成、分类、条件与投资组合分散化）",title:"安提瓜岛离岸金融中心的形成（避税港型离岸金融中心案例） (p8_1)",points:3,content:`- 根据课件核心内容，本知识点包括以下 3 个要点：	==3==

  - *（一）地理位置*
    - **地理位置**：安提瓜岛（Antigua）位于加勒比海地区，是一个典型的避税港型离岸金融中心，面积约108平方英里，地势低洼、海岸线复杂，天然海湾和海港为船只提供了天然庇护，岛上居民约6.5万人（几乎都是非洲后裔，官方语言为英语）。
  - *（二）经济与监管特征*
    - **经济与监管特征**：主要依靠旅游业与少量轻工业，通信设施良好、银行保密性好，政府管制较宽松，主要经营以现金交易为主的旅游业。
  - *（三）金融规模*
    - **金融规模**：岛上有10-20家离岸银行、15家左右专业自营保险公司和约1400家离岸公司，逐渐发展成为洗钱的重要场所之一。`,isCore:!1},{id:91,chapterId:8,chapterTitle:"第八章 国际金融市场",sectionId:"8.1",sectionTitle:"国际金融市场概述（形成、分类、条件与投资组合分散化）",title:"国际金融市场的形成与发展 (p8_2)",points:4,content:`- 根据课件核心内容，本知识点包括以下 4 个要点：	==4==

  - *（一）第一次世界大战以前*
    - **第一次世界大战以前**：伦敦是最重要的国际金融市场。
  - *（二）两次世界大战期间*
    - **两次世界大战期间**：纽约、巴黎、苏黎世成为新的国际金融中心。
  - *（三）第二次世界大战以后*
    - **第二次世界大战以后**：纽约、苏黎世与伦敦并列；此后离岸市场出现并得到迅速发展，东京国际金融市场兴起。
  - *（四）推动国际金融市场发展的因素*
    - **推动国际金融市场发展的因素**：（1）根本原因：国际贸易的发展；（2）其他因素：国家纸币作用的国际化、通讯技术和清算清偿系统的现代化、国家政策的影响。`,isCore:!0},{id:92,chapterId:8,chapterTitle:"第八章 国际金融市场",sectionId:"8.1",sectionTitle:"国际金融市场概述（形成、分类、条件与投资组合分散化）",title:"国际金融市场的构成与分类 (p8_3)",points:5,content:`- 根据课件核心内容，本知识点包括以下 5 个要点：	==5==

  - *（一）交易主体*
    - **交易主体**：商业银行、中央银行、公司企业等经济组织、各国政府、国际金融机构、个人投资者、经纪人、各种投机者。
  - *（二）分类维度1（按期限）*
    - **分类维度1（按期限）**：货币市场与资本市场。
  - *（三）分类维度2（按业务性质）*
    - **分类维度2（按业务性质）**：货币市场、资本市场、外汇市场、黄金市场、衍生工具市场。
  - *（四）分类维度3（按管制与地域）*
    - **分类维度3（按管制与地域）**：在岸金融市场（Foreign Financial Market）与离岸金融市场（Off-shore Financial Market）。
  - *（五）分类维度4*
    - **分类维度4**：国际金融中心市场。`,isCore:!0},{id:93,chapterId:8,chapterTitle:"第八章 国际金融市场",sectionId:"8.1",sectionTitle:"国际金融市场概述（形成、分类、条件与投资组合分散化）",title:"国际金融市场形成的条件 (p8_4)",points:5,content:`- 根据课件核心内容，本知识点包括以下 5 个要点：	==5==

  - *（一）政局稳定*
    - **政局稳定**。
  - *（二）无外汇管制或外汇管制较宽松*
    - **无外汇管制或外汇管制较宽松**，外汇交易自由，资金调拨灵活。
  - *（三）较为完善的金融制度与金融机构*
    - **较为完善的金融制度与金融机构**。
  - *（四）优越的地理位置、便利的交通条件以及现…*
    - **优越的地理位置、便利的交通条件以及现代化的国际通讯设施。**
  - *（五）拥有一支国际金融知识水平较高、经验丰富的专业队伍*
    - **拥有一支国际金融知识水平较高、经验丰富的专业队伍**。`,isCore:!0},{id:94,chapterId:8,chapterTitle:"第八章 国际金融市场",sectionId:"8.1",sectionTitle:"国际金融市场概述（形成、分类、条件与投资组合分散化）",title:"国际金融市场投资组合分散化 (p8_5-11)",points:5,content:`- 根据课件核心内容，本知识点包括以下 5 个要点：	==5==

  - *（一）核心结论*
    - **核心结论**：（1）国际投资组合能分散风险；（2）但会增加外汇风险；（3）国际投资组合可以通过历史数据计算风险与收益。
  - *（二）国内分散化 vs 国际分散化（图17-1、图…*
    - **国内分散化 vs 国际分散化（图17-1、图17-2）**：当投资组合分散化时，收益方差下降从而降低系统性风险水平；美国股票构成的资产组合风险最低可降至约27%（系统性风险），而国际股票构成的资产组合可进一步降至约12%。
  - *（三）最优国际投资组合（图17-3、图17-5）*
    - **最优国际投资组合（图17-3、图17-5）**：投资者可通过选择国际化投资组合在更低风险下获得更高期望收益；相比国内投资组合（DP），最优国际投资组合（IP）在相同风险下增加期望收益（R_IP > R_DP），或在相同收益下降低期望风险（σ_IP < σ_DP）。
  - *（四）历史数据实证（表17-1*
    - **历史数据实证（表17-1**，1900—2000年全球三种主要资产真实收益率和风险）：股票、债券、国库券在16个主要国家的平均值与标准差存在显著差异（如美国股票平均真实收益率8.7%、标准差20.2%，债券平均2.1%、标准差10.0%，国库券平均1.0%、标准差4.7%）。
  - *（五）极端危机下的市场损失*
    - **极端危机下的市场损失**：例如2001年9月11日恐怖袭击（美国-14%）、1987年10月股灾（美国-23%）、2000—2001年熊市（美国-37%）、1929年华尔街股灾（美国-60%）、1973—1974年熊市（英国-71%）、1945—1948年二战（德国-91%）、1944—1947年二战（日本-97%）。`,isCore:!0},{id:95,chapterId:8,chapterTitle:"第八章 国际金融市场",sectionId:"8.2",sectionTitle:"国际资本市场",title:"国际资本市场（Capital Market）的概念与分类 (p8_12)",points:3,content:`- 根据课件核心内容，本知识点包括以下 3 个要点：	==3==

  - *（一）概念*
    - **概念**：资本市场也称长期资金市场，是指融资期限在一年以上的资金交易场所，其作用是吸收、利用各种资金以满足投资和长期经济发展需要。
  - *（二）分类*
    - **分类**：按筹资方式可分为股票市场、债券市场和长期信贷市场。
  - *（三）主要分布中心*
    - **主要分布中心**：纽约（New York）、伦敦（London）、苏黎世（Zurich）、法兰克福（Frankfurt）、巴黎（Paris）、东京（Tokyo）、新加坡（Singapore）和中国香港（Hong Kong）等国际金融中心。`,isCore:!1},{id:96,chapterId:8,chapterTitle:"第八章 国际金融市场",sectionId:"8.2",sectionTitle:"国际资本市场",title:"国际股票市场 (p8_13)",points:3,content:`- 根据课件核心内容，本知识点包括以下 3 个要点：	==3==

  - *（一）近几十年是股票市场发展的黄金时期*
    - **近几十年是股票市场发展的黄金时期**，股票交易所是股票市场的核心。
  - *（二）世界上最大的场外交易市场*
    - **世界上最大的场外交易市场**：NASDAQ。
  - *（三）世界上最大的证券交易所*
    - **世界上最大的证券交易所**：纽约证券交易所（NYSE）。`,isCore:!1},{id:97,chapterId:8,chapterTitle:"第八章 国际金融市场",sectionId:"8.3",sectionTitle:"第三节 欧洲货币市场",title:"欧洲货币市场的含义与基本特征 (p8_14-15)",points:3,content:`- 根据课件核心内容，本知识点包括以下 3 个要点：	==3==

  - *（一）含义*
    - **含义**：欧洲货币市场（Off-shore / External Market）亦称离岸金融市场、境外市场，是指在货币发行国境外进行该货币存储和借贷的场所；也包括在货币发行国境内通过设立“国际银行业务设施”（IBF）进行的新型国际金融市场。
  - *（二）欧洲货币（Eurocurrency）…*
    - **欧洲货币（Eurocurrency）又称境外货币（Off-shore Currency），是在货币发行国境外被存储和借贷的各种货币的总称；最早出现的是欧洲美元（境外美元），后来扩展到欧洲英镑、欧洲马克、欧洲日元、欧洲瑞士法郎等。**
  - *（三）基本特征*
    - **基本特征**：（1）非居民之间的交易；（2）境外货币；（3）不受市场所在地金融法规的管辖。`,isCore:!1},{id:98,chapterId:8,chapterTitle:"第八章 国际金融市场",sectionId:"8.3",sectionTitle:"第三节 欧洲货币市场",title:"全球离岸金融中心分布 (p8_16-17)",points:2,content:`- 根据课件核心内容，本知识点包括以下 2 个要点：	==2==

  - *（一）欧洲货币市场最早产生于欧洲*
    - **欧洲货币市场最早产生于欧洲**，现已分布于全球，全球约有50个离岸金融中心。
  - *（二）五大集群分布*
    - **五大集群分布**：1. 西欧群（西一—东二区，核心圈：伦敦）；2. 中东群（东三—东四区，核心圈：巴林）；3. 亚太群（东七区—东十区、东十二区—西二区，核心圈：东京、香港、新加坡）；4. 北美群（西四区—西八区，核心圈：纽约）；5. 加勒比海群（西六区—西八区，核心圈：巴哈马、开曼群岛、巴拿马、百慕大）。`,isCore:!1},{id:99,chapterId:8,chapterTitle:"第八章 国际金融市场",sectionId:"8.3",sectionTitle:"第三节 欧洲货币市场",title:"欧洲货币市场的主要业务与市场类型 (p8_18-19)",points:5,content:`- 根据课件核心内容，本知识点包括以下 5 个要点：	==5==

  - *（一）（一）存款业务*
    - **（一）存款业务**：1. 定期存款；2. 通知存款；3. 可转让定期存单（CD）。
  - *（二）（二）贷款业务*
    - **（二）贷款业务**：1. 欧洲短期信贷；2. 欧洲中长期信贷。
  - *（三）（三）欧洲债券业务*
    - **（三）欧洲债券业务**：境外货币债券，指在某货币发行国以外，以该国货币为面值发行的债券。
  - *（四）市场类型（四）*
    - **市场类型（四）**：（一）一体型：伦敦、香港；（二）分离型：纽约、新加坡、东京、巴林；（三）簿记型（名义中心）：加勒比。
  - *（五）其他离岸市场（五）*
    - **其他离岸市场（五）**：（一）亚洲货币市场；（二）加勒比海离岸市场；（三）巴林离岸市场；（四）纽约离岸市场。`,isCore:!0},{id:100,chapterId:8,chapterTitle:"第八章 国际金融市场",sectionId:"8.4",sectionTitle:"第四节 金融创新",title:"金融创新的概念与主要创新业务 (p8_20-21)",points:3,content:`- 根据课件核心内容，本知识点包括以下 3 个要点：	==3==

  - *（一）狭义的金融创新*
    - **狭义的金融创新**：指金融机构通过对各种金融要素的重新组合创造出新的金融工具和金融业务。
  - *（二）广义的金融创新*
    - **广义的金融创新**：包括新的金融机构和金融市场的出现。
  - *（三）本节主要讨论的金融创新业务*
    - **本节主要讨论的金融创新业务**：（一）票据发行便利；（二）远期利率协议；（三）存托凭证；（四）ETF；（五）美国金融危机（及平安富通案例）。`,isCore:!1},{id:101,chapterId:8,chapterTitle:"第八章 国际金融市场",sectionId:"8.4",sectionTitle:"第四节 金融创新",title:"（一）票据发行便利（Note Issuance Facilities, NIFs） (p8_22-24)",points:4,content:`- 根据课件核心内容，本知识点包括以下 4 个要点：	==4==

  - *（一）定义*
    - **定义**：由银行或金融机构为企业提供的融资安排，允许企业在约定期限内（如3-5年）循环发行短期票据（如商业票据、短期债券），并通过备用信用证或包销承诺保障融资连续性。
  - *（二）核心特点*
    - **核心特点**：灵活性（按需随时发行，无需每次重新审批）、期限错配（短期票据滚动发行满足中长期资金需求）、信用支持（银行担保或备用流动性支持，降低发行风险）。
  - *（三）运作机制与参与者*
    - **运作机制与参与者**：发行人（企业）与银行签订协议确定额度/期限/利率等条款；企业定期发行短期票据（如30天、90天期）；未全额售出时由银行按协议提供备用信贷或包销剩余部分。参与者包括发行人（信用评级较高的企业）、安排银行（设计结构、提供流动性支持并协调发行）和投资者（货币市场基金、银行等机构投资者）。
  - *（四）创新趋势与市场应用*
    - **创新趋势与市场应用**：金融科技整合（区块链/智能合约实现自动清算）、绿色/ESG票据、跨币种应用（多币种票据发行便利）、风险分层产品（优先/次级）。应用案例包括苹果/微软等通过NIFs发行美元商业票据、金融机构优化资产负债表流动性、中国部分国企通过离岸NIFs发行欧元/美元票据降低融资成本。`,isCore:!0},{id:102,chapterId:8,chapterTitle:"第八章 国际金融市场",sectionId:"8.4",sectionTitle:"第四节 金融创新",title:"（二）远期利率协议（Forward Rate Agreement, FRA） (p8_25-32)",points:6,content:`- 根据课件核心内容，本知识点包括以下 6 个要点：	==6==

  - *（一）定义*
    - **定义**：远期利率协议（FRA）是一种远期合约，指买卖双方在当前签订一项协议，对未来某一段时期内的利率水平（协议利率）予以约定，锁定将来某一时点借贷一定期限资金的利率。签订后无论市场利率如何波动，双方都要遵守支付或收取约定利率的承诺；该协议利率并非实际借款利率。
  - *（二）起源与交易特征*
    - **起源与交易特征**：由伦敦银行于1984年率先引入，属不在交易所进行而在场外交易（OTC）的金融期货性质工具，参与者多为商业银行。伦敦市场是最大交易中心，其次是纽约；币种以美元为主（占90%以上，因美元利率波动大且为主要计价货币），另有英镑、日元、瑞士法郎等。
  - *（三）期限与金额*
    - **期限与金额**：1985年以前主要为3×6等整数期限报价（500万-2000万美元）；1985年以后扩展到3×6、6×9、6×12甚至1-2年及非整数期限（2000万-5000万美元）。
  - *（四）常用术语（以2014年4月12日成交…*
    - **常用术语（以2014年4月12日成交“1×4”、100万美元、协议利率6.25%为例）：合同货币（USD）、合同金额（名义本金100万，不实际交割）、协议利率（6.25%）、参考利率（基准日确定的市场基础利率，一般为LIBOR）。**
  - *（五）四个关键日期（以“1×4”为例*
    - **四个关键日期（以“1×4”为例**，1个月后开始计息、借贷期限3个月）：交易日（4月12日，签署协议确定利率与币种）、即期日（交易日后两天，4月14日，协议开始生效力）、基准日（起息日前两天，5月12日，确定参考利率数值）、交割日/结算日/起息日（5月14日，名义借款开始计息）。
  - *（六）风险对冲原理（p8_26图示）*
    - **风险对冲原理（p8_26图示）**：企业在银行A浮动利率借款（如100万），同时与银行B签订FRA锁定协议利率10%。若起息日实际利率升至15%，银行B向企业补差5%×名义本金；若实际利率降至5%，企业向银行B支付5%×名义本金，从而分担利率波动风险、稳定借款成本。`,isCore:!0},{id:103,chapterId:8,chapterTitle:"第八章 国际金融市场",sectionId:"8.4",sectionTitle:"第四节 金融创新",title:"FRA交易案例分析（3×6 利率保值计算） (p8_33-34)",points:4,content:`- 根据课件核心内容，本知识点包括以下 4 个要点：	==4==

  - *（一）案例背景*
    - **案例背景**：现在为5月4日，甲企业3个月后需要3个月期的贷款1000万元，买入FRA进行利率保值；银行报价3×6为9%~10%，以LIBOR为参照利率。
  - *（二）期限含义*
    - **期限含义**：“3×6”表示从现在起3个月后开始起息，6个月后到期，实际贷款期限 = 6 - 3 = 3个月。
  - *（三）协议利率确定*
    - **协议利率确定**：企业为借款方（买方），按银行卖价即10%锁定利率（9%为银行买入利率/支付利率，10%为银行卖出利率/收取利率）。
  - *（四）结算情形*
    - **结算情形**：若起息日当天LIBOR为12%，则参考利率12% > 协议利率10%，资金流向为卖方（银行）向买方（企业）支付利差（2%折现后的净额），从而抵消实际贷款利率上升的成本。`,isCore:!0},{id:104,chapterId:8,chapterTitle:"第八章 国际金融市场",sectionId:"8.4",sectionTitle:"第四节 金融创新",title:"（三）存托凭证（Depositary Receipts, DRs） (p8_35-37)",points:4,content:`- 根据课件核心内容，本知识点包括以下 4 个要点：	==4==

  - *（一）基本概念*
    - **基本概念**：存托凭证（DRs）指在一国证券市场流通的代表外国公司有价证券（股票或债券）的可转让凭证。对企业而言无需直接在海外上市即可吸引国际资本；对投资者而言可以本地货币和交易规则投资海外公司。
  - *（二）市场规模*
    - **市场规模**：截至2023年，美股ADR总市值约2.5万亿美元（占全球DR市场的70%），伦敦和新加坡GDR合计约5000亿美元（以能源、材料行业为主）；中国CDR目前仅少量试点（如九号公司CDR），市值不足千亿元人民币。
  - *（三）主要类型*
    - **主要类型**：（1）美国存托凭证（ADRs）：在美国市场发行，以美元计价，分有担保（Sponsored DR）和无担保（Unsponsored DR）；（2）全球存托凭证（GDRs）：在欧美以外市场（如伦敦、新加坡、印度）发行，可多币种发行、流动性低于ADR，常用于企业融资和海外扩张；（3）中国存托凭证（CDRs）：在中国境内（上交所、深交所）发行，以人民币计价，面向境内投资者。
  - *（四）典型案例*
    - **典型案例**：中概股ADR（阿里巴巴2014年纽交所上市发行价68美元、2023年约80美元，存托比例1:1；拼多多2018年通过ADR融资16亿美元）；GDR发行热潮（2022-2023年30多家A股公司赴瑞士、伦敦发行GDR，募资超50亿美元用于海外建厂，可转换为基础股票A股并实现双向流通）；CDR试点进展（小米2018年尝试未果、药明康德尝试后回归A股形成“A+GDR”双轨模式、2023年中国证监会鼓励境外上市红筹企业通过CDR回归科创板）。`,isCore:!0},{id:105,chapterId:8,chapterTitle:"第八章 国际金融市场",sectionId:"8.4",sectionTitle:"第四节 金融创新",title:"（四）交易所交易基金（ETF）的概念、发展历程与产品体系 (p8_38-42)",points:4,content:`- 根据课件核心内容，本知识点包括以下 4 个要点：	==4==

  - *（一）概念*
    - **概念**：ETF是在交易所上市交易的基金，跟踪特定指数（如沪深300、标普500）、行业、商品或资产组合，结合了股票和基金的特点（既像股票一样实时交易，又像基金一样分散投资风险）。
  - *（二）全球与国内规模*
    - **全球与国内规模**：截至2025年2月，美国ETF市场总规模超10万亿美元（约270多家提供商管理约4000只产品，贝莱德、先锋领航、道富和景顺四大公司占主导）。2004年12月初上交所发布ETF业务实施细则，截至2025年8月中国全市场ETF总规模突破5万亿元（百亿级ETF达101只，华夏基金8587.87亿元、易方达基金7946.78亿元、华泰柏瑞基金5640.99亿元居前）。
  - *（三）发展历史*
    - **发展历史**：1993年第一支ETF在美国面世（著名的SPDR，跟踪标普500指数）；1998年亚洲首支ETF——盈富基金在香港面世；2005年上证50ETF在上交所上市交易（代码510050，标志着国内ETF市场诞生）。
  - *（四）上交所ETF产品分类（p8_41）*
    - **上交所ETF产品分类（p8_41）**：涵盖规模指数（50ETF 510050、180ETF 510180、中盘ETF 510130、中小ETF 510220、超大ETF 510020、380ETF 510280）、主题指数（红利、治理、央企、民企、非周、周期、消费、小康、商品、龙头、新兴、责任、国企ETF）、综合指数（综指ETF 510210）、风格指数（价值ETF 510030、成长ETF 510280）和行业指数（金融ETF 510230）。`,isCore:!0},{id:106,chapterId:8,chapterTitle:"第八章 国际金融市场",sectionId:"8.4",sectionTitle:"第四节 金融创新",title:"ETF的双重交易机制、实物申赎、套利机制与优势 (p8_43-49)",points:5,content:`- 根据课件核心内容，本知识点包括以下 5 个要点：	==5==

  - *（一）双重交易机制（p8_43）*
    - **双重交易机制（p8_43）**：一级市场（申购/赎回）中投资人通过参与券商（PD）用申赎对价（一篮子股票等）向ETF基金申购或赎回ETF份额；二级市场（买入/卖出）中投资人在交易所用现金连续买卖ETF份额。
  - *（二）实物申赎机制（p8_44）*
    - **实物申赎机制（p8_44）**：采用“股票换份额”的申购赎回机制，基金公司每日公布股票篮子清单，避免了现金申赎带来的冲击成本和现金拖累成本，使ETF持股比例不低于90%（多数约99%），高度跟踪指数走势。
  - *（三）套利机制（p8_45）*
    - **套利机制（p8_45）**：当ETF二级市场价格 > 实时净值（溢价）时，套利者用现金按申赎清单买入一篮子股票 → 提交ETF申购指令得到ETF → 在二级市场卖出ETF获利；当ETF价格 < 实时净值（折价）时，买入ETF → 提交赎回指令得到一篮子股票 → 卖出一篮子股票获利。
  - *（四）特点与优势（p8_46）*
    - **特点与优势（p8_46）**：（1）低成本的指数基金；（2）可上市连续交易（普通指数基金仅能以当日净值申购赎回）；（3）高度透明（每15秒公布一次参考净值IOPV，每日公布投资组合）。
  - *（五）典型案例 SPY（p8_47-48）*
    - **典型案例 SPY（p8_47-48）**：SPDR S&P 500 ETF Trust（代码SPY）由道富投资管理发行，成立于1993年1月22日，是全球流动性最高、历史最悠久的指数基金之一（与QQQ相关性约0.9以上），2025年10月资产规模约6727亿美元，费率0.09%。`,isCore:!0},{id:107,chapterId:8,chapterTitle:"第八章 国际金融市场",sectionId:"8.4",sectionTitle:"第四节 金融创新",title:"（五）中国平安深陷“富通”门案例 (p8_50-51)",points:3,content:`- 根据课件核心内容，本知识点包括以下 3 个要点：	==3==

  - *（一）事件概况*
    - **事件概况**：2007—2008年中国平安海外重仓投资比利时富通集团（Fortis N.V./S.A.），恰逢全球金融危机，富通被比利时、荷兰政府强制拆分公司并国有化，平安最终巨亏约228亿元人民币（2007年11月18.1亿欧元购入4.18%成第一大股东，后续增持至4.99%并参与配股，累计投入约238亿欧元；2008年9月欧洲三国注资及拆分后，平安157亿元的9折计提，净利润暴跌97%）。
  - *（二）维权与结果*
    - **维权与结果**：2012年9月中国平安就富通投资损失向世界银行下属国际投资争端解决中心（ICSID）提起仲裁，2015年4月30日仲裁庭以“无管辖权”驳回索赔。
  - *（三）影响与教训*
    - **影响与教训**：中国平安收缩海外金融投资转向国内与实体经济；成为中企海外金融投资典型反面案例，警示海外投资需重视东道国法律/政治风险、强化尽调、控制仓位、警惕金融危机冲击。`,isCore:!1},{id:108,chapterId:8,chapterTitle:"第八章 国际金融市场",sectionId:"8.4",sectionTitle:"第四节 金融创新",title:"（六）美国金融危机与次贷风险的金融创新放大机制 (p8_52-62)",points:5,content:`- 根据课件核心内容，本知识点包括以下 5 个要点：	==5==

  - *（一）宏观背景（p8_52-53）*
    - **宏观背景（p8_52-53）**：1950—2006年美国金融资产占GDP比重持续攀升（至2006年接近1000%）；1990—2008年美、英、德三国居民债务占可支配收入比重显著上升（英国至约170%、美国约130%）。
  - *（二）次级按揭贷款与MBS（p8_54-55）*
    - **次级按揭贷款与MBS（p8_54-55）**：次级贷款面向低首付、还款能力差的借款人。银行通过MBS（住房抵押贷款支持证券）将缺乏流动性的房贷打包（资产池），经“打包、分级（优先偿付次序）、升级（信用增级）”后出售给投资者，转移风险并获得资金重新放贷。
  - *（三）CDO与多层证券化放大（p8_56, p8_…*
    - **CDO与多层证券化放大（p8_56, p8_58）**：CDO（抵押债务债券）将MBS等固定收益资产再次打包并分层（高等级Senior、夹层Mezzanine、权益层Junior），最早由Drexel Burnham Lambert（Michael Milken）于1987年建造。次贷被进一步分层为ABS/CDO甚至CDO²（再分层），导致风险极度隐蔽：市场与模型难以定价，评级机构无法准确评级，投资者仅依赖评级判断。
  - *（四）CDS（信用违约掉期，p8_59）*
    - **CDS（信用违约掉期，p8_59）**：由摩根大通于1995年首创的场外信用衍生工具，相当于对金融资产违约风险购买保险（买方定期或预先支付费用，发生信用事件时卖方赔付），商业银行、保险机构（如AIG）、对冲基金是主要参与者。
  - *（五）金融危机传染链条与爆发（p8_31, p8_…*
    - **金融危机传染链条与爆发（p8_31, p8_60-62）**：以逐利为目的的金融创新链条（放贷机构→投资银行→保险机构→对冲基金）在2008年9—10月集中爆发：9月15日雷曼兄弟破产、9月16日AIG流动性危机导致美元LIBOR飙升至6.4375%、9月30日Wachovia出售与道指暴跌777点使美元LIBOR升至6.875%、10月8日美联储推出商业票据融资便利等；全球股市从“温和传染”迅速进入“剧烈全球传染（Severe Global Contagion）”，俄RTS、日经225、道指、英国富时均大幅下挫。`,isCore:!0}],be=Fn.map(t=>({...t,keywords:kn[t.id]||[]})),ye=[{chapterId:2,chapterTitle:"第二章 外汇与汇率",question:"【第1次作业 · 第1题】已知某日巴黎外汇市场欧元对美元的报价为即期汇率 1.1230/1.1240，3个月远期差价为 70—20，6个月远期差价为 50—90。请问欧元兑美元 3个月和 6个月远期汇率的具体数值是多少？ (p2_10-11)",points:10,answer:`- 根据课件第二章远期汇率与远期差价计算规则，本题解答如下：	==3==

  - *（一）判定报价方式与差价排列方向*
    - **判定报价方式与差价排列方向**：巴黎市场欧元兑美元（EUR/USD）属于间接/美元报价形式，但无论直接或间接标价，远期汇率计算均遵循“前大后小用减法、前小后大用加法”的通用规则（本质上是差价扩大还是缩小的判断）。
  - *（二）计算3个月远期汇率*
    - **计算3个月远期汇率**：3个月远期差价为 70—20，前大后小，说明基准货币远期贴水，应从即期汇率中减去对应点数：买入价 = 1.1230 - 0.0070 = 1.1160，卖出价 = 1.1240 - 0.0020 = 1.1220，即 3个月远期汇率为 1.1160 / 1.1220。
  - *（三）计算6个月远期汇率*
    - **计算6个月远期汇率**：6个月远期差价为 50—90，前小后大，说明基准货币远期升水，应在即期汇率上加上对应点数：买入价 = 1.1230 + 0.0050 = 1.1280，卖出价 = 1.1240 + 0.0090 = 1.1330，即 6个月远期汇率为 1.1280 / 1.1330。`,keywords:["远期汇率","远期差价","即期汇率","升水","贴水"],id:1},{chapterId:2,chapterTitle:"第二章 外汇与汇率",question:"【第1次作业 · 第2题】写出最近5日人民币对世界主要货币（5~7个主要货币，如美元、欧元、日元、英镑、港元等）的外汇牌价，包含现汇买入价、现汇卖出价和中间价，并说明各报价的含义。 (p2_5-7)",points:10,answer:`- 根据课件第二章外汇报价与银行牌价实务要求，本题要点如下：	==3==

  - *（一）主要货币选取与数据来源*
    - **主要货币选取与数据来源**：选取美元（USD）、欧元（EUR）、日元（JPY，通常以100日元为单位）、英镑（GBP）、港元（HKD）、瑞士法郎（CHF）等 5~7 个世界主要货币，通过中国银行外汇牌价或中国货币网查询连续 5 个交易日的报价记录。
  - *（二）现汇买入价、卖出价与中间价含义*
    - **现汇买入价、卖出价与中间价含义**：均站在报价银行角度“贱买贵卖”——现汇买入价是银行向客户买入外汇时使用的较低价格；现汇卖出价是银行向客户卖出外汇时使用的较高价格；中间价则是买入价与卖出价的算术平均值，用于宏观统计与汇率走势分析。
  - *（三）实务对比与现钞价区分*
    - **实务对比与现钞价区分**：银行牌价中现钞买入价通常低于现汇买入价（因银行需承担现钞保管、运输及清点成本），而现钞卖出价一般与现汇卖出价相同。`,keywords:["外汇牌价","现汇买入价","现汇卖出价","中间价","现钞买入价"],id:2},{chapterId:2,chapterTitle:"第二章 外汇与汇率",question:"【第1次作业 · 第3题】预测11月5日人民币对美元、英镑、欧元的即期汇率中间价（保留4位小数），并结合影响汇率变动的主要因素说明预测依据。 (p2_29-35)",points:10,answer:`- 根据课件第二章汇率决定与影响因素分析框架，汇率预测应遵循以下思路：	==3==

  - *（一）确定基准参考与报价精度*
    - **确定基准参考与报价精度**：以中国货币网（CFETS）近期公布的美元/人民币、英镑/人民币、欧元/人民币即期汇率中间价为锚定基准，预测数值保留 4 位小数（如 USD/CNY ≈ 7.1200 区间），避免脱离市场实际的盲目估算。
  - *（二）结合基本面与市场因素分析方向*
    - **结合基本面与市场因素分析方向**：重点考察中美/中欧/中英相对利率水平（利差变化驱动跨境资本流动）、相对通货膨胀率（购买力平价长期趋势）、国际收支经常账户顺差状况以及央行汇率预期引导与逆周期调节政策。
  - *（三）事后复盘与误差检验*
    - **事后复盘与误差检验**：在11月5日后对照中国货币网实际公布的中间价计算预测误差，检验短期预期因素与长期经济基本面在汇率波动中的主导权重。`,keywords:["即期汇率","中间价","相对利率水平","相对通货膨胀率","国际收支"],id:3},{id:4,chapterId:4,chapterTitle:"第四章 外汇交易与外汇风险",question:"【第2次作业 · 第1题】假设在某月某时某分某秒，某外汇交易员得到以下外汇行情：香港 1美元=7.8123~7.8514港元；纽约 1英镑=1.3320~1.3387美元；伦敦 1英镑=10.6146~10.7211港元。请问：若该外汇交易员开始用1000万港元进行三点套汇，你认为该如何操作？他将获得多少利润？ (p4_74)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 3 个步骤/要点：	==3==

  - *（一）先统一标价或计算交叉汇率判断方向*
    - **先统一标价或计算交叉汇率判断方向**：香港×纽约可得 1英镑 = (1.3320×7.8123)~(1.3387×7.8514) = 10.4060~10.5107港元，低于伦敦市场1英镑=10.6146~10.7211港元，存在套汇机会（在伦敦卖出英镑换港元，在香港用港元买美元，在纽约用美元买英镑）。
  - *（二）操作步骤*
    - **操作步骤**：① 在香港市场卖出1,000万港元买入美元：10,000,000 ÷ 7.8514 ≈ 1,273,658.20美元；② 在纽约市场卖出美元买入英镑：1,273,658.20 ÷ 1.3387 ≈ 951,414.21英镑；③ 在伦敦市场卖出英镑买入港元：951,414.21 × 10.6146 ≈ 10,098,881.28港元。
  - *（三）套汇利润*
    - **套汇利润**：10,098,881.28 - 10,000,000 = 98,881.28港元（约9.89万港元）。`,keywords:["交叉汇率","套汇","香港×纽约可得","1英镑"]},{id:5,chapterId:4,chapterTitle:"第四章 外汇交易与外汇风险",question:"【第2次作业 · 第2题】已知巴黎外汇市场上欧元与美元的即期汇率是1欧元=2.0040-2.0050美元，一年期美元升水200—190基本点，巴黎市场年利率为13%，纽约市场年利率为11%，若有一美国人进行抛补套利，若买入现汇10000欧元，请问套利收入为多少？ (p4_75)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 5 个步骤/要点：	==5==

  - *（一）计算一年期远期汇率*
    - **计算一年期远期汇率**：美元升水（即欧元贴水），远期点数前大后小，用即期汇率减去点数：1欧元 = (2.0040 - 0.0200) - (2.0050 - 0.0190) = 1.9840 - 1.9860美元。
  - *（二）美国人买入现汇10,000欧元需花费美元*
    - **美国人买入现汇10,000欧元需花费美元**：10,000 × 2.0050 = 20,050美元。
  - *（三）将10,000欧元在巴黎市场按13%年利…*
    - **将10,000欧元在巴黎市场按13%年利率投资1年，本利和为**：10,000 × (1 + 13%) = 11,300欧元。
  - *（四）同时卖出1年期远期11,300欧元，换回美元*
    - **同时卖出1年期远期11,300欧元，换回美元**：11,300 × 1.9840 = 22,419.2美元。
  - *（五）若留在纽约市场按11%投资，本利和为*
    - **若留在纽约市场按11%投资，本利和为**：20,050 × (1 + 11%) = 22,255.5美元；故抛补套利净收入 = 22,419.2 - 22,255.5 = 163.7美元。`,keywords:["远期汇率","升水","贴水","抛补套利"]},{id:6,chapterId:4,chapterTitle:"第四章 外汇交易与外汇风险",question:"【第2次作业 · 第3题】假设一美国人正计划去英国旅游。旅游将在1年后进行。在英国的费用支出预计为£1,000。当前的汇率为$1.50/£。（1）假设英镑的年利率为12%(按年计息)，美元的年利率为8%（按年计息），则1年期的英镑远期汇率是多少？（2）如果市场上1年期的英镑远期汇率是$1.55/£，用1million美元如何进行套利？ (p4_77)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 3 个步骤/要点：	==3==

  - *（一）（1）根据利率平价公式*
    - **（1）根据利率平价公式**，1年期远期汇率 F = S × (1 + r_USD) / (1 + r_GBP) = 1.50 × (1 + 8%) / (1 + 12%) = 1.50 × 1.08 / 1.12 ≈ $1.4464/£。
  - *（二）（2）市场远期汇率 $1.55/£ …*
    - **（2）市场远期汇率 $1.55/£ 高于理论远期汇率 $1.4464/£（英镑远期被高估），应借入美元、即期兑换英镑投资、同时远期卖出英镑。**
  - *（三）具体套利步骤*
    - **具体套利步骤**：① 以8%年利率借入1,000,000美元；② 按即期汇率$1.50/£兑换成英镑：1,000,000 ÷ 1.50 = £666,666.67；③ 将英镑按12%年利率投资1年，到期本利和 = 666,666.67 × 1.12 = £746,666.67；④ 同时按市场远期汇率$1.55/£卖出远期英镑，到期换回美元 = 746,666.67 × 1.55 = $1,157,333.33；⑤ 偿还美元贷款本息 1,000,000 × 1.08 = $1,080,000，净套利利润 = $1,157,333.33 - $1,080,000 = $77,333.33。`,keywords:["远期汇率","利率平价","根据利率平价公式","1年期远期汇率"]},{id:7,chapterId:1,chapterTitle:"第一章 国际收支",question:"例1：A国某公司出口100万美元商品到国外，进口商用其在A国银行的存款支付货款，该笔交易在国际收支平衡表中应如何记录？ (p1_17)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 2 个步骤/要点：	==2==

  - *（一）借（-）*
    - **借（-）**：本国在海外银行的存款 100万美元（资产增加/外汇支出方向记借方，或对应银行存款负债减少：在汇总表中体现为其他投资借方100）
  - *（二）贷（+）*
    - **贷（+）**：商品出口 100万美元（商品贸易贷方100）`,keywords:["商品贸易","其他投资","外汇支出","银行存款","借方"]},{id:8,chapterId:1,chapterTitle:"第一章 国际收支",question:"例2：A国某公司从国外进口价值50万美元的机器设备，该公司向央行购买外汇用以支付货款，该笔交易应如何记录？ (p1_17)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 2 个步骤/要点：	==2==

  - *（一）借（-）*
    - **借（-）**：商品进口 50万美元（商品贸易借方50）
  - *（二）贷（+）*
    - **贷（+）**：官方储备 50万美元（储备资产减少记贷方50）`,keywords:["商品贸易","官方储备","商品进口","50万美元"]},{id:9,chapterId:1,chapterTitle:"第一章 国际收支",question:"汇总编制题：根据课件中的5笔交易汇总编制A国该年度国际收支平衡表（含商品贸易、服务贸易、直接投资、证券投资、其他投资、官方储备）。 (p1_18)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 3 个步骤/要点：	==3==

  - *（一）经常账户*
    - **经常账户**：商品贸易借方50(2)+200(4)=250、贷方100(1)、差额-150；服务贸易借方20(3)、差额-20；经常账户合计借方270、贷方100、差额-170。
  - *（二）资本与金融账户*
    - **资本与金融账户**：直接投资贷方200(4)、差额+200；证券投资借方300(5)、差额-300；其他投资借方100(1)、贷方20(3)、差额-80；官方储备贷方50(2)+300(5)=350、差额+350；资本与金融账户合计借方400、贷方570、差额+170。
  - *（三）总计*
    - **总计**：借方合计670，贷方合计670，总差额为0。`,keywords:["国际收支平衡表","经常账户","资本与金融账户","商品贸易","服务贸易","直接投资"]},{id:10,chapterId:1,chapterTitle:"第一章 国际收支",question:"讨论：为什么在实践中很少采取调整法定存款准备金率来调节国际收支？ (p1_26)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 2 个步骤/要点：	==2==

  - *（一）法定存款准备金率是作用力度极强、影响…*
    - **法定存款准备金率是作用力度极强、影响面极广的货币政策工具，微调即可引起信用规模与货币供应量的剧烈波动。**
  - *（二）频繁调整准备金率会直接冲击国内商业银…*
    - **频繁调整准备金率会直接冲击国内商业银行流动性与宏观经济稳定，且存在时滞与传导刚性，实践中通常优先使用公开市场业务、利率或汇率等更温和灵活的工具。**`,keywords:["法定存款准备金率","公开市场业务","流动性"]},{id:11,chapterId:1,chapterTitle:"第一章 国际收支",question:"简述马歇尔-勒纳条件与 J 曲线效应的核心内容及其政策启示。(p1_37-42)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 4 个步骤/要点：	==4==

  - *（一）马歇尔-勒纳条件*
    - **马歇尔-勒纳条件**：在供给弹性无穷大的假定下，本币贬值能否改善贸易收支取决于进出口需求弹性之和，即当 |Ex| + |Em| > 1 时，贬值才能改善贸易逆差。
  - *（二）J曲线效应*
    - **J曲线效应**：即使满足马歇尔-勒纳条件，本币贬值后贸易收支在短期内往往先恶化、经过一段时间调整后才逐步改善，其轨迹呈字母“J”形。
  - *（三）产生原因*
    - **产生原因**：短期内存在认识时滞、决策时滞、生产与交货时滞及合同价格刚性（价格效应先于数量效应显现）。
  - *（四）政策启示*
    - **政策启示**：汇率贬值调节国际收支具有时滞，需配合支出增减政策与产业结构调整，避免短期过度贬值引发输入性通胀。`,keywords:["马歇尔-勒纳条件","进出口需求弹性","J曲线效应","时滞","贸易收支"]},{id:12,chapterId:2,chapterTitle:"第二章 外汇与汇率",question:"某公司欲向银行买入 USD10万，银行报出 USD/CHF 双向报价，在直接标价法和间接标价法下应如何区分买价与卖价以计算需支付多少 CHF？ (p2_6)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 3 个步骤/要点：	==3==

  - *（一）区分买卖价的核心原则是站在报价银行角…*
    - **区分买卖价的核心原则是站在报价银行角度“贱买贵卖”。**
  - *（二）直接标价法下（如 USD/CHF）*
    - **直接标价法下（如 USD/CHF）**：报价顺序为“买价/卖价”（前小后大）。客户向银行买入 USD，即银行卖出 USD，应使用银行的卖出价（较后/较大的数值）计算所需支付的 CHF。
  - *（三）间接标价法下*
    - **间接标价法下**：报价顺序为“卖价/买价”。`,keywords:["直接标价法","间接标价法","买价","卖价"]},{id:13,chapterId:2,chapterTitle:"第二章 外汇与汇率",question:"远期汇率计算题（直接标价法）：某日巴黎外汇市场 USD/FRF 即期汇率为 6.3240/6.3270，1个月远期差价为 60—20，12个月远期差价为 10—170。求1个月和12个月的远期汇率。 (p2_10-11)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 4 个步骤/要点：	==4==

  - *（一）1个月远期差价 60—20 前大后小*
    - **1个月远期差价 60—20 前大后小**，说明美元远期贴水，直接标价法下即期汇率减去贴水点数：
  - *（二）1个月远期汇率 = (6.3240 …*
    - **1个月远期汇率 = (6.3240 - 0.0060) / (6.3270 - 0.0020) = 6.3180 / 6.3250。**
  - *（三）12个月远期差价 10—170 前小后大*
    - **12个月远期差价 10—170 前小后大**，说明美元远期升水，直接标价法下即期汇率加上升水点数：
  - *（四）12个月远期汇率 = (6.3240…*
    - **12个月远期汇率 = (6.3240 + 0.0010) / (6.3270 + 0.0170) = 6.3250 / 6.3440。**`,keywords:["直接标价法","远期汇率","远期差价","升水","贴水"]},{id:14,chapterId:2,chapterTitle:"第二章 外汇与汇率",question:"远期汇率计算题（间接标价法）：某日伦敦外汇市场 GBP/USD 即期汇率为 1.5864/1.5874，6个月远期差价为 30—20，12个月远期差价为 10—20。求6个月和12个月的远期汇率。 (p2_11)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 4 个步骤/要点：	==4==

  - *（一）6个月远期差价 30—20 前大后小*
    - **6个月远期差价 30—20 前大后小**，说明美元（外币）远期升水，间接标价法下即期汇率减去升水点数：
  - *（二）6个月远期汇率 = (1.5864 …*
    - **6个月远期汇率 = (1.5864 - 0.0030) / (1.5874 - 0.0020) = 1.5834 / 1.5854。**
  - *（三）12个月远期差价 10—20 前小后大*
    - **12个月远期差价 10—20 前小后大**，说明美元（外币）远期贴水，间接标价法下即期汇率加上贴水点数：
  - *（四）12个月远期汇率 = (1.5864…*
    - **12个月远期汇率 = (1.5864 + 0.0010) / (1.5874 + 0.0020) = 1.5874 / 1.5894。**`,keywords:["间接标价法","远期汇率","远期差价","升水","贴水"]},{id:15,chapterId:2,chapterTitle:"第二章 外汇与汇率",question:"金本位制铸币平价计算：十九世纪末期，1英镑金币重量为 123.27 格令，含纯金量为 113 格令；1美元金币重量为 25.8 格令，含纯金量为 23.22 格令。求英镑与美元之间的铸币平价。 (p2_24)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 2 个步骤/要点：	==2==

  - *（一）铸币平价等于两国铸币含纯金量之比（注…*
    - **铸币平价等于两国铸币含纯金量之比（注意使用纯金量而非总重量）：**
  - *（二）113 格令 / 23.22 格令 …*
    - **113 格令 / 23.22 格令 = 4.8665，即 1£ = 4.8665$。**`,keywords:["铸币平价","含纯金量","113","格令"]},{id:16,chapterId:2,chapterTitle:"第二章 外汇与汇率",question:"一元回归汇率预测计算题：假设1996年12月30日外汇市场法郎即期汇率为 1美元=5.5674法郎，美国3个月国债利率为6%，法国同期国债利率为8%。已知回归预测模型为 ES_{t+1} = 0.351·F_{t+1} + 3.367，预测1997年3月30日美元兑法郎的汇率。 (p2_42)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 3 个步骤/要点：	==3==

  - *（一）① 计算3个月期汇率波动率 ρ = …*
    - **① 计算3个月期汇率波动率 ρ = (i_{t+1} - i*_{t+1}) / (1 + i*_{t+1}) = ((8% - 6%) ÷ 4) / (1 + 6% ÷ 4) = 0.0049。**
  - *（二）② 计算远期汇率 F_{t+1} =…*
    - **② 计算远期汇率 F_{t+1} = (1 + ρ)·S_t = (1 + 0.0049) × 5.5674 = 5.5947。**
  - *（三）③ 计算预期即期汇率 ES_{t+1…*
    - **③ 计算预期即期汇率 ES_{t+1} = 0.351 × 5.5947 + 3.367 = 5.3307（即1美元 = 5.3307法郎）。**`,keywords:["远期汇率","一元回归","(i_{t+1}","i*_{t+1})"]},{id:17,chapterId:2,chapterTitle:"第二章 外汇与汇率",question:"多元回归汇率预测计算题：假设2005年1月30日美元兑日元汇率为 103.22，两种货币的1年期远期汇率为 110.56。预测2005年美国 GDP 增长率为3%，日本为1%，模型参数 a=0.96，b=1.61。预测2006年1月30日美元兑日元的汇率。 (p2_43)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 2 个步骤/要点：	==2==

  - *（一）代入多元回归预测模型 ES_{t+1…*
    - **代入多元回归预测模型 ES_{t+1} = a·F_{t+1} + b·(y - y*)：**
  - *（二）ES_{t+1} = 0.96 × …*
    - **ES_{t+1} = 0.96 × 110.56 + 1.61 × (3% - 1%) = 106.17。**`,keywords:["远期汇率","多元回归","代入多元回归预测模型","ES_{t+1}"]},{id:18,chapterId:2,chapterTitle:"第二章 外汇与汇率",question:"预测调整计算题：对英镑汇率预测值 Ŝ 与实际值 S 进行回归分析得到方程 S = 0.88·Ŝ（P值7.2%）。若模型计算出的英镑预测汇率为 GBP1 = USD1.7642，求调整后的预测值。 (p2_44)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 2 个步骤/要点：	==2==

  - *（一）由于方程统计显著且实际值约为预测值的0.88倍*
    - **由于方程统计显著且实际值约为预测值的0.88倍**，需按系统偏差系数修正：
  - *（二）调整后预测值 = 1.7642 × …*
    - **调整后预测值 = 1.7642 × 0.88 = 1.5525（即 GBP1 = USD1.5525）。**`,keywords:["需按系统偏差系数修正","调整后预测值","1.7642","0.88"]},{id:19,chapterId:2,chapterTitle:"第二章 外汇与汇率",question:"汇率传递（Pass-Through）计算题：德国宝马汽车在德国售价 €35,000，初始即期汇率 $1.0000/€，在美售价 $35,000。若欧元对美元升值20%至 $1.2000/€，而宝马在美实际售价仅上涨至 $40,000，计算汇率传递度。 (p2_55)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 3 个步骤/要点：	==3==

  - *（一）1. 理论售价应上涨20%至 $42,000*
    - **1. 理论售价应上涨20%至 $42,000**。
  - *（二）2. 实际美元价格上涨比例 = $4…*
    - **2. 实际美元价格上涨比例 = $40,000 / $35,000 - 1 = 1.1429 - 1 = 14.29%。**
  - *（三）3. 汇率传递度 = 美元价格涨幅 …*
    - **3. 汇率传递度 = 美元价格涨幅 / 汇率变动幅度 = 14.29% ÷ 20.00% ≈ 0.71（71%传递给美国消费者价格，29%由宝马吸收）。**`,keywords:["汇率传递","1.","$42,000","2."]},{id:20,chapterId:2,chapterTitle:"第二章 外汇与汇率",question:"套算汇率（交叉汇率）计算题：已知伦敦市场 GBP1 = USD1.5750/60，瑞士市场 USD1 = CHF0.9320/30。一客户到A银行用 GBP 买 CHF，求 A 银行报出的 GBP/CHF 双向汇率。 (p2_62)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 4 个步骤/要点：	==4==

  - *（一）A银行需完成 GBP → USD →…*
    - **A银行需完成 GBP → USD → CHF 的转换（两汇率被报价货币不同，同边相乘）：**
  - *（二）1. A银行买入价（在伦敦卖GBP买…*
    - **1. A银行买入价（在伦敦卖GBP买USD取 1.5750，在瑞士卖USD买CHF取 0.9320）：GBP1 = CHF 1.5750 × 0.9320 = 1.4679。**
  - *（三）A银行卖出价（取两侧卖出价相乘）*
    - **A银行卖出价（取两侧卖出价相乘）**：1.5760 × 0.9330 = 1.4704。
  - *（四）因此，A银行报价为 GBP1 = C…*
    - **因此，A银行报价为 GBP1 = CHF 1.4679 / 1.4704。**`,keywords:["A银行需完成","GBP","被报价货币","同边相乘","买入价"]},{id:21,chapterId:2,chapterTitle:"第二章 外汇与汇率",question:"抛补套利与利率平价均衡计算题：美国年利率 10%，德国年利率 8%，目前即期汇率 USD1 = DEM2.0。1个德国投资者用2万 DEM 投资1年，比较投资德国与抛补投资美国的收益，并求利率平价均衡时的远期汇率 E。 (p2_64)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 4 个步骤/要点：	==4==

  - *（一）1. 投资德国1年本利和 = 2 ×…*
    - **1. 投资德国1年本利和 = 2 × (1 + 8%) = 2.16 万 DEM。**
  - *（二）投资美国*
    - **投资美国**：先将2万 DEM 按即期汇率换为1万 USD，1年后得 1 × (1 + 10%) 万 USD，按远期汇率 E 换回得 1 × (1 + 10%) × E 万 DEM。
  - *（三）比较分析*
    - **比较分析**：若 E = 2，投美国有利；若 E > 2（美元升值），投美国更有利；若 E < 2（美元贬值、马克升值），需看具体汇率。
  - *（四）无套利均衡条件*
    - **无套利均衡条件**：2 × (1 + 8%) = 1 × (1 + 10%) × E，解得 E = 1.96（此时美元远期贴水、马克远期升水，两国投资收益相等，达到利率平价）。`,keywords:["远期汇率","升水","贴水","抛补套利","利率平价"]},{id:22,chapterId:3,chapterTitle:"第三章 汇率制度与外汇管制",question:"思考题（国际间喝啤酒难题）：墨西哥小牧童拿1个比索，在墨西哥1美元值90墨西哥分，在美国1比索值90美分。他在墨西哥酒吧花10墨西哥分喝啤酒并找回1美元，再到美国酒吧花10美分喝啤酒并找回1比索，循环往复整天免费喝啤酒。问题：1. 牧童的这一做法是一种怎样的行为？2. 真正付啤酒账的是谁？3. 使这种情况持续很长时间需要什么条件，什么条件会结束这种情况？4. 这种情况对美国和墨西哥的国内经济有什么影响？ (p3_27)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 4 个步骤/要点：	==4==

  - *（一）1. 属于利用两地汇率（购买力/兑换…*
    - **1. 属于利用两地汇率（购买力/兑换比价）差异进行的无风险套汇（地点套汇）行为。**
  - *（二）2. 真正买单的是处于汇率定价扭曲中…*
    - **2. 真正买单的是处于汇率定价扭曲中的两国货币体系/外汇兑换差价承担者（即两地分别低估对方货币、高估本国货币的货币当局或兑换机制中的净损失方，最终由相关经济体/纳税人承担）。**
  - *（三）持续条件*
    - **持续条件**：两国边境存在固定的非市场化/分割的官方兑换比价且信息或套利受限于少数人；结束条件：大规模套汇发生、资本自由流动或两地汇率接轨（一价定律实现）。
  - *（四）经济影响*
    - **经济影响**：货币高估/低估扭曲会引发套利资金和商品单向流动，造成其中一方储备流失或货币供应失衡，干扰国内价格体系与宏观经济稳定。`,keywords:["套汇","1.","属于利用两地汇率","购买力/兑换比价"]},{id:23,chapterId:3,chapterTitle:"第三章 汇率制度与外汇管制",question:"什么是“三元悖论”（不可能三角）？请结合中国实践说明货币政策与汇率制度的协调选择。(p3_11-13)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 3 个步骤/要点：	==3==

  - *（一）核心内涵*
    - **核心内涵**：在开放经济条件下，本国货币政策独立性、汇率稳定与资本自由流动三个目标不能同时完全实现，最多只能同时实现其中两个。
  - *（二）三种典型组合*
    - **三种典型组合**：美国（货币政策独立 + 资本自由流动，放弃固定汇率）、香港联系汇率制（固定汇率 + 资本自由流动，放弃独立货币政策）、布雷顿森林体系初期（固定汇率 + 货币政策独立，实施资本管制）。
  - *（三）现实启示*
    - **现实启示**：现实中各国常采用“中间解”（如有限度的汇率弹性、适度资本项目管制与相对独立的货币政策），我国在推进人民币汇率市场化与资本项目可兑换过程中需保持金融稳定与宏观审慎管理。`,keywords:["三元悖论","货币政策独立性","汇率稳定","资本自由流动","不可能三角"]},{id:24,chapterId:3,chapterTitle:"第三章 汇率制度与外汇管制",question:"简述香港联系汇率制度的运行机制（钞票发行与套利稳定机制）及优缺点。(p3_1-6)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 3 个步骤/要点：	==3==

  - *（一）货币局发钞机制*
    - **货币局发钞机制**：三家发钞银行（汇丰、渣打、中银）增发港元现钞前，必须按 1美元=7.80港元 的固定汇率向外汇基金缴存等值美元，换取负债证明书（100%外汇储备支持）。
  - *（二）市场套利稳定机制*
    - **市场套利稳定机制**：当市场汇率偏离 7.80 官价（如港元贬值至 7.90）时，银行可在市场买入美元或用港元向外汇基金赎回美元并套利，自动收缩港元流动性、拉回汇率。
  - *（三）优缺点*
    - **优缺点**：优点是汇率高度稳定、抑制恶性通胀、增强国际金融中心信心；缺点是丧失独立货币政策、利率被动跟随美联储，外部冲击主要通过国内物价与资产价格调整。`,keywords:["联系汇率制","货币局制度","负债证明书","套利稳定机制","100%外汇储备"]},{id:25,chapterId:4,chapterTitle:"第四章 外汇交易与外汇风险",question:"3（原题编号2）、中国A投资公司买入100万USD现汇进行投资，预期6个月后收回投资，考虑6个月后美元汇率下跌，进行掉期交易，买美元现汇的同时卖出6个月远期美元，当天中国某银行汇率报价：SPOT 6.1285/6.1295，6M 83/78。假设中国投资利率为6%，美国投资利率为12%。试计算该公司采用掉期交易进行投资的结果。 (p4_76)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 4 个步骤/要点：	==4==

  - *（一）确定汇率*
    - **确定汇率**：6个月远期点数前大后小（83/78，即美元贴水），远期汇率为 (6.1285 - 0.0083)/(6.1295 - 0.0078) = 6.1202/6.1217。A公司买美元现汇按银行卖出价6.1295，付出人民币 100万 × 6.1295 = 612.95万元。
  - *（二）将100万美元投资美国市场6个月（年利率12%）*
    - **将100万美元投资美国市场6个月（年利率12%）**，到期本利和 = 100万 × (1 + 12% × 6/12) = 106万美元。
  - *（三）同时卖出6个月远期106万美元（按银…*
    - **同时卖出6个月远期106万美元（按银行买入价6.1202），到期收回人民币 = 106万 × 6.1202 = 648.7412万元。**
  - *（四）投资净收益 = 648.7412 -…*
    - **投资净收益 = 648.7412 - 612.95 = 35.7912万元人民币（若与国内6%半年期收益 612.95 × 3% = 18.3885万元相比，多获利 17.4027万元人民币）。**`,keywords:["远期汇率","贴水","买入价","卖出价","本利和"]},{id:26,chapterId:4,chapterTitle:"第四章 外汇交易与外汇风险",question:"比较外汇期货与外汇远期合约的主要异同，并说明企业如何利用外汇期权进行汇率避险。(p4_31-52)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 3 个步骤/要点：	==3==

  - *（一）交易场所与标准化*
    - **交易场所与标准化**：外汇远期在场外（OTC）一对一谈判，合约金额与交割日非标准化；外汇期货在交易所集中交易，合约金额、到期日与保证金高度标准化。
  - *（二）信用风险与结算方式*
    - **信用风险与结算方式**：远期合约存在对手方违约风险，通常到期全额交割；期货由清算所充当中央对手方，实行每日无负债结算（逐日盯市），绝大多数在到期前平仓。
  - *（三）外汇期权避险特征*
    - **外汇期权避险特征**：期权买方支付期权费后获得权利而非义务——当汇率朝不利方向变动时行权锁定底线，当汇率朝有利方向变动时放弃行权保留收益，具有“损失有限、收益无限”的非线性特征。`,keywords:["外汇期货","外汇远期","外汇期权","每日无负债结算","期权费"]},{id:27,chapterId:5,chapterTitle:"第五章 国际储备",question:"区分国际储备与国际清偿力的概念，并简述国际储备的四大构成与基本特征。(p5_10-31)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 3 个步骤/要点：	==3==

  - *（一）概念区分*
    - **概念区分**：国际储备是一国货币当局持有的、可直接用于干预外汇市场和弥补国际收支逆差的资产（自有储备）；国际清偿力则是“自有国际储备 + 借入储备（如IMF信贷额度、商业银行短期借入能力）”，外延更宽。
  - *（二）三大基本特征*
    - **三大基本特征**：官方持有性（货币当局控制）、普遍接受性（各国普遍认可）、充分流动性（能随时无损变现）。
  - *（三）四大构成*
    - **四大构成**：黄金储备、外汇储备（占比最高的核心部分）、在IMF的储备头寸（普通提款权）以及特别提款权（SDR）。`,keywords:["国际储备","国际清偿力","外汇储备","特别提款权","流动性"]},{id:28,chapterId:5,chapterTitle:"第五章 国际储备",question:"什么是“特里芬难题”？它如何揭示布雷顿森林体系与单一主权货币充当国际储备的内在矛盾？(p5_21-26)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 3 个步骤/要点：	==3==

  - *（一）核心悖论*
    - **核心悖论**：在以美元为中心的国际储备体系下，世界经济增长需要美元不断流出以提供国际清偿力（要求美国国际收支保持逆差）；但美元的持续流出又会削弱其黄金兑换保证，动摇美元信用（要求美国保持顺差以维持币值稳定）。
  - *（二）两难困境*
    - **两难困境**：满足“清偿力供给”就会损害“美元信心”，维护“美元信心”就会导致全球“清偿力短缺”，二者不可兼得。
  - *（三）深远影响*
    - **深远影响**：特里芬难题直接预言了布雷顿森林体系的崩溃，也推动了特别提款权（SDR）等超主权储备资产和国际储备多元化的探索。`,keywords:["特里芬难题","国际清偿力","美元信用","布雷顿森林体系","国际收支逆差"]},{id:29,chapterId:5,chapterTitle:"第五章 国际储备",question:"简述国际储备规模管理的主要测算方法（如“拇指法则”与 IMF 客观指标）及适度规模影响因素。(p5_35-45)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 3 个步骤/要点：	==3==

  - *（一）“拇指法则”（经验法则）*
    - **“拇指法则”（经验法则）**：传统上认为一国适度外汇储备规模应能满足 3~4 个月的进口用汇需求（或覆盖 100% 短期外债，即格林斯潘-吉多蒂法则）。
  - *（二）影响适度规模的核心因素*
    - **影响适度规模的核心因素**：进出口贸易规模与波动性、外债规模与期限结构、汇率制度弹性（固定汇率制需更高储备）、金融市场发达程度及宏观调控政策协调度。
  - *（三）规模管理权衡*
    - **规模管理权衡**：储备过少难以抵御外部冲击与货币危机；储备过多则承担较高的机会成本、本币被动投放带来的通胀压力及储备资产贬值风险。`,keywords:["国际储备规模","拇指法则","短期外债","机会成本","适度规模"]},{id:30,chapterId:5,chapterTitle:"第五章 国际储备",question:"简述国际储备结构管理的三大原则及我国外汇储备结构优化的方向。(p5_46-60)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 3 个步骤/要点：	==3==

  - *（一）三大基本原则*
    - **三大基本原则**：安全性（防范信用风险与汇率贬值风险）、流动性（保证随时变现干预市场）与盈利性（在安全与流动前提下追求保值增值），其中安全性与流动性优先。
  - *（二）结构管理内容*
    - **结构管理内容**：包括一级储备（高流动性短期资产）与二、三级储备（中长期债券等）的资产期限搭配，以及币种结构多元化。
  - *（三）我国优化方向*
    - **我国优化方向**：在总量充裕背景下，推进币种多元化、拓展主权财富基金（如中投公司）与多元化海外资产配置，提高储备运用效益并服务实体经济。`,keywords:["储备结构管理","安全性","流动性","盈利性","币种多元化"]},{id:31,chapterId:6,chapterTitle:"第六章 国际资本流动与国际金融危机",question:"比较长期资本流动（FDI、国际证券投资、国际贷款）与短期资本流动的特点及对东道国经济的影响。(p6_6-18)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 3 个步骤/要点：	==3==

  - *（一）长期资本流动（期限1年以上）*
    - **长期资本流动（期限1年以上）**：包括国际直接投资（FDI，涉及企业控制权与技术管理转移）、国际证券投资（股票与中长期债券）及国际贷款（政府贷款、国际金融机构贷款与商业银行银团贷款），稳定性强、有助于资本形成与技术进步。
  - *（二）短期资本流动（期限1年及以内）*
    - **短期资本流动（期限1年及以内）**：包括贸易信贷、银行短期资金调拨、保值性资金流动及投机性资金（热钱）。
  - *（三）风险特征*
    - **风险特征**：短期投机性资本具有高度流动性与羊群效应，大规模突发逆转极易引发汇率剧烈波动、资产泡沫破裂乃至货币与金融危机。`,keywords:["国际直接投资","FDI","短期资本流动","热钱","国际资本流动"]},{id:32,chapterId:6,chapterTitle:"第六章 国际资本流动与国际金融危机",question:"结合国际投机资本的“立体投机策略”，说明其如何同时在货币市场、外汇市场与股市/衍生品市场联动获利。(p6_22-27)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 3 个步骤/要点：	==3==

  - *（一）建仓与做空准备*
    - **建仓与做空准备**：投机资本先通过货币市场借入目标国本币资金，同时在股指期货或股票市场建立空头头寸。
  - *（二）外汇市场集中抛售*
    - **外汇市场集中抛售**：在外汇即期与远期市场集中抛售目标国货币、买入美元，制造贬值预期并迫使央行消耗外汇储备干预。
  - *（三）利率飙升与跨市场收割*
    - **利率飙升与跨市场收割**：央行被迫大幅提高本币利率以捍卫汇率，导致股市暴跌与实体经济受挫；投机者既可从股市空头大幅获利，又能在汇率贬值后低价买回本币归还贷款，实现立体收割。`,keywords:["立体投机策略","投机性冲击","外汇市场","股票市场","利率飙升"]},{id:33,chapterId:6,chapterTitle:"第六章 国际资本流动与国际金融危机",question:"简述衡量一国外债风险的主要指标及其国际警戒线标准。(p6_34-36)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 4 个步骤/要点：	==4==

  - *（一）负债率（外债余额 / 当年GDP）*
    - **负债率（外债余额 / 当年GDP）**：衡量国民经济整体承受外债的能力，国际公认警戒线为 20%。
  - *（二）债务率（外债余额 / 当年商品与劳务出口…*
    - **债务率（外债余额 / 当年商品与劳务出口收入）**：衡量一国出口创汇对全部外债的覆盖程度，国际公认警戒线为 100%。
  - *（三）偿债率（当年外债还本付息额 / 当年商品…*
    - **偿债率（当年外债还本付息额 / 当年商品与劳务出口收入）**：衡量当年实际偿还压力，国际公认警戒线为 20%（也有标准为 20%~25%）。
  - *（四）短期外债占比*
    - **短期外债占比**：短期外债占总外债余额比例一般不应超过 25%，且外汇储备应能充分覆盖短期外债。`,keywords:["外债指标","负债率","债务率","偿债率","短期外债占比"]},{id:34,chapterId:7,chapterTitle:"第七章 国际货币体系",question:"简述布雷顿森林体系的核心内容（“双挂钩”机制）及其历史作用与内在缺陷。(p7_8-9)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 3 个步骤/要点：	==3==

  - *（一）“双挂钩”核心机制*
    - **“双挂钩”核心机制**：美元与黄金挂钩（1盎司黄金 = 35美元，美国承担各国政府以美元兑换黄金的义务）；各国货币与美元挂钩（实行可调整的固定汇率制，波动幅度限制在平价上下 1% 以内）。
  - *（二）积极作用*
    - **积极作用**：结束了战前货币金融混乱局面，提供了相对稳定的汇率环境，促进了战后国际贸易与世界经济的快速恢复与增长。
  - *（三）内在缺陷*
    - **内在缺陷**：存在“特里芬难题”，缺乏有效的国际收支对称调节机制，且美国持续的国际收支逆差与通胀输出最终导致 1971 年美元停止兑换黄金及体系崩溃。`,keywords:["布雷顿森林体系","双挂钩","可调整的固定汇率制","特里芬难题","黄金"]},{id:35,chapterId:7,chapterTitle:"第七章 国际货币体系",question:"从国际金本位制、布雷顿森林体系到牙买加体系，国际货币体系演进呈现出哪些核心规律？(p7_2-7)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 3 个步骤/要点：	==3==

  - *（一）本位制演进*
    - **本位制演进**：从贵金属本位（国际金本位制）演进为黄金-美元本位（布雷顿森林体系），再到无黄金约束的多元化信用本位（牙买加体系）。
  - *（二）汇率制度演进*
    - **汇率制度演进**：从严格固定汇率（金平价与黄金输送点约束）转向可调整的固定汇率，再转向浮动汇率与多元汇率安排并存。
  - *（三）储备资产演进*
    - **储备资产演进**：从单一黄金演进为黄金与美元并重，再到美元为主导、欧元/日元/人民币及 SDR 等多元储备体系并存。`,keywords:["国际货币体系","金本位制","布雷顿森林体系","牙买加体系","信用本位"]},{id:36,chapterId:7,chapterTitle:"第七章 国际货币体系",question:"加入最优货币区（如欧元区）对成员国有哪些主要收益与成本缺陷？(p7_10-13)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 2 个步骤/要点：	==2==

  - *（一）主要收益*
    - **主要收益**：彻底消除成员国之间的汇率波动风险与交易成本、促进区域贸易与资本一体化、增强共同货币的国际地位并节省外汇储备。
  - *（二）主要成本与缺陷*
    - **主要成本与缺陷**：成员国丧失独立的货币政策与汇率调节工具，面对非对称外部冲击时无法通过本币贬值恢复竞争力，且若缺乏统一的财政转移支付机制易引发主权债务危机。`,keywords:["外汇储备","共同货币","汇率波动风险","交易成本","财政转移支付"]},{id:37,chapterId:8,chapterTitle:"第八章 国际金融市场",question:"【FRA交易案例分析】现在为5月4日，甲企业3个月后需要3个月期的贷款1000万元。为避免利率风险，买入FRA进行利率保值。银行报价3×6：9%~10%，以LIBOR为参照利率。（1）说明“3×6”的含义；（2）若起息日当天LIBOR利率为12%，分析协议利率、参考利率与资金流向。 (p8_33-34)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 3 个步骤/要点：	==3==

  - *（一）（1）“3×6”指从现在起3个月后开始起息*
    - **（1）“3×6”指从现在起3个月后开始起息**，从现在起6个月后到期的远期利率协议，即实际借贷期限 = 6 - 3 = 3个月。
  - *（二）（2）甲企业作为资金借入方（FRA买方）*
    - **（2）甲企业作为资金借入方（FRA买方）**，按银行卖价锁定协议利率为10%。
  - *（三）（3）起息日当天LIBOR为12%*
    - **（3）起息日当天LIBOR为12%**，此时参考利率（12%）> 协议利率（10%），资金流向为卖方（银行）→ 买方（甲企业），由银行向企业支付2%利差对应的贴现结算金，从而对冲市场利率上升风险。`,keywords:["卖价","远期利率协议","FRA","LIBOR","协议利率","参考利率"]},{id:38,chapterId:8,chapterTitle:"第八章 国际金融市场",question:"什么是欧洲货币市场（离岸金融市场）？它具有哪些区别于传统在岸金融市场的显著特征？(p8_14-19)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 4 个步骤/要点：	==4==

  - *（一）概念界定*
    - **概念界定**：欧洲货币市场是指在某种货币发行国国境之外，从事该货币借贷与融资交易的国际金融市场（“欧洲”仅是历史地理称谓，实际涵盖全球离岸中心，如亚洲美元市场）。
  - *（二）核心特征一（市场范围与管制）*
    - **核心特征一（市场范围与管制）**：不受货币发行国及东道国金融法规、法定存款准备金及利率上限的严格管制，交易自由度极高。
  - *（三）核心特征二（利率与存贷利差）*
    - **核心特征二（利率与存贷利差）**：由于免缴准备金与税负较低，存款利率相对较高、贷款利率相对较低，存贷利差极窄，融资成本更具竞争力。
  - *（四）核心特征三（交易对象与货币）*
    - **核心特征三（交易对象与货币）**：交易对象主要是非居民，以可自由兑换货币（美元、欧元、日元等）进行批发性大额交易。`,keywords:["欧洲货币市场","离岸金融市场","非居民","法定存款准备金","存贷利差"]},{id:39,chapterId:8,chapterTitle:"第八章 国际金融市场",question:"说明 ETF（交易所交易基金）的双重交易机制与实物申赎套利原理，并简述次贷危机中金融创新的风险放大机制。(p8_38-62)",points:10,answer:`- 根据课件及课程核心要点，本题解答分为以下 3 个步骤/要点：	==3==

  - *（一）ETF 双重交易机制*
    - **ETF 双重交易机制**：投资者既可以在二级市场像股票一样实时买卖 ETF 份额，机构投资者也可在一级市场用“一篮子股票”按净值进行实物申购与赎回。
  - *（二）套利与定价锚定*
    - **套利与定价锚定**：当二级市场价格高于基金净值（溢价）时，套利者买入一篮子股票申购 ETF 并在二级市场卖出，促使市价与净值迅速收敛。
  - *（三）金融创新风险放大机制*
    - **金融创新风险放大机制**：次贷危机中，贷款证券化（MBS）、担保债务凭证（CDO）及信用违约互换（CDS）层层嵌套，将局部次级房贷违约风险通过高杠杆与信息不对称放大并传导至全球金融体系。`,keywords:["ETF","次贷危机","双重交易机制","金融创新","实物申购与赎回"]}],_e=[{id:1,term:"国际收支（BOP）",definition:"根据国际货币基金组织（IMF）的定义，国际收支是指某个时期内一个经济体的**居民（Resident）与非居民之间经济交易**的统计记录。",nature:"流量概念，反映一定时期（一般是一年）内的经济交易流量，按特定复式记账系统进行统计。",functionOrFeature:"经济交易包括交换、转移、移居及其他交易四类；是一国国内经济状况和发展趋势的指示器，也是制定经济政策尤其是贸易政策的重要依据。",totalPoints:3,chapterId:1,chapterTitle:"第一章 国际收支",source:"课件第1章 p1_2-5"},{id:2,term:"自主性交易",definition:"在国际收支平衡表中，基于**商业（利润）动机**或其他独立经济原因而自主发生的国际经济交易，又称**事前交易**或线上项目。",nature:"理论上判断一国国际收支是否平衡的根本标准，反映一国经济自身的对外收支能力。",functionOrFeature:"主要包括经常账户中的货物与服务贸易、初次与二次收入，以及资本与金融账户中基于盈利或正常投资目的的长期与短期资本流动。",totalPoints:3,chapterId:1,chapterTitle:"第一章 国际收支",source:"课件第1章 p1_14-19"},{id:3,term:"补偿性交易（调节性交易）",definition:"又称**融通性交易**或调节性交易，是指为弥补自主性交易收支不平衡而被动发生的国际经济交易，属于**事后交易**或线下项目。",nature:"被动弥补国际收支差额的平衡性交易，是衡量国际收支失衡压力的重要参照。",functionOrFeature:"典型表现为中央银行动用官方储备资产（外汇、黄金等）进行外汇市场干预，或政府为弥补逆差而进行的官方借款。",totalPoints:3,chapterId:1,chapterTitle:"第一章 国际收支",source:"课件第1章 p1_14-16"},{id:4,term:"马歇尔-勒纳条件",definition:"在弹性分析理论中，假定进出口商品供给弹性无穷大且初始贸易平衡时，本币贬值改善国际收支贸易差额的充要条件是**出口需求价格弹性与进口需求价格弹性绝对值之和大于 1**（即 $|E_x + E_m| > 1$）。",nature:"国际收支弹性分析理论的核心均衡条件，揭示价格弹性与汇率调整效应之间的数量关系。",functionOrFeature:"若 $|E_x + E_m| > 1$，贬值改善贸易收支；若 $|E_x + E_m| < 1$，贬值反而恶化贸易收支；若 $|E_x + E_m| = 1$，贸易收支不变。",totalPoints:3,chapterId:1,chapterTitle:"第一章 国际收支",source:"课件第1章 p1_39-40"},{id:5,term:"J曲线效应",definition:"指由于存在**“时滞”**，本币贬值促进出口、抑制进口的积极效应需要经过一定时期才能显现；在贬值初期，由于原有贸易合同履行及价格调整滞后等原因，一国贸易收支反而先恶化、随后才逐步改善，其变化轨迹呈字母“J”形。",nature:"国际收支弹性分析理论在动态时间维度上的重要补充与现实局限体现。",functionOrFeature:"说明汇率贬值调节国际收支并非立竿见影，政策制定者在评估贬值效果时必须考虑认识、决策与生产消费调整的时滞。",totalPoints:3,chapterId:1,chapterTitle:"第一章 国际收支",source:"课件第1章 p1_41-42"},{id:6,term:"直接标价法",definition:"以一定单位的**外国货币**作为基准货币，折算为若干单位的**本国货币**来表示汇率的方法，适用于本外币之间的兑换。",nature:"世界上绝大多数国家（包括我国）在银行与客户间外汇交易中采用的基本汇率标价方式。",functionOrFeature:"直接标价法下双向报价顺序为“**买价/卖价**”（前小后大）；计算远期汇率时，远期汇率 = 即期汇率 + 升水点数（或 - 贴水点数）。",totalPoints:3,chapterId:2,chapterTitle:"第02章 外汇与汇率",source:"课件第2章 p2_1, p2_6, p2_10"},{id:7,term:"间接标价法",definition:"以一定单位的**本国货币**作为基准货币，折算为若干单位的**外国货币**来表示汇率的方法，主要适用于本外币之间的兑换（如英国、美国等对部分货币的报价）。",nature:"与直接标价法互为倒数关系的外汇标价方法。",functionOrFeature:"间接标价法下银行双向报价顺序为“**卖价/买价**”；计算远期汇率时，远期汇率 = 即期汇率 - 外币升水点数（或 + 外币贴水点数）。",totalPoints:3,chapterId:2,chapterTitle:"第02章 外汇与汇率",source:"课件第2章 p2_1, p2_6, p2_11"},{id:8,term:"美元报价法",definition:"在银行间外汇交易（外币与外币之间兑换）中，以有关国家的货币直接针对**美元**来报送价格的标价方法。",nature:"克服直接标价法与间接标价法仅适用于本外币兑换局限性的银行间国际通行报价方式。",functionOrFeature:"分为两种形式：**单位元法**（以美元为基准货币，1美元折合若干其他货币）和**单位镑法**（以美元为报价货币，基准货币为英镑、欧元、澳元和新西兰元）。",totalPoints:3,chapterId:2,chapterTitle:"第02章 外汇与汇率",source:"课件第2章 p2_1-2"},{id:9,term:"铸币平价",definition:"在金本位制度（1816—1936年）下，各国铸币都有法定的含金量，两国铸币的**含纯金量之比**称为铸币平价（Mint Par）。",nature:"金本位制度下汇率决定的基础。",functionOrFeature:"市场汇率受外汇供求影响围绕铸币平价上下波动，但其波动幅度被黄金输送点（铸币平价加减运费、保险费等）严格限制在狭窄区间内。",totalPoints:3,chapterId:2,chapterTitle:"第02章 外汇与汇率",source:"课件第2章 p2_22-28"},{id:10,term:"购买力平价（PPP）",definition:"由瑞典经济学家卡塞尔（1922年）系统论述，认为人们接受一国货币是因为它对商品和劳务具有购买力，两国货币的汇率取决于两国货币**内在购买力之比**（即两国物价水平之反比）。",nature:"纸币本位制下汇率决定的基础理论，以“一价定律”为前提条件。",functionOrFeature:"分为**绝对购买力平价**（$e = P_d / P_f$）和**相对购买力平价**（汇率变动率等于两国通胀率之差），揭示了汇率变动的长期原因在于通货膨胀。",totalPoints:3,chapterId:2,chapterTitle:"第02章 外汇与汇率",source:"课件第2章 p2_50-58"},{id:11,term:"利率平价（CIP）",definition:"由凯恩斯首先提出，认为汇率的**远期差价**是由两国**利率差异**决定的；在抛补套利均衡条件下，高利率国家货币在期汇市场上必定贴水，低利率国家货币在期汇市场上必定升水。",nature:"从金融市场资本流动与抛补套利均衡角度解释远期汇率决定的经典理论。",functionOrFeature:"近似公式为远期汇率水率 $P \\approx I_a - I_b$（直接标价法下本外币利差），其局限性在于忽视交易成本、外汇管制及套利资金规模有限性。",totalPoints:3,chapterId:2,chapterTitle:"第02章 外汇与汇率",source:"课件第2章 p2_60-67"},{id:12,term:"汇率超调",definition:"当货币当局宣布扩张性货币政策（增加货币供给）时，本币利率立即下降，外汇市场迅速作出反应使本币汇率短期内急剧贬值，其**贬值幅度超过长期均衡水平**，随后随商品价格粘性消除再逐步回调收敛至长期均衡的现象。",nature:"由黏性价格货币分析法揭示的短期金融市场反应速度快于商品市场价格调整的动态特征。",functionOrFeature:"解释了浮动汇率制下短期汇率剧烈波动的原因：短期受资产市场利率冲击驱动，长期仍受购买力平价制约。",totalPoints:3,chapterId:2,chapterTitle:"第02章 外汇与汇率",source:"课件第2章 p2_49"},{id:13,term:"联系汇率制度",definition:"以香港为典型代表的特殊固定汇率制度，将港币与美元固定锚定在 **USD 1 = HK$ 7.8** 的水平，其核心原则是“HK$ = Confidence（信心）”。",nature:"货币局制度在现代金融中心的典型实践，通过发行市场与外汇市场双层机制及自动套利机制维持汇率稳定。",functionOrFeature:"三家发钞银行需按 7.8 向货币当局缴存美元换取负债证明书才能发行港币；有利于稳定贸易投资与巩固金融中心地位，但完全丧失货币政策独立性且易受外部利率冲击与投机攻击。",totalPoints:3,chapterId:3,chapterTitle:"第三章 汇率制度与外汇管制",source:"课件第3章 p3_1-2"},{id:14,term:"货币局制度",definition:"一种具有严格制度约束的固定汇率制度，货币当局承诺按固定汇率将本币与某种锚货币绑定，并实行**100%外汇储备发行准备**和**货币自由兑换**。",nature:"以完全放弃本国货币政策独立性为代价换取高度汇率稳定和货币信誉的制度安排。",functionOrFeature:"核心特征为100%外汇储备发行准备、货币自由兑换和汇率固定；面对投机性冲击时需通过向市场抛售锚货币和提高本币拆借利率来捍卫汇率。",totalPoints:3,chapterId:3,chapterTitle:"第三章 汇率制度与外汇管制",source:"课件第3章 p3_1-2"},{id:15,term:"外汇管制",definition:"广义指一国政府对外汇的收支、存储、买卖、借贷、转移等所采取的法令、法规及制度措施；狭义指一国对**经常项目**和**资本与金融项目**所采取的有限制性意义的管制措施。",nature:"政府直接干预外汇市场和跨境资金流动的行政与制度手段。",functionOrFeature:"分为数量管制（结汇控制、外汇配给）和价格管制（外汇平准基金间接管制、本币定值过高与复汇率直接管制）；能防范资本剧烈冲击，但会增加交易成本、阻碍贸易投资并滋生寻租行为。",totalPoints:3,chapterId:3,chapterTitle:"第三章 汇率制度与外汇管制",source:"课件第3章 p3_5-7"},{id:16,term:"货币自由兑换",definition:"指一国的货币当局对该国及外国的居民与非居民的**货币兑换以及资金流出入不做限制**的制度状态。",nature:"衡量一国金融开放程度与货币国际化基础的重要标志，分为有限自由兑换（经常账户可兑换，即IMF“第八条款国”）和完全自由兑换。",functionOrFeature:"实现货币自由兑换需具备四大条件：健康的宏观经济环境、健全的微观经济主体、良好的国际收支状况以及合适的汇率制度与汇率水平。",totalPoints:3,chapterId:3,chapterTitle:"第三章 汇率制度与外汇管制",source:"课件第3章 p3_8-9"},{id:17,term:"套汇交易",definition:"套汇者利用**两个或两个以上外汇市场**在某些货币汇率上的差异进行外汇买卖，贱买贵卖从中赚取**汇率差额利润**的行为。",nature:"无风险或低风险的跨市场外汇套利活动，客观上促使全球各外汇市场汇率趋于一致。",functionOrFeature:"分为**直接套汇**（两地套汇）和**间接套汇**（三角套汇，统一标价后三地汇率乘积不等于 1 即存在套汇机会）。",totalPoints:3,chapterId:4,chapterTitle:"第04章 外汇交易与外汇风险",source:"课件第4章 p4_18-26"},{id:18,term:"掉期交易",definition:"将**币种相同、交易方向相反、金额相等、交割日不同**的两笔或两笔以上的外汇交易结合起来进行的交易。",nature:"主要功能在于**保值**和轧平外汇头寸，而非投机，适应于有返回性的外汇交易。",functionOrFeature:"典型做法是在即期买入（或卖出）某种货币的同时，在远期卖出（或买入）等额同种货币，从而锁定汇率成本、规避汇率波动风险。",totalPoints:3,chapterId:4,chapterTitle:"第04章 外汇交易与外汇风险",source:"课件第4章 p4_27-29"},{id:19,term:"抛补套利",definition:"交易者利用不同国家金融市场上的**利率差异**将资金从低利率市场转移到高利率市场以赚取利差，同时结合**远期外汇交易**防范套利过程中的汇率风险。",nature:"兼具套利与套期保值功能的外汇市场交易方式，是利率平价理论成立的微观市场机制。",functionOrFeature:"当且仅当两国**利差大于掉期成本（掉期率）**时，抛补套利可行；当利差等于掉期率时，市场达到无套利均衡。",totalPoints:3,chapterId:4,chapterTitle:"第04章 外汇交易与外汇风险",source:"课件第4章 p4_30-33"},{id:20,term:"外汇期货",definition:"金融期货的一种，是指在**有形的交易所**内，通过结算所下属成员公司或经纪人，按照成交单位、交割时间**标准化**的原则，按约定价格买进或卖出远期外汇的业务。",nature:"场内标准化衍生交易工具，由清算所充当所有买方的卖方和所有卖方的买方以消除对手方信用风险。",functionOrFeature:"可用于空头或多头套期保值以及杠杆投机，交易采用公开喊价或电子撮合，并实行每日盯市与保证金制度。",totalPoints:3,chapterId:4,chapterTitle:"第04章 外汇交易与外汇风险",source:"课件第4章 p4_34-37"},{id:21,term:"外汇期权",definition:"赋予期权买方在约定到期日或之前按协议价格**履行或不履行**远期外汇合约**选择权**的一种外汇衍生业务。",nature:"权利与义务不对称的金融衍生工具：买方支付期权费后只享有权利不承担必须履约的义务，卖方收取期权费并承担履约义务。",functionOrFeature:"包括看涨期权（买权）与看跌期权（卖权），既可用于锁定最大汇率损失同时保留有利波动收益（保值），也可用于单向或跨式（Straddle）波动率投机。",totalPoints:3,chapterId:4,chapterTitle:"第04章 外汇交易与外汇风险",source:"课件第4章 p4_38-44"},{id:22,term:"交易风险与经济风险",definition:"**交易风险**指因汇率变动引起应收资产与应付债务价值变化而影响实际结算的风险；**经济风险**指因汇率波动引起跨国企业**未来收益和现金流量**减少的潜在风险。",nature:"企业外汇风险的两种核心现金流维度：交易风险影响已签合约的短期结算，经济风险影响企业长期整体价值。",functionOrFeature:"交易风险可通过本币计价、选币组合、平衡法、BSI法及远期/期权等金融工具对冲；经济风险则需通过跨国生产布局、市场多元化等战略调整应对。",totalPoints:3,chapterId:4,chapterTitle:"第04章 外汇交易与外汇风险",source:"课件第4章 p4_54-58"},{id:23,term:"会计风险（折算风险）",definition:"又称折算风险，是指由于汇率变化而引起资产负债表中以外币计量的资产、负债、收入和费用在**折算成以本国货币表示的财务报表项目**时可能产生的账面损失。",nature:"属于账面核算层面的静态汇率风险，主要影响企业合并财务报表净值而非直接现金流。",functionOrFeature:"常见于跨国公司母公司编制合并财务报表过程中，因不同资产负债项目适用历史汇率或现行汇率而产生折算差额。",totalPoints:3,chapterId:4,chapterTitle:"第04章 外汇交易与外汇风险",source:"课件第4章 p4_54-55"},{id:24,term:"国际储备",definition:"又称“官方储备”，是指一国政府所持有的、备用以弥补国际收支赤字、维持本币汇率等的**国际普遍接受**的一切资产。",nature:"一国无条件国际清偿力的核心组成部分，必须具备**可得性、流动性、普遍接受性**三大基本特征。",functionOrFeature:"由货币性黄金、外汇储备、在IMF的储备头寸和特别提款权（SDRs）四种类型构成，具有弥补逆差、调节汇率、充当信用保证和防范突发事件四大作用。",totalPoints:3,chapterId:5,chapterTitle:"第五章 国际储备",source:"课件第5章 p5_10, p5_16-17"},{id:25,term:"国际清偿力",definition:"指一国在不影响本国经济正常运行的情况下，**结算对外债务的金融能力**，等于**自有储备（无条件国际清偿力）与借入储备（有条件国际清偿力）之和**。",nature:"比国际储备外延更广的综合对外支付能力指标。",functionOrFeature:"除货币当局持有的国际储备外，还包括向国际金融机构和国际资本市场融通资金的能力、本国商业银行持有的外汇以及吸引外部持有本币资产的意愿。",totalPoints:3,chapterId:5,chapterTitle:"第五章 国际储备",source:"课件第5章 p5_11-14"},{id:26,term:"特别提款权（SDR）",definition:"1969年9月由IMF正式创设的、按会员国份额不定期无偿分配的**人为创造的纯粹账面资产**，又称“纸黄金”。",nature:"主权信用之外的超主权国际储备资产补充，目前约占全球国际储备总额的 2% 左右。",functionOrFeature:"只能在各国政府与IMF之间发挥作用，不能直接用于贸易支付或兑换黄金；采用一篮子货币定值（每五年调整一次，目前篮子含美元、欧元、人民币、日元和英镑）。",totalPoints:3,chapterId:5,chapterTitle:"第五章 国际储备",source:"课件第5章 p5_30-31"},{id:27,term:"特里芬难题",definition:"1960年由美国经济学家特里芬在《黄金与美元危机》中指出：布雷顿森林体系下，满足世界经济增长需要各国拥有越来越多的美元，但美元供应过多会导致**美元无法兑换黄金的信心危机**；若控制美元供给，又会导致**国际清偿力不足**的矛盾。",nature:"以单一主权货币充当国际本位货币体系的内在致命缺陷。",functionOrFeature:"揭示了“信心”与“清偿力”无法兼得的两难困境，从根本上预示了布雷顿森林体系必然走向瓦解的历史命运。",totalPoints:3,chapterId:5,chapterTitle:"第五章 国际储备",source:"课件第5章 p5_24"},{id:28,term:"国际资本流动",definition:"指资本从一个国家或地区转移到另一个国家和地区，以**使用权的转让**为特征、以盈利或平衡国际收支为目的，主要反映在一国国际收支平衡表的**金融账户**中。",nature:"区别于以所有权转移为特征的商品交易，分为资本流出与资本流入两个方向，按期限分为长期与短期资本流动。",functionOrFeature:"长期资本流动包括国际直接投资（FDI）、国际证券投资和国际贷款；短期资本流动则包括贸易性、金融性、保值性和投机性资本流动。",totalPoints:3,chapterId:6,chapterTitle:"第六章 国际资本流动与国际金融危机",source:"课件第6章 p6_4-18"},{id:29,term:"资本外逃（保值性资本流动）",definition:"又称保值性资本流动，是指金融资产的持有者为了**资金的安全**或保持其价值不下降而进行的**向境外转移**所形成的短期资本流动。",nature:"当一国出现政治动荡、经济恶化、高通胀或强烈本币贬值预期时极易发生的大规模异常资本流出。",functionOrFeature:"会迅速消耗一国官方外汇储备、加剧国际收支逆差和本币贬值压力，往往是触发货币危机和金融危机的重要导火索。",totalPoints:3,chapterId:6,chapterTitle:"第六章 国际资本流动与国际金融危机",source:"课件第6章 p6_17"},{id:30,term:"外债",definition:"在任何特定的时间，一国**居民对非居民**的已拨付尚未清偿的具有**契约性偿还义务**的全部债务，包括需要偿还的本金及需支付的利息。",nature:"某一时点上的存量概念，可由外币、本币或实物形态构成，必须经正式签订并具有法律约束力。",functionOrFeature:"按贷款条件可分为硬贷款和软贷款；国际上通常通过债务率、负债率、偿债率和短期债务比率四大指标衡量一国外债风险。",totalPoints:3,chapterId:6,chapterTitle:"第六章 国际资本流动与国际金融危机",source:"课件第6章 p6_34-36"},{id:31,term:"布雷顿森林体系",definition:"1944年7月44国代表通过以“怀特计划”为基础的《布雷顿森林协定》而建立的战后国际货币体系（1944—1973年），确立了**以美元为中心**的国际汇率与储备制度。",nature:"通过国际会议协定人为建立的、实行“可调整的钉住汇率制”的黄金-美元本位体系。",functionOrFeature:"核心特征为“**双挂钩、一固定、上下限、政府干预、允许调整**”（美元与黄金挂钩，各国货币与美元挂钩），并创立了国际货币基金组织（IMF）提供短期资金融通与政策协调。",totalPoints:3,chapterId:7,chapterTitle:"第七章 国际货币体系",source:"课件第7章 p7_6-9"},{id:32,term:"欧洲货币单位（ECU）",definition:"欧洲货币体系（EMS）创设的记账和结算单位，按**“一篮子”原则**由欧洲共同市场成员国货币复合构成。",nature:"欧洲货币一体化进程中用于确定成员国中心汇率与官方结算的区域性复合货币单位（欧元的前身）。",functionOrFeature:"作为成员国货币定值的中心基准和欧洲货币合作基金的记账工具，成员国间汇率波动幅度限制在 ±1.125%（对美元整体浮动幅度为 ±2.25%）。",totalPoints:3,chapterId:7,chapterTitle:"第七章 国际货币体系",source:"课件第7章 p7_10"},{id:33,term:"离岸金融市场（欧洲货币市场）",definition:"又称境外市场，是指在**货币发行国境外**进行该货币存储和借贷的场所，也包括在货币发行国境内设立“国际银行业务设施”（IBF）形成的新型国际金融市场。",nature:"高度自由化、批发性的国际金融市场，突破了传统在岸金融市场的国内管制束缚。",functionOrFeature:"具备三大基本特征：**非居民之间的交易**、**境外货币**、**不受市场所在地金融法规的管辖**；按运作模式分为一体型（如伦敦、香港）、分离型（如纽约、新加坡、东京）和簿记型（如加勒比）。",totalPoints:3,chapterId:8,chapterTitle:"第八章 国际金融市场",source:"课件第8章 p8_14-19"},{id:34,term:"欧洲美元",definition:"指在**美国境外**（最初主要在欧洲）的银行体系中被存储和借贷的美元资金，是最早出现且规模最大的境外货币（欧洲货币）。",nature:"脱离美国本土银行存款准备金及利率管制约束的离岸美元信用资产。",functionOrFeature:"推动了欧洲货币市场的诞生与全球化扩张，是欧洲银行短期信贷、中长期银团贷款及欧洲债券计价与融资的核心货币。",totalPoints:3,chapterId:8,chapterTitle:"第八章 国际金融市场",source:"课件第8章 p8_14-15"},{id:35,term:"票据发行便利（NIFs）",definition:"由银行或金融机构为企业提供的融资安排，允许企业在约定期限内（如3—5年）**循环发行短期票据**，并由银行通过备用信用证或**包销承诺**保障融资连续性。",nature:"20世纪80年代以来国际金融市场重要的证券化融资创新工具，兼具商业票据灵活性与银团贷款安全性。",functionOrFeature:"核心特点为**灵活性**（按需随时发行）、**期限错配**（短期票据滚动满足中长期资金需求）与**信用支持**（未售出部分由安排银行包销或提供备用信贷）。",totalPoints:3,chapterId:8,chapterTitle:"第八章 国际金融市场",source:"课件第8章 p8_22-24"},{id:36,term:"远期利率协议（FRA）",definition:"买卖双方在当前签订的远期合约，对**未来某一段时期内的利率水平（协议利率）**予以约定，锁定将来某一时点借贷一定期限名义本金的利率，在交割日仅按参考利率与协议利率的**利差贴现净额**结算。",nature:"由伦敦银行于1984年率先引入的场外交易（OTC）利率衍生工具，名义本金不实际交割。",functionOrFeature:"用于对冲未来利率波动风险（如“3×6”表示3个月后起息、借贷期限3个月）；当起息日参考利率（如LIBOR）高于协议利率时，由卖方向买方支付利差。",totalPoints:3,chapterId:8,chapterTitle:"第八章 国际金融市场",source:"课件第8章 p8_25-34"}],Me=[{id:1,chapterId:1,stem:"根据IMF定义，国际收支是指某个时期内一个经济体的_____与非居民之间经济交易的统计记录。",answers:["居民"],points:1,explanation:"课件第1章(p1_2-3)指出，国际收支记录的是一定时期内居民与非居民之间的经济交易流量。"},{id:2,chapterId:1,stem:"在国际收支平衡表记账法则中，凡引起本国外汇收入的项目记入_____，记为“＋”。",answers:["贷方"],points:1,explanation:"课件第1章(p1_8)指出，凡引起本国外汇收入的项目记入贷方（＋），凡引起本国外汇支出的项目记入借方（－）。"},{id:3,chapterId:1,stem:"我国从2015年开始按照IMF《国际收支和国际投资头寸手册》第_____版（BPM6）标准编制和公布国际收支平衡表。",answers:["6","六"],points:1,explanation:"课件第1章(p1_6)指出，我国从2015年开始按BPM6标准编制和公布国际收支平衡表。"},{id:4,chapterId:1,stem:"在国际收支平衡表中，反映居民与非居民之间经常发生的经济交易且与国民收入账户联系密切的是_____账户。",answers:["经常","经常账户"],points:1,explanation:"课件第1章(p1_9)指出，经常账户反映居民与非居民间经常发生的经济交易内容，反映收入流。"},{id:5,chapterId:1,stem:"在国际收支弹性分析理论中，假定进出口供给弹性无穷大且初始贸易平衡，本币贬值改善国际收支的条件是_____。",answers:["马歇尔-勒纳条件","|Ex+Em|>1"],points:1,explanation:"课件第1章(p1_39-40)指出，马歇尔-勒纳条件要求出口与进口需求价格弹性绝对值之和大于1。"},{id:6,chapterId:1,stem:"国际收支货币分析法的核心观点认为，国际收支本质上是一个_____现象，当国内货币需求大于国内货币供给时，国际收支呈顺差。",answers:["货币"],points:1,explanation:"课件第1章(p1_35)指出，货币分析法认为国际收支本质上是货币现象，R = M^d - D > 0 时出现顺差。"},{id:7,chapterId:2,stem:"银行间外汇交易采用美元报价法时，以美元为报价货币的“单位镑法”中，作为基准货币的四种货币分别是英镑、欧元、澳元和_____。",answers:["新西兰元","NZD"],points:1,explanation:"课件第2章(p2_1)指出，单位镑法中以美元为报价货币，基准货币分别是英镑、欧元、澳元和新西兰元。"},{id:8,chapterId:2,stem:"在直接标价法下，银行双向报价的顺序为“买价/卖价”，而在间接标价法下，报价顺序为“_____”。",answers:["卖价/买价"],points:1,explanation:"课件第2章(p2_6)指出，遵循银行“贱买贵卖”原则，直接标价法为“买价/卖价”，间接标价法为“卖价/买价”。"},{id:9,chapterId:2,stem:"外汇市场上远期差价用点数表示，在直接标价法下，若远期差价点数前大后小，说明该外币远期_____，计算远期汇率时应从即期汇率中减去对应点数。",answers:["贴水"],points:1,explanation:"课件第2章(p2_10)指出，直接标价法下点数前大后小为贴水，远期汇率 = 即期汇率 - 贴水点数。"},{id:10,chapterId:2,stem:"金本位制度下汇率决定的基础是_____，市场汇率围绕其上下波动的界限是黄金输送点。",answers:["铸币平价"],points:1,explanation:"课件第2章(p2_28)指出，金本位制下汇率决定基础是铸币平价，纸币本位制下则是购买力平价。"},{id:11,chapterId:2,stem:"根据利率平价说（CIP），高利率国家货币在远期外汇市场上必定_____，低利率国家货币在远期外汇市场上必定升水。",answers:["贴水"],points:1,explanation:"课件第2章(p2_60)指出，汇率的远期差价由两国利率差异决定，高利率国家货币期汇必定贴水。"},{id:12,chapterId:2,stem:"在蒙代尔-弗莱明模型（资本完全流动）下，固定汇率制下_____政策有效，而浮动汇率制下货币政策有效。",answers:["财政","财政政策"],points:1,explanation:"课件第2章(p2_72-73)指出，固定汇率制下财政政策有效、货币政策无效；浮动汇率制下货币政策有效、财政政策无效。"},{id:13,chapterId:3,stem:"香港联系汇率制度将港币与美元固定锚定在 USD 1 = HK$ _____ 的水平。",answers:["7.8"],points:1,explanation:"课件第3章(p3_1)指出，香港联系汇率制度下固定汇率锚定为 USD 1 = HK$ 7.8。"},{id:14,chapterId:3,stem:"货币局制度的三大核心特征是：_____外汇储备发行准备、货币自由兑换和汇率固定。",answers:["100%","百分之百"],points:1,explanation:"课件第3章(p3_1)指出，货币局制度要求100%外汇储备发行准备、货币自由兑换与汇率固定。"},{id:15,chapterId:3,stem:"经常账户实现货币自由兑换的国家，在国际货币基金组织中通常被称为“_____”国家。",answers:["第八条款国","第八条款"],points:1,explanation:"课件第3章(p3_8)指出，经常账户实现自由兑换对应IMF“第八条款国”。"},{id:16,chapterId:3,stem:"我国自_____年1月1日起实现汇率并轨，开始实行以市场供求为基础的、单一的、有管理的浮动汇率制。",answers:["1994"],points:1,explanation:"课件第3章(p3_17)指出，1994年1月1日起我国取消双重汇率、实现汇率并轨。"},{id:17,chapterId:3,stem:"2016年2月人民银行明确人民币兑美元汇率中间价形成机制为“参考一篮子货币”加“_____”。",answers:["参考收盘价","上日收盘汇率"],points:1,explanation:"课件第3章(p3_21)指出，8.11汇改后于2016年2月明确了“参考一篮子货币”+“参考收盘价”的双锚定价机制。"},{id:18,chapterId:4,stem:"国际主要外汇市场即期外汇交易的标准交割日为成交后的第_____个营业日（T+2）。",answers:["2","二","两"],points:1,explanation:"课件第4章(p4_8)指出，国际主要外汇市场的即期标准交割日为 T+2。"},{id:19,chapterId:4,stem:"在直接标价法下判断间接套汇（三角套汇）机会时，将三地汇率统一标价后相乘，如果乘积不等于_____，则存在套汇机会。",answers:["1"],points:1,explanation:"课件第4章(p4_21)指出，统一标价将基准货币化为1后，三地汇率乘积不等于1即存在三角套汇机会。"},{id:20,chapterId:4,stem:"抛补套利是否可行的判断标准是：两国利率差必须_____掉期成本（掉期率）。",answers:["大于"],points:1,explanation:"课件第4章(p4_31)指出，利差 - 掉期率 > 0（即利差大于掉期成本）时抛补套利可行。"},{id:21,chapterId:4,stem:"在预期市场价格将出现显著波动但方向不明朗时，同时买入相同协议价格的看涨期权和看跌期权的策略称为_____策略。",answers:["多头跨式期权","跨式期权","straddle"],points:1,explanation:"课件第4章(p4_43-44)指出，同时买入相同协议价格的看涨和看跌期权称为多头跨式期权策略。"},{id:22,chapterId:4,stem:"外汇风险由三个基本因素构成，分别是本币、_____和时间。",answers:["外币"],points:1,explanation:"课件第4章(p4_58)指出，外汇风险的三大构成因素是本币、外币和时间。"},{id:23,chapterId:4,stem:"企业在应收外汇账款保值中采用的BSI法，其三个核心操作步骤依次是借入外汇（Borrow）、即期卖出换本币（Spot）和_____。",answers:["本币投资","投资","Invest"],points:1,explanation:"课件第4章(p4_64)指出，BSI法即 Borrow—Spot—Invest，借外汇→即期换本币→将本币投资。"},{id:24,chapterId:5,stem:"国际储备资产必须具备三大基本特征：可得性、_____和普遍接受性。",answers:["流动性"],points:1,explanation:"课件第5章(p5_10)指出，国际储备具备可得性、流动性和普遍接受性三大基本特征。"},{id:25,chapterId:5,stem:"国际清偿力由无条件国际清偿力（自有储备）和有条件国际清偿力（_____）两部分组成。",answers:["借入储备"],points:1,explanation:"课件第5章(p5_11-12)指出，国际清偿力 = 自有储备 + 借入储备。"},{id:26,chapterId:5,stem:"会员国加入IMF缴纳份额时，其中_____为可兑换货币，其余75%为本国货币。",answers:["25%"],points:1,explanation:"课件第5章(p5_27)指出，加入IMF缴纳份额的25%为可兑换货币（储备档），75%为本国货币。"},{id:27,chapterId:5,stem:"根据特里芬提出的“拇指法则”，一国国际储备的适度规模通常应能满足_____个月左右的进口支付需要（即储备与进口比率约为25%—30%）。",answers:["3-4","3～4","3至4"],points:1,explanation:"课件第5章(p5_44)指出，拇指法则通常以能满足3-4个月进口支付（25%-30%比率）作为适度储备标准。"},{id:28,chapterId:5,stem:"国际储备结构管理必须遵循安全性、流动性和盈利性原则，其中货币当局应将_____作为第一原则。",answers:["安全性与流动性","安全性和流动性"],points:1,explanation:"课件第5章(p5_46)指出，货币当局必须以安全性与流动性为第一原则，其次才是争取盈利。"},{id:29,chapterId:5,stem:"2007年9月我国成立_____，注册资本金2000亿美元，旨在实现国家外汇资金的多元化投资。",answers:["中国投资有限责任公司","中投公司","CIC"],points:1,explanation:"课件第5章(p5_58)指出，中国投资有限责任公司（中投公司）于2007年9月29日成立，注册资本2000亿美元。"},{id:30,chapterId:6,stem:"不同于以所有权转移为特征的商品交易，国际资本流动以_____的转让为特征。",answers:["使用权"],points:1,explanation:"课件第6章(p6_4)指出，国际资本流动以使用权的转让为特征，主要反映在金融账户中。"},{id:31,chapterId:6,stem:"在某货币发行国以外，以该国货币为面额发行的国际债券称为_____。",answers:["欧洲债券","Euro Bonds"],points:1,explanation:"课件第6章(p6_9)指出，欧洲债券是在某货币发行国以外以该国货币为面额发行的债券。"},{id:32,chapterId:6,stem:"国际投机资本又称国际游资或_____，是指无固定投资领域、追逐短期高额利润而在各市场间频繁移动的短期资本。",answers:["热钱","Hot Money"],points:1,explanation:"课件第6章(p6_22-23)指出，国际投机资本又称国际游资（热钱 / Hot Money）。"},{id:33,chapterId:6,stem:"美国次贷危机中，贷款机构将次级抵押贷款打包成住房抵押贷款证券（MBS）与_____（CDO）并高评级出售给机构投资者。",answers:["担保债务凭证","抵押债务债券"],points:1,explanation:"课件第6章(p6_29)和第8章(p8_56)指出，次级贷款被打包成MBS和CDO（担保债务凭证/抵押债务债券）。"},{id:34,chapterId:6,stem:"国际上衡量一国外债风险的四个主要指标是债务率、负债率、_____和短期债务比率。",answers:["偿债率"],points:1,explanation:"课件第6章(p6_36)指出，外债衡量的四个主要指标为债务率、负债率、偿债率和短期债务比率。"},{id:35,chapterId:7,stem:"金本位制货币体系具有自由铸造、_____和自由输出三大特点，但存在黄金存量增长跟不上经济扩张等缺陷。",answers:["自由兑换"],points:1,explanation:"课件第7章(p7_4)指出，金本位制具有自由铸造、自由兑换和自由输出三大特点。"},{id:36,chapterId:7,stem:"1944年7月通过的《布雷顿森林协定》是以美国的“_____”为基础制定的。",answers:["怀特计划"],points:1,explanation:"课件第7章(p7_6)指出，《布雷顿森林协定》以“怀特计划”为基础，确立了以美元为中心的世界货币体系。"},{id:37,chapterId:7,stem:"欧洲货币体系建立双重的中心汇率制，成员国货币之间的汇率波动幅度限制在_____。",answers:["±1.125%","1.125%"],points:1,explanation:"课件第7章(p7_10)指出，欧洲货币体系成员国之间波动幅度为±1.125%，整体对美元为±2.25%。"},{id:38,chapterId:7,stem:"参加货币区的一大缺陷是成员国无法通过汇率调整应对_____，只能依赖降低工资、裁员等痛苦且缓慢的内部调整。",answers:["不对称经济冲击","不对称冲击"],points:1,explanation:"课件第7章(p7_12)指出，加入货币区会失去汇率调整工具，难以应对不对称经济冲击。"},{id:39,chapterId:8,stem:"推动国际金融市场形成与发展的根本原因是_____的发展。",answers:["国际贸易"],points:1,explanation:"课件第8章(p8_2)指出，推动国际金融市场发展的根本原因是国际贸易的发展。"},{id:40,chapterId:8,stem:"根据世界证券市场规模，世界上最大的场外交易市场是_____，最大的证券交易所是纽约证券交易所（NYSE）。",answers:["NASDAQ","纳斯达克"],points:1,explanation:"课件第8章(p8_13)指出，世界上最大的场外交易市场是NASDAQ，最大的证券交易所是NYSE。"},{id:41,chapterId:8,stem:"欧洲货币市场（离岸金融市场）按运作模式可分为一体型、_____和簿记型（名义中心）三类。",answers:["分离型"],points:1,explanation:"课件第8章(p8_18)指出，离岸金融市场分为一体型（伦敦、香港）、分离型（纽约、新加坡、东京、巴林）和簿记型（加勒比）。"},{id:42,chapterId:8,stem:"在远期利率协议“3×6”中，协议约定从现在起3个月后开始起息，6个月后到期，实际名义借贷期限为_____个月。",answers:["3","三"],points:1,explanation:"课件第8章(p8_33)指出，“3×6”的实际贷款期限 = 6 - 3 = 3个月。"},{id:43,chapterId:8,stem:"2005年在上海证券交易所上市交易的_____，标志着中国境内ETF市场的诞生。",answers:["上证50ETF","50ETF"],points:1,explanation:"课件第8章(p8_40)指出，2005年上证50ETF（510050）在上交所上市标志着国内ETF市场诞生。"},{id:44,chapterId:8,stem:"由摩根大通于1995年首创、相当于对金融资产违约风险购买保险的场外信用衍生工具称为_____（CDS）。",answers:["信用违约掉期"],points:1,explanation:"课件第8章(p8_59)指出，CDS（信用违约掉期）由摩根大通于1995年首创，用于对冲或交易违约风险。"}],Pe=[{id:1,chapterId:1,stem:"在国际收支的居民界定中，下列属于本国“非居民”的是（ ）。",options:{A:"本国派驻国外的外交使节",B:"本国驻外军事人员",C:"在本国境内设立办事处的国际货币基金组织（IMF）",D:"在本国长期居住并营业的民营企业"},correctKey:"C",rationale:"课件第1章(p1_3)明确指出：一国外交使节、驻外军事人员不论在国外时间长短都属派出国的居民；而国际机构（如IMF）是所有国家的非居民。",points:1},{id:2,chapterId:1,stem:"A国某公司从国外进口价值50万美元的机器设备，并向本国央行购买外汇支付货款，该笔交易在A国国际收支平衡表中的记账方式为（ ）。",options:{A:"借（－）：商品进口50万美元；贷（＋）：官方储备50万美元",B:"贷（＋）：商品进口50万美元；借（－）：官方储备50万美元",C:"借（－）：商品进口50万美元；贷（＋）：直接投资50万美元",D:"借（－）：服务贸易50万美元；贷（＋）：证券投资50万美元"},correctKey:"A",rationale:"课件第1章(p1_17例2)指出，商品进口属于实际资源流入/外汇支出，记入借方（－）；央行官方储备资产减少相当于外汇来源，记入贷方（＋）。",points:1},{id:3,chapterId:1,stem:"在国际收支平衡表的差额分析中，反映一国通过动用或增加官方储备来弥补收支不平衡压力的差额是（ ）。",options:{A:"贸易差额",B:"经常账户差额",C:"基本差额",D:"综合差额（Overall Balance）"},correctKey:"D",rationale:"课件第1章(p1_15)指出，综合差额 = 经常账户差额 + 资本账户差额 + 剔除储备资产的金融账户差额 + 误差与遗漏净额 = －储备资产账户差额，直接反映储备弥补压力。",points:1},{id:4,chapterId:1,stem:"一国出现持续大量国际收支逆差时，若央行持续动用外汇储备进行干预，直接导致的国内宏观经济后果是（ ）。",options:{A:"本国货币供给扩张，引发严重通货膨胀",B:"本币承受强烈的长期升值压力",C:"国内货币紧缩、产出下降和失业率上升",D:"外向型部门过度扩张，引发国际贸易摩擦"},correctKey:"C",rationale:"课件第1章(p1_21)指出，持续逆差下动用储备干预会收回本币，导致国内货币紧缩、产出下降和失业提高。A、B、D均为持续大量顺差的影响。",points:1},{id:5,chapterId:1,stem:"关于国际收支失衡的政策调节工具，在实践中各国货币当局较少使用“调整法定存款准备金率”来调节国际收支的主要原因是（ ）。",options:{A:"准备金率调整完全无法影响商业银行信贷规模",B:"作用力度极强、影响面广，微调即可能引起宏观经济与流动性剧烈波动",C:"世界贸易组织（WTO）明令禁止调整存款准备金率",D:"调整准备金率仅影响财政预算，不影响利率水平"},correctKey:"B",rationale:"课件第1章(p1_26)讨论指出，法定存款准备金率威力巨大且存在传导刚性，微调即剧烈冲击国内商业银行流动性与宏观经济，实践中通常优先采用公开市场业务或利率工具。",points:1},{id:6,chapterId:1,stem:"下列关于国际收支弹性分析理论局限性的表述，错误的是（ ）。",options:{A:"局限于贸易收支分析，未充分考虑资本流动",B:"以“小于充分就业”为假设前提",C:"采用“一般均衡”分析方法，已充分考虑继发的通货膨胀效应",D:"现实中因存在“J曲线效应”，贬值初期贸易收支可能反而恶化"},correctKey:"C",rationale:"课件第1章(p1_41)指出，弹性分析理论采用的是“局部均衡”分析方法，未考虑贬值引发的继发通货膨胀。",points:1},{id:7,chapterId:2,stem:"某日巴黎外汇市场 USD/FRF 即期汇率为 6.3240/6.3270，1个月远期差价为 60—20，则1个月远期汇率为（ ）。",options:{A:"6.3180 / 6.3250",B:"6.3300 / 6.3290",C:"6.3220 / 6.3210",D:"6.3840 / 6.3470"},correctKey:"A",rationale:"课件第2章(p2_10-11)例题：直接标价法下1个月远期差价 60—20 前大后小为美元贴水，用即期汇率减去贴水点数：(6.3240 - 0.0060)/(6.3270 - 0.0020) = 6.3180 / 6.3250。",points:1},{id:8,chapterId:2,stem:"伦敦外汇市场 GBP/USD 即期汇率为 1.5864/1.5874（间接标价法），6个月远期差价为 30—20，则6个月远期汇率为（ ）。",options:{A:"1.5894 / 1.5894",B:"1.5834 / 1.5854",C:"1.5884 / 1.5904",D:"1.5564 / 1.5674"},correctKey:"B",rationale:"课件第2章(p2_11)例题：间接标价法下点数 30—20 前大后小，说明外币（美元）升水，远期汇率 = 即期汇率 - 升水点数 = (1.5864 - 0.0030)/(1.5874 - 0.0020) = 1.5834 / 1.5854。",points:1},{id:9,chapterId:2,stem:"十九世纪末，1英镑金币含纯金量为 113 格令（总重123.27格令），1美元金币含纯金量为 23.22 格令（总重25.8格令），则英镑与美元之间的铸币平价为（ ）。",options:{A:"1£ = 4.7779$",B:"1£ = 4.8665$",C:"1$ = 4.8665£",D:"1£ = 5.3088$"},correctKey:"B",rationale:"课件第2章(p2_24)例题：铸币平价等于两国铸币含纯金量之比（而非总重量之比），113 ÷ 23.22 ≈ 4.8665，即 1£ = 4.8665$。",points:1},{id:10,chapterId:2,stem:"德国宝马汽车在德国售价 €35,000，初始即期汇率 $1.0000/€（在美售价 $35,000）。若欧元对美元升值20%至 $1.2000/€，而宝马在美实际售价仅涨至 $40,000，则其汇率传递度约为（ ）。",options:{A:"100%",B:"85%",C:"71%",D:"29%"},correctKey:"C",rationale:"课件第2章(p2_55)例题：美国实际美元价格涨幅 = 40,000/35,000 - 1 ≈ 14.29%，汇率变动幅度 = 20%，汇率传递度 = 14.29% ÷ 20% ≈ 0.71（即71%，其余29%由厂商吸收）。",points:1},{id:11,chapterId:2,stem:"已知伦敦市场 GBP1 = USD1.5750/60，瑞士市场 USD1 = CHF0.9320/30。若客户到A银行用GBP买CHF，A银行报出的 GBP/CHF 双向汇率为（ ）。",options:{A:"1.4679 / 1.4704",B:"1.6881 / 1.6910",C:"1.4695 / 1.4688",D:"1.5750 / 0.9330"},correctKey:"A",rationale:"课件第2章(p2_62-63)例题：两汇率标价的被报价货币不同（分别为GBP和USD），交叉汇率应同边相乘：买入价 1.5750×0.9320 = 1.4679，卖出价 1.5760×0.9330 = 1.4704。",points:1},{id:12,chapterId:2,stem:"在资本完全流动的蒙代尔-弗莱明模型（IS-LM-BP）中，实行浮动汇率制度的国家采取扩张性财政政策时，最终结果是（ ）。",options:{A:"本币升值，净出口减少，国民收入 Y 回到原均衡水平（政策无效）",B:"本币贬值，净出口增加，国民收入 Y 显著提高（政策有效）",C:"央行被迫抛本币买外汇，货币供给增加使 Y 提高",D:"利率大幅下降，引发资本外流和BP逆差"},correctKey:"A",rationale:"课件第2章(p2_73)指出，浮动汇率下扩张财政使IS右移、利率上升、资本流入和BP顺差，导致本币升值、出口减少进口增加，IS左移回原点，国民收入未增。",points:1},{id:13,chapterId:3,stem:"在香港联系汇率制度下，当香港出现国际收支逆差、外汇市场美元汇率升至 HK$ 8.0 时，发钞或持牌银行的自动套利稳定机制表现为（ ）。",options:{A:"向货币当局以 8.0 买入美元并在市场以 7.8 卖出",B:"向货币当局以 7.8 兑换美元后在市场以 8.0 卖出，促使美元汇率回落",C:"向货币当局以 7.8 卖出美元并增发港币，扩大港币供给",D:"要求货币当局直接取消 7.8 的固定汇率锚定"},correctKey:"B",rationale:"课件第3章(p3_1)指出，当市场美元升至8.0时，银行向货币当局以7.8兑美元后在市场高价卖出，回笼港币并增加市场美元供给，促使汇率回落至7.8。",points:1},{id:14,chapterId:3,stem:"面对投机者大量借入港币并在外汇市场抛售港币买入美元的投机性冲击，香港货币当局捍卫联系汇率制度的两项核心措施是（ ）。",options:{A:"买入美元并大幅降低港币拆借利率",B:"向市场抛售美元，同时提高港币拆借（借入）利率",C:"宣布港币自由浮动并实施资本管制",D:"增发港币购买股票以稳定资产价格"},correctKey:"B",rationale:"课件第3章(p3_2)明确指出，货币当局维持港币汇率稳定的两项措施是：①向市场抛售美元；②提高港币拆借利率（增加空头借入港币成本）。",points:1},{id:15,chapterId:3,stem:"下列外汇管制方式中，属于“直接价格管制”的是（ ）。",options:{A:"外汇结汇控制",B:"外汇配给控制",C:"动用外汇平准基金干预外汇市场",D:"实行本币定值过高或复汇率制（Multiple Exchange Rate System）"},correctKey:"D",rationale:"课件第3章(p3_6)指出，结汇与配给属于数量管制；外汇平准基金干预属于间接价格管制；本币定值过高和复汇率制属于直接价格管制。",points:1},{id:16,chapterId:3,stem:"人民币汇率发展历程中，1981—1984年实行的是下列哪种汇率安排？（ ）",options:{A:"钉住一篮子货币且权重七次调整",B:"贸易内部结算价（2.80）与官方非贸易牌价（2.50）并存的双重官方汇率",C:"官方汇率与外汇调剂市场汇率并存",D:"以市场供求为基础的单一有管理浮动汇率制"},correctKey:"B",rationale:"课件第3章(p3_15)指出，第四阶段（1981—1984）实行双重官方汇率：贸易内部结算价 USD1 = RMB 2.8 与官方牌价 2.50 并存。",points:1},{id:17,chapterId:3,stem:"关于人民币国际化对国内宏观经济的潜在弊端，下列说法不正确的是（ ）。",options:{A:"国内外利率或汇率偏离时可能引发套利与短期投机性资本流动",B:"境内紧缩加息时，境外人民币回流会削弱国内货币政策调控效应",C:"跨境现金异常流动会增加反假币、反洗钱及现金监测难度",D:"会导致我国企业完全丧失使用人民币进行贸易结算的权利"},correctKey:"D",rationale:"课件第3章(p3_24-26)指出，人民币国际化有利于企业使用人民币结算、降低汇率风险；其弊端在于冲击金融稳定、增加宏观调控难度及加大跨境现金管理难度。",points:1},{id:18,chapterId:4,stem:"香港外汇市场上美元对港元即期交易的交割日通常是（ ）。",options:{A:"T+0（当日交割）",B:"T+1（隔日交割）",C:"T+2（标准交割）",D:"T+3"},correctKey:"A",rationale:"课件第4章(p4_8)指出，标准交割日为 T+2（国际主要市场），隔日交割 T+1（亚洲、加拿大），当日交割 T+0 为香港外汇市场美元对港元交易。",points:1},{id:19,chapterId:4,stem:"纽约市场 USD1 = €1.1510-1.1540，巴黎市场 USD1 = €1.1550-1.1580。若套汇者进行两地直接套汇，正确的操作及每1美元套汇利润为（ ）。",options:{A:"在巴黎卖1美元得1.1550欧元，在纽约卖1.1540欧元购回1美元，获利0.001欧元",B:"在纽约卖1美元得1.1510欧元，在巴黎购回1美元，获利0.007欧元",C:"在巴黎卖1美元得1.1580欧元，在纽约卖1.1510欧元购回1美元，获利0.007欧元",D:"两地报价区间重叠，不存在任何套汇利润"},correctKey:"A",rationale:"课件第4章(p4_20)例题：在巴黎卖1美元按银行买入价得1.1550欧元，再在纽约按银行卖出价1.1540欧元购回1美元，净赚0.001欧元。",points:1},{id:20,chapterId:4,stem:"美国跨国公司预期未来3个月后收回一笔英镑贷款，为防止英镑贬值带来的损失，在外汇期货市场上应采取的操作是（ ）。",options:{A:"先买进英镑期货合约，到期后卖出平仓（多头套期保值）",B:"先卖出英镑期货合约，到期后买进平仓（空头套期保值）",C:"买入英镑看涨期权并卖出英镑期货",D:"借入美元并即期买入英镑存款"},correctKey:"B",rationale:"课件第4章(p4_36-37)案例指出，持有未来英镑应收款应做卖出套期保值（空头套期保值），即先卖出英镑期货、到期时买进平仓以对冲现汇贬值风险。",points:1},{id:21,chapterId:4,stem:"与货币互换相比，利率互换交易的显著特点是（ ）。",options:{A:"期初与期末均按固定汇率交换两种货币的本金",B:"双方仅约定互为对方支付利息，不实际交换本金，本金仅作为计息基数",C:"必须在有形期货交易所内通过清算所标准化撮合",D:"只允许双方交换相同方向的固定利率现金流"},correctKey:"B",rationale:"课件第4章(p4_50)指出，利率互换双方约定互为对方支付利息，不交换本金，本金只是计算利息的基数。",points:1},{id:22,chapterId:4,stem:"下列关于企业外汇风险类型的描述中，主要影响企业“合并财务报表账面净值”而非直接影响短期现金流的是（ ）。",options:{A:"交易风险",B:"经济风险",C:"会计风险（折算风险）",D:"操作风险"},correctKey:"C",rationale:"课件第4章(p4_54-55)指出，会计风险影响财务报表账面折算，交易风险影响实际结算，经济风险影响企业未来现金流量与整体价值。",points:1},{id:23,chapterId:4,stem:"德国出口商签订100万美元出口合同，采用一篮子货币保值（USD 40%、DM 30%、£ 30%），签约时汇率 1:1、1:2、1:0.5。若付款时汇率变为 1:1、1:1.5、1:0.4，则出口商按保值条款实收（ ）。",options:{A:"100万美元",B:"117.5万美元",C:"82.5万美元",D:"125万美元"},correctKey:"B",rationale:"课件第4章(p4_63)例题：签约折算为40万USD+60万DM+15万£；付款时折回美元 = 40 + 60/1.5 + 15/0.4 = 40 + 40 + 37.5 = 117.5万美元。",points:1},{id:24,chapterId:5,stem:"下列各项资产中，不属于一国货币当局持有的“国际储备”（自有储备）组成部分的是（ ）。",options:{A:"货币性黄金",B:"官方外汇储备",C:"在IMF的储备头寸与特别提款权（SDR）",D:"本国商业银行持有的外汇资产及向国外银行的借款额度"},correctKey:"D",rationale:"课件第5章(p5_12, p5_17)指出，国际储备包括黄金、外汇储备、IMF储备头寸和SDRs；商业银行外汇及国外借款能力属于“借入储备”（有条件国际清偿力）。",points:1},{id:25,chapterId:5,stem:"关于特别提款权（SDR）的性质与使用限制，下列说法正确的是（ ）。",options:{A:"可直接用于跨国企业的国际贸易货款支付",B:"可随时向IMF要求兑换等值黄金",C:"只能在各国政府与IMF之间使用，不能直接用于贸易支付或兑换黄金",D:"目前其定值货币篮子仅包含美元、欧元、日元和英镑4种货币"},correctKey:"C",rationale:"课件第5章(p5_30-31)指出，SDRs是账面资产，只能在政府间发挥作用，不能直接用于贸易支付或兑换黄金；2016年10月起人民币已纳入SDR篮子（现为5种货币）。",points:1},{id:26,chapterId:5,stem:"在IMF现行份额公式中，权重占比最高（50%）的变量是（ ）。",options:{A:"GDP（市场汇率与PPP混合GDP）",B:"经济开放度",C:"经济波动性",D:"国际储备规模"},correctKey:"A",rationale:"课件第5章(p5_29)指出，IMF份额公式包含GDP（50%）、开放度（30%）、经济波动性（15%）和国际储备（5%）。",points:1},{id:27,chapterId:5,stem:"按照变现能力划分，外汇储备资产投资组合中的“一级储备”通常由下列哪类资产构成？（ ）",options:{A:"长期政府债券与公司债券",B:"1—5年期中期债券与长期定期存款",C:"活期存款、短期国库券及商业票据等现金和准现金资产",D:"主权财富基金持有的海外股权资产"},correctKey:"C",rationale:"课件第5章(p5_49)指出，一级储备由流动性高、收益低的现金和准现金构成（如活期存款、短期国库券、商业票据）；二级为定期存款和1-5年中期债券；三级为长期投资工具。",points:1},{id:28,chapterId:5,stem:"IMF评估成员国国际储备不足的客观指标不包括（ ）。",options:{A:"国内利率水平太高",B:"强化对国际交易的外汇或贸易限制",C:"持续的汇率不稳定且新增储备主要源自信用安排",D:"经常账户长期保持巨额顺差且国内通胀极低"},correctKey:"D",rationale:"课件第5章(p5_45)列举的IMF储备不足五项客观指标为：国内利率太高、强化国际交易限制、以累积储备为首要目标、持续汇率不稳定、新增储备主要源自信用安排。",points:1},{id:29,chapterId:5,stem:"2003年12月由国家外汇储备出资450亿美元成立、代表国家行使国有大型商业银行等金融资产股东权利的机构是（ ）。",options:{A:"丝路基金",B:"中央汇金投资有限责任公司",C:"亚洲基础设施投资银行",D:"国家开发银行"},correctKey:"B",rationale:"课件第5章(p5_58)指出，中央汇金公司于2003年12月16日成立，注册资本450亿美元（来自国家外汇储备），集中管理国有金融资产。",points:1},{id:30,chapterId:6,stem:"在国际收支和长期资本流动统计中，国际直接投资（FDI）通常以投资者拥有境外企业（ ）或以上的普通股或投票权并获得经营管理权为重要标志。",options:{A:"5%",B:"10%",C:"25%",D:"51%"},correctKey:"B",rationale:"课件第1章(p1_11)和第6章(p6_7)指出，直接投资通常指拥有10%或以上普通股或投票权并获得经营管理权的跨国投资活动。",points:1},{id:31,chapterId:6,stem:"一国为支持本国大型成套设备出口，鼓励本国银行对本国出口商或外国进口商提供的专款专用、利率低于市场利率（利差由国家补贴）的长期优惠贷款称为（ ）。",options:{A:"欧洲银行贷款",B:"国际金融机构贷款",C:"出口信贷",D:"热钱融资"},correctKey:"C",rationale:"课件第6章(p6_15)指出，出口信贷具有专款专用、利率低于市场利率（国家贴息）、期限5-8年且与信贷保险结合的特点。",points:1},{id:32,chapterId:6,stem:"在投机性冲击的“立体投机策略”中，对冲基金若预判央行将通过提高利率来捍卫本币汇率，最可能采取的联动获利操作是（ ）。",options:{A:"在互换市场购买利率互换合约并提前借入股票抛售及买入空头股指期货",B:"大量买入本国长期固定利率国债并做多股指期货",C:"向当地银行存入长期定期存款",D:"在现货市场大量买入本币以协助央行稳定汇率"},correctKey:"A",rationale:"课件第6章(p6_26-27)指出，当央行加息护盘时，市场利率上升使对冲基金在利率互换市场获利，同时高利率压低股市，使提前借股抛售与空头股指期货获利。",points:1},{id:33,chapterId:6,stem:"下列关于1997年亚洲金融危机、2007年美国次贷危机与2009年欧洲债务危机的比较，说法错误的是（ ）。",options:{A:"亚洲金融危机爆发于高利率吸引外资涌入后，因经济放缓与国际游资做空泰铢引爆",B:"美国次贷危机源于利率上升、房价泡沫破裂导致次级按揭违约，并通过MBS/CDO放大",C:"欧洲债务危机中，德国最先因主权评级下调爆发债务危机并引发欧元区倒闭潮",D:"三次危机均启示我国金融发展应服务实体经济、监管与创新须协调发展"},correctKey:"C",rationale:"课件第6章(p6_32)指出，欧洲债务危机中是希腊最先爆发债务危机，并引发信任危机殃及欧洲诸国。",points:1},{id:34,chapterId:6,stem:"下列关于外债定义要点的表述，不正确的是（ ）。",options:{A:"必须是本国居民对非居民承担的债务",B:"既可以是外币表示，也可以是本币或实物形态构成",C:"必须具有经正式签订的契约性偿还义务",D:"是反映一定时期内新借入债务发生额的流量概念"},correctKey:"D",rationale:"课件第6章(p6_34)明确指出，外债是某一特定时点上已拨付尚未清偿的“存量”概念，而非流量概念。",points:1},{id:35,chapterId:7,stem:"关于金本位制货币体系的内在缺陷，下列表述不正确的是（ ）。",options:{A:"黄金存量的增长跟不上商品生产和流通的不断扩大",B:"国际收支调节负担主要落在逆差国身上，带有明显的通货紧缩倾向",C:"开采黄金的耗费巨大",D:"各国货币汇率完全自由浮动，缺乏任何稳定基准"},correctKey:"D",rationale:"课件第7章(p7_4-5)指出，金本位制汇率围绕铸币平价在黄金输送点内波动，比较稳定；其三大缺陷是黄金存量不足、调节负担落于逆差国（紧缩倾向）、开采成本高。",points:1},{id:36,chapterId:7,stem:"下列哪一项准确概括了布雷顿森林体系的核心制度特点？（ ）",options:{A:"无固定汇率、自由浮动、多边结算、无政府干预",B:"一固定、双挂钩、上下限、政府干预、允许调整",C:"100%黄金准备、单一欧洲货币、区域联合浮动",D:"资本项目完全自由化、取消经常项目兑换"},correctKey:"B",rationale:"课件第7章(p7_9)明确概括布雷顿森林体系的特点为：一固定、双挂钩、上下限、政府干预、允许调整。",points:1},{id:37,chapterId:7,stem:"在欧洲货币体系（EMS）的双重中心汇率制下，参与成员国（不含英镑）的货币对非成员国货币（如美元）整体实行的是（ ）。",options:{A:"绝对固定汇率制",B:"联合浮动汇率制（整体对美元浮动幅度为±2.25%）",C:"货币局制度",D:"双重官方牌价制"},correctKey:"B",rationale:"课件第7章(p7_10)指出，欧洲货币体系在成员国之间实行固定汇率（±1.125%），对非成员国货币实行联合浮动（对美元±2.25%）。",points:1},{id:38,chapterId:7,stem:"一国加入最优货币区后，虽然降低了交易成本并消除了区内汇率不确定性，但也面临诸多代价。下列不属于货币区缺陷的是（ ）。",options:{A:"丧失独立制定货币政策和利率的能力",B:"无法通过汇率贬值应对不对称经济冲击",C:"财政政策不协调易诱发部分成员国的“搭便车”过度举债问题",D:"导致区域内贸易交易成本和汇兑费用大幅上升"},correctKey:"D",rationale:"课件第7章(p7_11-12)指出，降低交易成本、刺激区内贸易投资是货币区的好处，而非缺陷。",points:1},{id:39,chapterId:8,stem:"关于国际投资组合分散化，根据课件实证研究结论，下列描述正确的是（ ）。",options:{A:"国际投资组合既能分散系统性风险，又不会增加任何外汇风险",B:"美国国内股票组合最低系统性风险约27%，而国际股票组合可进一步降至约12%",C:"在相同风险水平下，国内投资组合的期望收益高于最优国际投资组合",D:"全球各国股票、债券和国库券的真实收益率与标准差完全相同"},correctKey:"B",rationale:"课件第8章(p8_5-7)指出，国际投资组合能将系统性风险从纯美国股票组合的约27%降至约12%，但会增加外汇风险。",points:1},{id:40,chapterId:8,stem:"下列全球离岸金融中心中，属于交易高度融合、境内与境外业务无严格隔离的“一体型”离岸市场代表是（ ）。",options:{A:"纽约、东京",B:"新加坡、巴林",C:"伦敦、中国香港",D:"开曼群岛、巴哈马"},correctKey:"C",rationale:"课件第8章(p8_18)指出，一体型离岸市场代表为伦敦和香港；分离型为纽约、新加坡、东京、巴林；簿记型为加勒比地区。",points:1},{id:41,chapterId:8,stem:"关于票据发行便利（NIFs）运作机制的说法，错误的是（ ）。",options:{A:"允许企业在3—5年约定期限内循环发行短期商业票据",B:"若短期票据未能全额售出，由安排银行按协议提供备用信贷或包销剩余部分",C:"本质上是通过短期票据滚动发行满足企业中长期资金需求（期限错配）",D:"企业每次发行短期票据均必须重新向银行提交全套长期贷款审批"},correctKey:"D",rationale:"课件第8章(p8_22-23)指出，NIFs的核心优势之一就是灵活性，企业在约定额度内按需随时循环发行，无需每次重新审批。",points:1},{id:42,chapterId:8,stem:"甲企业3个月后需借入3个月期贷款1000万元，买入银行报价为 9%~10% 的“3×6”FRA。若起息日当天LIBOR为12%，则结算结果是（ ）。",options:{A:"协议利率锁定为9%，企业向银行支付3%利差",B:"协议利率锁定为10%，银行（卖方）向企业（买方）支付2%利差对应的贴现净额",C:"协议利率锁定为10%，企业（买方）向银行（卖方）支付2%利差",D:"双方按起息日LIBOR实际交割1000万元名义本金"},correctKey:"B",rationale:"课件第8章(p8_33-34)案例：借款方为FRA买方，按银行卖价10%锁定利率；起息日参考利率12%>协议利率10%，由卖方（银行）向买方（企业）支付2%利差折现净额，名义本金不交割。",points:1},{id:43,chapterId:8,stem:"关于交易所交易基金（ETF）的套利与交易机制，下列说法正确的是（ ）。",options:{A:"当ETF二级市场价格高于实时净值（溢价）时，套利者买入ETF并赎回一篮子股票卖出获利",B:"当ETF二级市场价格高于实时净值（溢价）时，套利者买入一篮子股票申购ETF并在二级市场卖出获利",C:"ETF采用现金申购赎回，因此存在较高的现金拖累成本",D:"普通个人投资者每日只能以收盘后的当日净值申购或赎回ETF"},correctKey:"B",rationale:"课件第8章(p8_44-46)指出，ETF采用实物申赎（股票换份额）避免了现金拖累；溢价时应买低卖高，即买入一篮子股票→申购ETF→二级市场高价卖出ETF。",points:1},{id:44,chapterId:8,stem:"下列关于美国次贷危机中金融创新风险放大链条的表述，正确的是（ ）。",options:{A:"MBS与CDO的多层证券化（甚至CDO²）使风险高度透明、易于精准定价",B:"银行将次级房贷打包出售后，风险已彻底消灭在金融体系之外",C:"商业银行、投行、保险机构（如AIG）与对冲基金通过MBS、CDO与CDS形成风险传染链条",D:"2008年9月雷曼兄弟破产使美元LIBOR大幅下降至接近于零"},correctKey:"C",rationale:"课件第8章(p8_55-61)指出，多层证券化导致风险极度隐蔽、难以定价，并经由CDS等工具将放贷机构、投行、保险机构与对冲基金连成一体；雷曼破产后美元LIBOR一度飙升至6.4375%以上。",points:1},{id:45,chapterId:1,stem:"一国货币升值对其进出口收支产生何种影响（ ）。",options:{A:"出口增加，进口减少",B:"出口减少，进口增加",C:"出口增加，进口增加",D:"出口减少，进口减少"},correctKey:"B",rationale:"【考前样板单选 #1】本币升值使本国出口商品外币价格上升、进口商品本币价格下降，从而导致出口减少、进口增加（课件第1章 p1_37）。",points:1},{id:46,chapterId:5,stem:"SDR 是（ ）。",options:{A:"欧洲经济货币联盟创设的货币",B:"欧洲货币体系的中心货币",C:"IMF创设的储备资产和记帐单位",D:"世界银行创设的一种特别使用资金的权利"},correctKey:"C",rationale:"【考前样板单选 #2】特别提款权（SDR）是IMF于1969年创设的国际储备资产与记账单位，又称“纸黄金”（课件第5章 p5_30-31）。",points:1},{id:47,chapterId:4,stem:"一般情况下，即期交易的起息日定为（ ）。",options:{A:"成交当天",B:"成交后第一个营业日",C:"成交后第二个营业日",D:"成交后一星期内"},correctKey:"C",rationale:"【考前样板单选 #3】即期外汇交易（Spot）的标准交割日/起息日通常为成交后的第二个营业日（T+2）（课件第4章 p4_7）。",points:1},{id:48,chapterId:1,stem:"收购国外企业的股权达到10%以上，一般认为属于（ ）。",options:{A:"股票投资",B:"证券投资",C:"直接投资",D:"间接投资"},correctKey:"C",rationale:"【考前样板单选 #4】IMF国际收支平衡表准则规定，拥有境外企业10%或以上普通股或投票权属于直接投资（FDI）（课件第1章 p1_11）。",points:1},{id:49,chapterId:1,stem:"国际收支平衡表中的基本差额计算是根据（ ）。",options:{A:"商品的进口和出口",B:"经常项目",C:"经常项目和资本项目",D:"经常项目和资本项目中的长期资本收支"},correctKey:"D",rationale:"【考前样板单选 #5】基本差额（Basic Balance）等于经常账户差额加上长期资本收支差额，用于衡量一国国际收支的长期趋势（课件第1章 p1_14-15）。",points:1},{id:50,chapterId:2,stem:"在采用直接标价的前提下，如果需要比原来更少的本币就能兑换一定数量的外国货币，这表明（ ）。",options:{A:"本币币值上升，外币币值下降，通常称为外汇汇率上升",B:"本币币值下降，外币币值上升，通常称为外汇汇率上升",C:"本币币值上升，外币币值下降，通常称为外汇汇率下降",D:"本币币值下降，外币币值上升，通常称为外汇汇率下降"},correctKey:"C",rationale:"【考前样板单选 #6】直接标价法下外币数额固定，所需本币减少意味着本币升值、外币贬值，即外汇汇率下降（课件第2章 p2_1-2）。",points:1},{id:51,chapterId:1,stem:"当一国经济出现膨胀和顺差时，为了内外经济的平衡，根据财政货币政策配合理论，应采取的措施是（ ）。",options:{A:"膨胀性的财政政策和膨胀性的货币政策",B:"紧缩性的财政政策和紧缩性的货币政策",C:"膨胀性的财政政策和紧缩性的货币政策",D:"紧缩性的财政政策和膨胀性的货币政策"},correctKey:"D",rationale:"【考前样板单选 #7】内部通胀需紧缩财政抑制总需求，外部顺差需扩张货币压低利率促进资本流出/抑制顺差，即“紧财政+松货币”（课件第1章/第2章政策配合）。",points:1},{id:52,chapterId:8,stem:"欧洲货币市场是（ ）。",options:{A:"经营欧洲货币单位的国家金融市场",B:"经营欧洲国家货币的国际金融市场",C:"欧洲国家国际金融市场的总称",D:"经营境外货币的国际金融市场"},correctKey:"D",rationale:"【考前样板单选 #8】欧洲货币市场是指在某种货币发行国国境之外从事该货币借贷与融资交易的离岸/境外货币国际金融市场（课件第8章 p8_14-15）。",points:1},{id:53,chapterId:8,stem:"国际债券包括（以发行地货币为面值划分）（ ）。",options:{A:"固定利率债券和浮动利率债券",B:"外国债券和欧洲债券",C:"美元债券和日元债券",D:"欧洲美元债券和欧元债券"},correctKey:"B",rationale:"【考前样板单选 #9】国际债券按发行地与计价货币关系划分为外国债券（发行地货币面值）和欧洲债券（境外第三国货币面值）（课件第8章 p8_12）。",points:1},{id:54,chapterId:2,stem:"汇率定值偏高是一国货币币值高于市场均衡决定的水平，这样将对（ ）。",options:{A:"资源配置不利",B:"进口不利",C:"出口不利",D:"本国经济发展不利"},correctKey:"C",rationale:"【考前样板单选 #10】本币汇率定值偏高（高估）会抬高本国出口商品的外币价格，削弱出口竞争力，对出口不利（课件第2章 p2_35-36）。",points:1},{id:55,chapterId:5,stem:"国际储备运营管理有三个基本原则是（ ）。",options:{A:"安全、流动、盈利",B:"安全、固定、保值",C:"安全、固定、盈利",D:"流动、保值、增值"},correctKey:"A",rationale:"【考前样板单选 #11】国际储备结构与运营管理的三大基本原则为安全性、流动性与盈利性，其中安全性与流动性优先（课件第5章 p5_46）。",points:1},{id:56,chapterId:2,stem:"一国国际收支顺差会使（ ）。",options:{A:"外国对该国货币需求增加，该国货币汇率上升",B:"外国对该国货币需求减少，该国货币汇率下跌",C:"外国对该国货币需求增加，该国货币汇率下跌",D:"外国对该国货币需求减少，该国货币汇率上升"},correctKey:"A",rationale:"【考前样板单选 #12】国际收支顺差意味着外汇供给大于需求、外国对该国货币需求增加，从而推动本币汇率上升（课件第2章 p2_30）。",points:1},{id:57,chapterId:7,stem:"金本位的特点是黄金可以（ ）。",options:{A:"自由买卖、自由铸造、自由兑换",B:"自由铸造、自由兑换、自由输出入",C:"自由买卖、自由铸造、自由输出入",D:"自由流通、自由兑换、自由输出入"},correctKey:"B",rationale:"【考前样板单选 #13】典型国际金本位制（金币本位制）的三大自由特征是：金币自由铸造、银行券自由兑换黄金、黄金自由输出入（课件第7章 p7_4）。",points:1},{id:58,chapterId:7,stem:"布雷顿森林体系规定会员国汇率波动幅度为（ ）。",options:{A:"±10%",B:"±2.25%",C:"±1%",D:"±10-20%"},correctKey:"C",rationale:"【考前样板单选 #14】布雷顿森林体系实行可调整的固定汇率制，规定各国货币对美元平价的波动幅度不得超过 ±1%（课件第7章 p7_8）。",points:1},{id:59,chapterId:7,stem:"欧洲货币体系建立的汇率稳定机制规定成员国之间汇率波动允许的幅度为（ ）。",options:{A:"±1%",B:"±1.5%",C:"±1.75%",D:"±1.125%"},correctKey:"D",rationale:"【考前样板单选 #15】课件第7章(p7_10)明确记载：欧洲货币体系实行双重中心汇率制，成员国货币之间的波动幅度为 ±1.125%，成员国整体对美元的浮动幅度为 ±2.25%。",points:1},{id:60,chapterId:7,stem:"布雷顿森林协议在对会员国缴纳的资金来源中规定（ ）。",options:{A:"会员国份额必须全部以黄金或可兑换的黄金货币缴纳",B:"会员国份额的50%以黄金或可兑换成黄金的货币缴纳，其余50%的份额以本国货币缴纳",C:"会员国份额的25%以可兑换货币缴纳，其余75%的份额以本国货币缴纳",D:"会员国份额必须全部以本国货币缴纳"},correctKey:"C",rationale:"【考前样板单选 #16】IMF会员国认缴份额中，25%以黄金或可兑换货币缴纳，其余75%以本国货币缴纳。",points:1},{id:61,chapterId:6,stem:"资本流出是指本国资本流到外国，它表示（ ）。",options:{A:"外国对本国的负债减少",B:"本国对外国的负债增加",C:"外国在本国的资产增加",D:"外国在本国的资产减少"},correctKey:"D",rationale:"【考前样板单选 #17】资本流出表现为本国在外国资产增加或外国在本国资产（本国对外负债）减少，在国际收支平衡表中记入金融账户借方。",points:1},{id:62,chapterId:3,stem:"目前，我国人民币实施的汇率制度是（ ）。",options:{A:"固定汇率制",B:"弹性汇率制",C:"管理浮动汇率制",D:"钉住汇率制"},correctKey:"C",rationale:"【考前样板单选 #18】我国实行以市场供求为基础、参考一篮子货币进行调节、有管理的浮动汇率制度（课件第3章）。",points:1},{id:63,chapterId:2,stem:"若一国货币汇率低估，往往会出现（ ）。",options:{A:"外汇供给增加，外汇需求减少，国际收支顺差",B:"外汇供给减少，外汇需求增加，国际收支逆差",C:"外汇供给增加，外汇需求减少，国际收支逆差",D:"外汇供给减少，外汇需求增加，国际收支顺差"},correctKey:"A",rationale:"【考前样板单选 #19】本币汇率低估有利于出口、抑制进口，导致外汇供给增加、外汇需求减少，往往形成国际收支顺差。",points:1},{id:64,chapterId:7,stem:"主张采取存款原则，建立国际货币基金是（ ）的主要内容。",options:{A:"贝克计划",B:"凯恩斯计划",C:"怀特计划",D:"布雷迪计划"},correctKey:"C",rationale:"【考前样板单选 #20】美国提出的“怀特计划”主张采取基金存款原则设立国际货币稳定基金（战后IMF蓝本），而英国“凯恩斯计划”主张透支原则的国际清算联盟。",points:1},{id:65,chapterId:1,stem:"当国际收支的收入数字大于支出数字时，差额则列入（ ）以使国际收支人为地达到平衡。",options:{A:"“错误和遗漏”项目的支出方",B:"“错误和遗漏”项目的收入方",C:"“官方结算项目”的支出方",D:"“官方结算项目”的收入方"},correctKey:"A",rationale:"【考前样板单选 #21】当国际收支贷方（收入）大于借方（支出）时，为使借贷/收支总额相等，须将平衡差额记入“错误和遗漏”项目的支出方（借方）（第13周第2节老师精讲核对）。",points:1},{id:66,chapterId:6,stem:"国际上认为，一国当年应偿还外债的还本付息额占当年商品劳务出口收入的（ ）以内才是适度的。",options:{A:"100%",B:"50%",C:"20%",D:"10%"},correctKey:"C",rationale:"【考前样板单选 #22】当年外债还本付息额占当年商品和劳务出口收入的比率为偿债率，国际公认安全警戒线为 20%（课件第6章 p6_36）。",points:1},{id:67,chapterId:1,stem:"马歇尔-勒纳条件是指（ ）。",options:{A:"进出口商品需求弹性之和小于1",B:"进出口商品需求弹性之和大于1",C:"进出口商品需求弹性之和等于1",D:"无所谓"},correctKey:"B",rationale:"【考前样板单选 #23】马歇尔-勒纳条件指出，在供给弹性无穷大假设下，当出口与进口需求弹性绝对值之和 |Ex| + |Em| > 1 时，本币贬值才能改善贸易收支（课件第1章 p1_39）。",points:1},{id:68,chapterId:3,stem:"根据蒙代尔-弗莱明模型，宏观经济的三难选择指哪三个目标不能同时实现（ ）。",options:{A:"固定汇率、资本自由流动、经常账户开放",B:"固定汇率、货币政策独立性、资本自由流动",C:"浮动汇率、资本自由流动、货币自由兑换",D:"资本自由流动、经常账户开放、货币自由兑换"},correctKey:"B",rationale:"【考前样板单选 #24】克鲁格曼“三元悖论”（不可能三角）指固定汇率（汇率稳定）、货币政策独立性与资本自由流动三个目标最多只能同时实现其中两个（课件第3章 p3_11-12）。",points:1},{id:69,chapterId:2,stem:"从理论上来说，纸币制度下，货币汇率的决定是（ ）。",options:{A:"黄金平价",B:"法定平价",C:"购买力",D:"利率平价"},correctKey:"C",rationale:"【考前样板单选 #25】在纸币本位制下，货币不再规定含金量，汇率决定的理论基础是两国货币各自所代表的购买力之比（购买力平价）（课件第2章 p2_27-28, p2_50）。",points:1},{id:70,chapterId:4,stem:"外汇风险的三要素是（ ）。",options:{A:"本币、外币、时间",B:"本币、外币、兑换",C:"市场、外币、时间",D:"兑换、本币、时间"},correctKey:"A",rationale:"【考前样板单选 #26】外汇风险由本币、外币和时间三个基本要素构成，缺一不可（课件第4章 p4_53）。",points:1},{id:71,chapterId:6,stem:"IMF外债的概念是指（ ）。",options:{A:"只包括外币表示的债务，不包括本币表示的债务和以实物形态构成的债务",B:"不包括外币表示的债务，只包括本币表示的债务和以实物形态构成的债务",C:"既包括外币表示的债务，又包括本币表示的债务，还可以是以实物形态构成的债务",D:"既包括外币表示的债务，又包括本币表示的债务，但不包括以实物形态构成的债务"},correctKey:"C",rationale:"【考前样板单选 #27】课件第6章(p6_34)及第13周第2节老师讲稿明确指出：外债可以外币表示、本币表示，也可以实物形态构成。",points:1},{id:72,chapterId:2,stem:"从长期看，影响一国货币币值的因素是（ ）。",options:{A:"国际收支状况",B:"经济实力",C:"通货膨胀",D:"利率水平"},correctKey:"B",rationale:"【考前样板单选 #28】第13周第2节老师精讲明确指出：从长期看，影响一国货币币值的根本因素是一国经济实力（经济增长与综合国力支撑币值稳定）。",points:1}],De=[{id:1,chapterId:1,statement:"一国外交使节和驻外军事人员无论在国外居留时间长短，在国际收支统计中仍属于其派出国的居民；而联合国、IMF等国际机构则是所有国家的非居民。",isCorrect:!0,errorCorrection:"表述正确（课件第1章 p1_3）。外交使节与驻外军人属派出国居民，国际机构属所有国家的非居民。",points:1},{id:2,chapterId:1,statement:"在国际收支平衡表编制中，所有账户汇总后的最终净差额不一定为零，通常在存在顺差时大于零、逆差时小于零。",isCorrect:!1,errorCorrection:"表述错误（课件第1章 p1_13, p1_16）。由于国际收支平衡表采用复式簿记原理并设有“误差与遗漏净额”项目，平衡表最终总差额恒等于零；所谓顺差或逆差是指局部差额或自主性交易差额。",points:1},{id:3,chapterId:1,statement:"与BPM5相比，BPM6将“资本账户”与“金融账户”分列，并将金融账户的净差额表示为“净贷出(＋)/净借入(－)”。",isCorrect:!0,errorCorrection:"表述正确（课件第1章 p1_13）。BPM6将资本账户与金融账户分列，且单列了金融衍生工具和雇员认股权。",points:1},{id:4,chapterId:1,statement:"根据国际收支弹性分析理论，只要一国货币贬值，就一定能够立即改善该国的贸易收支逆差。",isCorrect:!1,errorCorrection:"表述错误（课件第1章 p1_40-42）。本币贬值改善贸易收支须满足马歇尔-勒纳条件（|Ex+Em|>1），且短期内因“J曲线效应”的时滞影响，贸易收支反而可能先恶化后改善。",points:1},{id:5,chapterId:1,statement:"按照国际收支货币分析法，若国内货币需求小于国内货币供给（M^d < D），则国际收支将出现逆差（R < 0）。",isCorrect:!0,errorCorrection:"表述正确（课件第1章 p1_35）。当 m=1 时 R = M^d - D，国内货币供给过剩会通过外汇流出表现为国际收支逆差。",points:1},{id:6,chapterId:2,statement:"直接标价法与间接标价法适用于本外币之间的兑换，而在银行间外币与外币之间的兑换中则通常采用美元报价法。",isCorrect:!0,errorCorrection:"表述正确（课件第2章 p2_1）。美元报价法分为单位元法和单位镑法，专门适用于银行间外币对兑换。",points:1},{id:7,chapterId:2,statement:"商业银行买入外币现钞时的现钞买入价通常高于买入外币现汇的现汇买入价。",isCorrect:!1,errorCorrection:"表述错误（课件第2章 p2_7）。由于外币现钞存在运送、保管及利息损失等成本，银行买入现钞价比买入现汇价要低些，而卖出现钞价一般与卖出现汇价相同。",points:1},{id:8,chapterId:2,statement:"根据汇率超调理论，当货币当局实施扩张性货币政策时，由于商品市场价格粘性，本币汇率在短期内的贬值幅度会超过其长期均衡水平。",isCorrect:!0,errorCorrection:"表述正确（课件第2章 p2_49）。资产市场反应迅速而商品价格存在粘性，导致短期汇率超调，随后再随PPP作用回调至长期均衡。",points:1},{id:9,chapterId:2,statement:"购买力平价理论在短期和长期内都能精确决定两国货币的实际市场汇率，不存在偏离。",isCorrect:!1,errorCorrection:"表述错误（课件第2章 p2_54, p2_58）。由于商品价格变动较缓慢、汇率受资本流动与心理预期影响变动迅速，短期汇率常会偏离购买力平价，仅长期存在均衡趋势。",points:1},{id:10,chapterId:2,statement:"在资本完全流动的蒙代尔-弗莱明模型中，实行固定汇率制度的国家可以通过扩张性货币政策有效提高国民收入。",isCorrect:!1,errorCorrection:"表述错误（课件第2章 p2_72）。固定汇率制下扩张货币政策会压低利率引发资本外流和BP逆差，央行被迫抛外汇收本币以维持汇率，使LM左移回原点，货币政策无效而财政政策有效。",points:1},{id:11,chapterId:3,statement:"香港联系汇率制度属于货币局制度，其优点是稳定汇率、巩固金融中心地位，缺点是完全丧失货币政策独立性且易受外部利率冲击。",isCorrect:!0,errorCorrection:"表述正确（课件第3章 p3_1-2）。香港联系汇率制度以100%外汇储备为发行准备，放弃独立货币政策换取汇率高度稳定。",points:1},{id:12,chapterId:3,statement:"《国际货币基金协定》第4条及2007年双边监督决定指出，只有当一国故意高估本币汇率以增加净进口时，才会被认定为“汇率操纵”。",isCorrect:!1,errorCorrection:"表述错误（课件第3章 p3_10）。IMF认定汇率操纵通常指通过干预引致或阻止汇率变动、采取“低估”方式保持本币低估汇率以达到增加净出口的目的。",points:1},{id:13,chapterId:3,statement:"2005年7月21日起，我国开始实行以市场供求为基础、参考一篮子货币进行调节、有管理的浮动汇率制度。",isCorrect:!0,errorCorrection:"表述正确（课件第3章 p3_18）。2005年7月21日汇改将美元兑人民币调整为1:8.11元并确立该制度框架。",points:1},{id:14,chapterId:3,statement:"外汇管制只会带来保护本国产业和防止资本外逃等纯收益，不会增加任何经济成本或扭曲资源配置。",isCorrect:!1,errorCorrection:"表述错误（课件第3章 p3_7）。外汇管制虽有保护产业与稳定汇率等收益，但也会阻碍贸易投资、降低资源配置效率、增加交易与行政成本并滋生寻租腐败。",points:1},{id:15,chapterId:3,statement:"推进人民币国际化有助于国内企业使用人民币进行贸易结算、降低汇率风险和解决货币错配问题。",isCorrect:!0,errorCorrection:"表述正确（课件第3章 p3_24）。人民币国际化对企业、金融机构及国家战略均具显著收益，但也伴随宏观调控难度加大等挑战。",points:1},{id:16,chapterId:4,statement:"即期外汇交易的交割遵循“价值抵偿原则”，即一项合同的买卖双方必须在同一时间进行交割，以免因交割不同时而蒙受损失。",isCorrect:!0,errorCorrection:"表述正确（课件第4章 p4_9）。同时交割日必须是收款地和付款地的共同营业日（至少为付款地营业日）。",points:1},{id:17,chapterId:4,statement:"掉期交易是指买进或卖出某种外汇的同时，在另一市场以不同币种进行方向相同的投机性交易。",isCorrect:!1,errorCorrection:"表述错误（课件第4章 p4_27-28）。掉期交易是将币种相同、交易方向相反、金额相等、交割日不同的两笔或两笔以上外汇交易结合起来，主要目的是保值与轧平外汇头寸，而非投机。",points:1},{id:18,chapterId:4,statement:"当利差等于或小于掉期成本（掉期率）时，抛补套利仍然能够获得稳定的无风险超额利润。",isCorrect:!1,errorCorrection:"表述错误（课件第4章 p4_31）。抛补套利可行的条件是利差大于掉期率（利差 - 掉期率 > 0）；若利差等于或小于掉期率，则套利不可行。",points:1},{id:19,chapterId:4,statement:"在货币互换交易中，双方在期初交换本金、期中分期交换利息，并在期末按约定汇率再换回本金。",isCorrect:!0,errorCorrection:"表述正确（课件第4章 p4_46-49）。货币互换包含期初本金互换、期中利息互换和期末本金再换回三步流程，可降低筹资成本并规避汇率利率风险。",points:1},{id:20,chapterId:4,statement:"在进出口贸易保值条款中，若出口商被迫采用“软币”计价，可采取“压价保值”将汇率损失从商品价格中剔除。",isCorrect:!1,errorCorrection:"表述错误（课件第4章 p4_60）。出口用软币计价应采用“加价保值”（原单价×(1+预期贬值率)）；进口用硬币计价才采用“压价保值”（原单价×(1-预期升值率)）。",points:1},{id:21,chapterId:5,statement:"从全球视角来看，储备货币发行国的货币输出是全球国际储备的最主要来源；从一国视角来看，国际收支盈余是最主要来源。",isCorrect:!0,errorCorrection:"表述正确（课件第5章 p5_15）。一国主要靠国际收支顺差积累储备，全球总量增量则主要依赖储备货币发行国输出货币。",points:1},{id:22,chapterId:5,statement:"在国际储备货币结构中，对于美国等国际储备货币供应国而言，其持有的国际储备占其国际清偿力的比重通常高于非储备货币供应国。",isCorrect:!1,errorCorrection:"表述错误（课件第5章 p5_14）。储备货币供应国（如美国不到5%、德国7%）主要依赖金融机构对外负债等借入储备，自有国际储备占国际清偿力比重反而远低于非储备货币供应国。",points:1},{id:23,chapterId:5,statement:"自1950年以来，黄金储备在全球国际储备中的比重显著下降，体现了IMF推动的“黄金非货币化”趋势。",isCorrect:!0,errorCorrection:"表述正确（课件第5章 p5_18）。黄金储备占比从1950年的69%降至2000年的10.87%。",points:1},{id:24,chapterId:5,statement:"一国持有的国际储备规模越大越好，因为持有巨额储备没有任何机会成本和负面影响。",isCorrect:!1,errorCorrection:"表述错误（课件第5章 p5_35）。国际储备规模需要适度；储备过多会导致机会成本上升、利息损失、本币升值压力及遭受汇率贬值缩水风险。",points:1},{id:25,chapterId:5,statement:"根据2022年8月生效的SDR篮子权重调整结果，人民币在SDR货币篮子中的权重已超过日元和英镑，位居第三。",isCorrect:!0,errorCorrection:"表述正确（课件第5章 p5_31）。2022年8月SDR权重为美元43.38%、欧元29.31%、人民币12.28%、日元7.59%、英镑7.44%。",points:1},{id:26,chapterId:6,statement:"国际证券投资（国际间接投资）的投资者不仅收取债券利息或股票红利，通常还对所投资企业拥有直接的经营管理控制权。",isCorrect:!1,errorCorrection:"表述错误（课件第6章 p6_7-10）。国际直接投资（FDI）才获得经营管理权；国际证券投资的目的是收取利息或红利，对投资企业无实际控制权和管理权。",points:1},{id:27,chapterId:6,statement:"国际资本流动引发金融危机通常经历三个阶段：国际资本大规模流入（初始阶段）、内外部经济失衡（发展阶段）以及资本流动倒转（爆发阶段）。",isCorrect:!0,errorCorrection:"表述正确（课件第6章 p6_21）。短期投机资本大规模逆转是引爆货币危机与系统性金融危机的关键触发机制。",points:1},{id:28,chapterId:6,statement:"政府贷款通常具有资金来自财政预算、条件优惠、无任何采购限制且政治性很弱的特点。",isCorrect:!1,errorCorrection:"表述错误（课件第6章 p6_12）。政府贷款虽条件优惠且资金来自财政预算，但往往带有“限制性采购”条款且政治性很强。",points:1},{id:29,chapterId:6,statement:"亚行等国际金融机构的硬贷款通常采用市场或浮动利率、期限为10—30年，而软贷款属于优惠贷款、不收利息仅收1%手续费。",isCorrect:!0,errorCorrection:"表述正确（课件第6章 p6_35）。软贷款期限可达40年，主要面向低收入发展中国家。",points:1},{id:30,chapterId:7,statement:"布雷顿森林体系规定取消经常项目外汇管制，但允许成员国对国际资本流动实施限制。",isCorrect:!0,errorCorrection:"表述正确（课件第7章 p7_9）。该体系一方面推动经常项目自由兑换与贸易扩张，另一方面允许限制短期资本流动以维护可调整钉住汇率稳定。",points:1},{id:31,chapterId:7,statement:"在布雷顿森林体系下，任何成员国的货币都可以直接向美国财政部按官价兑换黄金。",isCorrect:!1,errorCorrection:"表述错误（课件第7章 p7_9）。布雷顿森林体系实行“双挂钩”：只有美元直接与黄金挂钩（各国央行持有的美元可兑黄金），其他国家货币则与美元挂钩。",points:1},{id:32,chapterId:7,statement:"加入货币区会使成员国丧失独立货币政策并难以应对不对称经济冲击，但如果财政政策不协调还容易引发“搭便车”问题。",isCorrect:!0,errorCorrection:"表述正确（课件第7章 p7_12-13）。一国过度举债可能拖累整个货币区信用，形成财政搭便车风险。",points:1},{id:33,chapterId:8,statement:"欧洲货币市场（离岸金融市场）的三大基本特征是：非居民之间的交易、经营境外货币以及不受市场所在地金融法规的管辖。",isCorrect:!0,errorCorrection:"表述正确（课件第8章 p8_14-15）。这一特征使其在存贷款利差与税负监管上具有显著竞争优势。",points:1},{id:34,chapterId:8,statement:"纽约和新加坡的离岸金融市场属于“一体型”离岸市场，其离岸业务与在岸业务完全混业经营、不设账户隔离。",isCorrect:!1,errorCorrection:"表述错误（课件第8章 p8_18）。伦敦和香港属于“一体型”；纽约（IBF）、新加坡（ACU）、东京和巴林属于严格隔离境内外资金流动的“分离型”离岸金融市场。",points:1},{id:35,chapterId:8,statement:"在远期利率协议（FRA）交易中，交易双方在起息日需要实际拆借并交割全部名义本金。",isCorrect:!1,errorCorrection:"表述错误（课件第8章 p8_27-28）。FRA的合同金额仅为名义本金，不实际交割；交割日仅按参考利率与协议利率的利差贴现净额进行现金结算。",points:1},{id:36,chapterId:8,statement:"美国存托凭证（ADRs）是在美国证券市场发行、以美元计价的代表外国公司有价证券的可转让凭证，占全球DR市场主导地位。",isCorrect:!0,errorCorrection:"表述正确（课件第8章 p8_35-36）。截至2023年美股ADR总市值约2.5万亿美元，占全球DR市场约70%。",points:1}],je=[{id:1,chapterId:1,title:"国际收支持续大量逆差与顺差对经济的影响",question:"简述一国国际收支出现持续大量逆差与持续大量顺差分别对本国经济产生哪些不利影响？（课件第1章 p1_21-22）",totalPoints:8,sampleAnswer:`1. 持续大量逆差的影响（4分）：（1）本币面临贬值压力，诱发短期资本外流，甚至引发货币危机；（2）动用外汇储备干预汇市会导致国内货币紧缩、产出下降和失业率上升；（3）储备大量流失削弱对外支付能力和金融实力，降低国家信用；（4）若通过对外借款弥补，可能引发国家债务危机。
2. 持续大量顺差的影响（4分）：（1）本币面临升值压力，削弱出口竞争力；（2）央行干预购汇投放本币，引发国内通货膨胀压力并制约货币政策自主性与有效性；（3）大量资源流向外向型经济部门，不利于国内产业结构与地区结构调整；（4）易引起贸易摩擦和冲突，抬高国际贸易成本。`,rubricPoints:[{point:"持续逆差影响：本币贬值与资本外流/货币危机",score:2},{point:"持续逆差影响：储备流失、国内货币紧缩失业、外债危机",score:2},{point:"持续顺差影响：本币升值压力与干预引发通胀、制约货币调控",score:2},{point:"持续顺差影响：资源过度流向外向部门及引发国际贸易摩擦",score:2}]},{id:2,chapterId:1,title:"国际收支失衡的六大政策调节措施",question:"简述政府调节国际收支失衡的主要政策措施。（课件第1章 p1_24-30）",totalPoints:6,sampleAnswer:"政府调节国际收支失衡的六大政策措施包括：（1）外汇缓冲政策：将黄金外汇储备作为缓冲体，由央行买卖外汇消除短期供求缺口；（2）财政政策：逆差时紧缩财政、顺差时扩张财政，调节总需求与物价；（3）金融政策（货币政策）：包括调整再贴现率、法定存款准备金率（慎用）及公开市场业务；（4）汇率政策：通过本币贬值或升值改变进出口商品相对价格；（5）直接管制：通过外汇管制与外贸管制直接行政干预；（6）国际经济合作：推进区域经济一体化、加强IMF/WTO职能及金融信贷合作。",rubricPoints:[{point:"外汇缓冲政策与汇率政策（储备干预与本币升贬值）",score:2},{point:"财政政策与金融/货币政策（贴现、准备金、公开市场）",score:2},{point:"直接管制（外汇/外贸管制）与国际经济合作",score:2}]},{id:3,chapterId:1,title:"弹性分析理论的前提条件与局限性",question:"简述国际收支弹性分析理论的前提条件、马歇尔-勒纳条件及主要理论局限。（课件第1章 p1_38-42）",totalPoints:6,sampleAnswer:`1. 前提条件：进出口商品供给弹性无穷大；商品价格与消费者偏好不变；不考虑资本流动；初始国际收支处于均衡状态（X=EM）。
2. 马歇尔-勒纳条件：|Ex + Em| > 1 时，本币贬值才能改善贸易收支。
3. 理论局限：（1）局限于贸易收支，忽略资本流动；（2）以小于充分就业为假设前提；（3）采用局部均衡分析，未考虑继发通货膨胀；（4）存在“J曲线效应”（时滞导致贬值初期收支反而恶化）。`,rubricPoints:[{point:"前提条件（供给弹性无穷、忽略资本流动、初始均衡）",score:2},{point:"马歇尔-勒纳条件公式 |Ex + Em| > 1 及其含义",score:2},{point:"四大局限性（局部均衡、小于充分就业、贸易局限、J曲线效应）",score:2}]},{id:4,chapterId:2,title:"关键货币的条件与买卖价区分原则",question:"简述一国制定基本汇率时“关键货币”需具备的条件，以及银行外汇双向报价中买卖价的区分原则。（课件第2章 p2_4-6）",totalPoints:6,sampleAnswer:`1. 关键货币的三个条件：（1）本国国际收支中使用最多的货币；（2）外汇储备中比重最大的货币；（3）具有充分的可兑换性（自由兑换）。
2. 买卖价区分原则：站在报价银行角度遵循“贱买贵卖”原则。直接标价法下报价顺序为“买价/卖价”（前小后大）；间接标价法下报价顺序为“卖价/买价”。买卖价差即银行收益（一般为1‰~5‰）。`,rubricPoints:[{point:"关键货币三个条件（收支最多、储备比重最大、充分可兑换）",score:3},{point:"银行“贱买贵卖”原则及直接/间接标价法下的报价顺序",score:3}]},{id:5,chapterId:2,title:"影响汇率变动的主要因素与汇率变动对经济的影响",question:"简述影响汇率变动的主要因素（至少列出6项），并说明本币贬值对国内物价水平及国际资本流动的影响。（课件第2章 p2_29-37）",totalPoints:8,sampleAnswer:`1. 影响汇率变动的九大主要因素：相对通货膨胀率、国际收支状况、相对利率水平、经济增长率（短期与长期效应不同）、汇率政策、外汇投机力量、心理预期因素、政治因素及央行外汇干预。
2. 本币贬值对国内物价的影响：一方面贬值促使出口增加、进口减少从而拉动物价上涨；另一方面以本币表示的进口商品、原材料和中间品价格上涨，推动国内物价上升。
3. 本币贬值对国际资本流动的影响：若市场预期本币进一步贬值，会引发短期资本流出；但对直接投资而言，同样数额的外币可兑换更多本币购买生产要素，有利于吸引外资流入。`,rubricPoints:[{point:"准确列出影响汇率变动的主要因素（通胀、收支、利率、增长、预期等）",score:4},{point:"本币贬值推升国内物价的两条传导路径",score:2},{point:"本币贬值对短期资本与直接投资的差异化影响",score:2}]},{id:6,chapterId:2,title:"购买力平价理论的贡献与缺陷",question:"简述购买力平价（PPP）理论的主要理论贡献与缺陷。（课件第2章 p2_58）",totalPoints:6,sampleAnswer:`1. 理论贡献：（1）开辟了从货币数量角度分析汇率的先河；（2）为各国纸币定值和比较提供了共同基础；（3）揭示了汇率变动的长期原因在于通货膨胀。
2. 理论缺陷：（1）过分强调物价水平决定汇率的唯一作用，忽视利率、资本流动、预期等其他因素；（2）商品价格变动较缓慢而汇率变动迅速，导致理论与短期实际相背离；（3）实际运算中物价指数编制与代表性商品篮子选择存在一定困难。`,rubricPoints:[{point:"三大理论贡献（货币数量视角、纸币定值基础、揭示长期通胀原因）",score:3},{point:"三大理论缺陷（忽视非物价因素、价格与汇率调整速度差异、测算困难）",score:3}]},{id:7,chapterId:3,title:"货币自由兑换的条件与外汇管制的利弊",question:"简述一国实现货币自由兑换必须具备的四个条件，并对比外汇管制的主要收益与成本。（课件第3章 p3_7-9）",totalPoints:8,sampleAnswer:`1. 货币自由兑换的四个条件：（1）健康的宏观经济环境；（2）健全的微观经济主体；（3）良好的国际收支状况；（4）合适的汇率制度与汇率水平。
2. 外汇管制的收益：保护本国幼稚产业；维持币值或汇率平稳变动；防止资本大量涌入或外逃；便于国内财政货币政策推行；服务特定政治经济意图。
3. 外汇管制的成本：阻碍国际贸易与国际投资正常发展；降低资源有效分配与利用；破坏正常价格关系与公平竞争；增加交易与行政费用；加剧国际贸易摩擦；诱发寻租行为与滋生腐败。`,rubricPoints:[{point:"货币自由兑换的四大前提条件",score:3},{point:"外汇管制的收益（保护产业、稳汇率、防资本冲击等）",score:2},{point:"外汇管制的成本（阻碍贸易投资、资源扭曲、寻租腐败等）",score:3}]},{id:8,chapterId:3,title:"人民币汇率改革演进与8.11汇改中间价机制",question:"简述1994年与2005年两次人民币汇率制度改革的核心内容，以及2015年“8.11汇改”后形成的中间价定价机制。（课件第3章 p3_17-21）",totalPoints:6,sampleAnswer:`1. 1994年汇改：自1994年1月1日起取消官方汇率与调剂汇率并存的双轨制，实现汇率并轨，实行以市场供求为基础的、单一的、有管理的浮动汇率制。
2. 2005年7.21汇改：将美元兑人民币调整为1:8.11，开始实行以市场供求为基础、参考一篮子货币进行调节、有管理的浮动汇率制度。
3. 8.11汇改与中间价机制：2015年8月11日起做市商参考上日收盘汇率、外汇供求及国际主要货币变化报价；2016年2月明确“参考一篮子货币”+“参考收盘价”的双锚中间价形成机制（14家做市银行报价，去掉最高最低后求平均于每日9:15公布）。`,rubricPoints:[{point:"1994年汇率并轨与单一有管理浮动汇率制",score:2},{point:"2005年7.21汇改与参考一篮子货币框架",score:2},{point:"2015年8.11汇改及“参考一篮子货币+参考收盘价”机制",score:2}]},{id:9,chapterId:3,title:"人民币国际化的利弊分析",question:"简述人民币国际化对企业、金融机构与国家战略的积极意义，以及可能带来的宏观风险与弊端。（课件第3章 p3_24-26）",totalPoints:6,sampleAnswer:`1. 积极意义：（1）对企业：用人民币结算可降低汇率风险、节省汇兑成本、降低融资成本并解决货币错配问题；（2）对金融机构：拓展海外业务与利润来源，推动衍生品市场与国际金融中心建设；（3）国家战略：获取广义铸币税，缓解外汇储备积累压力与资产缩水风险，提升国际地位。
2. 潜在弊端：（1）内外利差与汇率预期偏离易引发套利与短期投机资本流动，冲击金融稳定；（2）国内紧缩加息时境外人民币回流，削弱货币政策调控效应；（3）跨境现金异常流动加大反假币、反洗钱与现金监测难度。`,rubricPoints:[{point:"对企业与金融机构的积极作用（降风险成本、解决错配、拓展业务）",score:2},{point:"战略收益（广义铸币税、缓解储备压力、提升国际地位）",score:2},{point:"三大弊端（冲击金融稳定、削弱货币政策效果、现金管理难题）",score:2}]},{id:10,chapterId:4,title:"远期外汇交易与掉期交易的区别与联系",question:"简述远期外汇交易与掉期交易的概念、各自主要用途，并说明二者的区别与联系。（课件第4章 p4_10-17, p4_27-29）",totalPoints:6,sampleAnswer:`1. 概念与用途：远期外汇交易是指约定未来交割日按协议汇率买卖外汇的单向合约，用于进出口套期保值或杠杆投机；掉期交易是将币种相同、方向相反、金额相等、交割日不同的两笔交易结合，主要用于保值与轧平外汇头寸（适应有返回性的交易，而非投机）。
2. 联系与区别：联系在于掉期交易通常由一笔即期交易与一笔远期交易（或两笔不同期限远期交易）组合而成；区别在于单纯远期交易是单向买断或卖断且可用于投机，而掉期交易是双向对冲且不改变净外汇头寸方向。`,rubricPoints:[{point:"远期外汇交易的定义及套期保值/投机功能",score:2},{point:"掉期交易的定义（同币种、反向、等额、不同交割日）及保值功能",score:2},{point:"二者的组合联系与单向/双向交易目的区别",score:2}]},{id:11,chapterId:4,title:"企业外汇风险的三大类型及常规防范措施",question:"简述企业面临的三大外汇风险类型，并列举至少五种企业防范交易风险的内部经营与金融合约措施。（课件第4章 p4_54-66）",totalPoints:8,sampleAnswer:`1. 三大外汇风险类型：（1）会计风险（折算风险）：外币报表项目折算为本币时产生的账面损失；（2）交易风险：汇率变动引起应收资产与应付债务实际结算价值变化的风险；（3）经济风险：汇率波动引起跨国企业未来现金流量与整体价值下降的潜在风险。
2. 防范交易风险的主要措施：（1）本币计价法；（2）选币与货币组合法（出口选硬币、进口选软币、软硬币结合或多种货币组合）；（3）平衡法（创造同币种、同金额、同期限的反向资金流）；（4）提前或拖延收付法；（5）价格调整保值条款（软币加价保值、硬币压价保值）与一篮子货币保值法；（6）BSI法（借外汇—即期换本币—本币投资）及远期、期货、期权等金融衍生工具保值。`,rubricPoints:[{point:"准确界定会计风险、交易风险、经济风险及其影响对象",score:3},{point:"内部经营措施（本币计价、选币组合、平衡法、提前拖延收付、保值条款）",score:3},{point:"综合金融措施（BSI法流程及远期/期权等工具）",score:2}]},{id:12,chapterId:4,title:"外汇风险管理五步程序与交易风险估计步骤",question:"简述企业进行交易风险估计的两个步骤以及外汇风险管理的五步标准程序。（课件第4章 p4_67-71）",totalPoints:6,sampleAnswer:`1. 交易风险估计的两个步骤：第一，确定每种货币头寸的大小，即外汇风险头寸，用净现金流量计量；第二，确定各种货币头寸如何影响企业未来现金流量，通过估计各货币汇率波动的标准差以及货币之间的相关系数来完成。
2. 外汇风险管理五步程序：风险识别 → 风险衡量 → 风险管理方法选择 → 风险管理实施 → 监督与调整。`,rubricPoints:[{point:"交易风险估计第一步：净现金流量计量风险头寸",score:2},{point:"交易风险估计第二步：估计汇率标准差与货币相关系数",score:2},{point:"外汇风险管理五步程序完整顺序",score:2}]},{id:13,chapterId:5,title:"国际储备的来源与四大作用",question:"简述一国国际储备的主要来源及其在宏观经济运行中的四大作用。（课件第5章 p5_15-16）",totalPoints:6,sampleAnswer:`1. 一国视角下的国际储备来源：（1）国际收支盈余（最主要根本来源）；（2）央行外汇干预购进的外汇；（3）政府对外借款净额；（4）央行购买的黄金；（5）接受他国支付的特别提款权等。
2. 国际储备的四大作用：（1）弥补国际收支赤字（2013年IMF指南指出此作用有所弱化）；（2）调节与维持本币汇率稳定；（3）充当对外信用保证，支持并维持市场信心；（4）防范突发事件与外部金融冲击。`,rubricPoints:[{point:"国际储备的主要来源（收支盈余、干预购汇、政府借款、购金、SDR）",score:3},{point:"国际储备的四大作用（补赤字、稳汇率、信用保证、防突发事件）",score:3}]},{id:14,chapterId:5,title:"确定国际储备适度规模的主要方法",question:"简述确定一国国际储备适度规模的六种方法，并重点说明“相关因素比例法”与“拇指法则”的测算逻辑。（课件第5章 p5_37-44）",totalPoints:8,sampleAnswer:`1. 六种确定方法：经济增长率区间法、相关因素比例法、拇指法则、IMF客观指标法、回归分析法、成本收益法。
2. 相关因素比例法逻辑：分别测算进口（约年度进口额的25%即3个月进口额）、外债还本付息（14-16周即3.5-4个月还本付息额）、外商直接投资利润汇出（FDI余额的5%-10%）、外汇平准基金（储备的5%-10%）及特殊需要（约10%）所需外汇并加总。
3. 拇指法则逻辑：由特里芬提出，以国际储备与年度进口额之比衡量，一般以能满足3-4个月进口支付（即25%-30%的储备/进口比率）作为适度标准，低于30%易引发管制，过度偏离即视为短缺或过剩。`,rubricPoints:[{point:"列出六种适度规模确定方法",score:2},{point:"相关因素比例法的五大分项构成及经验比例",score:3},{point:"拇指法则（3-4个月进口 / 25%-30%比率）的含义与判断标准",score:3}]},{id:15,chapterId:5,title:"外汇储备结构管理原则与我国外汇储备管理创新",question:"简述外汇储备币种结构管理的要点，以及我国在推进外汇储备多元化投资与管理创新方面的主要实践。（课件第5章 p5_46-47, p5_57-59）",totalPoints:6,sampleAnswer:`1. 币种结构管理要点：（1）遵循安全性、流动性第一、盈利性其次的原则；（2）储备货币应与贸易和金融支付所需货币保持一致；（3）与外汇市场干预所需货币保持一致；（4）实行多元化配置，“不把所有鸡蛋放进同一只篮子里”。
2. 我国管理实践：坚持“安全、流动、保值增值”原则与多元化币种结构；先后成立中央汇金公司（2003年）和中投公司（CIC，2007年，形成中央汇金、中投海外、中投国际“三驾马车”）；设立外汇储备委托贷款办公室、牵头设立丝路基金及多边产能基金、注资亚投行与金砖新开发银行，并参与10+3区域外汇储备库等。`,rubricPoints:[{point:"结构管理原则（安全流动性优先）及币种配置三要点",score:3},{point:"我国管理实践（汇金、中投公司、丝路基金、亚投行与区域储备库）",score:3}]},{id:16,chapterId:6,title:"短期资本流动的四大类型及热钱特征",question:"简述短期资本流动的四种主要类型，并说明国际投机资本（热钱）的四方面内涵特征。（课件第6章 p6_16-18, p6_22-23）",totalPoints:6,sampleAnswer:`1. 短期资本流动四大类型：（1）贸易性资本流动（由国际贸易引起）；（2）金融性资本流动（各国银行等金融机构间资金融通）；（3）保值性资本流动（又称资本外逃，为资金安全与保值向境外转移）；（4）投机性资本流动（不采取抛补交易，追逐汇率、利率或资产价格变动的高额利润）。
2. 热钱的四方面内涵：（1）期限上为一年或以内的短期资本；（2）动机上追求短期高额利润；（3）活动范围上无固定投资领域，在各市场迅速移动；（4）特指在国际金融市场上跨境流动的短期资本。`,rubricPoints:[{point:"短期资本流动四大类型（贸易性、金融性、保值性/资本外逃、投机性）",score:3},{point:"热钱的四方面内涵特征（短期、追逐暴利、无固定领域、跨境流动）",score:3}]},{id:17,chapterId:6,title:"美国次贷危机的产生原理与三次金融危机的启示",question:"简述美国次贷危机的产生原理，并结合亚洲金融危机、次贷危机与欧债危机说明对我国金融发展的启示。（课件第6章 p6_28-33）",totalPoints:8,sampleAnswer:`1. 次贷危机产生原理：房价上涨期，贷款机构向信用记录较差、收入不高的借款人发放次级抵押贷款，并将其打包成MBS和CDO，经评级机构高评级后售予投行、保险与对冲基金；当利率上升、房价下跌时，低信用借款人违约激增，引发抵押证券巨额亏损并传染至整个金融体系。
2. 对我国的四点启示：（1）建立完善国家金融体系，实现经济可持续发展；（2）金融发展必须更好地服务于实体经济，防止脱实向虚；（3）金融监管与金融创新要协调发展，防范风险过度包装与隐蔽化；（4）扩大出口贸易对象、调整贸易结构以保持竞争力。`,rubricPoints:[{point:"次贷危机形成链条（低信用贷款→MBS/CDO高评级→加息房价跌违约爆发）",score:4},{point:"对我国的四点启示（完善体系、服务实体、监管创新协调、优化贸易结构）",score:4}]},{id:18,chapterId:7,title:"布雷顿森林体系的主要内容、作用与瓦解根源",question:"简述布雷顿森林体系的五大主要内容、积极作用及其内在缺陷。（课件第7章 p7_8-9 及第5章 p5_24）",totalPoints:8,sampleAnswer:`1. 五大主要内容：（1）美元与黄金挂钩，只有美元可兑黄金；（2）实行以美元为中心的可调整钉住汇率制；（3）由IMF提供短期资金融通；（4）取消经常项目管制，允许资本流动限制；（5）提供多渠道国际收支平衡机制。
2. 四大积极作用：稳定国际金融环境扩大贸易；美元供应一定程度上缓解黄金储备与国际清偿力不足；可调整钉住兼顾稳定与一定灵活性；设立IMF提供国际货币事务协调机构。
3. 内在缺陷（特里芬难题）：美元作为核心储备货币面临“信心”与“清偿力”不可调和的矛盾，最终导致体系崩溃。`,rubricPoints:[{point:"五大主要内容（双挂钩、可调整钉住、IMF融资、经常自由/资本可管等）",score:3},{point:"四大积极作用（稳环境扩贸易、补清偿力、兼顾灵活、IMF协调）",score:3},{point:"内在缺陷（特里芬难题：信心与清偿力矛盾）",score:2}]},{id:19,chapterId:8,title:"国际金融市场形成条件与欧洲货币市场特点",question:"简述国际金融市场形成需具备的五个条件，并说明欧洲货币市场（离岸金融市场）的三大基本特征与市场类型。（课件第8章 p8_4, p8_14-18）",totalPoints:8,sampleAnswer:`1. 国际金融市场形成的五大条件：（1）政局稳定；（2）无外汇管制或管制较宽松，资金调拨灵活；（3）较为完善的金融制度与金融机构；（4）优越的地理位置、便利交通与现代化国际通讯设施；（5）拥有高水平、经验丰富的专业金融人才队伍。
2. 欧洲货币市场三大特征：（1）非居民之间的交易；（2）经营货币发行国境外的“境外货币”；（3）不受市场所在地金融法规管辖。
3. 市场运作类型：（1）一体型（如伦敦、香港）；（2）分离型（如纽约、新加坡、东京、巴林）；（3）簿记型或名义中心（如加勒比地区）。`,rubricPoints:[{point:"国际金融市场形成的五大条件",score:3},{point:"欧洲货币市场三大基本特征（非居民、境外货币、不受所在地监管）",score:3},{point:"离岸市场的三种类型及代表中心（一体型、分离型、簿记型）",score:2}]},{id:20,chapterId:8,title:"ETF的双重交易机制、实物申赎与核心优势",question:"简述交易所交易基金（ETF）的双重交易机制、实物申赎机制及其相比普通指数基金的核心优势。（课件第8章 p8_43-46）",totalPoints:6,sampleAnswer:`1. 双重交易机制：一级市场中投资人通过参与券商（PD）用一篮子股票等申赎对价向ETF基金申购或赎回份额；二级市场中投资人在交易所用现金连续买卖ETF份额，两者联动形成套利机制。
2. 实物申赎机制：采用“股票换份额”机制，避免了现金申赎的冲击成本和现金拖累成本，使ETF持股比例通常高达90%—99%，高度跟踪指数。
3. 核心优势：（1）费率低廉的低成本指数基金；（2）可像股票一样上市连续交易；（3）高度透明（每15秒公布一次参考净值IOPV，每日公布申赎清单）。`,rubricPoints:[{point:"一级市场实物申赎与二级市场现金交易的双重机制",score:2},{point:"实物申赎降低冲击成本与现金拖累、提高指数跟踪精度",score:2},{point:"三大优势（低成本、连续交易、高度透明/IOPV）",score:2}]}],Ee=[{id:1,chapterId:1,chapterRange:"第一章",topicCategory:"monetary-policy",title:"国际收支失衡原因、政策调节与西方国际收支理论综合评析",totalPoints:20,question:"试结合国际收支失衡的原因与经济影响，系统论述一国政府可采取哪些政策措施调节国际收支失衡，并比较国际收支弹性分析法与货币分析法的核心逻辑、政策主张及局限性。",rubric:{theory:{desc:"准确界定国际收支及自主性交易平衡标准，梳理周期性、收入性、货币性、结构性及偶发性失衡原因，并概括持续顺逆差对宏观经济的双向冲击。",score:4},mechanism:{desc:"深入剖析外汇缓冲政策、财政政策、货币政策（贴现、准备金、公开市场）、汇率政策、直接管制与国际合作的作用传导机制，并推导弹性分析法（马歇尔-勒纳条件、J曲线效应）与货币分析法（R = M^d - D）。",score:8},practice:{desc:"结合现实政策协调（如为何实践中慎用准备金率、J曲线时滞对贬值效果的影响、不同汇率制度下的自动调节机制）展开对比分析。",score:6},conclusion:{desc:"总结实现国际收支内外均衡需根据失衡性质搭配使用支出增减型、支出转换型及结构性政策。",score:2}},sampleAnswer:`一、理论基础与失衡影响（4分）：理论上以自主性交易是否平衡作为判断国际收支平衡的标准。国际收支失衡源于经济周期、国民收入变化、货币价值变动、经济结构失衡及国际游资等偶发因素。持续逆差会消耗储备、引发货币紧缩与失业、诱发货币或债务危机；持续顺差则带来本币升值与输入型通胀压力、制约货币政策自主性、扭曲资源配置并加剧贸易摩擦。
二、政策调节与两大理论机制（8分）：1. 政策调节体系包括：外汇缓冲政策（储备吞吐应对短期缺口）、财政政策（逆差紧缩、顺差扩张）、货币政策（调高再贴现率吸引外资并抑制总需求、公开市场操作回笼货币等）、汇率政策（贬值促出口抑进口）、直接管制与国际合作。2. 弹性分析法聚焦价格弹性与汇率调整，在供给弹性无穷大及初始均衡下推导出马歇尔-勒纳条件 |Ex+Em|>1 时贬值方能改善贸易收支，但局限于局部均衡且受“J曲线效应”时滞制约。3. 货币分析法认为国际收支本质上是货币现象（m=1时 R = M^d - D），国内货币供给超过需求导致逆差，主张通过紧缩货币供给消除逆差。
三、现实结合与政策权衡（6分）：在浮动汇率制下市场具备自动调节机制，但存在调整成本与时滞；在实践中，由于法定存款准备金率力度过猛、传导刚性强，央行极少频繁动用其调节国际收支，而更倾向于公开市场业务、利率与汇率微调。同时，面对贬值初期的J曲线恶化效应，需配合融资安排与预期引导。
四、政策结论（2分）：应对国际收支失衡应精准识别失衡成因（周期性、货币性或结构性），统筹运用货币、财政、汇率与结构改革政策，避免单一工具的副作用。`},{id:2,chapterId:2,chapterRange:"第二章",topicCategory:"monetary-policy",title:"西方汇率决定理论演进与蒙代尔-弗莱明模型下的政策有效性",totalPoints:20,question:"试系统阐述购买力平价（PPP）、利率平价（CIP）与汇率超调理论的核心机制及局限性，并运用资本完全流动条件下的蒙代尔-弗莱明模型（IS-LM-BP），对比分析固定汇率制与浮动汇率制下财政政策和货币政策的宏观效应。",rubric:{theory:{desc:"阐明纸币本位制下汇率决定基础（购买力平价）与金本位制（铸币平价）的本质差异，界定一价定律、绝对/相对PPP与利率平价基本命题。",score:4},mechanism:{desc:"详细拆解PPP公式、CIP抛补套利均衡推导（P ≈ Ia - Ib）与汇率超调（价格粘性导致短期贬值过度及长期回调）机制，并完整推导IS-LM-BP在两种汇率制度下的曲线移动路径。",score:8},practice:{desc:"结合理论缺陷（PPP忽视资本流动与指数测算难点、CIP忽略交易成本与外汇管制、套利资金有限）与开放宏观经济政策搭配实践进行分析。",score:6},conclusion:{desc:"总结汇率制度选择与宏观政策独立性之间的内在约束关系。",score:2}},sampleAnswer:`一、理论基础（4分）：金本位制下汇率由铸币平价决定并在黄金输送点内波动；纸币本位制下汇率长期基础转向购买力平价。购买力平价（卡塞尔，1922）以一价定律为前提，分绝对PPP（e = Pd/Pf）与相对PPP（汇率变动率等于两国通胀率之差）；利率平价（凯恩斯）揭示远期差价由两国利差决定。
二、理论机制与模型推导（8分）：1. CIP推导显示在抛补套利均衡时 (Ef-Es)/Es ≈ Ia - Ib，即高利率货币远期贴水、低利率货币远期升水。2. 汇率超调理论指出货币扩张使利率骤降，由于商品价格存在粘性，外汇市场瞬间过度反应使本币贬值超过长期均衡，随后随物价调整和PPP发挥作用逐步回调。3. 蒙代尔-弗莱明模型（BP=0水平线）：（1）固定汇率制下，扩张货币政策使LM右移、利率降、资本外流，央行被迫抛外汇收本币，LM移回原点（货币政策无效）；扩张财政政策使IS右移、利率升、资本流入，央行抛本币买外汇，LM右移至新均衡，Y显著增加（财政政策有效）。（2）浮动汇率制下，扩张财政使利率升、资本流入、本币升值，净出口下降使IS移回原点（财政政策无效）；扩张货币使利率降、资本流出、本币贬值，净出口增加使IS右移，Y显著增加（货币政策有效）。
三、现实局限与结合（6分）：PPP忽视资本流动与预期且价格调整缓慢、汇率传递往往不完全；CIP受交易成本、外汇管制与套利资金有限性制约；现实中一国还可通过资本管制或冲销干预部分缓解政策冲突。
四、政策结论（2分）：不同汇率制度决定了财政与货币政策的相对有效性，开放经济体须依据汇率制度安排合理搭配宏观调控工具。`},{id:3,chapterId:3,chapterRange:"第三章",topicCategory:"financial-regulation",title:"汇率制度选择、外汇管制权衡与人民币汇率改革及国际化路径",totalPoints:20,question:"试结合香港联系汇率制度（货币局制度）的运行机制与抗冲击逻辑，分析固定汇率与外汇管制的收益与成本，并系统回顾人民币汇率制度改革历程与人民币国际化的利弊及推进方向。",rubric:{theory:{desc:"阐明货币局制度的三大特征（100%外汇储备准备、自由兑换、固定汇率）及香港联系汇率制“HK$=Confidence”核心原则。",score:4},mechanism:{desc:"解析香港联系汇率制的双层套利稳定机制及应对投机冲击的两项举措（抛美元、提港币拆借利率），并剖析外汇管制（数量管制、间接/直接价格管制）的效应。",score:8},practice:{desc:"梳理人民币汇率七阶段演进（重点1994并轨、2005汇改及2015“8.11”双锚中间价机制），并从企业、金融机构、国家战略及宏观调控风险四维评估人民币国际化。",score:6},conclusion:{desc:"总结稳步推进汇率市场化改革与有序推进人民币国际化的协调路径。",score:2}},sampleAnswer:`一、货币局与联系汇率制度基础（4分）：货币局制度要求100%外汇储备发行准备、货币自由兑换和汇率固定。香港联系汇率制将港币锚定在 USD1=HK$7.8，发钞银行须按7.8向货币当局缴存美元换取负债证明书。
二、运行机制与外汇管制权衡（8分）：1. 自动稳定与反投机机制：当市场美元升至8.0时，银行向当局以7.8兑美元后高价卖出，回笼港币促使汇率回落；面对空头大量借港币抛售冲击，当局通过抛售美元和大幅提高港币拆借利率击退投机者，但其代价是完全丧失货币政策独立性。2. 外汇管制分为数量管制（结汇、配给）与价格管制（平准基金间接干预、本币高估与复汇率直接管制），虽能保护产业、稳定汇率并防止资本外逃，但会阻碍贸易投资、降低资源配置效率并滋生寻租腐败。
三、人民币汇改与国际化利弊（6分）：人民币汇率历经1981双重汇率、1985官市并存，于1994年实现汇率并轨，2005年7.21转向参考一篮子货币的有管理浮动，2015年8.11汇改进一步完善“参考一篮子货币+参考收盘价”的双锚中间价机制。推进人民币国际化可帮助企业规避汇率风险与货币错配、拓展金融机构海外业务、获取广义铸币税并缓解储备压力；但也会加大套利资本流动冲击、削弱国内加息等紧缩货币政策效果并增加跨境现金反洗钱监测难度。
四、政策结论（2分）：应继续坚持市场化取向完善人民币汇率形成机制，在具备健康宏观经济、健全微观主体与良好国际收支条件的基础上，审慎有序推进资本项目开放与人民币区域化、国际化。`},{id:4,chapterId:4,chapterRange:"第四章",topicCategory:"financial-regulation",title:"外汇衍生工具运作原理与跨国企业外汇风险综合管理体系",totalPoints:20,question:"试比较远期、掉期、期货、期权与互换（货币互换与利率互换）五大外汇及利率衍生工具的运作特点，并结合企业面临的三大外汇风险，构建一套完整的外汇风险估计与管理策略体系。",rubric:{theory:{desc:"准确界定外汇风险三要素（本币、外币、时间）及会计风险、交易风险、经济风险的内涵与影响维度。",score:4},mechanism:{desc:"系统拆解远期锁定、掉期轧平头寸、期货标准化与清算所机制、期权非对称损益（含跨式策略）以及货币互换/利率互换比较优势平分机制。",score:8},practice:{desc:"结合交易风险估计两步骤（净现金流头寸、标准差与相关系数）、内部经营保值法（选币、平衡、提前拖延、价格调整、一篮子保值）及BSI法说明企业实务操作。",score:6},conclusion:{desc:"总结遵循“识别—衡量—选择—实施—监督调整”五步程序开展理性套期保值的原则。",score:2}},sampleAnswer:`一、外汇风险界定与分类（4分）：外汇风险由本币、外币和时间三要素构成，分为影响合并财务报表的会计风险（折算风险）、影响实际外币结算的交易风险以及影响企业未来现金流量与长期价值的经济风险。
二、衍生工具运作机制对比（8分）：1. 远期外汇交易以合约锁定未来汇率，但缺乏流动性；2. 掉期交易将同币种、反向、等额、不同交割日的交易结合，专门用于轧平头寸保值；3. 外汇期货实行场内标准化合约与清算所中央对手方制度，消除信用风险；4. 外汇期权赋予买方履约选择权，在锁定最大损失的同时保留有利汇率波动收益，还可通过多头跨式策略捕捉双向剧烈波动；5. 货币互换包含期初本金互换、期中利息互换和期末本金换回，而利率互换不交换本金仅交换利息，二者均利用比较优势显著降低筹资成本并规避风险。
三、企业风险估计与实务防范（6分）：企业首先应计量各币种净现金流头寸，并估计汇率标准差及货币间相关系数（注意相关性随时间变化）。在管理措施上，优先采用本币计价、出口选硬币进口选软币、平衡法（匹配反向现金流）、提前或拖延收付、软币加价/硬币压价或一篮子货币保值；同时可运用BSI法（借外汇—即期换本币—本币投资，需比较利差成本与汇率风险收益）及远期/期权组合对冲。
四、管理程序结论（2分）：企业应严格遵循“风险识别—风险衡量—方法选择—管理实施—监督与调整”五步闭环程序，立足主业开展套期保值而非盲目投机。`},{id:5,chapterId:5,chapterRange:"第五章",topicCategory:"monetary-policy",title:"国际储备的适度规模管理、结构优化与我国外汇储备管理实践",totalPoints:20,question:"试结合特里芬难题与国际清偿力概念，分析国际储备规模管理的必要性与主要适度规模测算方法，并论述如何遵循“三性”原则优化外汇储备结构及评价我国外汇储备管理创新实践。",rubric:{theory:{desc:"阐明国际储备三大特征（可得性、流动性、普遍接受性）、四大组成及国际清偿力（自有储备+借入储备）的内涵，指出特里芬难题的启示。",score:4},mechanism:{desc:"解析储备过多（机会成本、升值通胀压力、缩水风险）与过少（支付危机）的两难，并详述经济增长率区间法、相关因素比例法、拇指法则与IMF客观指标的测算机制。",score:8},practice:{desc:"阐述结构管理的安全性、流动性第一与盈利性次之原则、一级/二级/三级资产组合划分，并结合我国外汇储备规模演变、中央汇金、中投公司（CIC）、丝路基金及10+3区域储备库展开论述。",score:6},conclusion:{desc:"总结“管理好现有储备、用好现有储备”的总量与结构协同优化战略。",score:2}},sampleAnswer:`一、概念与清偿力基础（4分）：国际储备由黄金、外汇储备、IMF储备头寸和SDR组成，具备可得性、流动性与普遍接受性；其与借入储备共同构成一国国际清偿力。非储备货币供应国更依赖自有国际储备保障对外支付。特里芬难题揭示了单一主权货币充当储备资产的内在矛盾，凸显多元储备与审慎管理的重要性。
二、适度规模测算机制（8分）：储备过多会带来高昂机会成本、利息损失、本币升值与货币政策对冲压力；储备过少则易爆发支付危机。主要测算方法包括：（1）经济增长率区间法（在最高清偿力上限与最低机会成本下限间寻找合理区间）；（2）相关因素比例法（加总3个月进口额25%、3.5-4个月外债还本付息、FDI利润汇出5%-10%、平准基金5%-10%及特殊需要10%）；（3）拇指法则（满足3-4个月进口即25%-30%比率）；（4）IMF储备不足客观指标（高利率、强化管制、持续汇率不稳等）。
三、结构优化与我国实践（6分）：结构管理坚持安全性、流动性优先于盈利性，币种结构需匹配贸易支付与市场干预需求并实行分散化；资产期限上划分为一级（现金与短期国库券）、二级（定存与1-5年中债）和三级（长期投资）储备。我国坚持“安全、流动、保值增值”原则，非美元货币配置比例高于全球平均；同时设立中央汇金（2003年）与中投公司（2007年，形成汇金、中投海外、中投国际三驾马车），通过委托贷款、丝路基金、亚投行及参与10+3区域外汇储备库实现战略性多元化运用。
四、政策结论（2分）：我国外汇储备规模庞大，应坚持总量适度控制与结构多元配置并重，切实做到“管理好现有储备、用好现有储备”。`},{id:6,chapterId:6,chapterRange:"第六、七、八章",topicCategory:"financial-regulation",title:"国际资本流动、金融创新风险放大与国际货币体系演进反思",totalPoints:20,question:"试结合国际资本流动引发金融危机的三阶段过程与投机性冲击的立体投机策略，剖析2007—2008年美国次贷危机中金融创新（MBS、CDO、CDS）如何放大系统性风险，并从国际货币体系演进及最优货币区缺陷视角提出防范国际金融危机的治理思路。",rubric:{theory:{desc:"阐明国际资本流动（长短期分类与热钱特征）及金融危机的四类表现形式，梳理国际货币体系从金本位、布雷顿森林体系到牙买加体系的演进脉络。",score:4},mechanism:{desc:"解析资本流入—内外失衡—资本倒转三阶段机制与汇市/利率互换/股市联动立体投机策略，并拆解次级贷款经MBS、CDO多层证券化及CDS传染放大的链条。",score:8},practice:{desc:"对比亚洲金融危机、美国次贷危机与欧洲债务危机（含欧元区不对称冲击与财政搭便车缺陷），并结合中国平安“富通”案例分析海外金融投资风险。",score:6},conclusion:{desc:"总结服务实体经济、协调金融监管与金融创新、加强外债与跨境资本监测的系统性防线。",score:2}},sampleAnswer:`一、资本流动与货币体系背景（4分）：国际资本流动以使用权转让为特征，其中期限一年以内的投机性资本（热钱）追逐短期暴利、无固定领域且移动迅捷。从国际货币体系演进看，金本位制因黄金存量不足与紧缩倾向瓦解，布雷顿森林体系因特里芬难题崩溃，牙买加体系下多元浮动汇率与资本高频流动使金融危机更具传染性。
二、危机传导与金融创新放大机制（8分）：1. 资本流动引发危机历经资本大举流入、内外经济失衡及资本突然倒转三阶段；对冲基金常利用现货抛售本币、购买利率互换合约获利于央行加息护盘、同时借股抛空与做空股指期货构成立体投机冲击。2. 次贷危机中，放贷机构将低信用房贷打包成MBS并经CDO甚至CDO²多层分层证券化，叠加评级虚高与CDS信用违约掉期链条，使风险极度隐蔽并在放贷机构—投行—保险机构（AIG）—对冲基金间剧烈传染，最终在雷曼破产后引爆美元LIBOR飙升与全球股市危机。
三、危机比较与区域货币教训（6分）：亚洲金融危机暴露了开放过快与短期外债错配风险；欧债危机（希腊首发）则凸显了货币区丧失独立货币政策、无法用汇率应对不对称冲击及财政“搭便车”等深层缺陷；而中国平安投资富通巨亏228亿元案例也警示企业海外投资须严控仓位与东道国法律政治风险。
四、政策结论（2分）：我国应坚守金融服务实体经济本源，保持金融监管与金融创新协调发展，强化外债四大指标（债务率、负债率、偿债率、短期债务比）及跨境热钱监测，筑牢国家金融安全屏障。`}],An=o.lazy(()=>Qe(()=>import("./MockExamCanvas-BS_AZ8GD.js"),__vite__mapDeps([0,1])).then(t=>({default:t.MockExamCanvas}))),Rn=o.lazy(()=>Qe(()=>import("./PracticeCanvas-BImPzCw1.js"),__vite__mapDeps([2,1])).then(t=>({default:t.PracticeCanvas}))),Bn=o.lazy(()=>Qe(()=>import("./SyncModal-8daRaZzB.js"),__vite__mapDeps([3,1,4])).then(t=>({default:t.SyncModal})));function $n(){const{state:t,toggleMemorized:r,toggleStarred:p,toggleHomeworkCompleted:y,toggleTermMemorized:m,toggleTermStarred:I,toggleChoiceMemorized:l,toggleChoiceStarred:_,toggleTfMemorized:S,toggleTfStarred:E,toggleFillMemorized:f,toggleFillStarred:P,toggleShortMemorized:D,toggleShortStarred:B,toggleEssayMemorized:N,toggleEssayStarred:q,addExamRecord:K,importState:L}=Nn(),u=o.useMemo(()=>{try{const a=localStorage.getItem("if_nav_state");if(a)return JSON.parse(a)}catch{}return{}},[]),[i,c]=o.useState(u.currentMode||"recitation"),[n,s]=o.useState(u.selectedChapterId??null),[h,d]=o.useState(""),[w,x]=o.useState("all"),[C,R]=o.useState("all"),[F,X]=o.useState(u.practiceTab||"terms"),[W,z]=o.useState(u.recitationIndex||0),[T,g]=o.useState(u.homeworkIndex||0),[j,$]=o.useState(u.practiceTermIndex||0),[Z,k]=o.useState(u.practiceChoiceIndex||0),[v,V]=o.useState(u.practiceTfIndex||0),[te,he]=o.useState(u.practiceFillIndex||0),[ie,Ce]=o.useState(u.practiceShortIndex||0),[re,ae]=o.useState(u.practiceEssayIndex||0);o.useEffect(()=>{try{localStorage.setItem("if_nav_state",JSON.stringify({currentMode:i,selectedChapterId:n,practiceTab:F,recitationIndex:W,homeworkIndex:T,practiceTermIndex:j,practiceChoiceIndex:Z,practiceTfIndex:v,practiceFillIndex:te,practiceShortIndex:ie,practiceEssayIndex:re}))}catch{}},[i,n,F,W,T,j,Z,v,te,ie,re]);const[ke,Fe]=o.useState(!1),[me,ge]=o.useState(!1),[ue,qe]=o.useState(()=>typeof window<"u"?window.innerWidth<768:!1);o.useEffect(()=>{const a=()=>qe(window.innerWidth<768);return window.addEventListener("resize",a),()=>window.removeEventListener("resize",a)},[]);const[le,xe]=o.useState(!1),[Ae,He]=o.useState(()=>{try{return localStorage.getItem("if_left_sidebar_collapsed")==="true"}catch{return!1}}),[Re,Se]=o.useState(()=>{try{return localStorage.getItem("if_right_sidebar_collapsed")==="true"}catch{return!1}}),[ce,Ge]=o.useState(()=>{try{return localStorage.getItem("if_paper_theme")||"ivory"}catch{return"ivory"}}),[b,A]=o.useState(()=>{try{return localStorage.getItem("if_font_theme")||"system"}catch{return"system"}}),[Q,U]=o.useState(()=>{try{const a=Number(localStorage.getItem("if_font_size"));if(Number.isFinite(a)&&a>=lt&&a<=ct)return a}catch{}return gt}),J=o.useCallback(a=>{Ge(a);try{localStorage.setItem("if_paper_theme",a)}catch{}},[]),Y=o.useCallback(a=>{A(a);try{localStorage.setItem("if_font_theme",a)}catch{}},[]),O=o.useCallback(a=>{const M=Math.min(ct,Math.max(lt,Math.round(a)));U(M);try{localStorage.setItem("if_font_size",String(M))}catch{}},[]);o.useEffect(()=>{if(!le)return;const a=M=>{M.key==="Escape"&&xe(!1)};return window.addEventListener("keydown",a),()=>window.removeEventListener("keydown",a)},[le]);const ne=o.useCallback(()=>{He(a=>{const M=!a;try{localStorage.setItem("if_left_sidebar_collapsed",String(M))}catch{}return M})},[]),Be=o.useCallback(()=>{Se(a=>{const M=!a;try{localStorage.setItem("if_right_sidebar_collapsed",String(M))}catch{}return M})},[]),de=o.useMemo(()=>be.filter(a=>{if(n&&a.chapterId!==n)return!1;if(h.trim()){const M=h.toLowerCase(),G=a.title.toLowerCase().includes(M),H=a.content.toLowerCase().includes(M);if(!G&&!H)return!1}return!(w==="memorized"&&!t.memorized.includes(a.id)||w==="unmemorized"&&t.memorized.includes(a.id)||w==="starred"&&!t.starred.includes(a.id))}),[n,h,w,t.memorized,t.starred]),Ie=o.useMemo(()=>ye.filter(a=>{if(n&&a.chapterId!==n)return!1;if(h.trim()){const M=h.toLowerCase(),G=a.question.toLowerCase().includes(M),H=a.answer.toLowerCase().includes(M);if(!G&&!H)return!1}return!(C==="completed"&&!t.homeworkCompleted.includes(a.id)||C==="uncompleted"&&t.homeworkCompleted.includes(a.id)||C==="starred"&&!t.starred.includes(a.id))}),[n,h,C,t.homeworkCompleted,t.starred]),we=o.useMemo(()=>be.filter(a=>!n||a.chapterId===n),[n]),St=we.length,wt=o.useMemo(()=>we.filter(a=>t.memorized.includes(a.id)).length,[we,t.memorized]),Tt=o.useMemo(()=>we.filter(a=>t.starred.includes(a.id)).length,[we,t.starred]),Te=o.useMemo(()=>ye.filter(a=>!n||a.chapterId===n),[n]),vt=Te.length,Mt=o.useMemo(()=>Te.filter(a=>t.homeworkCompleted.includes(a.id)).length,[Te,t.homeworkCompleted]),Pt=o.useMemo(()=>Te.filter(a=>t.starred.includes(a.id)).length,[Te,t.starred]),Dt=o.useCallback(a=>{x(a),z(0)},[]),jt=o.useCallback(a=>{R(a),g(0)},[]),$e=o.useCallback(a=>{s(a),z(0),g(0)},[]),Et=o.useCallback(a=>{const M=de.findIndex(H=>H.id===a);if(M!==-1){z(M);return}const G=be.findIndex(H=>H.id===a);if(G!==-1){const H=be[G];n&&H.chapterId!==n&&s(null),w!=="all"&&x("all"),h.trim()&&d(""),z(G)}},[de,n,w,h]),Nt=o.useCallback(a=>{const M=Ie.findIndex(H=>H.id===a);if(M!==-1){g(M);return}const G=ye.findIndex(H=>H.id===a);if(G!==-1){const H=ye[G];n&&H.chapterId!==n&&s(null),C!=="all"&&R("all"),h.trim()&&d(""),g(G)}},[Ie,n,C,h]),Ft=o.useCallback((a,M)=>{c("recitation"),s(a),x("all"),d("");const H=be.filter(Je=>Je.chapterId===a).findIndex(Je=>Je.sectionId===M);z(H!==-1?H:0)},[]),At=o.useCallback(a=>{c("practice"),X("terms");const M=_e.findIndex(G=>G.id===a);M!==-1&&$(M)},[]),Oe=Math.min(Math.max(0,W),Math.max(0,de.length-1)),ze=Math.min(Math.max(0,T),Math.max(0,Ie.length-1)),ee=de[Oe],se=Ie[ze],fe=_e[j]||_e[0],Rt=o.useMemo(()=>{if(i==="recitation"&&ee)return`${ee.title}
${ee.content}`;if(i==="homework"&&se)return`${se.question}
${se.answer}`;if(i==="practice"){if(F==="terms"&&fe)return`${fe.term}
${fe.definition}`;if(F==="fill"&&Me[te])return Me[te].stem;if(F==="choice"&&Pe[Z])return Pe[Z].stem;if(F==="truefalse"&&De[v])return De[v].statement;if(F==="short"&&je[ie])return je[ie].question;if(F==="essay"&&Ee[re])return Ee[re].question}return""},[i,ee,se,F,fe,te,Z,v,ie,re]);o.useEffect(()=>{if(typeof window>"u")return;const a=new URLSearchParams(window.location.search),M=a.get("account"),G=a.get("sync")==="pull";M&&(Ne.setAccount(M),G&&Ne.pullFromCloud().then(H=>{H.ok&&H.found&&H.state&&L(H.state)}))},[L]);const tt={currentMode:i==="mock-exam"?"exam":i,recitationQuestions:be,currentRecitationQuestionId:(ee==null?void 0:ee.id)||1,onSelectRecitationQuestionId:Et,memorizedList:t.memorized,starredList:t.starred,activeFilter:w,onSelectFilter:x,homeworkQuestions:ye,currentHomeworkQuestionId:(se==null?void 0:se.id)||1,onSelectHomeworkQuestionId:Nt,homeworkCompletedList:t.homeworkCompleted,selectedHomeworkChapter:n,onSelectHomeworkChapter:$e,terminologyList:_e,currentTermId:(fe==null?void 0:fe.id)||1,onSelectTermId:a=>{const M=_e.findIndex(G=>G.id===a);M!==-1&&$(M)},termMemorizedList:t.termMemorized,termStarredList:t.termStarred||[],choiceMemorizedList:t.choiceMemorized||[],choiceStarredList:t.choiceStarred||[],tfMemorizedList:t.tfMemorized||[],tfStarredList:t.tfStarred||[],fillMemorizedList:t.fillMemorized||[],fillStarredList:t.fillStarred||[],shortMemorizedList:t.shortMemorized||[],shortStarredList:t.shortStarred||[],essayMemorizedList:t.essayMemorized||[],essayStarredList:t.essayStarred||[],practiceTab:F,choiceCount:Pe.length,tfCount:De.length,fillCount:Me.length,shortCount:je.length,essayCount:Ee.length,currentChoiceIndex:Z,onSelectChoiceIndex:k,currentTfIndex:v,onSelectTfIndex:V,currentFillIndex:te,onSelectFillIndex:he,currentShortIndex:ie,onSelectShortIndex:Ce,currentEssayIndex:re,onSelectEssayIndex:ae,currentChapterId:i==="homework"?(se==null?void 0:se.chapterId)||1:(ee==null?void 0:ee.chapterId)||1,currentSectionId:ee==null?void 0:ee.sectionId,currentQuestionText:Rt,onSelectSection:Ft,onJumpToPracticeTerm:At,isCollapsed:Re,onToggleCollapse:Be,chapters:Ue};return e.jsxs("div",{"data-paper":ce,"data-font":b,className:"paper-canvas min-h-screen w-full overflow-x-hidden text-slate-800 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200",children:[e.jsx("a",{href:"#main-content",className:"sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-xl focus:text-xs focus:font-bold focus:shadow-lg",children:"跳至主内容"}),e.jsx(yn,{searchQuery:h,onSearchChange:d,onOpenSync:()=>Fe(!0),onToggleMobileMenu:()=>ge(!me),onToggleMobileRightDrawer:()=>xe(a=>!a),isLeftCollapsed:Ae,onToggleLeftCollapsed:ne,isRightCollapsed:Re,onToggleRightCollapsed:Be,paperTheme:ce,onChangePaperTheme:J,fontTheme:b,onChangeFontTheme:Y,fontSize:Q,onChangeFontSize:O,activeMode:i}),e.jsxs("div",{className:"flex-1 w-full flex items-start overflow-hidden",children:[e.jsx(Cn,{currentMode:i,onSelectMode:c,chapters:Ue||[],selectedChapterId:n,onSelectChapter:$e,memorizedList:t.memorized,recitationQuestions:be||[],homeworkCompleted:t.homeworkCompleted,homeworkQuestions:ye||[],className:me?"fixed inset-y-0 left-0 z-[45] flex shadow-2xl":"flex",onCloseMobile:()=>ge(!1),isCollapsed:me?!1:ue||Ae,onToggleCollapse:()=>{ue?ge(a=>!a):ne()},activeQuickFilter:i==="homework"?C==="uncompleted"?"pending":C==="completed"?"done":null:i==="recitation"?w==="unmemorized"?"pending":w==="memorized"?"done":null:null,onQuickFilter:a=>{if(i==="homework"){const M=a==="pending"?"uncompleted":"completed";R(G=>G===M?"all":M),g(0)}else{c("recitation");const M=a==="pending"?"unmemorized":"memorized";x(G=>G===M?"all":M),z(0)}}}),me&&e.jsx("div",{className:"fixed inset-0 bg-slate-900/40 z-[42] md:hidden backdrop-blur-sm",onClick:()=>ge(!1)}),e.jsxs("main",{id:"main-content","data-paper":ce,"data-font":b,style:{"--reader-font-size":`${Q}px`,"--reader-font-scale":String(Q/16)},className:"bg-transparent flex-1 w-full min-w-0 min-h-[calc(100dvh-3.5rem)] sm:h-[calc(100vh-4rem)] overflow-hidden flex flex-col",children:[i==="recitation"&&e.jsx(Mn,{questions:de,currentIndex:Oe,onPrev:()=>z(Math.max(0,Oe-1)),onNext:()=>z(Math.min(Math.max(0,de.length-1),Oe+1)),onJumpToIndex:z,memorizedList:t.memorized,starredList:t.starred,onToggleMemorized:r,onToggleStar:p,activeFilter:w,onSelectFilter:Dt,totalCount:St,memorizedCount:wt,starredCount:Tt,chapters:Ue,selectedChapterId:n,onSelectChapter:$e}),i==="homework"&&e.jsx(Pn,{questions:Ie,currentIndex:ze,onPrev:()=>g(Math.max(0,ze-1)),onNext:()=>g(Math.min(Math.max(0,Ie.length-1),ze+1)),onJumpToIndex:g,completedList:t.homeworkCompleted,onToggleCompleted:y,starredList:t.starred,onToggleStar:p,activeFilter:C,onSelectFilter:jt,totalCount:vt,completedCount:Mt,starredCount:Pt,chapters:Ue,selectedChapterId:n,onSelectChapter:$e}),i==="practice"&&e.jsx(o.Suspense,{fallback:e.jsx("div",{className:"flex-1 flex items-center justify-center text-sm text-slate-500 dark:text-slate-400",children:"加载中…"}),children:e.jsx(Rn,{terms:_e,currentTermIndex:j,onJumpToTermIndex:$,singleChoices:Pe,currentChoiceIndex:Z,onJumpToChoiceIndex:k,trueFalse:De,currentTfIndex:v,onJumpToTfIndex:V,fillIns:Me,currentFillIndex:te,onJumpToFillIndex:he,shortAnswers:je,currentShortIndex:ie,onJumpToShortIndex:Ce,essays:Ee,currentEssayIndex:re,onJumpToEssayIndex:ae,termMemorized:t.termMemorized,onToggleTermMemorized:m,termStarred:t.termStarred||[],onToggleTermStarred:I,choiceMemorized:t.choiceMemorized||[],onToggleChoiceMemorized:l,choiceStarred:t.choiceStarred||[],onToggleChoiceStarred:_,tfMemorized:t.tfMemorized||[],onToggleTfMemorized:S,tfStarred:t.tfStarred||[],onToggleTfStarred:E,fillMemorized:t.fillMemorized||[],onToggleFillMemorized:f,fillStarred:t.fillStarred||[],onToggleFillStarred:P,shortMemorized:t.shortMemorized||[],onToggleShortMemorized:D,shortStarred:t.shortStarred||[],onToggleShortStarred:B,essayMemorized:t.essayMemorized||[],onToggleEssayMemorized:N,essayStarred:t.essayStarred||[],onToggleEssayStarred:q,activePracticeTab:F,onPracticeTabChange:X,searchQuery:h})}),i==="mock-exam"&&e.jsx(o.Suspense,{fallback:e.jsx("div",{className:"flex-1 flex items-center justify-center text-sm text-slate-500 dark:text-slate-400",children:"加载中…"}),children:e.jsx(An,{termsBank:_e,fillInsBank:Me,singleChoicesBank:Pe,trueFalseBank:De,shortAnswersBank:je,essaysBank:Ee,onFinishExam:K})})]}),e.jsx(dt,{...tt,className:"hidden lg:flex"}),le&&e.jsxs("div",{className:"fixed inset-0 z-[45] lg:hidden flex justify-end",children:[e.jsx("div",{className:"fixed inset-0 z-[42] bg-slate-900/40 backdrop-blur-sm",onClick:()=>xe(!1),"aria-hidden":"true"}),e.jsx("div",{role:"dialog","aria-modal":"true","aria-label":"题号矩阵与大纲",className:"relative z-[45] h-full max-w-full bg-white dark:bg-slate-900 shadow-2xl overscroll-contain flex",children:e.jsx(dt,{...tt,isCollapsed:!1,onToggleCollapse:()=>xe(!1),className:"flex h-full"})})]})]}),e.jsx(o.Suspense,{fallback:ke?e.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm text-sm text-white",children:"加载中…"}):null,children:e.jsx(Bn,{isOpen:ke,onClose:()=>Fe(!1),state:t,onImportState:L})})]})}fn.createRoot(document.getElementById("root")).render(e.jsx(pe.StrictMode,{children:e.jsx($n,{})}));export{yt as C,Gn as E,Un as F,et as M,Hn as S,Ln as T,Kn as a,qn as b,Ue as c,e as j,Ne as s,kt as u};
