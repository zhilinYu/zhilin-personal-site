var d1=Object.defineProperty;var h1=(o,e,i)=>e in o?d1(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var gh=(o,e,i)=>h1(o,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();function zx(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var vh={exports:{}},ml={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var M_;function p1(){if(M_)return ml;M_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,f){var d=null;if(f!==void 0&&(d=""+f),l.key!==void 0&&(d=""+l.key),"key"in l){f={};for(var h in l)h!=="key"&&(f[h]=l[h])}else f=l;return l=f.ref,{$$typeof:o,type:s,key:d,ref:l!==void 0?l:null,props:f}}return ml.Fragment=e,ml.jsx=i,ml.jsxs=i,ml}var E_;function m1(){return E_||(E_=1,vh.exports=p1()),vh.exports}var U=m1(),_h={exports:{}},ve={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var b_;function g1(){if(b_)return ve;b_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),E=Symbol.iterator;function b(L){return L===null||typeof L!="object"?null:(L=E&&L[E]||L["@@iterator"],typeof L=="function"?L:null)}var D={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,y={};function A(L,Q,xt){this.props=L,this.context=Q,this.refs=y,this.updater=xt||D}A.prototype.isReactComponent={},A.prototype.setState=function(L,Q){if(typeof L!="object"&&typeof L!="function"&&L!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,L,Q,"setState")},A.prototype.forceUpdate=function(L){this.updater.enqueueForceUpdate(this,L,"forceUpdate")};function P(){}P.prototype=A.prototype;function w(L,Q,xt){this.props=L,this.context=Q,this.refs=y,this.updater=xt||D}var I=w.prototype=new P;I.constructor=w,S(I,A.prototype),I.isPureReactComponent=!0;var O=Array.isArray;function M(){}var R={H:null,A:null,T:null,S:null},V=Object.prototype.hasOwnProperty;function H(L,Q,xt){var Tt=xt.ref;return{$$typeof:o,type:L,key:Q,ref:Tt!==void 0?Tt:null,props:xt}}function W(L,Q){return H(L.type,Q,L.props)}function Z(L){return typeof L=="object"&&L!==null&&L.$$typeof===o}function ct(L){var Q={"=":"=0",":":"=2"};return"$"+L.replace(/[=:]/g,function(xt){return Q[xt]})}var X=/\/+/g;function tt(L,Q){return typeof L=="object"&&L!==null&&L.key!=null?ct(""+L.key):Q.toString(36)}function B(L){switch(L.status){case"fulfilled":return L.value;case"rejected":throw L.reason;default:switch(typeof L.status=="string"?L.then(M,M):(L.status="pending",L.then(function(Q){L.status==="pending"&&(L.status="fulfilled",L.value=Q)},function(Q){L.status==="pending"&&(L.status="rejected",L.reason=Q)})),L.status){case"fulfilled":return L.value;case"rejected":throw L.reason}}throw L}function G(L,Q,xt,Tt,At){var Ot=typeof L;(Ot==="undefined"||Ot==="boolean")&&(L=null);var Wt=!1;if(L===null)Wt=!0;else switch(Ot){case"bigint":case"string":case"number":Wt=!0;break;case"object":switch(L.$$typeof){case o:case e:Wt=!0;break;case x:return Wt=L._init,G(Wt(L._payload),Q,xt,Tt,At)}}if(Wt)return At=At(L),Wt=Tt===""?"."+tt(L,0):Tt,O(At)?(xt="",Wt!=null&&(xt=Wt.replace(X,"$&/")+"/"),G(At,Q,xt,"",function(wt){return wt})):At!=null&&(Z(At)&&(At=W(At,xt+(At.key==null||L&&L.key===At.key?"":(""+At.key).replace(X,"$&/")+"/")+Wt)),Q.push(At)),1;Wt=0;var nt=Tt===""?".":Tt+":";if(O(L))for(var ht=0;ht<L.length;ht++)Tt=L[ht],Ot=nt+tt(Tt,ht),Wt+=G(Tt,Q,xt,Ot,At);else if(ht=b(L),typeof ht=="function")for(L=ht.call(L),ht=0;!(Tt=L.next()).done;)Tt=Tt.value,Ot=nt+tt(Tt,ht++),Wt+=G(Tt,Q,xt,Ot,At);else if(Ot==="object"){if(typeof L.then=="function")return G(B(L),Q,xt,Tt,At);throw Q=String(L),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(L).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.")}return Wt}function ut(L,Q,xt){if(L==null)return L;var Tt=[],At=0;return G(L,Tt,"","",function(Ot){return Q.call(xt,Ot,At++)}),Tt}function et(L){if(L._status===-1){var Q=L._result,xt=Q();xt.then(function(Tt){(L._status===0||L._status===-1)&&(L._status=1,L._result=Tt,xt.status===void 0&&(xt.status="fulfilled",xt.value=Tt))},function(Tt){(L._status===0||L._status===-1)&&(L._status=2,L._result=Tt,xt.status===void 0&&(xt.status="rejected",xt.reason=Tt))}),L._status===-1&&(L._status=0,L._result=xt)}if(L._status===1)return L._result.default;throw L._result}var ft=typeof reportError=="function"?reportError:function(L){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof L=="object"&&L!==null&&typeof L.message=="string"?String(L.message):String(L),error:L});if(!window.dispatchEvent(Q))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",L);return}console.error(L)};function vt(L){var Q=R.T,xt={};xt.types=Q!==null?Q.types:null,R.T=xt;try{var Tt=L(),At=R.S;At!==null&&At(xt,Tt),typeof Tt=="object"&&Tt!==null&&typeof Tt.then=="function"&&Tt.then(M,ft)}catch(Ot){ft(Ot)}finally{Q!==null&&xt.types!==null&&(Q.types=xt.types),R.T=Q}}function Ft(L){var Q=R.T;if(Q!==null){var xt=Q.types;xt===null?Q.types=[L]:xt.indexOf(L)===-1&&xt.push(L)}else vt(Ft.bind(null,L))}var se={map:ut,forEach:function(L,Q,xt){ut(L,function(){Q.apply(this,arguments)},xt)},count:function(L){var Q=0;return ut(L,function(){Q++}),Q},toArray:function(L){return ut(L,function(Q){return Q})||[]},only:function(L){if(!Z(L))throw Error("React.Children.only expected to receive a single React element child.");return L}};return ve.Activity=v,ve.Children=se,ve.Component=A,ve.Fragment=i,ve.Profiler=l,ve.PureComponent=w,ve.StrictMode=s,ve.Suspense=m,ve.ViewTransition=_,ve.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=R,ve.__COMPILER_RUNTIME={__proto__:null,c:function(L){return R.H.useMemoCache(L)}},ve.addTransitionType=Ft,ve.cache=function(L){return function(){return L.apply(null,arguments)}},ve.cacheSignal=function(){return null},ve.cloneElement=function(L,Q,xt){if(L==null)throw Error("The argument must be a React element, but you passed "+L+".");var Tt=S({},L.props),At=L.key;if(Q!=null)for(Ot in Q.key!==void 0&&(At=""+Q.key),Q)!V.call(Q,Ot)||Ot==="key"||Ot==="__self"||Ot==="__source"||Ot==="ref"&&Q.ref===void 0||(Tt[Ot]=Q[Ot]);var Ot=arguments.length-2;if(Ot===1)Tt.children=xt;else if(1<Ot){for(var Wt=Array(Ot),nt=0;nt<Ot;nt++)Wt[nt]=arguments[nt+2];Tt.children=Wt}return H(L.type,At,Tt)},ve.createContext=function(L){return L={$$typeof:d,_currentValue:L,_currentValue2:L,_threadCount:0,Provider:null,Consumer:null},L.Provider=L,L.Consumer={$$typeof:f,_context:L},L},ve.createElement=function(L,Q,xt){var Tt,At={},Ot=null;if(Q!=null)for(Tt in Q.key!==void 0&&(Ot=""+Q.key),Q)V.call(Q,Tt)&&Tt!=="key"&&Tt!=="__self"&&Tt!=="__source"&&(At[Tt]=Q[Tt]);var Wt=arguments.length-2;if(Wt===1)At.children=xt;else if(1<Wt){for(var nt=Array(Wt),ht=0;ht<Wt;ht++)nt[ht]=arguments[ht+2];At.children=nt}if(L&&L.defaultProps)for(Tt in Wt=L.defaultProps,Wt)At[Tt]===void 0&&(At[Tt]=Wt[Tt]);return H(L,Ot,At)},ve.createRef=function(){return{current:null}},ve.forwardRef=function(L){return{$$typeof:h,render:L}},ve.isValidElement=Z,ve.lazy=function(L){return{$$typeof:x,_payload:{_status:-1,_result:L},_init:et}},ve.memo=function(L,Q){return{$$typeof:p,type:L,compare:Q===void 0?null:Q}},ve.startTransition=vt,ve.unstable_useCacheRefresh=function(){return R.H.useCacheRefresh()},ve.use=function(L){return R.H.use(L)},ve.useActionState=function(L,Q,xt){return R.H.useActionState(L,Q,xt)},ve.useCallback=function(L,Q){return R.H.useCallback(L,Q)},ve.useContext=function(L){return R.H.useContext(L)},ve.useDebugValue=function(){},ve.useDeferredValue=function(L,Q){return R.H.useDeferredValue(L,Q)},ve.useEffect=function(L,Q){return R.H.useEffect(L,Q)},ve.useEffectEvent=function(L){return R.H.useEffectEvent(L)},ve.useId=function(){return R.H.useId()},ve.useImperativeHandle=function(L,Q,xt){return R.H.useImperativeHandle(L,Q,xt)},ve.useInsertionEffect=function(L,Q){return R.H.useInsertionEffect(L,Q)},ve.useLayoutEffect=function(L,Q){return R.H.useLayoutEffect(L,Q)},ve.useMemo=function(L,Q){return R.H.useMemo(L,Q)},ve.useOptimistic=function(L,Q){return R.H.useOptimistic(L,Q)},ve.useReducer=function(L,Q,xt){return R.H.useReducer(L,Q,xt)},ve.useRef=function(L){return R.H.useRef(L)},ve.useState=function(L){return R.H.useState(L)},ve.useSyncExternalStore=function(L,Q,xt){return R.H.useSyncExternalStore(L,Q,xt)},ve.useTransition=function(){return R.H.useTransition()},ve.version="19.3.1",ve}var T_;function qp(){return T_||(T_=1,_h.exports=g1()),_h.exports}var Kt=qp();const v1=zx(Kt);var xh={exports:{}},gl={},Sh={exports:{}},yh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var A_;function _1(){return A_||(A_=1,(function(o){function e(B,G){var ut=B.length;B.push(G);t:for(;0<ut;){var et=ut-1>>>1,ft=B[et];if(0<l(ft,G))B[et]=G,B[ut]=ft,ut=et;else break t}}function i(B){return B.length===0?null:B[0]}function s(B){if(B.length===0)return null;var G=B[0],ut=B.pop();if(ut!==G){B[0]=ut;t:for(var et=0,ft=B.length,vt=ft>>>1;et<vt;){var Ft=2*(et+1)-1,se=B[Ft],L=Ft+1,Q=B[L];if(0>l(se,ut))L<ft&&0>l(Q,se)?(B[et]=Q,B[L]=ut,et=L):(B[et]=se,B[Ft]=ut,et=Ft);else if(L<ft&&0>l(Q,ut))B[et]=Q,B[L]=ut,et=L;else break t}}return G}function l(B,G){var ut=B.sortIndex-G.sortIndex;return ut!==0?ut:B.id-G.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var m=[],p=[],x=1,v=null,_=3,E=!1,b=!1,D=!1,S=!1,y=typeof setTimeout=="function"?setTimeout:null,A=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function w(B){for(var G=i(p);G!==null;){if(G.callback===null)s(p);else if(G.startTime<=B)s(p),G.sortIndex=G.expirationTime,e(m,G);else break;G=i(p)}}function I(B){if(D=!1,w(B),!b)if(i(m)!==null)b=!0,O||(O=!0,Z());else{var G=i(p);G!==null&&tt(I,G.startTime-B)}}var O=!1,M=-1,R=5,V=-1;function H(){return S?!0:!(o.unstable_now()-V<R)}function W(){if(S=!1,O){var B=o.unstable_now();V=B;var G=!0;try{t:{b=!1,D&&(D=!1,A(M),M=-1),E=!0;var ut=_;try{e:{for(w(B),v=i(m);v!==null&&!(v.expirationTime>B&&H());){var et=v.callback;if(typeof et=="function"){v.callback=null,_=v.priorityLevel;var ft=et(v.expirationTime<=B);if(B=o.unstable_now(),typeof ft=="function"){v.callback=ft,w(B),G=!0;break e}v===i(m)&&s(m),w(B)}else s(m);v=i(m)}if(v!==null)G=!0;else{var vt=i(p);vt!==null&&tt(I,vt.startTime-B),G=!1}}break t}finally{v=null,_=ut,E=!1}G=void 0}}finally{G?Z():O=!1}}}var Z;if(typeof P=="function")Z=function(){P(W)};else if(typeof MessageChannel<"u"){var ct=new MessageChannel,X=ct.port2;ct.port1.onmessage=W,Z=function(){X.postMessage(null)}}else Z=function(){y(W,0)};function tt(B,G){M=y(function(){B(o.unstable_now())},G)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(B){B.callback=null},o.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<B?Math.floor(1e3/B):5},o.unstable_getCurrentPriorityLevel=function(){return _},o.unstable_next=function(B){switch(_){case 1:case 2:case 3:var G=3;break;default:G=_}var ut=_;_=G;try{return B()}finally{_=ut}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(B,G){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var ut=_;_=B;try{return G()}finally{_=ut}},o.unstable_scheduleCallback=function(B,G,ut){var et=o.unstable_now();switch(typeof ut=="object"&&ut!==null?(ut=ut.delay,ut=typeof ut=="number"&&0<ut?et+ut:et):ut=et,B){case 1:var ft=-1;break;case 2:ft=250;break;case 5:ft=1073741823;break;case 4:ft=1e4;break;default:ft=5e3}return ft=ut+ft,B={id:x++,callback:G,priorityLevel:B,startTime:ut,expirationTime:ft,sortIndex:-1},ut>et?(B.sortIndex=ut,e(p,B),i(m)===null&&B===i(p)&&(D?(A(M),M=-1):D=!0,tt(I,ut-et))):(B.sortIndex=ft,e(m,B),b||E||(b=!0,O||(O=!0,Z()))),B},o.unstable_shouldYield=H,o.unstable_wrapCallback=function(B){var G=_;return function(){var ut=_;_=G;try{return B.apply(this,arguments)}finally{_=ut}}}})(yh)),yh}var w_;function x1(){return w_||(w_=1,Sh.exports=_1()),Sh.exports}var Mh={exports:{}},kn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var R_;function S1(){if(R_)return kn;R_=1;var o=qp();function e(x){var v="https://react.dev/errors/"+x;if(1<arguments.length){v+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)v+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+x+"; visit "+v+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(x,v,_){var E=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:E==null?null:E===d?d:""+E,children:x,containerInfo:v,implementation:_}}var m=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(x,v){if(x==="font")return"";if(typeof v=="string")return v==="use-credentials"?v:""}return kn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,kn.browser=function(x){return{$$typeof:f,_reason:x}},kn.createPortal=function(x,v){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!v||v.nodeType!==1&&v.nodeType!==9&&v.nodeType!==11)throw Error(e(299));return h(x,v,null,_)},kn.flushSync=function(x){var v=m.T,_=s.p;try{if(m.T=null,s.p=2,x)return x()}finally{m.T=v,s.p=_,s.d.f()}},kn.preconnect=function(x,v){typeof x=="string"&&(v?(v=v.crossOrigin,v=typeof v=="string"?v==="use-credentials"?v:"":void 0):v=null,s.d.C(x,v))},kn.prefetchDNS=function(x){typeof x=="string"&&s.d.D(x)},kn.preinit=function(x,v){if(typeof x=="string"&&v&&typeof v.as=="string"){var _=v.as,E=p(_,v.crossOrigin),b=typeof v.integrity=="string"?v.integrity:void 0,D=typeof v.fetchPriority=="string"?v.fetchPriority:void 0;_==="style"?s.d.S(x,typeof v.precedence=="string"?v.precedence:void 0,{crossOrigin:E,integrity:b,fetchPriority:D}):_==="script"&&s.d.X(x,{crossOrigin:E,integrity:b,fetchPriority:D,nonce:typeof v.nonce=="string"?v.nonce:void 0})}},kn.preinitModule=function(x,v){if(typeof x=="string")if(typeof v=="object"&&v!==null){if(v.as==null||v.as==="script"){var _=p(v.as,v.crossOrigin);s.d.M(x,{crossOrigin:_,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}}else v==null&&s.d.M(x)},kn.preload=function(x,v){if(typeof x=="string"&&typeof v=="object"&&v!==null&&typeof v.as=="string"){var _=v.as,E=p(_,v.crossOrigin);s.d.L(x,_,{crossOrigin:E,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,type:typeof v.type=="string"?v.type:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0,referrerPolicy:typeof v.referrerPolicy=="string"?v.referrerPolicy:void 0,imageSrcSet:typeof v.imageSrcSet=="string"?v.imageSrcSet:void 0,imageSizes:typeof v.imageSizes=="string"?v.imageSizes:void 0,media:typeof v.media=="string"?v.media:void 0})}},kn.preloadModule=function(x,v){if(typeof x=="string")if(v){var _=p(v.as,v.crossOrigin);s.d.m(x,{as:typeof v.as=="string"&&v.as!=="script"?v.as:void 0,crossOrigin:_,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}else s.d.m(x)},kn.requestFormReset=function(x){s.d.r(x)},kn.unstable_batchedUpdates=function(x,v){return x(v)},kn.useFormState=function(x,v,_){return m.H.useFormState(x,v,_)},kn.useFormStatus=function(){return m.H.useHostTransitionStatus()},kn.version="19.3.1",kn}var C_;function y1(){if(C_)return Mh.exports;C_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Mh.exports=S1(),Mh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var N_;function M1(){if(N_)return gl;N_=1;var o=x1(),e=qp(),i=y1();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(f(t)!==t)throw Error(s(188))}function p(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var c=a.return;if(c===null)break;var u=c.alternate;if(u===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===a)return m(c),t;if(u===r)return m(c),n;u=u.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=u;else{for(var g=!1,C=c.child;C;){if(C===a){g=!0,a=c,r=u;break}if(C===r){g=!0,r=c,a=u;break}C=C.sibling}if(!g){for(C=u.child;C;){if(C===a){g=!0,a=u,r=c;break}if(C===r){g=!0,r=u,a=c;break}C=C.sibling}if(!g)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function x(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=x(t),n!==null)return n;t=t.sibling}return null}function v(t,n,a,r,c,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,c,u)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&v(t.child,n,a,r,c,u))return!0;t=t.sibling}return!1}function _(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function E(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function b(t){var n=[null,null],a=_(t);return a===null||D(n,t,a.child,{foundSelf:!1}),n}function D(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&D(t,n,a.child,r))return!0;a=a.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,A=null;function P(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function w(t,n,a){return t===a?(A=t,!1):t===n?(A!==null&&(y=t),!0):!1}function I(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function O(t,n,a){for(var r=0,c=t;c;c=a(c))r++;c=0;for(var u=n;u;u=a(u))c++;for(;0<r-c;)t=a(t),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var M=Object.assign,R=Symbol.for("react.element"),V=Symbol.for("react.transitional.element"),H=Symbol.for("react.portal"),W=Symbol.for("react.fragment"),Z=Symbol.for("react.strict_mode"),ct=Symbol.for("react.profiler"),X=Symbol.for("react.consumer"),tt=Symbol.for("react.context"),B=Symbol.for("react.forward_ref"),G=Symbol.for("react.suspense"),ut=Symbol.for("react.suspense_list"),et=Symbol.for("react.memo"),ft=Symbol.for("react.lazy"),vt=Symbol.for("react.activity"),Ft=Symbol.for("react.legacy_hidden"),se=Symbol.for("react.memo_cache_sentinel"),L=Symbol.for("react.view_transition"),Q=Symbol.for("react.recoverable"),xt=Symbol.iterator;function Tt(t){return t===null||typeof t!="object"?null:(t=xt&&t[xt]||t["@@iterator"],typeof t=="function"?t:null)}var At=Symbol.for("react.client.reference");function Ot(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===At?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case W:return"Fragment";case ct:return"Profiler";case Z:return"StrictMode";case G:return"Suspense";case ut:return"SuspenseList";case vt:return"Activity";case L:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case H:return"Portal";case tt:return t.displayName||"Context";case X:return(t._context.displayName||"Context")+".Consumer";case B:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case et:return n=t.displayName||null,n!==null?n:Ot(t.type)||"Memo";case ft:n=t._payload,t=t._init;try{return Ot(t(n))}catch{}}return null}var Wt=Array.isArray,nt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ht=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,wt={pending:!1,data:null,method:null,action:null},Nt=[],kt=-1;function ee(t){return{current:t}}function ce(t){0>kt||(t.current=Nt[kt],Nt[kt]=null,kt--)}function _t(t,n){kt++,Nt[kt]=t.current,t.current=n}var Oe=ee(null),Zt=ee(null),ne=ee(null),me=ee(null);function Re(t,n){switch(_t(ne,n),_t(Zt,t),_t(Oe,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Dv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Dv(n),t=Lv(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ce(Oe),_t(Oe,t)}function j(){ce(Oe),ce(Zt),ce(ne)}function ln(t){var n=t.memoizedState;n!==null&&(Zr._currentValue=n.memoizedState,_t(me,t)),n=Oe.current;var a=Lv(n,t.type);n!==a&&(_t(Zt,t),_t(Oe,a))}function Ce(t){Zt.current===t&&(ce(Oe),ce(Zt)),me.current===t&&(ce(me),Zr._currentValue=wt)}var ke,Ht;function Pe(t){if(ke===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);ke=n&&n[1]||"",Ht=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ke+t+Ht}var re=!1;function ue(t,n){if(!t||re)return"";re=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var Et=function(){throw Error()};if(Object.defineProperty(Et.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Et,[])}catch(qt){var K=qt}Reflect.construct(t,[],Et)}else{try{Et.call()}catch(qt){K=qt}Et=!1;try{var lt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Et=!0,new t}finally{Et&&(lt!==void 0?Object.defineProperty(t.prototype,"props",lt):delete t.prototype.props)}}}else{try{throw Error()}catch(qt){K=qt}(Et=t())&&typeof Et.catch=="function"&&Et.catch(function(){})}}catch(qt){if(qt&&K&&typeof qt.stack=="string")return[qt.stack,K.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=r.DetermineComponentFrameRoot(),g=u[0],C=u[1];if(g&&C){var F=g.split(`
`),$=C.split(`
`);for(c=r=0;r<F.length&&!F[r].includes("DetermineComponentFrameRoot");)r++;for(;c<$.length&&!$[c].includes("DetermineComponentFrameRoot");)c++;if(r===F.length||c===$.length)for(r=F.length-1,c=$.length-1;1<=r&&0<=c&&F[r]!==$[c];)c--;for(;1<=r&&0<=c;r--,c--)if(F[r]!==$[c]){if(r!==1||c!==1)do if(r--,c--,0>c||F[r]!==$[c]){var dt=`
`+F[r].replace(" at new "," at ");return t.displayName&&dt.includes("<anonymous>")&&(dt=dt.replace("<anonymous>",t.displayName)),dt}while(1<=r&&0<=c);break}}}finally{re=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Pe(a):""}function z(t,n){switch(t.tag){case 26:case 27:case 5:return Pe(t.type);case 16:return Pe("Lazy");case 13:return t.child!==n&&n!==null?Pe("Suspense Fallback"):Pe("Suspense");case 19:return Pe("SuspenseList");case 0:case 15:return ue(t.type,!1);case 11:return ue(t.type.render,!1);case 1:return ue(t.type,!0);case 31:return Pe("Activity");case 30:return Pe("ViewTransition");default:return""}}function T(t){try{var n="",a=null;do n+=z(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var at=Object.prototype.hasOwnProperty,Rt=o.unstable_scheduleCallback,bt=o.unstable_cancelCallback,Pt=o.unstable_shouldYield,Gt=o.unstable_requestPaint,mt=o.unstable_now,yt=o.unstable_getCurrentPriorityLevel,It=o.unstable_ImmediatePriority,k=o.unstable_UserBlockingPriority,St=o.unstable_NormalPriority,gt=o.unstable_LowPriority,zt=o.unstable_IdlePriority,Dt=o.log,Bt=o.unstable_setDisableYieldValue,oe=null,fe=null;function Ct(t){if(typeof Dt=="function"&&Bt(t),fe&&typeof fe.setStrictMode=="function")try{fe.setStrictMode(oe,t)}catch{}}var Jt=Math.clz32?Math.clz32:We,xe=Math.log,Yt=Math.LN2;function We(t){return t>>>=0,t===0?32:31-(xe(t)/Yt|0)|0}var un=256,fi=262144,Cs=4194304;function Bi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function lr(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var c=0,u=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var C=r&134217727;return C!==0?(r=C&~u,r!==0?c=Bi(r):(g&=C,g!==0?c=Bi(g):a||(a=C&~t,a!==0&&(c=Bi(a))))):(C=r&~u,C!==0?c=Bi(C):g!==0?c=Bi(g):a||(a=r&~t,a!==0&&(c=Bi(a)))),c===0?0:n!==0&&n!==c&&(n&u)===0&&(u=c&-c,a=n&-n,u>=a||u===32&&(a&4194048)!==0)?n:c}function ka(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Mo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Jt(a),c=1<<r;n|=t[r],a&=~c}return n}function xa(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function cr(){var t=Cs;return Cs<<=1,(Cs&62914560)===0&&(Cs=4194304),t}function ur(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Xa(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function fr(t,n,a,r,c,u){var g=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var C=t.entanglements,F=t.expirationTimes,$=t.hiddenUpdates;for(a=g&~a;0<a;){var dt=31-Jt(a),Et=1<<dt;C[dt]=0,F[dt]=-1;var K=$[dt];if(K!==null)for($[dt]=null,dt=0;dt<K.length;dt++){var lt=K[dt];lt!==null&&(lt.lane&=-536870913)}a&=~Et}r!==0&&Eo(t,r,0),u!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=u&~(g&~n))}function Eo(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Jt(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function bo(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Jt(a),c=1<<r;c&n|t[r]&n&&(t[r]|=n),a&=~c}}function Wa(t,n){var a=n&-n;return a=(a&42)!==0?1:To(a),(a&(t.suspendedLanes|n))!==0?0:a}function To(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function dr(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Ao(){var t=ht.p;return t!==0?t:(t=window.event,t===void 0?32:m_(t.type))}function Pl(t,n){var a=ht.p;try{return ht.p=t,n()}finally{ht.p=a}}var Fi=Math.random().toString(36).slice(2),An="__reactFiber$"+Fi,zn="__reactProps$"+Fi,N="__reactContainer$"+Fi,q="__reactEvents$"+Fi,pt="__reactListeners$"+Fi,rt="__reactHandles$"+Fi,ot="__reactResources$"+Fi,Lt="__reactMarker$"+Fi,Qt="__reactLoad$"+Fi;function Ut(t){delete t[An],delete t[zn],delete t[pt],delete t[rt]}function Xt(t){var n;if(n=t[An])return n;for(var a=t.parentNode;a;){if(n=a[N]||a[An]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Zv(t);t!==null;){if(a=t[An])return a;t=Zv(t)}return n}t=a,a=t.parentNode}return null}function te(t){if(t=t[An]||t[N]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function de(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Se(t){var n=t[ot];return n||(n=t[ot]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Vt(t){t[Lt]=!0}function Ne(t){t[Qt]=void 0}var fn=new Set,Ze={};function Be(t,n){dn(t,n),dn(t+"Capture",n)}function dn(t,n){for(Ze[t]=n,t=0;t<n.length;t++)fn.add(n[t])}var ie=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Nn={},Ge={};function Sa(t){return at.call(Ge,t)?!0:at.call(Nn,t)?!1:ie.test(t)?Ge[t]=!0:(Nn[t]=!0,!1)}var pe=!1;function Ns(){var t=pe;return pe=!1,t}function di(t,n,a){if(Sa(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Ti(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ye(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function qe(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function ni(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function rn(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,u=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(g){a=""+g,u.call(this,g)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(g){a=""+g},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function mn(t){if(!t._valueTracker){var n=ni(t)?"checked":"value";t._valueTracker=rn(t,n,""+t[n])}}function Ai(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=ni(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Il=/[\n"\\]/g;function wi(t){return t.replace(Il,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function qu(t,n,a,r,c,u,g,C){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),n!=null?g==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+qe(n)):t.value!==""+qe(n)&&(t.value=""+qe(n)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),n!=null?g==="number"&&t.value==n?Yu(t,qe(t.value)):Yu(t,qe(n)):a!=null?Yu(t,qe(a)):r!=null&&t.removeAttribute("value"),c==null&&u!=null&&(t.defaultChecked=!!u),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),C!=null&&typeof C!="function"&&typeof C!="symbol"&&typeof C!="boolean"?t.name=""+qe(C):t.removeAttribute("name")}function Sm(t,n,a,r,c,u,g,C){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),n!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){mn(t);return}a=a!=null?""+qe(a):"",n=n!=null?""+qe(n):a,C||n===t.value||(t.value=n),t.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=C?t.checked:!!r,t.defaultChecked=!!r,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),mn(t)}function Yu(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function hr(t,n,a,r){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&r&&(t[a].defaultSelected=!0)}else{for(a=""+qe(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,r&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function ym(t,n,a){if(n!=null&&(n=""+qe(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+qe(a):""}function Mm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Wt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=qe(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),mn(t)}function pr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var OS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Em(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||OS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function bm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",pe=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(Em(t,c,r),pe=!0)}else for(var u in n)n.hasOwnProperty(u)&&Em(t,u,n[u])}function ju(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var PS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),IS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function zl(t){return IS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Qi(){}var Zu=null;function Ku(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var mr=null,gr=null;function Tm(t){var n=te(t);if(n&&(t=n.stateNode)){var a=t[zn]||null;t:switch(t=n.stateNode,n.type){case"input":if(qu(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+wi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var c=r[zn]||null;if(!c)throw Error(s(90));qu(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Ai(r)}break t;case"textarea":ym(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&hr(t,!!a.multiple,n,!1)}}}var Qu=!1;function Am(t,n,a){if(Qu)return t(n,a);Qu=!0;try{var r=t(n);return r}finally{if(Qu=!1,(mr!==null||gr!==null)&&(zc(),mr&&(n=mr,t=gr,gr=mr=null,Tm(n),t)))for(n=0;n<t.length;n++)Tm(t[n])}}function wo(t,n){var a=t.stateNode;if(a===null)return null;var r=a[zn]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ya=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ju=!1;if(ya)try{var Ro={};Object.defineProperty(Ro,"passive",{get:function(){Ju=!0}}),window.addEventListener("test",Ro,Ro),window.removeEventListener("test",Ro,Ro)}catch{Ju=!1}var qa=null,$u=null,Bl=null;function wm(){if(Bl)return Bl;var t,n=$u,a=n.length,r,c="value"in qa?qa.value:qa.textContent,u=c.length;for(t=0;t<a&&n[t]===c[t];t++);var g=a-t;for(r=1;r<=g&&n[a-r]===c[u-r];r++);return Bl=c.slice(t,1<r?1-r:void 0)}function Fl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Hl(){return!0}function Rm(){return!1}function Zn(t){function n(a,r,c,u,g){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=u,this.target=g,this.currentTarget=null;for(var C in t)t.hasOwnProperty(C)&&(a=t[C],this[C]=a?a(u):u[C]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Hl:Rm,this.isPropagationStopped=Rm,this}return M(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Hl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Hl)},persist:function(){},isPersistent:Hl}),n}var Ya={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Gl=Zn(Ya),Co=M({},Ya,{view:0,detail:0}),zS=Zn(Co),tf,ef,No,Vl=M({},Co,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:af,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==No&&(No&&t.type==="mousemove"?(tf=t.screenX-No.screenX,ef=t.screenY-No.screenY):ef=tf=0,No=t),tf)},movementY:function(t){return"movementY"in t?t.movementY:ef}}),Cm=Zn(Vl),BS=M({},Vl,{dataTransfer:0}),FS=Zn(BS),HS=M({},Co,{relatedTarget:0}),nf=Zn(HS),GS=M({},Ya,{animationName:0,elapsedTime:0,pseudoElement:0}),VS=Zn(GS),kS=M({},Ya,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),XS=Zn(kS),WS=M({},Ya,{data:0}),Nm=Zn(WS),qS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},YS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},jS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ZS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=jS[t])?!!n[t]:!1}function af(){return ZS}var KS=M({},Co,{key:function(t){if(t.key){var n=qS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Fl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?YS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:af,charCode:function(t){return t.type==="keypress"?Fl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Fl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),QS=Zn(KS),JS=M({},Vl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Dm=Zn(JS),$S=M({},Ya,{submitter:0}),ty=Zn($S),ey=M({},Co,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:af}),ny=Zn(ey),iy=M({},Ya,{propertyName:0,elapsedTime:0,pseudoElement:0}),ay=Zn(iy),sy=M({},Vl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),ry=Zn(sy),oy=M({},Ya,{newState:0,oldState:0,source:0}),ly=Zn(oy),cy=[9,13,27,32],sf=ya&&"CompositionEvent"in window,Do=null;ya&&"documentMode"in document&&(Do=document.documentMode);var uy=ya&&"TextEvent"in window&&!Do,Lm=ya&&(!sf||Do&&8<Do&&11>=Do),Um=" ",Om=!1;function Pm(t,n){switch(t){case"keyup":return cy.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Im(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var vr=!1;function fy(t,n){switch(t){case"compositionend":return Im(n);case"keypress":return n.which!==32?null:(Om=!0,Um);case"textInput":return t=n.data,t===Um&&Om?null:t;default:return null}}function dy(t,n){if(vr)return t==="compositionend"||!sf&&Pm(t,n)?(t=wm(),Bl=$u=qa=null,vr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Lm&&n.locale!=="ko"?null:n.data;default:return null}}var hy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function zm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!hy[t.type]:n==="textarea"}function Bm(t,n,a,r){mr?gr?gr.push(r):gr=[r]:mr=r,n=kc(n,"onChange"),0<n.length&&(a=new Gl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Lo=null,Uo=null;function py(t){Tv(t,0)}function kl(t){var n=de(t);if(Ai(n))return t}function Fm(t,n){if(t==="change")return n}var Hm=!1;if(ya){var rf;if(ya){var of="oninput"in document;if(!of){var Gm=document.createElement("div");Gm.setAttribute("oninput","return;"),of=typeof Gm.oninput=="function"}rf=of}else rf=!1;Hm=rf&&(!document.documentMode||9<document.documentMode)}function Vm(){Lo&&(Lo.detachEvent("onpropertychange",km),Uo=Lo=null)}function km(t){if(t.propertyName==="value"&&kl(Uo)){var n=[];Bm(n,Uo,t,Ku(t)),Am(py,n)}}function my(t,n,a){t==="focusin"?(Vm(),Lo=n,Uo=a,Lo.attachEvent("onpropertychange",km)):t==="focusout"&&Vm()}function gy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return kl(Uo)}function vy(t,n){if(t==="click")return kl(n)}function _y(t,n){if(t==="input"||t==="change")return kl(n)}function xy(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var hi=typeof Object.is=="function"?Object.is:xy;function Oo(t,n){if(hi(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!at.call(n,c)||!hi(t[c],n[c]))return!1}return!0}function lf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Xm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Wm(t,n){var a=Xm(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Xm(a)}}function qm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?qm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Ym(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=lf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=lf(t.document)}return n}function cf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var Sy=ya&&"documentMode"in document&&11>=document.documentMode,_r=null,uf=null,Po=null,ff=!1;function jm(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;ff||_r==null||_r!==lf(r)||(r=_r,"selectionStart"in r&&cf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Po&&Oo(Po,r)||(Po=r,r=kc(uf,"onSelect"),0<r.length&&(n=new Gl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=_r)))}function Ds(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var xr={animationend:Ds("Animation","AnimationEnd"),animationiteration:Ds("Animation","AnimationIteration"),animationstart:Ds("Animation","AnimationStart"),transitionrun:Ds("Transition","TransitionRun"),transitionstart:Ds("Transition","TransitionStart"),transitioncancel:Ds("Transition","TransitionCancel"),transitionend:Ds("Transition","TransitionEnd")},df={},Zm={};ya&&(Zm=document.createElement("div").style,"AnimationEvent"in window||(delete xr.animationend.animation,delete xr.animationiteration.animation,delete xr.animationstart.animation),"TransitionEvent"in window||delete xr.transitionend.transition);function Ls(t){if(df[t])return df[t];if(!xr[t])return t;var n=xr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Zm)return df[t]=n[a];return t}var Km=Ls("animationend"),Qm=Ls("animationiteration"),Jm=Ls("animationstart"),yy=Ls("transitionrun"),My=Ls("transitionstart"),Ey=Ls("transitioncancel"),$m=Ls("transitionend"),t0=new Map,hf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");hf.push("scrollEnd");function Hi(t,n){t0.set(t,n),Be(n,[t])}var by=0;function Ma(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Xi.identifierPrefix;var a=by++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function e0(t){if(t==null||typeof t=="string")return t;var n=null,a=Fr;if(a!==null)for(var r=0;r<a.length;r++){var c=t[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function Ea(t,n){return t=e0(t),n=e0(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Xl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ri=[],Sr=0,pf=0;function Wl(){for(var t=Sr,n=pf=Sr=0;n<t;){var a=Ri[n];Ri[n++]=null;var r=Ri[n];Ri[n++]=null;var c=Ri[n];Ri[n++]=null;var u=Ri[n];if(Ri[n++]=null,r!==null&&c!==null){var g=r.pending;g===null?c.next=c:(c.next=g.next,g.next=c),r.pending=c}u!==0&&n0(a,c,u)}}function ql(t,n,a,r){Ri[Sr++]=t,Ri[Sr++]=n,Ri[Sr++]=a,Ri[Sr++]=r,pf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function mf(t,n,a,r){return ql(t,n,a,r),Yl(t)}function Us(t,n){return ql(t,null,null,n),Yl(t)}function n0(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var c=!1,u=t.return;u!==null;)u.childLanes|=a,r=u.alternate,r!==null&&(r.childLanes|=a),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(c=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,c&&n!==null&&(c=31-Jt(a),t=u.hiddenUpdates,r=t[c],r===null?t[c]=[n]:r.push(n),n.lane=a|536870912),u):null}function Yl(t){if(50<il)throw il=0,Ic=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var yr={};function Ty(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ii(t,n,a,r){return new Ty(t,n,a,r)}function gf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ba(t,n){var a=t.alternate;return a===null?(a=ii(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function i0(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function jl(t,n,a,r,c,u){var g=0;if(r=t,typeof r=="function")gf(r)&&(g=1);else if(typeof r=="string")g=$M(t,a,Oe.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case vt:return t=ii(31,a,n,c),t.elementType=vt,t.lanes=u,t;case W:return Os(a.children,c,u,n);case Z:g=8,c|=24;break;case ct:return t=ii(12,a,n,c|2),t.elementType=ct,t.lanes=u,t;case G:return t=ii(13,a,n,c),t.elementType=G,t.lanes=u,t;case ut:return t=ii(19,a,n,c),t.elementType=ut,t.lanes=u,t;case Ft:case L:return t=c|32,t=ii(30,a,n,t),t.elementType=L,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case tt:g=10;break t;case X:g=9;break t;case B:g=11;break t;case et:g=14;break t;case ft:g=16,r=null;break t}g=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=ii(g,a,n,c),n.elementType=t,n.type=r,n.lanes=u,n}function Os(t,n,a,r){return t=ii(7,t,r,n),t.lanes=a,t}function vf(t,n,a){return t=ii(6,t,null,n),t.lanes=a,t}function a0(t){var n=ii(18,null,null,0);return n.stateNode=t,n}function _f(t,n,a){return n=ii(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var s0=new WeakMap;function Ci(t,n){if(typeof t=="object"&&t!==null){var a=s0.get(t);return a!==void 0?a:(n={value:t,source:n,stack:T(n)},s0.set(t,n),n)}return{value:t,source:n,stack:T(n)}}var Mr=[],Er=0,Zl=null,Io=0,Ni=[],Di=0,ja=null,Ji=1,$i="";function Ta(t,n){Mr[Er++]=Io,Mr[Er++]=Zl,Zl=t,Io=n}function r0(t,n,a){Ni[Di++]=Ji,Ni[Di++]=$i,Ni[Di++]=ja,ja=t;var r=Ji;t=$i;var c=32-Jt(r)-1;r&=~(1<<c),a+=1;var u=32-Jt(n)+c;if(30<u){var g=c-c%5;u=(r&(1<<g)-1).toString(32),r>>=g,c-=g,Ji=1<<32-Jt(n)+c|a<<c|r,$i=u+t}else Ji=1<<u|a<<c|r,$i=t}function Kl(t){t.return!==null&&(Ta(t,1),r0(t,1,0))}function xf(t){for(;t===Zl;)Zl=Mr[--Er],Mr[Er]=null,Io=Mr[--Er],Mr[Er]=null;for(;t===ja;)ja=Ni[--Di],Ni[Di]=null,$i=Ni[--Di],Ni[Di]=null,Ji=Ni[--Di],Ni[Di]=null}function o0(t,n){Ni[Di++]=Ji,Ni[Di++]=$i,Ni[Di++]=ja,Ji=n.id,$i=n.overflow,ja=t}var Dn=null,an=null,De=!1,Za=null,Li=!1,Sf=Error(s(519));function Ka(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw zo(Ci(n,t)),Sf}function l0(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[An]=t,n[zn]=r,a){case"dialog":Ue("cancel",n),Ue("close",n);break;case"iframe":case"object":case"embed":Ue("load",n);break;case"video":case"audio":for(a=0;a<sl.length;a++)Ue(sl[a],n);break;case"source":Ue("error",n);break;case"img":case"image":case"link":Ue("error",n),Ue("load",n);break;case"details":Ue("toggle",n);break;case"input":Ue("invalid",n),Sm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Ue("invalid",n);break;case"textarea":Ue("invalid",n),Mm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||Cv(n.textContent,a)?(r.popover!=null&&(Ue("beforetoggle",n),Ue("toggle",n)),r.onScroll!=null&&Ue("scroll",n),r.onScrollEnd!=null&&Ue("scrollend",n),r.onClick!=null&&(n.onclick=Qi),n=!0):n=!1,n||Ka(t,!0)}function Ql(t){for(Dn=t.return;Dn;)switch(Dn.tag){case 5:case 31:case 13:Li=!1;return;case 27:case 3:Li=!0;return;default:Dn=Dn.return}}function br(t){if(t!==Dn)return!1;if(!De)return Ql(t),De=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Kd(t.type,t.memoizedProps)),a=!a),a&&an&&Ka(t),Ql(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));an=jv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));an=jv(t)}else n===27?(n=an,ds(t.type)?(t=sh,sh=null,an=t):an=n):an=Dn?Oi(t.stateNode.nextSibling):null;return!0}function Ps(){an=Dn=null,De=!1}function yf(){var t=Za;return t!==null&&(ri===null?ri=t:ri.push.apply(ri,t),Za=null),t}function zo(t){Za===null?Za=[t]:Za.push(t)}var Mf=ee(null),Is=null,Aa=null;function Qa(t,n,a){_t(Mf,n._currentValue),n._currentValue=a}function wa(t){t._currentValue=Mf.current,ce(Mf)}function Jl(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Ef(t,n,a,r){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var u=c.dependencies;if(u!==null){var g=c.child;u=u.firstContext;t:for(;u!==null;){var C=u;u=c;for(var F=0;F<n.length;F++)if(C.context===n[F]){u.lanes|=a,C=u.alternate,C!==null&&(C.lanes|=a),Jl(u.return,a,t),r||(g=null);break t}u=C.next}}else if(c.tag===18){if(g=c.return,g===null)throw Error(s(341));g.lanes|=a,u=g.alternate,u!==null&&(u.lanes|=a),Jl(g,a,t),g=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,g=c.alternate,g!==null&&(g.lanes|=a),Jl(c.return,a,t),g=c.child,g=g!==null?g.sibling:null):g=c.child;if(g!==null)g.return=c;else for(g=c;g!==null;){if(g===t){g=null;break}if(c=g.sibling,c!==null){c.return=g.return,g=c;break}g=g.return}c=g}}function zs(t,n,a,r){t=null;for(var c=n,u=!1;c!==null;){if(!u){if((c.flags&524288)!==0)u=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var g=c.alternate;if(g===null)throw Error(s(387));if(g=g.memoizedProps,g!==null){var C=c.type;hi(c.pendingProps.value,g.value)||(t!==null?t.push(C):t=[C])}}else if(c===me.current){if(g=c.alternate,g===null)throw Error(s(387));g.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(Zr):t=[Zr])}c=c.return}return t!==null&&Ef(n,t,a,r),n.flags|=262144,t!==null}function $l(t){for(t=t.firstContext;t!==null;){if(!hi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Bs(t){Is=t,Aa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Bn(t){return c0(Is,t)}function tc(t,n){return Is===null&&Bs(t),c0(t,n)}function c0(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Aa===null){if(t===null)throw Error(s(308));Aa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Aa=Aa.next=n;return a}var Ay=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},wy=o.unstable_scheduleCallback,Ry=o.unstable_NormalPriority,yn={$$typeof:tt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function bf(){return{controller:new Ay,data:new Map,refCount:0}}function Bo(t){t.refCount--,t.refCount===0&&wy(Ry,function(){t.controller.abort()})}function u0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Fo=null;function Cy(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Ho=null,Tf=0,Fs=0,Tr=null;function Ny(t,n){if(Ho===null){var a=Ho=[];Tf=0,Fs=Gd(),Tr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Tf++,n.then(f0,f0),n}function f0(){if(--Tf===0&&(Fo=null,Ho!==null)){Tr!==null&&(Tr.status="fulfilled");var t=Ho;Ho=null,Fs=0,Tr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Dy(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var d0=nt.S;nt.S=function(t,n){if(av=mt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Ny(t,n),Fo!==null)for(var a=kr;a!==null;)u0(a,Fo),a=a.next;if(a=t.types,a!==null){for(var r=kr;r!==null;)u0(r,a),r=r.next;if(Fs!==0){r=Fo,r===null&&(r=Fo=[]);for(var c=0;c<a.length;c++){var u=a[c];r.indexOf(u)===-1&&r.push(u)}}}d0!==null&&d0(t,n)};var Hs=ee(null);function Af(){var t=Hs.current;return t!==null?t:nn.pooledCache}function ec(t,n){n===null?_t(Hs,Hs.current):_t(Hs,n.pool)}function h0(){var t=Af();return t===null?null:{parent:yn._currentValue,pool:t}}var Ar=Error(s(460)),wf=Error(s(474)),nc=Error(s(542)),ic={then:function(){}};function p0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function m0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Qi,Qi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,v0(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Qi,Qi);else{if(t=nn,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,v0(t),t}throw Vs=n,Ar}}function Gs(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Vs=a,Ar):a}}var Vs=null;function g0(){if(Vs===null)throw Error(s(459));var t=Vs;return Vs=null,t}function v0(t){if(t===Ar||t===nc)throw Error(s(483))}var wr=null,Go=0;function ac(t){var n=Go;return Go+=1,wr===null&&(wr=[]),m0(wr,t,n)}function Ja(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function sc(t,n){throw n.$$typeof===R?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function _0(t){function n(J,Y){if(t){var st=J.deletions;st===null?(J.deletions=[Y],J.flags|=16):st.push(Y)}}function a(J,Y){if(!t)return null;for(;Y!==null;)n(J,Y),Y=Y.sibling;return null}function r(J){for(var Y=new Map;J!==null;)J.key===null?Y.set(J.index,J):Y.set(J.key,J),J=J.sibling;return Y}function c(J,Y){return J=ba(J,Y),J.index=0,J.sibling=null,J}function u(J,Y,st){return J.index=st,t?(st=J.alternate,st!==null?(st=st.index,st<Y?(J.flags|=2,Y):st):(J.flags|=134217730,Y)):(J.flags|=1048576,Y)}function g(J){return t&&J.alternate===null&&(J.flags|=134217730),J}function C(J,Y,st,Mt){return Y===null||Y.tag!==6?(Y=vf(st,J.mode,Mt),Y.return=J,Y):(Y=c(Y,st),Y.return=J,Y)}function F(J,Y,st,Mt){var $t=st.type;return $t===W?(J=dt(J,Y,st.props.children,Mt,st.key),Ja(J,st),J):Y!==null&&(Y.elementType===$t||typeof $t=="object"&&$t!==null&&$t.$$typeof===ft&&Gs($t)===Y.type)?(Y=c(Y,st.props),Ja(Y,st),Y.return=J,Y):(Y=jl(st.type,st.key,st.props,null,J.mode,Mt),Ja(Y,st),Y.return=J,Y)}function $(J,Y,st,Mt){return Y===null||Y.tag!==4||Y.stateNode.containerInfo!==st.containerInfo||Y.stateNode.implementation!==st.implementation?(Y=_f(st,J.mode,Mt),Y.return=J,Y):(Y=c(Y,st.children||[]),Y.return=J,Y)}function dt(J,Y,st,Mt,$t){return Y===null||Y.tag!==7?(Y=Os(st,J.mode,Mt,$t),Y.return=J,Y):(Y=c(Y,st),Y.return=J,Y)}function Et(J,Y,st){if(typeof Y=="string"&&Y!==""||typeof Y=="number"||typeof Y=="bigint")return Y=vf(""+Y,J.mode,st),Y.return=J,Y;if(typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case V:return st=jl(Y.type,Y.key,Y.props,null,J.mode,st),Ja(st,Y),st.return=J,st;case H:return Y=_f(Y,J.mode,st),Y.return=J,Y;case ft:return Y=Gs(Y),Et(J,Y,st)}if(Wt(Y)||Tt(Y))return Y=Os(Y,J.mode,st,null),Y.return=J,Y;if(typeof Y.then=="function")return Et(J,ac(Y),st);if(Y.$$typeof===tt)return Et(J,tc(J,Y),st);sc(J,Y)}return null}function K(J,Y,st,Mt){var $t=Y!==null?Y.key:null;if(typeof st=="string"&&st!==""||typeof st=="number"||typeof st=="bigint")return $t!==null?null:C(J,Y,""+st,Mt);if(typeof st=="object"&&st!==null){switch(st.$$typeof){case V:return st.key===$t?F(J,Y,st,Mt):null;case H:return st.key===$t?$(J,Y,st,Mt):null;case ft:return st=Gs(st),K(J,Y,st,Mt)}if(Wt(st)||Tt(st))return $t!==null?null:dt(J,Y,st,Mt,null);if(typeof st.then=="function")return K(J,Y,ac(st),Mt);if(st.$$typeof===tt)return K(J,Y,tc(J,st),Mt);sc(J,st)}return null}function lt(J,Y,st,Mt,$t){if(typeof Mt=="string"&&Mt!==""||typeof Mt=="number"||typeof Mt=="bigint")return J=J.get(st)||null,C(Y,J,""+Mt,$t);if(typeof Mt=="object"&&Mt!==null){switch(Mt.$$typeof){case V:return J=J.get(Mt.key===null?st:Mt.key)||null,F(Y,J,Mt,$t);case H:return J=J.get(Mt.key===null?st:Mt.key)||null,$(Y,J,Mt,$t);case ft:return Mt=Gs(Mt),lt(J,Y,st,Mt,$t)}if(Wt(Mt)||Tt(Mt))return J=J.get(st)||null,dt(Y,J,Mt,$t,null);if(typeof Mt.then=="function")return lt(J,Y,st,ac(Mt),$t);if(Mt.$$typeof===tt)return lt(J,Y,st,tc(Y,Mt),$t);sc(Y,Mt)}return null}function qt(J,Y,st,Mt){for(var $t=null,ze=null,le=Y,he=Y=0,bn=null;le!==null&&he<st.length;he++){le.index>he?(bn=le,le=null):bn=le.sibling;var Ve=K(J,le,st[he],Mt);if(Ve===null){le===null&&(le=bn);break}t&&le&&Ve.alternate===null&&n(J,le),Y=u(Ve,Y,he),ze===null?$t=Ve:ze.sibling=Ve,ze=Ve,le=bn}if(he===st.length)return a(J,le),De&&Ta(J,he),$t;if(le===null){for(;he<st.length;he++)le=Et(J,st[he],Mt),le!==null&&(Y=u(le,Y,he),ze===null?$t=le:ze.sibling=le,ze=le);return De&&Ta(J,he),$t}for(le=r(le);he<st.length;he++)bn=lt(le,J,he,st[he],Mt),bn!==null&&(t&&(Ve=bn.alternate,Ve!==null&&le.delete(Ve.key===null?he:Ve.key)),Y=u(bn,Y,he),ze===null?$t=bn:ze.sibling=bn,ze=bn);return t&&le.forEach(function(vs){return n(J,vs)}),De&&Ta(J,he),$t}function ae(J,Y,st,Mt){if(st==null)throw Error(s(151));for(var $t=null,ze=null,le=Y,he=Y=0,bn=null,Ve=st.next();le!==null&&!Ve.done;he++,Ve=st.next()){le.index>he?(bn=le,le=null):bn=le.sibling;var vs=K(J,le,Ve.value,Mt);if(vs===null){le===null&&(le=bn);break}t&&le&&vs.alternate===null&&n(J,le),Y=u(vs,Y,he),ze===null?$t=vs:ze.sibling=vs,ze=vs,le=bn}if(Ve.done)return a(J,le),De&&Ta(J,he),$t;if(le===null){for(;!Ve.done;he++,Ve=st.next())Ve=Et(J,Ve.value,Mt),Ve!==null&&(Y=u(Ve,Y,he),ze===null?$t=Ve:ze.sibling=Ve,ze=Ve);return De&&Ta(J,he),$t}for(le=r(le);!Ve.done;he++,Ve=st.next())Ve=lt(le,J,he,Ve.value,Mt),Ve!==null&&(t&&(bn=Ve.alternate,bn!==null&&le.delete(bn.key===null?he:bn.key)),Y=u(Ve,Y,he),ze===null?$t=Ve:ze.sibling=Ve,ze=Ve);return t&&le.forEach(function(f1){return n(J,f1)}),De&&Ta(J,he),$t}function Ee(J,Y,st,Mt){if(typeof st=="object"&&st!==null&&st.type===W&&st.key===null&&st.props.ref===void 0&&(st=st.props.children),typeof st=="object"&&st!==null){switch(st.$$typeof){case V:t:{for(var $t=st.key;Y!==null;){if(Y.key===$t){if($t=st.type,$t===W){if(Y.tag===7){a(J,Y.sibling),Mt=c(Y,st.props.children),Ja(Mt,st),Mt.return=J,J=Mt;break t}}else if(Y.elementType===$t||typeof $t=="object"&&$t!==null&&$t.$$typeof===ft&&Gs($t)===Y.type){a(J,Y.sibling),Mt=c(Y,st.props),Ja(Mt,st),Mt.return=J,J=Mt;break t}a(J,Y);break}else n(J,Y);Y=Y.sibling}st.type===W?(Mt=Os(st.props.children,J.mode,Mt,st.key),Ja(Mt,st),Mt.return=J,J=Mt):(Mt=jl(st.type,st.key,st.props,null,J.mode,Mt),Ja(Mt,st),Mt.return=J,J=Mt)}return g(J);case H:t:{for($t=st.key;Y!==null;){if(Y.key===$t)if(Y.tag===4&&Y.stateNode.containerInfo===st.containerInfo&&Y.stateNode.implementation===st.implementation){a(J,Y.sibling),Mt=c(Y,st.children||[]),Mt.return=J,J=Mt;break t}else{a(J,Y);break}else n(J,Y);Y=Y.sibling}Mt=_f(st,J.mode,Mt),Mt.return=J,J=Mt}return g(J);case ft:return st=Gs(st),Ee(J,Y,st,Mt)}if(Wt(st))return qt(J,Y,st,Mt);if(Tt(st)){if($t=Tt(st),typeof $t!="function")throw Error(s(150));return st=$t.call(st),ae(J,Y,st,Mt)}if(typeof st.then=="function")return Ee(J,Y,ac(st),Mt);if(st.$$typeof===tt)return Ee(J,Y,tc(J,st),Mt);sc(J,st)}return typeof st=="string"&&st!==""||typeof st=="number"||typeof st=="bigint"?(st=""+st,Y!==null&&Y.tag===6?(a(J,Y.sibling),Mt=c(Y,st),Mt.return=J,J=Mt):(a(J,Y),Mt=vf(st,J.mode,Mt),Mt.return=J,J=Mt),g(J)):a(J,Y)}return function(J,Y,st,Mt){try{Go=0;var $t=Ee(J,Y,st,Mt);return wr=null,$t}catch(le){if(le===Ar||le===nc)throw le;var ze=ii(29,le,null,J.mode);return ze.lanes=Mt,ze.return=J,ze}finally{}}}var ks=_0(!0),x0=_0(!1),$a=!1;function Rf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Cf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function ts(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function es(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ye&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=Yl(t),n0(t,null,a),n}return ql(t,r,n,a),Yl(t)}function Vo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,bo(t,a)}}function Nf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var g={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?c=u=g:u=u.next=g,a=a.next}while(a!==null);u===null?c=u=n:u=u.next=n}else c=u=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Df=!1;function ko(){if(Df){var t=Tr;if(t!==null)throw t}}function Xo(t,n,a,r){Df=!1;var c=t.updateQueue;$a=!1;var u=c.firstBaseUpdate,g=c.lastBaseUpdate,C=c.shared.pending;if(C!==null){c.shared.pending=null;var F=C,$=F.next;F.next=null,g===null?u=$:g.next=$,g=F;var dt=t.alternate;dt!==null&&(dt=dt.updateQueue,C=dt.lastBaseUpdate,C!==g&&(C===null?dt.firstBaseUpdate=$:C.next=$,dt.lastBaseUpdate=F))}if(u!==null){var Et=c.baseState;g=0,dt=$=F=null,C=u;do{var K=C.lane&-536870913,lt=K!==C.lane;if(lt?(Ie&K)===K:(r&K)===K){K!==0&&K===Fs&&(Df=!0),dt!==null&&(dt=dt.next={lane:0,tag:C.tag,payload:C.payload,callback:null,next:null});t:{var qt=t,ae=C;K=n;var Ee=a;switch(ae.tag){case 1:if(qt=ae.payload,typeof qt=="function"){Et=qt.call(Ee,Et,K);break t}Et=qt;break t;case 3:qt.flags=qt.flags&-65537|128;case 0:if(qt=ae.payload,K=typeof qt=="function"?qt.call(Ee,Et,K):qt,K==null)break t;Et=M({},Et,K);break t;case 2:$a=!0}}K=C.callback,K!==null&&(t.flags|=64,lt&&(t.flags|=8192),lt=c.callbacks,lt===null?c.callbacks=[K]:lt.push(K))}else lt={lane:K,tag:C.tag,payload:C.payload,callback:C.callback,next:null},dt===null?($=dt=lt,F=Et):dt=dt.next=lt,g|=K;if(C=C.next,C===null){if(C=c.shared.pending,C===null)break;lt=C,C=lt.next,lt.next=null,c.lastBaseUpdate=lt,c.shared.pending=null}}while(!0);dt===null&&(F=Et),c.baseState=F,c.firstBaseUpdate=$,c.lastBaseUpdate=dt,u===null&&(c.shared.lanes=0),ls|=g,t.lanes=g,t.memoizedState=Et}}function S0(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function y0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)S0(a[t],n)}var ns=ee(null),rc=ee(0);function M0(t,n){t=La,_t(rc,t),_t(ns,n),La=t|n.baseLanes}function Lf(){_t(rc,La),_t(ns,ns.current)}function Uf(){La=rc.current,ce(ns),ce(rc)}var Fn=ee(null),qn=null;function is(t){var n=t.alternate;_t(Hn,Hn.current&1),_t(Fn,t),qn===null&&(n===null||ns.current!==null||n.memoizedState!==null)&&(qn=t)}function Of(t){_t(Hn,Hn.current),_t(Fn,t),qn===null&&(qn=t)}function E0(t){t.tag===22?(_t(Hn,Hn.current),_t(Fn,t),qn===null&&(qn=t)):as()}function as(){_t(Hn,Hn.current),_t(Fn,Fn.current)}function pi(t){ce(Fn),qn===t&&(qn=null),ce(Hn)}var Hn=ee(0);function Wo(t,n){_t(Fn,Fn.current),_t(Hn,n)}function Pf(t){ce(Hn),ce(Fn),qn===t&&(qn=null)}function oc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||ih(a)||ah(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ra=0,Me=null,tn=null,Mn=null,lc=!1,Rr=!1,Xs=!1,cc=0,qo=0,Cr=null,Ly=0;function gn(){throw Error(s(321))}function If(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!hi(t[a],n[a]))return!1;return!0}function zf(t,n,a,r,c,u){return Ra=u,Me=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,nt.H=t===null||t.memoizedState===null?rg:og,Xs=!1,u=a(r,c),Xs=!1,Rr&&(u=T0(n,a,r,c)),b0(t),u}function b0(t){nt.H=gc;var n=tn!==null&&tn.next!==null;if(Ra=0,Mn=tn=Me=null,lc=!1,qo=0,Cr=null,n)throw Error(s(300));t===null||En||(t=t.dependencies,t!==null&&$l(t)&&(En=!0))}function T0(t,n,a,r){Me=t;var c=0;do{if(Rr&&(Cr=null),qo=0,Rr=!1,25<=c)throw Error(s(301));if(c+=1,Mn=tn=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}nt.H=Hy,u=n(a,r)}while(Rr);return u}function Uy(){var t=nt.H,n=t.useState()[0];return n=typeof n.then=="function"?Yo(n):n,t=t.useState()[0],(tn!==null?tn.memoizedState:null)!==t&&(Me.flags|=1024),n}function Bf(){var t=cc!==0;return cc=0,t}function Ff(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Hf(t){if(lc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}lc=!1}Ra=0,Mn=tn=Me=null,Rr=!1,qo=cc=0,Cr=null}function Kn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Mn===null?Me.memoizedState=Mn=t:Mn=Mn.next=t,Mn}function xn(){if(tn===null){var t=Me.alternate;t=t!==null?t.memoizedState:null}else t=tn.next;var n=Mn===null?Me.memoizedState:Mn.next;if(n!==null)Mn=n,tn=t;else{if(t===null)throw Me.alternate===null?Error(s(467)):Error(s(310));tn=t,t={memoizedState:tn.memoizedState,baseState:tn.baseState,baseQueue:tn.baseQueue,queue:tn.queue,next:null},Mn===null?Me.memoizedState=Mn=t:Mn=Mn.next=t}return Mn}function uc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Yo(t){var n=qo;return qo+=1,Cr===null&&(Cr=[]),t=m0(Cr,t,n),n=Me,(Mn===null?n.memoizedState:Mn.next)===null&&(n=n.alternate,nt.H=n===null||n.memoizedState===null?rg:og),t}function fc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Yo(t);if(t.$$typeof===Q)return;if(t.$$typeof===tt)return Bn(t)}throw Error(s(438,String(t)))}function Gf(t){var n=null,a=Me.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=Me.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=uc(),Me.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=se;return n.index++,a}function Ca(t,n){return typeof n=="function"?n(t):n}function dc(t){var n=xn();return Vf(n,tn,t)}function Vf(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=t.baseQueue,u=r.pending;if(u!==null){if(c!==null){var g=c.next;c.next=u.next,u.next=g}n.baseQueue=c=u,r.pending=null}if(u=t.baseState,c===null)t.memoizedState=u;else{n=c.next;var C=g=null,F=null,$=n,dt=!1;do{var Et=$.lane&-536870913;if(Et!==$.lane?(Ie&Et)===Et:(Ra&Et)===Et){var K=$.revertLane;if(K===0)F!==null&&(F=F.next={lane:0,revertLane:0,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null}),Et===Fs&&(dt=!0);else if((Ra&K)===K){$=$.next,K===Fs&&(dt=!0);continue}else Et={lane:0,revertLane:$.revertLane,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},F===null?(C=F=Et,g=u):F=F.next=Et,Me.lanes|=K,ls|=K;Et=$.action,Xs&&a(u,Et),u=$.hasEagerState?$.eagerState:a(u,Et)}else K={lane:Et,revertLane:$.revertLane,gesture:$.gesture,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},F===null?(C=F=K,g=u):F=F.next=K,Me.lanes|=Et,ls|=Et;$=$.next}while($!==null&&$!==n);if(F===null?g=u:F.next=C,!hi(u,t.memoizedState)&&(En=!0,dt&&(a=Tr,a!==null)))throw a;t.memoizedState=u,t.baseState=g,t.baseQueue=F,r.lastRenderedState=u}return c===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function kf(t){var n=xn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,c=a.pending,u=n.memoizedState;if(c!==null){a.pending=null;var g=c=c.next;do u=t(u,g.action),g=g.next;while(g!==c);hi(u,n.memoizedState)||(En=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),a.lastRenderedState=u}return[u,r]}function A0(t,n,a){var r=Me,c=xn(),u=De;if(u){if(a===void 0)throw Error(s(407));a=a()}else a=n();var g=!hi((tn||c).memoizedState,a);if(g&&(c.memoizedState=a,En=!0),c=c.queue,qf(C0.bind(null,r,c,t),[t]),t=c.getSnapshot!==n||g||Mn!==null&&(Mn.memoizedState.tag&1)!==0,Nr(t?9:8,{destroy:void 0},R0.bind(null,r,c,a,n),null),t){if(r.flags|=2048,nn===null)throw Error(s(349));u||(Ra&127)!==0||w0(r,n,a)}return a}function w0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=Me.updateQueue,n===null?(n=uc(),Me.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function R0(t,n,a,r){n.value=a,n.getSnapshot=r,N0(n)&&D0(t)}function C0(t,n,a){return a(function(){N0(n)&&D0(t)})}function N0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!hi(t,a)}catch{return!0}}function D0(t){var n=Us(t,2);n!==null&&oi(n,t,2)}function Xf(t){var n=Kn();if(typeof t=="function"){var a=t;if(t=a(),Xs){Ct(!0);try{a()}finally{Ct(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ca,lastRenderedState:t},n}function L0(t,n,a,r){return t.baseState=a,Vf(t,tn,typeof r=="function"?r:Ca)}function Oy(t,n,a,r,c){if(mc(t))throw Error(s(485));if(t=n.action,t!==null){var u={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){u.listeners.push(g)}};nt.T!==null?a(!0):u.isTransition=!1,r(u),a=n.pending,a===null?(u.next=n.pending=u,U0(n,u)):(u.next=a.next,n.pending=a.next=u)}}function U0(t,n){var a=n.action,r=n.payload,c=t.state;if(n.isTransition){var u=nt.T,g={};g.types=u!==null?u.types:null,nt.T=g;try{var C=a(c,r),F=nt.S;F!==null&&F(g,C),O0(t,n,C)}catch($){Wf(t,n,$)}finally{u!==null&&g.types!==null&&(u.types=g.types),nt.T=u}}else try{u=a(c,r),O0(t,n,u)}catch($){Wf(t,n,$)}}function O0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){P0(t,n,r)},function(r){return Wf(t,n,r)}):P0(t,n,a)}function P0(t,n,a){n.status="fulfilled",n.value=a,I0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,U0(t,a)))}function Wf(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,I0(n),n=n.next;while(n!==r)}t.action=null}function I0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function z0(t,n){return n}function B0(t,n){if(De){var a=nn.formState;if(a!==null){t:{var r=Me;if(De){if(an){e:{for(var c=an,u=Li;c.nodeType!==8;){if(!u){c=null;break e}if(c=Oi(c.nextSibling),c===null){c=null;break e}}u=c.data,c=u==="F!"||u==="F"?c:null}if(c){an=Oi(c.nextSibling),r=c.data==="F!";break t}}Ka(r)}r=!1}r&&(n=a[0])}}return a=Kn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:z0,lastRenderedState:n},a.queue=r,a=ig.bind(null,Me,r),r.dispatch=a,r=Xf(!1),u=Qf.bind(null,Me,!1,r.queue),r=Kn(),c={state:n,dispatch:null,action:t,pending:null},r.queue=c,a=Oy.bind(null,Me,c,u,a),c.dispatch=a,r.memoizedState=t,[n,a,!1]}function F0(t){var n=xn();return H0(n,tn,t)}function H0(t,n,a){if(n=Vf(t,n,z0)[0],t=dc(Ca)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Yo(n)}catch(g){throw g===Ar?nc:g}else r=n;n=xn();var c=n.queue,u=c.dispatch;return a!==n.memoizedState&&(Me.flags|=2048,Nr(9,{destroy:void 0},Py.bind(null,c,a),null)),[r,u,t]}function Py(t,n){t.action=n}function G0(t){var n=xn(),a=tn;if(a!==null)return H0(n,a,t);xn(),n=n.memoizedState,a=xn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Nr(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=Me.updateQueue,n===null&&(n=uc(),Me.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function V0(){return xn().memoizedState}function hc(t,n,a,r){var c=Kn();Me.flags|=t,c.memoizedState=Nr(1|n,{destroy:void 0},a,r===void 0?null:r)}function pc(t,n,a,r){var c=xn();r=r===void 0?null:r;var u=c.memoizedState.inst;tn!==null&&r!==null&&If(r,tn.memoizedState.deps)?c.memoizedState=Nr(n,u,a,r):(Me.flags|=t,c.memoizedState=Nr(1|n,u,a,r))}function k0(t,n){hc(8390656,8,t,n)}function qf(t,n){pc(2048,8,t,n)}function Iy(t){Me.flags|=4;var n=Me.updateQueue;if(n===null)n=uc(),Me.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function X0(t){var n=xn().memoizedState;return Iy({ref:n,nextImpl:t}),function(){if((Ye&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function W0(t,n){return pc(4,2,t,n)}function q0(t,n){return pc(4,4,t,n)}function Y0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function j0(t,n,a){a=a!=null?a.concat([t]):null,pc(4,4,Y0.bind(null,n,t),a)}function Yf(){}function Z0(t,n){var a=xn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&If(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function K0(t,n){var a=xn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&If(n,r[1]))return r[0];if(r=t(),Xs){Ct(!0);try{t()}finally{Ct(!1)}}return a.memoizedState=[r,n],r}function jf(t,n,a){return a===void 0||(Ra&1073741824)!==0&&(Ie&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=rv(),Me.lanes|=t,ls|=t,a)}function Q0(t,n,a,r){return hi(a,n)?a:ns.current!==null?(t=jf(t,a,r),hi(t,n)||(En=!0),t):(Ra&106)===0||(Ra&1073741824)!==0&&(Ie&261930)===0?(En=!0,t.memoizedState=a):(t=rv(),Me.lanes|=t,ls|=t,n)}function J0(t,n,a,r,c){var u=ht.p;ht.p=u!==0&&8>u?u:8;var g=nt.T,C={};C.types=g!==null?g.types:null,nt.T=C,Qf(t,!1,n,a);try{var F=c(),$=nt.S;if($!==null&&$(C,F),F!==null&&typeof F=="object"&&typeof F.then=="function"){var dt=Dy(F,r);jo(t,n,dt,_i(t))}else jo(t,n,r,_i(t))}catch(Et){jo(t,n,{then:function(){},status:"rejected",reason:Et},_i())}finally{ht.p=u,g!==null&&C.types!==null&&(g.types=C.types),nt.T=g}}function zy(){}function Zf(t,n,a,r){if(t.tag!==5)throw Error(s(476));var c=$0(t).queue;J0(t,c,n,wt,a===null?zy:function(){return tg(t),a(r)})}function $0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:wt,baseState:wt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ca,lastRenderedState:wt},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ca,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function tg(t){var n=$0(t);n.next===null&&(n=t.alternate.memoizedState),jo(t,n.next.queue,{},_i())}function Kf(){return Bn(Zr)}function eg(){return xn().memoizedState}function ng(){return xn().memoizedState}function By(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=_i();t=ts(a);var r=es(n,t,a);r!==null&&(oi(r,n,a),Vo(r,n,a)),n={cache:bf()},t.payload=n;return}n=n.return}}function Fy(t,n,a){var r=_i();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},mc(t)?ag(n,a):(a=mf(t,n,a,r),a!==null&&(oi(a,t,r),sg(a,n,r)))}function ig(t,n,a){var r=_i();jo(t,n,a,r)}function jo(t,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(mc(t))ag(n,c);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var g=n.lastRenderedState,C=u(g,a);if(c.hasEagerState=!0,c.eagerState=C,hi(C,g))return ql(t,n,c,0),nn===null&&Wl(),!1}catch{}finally{}if(a=mf(t,n,c,r),a!==null)return oi(a,t,r),sg(a,n,r),!0}return!1}function Qf(t,n,a,r){if(r={lane:2,revertLane:Gd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},mc(t)){if(n)throw Error(s(479))}else n=mf(t,a,r,2),n!==null&&oi(n,t,2)}function mc(t){var n=t.alternate;return t===Me||n!==null&&n===Me}function ag(t,n){Rr=lc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function sg(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,bo(t,a)}}var gc={readContext:Bn,use:fc,useCallback:gn,useContext:gn,useEffect:gn,useImperativeHandle:gn,useLayoutEffect:gn,useInsertionEffect:gn,useMemo:gn,useReducer:gn,useRef:gn,useState:gn,useDebugValue:gn,useDeferredValue:gn,useTransition:gn,useSyncExternalStore:gn,useId:gn,useHostTransitionStatus:gn,useFormState:gn,useActionState:gn,useOptimistic:gn,useMemoCache:gn,useCacheRefresh:gn,useEffectEvent:gn},rg={readContext:Bn,use:fc,useCallback:function(t,n){return Kn().memoizedState=[t,n===void 0?null:n],t},useContext:Bn,useEffect:k0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,hc(4194308,4,Y0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return hc(4194308,4,t,n)},useInsertionEffect:function(t,n){hc(4,2,t,n)},useMemo:function(t,n){var a=Kn();n=n===void 0?null:n;var r=t();if(Xs){Ct(!0);try{t()}finally{Ct(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Kn();if(a!==void 0){var c=a(n);if(Xs){Ct(!0);try{a(n)}finally{Ct(!1)}}}else c=n;return r.memoizedState=r.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},r.queue=t,t=t.dispatch=Fy.bind(null,Me,t),[r.memoizedState,t]},useRef:function(t){var n=Kn();return t={current:t},n.memoizedState=t},useState:function(t){t=Xf(t);var n=t.queue,a=ig.bind(null,Me,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Yf,useDeferredValue:function(t,n){var a=Kn();return jf(a,t,n)},useTransition:function(){var t=Xf(!1);return t=J0.bind(null,Me,t.queue,!0,!1),Kn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=Me,c=Kn();if(De){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),nn===null)throw Error(s(349));(Ie&127)!==0||w0(r,n,a)}c.memoizedState=a;var u={value:a,getSnapshot:n};return c.queue=u,k0(C0.bind(null,r,u,t),[t]),r.flags|=2048,Nr(9,{destroy:void 0},R0.bind(null,r,u,a,n),null),a},useId:function(){var t=Kn(),n=nn.identifierPrefix;if(De){var a=$i,r=Ji;a=(r&~(1<<32-Jt(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=cc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=Ly++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Kf,useFormState:B0,useActionState:B0,useOptimistic:function(t){var n=Kn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Qf.bind(null,Me,!0,a),a.dispatch=n,[t,n]},useMemoCache:Gf,useCacheRefresh:function(){return Kn().memoizedState=By.bind(null,Me)},useEffectEvent:function(t){var n=Kn(),a={impl:t};return n.memoizedState=a,function(){if((Ye&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},og={readContext:Bn,use:fc,useCallback:Z0,useContext:Bn,useEffect:qf,useImperativeHandle:j0,useInsertionEffect:W0,useLayoutEffect:q0,useMemo:K0,useReducer:dc,useRef:V0,useState:function(){return dc(Ca)},useDebugValue:Yf,useDeferredValue:function(t,n){var a=xn();return Q0(a,tn.memoizedState,t,n)},useTransition:function(){var t=dc(Ca)[0],n=xn().memoizedState;return[typeof t=="boolean"?t:Yo(t),n]},useSyncExternalStore:A0,useId:eg,useHostTransitionStatus:Kf,useFormState:F0,useActionState:F0,useOptimistic:function(t,n){var a=xn();return L0(a,tn,t,n)},useMemoCache:Gf,useCacheRefresh:ng,useEffectEvent:X0},Hy={readContext:Bn,use:fc,useCallback:Z0,useContext:Bn,useEffect:qf,useImperativeHandle:j0,useInsertionEffect:W0,useLayoutEffect:q0,useMemo:K0,useReducer:kf,useRef:V0,useState:function(){return kf(Ca)},useDebugValue:Yf,useDeferredValue:function(t,n){var a=xn();return tn===null?jf(a,t,n):Q0(a,tn.memoizedState,t,n)},useTransition:function(){var t=kf(Ca)[0],n=xn().memoizedState;return[typeof t=="boolean"?t:Yo(t),n]},useSyncExternalStore:A0,useId:eg,useHostTransitionStatus:Kf,useFormState:G0,useActionState:G0,useOptimistic:function(t,n){var a=xn();return tn!==null?L0(a,tn,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Gf,useCacheRefresh:ng,useEffectEvent:X0};function Jf(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:M({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var $f={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=_i(),c=ts(r);c.payload=n,a!=null&&(c.callback=a),n=es(t,c,r),n!==null&&(oi(n,t,r),Vo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=_i(),c=ts(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=es(t,c,r),n!==null&&(oi(n,t,r),Vo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=_i(),r=ts(a);r.tag=2,n!=null&&(r.callback=n),n=es(t,r,a),n!==null&&(oi(n,t,a),Vo(n,t,a))}};function lg(t,n,a,r,c,u,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,u,g):n.prototype&&n.prototype.isPureReactComponent?!Oo(a,r)||!Oo(c,u):!0}function cg(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&$f.enqueueReplaceState(n,n.state,null)}function Ws(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=M({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function ug(t){Xl(t)}function fg(t){console.error(t)}function dg(t){Xl(t)}function vc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function hg(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function td(t,n,a){return a=ts(a),a.tag=3,a.payload={element:null},a.callback=function(){vc(t,n)},a}function pg(t){return t=ts(t),t.tag=3,t}function mg(t,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var u=r.value;t.payload=function(){return c(u)},t.callback=function(){hg(n,a,r)}}var g=a.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){hg(n,a,r),typeof c!="function"&&(cs===null?cs=new Set([this]):cs.add(this));var C=r.stack;this.componentDidCatch(r.value,{componentStack:C!==null?C:""})})}function Gy(t,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&zs(n,a,c,!0),a=Fn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return qn===null?Bc():a.alternate===null&&vn===0&&(vn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===ic?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Bd(t,r,c)),!1;case 22:return a.flags|=65536,r===ic?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Bd(t,r,c)),!1}throw Error(s(435,a.tag))}return Bd(t,r,c),Bc(),!1}if(De)return n=Fn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==Sf&&(t=Error(s(422),{cause:r}),zo(Ci(t,a)))):(r!==Sf&&(n=Error(s(423),{cause:r}),zo(Ci(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,r=Ci(r,a),c=td(t.stateNode,r,c),Nf(t,c),vn!==4&&(vn=2)),!1;var u=Error(s(520),{cause:r});if(u=Ci(u,a),nl===null?nl=[u]:nl.push(u),vn!==4&&(vn=2),n===null)return!0;r=Ci(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=td(a.stateNode,r,t),Nf(a,t),!1;case 1:if(n=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(cs===null||!cs.has(u))))return a.flags|=65536,c&=-c,a.lanes|=c,c=pg(c),mg(c,t,a,r),Nf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var ed=Error(s(461)),En=!1;function wn(t,n,a,r){n.child=t===null?x0(n,null,a,r):ks(n,t.child,a,r)}function gg(t,n,a,r,c){a=a.render;var u=n.ref;if("ref"in r){var g={};for(var C in r)C!=="ref"&&(g[C]=r[C])}else g=r;return Bs(n),r=zf(t,n,a,g,u,c),C=Bf(),t!==null&&!En?(Ff(t,n,c),Na(t,n,c)):(De&&C&&Kl(n),n.flags|=1,wn(t,n,r,c),n.child)}function vg(t,n,a,r,c){if(t===null){var u=a.type;return typeof u=="function"&&!gf(u)&&u.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=u,_g(t,n,u,r,c)):(t=jl(a.type,null,r,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,!cd(t,c)){var g=u.memoizedProps;if(a=a.compare,a=a!==null?a:Oo,a(g,r)&&t.ref===n.ref)return Na(t,n,c)}return n.flags|=1,t=ba(u,r),t.ref=n.ref,t.return=n,n.child=t}function _g(t,n,a,r,c){if(t!==null){var u=t.memoizedProps;if(Oo(u,r)&&t.ref===n.ref)if(En=!1,n.pendingProps=r=u,cd(t,c))(t.flags&131072)!==0&&(En=!0);else return n.lanes=t.lanes,Na(t,n,c)}return nd(t,n,a,r,c)}function xg(t,n,a,r){var c=r.children,u=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,t!==null){for(r=n.child=t.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~u}else r=0,n.child=null;return Sg(t,n,u,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&ec(n,u!==null?u.cachePool:null),u!==null?M0(n,u):Lf(),E0(n);else return r=n.lanes=536870912,Sg(t,n,u!==null?u.baseLanes|a:a,a,r)}else u!==null?(ec(n,u.cachePool),M0(n,u),as(),n.memoizedState=null):(t!==null&&ec(n,null),Lf(),as());return wn(t,n,c,a),n.child}function Zo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Sg(t,n,a,r,c){var u=Af();return u=u===null?null:{parent:yn._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},t!==null&&ec(n,null),Lf(),E0(n),t!==null&&zs(t,n,r,!0),n.childLanes=c,null}function _c(t,n){return n=xc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function yg(t,n,a){return ks(n,t.child,null,a),t=_c(n,n.pendingProps),t.flags|=2,pi(n),n.memoizedState=null,t}function Vy(t,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(De){if(r.mode==="hidden")return t=_c(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Zo(null,t);if(Of(n),(t=an)?(t=Yv(t,Li),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:ja!==null?{id:Ji,overflow:$i}:null,retryLane:536870912,hydrationErrors:null},a=a0(t),a.return=n,n.child=a,Dn=n,an=null)):t=null,t===null)throw Ka(n);return n.lanes=536870912,null}return _c(n,r)}var u=t.memoizedState;if(u!==null){var g=u.dehydrated;if(Of(n),c)if(n.flags&256)n.flags&=-257,n=yg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(En||zs(t,n,a,!1),c=(a&t.childLanes)!==0,En||c){if(ns.current===null){if(r=nn,r!==null&&(g=Wa(r,a),g!==0&&g!==u.retryLane))throw u.retryLane=g,Us(t,g),oi(r,t,g),ed;Bc()}n=yg(t,n,a)}else t=u.treeContext,an=Oi(g.nextSibling),Dn=n,De=!0,Za=null,Li=!1,t!==null&&o0(n,t),n=_c(n,r),n.flags|=134221824;return n}return t=ba(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Dr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function nd(t,n,a,r,c){return Bs(n),a=zf(t,n,a,r,void 0,c),r=Bf(),t!==null&&!En?(Ff(t,n,c),Na(t,n,c)):(De&&r&&Kl(n),n.flags|=1,wn(t,n,a,c),n.child)}function Mg(t,n,a,r,c,u){return Bs(n),n.updateQueue=null,a=T0(n,r,a,c),b0(t),r=Bf(),t!==null&&!En?(Ff(t,n,u),Na(t,n,u)):(De&&r&&Kl(n),n.flags|=1,wn(t,n,a,u),n.child)}function Eg(t,n,a,r,c){if(Bs(n),n.stateNode===null){var u=yr,g=a.contextType;typeof g=="object"&&g!==null&&(u=Bn(g)),u=new a(r,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=$f,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=r,u.state=n.memoizedState,u.refs={},Rf(n),g=a.contextType,u.context=typeof g=="object"&&g!==null?Bn(g):yr,u.state=n.memoizedState,g=a.getDerivedStateFromProps,typeof g=="function"&&(Jf(n,a,g,r),u.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(g=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),g!==u.state&&$f.enqueueReplaceState(u,u.state,null),Xo(n,r,u,c),ko(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){u=n.stateNode;var C=n.memoizedProps,F=Ws(a,C);u.props=F;var $=u.context,dt=a.contextType;g=yr,typeof dt=="object"&&dt!==null&&(g=Bn(dt));var Et=a.getDerivedStateFromProps;dt=typeof Et=="function"||typeof u.getSnapshotBeforeUpdate=="function",C=n.pendingProps!==C,dt||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(C||$!==g)&&cg(n,u,r,g),$a=!1;var K=n.memoizedState;u.state=K,Xo(n,r,u,c),ko(),$=n.memoizedState,C||K!==$||$a?(typeof Et=="function"&&(Jf(n,a,Et,r),$=n.memoizedState),(F=$a||lg(n,a,F,r,K,$,g))?(dt||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=$),u.props=r,u.state=$,u.context=g,r=F):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{u=n.stateNode,Cf(t,n),g=n.memoizedProps,dt=Ws(a,g),u.props=dt,Et=n.pendingProps,K=u.context,$=a.contextType,F=yr,typeof $=="object"&&$!==null&&(F=Bn($)),C=a.getDerivedStateFromProps,($=typeof C=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(g!==Et||K!==F)&&cg(n,u,r,F),$a=!1,K=n.memoizedState,u.state=K,Xo(n,r,u,c),ko();var lt=n.memoizedState;g!==Et||K!==lt||$a||t!==null&&t.dependencies!==null&&$l(t.dependencies)?(typeof C=="function"&&(Jf(n,a,C,r),lt=n.memoizedState),(dt=$a||lg(n,a,dt,r,K,lt,F)||t!==null&&t.dependencies!==null&&$l(t.dependencies))?($||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(r,lt,F),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(r,lt,F)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||g===t.memoizedProps&&K===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&K===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=lt),u.props=r,u.state=lt,u.context=F,r=dt):(typeof u.componentDidUpdate!="function"||g===t.memoizedProps&&K===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&K===t.memoizedState||(n.flags|=1024),r=!1)}return u=r,Dr(t,n),r=(n.flags&128)!==0,u||r?(u=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,t!==null&&r?(n.child=ks(n,t.child,null,c),n.child=ks(n,null,a,c)):wn(t,n,a,c),n.memoizedState=u.state,t=n.child):t=Na(t,n,c),t}function bg(t,n,a,r){return Ps(),n.flags|=256,wn(t,n,a,r),n.child}var id={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ad(t){return{baseLanes:t,cachePool:h0()}}function sd(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=vi),t}function Tg(t,n,a){var r=n.pendingProps,c=!1,u=(n.flags&128)!==0,g;if((g=u)||(g=t!==null&&t.memoizedState===null?!1:(Hn.current&2)!==0),g&&(c=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,t===null){if(De){if(c?is(n):as(),(t=an)?(t=Yv(t,Li),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:ja!==null?{id:Ji,overflow:$i}:null,retryLane:536870912,hydrationErrors:null},a=a0(t),a.return=n,n.child=a,Dn=n,an=null)):t=null,t===null)throw Ka(n);return ah(t)?n.lanes=32:n.lanes=536870912,null}return u=r.children,r=r.fallback,c?(as(),c=n.mode,u=xc({mode:"hidden",children:u},c),r=Os(r,c,a,null),u.return=n,r.return=n,u.sibling=r,n.child=u,r=n.child,r.memoizedState=ad(a),r.childLanes=sd(t,g,a),n.memoizedState=id,Zo(null,r)):(is(n),rd(n,u))}var C=t.memoizedState;if(C!==null){var F=C.dehydrated;if(F!==null)return ky(t,n,u,g,r,F,C,a)}return c?(as(),c=r.fallback,u=n.mode,C=t.child,F=C.sibling,r=ba(C,{mode:"hidden",children:r.children}),r.subtreeFlags=C.subtreeFlags&1206910976,F!==null?c=ba(F,c):(c=Os(c,u,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,Zo(null,r),r=n.child,c=t.child.memoizedState,c===null?c=ad(a):(u=c.cachePool,u!==null?(C=yn._currentValue,u=u.parent!==C?{parent:C,pool:C}:u):u=h0(),c={baseLanes:c.baseLanes|a,cachePool:u}),r.memoizedState=c,r.childLanes=sd(t,g,a),n.memoizedState=id,Zo(t.child,r)):(is(n),a=t.child,t=a.sibling,a=ba(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(g=n.deletions,g===null?(n.deletions=[t],n.flags|=16):g.push(t)),n.child=a,n.memoizedState=null,a)}function rd(t,n){return n=xc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function xc(t,n){return t=ii(22,t,null,n),t.lanes=0,t}function Sc(t,n,a){return ks(n,t.child,null,a),t=rd(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function ky(t,n,a,r,c,u,g,C){if(a)return n.flags&256?(is(n),n.flags&=-257,Sc(t,n,C)):n.memoizedState!==null?(as(),n.child=t.child,n.flags|=128,null):(as(),u=c.fallback,g=n.mode,c=xc({mode:"visible",children:c.children},g),u=Os(u,g,C,null),u.flags|=2,c.return=n,u.return=n,c.sibling=u,n.child=c,ks(n,t.child,null,C),c=n.child,c.memoizedState=ad(C),c.childLanes=sd(t,r,C),n.memoizedState=id,Zo(null,c));if(is(n),ah(u)){if(r=u.nextSibling&&u.nextSibling.dataset,r)var F=r.dgst;return r=F,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,zo({value:c,source:null,stack:null})),Sc(t,n,C)}if(En||zs(t,n,C,!1),r=(C&t.childLanes)!==0,En||r){if(ns.current!==null)return Sc(t,n,C);if(r=nn,r!==null&&(c=Wa(r,C),c!==0&&c!==g.retryLane))throw g.retryLane=c,Us(t,c),oi(r,t,c),ed;return ih(u)||Bc(),Sc(t,n,C)}return ih(u)?(n.flags|=192,n.child=t.child,null):(t=g.treeContext,an=Oi(u.nextSibling),Dn=n,De=!0,Za=null,Li=!1,t!==null&&o0(n,t),n=rd(n,c.children),n.flags|=134221824,n)}function Ag(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Jl(t.return,n,a)}function wg(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&oc(a)===null&&(n=t),t=t.sibling}return n}function yc(t,n,a,r,c,u){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:u}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=r,g.tail=a,g.tailMode=c,g.treeForkCount=u)}function od(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function ld(t,n,a){var r=n.pendingProps,c=r.revealOrder,u=r.tail;r=r.children;var g=Hn.current;if(n.flags&128)return Wo(n,g),null;var C=(g&2)!==0;if(C?(g=g&1|2,n.flags|=128):g&=1,Wo(n,g),c==="backwards"&&t!==null?(od(t),wn(t,n,r,a),od(t)):wn(t,n,r,a),r=De?Io:0,!C&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Ag(t,a,n);else if(t.tag===19)Ag(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=wg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,od(n)),yc(n,!0,c,null,u,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&oc(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}yc(n,!0,a,null,u,r);break;case"together":yc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=wg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),yc(n,!1,c,a,u,r)}return n.child}function Rg(t,n,a){var r=n.pendingProps;return Qa(n,n.type,r.value),wn(t,n,r.children,a),n.child}function Na(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),ls|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(zs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=ba(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ba(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function cd(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&$l(t)))}function Xy(t,n,a){switch(n.tag){case 3:Re(n,n.stateNode.containerInfo),Qa(n,yn,t.memoizedState.cache),Ps();break;case 27:case 5:ln(n);break;case 4:Re(n,n.stateNode.containerInfo);break;case 10:Qa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Of(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return is(n),n.flags|=128,null;r=zs(t,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?Tg(t,n,a):(is(n),t=Na(t,n,a),t!==null?t.sibling:null)}is(n);break;case 19:if(n.flags&128)return ld(t,n,a);if(c=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(zs(t,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return ld(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Wo(n,Hn.current),r)break;return null;case 22:return n.lanes=0,xg(t,n,a,n.pendingProps);case 24:Qa(n,yn,t.memoizedState.cache)}return Na(t,n,a)}function Cg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)En=!0;else{if(!cd(t,a)&&(n.flags&128)===0)return En=!1,Xy(t,n,a);En=(t.flags&131072)!==0}else En=!1,De&&(n.flags&1048576)!==0&&r0(n,Io,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Gs(n.elementType),n.type=t,typeof t=="function")gf(t)?(r=Ws(t,r),n.tag=1,n=Eg(null,n,t,r,a)):(n.tag=0,n=nd(null,n,t,r,a));else{if(t!=null){var c=t.$$typeof;if(c===B){n.tag=11,n=gg(null,n,t,r,a);break t}else if(c===et){n.tag=14,n=vg(null,n,t,r,a);break t}else if(c===tt){n.tag=10,n.type=t,n=Rg(null,n,a);break t}}throw n=Ot(t)||t,Error(s(306,n,""))}}return n;case 0:return nd(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=Ws(r,n.pendingProps),Eg(t,n,r,c,a);case 3:t:{if(Re(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var u=n.memoizedState;c=u.element,Cf(t,n),Xo(n,r,null,a);var g=n.memoizedState;if(r=g.cache,Qa(n,yn,r),r!==u.cache&&Ef(n,[yn],a,!0),ko(),r=g.element,u.isDehydrated)if(u={element:r,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=bg(t,n,r,a);break t}else if(r!==c){c=Ci(Error(s(424)),n),zo(c),n=bg(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(an=Oi(t.firstChild),Dn=n,De=!0,Za=null,Li=!0,a=x0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Ps(),r===c){n=Na(t,n,a);break t}wn(t,n,r,a)}n=n.child}return n;case 26:return Dr(t,n),t===null?(a=t_(n.type,null,n.pendingProps,null))?n.memoizedState=a:De||(n.stateNode=Uv(n.type,n.pendingProps,ne.current,n)):n.memoizedState=t_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return ln(n),t===null&&De&&(r=n.stateNode=Kv(n.type,n.pendingProps,ne.current),Dn=n,Li=!0,c=an,ds(n.type)?(sh=c,an=Oi(r.firstChild)):an=c),wn(t,n,n.pendingProps.children,a),Dr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&De&&((c=r=an)&&(r=BM(r,n.type,n.pendingProps,Li),r!==null?(n.stateNode=r,Dn=n,an=Oi(r.firstChild),Li=!1,c=!0):c=!1),c||Ka(n)),ln(n),c=n.type,u=n.pendingProps,g=t!==null?t.memoizedProps:null,r=u.children,Kd(c,u)?r=null:g!==null&&Kd(c,g)&&(n.flags|=32),n.memoizedState!==null&&(c=zf(t,n,Uy,null,null,a),Zr._currentValue=c),Dr(t,n),wn(t,n,r,a),n.child;case 6:return t===null&&De&&((t=a=an)&&(a=FM(a,n.pendingProps,Li),a!==null?(n.stateNode=a,Dn=n,an=null,t=!0):t=!1),t||Ka(n)),null;case 13:return Tg(t,n,a);case 4:return Re(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=ks(n,null,r,a):wn(t,n,r,a),n.child;case 11:return gg(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Dr(t,n),wn(t,n,r,a),n.child;case 8:return wn(t,n,n.pendingProps.children,a),n.child;case 12:return wn(t,n,n.pendingProps.children,a),n.child;case 10:return Rg(t,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,Bs(n),c=Bn(c),r=r(c),n.flags|=1,wn(t,n,r,a),n.child;case 14:return vg(t,n,n.type,n.pendingProps,a);case 15:return _g(t,n,n.type,n.pendingProps,a);case 19:return ld(t,n,a);case 31:return Vy(t,n,a);case 22:return xg(t,n,a,n.pendingProps);case 24:return Bs(n),r=Bn(yn),t===null?(c=Af(),c===null&&(c=nn,u=bf(),c.pooledCache=u,u.refCount++,u!==null&&(c.pooledCacheLanes|=a),c=u),n.memoizedState={parent:r,cache:c},Rf(n),Qa(n,yn,c)):((t.lanes&a)!==0&&(Cf(t,n),Xo(n,null,null,a),ko()),c=t.memoizedState,u=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Qa(n,yn,r)):(r=u.cache,Qa(n,yn,r),r!==c.cache&&Ef(n,[yn],a,!0))),wn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:De&&Kl(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Dr(t,n),wn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Da(t){t.flags|=4}function ud(t,n,a,r,c){var u;if((u=(t.mode&32)!==0)&&(u=a===null?a_(n,r):a_(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),u){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(uv())t.flags|=8192;else throw Vs=ic,wf}else t.flags&=-16777217}function Ng(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!s_(n))if(uv())t.flags|=8192;else throw Vs=ic,wf}function Mc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?cr():536870912,t.lanes|=n,Ir|=n)}function Ko(t,n){if(!De)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function sn(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function Wy(t,n,a){var r=n.pendingProps;switch(xf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return sn(n),null;case 1:return sn(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),wa(yn),j(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(br(n)?Da(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,yf())),sn(n),null;case 26:var c=n.type,u=n.memoizedState;return t===null?(Da(n),u!==null?(sn(n),Ng(n,u)):(sn(n),ud(n,c,null,r,a))):u?u!==t.memoizedState?(Da(n),sn(n),Ng(n,u)):(sn(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&Da(n),sn(n),ud(n,c,t,r,a)),null;case 27:if(Ce(n),a=ne.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Da(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return sn(n),n.subtreeFlags&=-33554433,null}t=Oe.current,br(n)?l0(n):(t=Kv(c,r,a),n.stateNode=t,Da(n))}return sn(n),n.subtreeFlags&=-33554433,null;case 5:if(Ce(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Da(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return sn(n),n.subtreeFlags&=-33554433,null}if(u=Oe.current,br(n))l0(n);else{var g=ol(ne.current);switch(u){case 1:u=g.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:u=g.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":u=g.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":u=g.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":u=g.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof r.is=="string"?g.createElement("select",{is:r.is}):g.createElement("select"),r.multiple?u.multiple=!0:r.size&&(u.size=r.size);break;default:u=typeof r.is=="string"?g.createElement(c,{is:r.is}):g.createElement(c)}}u[An]=n,u[zn]=r;t:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)u.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break t;for(;g.sibling===null;){if(g.return===null||g.return===n)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=u;t:switch(Vn(u,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Da(n)}}return sn(n),n.subtreeFlags&=-33554433,ud(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&Da(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=ne.current,br(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,c=Dn,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}t[An]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||Cv(t.nodeValue,a)),t||Ka(n,!0)}else t=ol(t).createTextNode(r),t[An]=n,n.stateNode=t}return sn(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=br(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[An]=n}else Ps(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;sn(n),t=!1}else a=yf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(pi(n),n):(pi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return sn(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=br(n),r!==null&&r.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[An]=n}else Ps(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;sn(n),c=!1}else c=yf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(pi(n),n):(pi(n),null)}return pi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),u=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(u=r.memoizedState.cachePool.pool),u!==c&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Mc(n,n.updateQueue),sn(n),null);case 4:return j(),t===null&&Wd(n.stateNode.containerInfo),n.flags|=67108864,sn(n),null;case 10:return wa(n.type),sn(n),null;case 19:if(Pf(n),r=n.memoizedState,r===null)return sn(n),null;if(c=(n.flags&128)!==0,u=r.rendering,u===null)if(c)Ko(r,!1);else{if(vn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(u=oc(t),u!==null){for(n.flags|=128,Ko(r,!1),t=u.updateQueue,n.updateQueue=t,Mc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)i0(a,t),a=a.sibling;return Wo(n,Hn.current&1|2),De&&Ta(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&mt()>Oc&&(n.flags|=128,c=!0,Ko(r,!1),n.lanes=4194304)}else{if(!c)if(t=oc(u),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,Mc(n,t),Ko(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!u.alternate&&!De)return sn(n),null}else 2*mt()-r.renderingStartTime>Oc&&a!==536870912&&(n.flags|=128,c=!0,Ko(r,!1),n.lanes=4194304);r.isBackwards?(u.sibling=n.child,n.child=u):(t=r.last,t!==null?t.sibling=u:n.child=u,r.last=u)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=mt(),t.sibling=null,u=Hn.current,u=c?u&1|2:u&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||De?Wo(n,u):(a=u,_t(Fn,n),_t(Hn,a),qn===null&&(qn=n)),De&&Ta(n,r.treeForkCount),t}return sn(n),null;case 22:case 23:return pi(n),Uf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(sn(n),n.subtreeFlags&6&&(n.flags|=8192)):sn(n),a=n.updateQueue,a!==null&&Mc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&ce(Hs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),wa(yn),sn(n),null;case 25:return null;case 30:return n.flags|=33554432,sn(n),null}throw Error(s(156,n.tag))}function qy(t,n){switch(xf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return wa(yn),j(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Ce(n),null;case 31:if(n.memoizedState!==null){if(pi(n),n.alternate===null)throw Error(s(340));Ps()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(pi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Ps()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Pf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return j(),null;case 10:return wa(n.type),null;case 22:case 23:return pi(n),Uf(),t!==null&&ce(Hs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return wa(yn),null;case 25:return null;default:return null}}function Dg(t,n){switch(xf(n),n.tag){case 3:wa(yn),j();break;case 26:case 27:case 5:Ce(n);break;case 4:j();break;case 31:n.memoizedState!==null&&pi(n);break;case 13:pi(n);break;case 19:Pf(n);break;case 10:wa(n.type);break;case 22:case 23:pi(n),Uf(),t!==null&&ce(Hs);break;case 24:wa(yn)}}function Qo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&t)===t){r=void 0;var u=a.create,g=a.inst;r=u(),g.destroy=r}a=a.next}while(a!==c)}}catch(C){Qe(n,n.return,C)}}function ss(t,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var u=c.next;r=u;do{if((r.tag&t)===t){var g=r.inst,C=g.destroy;if(C!==void 0){g.destroy=void 0,c=n;var F=a,$=C;try{$()}catch(dt){Qe(c,F,dt)}}}r=r.next}while(r!==u)}}catch(dt){Qe(n,n.return,dt)}}function Lg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{y0(n,a)}catch(r){Qe(t,t.return,r)}}}function Ug(t,n,a){a.props=Ws(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Qe(t,n,r)}}function ta(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var c=t.stateNode,u=Ma(t.memoizedProps,c);(c.ref===null||c.ref.name!==u)&&(c.ref=Hv(u)),r=c.ref;break;case 7:if(t.stateNode===null){var g=new xi(t);v(t.child,!1,IM,g,void 0,void 0),t.stateNode=g}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(C){Qe(t,n,C)}}function Gn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){Qe(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Qe(t,n,c)}else a.current=null}function Ec(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)qv(t.stateNode,n[a])}function Og(t){for(var n=t.return;n!==null&&(dd(n)&&qv(t.stateNode,n.stateNode),!fd(n));)n=n.return}function Jo(t){for(var n=t.return;n!==null&&(dd(n)&&zM(t.stateNode,n.stateNode),!fd(n));)n=n.return}function fd(t){return t.tag===5||t.tag===3||t.tag===27}function dd(t){return t&&t.tag===7&&t.stateNode!==null}function hd(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){Qe(t,t.return,c)}}function pd(t,n,a){try{var r=t.stateNode;_M(r,t.type,a,n),r[zn]=n}catch(c){Qe(t,t.return,c)}}function Pg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ds(t.type)||t.tag===4}function md(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Pg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ds(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function gd(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Qi)),Ec(t,r),pe=!0;else if(c!==4&&(c===27&&(Ec(t,r),r=null,ds(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(gd(t,n,a,r),t=t.sibling;t!==null;)gd(t,n,a,r),t=t.sibling}function bc(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Ec(t,r),pe=!0;else if(c!==4&&(c===27&&(Ec(t,r),r=null,ds(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(bc(t,n,a,r),t=t.sibling;t!==null;)bc(t,n,a,r),t=t.sibling}function Ig(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Vn(n,r,a),n[An]=t,n[zn]=a}catch(u){Qe(t,t.return,u)}}var Tc=!1,mi=null;function zg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Tc=!0)}var ea=null;function Bg(){var t=ea;return ea=null,t}var ai=0;function Lr(t,n,a,r,c){return ai=0,Fg(t.child,n,a,r,c)}function Fg(t,n,a,r,c){for(var u=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(r!==null){var C=$d(g);r.push(C),C.view&&(u=!0)}else u||$d(g).view&&(u=!0);Tc=!0,Bv(g,ai===0?n:n+"_"+ai,a),ai++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||Fg(t.child,n,a,r,c)&&(u=!0));t=t.sibling}return u}function na(t,n){for(;t!==null;)t.tag===5?Fv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||na(t.child,n)),t=t.sibling}function Ac(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Ac(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=Ea(n.default,n.share),n!=="none"&&(Lr(t,a,n,null,!1)||na(t.child,!1))}t=t.sibling}}function vd(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,c=Ma(r,a),u=Ea(r.default,a.paired?r.share:r.enter);u!=="none"?Lr(t,c,u,null,!1)?(Ac(t),a.paired||n||Hr(t,r.onEnter)):na(t.child,!1):Ac(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)vd(t,n),t=t.sibling;else Ac(t)}function _d(t){if(mi!==null&&mi.size!==0){var n=mi;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var u=Ea(a.default,a.share);if(u!=="none"&&(Lr(t,r,u,null,!1)?(u=t.stateNode,c.paired=u,u.paired=c,Hr(t,a.onShare)):na(t.child,!1)),n.delete(r),n.size===0)break}}}_d(t)}t=t.sibling}}}function xd(t){if(t.tag===30){var n=t.memoizedProps,a=Ma(n,t.stateNode),r=mi!==null?mi.get(a):void 0,c=Ea(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(Lr(t,a,c,null,!1)?r!==void 0?(c=t.stateNode,r.paired=c,c.paired=r,mi.delete(a),Hr(t,n.onShare)):Hr(t,n.onExit):na(t.child,!1)),mi!==null&&_d(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)xd(t),t=t.sibling;else mi!==null&&_d(t)}function Hg(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=Ma(n,t.stateNode);n=Ea(n.default,n.update),t.flags&=-5,n!=="none"&&Lr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Hg(t);t=t.sibling}}function Sd(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,na(t.child,!1))}Sd(t)}t=t.sibling}}function wc(t){if(t.tag===30)t.stateNode.paired=null,na(t.child,!1),Sd(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)wc(t),t=t.sibling;else Sd(t)}function Gg(t){for(t=t.child;t!==null;)t.tag===30?na(t.child,!1):(t.subtreeFlags&33554432)!==0&&Gg(t),t=t.sibling}function yd(t,n,a,r,c,u,g){for(var C=!1;n!==null;){if(n.tag===5){var F=n.stateNode;if(u!==null&&ai<u.length){var $=u[ai],dt=$d(F);($.view||dt.view)&&(C=!0);var Et;if(Et=(t.flags&4)===0)if(dt.clip)Et=!0;else{Et=$.rect;var K=dt.rect;Et=Et.y!==K.y||Et.x!==K.x||Et.height!==K.height||Et.width!==K.width}Et&&(t.flags|=4),dt.abs?dt=!$.abs:($=$.rect,dt=dt.rect,dt=$.height!==dt.height||$.width!==dt.width),dt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Bv(F,ai===0?a:a+"_"+ai,c),C&&(t.flags&4)!==0||(ea===null&&(ea=[]),ea.push(F,ai===0?r:r+"_"+ai,n.memoizedProps)),ai++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&g?t.flags|=n.flags&32:yd(t,n.child,a,r,c,u,g)&&(C=!0));n=n.sibling}return C}function Vg(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,c=Ma(a,r),u=Ea(a.default,a.update),g;g=t.memoizedState,t.memoizedState=null,r=t;var C=t.child;ai=0,c=yd(r,C,c,c,u,g,!1),(t.flags&4)!==0&&c&&Hr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Vg(t);t=t.sibling}}var Ln=!1,je=!1,ia=!1,Md=!1,kg=typeof WeakSet=="function"?WeakSet:Set,Un=null,aa=!1,$o=!1,Rc=!1,Ed=!1;function Yy(t,n,a){if(t=t.containerInfo,jd=Kr,t=Ym(t),cf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var u=c.anchorOffset,g=c.focusNode;c=c.focusOffset;try{r.nodeType,g.nodeType}catch{r=null;break t}var C=0,F=-1,$=-1,dt=0,Et=0,K=t,lt=null;e:for(;;){for(var qt;K!==r||u!==0&&K.nodeType!==3||(F=C+u),K!==g||c!==0&&K.nodeType!==3||($=C+c),K.nodeType===3&&(C+=K.nodeValue.length),(qt=K.firstChild)!==null;)lt=K,K=qt;for(;;){if(K===t)break e;if(lt===r&&++dt===u&&(F=C),lt===g&&++Et===c&&($=C),(qt=K.nextSibling)!==null)break;K=lt,lt=K.parentNode}K=qt}r=F===-1||$===-1?null:{start:F,end:$}}else r=null}r=r||{start:0,end:0}}else r=null;for(Zd={focusedElem:t,selectionRange:r},Kr=!1,a=(a&335544064)===a,Un=n,n=a?9270:1024;Un!==null;){if(t=Un,a&&(r=t.deletions,r!==null))for(u=0;u<r.length;u++)a&&xd(r[u]);if(t.alternate===null&&(t.flags&2)!==0)a&&zg(t),Cc(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&xd(r),Cc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&zg(t),Cc(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Un=r):(a&&Hg(t),Cc(a))}}mi=null}function Cc(t){for(;Un!==null;){var n=Un,a=t,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var u=n.stateNode;try{var g=Ws(n.type,c);a=u.getSnapshotBeforeUpdate(g,r),u.__reactInternalSnapshotBeforeUpdate=a}catch(C){Qe(n,n.return,C)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)nh(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":nh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=Ma(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=Ea(c.default,c.update),c!=="none"&&Lr(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Un=r;break}Un=n.return}}function Xg(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:sa(t,a),r&4&&Qo(5,a);break;case 1:if(sa(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(g){Qe(a,a.return,g)}else{var c=Ws(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(g){Qe(a,a.return,g)}}r&64&&Lg(a),r&512&&ta(a,a.return);break;case 3:if(sa(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{y0(t,n)}catch(g){Qe(a,a.return,g)}}break;case 27:n===null&&r&4&&Ig(a);case 26:case 5:sa(t,a),n===null&&r&4&&hd(a),r&512&&ta(a,a.return);break;case 12:sa(t,a);break;case 31:sa(t,a),r&4&&jg(t,a);break;case 13:sa(t,a),r&4&&Zg(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=sM.bind(null,a),HM(t,a))));break;case 22:if(r=a.memoizedState!==null||Ln,!r){var u=n!==null&&n.memoizedState!==null||je;n=Ln,c=je,Ln=r,(je=u)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),ki(t,a,r)):sa(t,a),Ln=n,je=c}break;case 30:sa(t,a),r&512&&ta(a,a.return);break;case 7:r&512&&ta(a,a.return);default:sa(t,a)}}function bd(t,n){for(t=t.child;t!==null;)Wg(t,n),t=t.sibling}function Wg(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=t.stateNode,u=t.memoizedProps.style,g=u!=null&&u.hasOwnProperty("display")?u.display:null;c.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(F){Qe(t,t.return,F)}Td(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,pe=!0}catch(F){Qe(t,t.return,F)}break;case 18:try{var C=t.stateNode;n?zv(C,!0):zv(t.stateNode,!1)}catch(F){Qe(t,t.return,F)}break;case 22:case 23:t.memoizedState===null&&bd(t,n);break;default:bd(t,n)}}function Td(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:Wg(a,r);break t;case 22:a.memoizedState===null&&Td(a,r);break t;default:Td(a,r)}}t=t.sibling}}function qg(t){var n=t.alternate;n!==null&&(t.alternate=null,qg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ut(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var cn=null,si=!1;function Gi(t,n,a){for(a=a.child;a!==null;)Yg(t,n,a),a=a.sibling}function Yg(t,n,a){if(fe&&typeof fe.onCommitFiberUnmount=="function")try{fe.onCommitFiberUnmount(oe,a)}catch{}switch(a.tag){case 26:je||Gn(a,n),Gi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!je&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:je||Gn(a,n),Jo(a);var r=cn,c=si;ds(a.type)&&(cn=a.stateNode,si=!1),Gi(t,n,a),Qv(a.stateNode,a.type,a.memoizedProps),cn=r,si=c;break;case 5:je||Gn(a,n),Jo(a);case 6:if(a.tag===6&&Jo(a),r=cn,c=si,cn=null,Gi(t,n,a),cn=r,si=c,cn!==null)if(si)try{(cn.nodeType===9?cn.body:cn.nodeName==="HTML"?cn.ownerDocument.body:cn).removeChild(a.stateNode),pe=!0}catch(u){Qe(a,n,u)}else try{cn.removeChild(a.stateNode),pe=!0}catch(u){Qe(a,n,u)}break;case 18:cn!==null&&(si?(t=cn,Iv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Qr(t)):Iv(cn,a.stateNode));break;case 4:r=cn,c=si,cn=a.stateNode.containerInfo,si=!0,Gi(t,n,a),cn=r,si=c;break;case 0:case 11:case 14:case 15:ss(2,a,n),je||ss(4,a,n),Gi(t,n,a);break;case 1:je||(Gn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Ug(a,n,r)),Gi(t,n,a);break;case 21:Gi(t,n,a);break;case 22:je=(r=je)||a.memoizedState!==null,Gi(t,n,a),je=r;break;case 30:Gn(a,n),Gi(t,n,a);break;case 7:je||Gn(a,n),Gi(t,n,a);break;default:Gi(t,n,a)}}function jg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Qr(t)}catch(a){Qe(n,n.return,a)}}}function Zg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Qr(t)}catch(a){Qe(n,n.return,a)}}function jy(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new kg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new kg),n;default:throw Error(s(435,t.tag))}}function Nc(t,n){var a=jy(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=rM.bind(null,t,r);r.then(c,c)}})}function Qn(t,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var u=r[c],g=t,C=n,F=C;t:for(;F!==null;){switch(F.tag){case 27:if(ds(F.type)){cn=F.stateNode,si=!1;break t}break;case 5:cn=F.stateNode,si=!1;break t;case 3:case 4:cn=F.stateNode.containerInfo,si=!0;break t}F=F.return}if(cn===null)throw Error(s(160));Yg(g,C,u),cn=null,si=!1,g=u.alternate,g!==null&&(g.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Kg(n,t,a),n=n.sibling}var Vi=null;function Kg(t,n,a){var r=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var u=0;u<r.length;u++){var g=r[u];g.ref.impl=g.nextImpl}Qn(n,t,a),Jn(t),c&4&&(ss(3,t,t.return),Qo(3,t),ss(5,t,t.return));break;case 1:Qn(n,t,a),Jn(t),c&512&&(je||r===null||Gn(r,r.return)),c&64&&Ln&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(u=Vi,Qn(n,t,a),Jn(t),c&512&&(je||r===null||Gn(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Ln)t.stateNode=Uv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=u.ownerDocument||u;e:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[Lt]||r[An]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Vn(r,n,a),r[An]=t,Vt(r),n=r;break t;case"link":if(u=i_("link","href",c).get(n+(a.href||""))){for(g=0;g<u.length;g++)if(r=u[g],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(g,1);break e}}r=c.createElement(n),Vn(r,n,a),c.head.appendChild(r);break;case"meta":if(u=i_("meta","content",c).get(n+(a.content||""))){for(g=0;g<u.length;g++)if(r=u[g],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(g,1);break e}}r=c.createElement(n),Vn(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[An]=t,Vt(r),n=r}t.stateNode=n}else Ln||ch(u,t.type,t.stateNode);else t.stateNode=n_(u,a,t.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||je||n.parentNode.removeChild(n)):c.count--,a===null?Ln||ch(u,t.type,t.stateNode):n_(u,a,t.memoizedProps)):a===null&&t.stateNode!==null&&pd(t,t.memoizedProps,r.memoizedProps);break;case 27:Qn(n,t,a),Jn(t),c&512&&(je||r===null||Gn(r,r.return)),r!==null&&c&4&&pd(t,t.memoizedProps,r.memoizedProps);break;case 5:if(u=ia,ia=!1,Qn(n,t,a),ia=u,Jn(t),c&512&&(je||r===null||Gn(r,r.return)),t.flags&32){n=t.stateNode;try{pr(n,""),pe=!0}catch(dt){Qe(t,t.return,dt)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,pd(t,n,r!==null?r.memoizedProps:n)),c&1024&&(Md=!0);break;case 6:if(Qn(n,t,a),Jn(t),c&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,pe=!0}catch(dt){Qe(t,t.return,dt)}}break;case 3:if(pe=!1,Wc=null,u=Vi,Vi=ll(n.containerInfo),Qn(n,t,a),Vi=u,Jn(t),c&4&&r!==null&&r.memoizedState.isDehydrated)try{Qr(n.containerInfo)}catch(dt){Qe(t,t.return,dt)}Md&&(Md=!1,Qg(t)),pe=!1;break;case 4:c=ia,ia=Ln,r=Ns(),u=Vi,Vi=ll(t.stateNode.containerInfo),Qn(n,t,a),Jn(t),Vi=u,pe&&$o&&(Rc=!0),pe=r,ia=c;break;case 12:Qn(n,t,a),Jn(t);break;case 31:Qn(n,t,a),Jn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Nc(t,n)));break;case 13:Qn(n,t,a),Jn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Uc=mt()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Nc(t,n)));break;case 22:u=t.memoizedState!==null,g=r!==null&&r.memoizedState!==null;var C=Ln,F=je,$=ia;Ln=C||u,ia=$||u,je=F||g,Qn(n,t,a),je=F,ia=$,Ln=C,Jn(t),c&8192&&(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||r===null||g||Ln||je||(n=g||je,a=Ln,r=je,Ln=u||Ln,je=n,rs(t,2),Ln=a,je=r),!u&&ia||bd(t,u)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Nc(t,a))));break;case 19:Qn(n,t,a),Jn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Nc(t,n)));break;case 30:c&512&&(je||r===null||Gn(r,r.return)),c=Ns(),u=$o,g=(a&335544064)===a,C=t.memoizedProps,$o=g&&Ea(C.default,C.update)!=="none",Qn(n,t,a),Jn(t),g&&r!==null&&pe&&(t.flags|=4),$o=u,pe=c;break;case 21:break;case 7:c&512&&(je||r===null||Gn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Qn(n,t,a),Jn(t)}}function Jn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(Pg(r)){a=r;break}r=r.return}r=null;for(var c=t.return;c!==null;){if(dd(c)){var u=c.stateNode;r===null?r=[u]:r.push(u)}if(fd(c))break;c=c.return}var g=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var C=a.stateNode,F=md(t);bc(t,F,C,g);break;case 5:var $=a.stateNode;a.flags&32&&(pr($,""),a.flags&=-33);var dt=md(t);bc(t,dt,$,g);break;case 3:case 4:var Et=a.stateNode.containerInfo,K=md(t);gd(t,K,Et,g);break;default:throw Error(s(161))}}catch(lt){Qe(t,t.return,lt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Qg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Qg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Kr=!0,n.reset(),Kr=!1),t=t.sibling}}function Ur(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Jg(n,t),n=n.sibling;else Vg(n)}function Jg(t,n){var a=t.alternate;if(a===null)vd(t,!1);else switch(t.tag){case 3:if(Ed=aa=!1,Bg(),Ur(n,t),!aa&&!Rc){if(t=ea,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var c=t[r+1];Fv(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Ed=!0}ea=null;break;case 5:Ur(n,t);break;case 4:r=aa,aa=!1,Ur(n,t),aa&&(Rc=!0),aa=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?vd(t,!1):Ur(n,t));break;case 30:r=aa,c=Bg(),aa=!1,Ur(n,t),aa&&(t.flags|=4);var u=t.memoizedProps,g=t.stateNode;n=Ma(u,g),g=Ma(a.memoizedProps,g);var C=Ea(u.default,u.update);C==="none"?n=!1:(u=a.memoizedState,a.memoizedState=null,a=t.child,ai=0,n=yd(t,a,n,g,C,u,!0),ai!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Hr(t,t.memoizedProps.onUpdate),ea=c):c!==null&&(c.push.apply(c,ea),ea=c),aa=(t.flags&32)!==0?!0:r;break;default:Ur(n,t)}}function sa(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Xg(t,n.alternate,n),n=n.sibling}function rs(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:ss(4,a,a.return),rs(a,r);break;case 1:Gn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&Ug(a,a.return,c),rs(a,r);break;case 27:(r&2)!==0&&Qv(a.stateNode,a.type,a.memoizedProps);case 5:Gn(a,a.return),a.tag!==5&&a.tag!==27||Jo(a),rs(a,r);break;case 6:Jo(a);break;case 26:Gn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||je||c.parentNode.removeChild(c),rs(a,r);break;case 22:a.memoizedState===null&&rs(a,r);break;case 30:Gn(a,a.return),rs(a,r);break;case 7:Gn(a,a.return);default:rs(a,r)}t=t.sibling}}function ki(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=t,u=n,g=u.flags,C=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:ki(c,u,a),Qo(4,u);break;case 1:if(ki(c,u,a),r=u,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(dt){Qe(r,r.return,dt)}if(r=u,c=r.updateQueue,c!==null){var F=r.stateNode;try{var $=c.shared.hiddenCallbacks;if($!==null)for(c.shared.hiddenCallbacks=null,c=0;c<$.length;c++)S0($[c],F)}catch(dt){Qe(r,r.return,dt)}}C&&g&64&&Lg(u),ta(u,u.return);break;case 27:(a&2)!==0&&Ig(u);case 5:u.tag!==5&&u.tag!==27||Og(u),ki(c,u,a),C&&r===null&&g&4&&hd(u),ta(u,u.return);break;case 6:Og(u);break;case 26:F=u.stateNode,u.memoizedState!==null||F===null||Ln||ch(ll(F.ownerDocument),u.type,F),ki(c,u,a),C&&r===null&&g&4&&hd(u),ta(u,u.return);break;case 12:ki(c,u,a);break;case 31:ki(c,u,a),C&&g&4&&jg(c,u);break;case 13:ki(c,u,a),C&&g&4&&Zg(c,u);break;case 22:u.memoizedState===null&&ki(c,u,a),ta(u,u.return);break;case 30:ki(c,u,a),ta(u,u.return);break;case 7:ta(u,u.return);default:ki(c,u,a)}n=n.sibling}}function Ad(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Bo(a))}function wd(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Bo(t))}function Ui(t,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)$g(t,n,a,r),n=n.sibling;else c&&Gg(n)}function $g(t,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&wc(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:Ui(t,n,a,r),u&2048&&Qo(9,n);break;case 1:Ui(t,n,a,r);break;case 3:Ui(t,n,a,r),c&&Ed&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&Bo(u)));break;case 12:if(u&2048){Ui(t,n,a,r),u=n.stateNode;try{var g=n.memoizedProps,C=g.id,F=g.onPostCommit;typeof F=="function"&&F(C,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch($){Qe(n,n.return,$)}}else Ui(t,n,a,r);break;case 31:Ui(t,n,a,r);break;case 13:Ui(t,n,a,r);break;case 23:break;case 22:g=n.stateNode,C=n.alternate,n.memoizedState!==null?(c&&C!==null&&C.memoizedState===null&&wc(C),g._visibility&2?Ui(t,n,a,r):tl(t,n)):(c&&C!==null&&C.memoizedState!==null&&wc(n),g._visibility&2?Ui(t,n,a,r):(g._visibility|=2,Or(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),u&2048&&Ad(C,n);break;case 24:Ui(t,n,a,r),u&2048&&wd(n.alternate,n);break;case 30:c&&(u=n.alternate,u!==null&&(na(u.child,!0),na(n.child,!0))),Ui(t,n,a,r);break;default:Ui(t,n,a,r)}}function Or(t,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=t,g=n,C=a,F=r,$=g.flags;switch(g.tag){case 0:case 11:case 15:Or(u,g,C,F,c),Qo(8,g);break;case 23:break;case 22:var dt=g.stateNode;g.memoizedState!==null?dt._visibility&2?Or(u,g,C,F,c):tl(u,g):(dt._visibility|=2,Or(u,g,C,F,c)),c&&$&2048&&Ad(g.alternate,g);break;case 24:Or(u,g,C,F,c),c&&$&2048&&wd(g.alternate,g);break;default:Or(u,g,C,F,c)}n=n.sibling}}function tl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,c=r.flags;switch(r.tag){case 22:tl(a,r),c&2048&&Ad(r.alternate,r);break;case 24:tl(a,r),c&2048&&wd(r.alternate,r);break;default:tl(a,r)}n=n.sibling}}var qs=8192;function Ys(t,n,a){if(t.subtreeFlags&qs)for(t=t.child;t!==null;)tv(t,n,a),t=t.sibling}function tv(t,n,a){switch(t.tag){case 26:Ys(t,n,a),t.flags&qs&&(t.memoizedState!==null?t1(a,Vi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&o_(a,t)));break;case 5:Ys(t,n,a),t.flags&qs&&(t=t.stateNode,(n&335544128)===n&&o_(a,t));break;case 3:case 4:var r=Vi;Vi=ll(t.stateNode.containerInfo),Ys(t,n,a),Vi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=qs,qs=16777216,Ys(t,n,a),qs=r):Ys(t,n,a));break;case 30:if((t.flags&qs)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var c=t.stateNode;c.paired=null,mi===null&&(mi=new Map),mi.set(r,c)}Ys(t,n,a);break;default:Ys(t,n,a)}}function ev(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function el(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Un=r,iv(r,t)}ev(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)nv(t),t=t.sibling}function nv(t){switch(t.tag){case 0:case 11:case 15:el(t),t.flags&2048&&ss(9,t,t.return);break;case 3:el(t);break;case 12:el(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Dc(t)):el(t);break;default:el(t)}}function Dc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Un=r,iv(r,t)}ev(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:ss(8,n,n.return),Dc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Dc(n));break;default:Dc(n)}t=t.sibling}}function iv(t,n){for(;Un!==null;){var a=Un;switch(a.tag){case 0:case 11:case 15:ss(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Bo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Un=r;else t:for(a=t;Un!==null;){r=Un;var c=r.sibling,u=r.return;if(qg(r),r===a){Un=null;break t}if(c!==null){c.return=u,Un=c;break t}Un=u}}}var Zy={getCacheForType:function(t){var n=Bn(yn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Bn(yn).controller.signal}},Ky=typeof WeakMap=="function"?WeakMap:Map,Ye=0,nn=null,Le=null,Ie=0,Ke=0,gi=null,os=!1,Pr=!1,Rd=!1,La=0,vn=0,ls=0,js=0,Lc=0,vi=0,Ir=0,nl=null,ri=null,Cd=!1,Uc=0,av=0,Oc=1/0,Pc=null,cs=null,hn=0,Xi=null,Zs=null,ra=0,Nd=0,Dd=null,sv=null,zr=null,Br=null,Fr=null,il=0,Ic=null;function _i(){return(Ye&2)!==0&&Ie!==0?Ie&-Ie:nt.T!==null?Gd():Ao()}function rv(){if(vi===0)if((Ie&536870912)===0||De){var t=fi;fi<<=1,(fi&3932160)===0&&(fi=262144),vi=t}else vi=536870912;return t=Fn.current,t!==null&&(t.flags|=32),vi}function Hr(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=Hv(Ma(t.memoizedProps,a))),Br===null&&(Br=[]),Br.push(n.bind(null,r))}}function oi(t,n,a){(t===nn&&(Ke===2||Ke===9)||t.cancelPendingCommit!==null)&&(Gr(t,0),us(t,Ie,vi,!1)),Xa(t,a),((Ye&2)===0||t!==nn)&&(t===nn&&((Ye&2)===0&&(js|=a),vn===4&&us(t,Ie,vi,!1)),oa(t))}function ov(t,n,a){if((Ye&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||ka(t,n),c=r?$y(t,n):Ud(t,n,!0),u=r;do{if(c===0){Pr&&!r&&us(t,n,0,!1);break}else{if(a=t.current.alternate,u&&!Qy(a)){c=Ud(t,n,!1),u=!1;continue}if(c===2){if(u=n,t.errorRecoveryDisabledLanes&u)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;t:{var C=t;c=nl;var F=C.current.memoizedState.isDehydrated;if(F&&(Gr(C,g).flags|=256),g=Ud(C,g,!1),g!==2&&g!==6){if(Rd&&!F){C.errorRecoveryDisabledLanes|=u,js|=u,c=4;break t}u=ri,ri=c,u!==null&&(ri===null?ri=u:ri.push.apply(ri,u))}c=g}if(u=!1,c!==2)continue}}if(c===1){Gr(t,0),us(t,n,0,!0);break}t:{switch(r=t,u=c,u){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:us(r,n,vi,!os);break t;case 2:ri=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=Uc+300-mt(),10<c)){if(us(r,n,vi,!os),lr(r,0,!0)!==0)break t;ra=n,r.timeoutHandle=Jd(lv.bind(null,r,a,ri,Pc,Cd,n,vi,js,Ir,os,u,"Throttled",-0,0),c);break t}lv(r,a,ri,Pc,Cd,n,vi,js,Ir,os,u,null,-0,0)}}break}while(!0);oa(t)}function lv(t,n,a,r,c,u,g,C,F,$,dt,Et,K,lt){t.timeoutHandle=-1;var qt=n.subtreeFlags,ae=(u&335544064)===u;if(Et=null,(ae||qt&8192||(qt&16785408)===16785408)&&(Et={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Qi},mi=null,tv(n,u,Et),ae&&(qt=Et,ae=t.containerInfo,ae=(ae.nodeType===9?ae:ae.ownerDocument).__reactViewTransition,ae!=null&&(qt.count++,qt.waitingForViewTransition=!0,qt=fl.bind(qt),ae.finished.then(qt,qt))),qt=(u&62914560)===u?Uc-mt():(u&4194048)===u?av-mt():0,qt=e1(Et,qt),qt!==null)){ra=u,t.cancelPendingCommit=qt(gv.bind(null,t,n,u,a,r,c,g,C,F,$,dt,Et,null,K,lt)),us(t,u,g,!$);return}gv(t,n,u,a,r,c,g,C,F,$,dt,Et)}function Qy(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],u=c.getSnapshot;c=c.value;try{if(!hi(u(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function us(t,n,a,r){n=Mo(t,n),n&=~Lc,n&=~js,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var c=n;0<c;){var u=31-Jt(c),g=1<<u;r[u]=-1,c&=~g}a!==0&&Eo(t,a,n)}function zc(){return(Ye&6)===0?(al(0),!1):!0}function Ld(){if(Le!==null){if(Ke===0)var t=Le.return;else t=Le,Aa=Is=null,Hf(t),wr=null,Go=0,t=Le;for(;t!==null;)Dg(t.alternate,t),t=t.return;Le=null}}function Gr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,yM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ra=0,Ld(),nn=t,Le=a=ba(t.current,null),Ie=n,Ke=0,gi=null,os=!1,Pr=ka(t,n),Rd=!1,Ir=vi=Lc=js=ls=vn=0,ri=nl=null,Cd=!1,La=Mo(t,n),Wl(),a}function cv(t,n){Me=null,nt.H=gc,n===Ar||n===nc?(n=g0(),Ke=3):n===wf?(n=g0(),Ke=4):Ke=n===ed?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,gi=n,Le===null&&(vn=1,vc(t,Ci(n,t.current)))}function uv(){var t=Fn.current;return t===null?!0:(Ie&4194048)===Ie?qn===null:(Ie&62914560)===Ie||(Ie&536870912)!==0?t===qn:!1}function fv(){var t=nt.H;return nt.H=gc,t===null?gc:t}function dv(){var t=nt.A;return nt.A=Zy,t}function Bc(){vn=4,os||(Ie&4194048)!==Ie&&Fn.current!==null||(Pr=!0),(ls&134217727)===0&&(js&134217727)===0||nn===null||us(nn,Ie,vi,!1)}function Ud(t,n,a){var r=Ye;Ye|=2;var c=fv(),u=dv();(nn!==t||Ie!==n)&&(Pc=null,Gr(t,n)),n=!1;var g=vn;t:do try{if(Ke!==0&&Le!==null){var C=Le,F=gi;switch(Ke){case 8:Ld(),g=6;break t;case 3:case 2:case 9:case 6:Fn.current===null&&(n=!0);var $=Ke;if(Ke=0,gi=null,Vr(t,C,F,$),a&&Pr){g=0;break t}break;default:$=Ke,Ke=0,gi=null,Vr(t,C,F,$)}}Jy(),g=vn;break}catch(dt){cv(t,dt)}while(!0);return n&&t.shellSuspendCounter++,Aa=Is=null,Ye=r,nt.H=c,nt.A=u,Le===null&&(nn=null,Ie=0,Wl()),g}function Jy(){for(;Le!==null;)hv(Le)}function $y(t,n){var a=Ye;Ye|=2;var r=fv(),c=dv();nn!==t||Ie!==n?(Pc=null,Oc=mt()+500,Gr(t,n)):Pr=ka(t,n);t:do try{if(Ke!==0&&Le!==null){n=Le;var u=gi;e:switch(Ke){case 1:Ke=0,gi=null,Vr(t,n,u,1);break;case 2:case 9:if(p0(u)){Ke=0,gi=null,pv(n);break}n=function(){Ke!==2&&Ke!==9||nn!==t||(Ke=7),oa(t)},u.then(n,n);break t;case 3:Ke=7;break t;case 4:Ke=5;break t;case 7:p0(u)?(Ke=0,gi=null,pv(n)):(Ke=0,gi=null,Vr(t,n,u,7));break;case 5:var g=null;switch(Le.tag){case 26:g=Le.memoizedState;case 5:case 27:var C=Le;if(g?s_(g):C.stateNode.complete){Ke=0,gi=null;var F=C.sibling;if(F!==null)Le=F;else{var $=C.return;$!==null?(Le=$,Fc($)):Le=null}break e}}Ke=0,gi=null,Vr(t,n,u,5);break;case 6:Ke=0,gi=null,Vr(t,n,u,6);break;case 8:Ld(),vn=6;break t;default:throw Error(s(462))}}tM();break}catch(dt){cv(t,dt)}while(!0);return Aa=Is=null,nt.H=r,nt.A=c,Ye=a,Le!==null?0:(nn=null,Ie=0,Wl(),vn)}function tM(){for(;Le!==null&&!Pt();)hv(Le)}function hv(t){var n=Cg(t.alternate,t,La);t.memoizedProps=t.pendingProps,n===null?Fc(t):Le=n}function pv(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Mg(a,n,n.pendingProps,n.type,void 0,Ie);break;case 11:n=Mg(a,n,n.pendingProps,n.type.render,n.ref,Ie);break;case 5:Hf(n);var r=n;r===Dn&&(De?(Ql(r),r.tag===5&&r.stateNode!=null&&(an=r.stateNode)):(Ql(r),De=!0));default:Dg(a,n),n=Le=i0(n,La),n=Cg(a,n,La)}t.memoizedProps=t.pendingProps,n===null?Fc(t):Le=n}function Vr(t,n,a,r){Aa=Is=null,Hf(n),wr=null,Go=0;var c=n.return;try{if(Gy(t,c,n,a,Ie)){vn=1,vc(t,Ci(a,t.current)),Le=null;return}}catch(u){if(c!==null)throw Le=c,u;vn=1,vc(t,Ci(a,t.current)),Le=null;return}n.flags&32768?(De||r===1?t=!0:Pr||(Ie&536870912)!==0?t=!1:(os=t=!0,(r===2||r===9||r===3||r===6)&&(r=Fn.current,r!==null&&r.tag===13&&(r.flags|=16384))),mv(n,t)):Fc(n)}function Fc(t){var n=t;do{if((n.flags&32768)!==0){mv(n,os);return}t=n.return;var a=Wy(n.alternate,n,La);if(a!==null){Le=a;return}if(n=n.sibling,n!==null){Le=n;return}Le=n=t}while(n!==null);vn===0&&(vn=5)}function mv(t,n){do{var a=qy(t.alternate,t);if(a!==null){a.flags&=32767,Le=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Le=t;return}Le=t=a}while(t!==null);vn=6,Le=null}function gv(t,n,a,r,c,u,g,C,F,$,dt,Et){t.cancelPendingCommit=null;do Hc();while(hn!==0);if((Ye&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===nn&&(Le=nn=null,Ie=0),Zs=n,Xi=t,ra=a,Dd=c,sv=r,eM(t,n,a,g,C,F,Et)}}function eM(t,n,a,r,c,u,g){var C=n.lanes|n.childLanes;if(Nd=C,C|=pf,fr(t,a,C,r,c,u),Br=null,(a&335544064)===a?(Fr=Cy(t),r=10262):(Fr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,oM(St,function(){return zd(),null})):(t.callbackNode=null,t.callbackPriority=0),Tc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=nt.T,nt.T=null,c=ht.p,ht.p=2,u=Ye,Ye|=4;try{Yy(t,n,a)}finally{Ye=u,ht.p=c,nt.T=r}}hn=1,Tc?zr=wM(g,t.containerInfo,Fr,Od,Pd,iM,Id,zd,nM):(Od(),Pd(),Id())}function nM(t){if(hn!==0){var n=Xi.onRecoverableError;n(t,{componentStack:null})}}function iM(){hn===3&&(hn=0,Jg(Zs,Xi),hn=4)}function Od(){if(hn===1){hn=0;var t=Xi,n=Zs,a=ra,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=nt.T,nt.T=null;var c=ht.p;ht.p=2;var u=Ye;Ye|=4;try{$o=Rc=!1,Kg(n,t,a),a=Zd;var g=Ym(t.containerInfo),C=a.focusedElem,F=a.selectionRange;if(g!==C&&C&&C.ownerDocument&&qm(C.ownerDocument.documentElement,C)){if(F!==null&&cf(C)){var $=F.start,dt=F.end;if(dt===void 0&&(dt=$),"selectionStart"in C)C.selectionStart=$,C.selectionEnd=Math.min(dt,C.value.length);else{var Et=C.ownerDocument||document,K=Et&&Et.defaultView||window;if(K.getSelection){var lt=K.getSelection(),qt=C.textContent.length,ae=Math.min(F.start,qt),Ee=F.end===void 0?ae:Math.min(F.end,qt);!lt.extend&&ae>Ee&&(g=Ee,Ee=ae,ae=g);var J=Wm(C,ae),Y=Wm(C,Ee);if(J&&Y&&(lt.rangeCount!==1||lt.anchorNode!==J.node||lt.anchorOffset!==J.offset||lt.focusNode!==Y.node||lt.focusOffset!==Y.offset)){var st=Et.createRange();st.setStart(J.node,J.offset),lt.removeAllRanges(),ae>Ee?(lt.addRange(st),lt.extend(Y.node,Y.offset)):(st.setEnd(Y.node,Y.offset),lt.addRange(st))}}}}for(Et=[],lt=C;lt=lt.parentNode;)lt.nodeType===1&&Et.push({element:lt,left:lt.scrollLeft,top:lt.scrollTop});for(typeof C.focus=="function"&&C.focus(),C=0;C<Et.length;C++){var Mt=Et[C];Mt.element.scrollLeft=Mt.left,Mt.element.scrollTop=Mt.top}}Kr=!!jd,Zd=jd=null}finally{Ye=u,ht.p=c,nt.T=r}}t.current=n,hn=2}}function Pd(){if(hn===2){hn=0;var t=Xi,n=Zs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=nt.T,nt.T=null;var r=ht.p;ht.p=2;var c=Ye;Ye|=4;try{Xg(t,n.alternate,n)}finally{Ye=c,ht.p=r,nt.T=a}}hn=3}}function Id(){if(hn===4||hn===3){hn=0;var t=zr;zr=null,Gt();var n=Xi,a=Zs,r=ra,c=sv,u=(r&335544064)===r?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?hn=5:(hn=0,Zs=Xi=null,vv(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(cs=null),dr(r),a=a.stateNode,fe&&typeof fe.onCommitFiberRoot=="function")try{fe.onCommitFiberRoot(oe,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=nt.T,u=ht.p,ht.p=2,nt.T=null;try{for(var g=n.onRecoverableError,C=0;C<c.length;C++){var F=c[C];g(F.value,{componentStack:F.stack})}}finally{nt.T=a,ht.p=u}}if(c=Br,g=Fr,Fr=null,c!==null&&(Br=null,g===null&&(g=[]),t!==null))for(F=0;F<c.length;F++)a=(0,c[F])(g),a!==void 0&&t.finished.finally(a);(ra&3)!==0&&Hc(),oa(n),u=n.pendingLanes,(r&261930)!==0&&(u&42)!==0?n===Ic?il++:(il=0,Ic=n):(il=0,Ic=null),al(0)}}function vv(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Bo(n)))}function Hc(){return zr!==null&&(zr.skipTransition(),zr=null),Od(),Pd(),Id(),zd()}function zd(){if(hn!==5)return!1;var t=Xi,n=Nd;Nd=0;var a=dr(ra),r=nt.T,c=ht.p;try{ht.p=32>a?32:a,nt.T=null,a=Dd,Dd=null;var u=Xi,g=ra;if(hn=0,Zs=Xi=null,ra=0,(Ye&6)!==0)throw Error(s(331));var C=Ye;if(Ye|=4,nv(u.current),$g(u,u.current,g,a),Ye=C,al(0,!1),fe&&typeof fe.onPostCommitFiberRoot=="function")try{fe.onPostCommitFiberRoot(oe,u)}catch{}return!0}finally{ht.p=c,nt.T=r,vv(t,n)}}function _v(t,n,a){n=Ci(a,n),n=td(t.stateNode,n,2),t=es(t,n,2),t!==null&&(Xa(t,2),oa(t))}function Qe(t,n,a){if(t.tag===3)_v(t,t,a);else for(;n!==null;){if(n.tag===3){_v(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(cs===null||!cs.has(r))){t=Ci(a,t),a=pg(2),r=es(n,a,2),r!==null&&(mg(a,r,n,t),Xa(r,2),oa(r));break}}n=n.return}}function Bd(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new Ky;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(Rd=!0,c.add(a),t=aM.bind(null,t,n,a),n.then(t,t))}function aM(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,nn===t&&(Ie&a)===a&&((vn===4||vn===3&&(Ie&62914560)===Ie&&300>mt()-Uc)&&(Ye&2)===0?Gr(t,0):Lc|=a,Ir===Ie&&(Ir=0)),oa(t)}function xv(t,n){n===0&&(n=cr()),t=Us(t,n),t!==null&&(Xa(t,n),oa(t))}function sM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),xv(t,a)}function rM(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),xv(t,a)}function oM(t,n){return Rt(t,n)}var kr=null,Xr=null,Fd=!1,Gc=!1,Hd=!1,fs=0;function oa(t){t!==Xr&&t.next===null&&(Xr===null?kr=Xr=t:Xr=Xr.next=t),Gc=!0,Fd||(Fd=!0,cM())}function al(t,n){if(!Hd&&Gc){Hd=!0;do for(var a=!1,r=kr;r!==null;){if(t!==0){var c=r.pendingLanes;if(c===0)var u=0;else{var g=r.suspendedLanes,C=r.pingedLanes;u=(1<<31-Jt(42|t)+1)-1,u&=c&~(g&~C),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,Ev(r,u))}else u=Ie,u=lr(r,r===nn?u:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(u&3)===0||ka(r,u)||(a=!0,Ev(r,u));r=r.next}while(a);Hd=!1}}function lM(){Sv()}function Sv(){Gc=Fd=!1;var t=0;fs!==0&&SM()&&(t=fs);for(var n=mt(),a=null,r=kr;r!==null;){var c=r.next,u=yv(r,n);u===0?(r.next=null,a===null?kr=c:a.next=c,c===null&&(Xr=a)):(a=r,(t!==0||(u&3)!==0)&&(Gc=!0)),r=c}hn!==0&&hn!==5||al(t),fs!==0&&(fs=0)}function yv(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,c=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var g=31-Jt(u),C=1<<g,F=c[g];F===-1?((C&a)===0||(C&r)!==0)&&(c[g]=xa(C,n)):F<=n&&(t.expiredLanes|=C),u&=~C}if(n=nn,a=Ie,a=lr(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Ke===2||Ke===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&bt(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||ka(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&bt(r),dr(a)){case 2:case 8:a=k;break;case 32:a=St;break;case 268435456:a=zt;break;default:a=St}return r=Mv.bind(null,t),a=Rt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&bt(r),t.callbackPriority=2,t.callbackNode=null,2}function Mv(t,n){if(hn!==0&&hn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Hc()&&t.callbackNode!==a)return null;var r=Ie;return r=lr(t,t===nn?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(ov(t,r,n),yv(t,mt()),t.callbackNode!=null&&t.callbackNode===a?Mv.bind(null,t):null)}function Ev(t,n){if(Hc())return null;ov(t,n,!0)}function cM(){MM(function(){(Ye&6)!==0?Rt(It,lM):Sv()})}function Gd(){if(fs===0){var t=Fs;t===0&&(t=un,un<<=1,(un&261888)===0&&(un=256)),fs=t}return fs}function bv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:zl(t)}function uM(t,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var u=bv((c[zn]||null).action),g=r.submitter;g&&(n=(n=g[zn]||null)?bv(n.formAction):g.getAttribute("formAction"),n!==null&&(u=n,g=null));var C=new Gl("action","action",null,r,c);t.push({event:C,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(fs!==0){var F=new FormData(c,g);Zf(a,{pending:!0,data:F,method:c.method,action:u},null,F)}}else typeof u=="function"&&(C.preventDefault(),F=new FormData(c,g),Zf(a,{pending:!0,data:F,method:c.method,action:u},u,F))},currentTarget:c}]})}}for(var Vd=0;Vd<hf.length;Vd++){var kd=hf[Vd],fM=kd.toLowerCase(),dM=kd[0].toUpperCase()+kd.slice(1);Hi(fM,"on"+dM)}Hi(Km,"onAnimationEnd"),Hi(Qm,"onAnimationIteration"),Hi(Jm,"onAnimationStart"),Hi("dblclick","onDoubleClick"),Hi("focusin","onFocus"),Hi("focusout","onBlur"),Hi(yy,"onTransitionRun"),Hi(My,"onTransitionStart"),Hi(Ey,"onTransitionCancel"),Hi($m,"onTransitionEnd"),dn("onMouseEnter",["mouseout","mouseover"]),dn("onMouseLeave",["mouseout","mouseover"]),dn("onPointerEnter",["pointerout","pointerover"]),dn("onPointerLeave",["pointerout","pointerover"]),Be("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Be("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Be("onBeforeInput",["compositionend","keypress","textInput","paste"]),Be("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Be("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Be("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var sl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),hM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(sl));function Tv(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],c=r.event;r=r.listeners;t:{var u=void 0;if(n)for(var g=r.length-1;0<=g;g--){var C=r[g],F=C.instance,$=C.currentTarget;if(C=C.listener,F!==u&&c.isPropagationStopped())break t;u=C,c.currentTarget=$;try{u(c)}catch(dt){Xl(dt)}c.currentTarget=null,u=F}else for(g=0;g<r.length;g++){if(C=r[g],F=C.instance,$=C.currentTarget,C=C.listener,F!==u&&c.isPropagationStopped())break t;u=C,c.currentTarget=$;try{u(c)}catch(dt){Xl(dt)}c.currentTarget=null,u=F}}}}function Ue(t,n){var a=n[q];a===void 0&&(a=n[q]=new Set);var r=t+"__bubble";a.has(r)||(Av(n,t,2,!1),a.add(r))}function Xd(t,n,a){var r=0;n&&(r|=4),Av(a,t,r,n)}var Vc="_reactListening"+Math.random().toString(36).slice(2);function Wd(t){if(!t[Vc]){t[Vc]=!0,fn.forEach(function(a){a!=="selectionchange"&&(hM.has(a)||Xd(a,!1,t),Xd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Vc]||(n[Vc]=!0,Xd("selectionchange",!1,n))}}function Av(t,n,a,r){switch(m_(n)){case 2:var c=s1;break;case 8:c=r1;break;default:c=fh}a=c.bind(null,n,a,t),c=void 0,!Ju||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function qd(t,n,a,r,c){var u=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var g=r.tag;if(g===3||g===4){var C=r.stateNode.containerInfo;if(C===c)break;if(g===4)for(g=r.return;g!==null;){var F=g.tag;if((F===3||F===4)&&g.stateNode.containerInfo===c)return;g=g.return}for(;C!==null;){if(g=Xt(C),g===null)return;if(F=g.tag,F===5||F===6||F===26||F===27){r=u=g;continue t}C=C.parentNode}}r=r.return}Am(function(){var $=u,dt=Ku(a),Et=[];t:{var K=t0.get(t);if(K!==void 0){var lt=Gl,qt=t;switch(t){case"keypress":if(Fl(a)===0)break t;case"keydown":case"keyup":lt=QS;break;case"focusin":qt="focus",lt=nf;break;case"focusout":qt="blur",lt=nf;break;case"beforeblur":case"afterblur":lt=nf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":lt=Cm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":lt=FS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":lt=ny;break;case Km:case Qm:case Jm:lt=VS;break;case $m:lt=ay;break;case"scroll":case"scrollend":lt=zS;break;case"wheel":lt=ry;break;case"copy":case"cut":case"paste":lt=XS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":lt=Dm;break;case"submit":lt=ty;break;case"toggle":case"beforetoggle":lt=ly}var ae=(n&4)!==0,Ee=!ae&&(t==="scroll"||t==="scrollend"),J=ae?K!==null?K+"Capture":null:K;ae=[];for(var Y=$,st;Y!==null;){var Mt=Y;if(st=Mt.stateNode,Mt=Mt.tag,Mt!==5&&Mt!==26&&Mt!==27||st===null||J===null||(Mt=wo(Y,J),Mt!=null&&ae.push(rl(Y,Mt,st))),Ee)break;Y=Y.return}0<ae.length&&(K=new lt(K,qt,null,a,dt),Et.push({event:K,listeners:ae}))}}if((n&7)===0){t:{if(lt=t==="mouseover"||t==="pointerover",K=t==="mouseout"||t==="pointerout",lt&&a!==Zu&&(qt=a.relatedTarget||a.fromElement)&&(Xt(qt)||qt[N]))break t;(K||lt)&&(qt=dt.window===dt?dt:(lt=dt.ownerDocument)?lt.defaultView||lt.parentWindow:window,K?(lt=a.relatedTarget||a.toElement,K=$,lt=lt?Xt(lt):null,lt!==null&&(Ee=f(lt),ae=lt.tag,lt!==Ee||ae!==5&&ae!==27&&ae!==6)&&(lt=null)):(K=null,lt=$),K!==lt&&(ae=Cm,Mt="onMouseLeave",J="onMouseEnter",Y="mouse",(t==="pointerout"||t==="pointerover")&&(ae=Dm,Mt="onPointerLeave",J="onPointerEnter",Y="pointer"),Ee=K==null?qt:de(K),st=lt==null?qt:de(lt),qt=new ae(Mt,Y+"leave",K,a,dt),qt.target=Ee,qt.relatedTarget=st,Mt=null,Xt(dt)===$&&(ae=new ae(J,Y+"enter",lt,a,dt),ae.target=st,ae.relatedTarget=Ee,Mt=ae),Ee=Mt,ae=K&&lt?O(K,lt,pM):null,K!==null&&wv(Et,qt,K,ae,!1),lt!==null&&Ee!==null&&wv(Et,Ee,lt,ae,!0)))}t:{if(K=$?de($):window,lt=K.nodeName&&K.nodeName.toLowerCase(),lt==="select"||lt==="input"&&K.type==="file")var $t=Fm;else if(zm(K))if(Hm)$t=_y;else{$t=gy;var ze=my}else lt=K.nodeName,!lt||lt.toLowerCase()!=="input"||K.type!=="checkbox"&&K.type!=="radio"?$&&ju($.elementType)&&($t=Fm):$t=vy;if($t&&($t=$t(t,$))){Bm(Et,$t,a,dt);break t}ze&&ze(t,K,$)}switch(ze=$?de($):window,t){case"focusin":(zm(ze)||ze.contentEditable==="true")&&(_r=ze,uf=$,Po=null);break;case"focusout":Po=uf=_r=null;break;case"mousedown":ff=!0;break;case"contextmenu":case"mouseup":case"dragend":ff=!1,jm(Et,a,dt);break;case"selectionchange":if(Sy)break;case"keydown":case"keyup":jm(Et,a,dt)}var le;if(sf)t:{switch(t){case"compositionstart":var he="onCompositionStart";break t;case"compositionend":he="onCompositionEnd";break t;case"compositionupdate":he="onCompositionUpdate";break t}he=void 0}else vr?Pm(t,a)&&(he="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(he="onCompositionStart");he&&(Lm&&a.locale!=="ko"&&(vr||he!=="onCompositionStart"?he==="onCompositionEnd"&&vr&&(le=wm()):(qa=dt,$u="value"in qa?qa.value:qa.textContent,vr=!0)),ze=kc($,he),0<ze.length&&(he=new Nm(he,t,null,a,dt),Et.push({event:he,listeners:ze}),le?he.data=le:(le=Im(a),le!==null&&(he.data=le)))),(le=uy?fy(t,a):dy(t,a))&&(he=kc($,"onBeforeInput"),0<he.length&&(ze=new Nm("onBeforeInput","beforeinput",null,a,dt),Et.push({event:ze,listeners:he}),ze.data=le)),uM(Et,t,$,a,dt)}Tv(Et,n)})}function rl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function kc(t,n){for(var a=n+"Capture",r=[];t!==null;){var c=t,u=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||u===null||(c=wo(t,a),c!=null&&r.unshift(rl(t,c,u)),c=wo(t,n),c!=null&&r.push(rl(t,c,u))),t.tag===3)return r;t=t.return}return[]}function pM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function wv(t,n,a,r,c){for(var u=n._reactName,g=[];a!==null&&a!==r;){var C=a,F=C.alternate,$=C.stateNode;if(C=C.tag,F!==null&&F===r)break;C!==5&&C!==26&&C!==27||$===null||(F=$,c?($=wo(a,u),$!=null&&g.unshift(rl(a,$,F))):c||($=wo(a,u),$!=null&&g.push(rl(a,$,F)))),a=a.return}g.length!==0&&t.push({event:n,listeners:g})}var mM=/\r\n?/g,gM=/\u0000|\uFFFD/g;function Rv(t){return(typeof t=="string"?t:""+t).replace(mM,`
`).replace(gM,"")}function Cv(t,n){return n=Rv(n),Rv(t)===n}function Je(t,n,a,r,c,u){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||pr(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&pr(t,""+r);else return;break;case"className":Ti(t,"class",r);break;case"tabIndex":Ti(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Ti(t,a,r);break;case"style":bm(t,r,u);return;case"data":if(n!=="object"){Ti(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=zl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(n!=="input"&&Je(t,n,"name",c.name,c,null),Je(t,n,"formEncType",c.formEncType,c,null),Je(t,n,"formMethod",c.formMethod,c,null),Je(t,n,"formTarget",c.formTarget,c,null)):(Je(t,n,"encType",c.encType,c,null),Je(t,n,"method",c.method,c,null),Je(t,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=zl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Qi);return;case"onScroll":r!=null&&Ue("scroll",t);return;case"onScrollEnd":r!=null&&Ue("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(u!=null?u.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=zl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Ue("beforetoggle",t),Ue("toggle",t),di(t,"popover",r);break;case"xlinkActuate":ye(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ye(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ye(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ye(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ye(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ye(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ye(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ye(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ye(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":di(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=PS.get(a)||a,di(t,a,r);else return}pe=!0}function Yd(t,n,a,r,c,u){switch(a){case"style":bm(t,r,u);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(u!=null?u.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")pr(t,r);else if(typeof r=="number"||typeof r=="bigint")pr(t,""+r);else return;break;case"onScroll":r!=null&&Ue("scroll",t);return;case"onScrollEnd":r!=null&&Ue("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Qi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ze.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),u=a.slice(2,c?a.length-7:void 0),n=t[zn]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(u,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(u,r,c);break t}pe=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):di(t,a,r)}return}pe=!0}function Vn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ue("error",t),Ue("load",t);var r=!1,c=!1,u;for(u in a)if(a.hasOwnProperty(u)){var g=a[u];if(g!=null)switch(u){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Je(t,n,u,g,a,null)}}c&&Je(t,n,"srcSet",a.srcSet,a,null),r&&Je(t,n,"src",a.src,a,null);return;case"input":Ue("invalid",t);var C=u=g=c=null,F=null,$=null;for(r in a)if(a.hasOwnProperty(r)){var dt=a[r];if(dt!=null)switch(r){case"name":c=dt;break;case"type":g=dt;break;case"checked":F=dt;break;case"defaultChecked":$=dt;break;case"value":u=dt;break;case"defaultValue":C=dt;break;case"children":case"dangerouslySetInnerHTML":if(dt!=null)throw Error(s(137,n));break;default:Je(t,n,r,dt,a,null)}}Sm(t,u,C,F,$,g,c,!1);return;case"select":Ue("invalid",t),r=g=u=null;for(c in a)if(a.hasOwnProperty(c)&&(C=a[c],C!=null))switch(c){case"value":u=C;break;case"defaultValue":g=C;break;case"multiple":r=C;default:Je(t,n,c,C,a,null)}n=u,a=g,t.multiple=!!r,n!=null?hr(t,!!r,n,!1):a!=null&&hr(t,!!r,a,!0);return;case"textarea":Ue("invalid",t),u=c=r=null;for(g in a)if(a.hasOwnProperty(g)&&(C=a[g],C!=null))switch(g){case"value":r=C;break;case"defaultValue":c=C;break;case"children":u=C;break;case"dangerouslySetInnerHTML":if(C!=null)throw Error(s(91));break;default:Je(t,n,g,C,a,null)}Mm(t,r,c,u);return;case"option":for(F in a)if(a.hasOwnProperty(F)&&(r=a[F],r!=null))switch(F){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Je(t,n,F,r,a,null)}return;case"dialog":Ue("beforetoggle",t),Ue("toggle",t),Ue("cancel",t),Ue("close",t);break;case"iframe":case"object":Ue("load",t);break;case"video":case"audio":for(r=0;r<sl.length;r++)Ue(sl[r],t);break;case"image":Ue("error",t),Ue("load",t);break;case"details":Ue("toggle",t);break;case"embed":case"source":case"link":Ue("error",t),Ue("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for($ in a)if(a.hasOwnProperty($)&&(r=a[$],r!=null))switch($){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Je(t,n,$,r,a,null)}return;default:if(ju(n)){for(dt in a)a.hasOwnProperty(dt)&&(r=a[dt],r!==void 0&&Yd(t,n,dt,r,a,void 0));return}}for(C in a)a.hasOwnProperty(C)&&(r=a[C],r!=null&&Je(t,n,C,r,a,null))}var vM={};function _M(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,u=null,g=null,C=null,F=null,$=null,dt=null;for(lt in a){var Et=a[lt];if(a.hasOwnProperty(lt)&&Et!=null)switch(lt){case"checked":break;case"value":break;case"defaultValue":F=Et;default:r.hasOwnProperty(lt)||Je(t,n,lt,null,r,Et)}}for(var K in r){var lt=r[K];if(Et=a[K],r.hasOwnProperty(K)&&(lt!=null||Et!=null))switch(K){case"type":lt!==Et&&(pe=!0),u=lt;break;case"name":lt!==Et&&(pe=!0),c=lt;break;case"checked":lt!==Et&&(pe=!0),$=lt;break;case"defaultChecked":lt!==Et&&(pe=!0),dt=lt;break;case"value":lt!==Et&&(pe=!0),g=lt;break;case"defaultValue":lt!==Et&&(pe=!0),C=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:lt!==Et&&Je(t,n,K,lt,r,Et)}}qu(t,g,C,F,$,dt,u,c);return;case"select":lt=g=C=K=null;for(u in a)if(F=a[u],a.hasOwnProperty(u)&&F!=null)switch(u){case"value":break;case"multiple":lt=F;default:r.hasOwnProperty(u)||Je(t,n,u,null,r,F)}for(c in r)if(u=r[c],F=a[c],r.hasOwnProperty(c)&&(u!=null||F!=null))switch(c){case"value":u!==F&&(pe=!0),K=u;break;case"defaultValue":u!==F&&(pe=!0),C=u;break;case"multiple":u!==F&&(pe=!0),g=u;default:u!==F&&Je(t,n,c,u,r,F)}n=C,a=g,r=lt,K!=null?hr(t,!!a,K,!1):!!r!=!!a&&(n!=null?hr(t,!!a,n,!0):hr(t,!!a,a?[]:"",!1));return;case"textarea":lt=K=null;for(C in a)if(c=a[C],a.hasOwnProperty(C)&&c!=null&&!r.hasOwnProperty(C))switch(C){case"value":break;case"children":break;default:Je(t,n,C,null,r,c)}for(g in r)if(c=r[g],u=a[g],r.hasOwnProperty(g)&&(c!=null||u!=null))switch(g){case"value":c!==u&&(pe=!0),K=c;break;case"defaultValue":c!==u&&(pe=!0),lt=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==u&&Je(t,n,g,c,r,u)}ym(t,K,lt);return;case"option":for(var qt in a)if(K=a[qt],a.hasOwnProperty(qt)&&K!=null&&!r.hasOwnProperty(qt))switch(qt){case"selected":t.selected=!1;break;default:Je(t,n,qt,null,r,K)}for(F in r)if(K=r[F],lt=a[F],r.hasOwnProperty(F)&&K!==lt&&(K!=null||lt!=null))switch(F){case"selected":K!==lt&&(pe=!0),t.selected=K&&typeof K!="function"&&typeof K!="symbol";break;default:Je(t,n,F,K,r,lt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ae in a)K=a[ae],a.hasOwnProperty(ae)&&K!=null&&!r.hasOwnProperty(ae)&&Je(t,n,ae,null,r,K);for($ in r)if(K=r[$],lt=a[$],r.hasOwnProperty($)&&K!==lt&&(K!=null||lt!=null))switch($){case"children":case"dangerouslySetInnerHTML":if(K!=null)throw Error(s(137,n));break;default:Je(t,n,$,K,r,lt)}return;default:if(ju(n)){for(var Ee in a)K=a[Ee],a.hasOwnProperty(Ee)&&K!==void 0&&!r.hasOwnProperty(Ee)&&Yd(t,n,Ee,void 0,r,K);for(dt in r)K=r[dt],lt=a[dt],!r.hasOwnProperty(dt)||K===lt||K===void 0&&lt===void 0||Yd(t,n,dt,K,r,lt);return}}for(var J in a)K=a[J],a.hasOwnProperty(J)&&K!=null&&!r.hasOwnProperty(J)&&Je(t,n,J,null,r,K);for(Et in r)K=r[Et],lt=a[Et],!r.hasOwnProperty(Et)||K===lt||K==null&&lt==null||Je(t,n,Et,K,r,lt)}function Nv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function xM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],u=c.transferSize,g=c.initiatorType,C=c.duration;if(u&&C&&Nv(g)){for(g=0,C=c.responseEnd,r+=1;r<a.length;r++){var F=a[r],$=F.startTime;if($>C)break;var dt=F.transferSize,Et=F.initiatorType;dt&&Nv(Et)&&(F=F.responseEnd,g+=dt*(F<C?1:(C-$)/(F-$)))}if(--r,n+=8*(u+g)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var jd=null,Zd=null;function ol(t){return t.nodeType===9?t:t.ownerDocument}function Dv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Lv(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Uv(t,n,a,r){return a=ol(a).createElement(t),a[An]=r,a[zn]=n,Vn(a,t,n),Vt(a),a}function Kd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Qd=null;function SM(){var t=window.event;return t&&t.type==="popstate"?t===Qd?!1:(Qd=t,!0):(Qd=null,!1)}var Jd=typeof setTimeout=="function"?setTimeout:void 0,yM=typeof clearTimeout=="function"?clearTimeout:void 0,Ov=typeof Promise=="function"?Promise:void 0,Pv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Jd,MM=typeof queueMicrotask=="function"?queueMicrotask:typeof Ov<"u"?function(t){return Ov.resolve(null).then(t).catch(EM)}:Jd;function EM(t){setTimeout(function(){throw t})}function ds(t){return t==="head"}function Iv(t,n){var a=n,r=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(c),Qr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")rh(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,rh(a);for(var u=a.firstChild;u;){var g=u.nextSibling,C=u.nodeName;u[Lt]||C==="SCRIPT"||C==="STYLE"||C==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=g}}else a==="body"&&rh(t.ownerDocument.body);a=c}while(a);Qr(n)}function zv(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function Bv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var u=n[c];0<u.width&&0<u.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Fv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function bM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function $d(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return bM(n,a,t)}function TM(t){return t.documentElement.clientHeight}function AM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function wM(t,n,a,r,c,u,g,C,F){var $=n.nodeType===9?n:n.ownerDocument;try{var dt=$.startViewTransition({update:function(){var K=$.defaultView,lt=K.navigation&&K.navigation.transition,qt=$.fonts.status;r();var ae=[];if(qt==="loaded"&&(TM($),$.fonts.status==="loading"&&ae.push($.fonts.ready)),qt=ae.length,t!==null)for(var Ee=t.suspenseyImages,J=0,Y=0;Y<Ee.length;Y++){var st=Ee[Y];if(!st.complete){var Mt=st.getBoundingClientRect();if(0<Mt.bottom&&0<Mt.right&&Mt.top<K.innerHeight&&Mt.left<K.innerWidth){if(J+=r_(st),J>qc){ae.length=qt;break}st=new Promise(AM.bind(st)),ae.push(st)}}}if(0<ae.length)return K=Promise.race([Promise.all(ae),new Promise(function($t){return setTimeout($t,500)})]).then(c,c),(lt?Promise.allSettled([lt.finished,K]):K).then(u,u);if(c(),lt)return lt.finished.then(u,u);u()},types:a});$.__reactViewTransition=dt;var Et=[];return dt.ready.then(function(){for(var K=$.documentElement.getAnimations({subtree:!0}),lt=0;lt<K.length;lt++){var qt=K[lt],ae=qt.effect,Ee=ae.pseudoElement;if(Ee!=null&&Ee.startsWith("::view-transition")){Et.push(qt),qt=ae.getKeyframes();for(var J=Ee=void 0,Y=!0,st=0;st<qt.length;st++){var Mt=qt[st],$t=Mt.width;if(Ee===void 0)Ee=$t;else if(Ee!==$t){Y=!1;break}if($t=Mt.height,J===void 0)J=$t;else if(J!==$t){Y=!1;break}delete Mt.width,delete Mt.height,Mt.transform==="none"&&delete Mt.transform}Y&&Ee!==void 0&&J!==void 0&&(ae.setKeyframes(qt),Y=getComputedStyle(ae.target,ae.pseudoElement),Y.width!==Ee||Y.height!==J)&&(Y=qt[0],Y.width=Ee,Y.height=J,Y=qt[qt.length-1],Y.width=Ee,Y.height=J,ae.setKeyframes(qt))}}g()},function(K){$.__reactViewTransition===dt&&($.__reactViewTransition=null);try{if(typeof K=="object"&&K!==null)switch(K.name){case"InvalidStateError":(K.message==="View transition was skipped because document visibility state is hidden."||K.message==="Skipping view transition because document visibility state has become hidden."||K.message==="Skipping view transition because viewport size changed."||K.message==="Transition was aborted because of invalid state")&&(K=null)}K!==null&&F(K)}finally{r(),c(),g()}}),dt.finished.finally(function(){for(var K=0;K<Et.length;K++)Et[K].cancel();$.__reactViewTransition===dt&&($.__reactViewTransition=null),C()}),dt}catch{return r(),c(),g(),null}}function Ks(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Ks.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:M({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Ks.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var u=a[c].effect;u!==null&&u.target===t&&u.pseudoElement===n&&r.push(a[c])}return r},Ks.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Hv(t){return{name:t,group:new Ks("group",t),imagePair:new Ks("image-pair",t),old:new Ks("old",t),new:new Ks("new",t)}}function xi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}xi.prototype.addEventListener=function(t,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(Vv(u,t,n,a)===-1){var g=this,C=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(C=function(F){g.removeEventListener(t,n,a),typeof n=="function"?n.call(this,F):n.handleEvent(F)}),r!==null&&(c=g.removeEventListener.bind(g,t,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=Wr(a),u.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:C,cleanup:c}),v(this._fragmentFiber.child,!1,RM,t,C,r)}this._eventListeners=u}};function RM(t,n,a,r){return S(t).addEventListener(n,a,r),!1}xi.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=Vv(r,t,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var u=c.cleanup;c=Wr(c.optionsOrUseCapture),v(this._fragmentFiber.child,!1,CM,t,a,c),r.splice(n,1),u!==null&&u()}};function CM(t,n,a,r){return S(t).removeEventListener(n,a,r),!1}function Wr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Gv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Vv(t,n,a,r){if(t.length===0)return-1;r=Gv(r);for(var c=0;c<t.length;c++){var u=t[c];if(u.type===n&&u.listener===a&&Gv(u.optionsOrUseCapture)===r)return c}return-1}xi.prototype.dispatchEvent=function(t){var n=_(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var u=a[c];r.addEventListener(u.type,u.attachedListener,Wr(u.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(c=0;c<a.length;c++)u=a[c],r.removeEventListener(u.type,u.attachedListener,Wr(u.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},xi.prototype.focus=function(t){v(this._fragmentFiber.child,!0,kv,t,void 0,void 0)};function kv(t,n){return t.tag===6?!1:(t=S(t),GM(t,n))}xi.prototype.focusLast=function(t){var n=[];v(this._fragmentFiber.child,!0,th,n,void 0,void 0);for(var a=n.length-1;0<=a&&!kv(n[a],t);a--);};function th(t,n){return n.push(t),!1}xi.prototype.blur=function(){var t=_(this._fragmentFiber);t!==null&&(t=S(t),t=ol(t).activeElement,t!==null&&v(this._fragmentFiber.child,!1,NM,t,void 0,void 0))};function NM(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}xi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),v(this._fragmentFiber.child,!1,DM,t,void 0,void 0)};function DM(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}xi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),v(this._fragmentFiber.child,!1,LM,t,void 0,void 0);for(var a=n=0;a<Wi.length;a++){var r=Wi[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Wi[n++]=r}Wi.length=n}};function LM(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var Wi=[],eh=!1;function UM(t,n,a){Wi.push({fragmentInstance:t,observer:n,instance:a}),eh||(eh=!0,VM(function(){eh=!1;var r=Wi;Wi=[];for(var c=0;c<r.length;c++){var u=r[c];u.observer.unobserve(u.instance)}}))}xi.prototype.getClientRects=function(){var t=[];return v(this._fragmentFiber.child,!1,OM,t,void 0,void 0),t};function OM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}xi.prototype.getRootNode=function(t){var n=_(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},xi.prototype.compareDocumentPosition=function(t){var n=_(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];v(this._fragmentFiber.child,!1,th,a,void 0,void 0);var r=S(n);if(a.length===0){if(a=r,E(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=b(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=S(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),c=S(a[a.length-1]);var u=E(this._fragmentFiber)?n.parentElement:r;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=n.compareDocumentPosition(t),C=c.compareDocumentPosition(t),F=g&Node.DOCUMENT_POSITION_CONTAINED_BY||C&Node.DOCUMENT_POSITION_CONTAINED_BY;return C=r&&u&&g&Node.DOCUMENT_POSITION_FOLLOWING&&C&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||u&&c===t||F||C?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!u&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||PM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function PM(t,n,a,r,c){var u=Xt(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){a=!0;break t}u=u.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=c.ownerDocument,c===u||c===u.documentElement||c===u.body;t:{for(u=n,n=_(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===a)&&(n=O(a,u,I),n===null?n=!1:(v(n,!0,P,u,a),u=y,y=null,n=u!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===r)&&(n=O(r,u,I),n===null?n=!1:(v(n,!0,w,u,r),u=y,A=y=null,n=u!==null)),n):!1}function Xv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}xi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];v(this._fragmentFiber.child,!1,th,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=b(this._fragmentFiber);if(r=a?r[1]||r[0]||_(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=S(r),Xv(t,a);return}if(r=S(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=S(c),Xv(c,a)):S(c).scrollIntoView(t),r+=a?-1:1}};function IM(t,n){return t=S(t),Wv(t,n),!1}function Wv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function qv(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.addEventListener(c.type,c.attachedListener,Wr(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){for(var g=0,C=0;C<Wi.length;C++){var F=Wi[C];(F.fragmentInstance!==n||F.observer!==u||F.instance!==t)&&(Wi[g++]=F)}Wi.length=g,u.observe(t)}),Wv(t,n))}function zM(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.removeEventListener(c.type,c.attachedListener,Wr(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?UM(n,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function nh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":nh(a),Ut(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function BM(t,n,a,r){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Lt])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var u=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=Oi(t.nextSibling),t===null)break}return null}function FM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Oi(t.nextSibling),t===null))return null;return t}function Yv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Oi(t.nextSibling),t===null))return null;return t}function ih(t){return t.data==="$?"||t.data==="$~"}function ah(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function HM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Oi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var sh=null;function jv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Oi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Zv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function GM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function VM(t){Pv(function(){Pv(function(n){return t(n)})})}function Kv(t,n,a){switch(n=ol(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Qv(t,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&Je(t,n,r,null,vM,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Qi&&(t.onclick=null),Ut(t)}function rh(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ut(t)}var Pi=new Map,Jv=new Set;function ll(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Ua=ht.d;ht.d={f:kM,r:XM,D:WM,C:qM,L:YM,m:jM,X:KM,S:ZM,M:QM};function kM(){var t=Ua.f(),n=zc();return t||n}function XM(t){var n=te(t);n!==null&&n.tag===5&&n.type==="form"?tg(n):Ua.r(t)}var qr=typeof document>"u"?null:document;function $v(t,n,a){var r=qr;if(r&&typeof n=="string"&&n){var c=wi(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),Jv.has(c)||(Jv.add(c),t={rel:t,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Vn(n,"link",t),Vt(n),r.head.appendChild(n)))}}function WM(t){Ua.D(t),$v("dns-prefetch",t,null)}function qM(t,n){Ua.C(t,n),$v("preconnect",t,n)}function YM(t,n,a){Ua.L(t,n,a);var r=qr;if(r&&t&&n){var c='link[rel="preload"][as="'+wi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+wi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+wi(a.imageSizes)+'"]')):c+='[href="'+wi(t)+'"]';var u=c;switch(n){case"style":u=Yr(t);break;case"script":u=jr(t)}if(!(Pi.has(u)||(t=M({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Pi.set(u,t),r.querySelector(c)!==null||n==="style"&&r.querySelector(cl(u))||n==="script"&&r.querySelector(ul(u))))){var g=r.createElement("link");Vn(g,"link",t),n==="style"&&(g[Qt]=!0,g.onload=g.onerror=function(){Ne(g)}),Vt(g),r.head.appendChild(g)}}}function jM(t,n){Ua.m(t,n);var a=qr;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+wi(r)+'"][href="'+wi(t)+'"]',u=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=jr(t)}if(!Pi.has(u)&&(t=M({rel:"modulepreload",href:t},n),Pi.set(u,t),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(ul(u)))return}r=a.createElement("link"),Vn(r,"link",t),Vt(r),a.head.appendChild(r)}}}function ZM(t,n,a){Ua.S(t,n,a);var r=qr;if(r&&t){var c=Se(r).hoistableStyles,u=Yr(t);n=n||"default";var g=c.get(u);if(!g){var C={loading:0,preload:null};if(g=r.querySelector(cl(u)))C.loading=5;else{t=M({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Pi.get(u))&&oh(t,a);var F=g=r.createElement("link");Vt(F),Vn(F,"link",t),F._p=new Promise(function($,dt){F.onload=$,F.onerror=dt}),F.addEventListener("load",function(){C.loading|=1}),F.addEventListener("error",function(){C.loading|=2}),C.loading|=4,Xc(g,n,r)}g={type:"stylesheet",instance:g,count:1,state:C},c.set(u,g)}}}function KM(t,n){Ua.X(t,n);var a=qr;if(a&&t){var r=Se(a).hoistableScripts,c=jr(t),u=r.get(c);u||(u=a.querySelector(ul(c)),u||(t=M({src:t,async:!0},n),(n=Pi.get(c))&&lh(t,n),u=a.createElement("script"),Vt(u),Vn(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(c,u))}}function QM(t,n){Ua.M(t,n);var a=qr;if(a&&t){var r=Se(a).hoistableScripts,c=jr(t),u=r.get(c);u||(u=a.querySelector(ul(c)),u||(t=M({src:t,async:!0,type:"module"},n),(n=Pi.get(c))&&lh(t,n),u=a.createElement("script"),Vt(u),Vn(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(c,u))}}function t_(t,n,a,r){var c=(c=ne.current)?ll(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Yr(a.href),n=Se(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Yr(a.href);var u=Se(c).hoistableStyles,g=u.get(t);if(g||(c=c.ownerDocument||c,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,g),(u=c.querySelector(cl(t)))?u._p||(g.instance=u,g.state.loading=5):(u=Pi.get(t),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Pi.set(t,u)),JM(c,t,u,g.state))),n&&r===null)throw Error(s(528,""));return g}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=jr(a),n=Se(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Yr(t){return'href="'+wi(t)+'"'}function cl(t){return'link[rel="stylesheet"]['+t+"]"}function e_(t){return M({},t,{"data-precedence":t.precedence,precedence:null})}function JM(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Qt]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Qt]=!0,n.onload=n.onerror=Ne.bind(null,n),Vn(n,"link",a),Vt(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function jr(t){return'[src="'+wi(t)+'"]'}function ul(t){return"script[async]"+t}function n_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+wi(a.href)+'"]');if(r)return n.instance=r,Vt(r),r;var c=M({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Vt(r),Vn(r,"style",c),Xc(r,a.precedence,t),n.instance=r;case"stylesheet":c=Yr(a.href);var u=t.querySelector(cl(c));if(u)return n.state.loading|=4,n.instance=u,Vt(u),u;r=e_(a),(c=Pi.get(c))&&oh(r,c),u=(t.ownerDocument||t).createElement("link"),Vt(u);var g=u;return g._p=new Promise(function(C,F){g.onload=C,g.onerror=F}),Vn(u,"link",r),n.state.loading|=4,Xc(u,a.precedence,t),n.instance=u;case"script":return u=jr(a.src),(c=t.querySelector(ul(u)))?(n.instance=c,Vt(c),c):(r=a,(c=Pi.get(u))&&(r=M({},a),lh(r,c)),t=t.ownerDocument||t,c=t.createElement("script"),Vt(c),Vn(c,"link",r),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Xc(r,a.precedence,t));return n.instance}function Xc(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,u=c,g=0;g<r.length;g++){var C=r[g];if(C.dataset.precedence===n)u=C;else if(u!==c)break}u?u.parentNode.insertBefore(t,u.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function oh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function lh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Wc=null;function i_(t,n,a){if(Wc===null){var r=new Map,c=Wc=new Map;c.set(a,r)}else c=Wc,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var u=a[c];if(!(u[Lt]||u[An]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var g=u.getAttribute(n)||"";g=t+g;var C=r.get(g);C?C.push(u):r.set(g,[u])}}return r}function ch(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function $M(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function a_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function s_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function r_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function o_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=r_(n),t.suspenseyImages.push(n)),t=n1.bind(t),n.decode().then(t,t))}function t1(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Yr(r.href),u=n.querySelector(cl(c));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=fl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=u,Vt(u);return}u=n.ownerDocument||n,r=e_(r),(c=Pi.get(c))&&oh(r,c),u=u.createElement("link"),Vt(u);var g=u;g._p=new Promise(function(C,F){g.onload=C,g.onerror=F}),Vn(u,"link",r),a.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=fl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var qc=0;function e1(t,n){return t.stylesheets&&t.count===0&&jc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&jc(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+n);0<t.imgBytes&&qc===0&&(qc=62500*xM());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&jc(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>qc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function l_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)jc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function fl(){this.count--,l_(this)}function n1(){this.imgCount--,l_(this)}var Yc=null;function jc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Yc=new Map,n.forEach(i1,t),Yc=null,fl.call(t))}function i1(t,n){if(!(n.state.loading&4)){var a=Yc.get(t);if(a)var r=a.get(null);else{a=new Map,Yc.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<c.length;u++){var g=c[u];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(a.set(g.dataset.precedence,g),r=g)}r&&a.set(null,r)}c=n.instance,g=c.getAttribute("data-precedence"),u=a.get(g)||r,u===r&&a.set(null,c),a.set(g,c),this.count++,r=fl.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),u?u.parentNode.insertBefore(c,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var Zr={$$typeof:tt,Provider:null,Consumer:null,_currentValue:wt,_currentValue2:wt,_threadCount:0};function a1(t,n,a,r,c,u,g,C,F){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ur(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ur(0),this.hiddenUpdates=ur(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=u,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=F,this.transitionTypes=null,this.incompleteTransitions=new Map}function c_(t,n,a,r,c,u,g,C,F,$,dt,Et){return t=new a1(t,n,a,g,F,$,dt,Et,C),n=1,u===!0&&(n|=24),u=ii(3,null,null,n),t.current=u,u.stateNode=t,n=bf(),n.refCount++,t.pooledCache=n,n.refCount++,u.memoizedState={element:r,isDehydrated:a,cache:n},Rf(u),t}function u_(t){return t?(t=yr,t):yr}function f_(t,n,a,r,c,u){c=u_(c),r.context===null?r.context=c:r.pendingContext=c,r=ts(n),r.payload={element:a},u=u===void 0?null:u,u!==null&&(r.callback=u),a=es(t,r,n),a!==null&&(oi(a,t,n),Vo(a,t,n))}function d_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function uh(t,n){d_(t,n),(t=t.alternate)&&d_(t,n)}function h_(t){if(t.tag===13||t.tag===31){var n=Us(t,67108864);n!==null&&oi(n,t,67108864),uh(t,67108864)}}function p_(t){if(t.tag===13||t.tag===31){var n=_i();n=To(n);var a=Us(t,n);a!==null&&oi(a,t,n),uh(t,n)}}var Kr=!0;function s1(t,n,a,r){var c=nt.T;nt.T=null;var u=ht.p;try{ht.p=2,fh(t,n,a,r)}finally{ht.p=u,nt.T=c}}function r1(t,n,a,r){var c=nt.T;nt.T=null;var u=ht.p;try{ht.p=8,fh(t,n,a,r)}finally{ht.p=u,nt.T=c}}function fh(t,n,a,r){if(Kr){var c=dh(r);if(c===null)qd(t,n,r,Zc,a),g_(t,r);else if(l1(c,t,n,a,r))r.stopPropagation();else if(g_(t,r),n&4&&-1<o1.indexOf(t)){for(;c!==null;){var u=te(c);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var g=Bi(u.pendingLanes);if(g!==0){var C=u;for(C.pendingLanes|=2,C.entangledLanes|=2;g;){var F=1<<31-Jt(g);C.entanglements[1]|=F,g&=~F}oa(u),(Ye&6)===0&&(Oc=mt()+500,al(0))}}break;case 31:case 13:C=Us(u,2),C!==null&&oi(C,u,2),zc(),uh(u,2)}if(u=dh(r),u===null&&qd(t,n,r,Zc,a),u===c)break;c=u}c!==null&&r.stopPropagation()}else qd(t,n,r,null,a)}}function dh(t){return t=Ku(t),hh(t)}var Zc=null;function hh(t){if(Zc=null,t=Xt(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Zc=t,null}function m_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(yt()){case It:return 2;case k:return 8;case St:case gt:return 32;case zt:return 268435456;default:return 32}default:return 32}}var ph=!1,hs=null,ps=null,ms=null,dl=new Map,hl=new Map,gs=[],o1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function g_(t,n){switch(t){case"focusin":case"focusout":hs=null;break;case"dragenter":case"dragleave":ps=null;break;case"mouseover":case"mouseout":ms=null;break;case"pointerover":case"pointerout":dl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":hl.delete(n.pointerId)}}function pl(t,n,a,r,c,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:u,targetContainers:[c]},n!==null&&(n=te(n),n!==null&&h_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function l1(t,n,a,r,c){switch(n){case"focusin":return hs=pl(hs,t,n,a,r,c),!0;case"dragenter":return ps=pl(ps,t,n,a,r,c),!0;case"mouseover":return ms=pl(ms,t,n,a,r,c),!0;case"pointerover":var u=c.pointerId;return dl.set(u,pl(dl.get(u)||null,t,n,a,r,c)),!0;case"gotpointercapture":return u=c.pointerId,hl.set(u,pl(hl.get(u)||null,t,n,a,r,c)),!0}return!1}function v_(t){var n=Xt(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,Pl(t.priority,function(){p_(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,Pl(t.priority,function(){p_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Kc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=dh(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Zu=r,a.target.dispatchEvent(r),Zu=null}else return n=te(a),n!==null&&h_(n),t.blockedOn=a,!1;n.shift()}return!0}function __(t,n,a){Kc(t)&&a.delete(n)}function c1(){ph=!1,hs!==null&&Kc(hs)&&(hs=null),ps!==null&&Kc(ps)&&(ps=null),ms!==null&&Kc(ms)&&(ms=null),dl.forEach(__),hl.forEach(__)}function Qc(t,n){t.blockedOn===n&&(t.blockedOn=null,ph||(ph=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,c1)))}var Jc=null;function x_(t){Jc!==t&&(Jc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Jc===t&&(Jc=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],c=t[n+2];if(typeof r!="function"){if(hh(r||a)===null)continue;break}var u=te(a);u!==null&&(t.splice(n,3),n-=3,Zf(u,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function Qr(t){function n(F){return Qc(F,t)}hs!==null&&Qc(hs,t),ps!==null&&Qc(ps,t),ms!==null&&Qc(ms,t),dl.forEach(n),hl.forEach(n);for(var a=0;a<gs.length;a++){var r=gs[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<gs.length&&(a=gs[0],a.blockedOn===null);)v_(a),a.blockedOn===null&&gs.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],u=a[r+1],g=c[zn]||null;if(typeof u=="function")g||x_(a);else if(g){var C=null;if(u&&u.hasAttribute("formAction")){if(c=u,g=u[zn]||null)C=g.formAction;else if(hh(c)!==null)continue}else C=g.action;typeof C=="function"?a[r+1]=C:(a.splice(r,3),r-=3),x_(a)}}}function S_(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(g){return c=g})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function mh(t){this._internalRoot=t}$c.prototype.render=mh.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=_i();f_(a,r,t,n,null,null)},$c.prototype.unmount=mh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;f_(t.current,2,null,t,null,null),zc(),n[N]=null}};function $c(t){this._internalRoot=t}$c.prototype.unstable_scheduleHydration=function(t){if(t){var n=Ao();t={blockedOn:null,target:t,priority:n};for(var a=0;a<gs.length&&n!==0&&n<gs[a].priority;a++);gs.splice(a,0,t),a===0&&v_(t)}};var y_=e.version;if(y_!=="19.3.1")throw Error(s(527,y_,"19.3.1"));ht.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=p(n),t=t!==null?x(t):null,t=t===null?null:t.stateNode,t};var u1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:nt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var tu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!tu.isDisabled&&tu.supportsFiber)try{oe=tu.inject(u1),fe=tu}catch{}}return gl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",c=ug,u=fg,g=dg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=c_(t,1,!1,null,null,a,r,null,c,u,g,S_),t[N]=n.current,Wd(t),new mh(n)},gl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,c="",u=ug,g=fg,C=dg,F=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(g=a.onCaughtError),a.onRecoverableError!==void 0&&(C=a.onRecoverableError),a.formState!==void 0&&(F=a.formState)),n=c_(t,1,!0,n,a??null,r,c,F,u,g,C,S_),n.context=u_(null),a=n.current,r=_i(),r=To(r),c=ts(r),c.callback=null,es(a,c,r),a=r,n.current.lanes=a,Xa(n,a),oa(n),t[N]=n.current,Wd(t),new $c(n)},gl.version="19.3.1",gl}var D_;function E1(){if(D_)return xh.exports;D_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),xh.exports=M1(),xh.exports}var b1=E1();const T1=zx(b1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A1=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Bx=(...o)=>o.filter((e,i,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===i).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var w1={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R1=Kt.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:f,iconNode:d,...h},m)=>Kt.createElement("svg",{ref:m,...w1,width:e,height:e,stroke:o,strokeWidth:s?Number(i)*24/Number(e):i,className:Bx("lucide",l),...h},[...d.map(([p,x])=>Kt.createElement(p,x)),...Array.isArray(f)?f:[f]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wn=(o,e)=>{const i=Kt.forwardRef(({className:s,...l},f)=>Kt.createElement(R1,{ref:f,iconNode:e,className:Bx(`lucide-${A1(o)}`,s),...l}));return i.displayName=`${o}`,i};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C1=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],Fx=Wn("ArrowLeft",C1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N1=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],D1=Wn("Check",N1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L1=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],U1=Wn("Copy",L1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O1=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],Hx=Wn("ExternalLink",O1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P1=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]],I1=Wn("Flame",P1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z1=[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]],B1=Wn("Github",z1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F1=[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}]],H1=Wn("Heart",F1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G1=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],V1=Wn("Layers",G1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k1=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],X1=Wn("Play",k1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W1=[["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",key:"m3kijz"}],["path",{d:"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",key:"1fmvmk"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0",key:"1f8sc4"}],["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}]],q1=Wn("Rocket",W1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y1=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],j1=Wn("RotateCcw",Y1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z1=[["path",{d:"m18 14 4 4-4 4",key:"10pe0f"}],["path",{d:"m18 2 4 4-4 4",key:"pucp1d"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",key:"1ailkh"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2",key:"km57vx"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",key:"os18l9"}]],K1=Wn("Shuffle",Z1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q1=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],J1=Wn("Sparkles",Q1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $1=[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]],Gx=Wn("Trophy",$1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tE=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],eE=Wn("Volume2",tE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nE=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],iE=Wn("VolumeX",nE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aE=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],ep=Wn("X",aE),sE={"火+水":{name:"蒸汽",emoji:"💨"},"土+水":{name:"泥土",emoji:"🟤"},"火+土":{name:"熔岩",emoji:"🌋"},"风+水":{name:"风暴",emoji:"⛈️"},"风+土":{name:"沙尘",emoji:"🏜️"},"风+火":{name:"能量",emoji:"✨"},"电+水":{name:"电解",emoji:"🔋"},"电+土":{name:"芯片",emoji:"💾"},"电+火":{name:"等离子体",emoji:"☄️"},"电+风":{name:"雷电",emoji:"⚡"},"AI+电":{name:"超级算力",emoji:"🖥️"},"AI+火":{name:"过拟合熔毁",emoji:"🔥"},"AI+水":{name:"数据流",emoji:"🌊"},"AI+土":{name:"世界模型",emoji:"🌍"},"AI+风":{name:"云端智能",emoji:"☁️"},"AI+AI":{name:"AGI 奇点",emoji:"🧠"},"AI+芯片":{name:"GPU 集群",emoji:"🟩"},"AI+能量":{name:"神经渲染",emoji:"🎇"},"芯片+芯片":{name:"主机引擎",emoji:"🎮"},"AI+主机引擎":{name:"AI 原生游戏",emoji:"🕹️"},"世界模型+主机引擎":{name:"绿洲宇宙",emoji:"🌌"},"世界模型+AI":{name:"Genie 幻境",emoji:"🧞"},"数据流+能量":{name:"赛博空间",emoji:"🌆"},"赛博空间+AI":{name:"数字生命",emoji:"🤖"},"赛博空间+主机引擎":{name:"赛博朋克",emoji:"🕶️"},"熔岩+水":{name:"黑曜石",emoji:"🖤"},"黑曜石+AI":{name:"地牢神谕",emoji:"🔮"},"雷电+数字生命":{name:"失控智能体",emoji:"👾"},"云端智能+主机引擎":{name:"Vibe Coding",emoji:"💻"},"Vibe Coding+AI":{name:"单文件爆款神游",emoji:"🏆"},"蒸汽+主机引擎":{name:"Steam 平台",emoji:"🚂"},"沙尘+火":{name:"玻璃",emoji:"🪞"},"玻璃+电":{name:"像素屏幕",emoji:"📺"},"像素屏幕+主机引擎":{name:"复古街机",emoji:"👾"},"复古街机+AI":{name:"AIGAME.FUN",emoji:"🚀"},"GPU 集群+AGI 奇点":{name:"黑客帝国",emoji:"💊"},"泥土+水":{name:"生命之源",emoji:"🌱"},"生命之源+AI":{name:"AI NPC 村落",emoji:"🏘️"},"AI NPC 村落+赛博朋克":{name:"西部世界",emoji:"🤠"},"等离子体+复古街机":{name:"霓虹弹幕",emoji:"💥"}};function Vx(o,e){return[o.trim(),e.trim()].sort((i,s)=>i.localeCompare(s,"zh-CN")).join("+")}const L_=Object.fromEntries(Object.entries(sE).map(([o,e])=>{const[i,s]=o.split("+");return[Vx(i,s),e]})),U_=["量子","赛博","神经","像素","星际","超频","全息","霓虹","幻影","无限","以太","神谕"],O_=["核心","引擎","协议","遗物","矩阵","秘境","晶体","脉冲","战甲","灵体","沙盒","宇宙"],P_=["🌌","🔮","🧬","🛸","💎","⚔️","🌀","🧿","🎇","🦾","🐉","☄️"];function rE(o){let e=2166136261;for(let i=0;i<o.length;i++)e^=o.charCodeAt(i),e=Math.imul(e,16777619);return e>>>0}function oE(o,e){const i=Vx(o,e);if(L_[i])return{...L_[i],isFirstDiscovery:!1,via:"recipe"};const s="aigame_static_alchemy_seen",l=JSON.parse(localStorage.getItem(s)||"{}");if(l[i])return{...l[i],isFirstDiscovery:!1,via:"cache"};const f=rE(i),d=U_[f%U_.length],h=O_[(f>>>5)%O_.length],m=P_[(f>>>10)%P_.length],p=o.replace(/\s+/g,"").slice(0,2),x=(f&1)===0?`${d}${p}${h.slice(0,1)}`:`${d}${h}`;return l[i]={name:x,emoji:m},localStorage.setItem(s,JSON.stringify(l)),{name:x,emoji:m,isFirstDiscovery:!0,via:"procedural"}}const lE="../../index.html#play";let $n={};async function eu(o){const e=await fetch(`./static-data/${o}`);if(!e.ok)throw new Error(`Failed to load static ${o}`);return e.json()}function Eh(){try{return JSON.parse(localStorage.getItem("aigame_local_sandbox_games")||"[]")}catch{return[]}}function cE(o){try{return JSON.parse(localStorage.getItem("aigame_local_scores")||"{}")[o]||[]}catch{return[]}}async function _s(o,e){const i=await fetch(o,{headers:{"Content-Type":"application/json",...(e==null?void 0:e.headers)||{}},...e});if(!i.ok){const s=await i.json().catch(()=>({error:i.statusText}));throw new Error(s.error||`Request failed (${i.status})`)}return i.json()}const Pn={getStatus:async()=>{var o,e,i;return{llmConfigured:!1,llmModel:"static",llmBaseUrl:"",totalNews:((o=$n.news)==null?void 0:o.length)||0,totalBriefings:((e=$n.briefings)==null?void 0:e.length)||0,totalGames:((i=$n.games)==null?void 0:i.length)||0,communityGames:Eh().length,enabledSources:8,lastRun:null,pipelineRunning:!1}},getNews:async o=>{var e;{$n.news||($n.news=await eu("news.json"));let i=[...$n.news];if(o!=null&&o.category&&o.category!=="all"&&(i=i.filter(s=>s.category===o.category)),(e=o==null?void 0:o.search)!=null&&e.trim()){const s=o.search.trim().toLowerCase();i=i.filter(l=>`${l.title} ${l.summary} ${l.tags.join(" ")}`.toLowerCase().includes(s))}return{items:i,total:i.length}}},getBriefings:async()=>($n.briefings||($n.briefings=await eu("briefings.json")),{briefings:$n.briefings}),regenerateBriefing:()=>_s("/api/briefings/regenerate",{method:"POST",body:"{}"}),runPipeline:()=>_s("/api/pipeline/run",{method:"POST",body:"{}"}),getPipelineRuns:()=>_s("/api/pipeline/runs"),getIndustryConfig:()=>_s("/api/industry/config"),toggleSource:(o,e)=>_s("/api/industry/sources/toggle",{method:"POST",body:JSON.stringify({id:o,enabled:e})}),addSource:o=>_s("/api/industry/sources",{method:"POST",body:JSON.stringify(o)}),saveLlmConfig:o=>_s("/api/industry/llm",{method:"POST",body:JSON.stringify(o)}),getGames:async(o,e)=>{{$n.games||($n.games=await eu("games.json"));let s=[...Eh(),...$n.games];return o&&o!=="all"&&(s=s.filter(l=>l.mode===o)),e&&e!=="all"&&(s=s.filter(l=>l.genre===e)),{games:s}}},syncGitHubGames:()=>_s("/api/games/sync-github",{method:"POST",body:"{}"}),getGameDetail:async o=>{{const{games:e}=await Pn.getGames(),i=e.find(l=>l.slug===o);if(!i)throw new Error("Game not found");$n.scores||($n.scores=await eu("scores.json").catch(()=>({})));const s=[...$n.scores[o]||[],...cE(o)].sort((l,f)=>f.score-l.score).slice(0,15);return{game:i,scores:s}}},recordPlay:async o=>{{const{games:e}=await Pn.getGames(),i=e.find(s=>s.slug===o);return i&&(i.plays+=1),{game:i}}},likeGame:async o=>{{const{games:e}=await Pn.getGames(),i=e.find(s=>s.slug===o);return i&&(i.likes+=1),{game:i}}},submitScore:async(o,e,i,s)=>{{const l={id:Date.now(),gameSlug:o,playerName:e.slice(0,20),score:Math.round(i),meta:s,createdAt:new Date().toISOString()},f=JSON.parse(localStorage.getItem("aigame_local_scores")||"{}");f[o]=[...f[o]||[],l].sort((h,m)=>m.score-h.score).slice(0,15),localStorage.setItem("aigame_local_scores",JSON.stringify(f));const d=await Pn.getGameDetail(o);return{entry:l,scores:d.scores}}},publishSandboxGame:async o=>{{const e=`local-sandbox-${Date.now().toString(36)}`,i={id:e,slug:e,title:o.title,subtitle:o.subtitle,description:o.description,mode:"community-sandbox",genre:"vibe-coding",aiTech:["Single-File HTML5","本地沙盒"],tags:["本地投稿","Vibe Coding"],accentColor:o.accentColor,coverEmoji:o.coverEmoji,controls:o.controls,promptInsight:"通过静态沙盒本地保存并运行的作品（保存在当前浏览器）",plays:1,likes:1,featured:!1,authorName:o.authorName,htmlCode:o.htmlCode,createdAt:new Date().toISOString()},s=Eh();return localStorage.setItem("aigame_local_sandbox_games",JSON.stringify([i,...s])),{game:i}}},combineAlchemy:async(o,e)=>oE(o,e)};function uE(o){return o>=1e3?`${(o/1e3).toFixed(1).replace(/\.0$/,"")}K`:String(o)}const fE=({slug:o,accent:e})=>o==="sky-drift-3d"?U.jsxs("div",{className:"relative h-full w-full overflow-hidden bg-gradient-to-b from-sky-400 via-sky-300 to-cyan-200",children:[U.jsx("div",{className:"absolute right-8 top-6 h-14 w-14 rounded-full bg-amber-200 shadow-[0_0_40px_rgba(253,224,71,0.9)]"}),U.jsx("div",{className:"absolute left-7 top-9 h-7 w-20 rounded-full bg-white/85"}),U.jsx("div",{className:"absolute left-20 top-14 h-5 w-16 rounded-full bg-white/75"}),U.jsx("div",{className:"absolute right-16 top-16 h-16 w-16 rounded-full border-[5px] border-amber-400 shadow-[0_0_20px_rgba(250,204,21,0.75)] rotate-12"}),U.jsx("div",{className:"absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-sky-500 to-blue-600"}),U.jsxs("svg",{viewBox:"0 0 320 120",className:"absolute inset-x-0 bottom-8 w-full",children:[U.jsx("polygon",{points:"30,110 85,48 140,110",fill:"#10b981"}),U.jsx("polygon",{points:"85,48 112,110 140,110",fill:"#059669"}),U.jsx("polygon",{points:"195,110 250,36 305,110",fill:"#22c55e"}),U.jsx("polygon",{points:"250,36 278,110 305,110",fill:"#16a34a"}),U.jsx("ellipse",{cx:"85",cy:"110",rx:"56",ry:"8",fill:"#fde68a"}),U.jsx("ellipse",{cx:"250",cy:"110",rx:"58",ry:"8",fill:"#fde68a"})]}),U.jsx("svg",{viewBox:"0 0 64 64",className:"absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 -rotate-12 drop-shadow-lg",children:U.jsx("path",{d:"M8 34 L54 18 L42 36 L52 46 L36 42 L26 52 L28 38 Z",fill:"#f43f5e",stroke:"#fff",strokeWidth:"2.5",strokeLinejoin:"round"})})]}):o==="cyber-highway-3d"?U.jsxs("div",{className:"relative h-full w-full overflow-hidden bg-gradient-to-b from-[#1a0b38] via-[#4c1d95] to-[#0f172a]",children:[U.jsx("div",{className:"absolute left-1/2 top-7 h-24 w-24 -translate-x-1/2 rounded-full bg-gradient-to-b from-amber-300 via-rose-500 to-fuchsia-600 shadow-[0_0_50px_rgba(244,63,94,0.6)]"}),U.jsxs("svg",{viewBox:"0 0 320 180",className:"absolute inset-0 h-full w-full",preserveAspectRatio:"none",children:[U.jsx("polygon",{points:"145,92 175,92 290,180 30,180",fill:"#0f172a"}),U.jsx("line",{x1:"145",y1:"92",x2:"30",y2:"180",stroke:"#22d3ee",strokeWidth:"3"}),U.jsx("line",{x1:"175",y1:"92",x2:"290",y2:"180",stroke:"#22d3ee",strokeWidth:"3"}),U.jsx("line",{x1:"160",y1:"92",x2:"160",y2:"180",stroke:"#f472b6",strokeWidth:"2.5",strokeDasharray:"8 7"})]}),U.jsxs("svg",{viewBox:"0 0 80 40",className:"absolute bottom-5 left-1/2 h-11 w-22 -translate-x-1/2 drop-shadow-[0_4px_14px_rgba(34,211,238,0.7)]",children:[U.jsx("polygon",{points:"10,32 20,14 60,14 70,32",fill:"#06b6d4"}),U.jsx("polygon",{points:"24,16 32,6 48,6 56,16",fill:"#0f172a"}),U.jsx("rect",{x:"16",y:"24",width:"48",height:"4",rx:"2",fill:"#f43f5e"})]})]}):o==="voxel-smash-3d"?U.jsx("div",{className:"relative h-full w-full overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50 to-sky-100",children:U.jsx("div",{className:"absolute inset-0 flex items-center justify-center",children:U.jsxs("div",{className:"relative h-32 w-44",children:[U.jsx("div",{className:"absolute bottom-2 left-6 h-10 w-10 rounded-lg bg-sky-500 shadow-md -rotate-6"}),U.jsx("div",{className:"absolute bottom-2 left-17 h-10 w-10 rounded-lg bg-rose-500 shadow-md rotate-3"}),U.jsx("div",{className:"absolute bottom-2 left-28 h-10 w-10 rounded-lg bg-emerald-500 shadow-md -rotate-3"}),U.jsx("div",{className:"absolute bottom-12 left-11 h-10 w-10 rounded-lg bg-amber-400 shadow-md rotate-12"}),U.jsx("div",{className:"absolute bottom-14 left-24 h-10 w-10 rounded-lg bg-violet-500 shadow-md -rotate-12"}),U.jsx("div",{className:"absolute top-1 left-17 h-10 w-10 rounded-lg bg-pink-500 shadow-lg rotate-[24deg]"}),U.jsx("div",{className:"absolute right-4 top-6 h-5 w-5 rounded-full bg-slate-900 shadow-md"})]})})}):o==="synthesis-lab"?U.jsx("div",{className:"relative h-full w-full overflow-hidden bg-gradient-to-br from-violet-100 via-white to-sky-100",children:U.jsxs("div",{className:"absolute inset-0 flex items-center justify-center gap-2.5",children:[U.jsx("span",{className:"rounded-2xl bg-white px-3.5 py-2 text-base font-extrabold text-slate-800 shadow-md ring-1 ring-slate-200",children:"🔥 火"}),U.jsx("span",{className:"text-lg font-black text-violet-400",children:"+"}),U.jsx("span",{className:"rounded-2xl bg-white px-3.5 py-2 text-base font-extrabold text-slate-800 shadow-md ring-1 ring-slate-200",children:"🤖 AI"}),U.jsx("span",{className:"text-lg font-black text-violet-400",children:"="}),U.jsx("span",{className:"rounded-2xl bg-violet-600 px-3.5 py-2 text-base font-extrabold text-white shadow-lg",children:"🌌 世界"})]})}):U.jsx("div",{className:"relative flex h-full w-full items-center justify-center overflow-hidden bg-slate-950",style:{backgroundImage:`radial-gradient(circle at 30% 30%, ${e}55, transparent 60%), linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)`,backgroundSize:"100% 100%, 24px 24px, 24px 24px"},children:U.jsx("div",{className:"rounded-2xl border border-white/15 bg-white/10 px-4 py-2 font-mono text-xs font-bold text-white backdrop-blur-md",children:"<HTML5 / WebGL Sandbox />"})}),dE=({game:o,onClick:e})=>{const[i,s]=Kt.useState(!1),l=!!(o.coverImage&&!i);return U.jsxs("button",{onClick:e,className:"neal-card group relative flex flex-col overflow-hidden rounded-2xl bg-white text-left shadow-sm ring-1 ring-slate-200/80 cursor-pointer",children:[U.jsxs("div",{className:"relative aspect-[16/10] w-full overflow-hidden bg-slate-900",children:[l?U.jsx("img",{src:o.coverImage,alt:o.title,loading:"lazy",onError:()=>s(!0),className:"h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"}):U.jsx(fE,{slug:o.slug,accent:o.accentColor}),U.jsxs("div",{className:"absolute left-3 top-3 flex items-center gap-1.5",children:[o.mode==="builtin"&&U.jsx("span",{className:"rounded-full bg-slate-900/85 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-md",children:"⚡ 站内秒玩"}),o.is3D&&U.jsx("span",{className:"rounded-full bg-white/92 px-2.5 py-1 text-[11px] font-extrabold text-slate-900 shadow-sm backdrop-blur-md",children:"3D"})]})]}),U.jsxs("div",{className:"flex flex-1 flex-col justify-between px-4 py-3.5",children:[U.jsxs("div",{children:[U.jsx("h3",{className:"truncate text-[16px] font-extrabold tracking-tight text-slate-900 group-hover:text-sky-600 transition-colors",children:o.title}),U.jsx("p",{className:"mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500",children:o.subtitle})]}),U.jsxs("div",{className:"mt-3 flex items-center justify-between text-[11px] text-slate-400",children:[U.jsx("span",{className:"truncate font-medium text-slate-500",children:o.modelUsed||o.aiTech[0]||"AI + WebGL"}),o.mode==="builtin"?U.jsx("span",{className:"shrink-0 font-semibold text-sky-600",children:"即点即玩 →"}):U.jsxs("span",{className:"shrink-0 font-mono text-slate-400",children:["❤ ",uE(o.likes)]})]})]})]})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yp="187",hE=0,I_=1,pE=2,Au=1,kx=2,El=3,ir=0,ci=1,Fa=2,fo=0,Tl=1,z_=2,B_=3,F_=4,mE=5,uo=100,gE=101,vE=102,_E=103,xE=104,SE=200,yE=201,ME=202,EE=203,Xx=204,Wx=205,bE=206,TE=207,AE=208,wE=209,RE=210,CE=211,NE=212,DE=213,LE=214,np=0,ip=1,ap=2,Al=3,sp=4,rp=5,op=6,lp=7,qx=0,UE=1,OE=2,Ga=0,Yx=1,jx=2,Zx=3,jp=4,Kx=5,Qx=6,Jx=7,$x=300,mo=301,wl=302,bh=303,Th=304,cp=1e3,Ha=1001,up=1002,Xn=1003,PE=1004,nu=1005,li=1006,Ah=1007,As=1008,Ei=1009,tS=1010,eS=1011,Rl=1012,Zp=1013,ga=1014,da=1015,va=1016,Kp=1017,Qp=1018,go=1020,nS=35902,iS=35899,aS=1021,sS=1022,ha=1023,Rs=1026,ws=1027,rS=1028,Jp=1029,ar=1030,$p=1031,tm=1033,wu=33776,Ru=33777,Cu=33778,Nu=33779,fp=35840,dp=35841,hp=35842,pp=35843,mp=36196,gp=37492,vp=37496,_p=37488,xp=37489,Uu=37490,Sp=37491,yp=37808,Mp=37809,Ep=37810,bp=37811,Tp=37812,Ap=37813,wp=37814,Rp=37815,Cp=37816,Np=37817,Dp=37818,Lp=37819,Up=37820,Op=37821,Pp=36492,Ip=36494,zp=36495,Bp=36283,Fp=36284,Ou=36285,Hp=36286,IE=3200,Gp=0,zE=1,Ts="",zi="srgb",Pu="srgb-linear",Iu="linear",$e="srgb",wh=7680,BE=519,FE=512,HE=513,GE=514,oS=515,VE=516,kE=517,lS=518,cS=519,XE=35044,H_="300 es",Ki=2e3,Cl=2001;function WE(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function zu(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function qE(){const o=zu("canvas");return o.style.display="block",o}const G_={};function V_(...o){const e="THREE."+o.shift();console.log(e,...o)}function uS(o){const e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function ge(...o){o=uS(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...o)}}function Xe(...o){o=uS(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...o)}}function Du(...o){const e=o.join(" ");e in G_||(G_[e]=!0,ge(...o))}function YE(o,e,i){return new Promise(function(s,l){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}const jE={[np]:np,[ap]:op,[sp]:sp,[Al]:rp,[ip]:ip,[op]:ap,[lp]:lp,[rp]:Al};class rr{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let f=0,d=l.length;f<d;f++)l[f].call(this,e);e.target=null}}}const Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rh=Math.PI/180,Vp=180/Math.PI;function Ll(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Yn[o&255]+Yn[o>>8&255]+Yn[o>>16&255]+Yn[o>>24&255]+"-"+Yn[e&255]+Yn[e>>8&255]+"-"+Yn[e>>16&15|64]+Yn[e>>24&255]+"-"+Yn[i&63|128]+Yn[i>>8&255]+"-"+Yn[i>>16&255]+Yn[i>>24&255]+Yn[s&255]+Yn[s>>8&255]+Yn[s>>16&255]+Yn[s>>24&255]).toLowerCase()}function He(o,e,i){return Math.max(e,Math.min(i,o))}function ZE(o,e){return(o%e+e)%e}function Ch(o,e,i){return(1-i)*o+i*e}function KE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function em(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function QE(o,e){if(e.constructor===Float32Array)return o;const i=em(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function JE(o,e){if(e.constructor===Float32Array)return o;const i=em(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const gm=class gm{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=He(this.x,e.x,i.x),this.y=He(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=He(this.x,e,i),this.y=He(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(He(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(He(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),f=this.x-e.x,d=this.y-e.y;return this.x=f*s-d*l+e.x,this.y=f*l+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gm.prototype.isVector2=!0;let we=gm;class xo{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,f,d,h){let m=s[l+0],p=s[l+1],x=s[l+2],v=s[l+3],_=f[d+0],E=f[d+1],b=f[d+2],D=f[d+3];if(v!==D||m!==_||p!==E||x!==b){let S=m*_+p*E+x*b+v*D;S<0&&(_=-_,E=-E,b=-b,D=-D,S=-S);let y=1-h;if(S<.9995){const A=Math.acos(S),P=Math.sin(A);y=Math.sin(y*A)/P,h=Math.sin(h*A)/P,m=m*y+_*h,p=p*y+E*h,x=x*y+b*h,v=v*y+D*h}else{m=m*y+_*h,p=p*y+E*h,x=x*y+b*h,v=v*y+D*h;const A=1/Math.sqrt(m*m+p*p+x*x+v*v);m*=A,p*=A,x*=A,v*=A}}e[i]=m,e[i+1]=p,e[i+2]=x,e[i+3]=v}static multiplyQuaternionsFlat(e,i,s,l,f,d){const h=s[l],m=s[l+1],p=s[l+2],x=s[l+3],v=f[d],_=f[d+1],E=f[d+2],b=f[d+3];return e[i]=h*b+x*v+m*E-p*_,e[i+1]=m*b+x*_+p*v-h*E,e[i+2]=p*b+x*E+h*_-m*v,e[i+3]=x*b-h*v-m*_-p*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,f=e._z,d=e._order,h=Math.cos,m=Math.sin,p=h(s/2),x=h(l/2),v=h(f/2),_=m(s/2),E=m(l/2),b=m(f/2);switch(d){case"XYZ":this._x=_*x*v+p*E*b,this._y=p*E*v-_*x*b,this._z=p*x*b+_*E*v,this._w=p*x*v-_*E*b;break;case"YXZ":this._x=_*x*v+p*E*b,this._y=p*E*v-_*x*b,this._z=p*x*b-_*E*v,this._w=p*x*v+_*E*b;break;case"ZXY":this._x=_*x*v-p*E*b,this._y=p*E*v+_*x*b,this._z=p*x*b+_*E*v,this._w=p*x*v-_*E*b;break;case"ZYX":this._x=_*x*v-p*E*b,this._y=p*E*v+_*x*b,this._z=p*x*b-_*E*v,this._w=p*x*v+_*E*b;break;case"YZX":this._x=_*x*v+p*E*b,this._y=p*E*v+_*x*b,this._z=p*x*b-_*E*v,this._w=p*x*v-_*E*b;break;case"XZY":this._x=_*x*v-p*E*b,this._y=p*E*v-_*x*b,this._z=p*x*b+_*E*v,this._w=p*x*v+_*E*b;break;default:ge("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],f=i[8],d=i[1],h=i[5],m=i[9],p=i[2],x=i[6],v=i[10],_=s+h+v;if(_>0){const E=.5/Math.sqrt(_+1);this._w=.25/E,this._x=(x-m)*E,this._y=(f-p)*E,this._z=(d-l)*E}else if(s>h&&s>v){const E=2*Math.sqrt(1+s-h-v);this._w=(x-m)/E,this._x=.25*E,this._y=(l+d)/E,this._z=(f+p)/E}else if(h>v){const E=2*Math.sqrt(1+h-s-v);this._w=(f-p)/E,this._x=(l+d)/E,this._y=.25*E,this._z=(m+x)/E}else{const E=2*Math.sqrt(1+v-s-h);this._w=(d-l)/E,this._x=(f+p)/E,this._y=(m+x)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,f=e._z,d=e._w,h=i._x,m=i._y,p=i._z,x=i._w;return this._x=s*x+d*h+l*p-f*m,this._y=l*x+d*m+f*h-s*p,this._z=f*x+d*p+s*m-l*h,this._w=d*x-s*h-l*m-f*p,this._onChangeCallback(),this}slerp(e,i){let s=e._x,l=e._y,f=e._z,d=e._w,h=this.dot(e);h<0&&(s=-s,l=-l,f=-f,d=-d,h=-h);let m=1-i;if(h<.9995){const p=Math.acos(h),x=Math.sin(p);m=Math.sin(m*p)/x,i=Math.sin(i*p)/x,this._x=this._x*m+s*i,this._y=this._y*m+l*i,this._z=this._z*m+f*i,this._w=this._w*m+d*i,this._onChangeCallback()}else this._x=this._x*m+s*i,this._y=this._y*m+l*i,this._z=this._z*m+f*i,this._w=this._w*m+d*i,this.normalize();return this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const vm=class vm{constructor(e=0,i=0,s=0){this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(k_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(k_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[3]*s+f[6]*l,this.y=f[1]*i+f[4]*s+f[7]*l,this.z=f[2]*i+f[5]*s+f[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=e.elements,d=1/(f[3]*i+f[7]*s+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*l+f[12])*d,this.y=(f[1]*i+f[5]*s+f[9]*l+f[13])*d,this.z=(f[2]*i+f[6]*s+f[10]*l+f[14])*d,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,f=e.x,d=e.y,h=e.z,m=e.w,p=2*(d*l-h*s),x=2*(h*i-f*l),v=2*(f*s-d*i);return this.x=i+m*p+d*v-h*x,this.y=s+m*x+h*p-f*v,this.z=l+m*v+f*x-d*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*l,this.y=f[1]*i+f[5]*s+f[9]*l,this.z=f[2]*i+f[6]*s+f[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=He(this.x,e.x,i.x),this.y=He(this.y,e.y,i.y),this.z=He(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=He(this.x,e,i),this.y=He(this.y,e,i),this.z=He(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(He(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,f=e.z,d=i.x,h=i.y,m=i.z;return this.x=l*m-f*h,this.y=f*d-s*m,this.z=s*h-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Nh.copy(this).projectOnVector(e),this.sub(Nh)}reflect(e){return this.sub(Nh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(He(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vm.prototype.isVector3=!0;let it=vm;const Nh=new it,k_=new xo,_m=class _m{constructor(e,i,s,l,f,d,h,m,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,d,h,m,p)}set(e,i,s,l,f,d,h,m,p){const x=this.elements;return x[0]=e,x[1]=l,x[2]=h,x[3]=i,x[4]=f,x[5]=m,x[6]=s,x[7]=d,x[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,d=s[0],h=s[3],m=s[6],p=s[1],x=s[4],v=s[7],_=s[2],E=s[5],b=s[8],D=l[0],S=l[3],y=l[6],A=l[1],P=l[4],w=l[7],I=l[2],O=l[5],M=l[8];return f[0]=d*D+h*A+m*I,f[3]=d*S+h*P+m*O,f[6]=d*y+h*w+m*M,f[1]=p*D+x*A+v*I,f[4]=p*S+x*P+v*O,f[7]=p*y+x*w+v*M,f[2]=_*D+E*A+b*I,f[5]=_*S+E*P+b*O,f[8]=_*y+E*w+b*M,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],d=e[4],h=e[5],m=e[6],p=e[7],x=e[8];return i*d*x-i*h*p-s*f*x+s*h*m+l*f*p-l*d*m}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],d=e[4],h=e[5],m=e[6],p=e[7],x=e[8],v=x*d-h*p,_=h*m-x*f,E=p*f-d*m,b=i*v+s*_+l*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const D=1/b;return e[0]=v*D,e[1]=(l*p-x*s)*D,e[2]=(h*s-l*d)*D,e[3]=_*D,e[4]=(x*i-l*m)*D,e[5]=(l*f-h*i)*D,e[6]=E*D,e[7]=(s*m-p*i)*D,e[8]=(d*i-s*f)*D,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,f,d,h){const m=Math.cos(f),p=Math.sin(f);return this.set(s*m,s*p,-s*(m*d+p*h)+d+e,-l*p,l*m,-l*(-p*d+m*h)+h+i,0,0,1),this}scale(e,i){return Du("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dh.makeScale(e,i)),this}rotate(e){return Du("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dh.makeRotation(-e)),this}translate(e,i){return Du("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dh.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};_m.prototype.isMatrix3=!0;let _e=_m;const Dh=new _e,X_=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),W_=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $E(){const o={enabled:!0,workingColorSpace:Pu,spaces:{},convert:function(l,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===$e&&(l.r=Va(l.r),l.g=Va(l.g),l.b=Va(l.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===$e&&(l.r=ho(l.r),l.g=ho(l.g),l.b=ho(l.b))),l},workingToColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},colorSpaceToWorking:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Ts?Iu:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,d){return l.copy(this.spaces[d].fromXYZ).multiply(this.spaces[f].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Pu]:{primaries:e,whitePoint:s,transfer:Iu,toXYZ:X_,fromXYZ:W_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:zi},outputColorSpaceConfig:{drawingBufferColorSpace:zi}},[zi]:{primaries:e,whitePoint:s,transfer:$e,toXYZ:X_,fromXYZ:W_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:zi}}}),o}const Fe=$E();function Va(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ho(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Jr;class tb{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Jr===void 0&&(Jr=zu("canvas")),Jr.width=e.width,Jr.height=e.height;const l=Jr.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=Jr}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=zu("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),f=l.data;for(let d=0;d<f.length;d++)f[d]=Va(f[d]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Va(i[s]/255)*255):i[s]=Va(i[s]);return{data:i,width:e.width,height:e.height}}else return ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let eb=0;class nm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:eb++}),this.uuid=Ll(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width||0,i.height||0,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?f.push(Lh(l[d].image)):f.push(Lh(l[d]))}else f=Lh(l);s.url=f}return i||(e.images[this.uuid]=s),s}}function Lh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?tb.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(ge("Texture: Unable to serialize Texture."),{})}let nb=0;const Uh=new it;class ei extends rr{constructor(e=ei.DEFAULT_IMAGE,i=ei.DEFAULT_MAPPING,s=Ha,l=Ha,f=li,d=As,h=ha,m=Ei,p=ei.DEFAULT_ANISOTROPY,x=Ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nb++}),this.uuid=Ll(),this.name="",this.source=new nm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=f,this.minFilter=d,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=m,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uh).x}get height(){return this.source.getSize(Uh).y}get depth(){return this.source.getSize(Uh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){ge(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ge(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$x)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cp:e.x=e.x-Math.floor(e.x);break;case Ha:e.x=e.x<0?0:1;break;case up:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cp:e.y=e.y-Math.floor(e.y);break;case Ha:e.y=e.y<0?0:1;break;case up:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=$x;ei.DEFAULT_ANISOTROPY=1;const xm=class xm{constructor(e=0,i=0,s=0,l=1){this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=this.w,d=e.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*f,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*f,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*f,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,f;const m=e.elements,p=m[0],x=m[4],v=m[8],_=m[1],E=m[5],b=m[9],D=m[2],S=m[6],y=m[10];if(Math.abs(x-_)<.01&&Math.abs(v-D)<.01&&Math.abs(b-S)<.01){if(Math.abs(x+_)<.1&&Math.abs(v+D)<.1&&Math.abs(b+S)<.1&&Math.abs(p+E+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const P=(p+1)/2,w=(E+1)/2,I=(y+1)/2,O=(x+_)/4,M=(v+D)/4,R=(b+S)/4;return P>w&&P>I?P<.01?(s=0,l=.707106781,f=.707106781):(s=Math.sqrt(P),l=O/s,f=M/s):w>I?w<.01?(s=.707106781,l=0,f=.707106781):(l=Math.sqrt(w),s=O/l,f=R/l):I<.01?(s=.707106781,l=.707106781,f=0):(f=Math.sqrt(I),s=M/f,l=R/f),this.set(s,l,f,i),this}let A=Math.sqrt((S-b)*(S-b)+(v-D)*(v-D)+(_-x)*(_-x));return Math.abs(A)<.001&&(A=1),this.x=(S-b)/A,this.y=(v-D)/A,this.z=(_-x)/A,this.w=Math.acos((p+E+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=He(this.x,e.x,i.x),this.y=He(this.y,e.y,i.y),this.z=He(this.z,e.z,i.z),this.w=He(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=He(this.x,e,i),this.y=He(this.y,e,i),this.z=He(this.z,e,i),this.w=He(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(He(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xm.prototype.isVector4=!0;let pn=xm;class ib extends rr{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new pn(0,0,e,i),this.scissorTest=!1,this.viewport=new pn(0,0,e,i),this.textures=[];const l=s.count;for(let f=0;f<l;f++)this.textures[f]=new ei({width:e,height:i,depth:s.depth}),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:li,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new nm(l)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ma extends ib{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class fS extends ei{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=Ha,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ab extends ei{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=Ha,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Gu=class Gu{constructor(e,i,s,l,f,d,h,m,p,x,v,_,E,b,D,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,d,h,m,p,x,v,_,E,b,D,S)}set(e,i,s,l,f,d,h,m,p,x,v,_,E,b,D,S){const y=this.elements;return y[0]=e,y[4]=i,y[8]=s,y[12]=l,y[1]=f,y[5]=d,y[9]=h,y[13]=m,y[2]=p,y[6]=x,y[10]=v,y[14]=_,y[3]=E,y[7]=b,y[11]=D,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gu().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,s=e.elements,l=1/$r.setFromMatrixColumn(e,0).length(),f=1/$r.setFromMatrixColumn(e,1).length(),d=1/$r.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,f=e.z,d=Math.cos(s),h=Math.sin(s),m=Math.cos(l),p=Math.sin(l),x=Math.cos(f),v=Math.sin(f);if(e.order==="XYZ"){const _=d*x,E=d*v,b=h*x,D=h*v;i[0]=m*x,i[4]=-m*v,i[8]=p,i[1]=E+b*p,i[5]=_-D*p,i[9]=-h*m,i[2]=D-_*p,i[6]=b+E*p,i[10]=d*m}else if(e.order==="YXZ"){const _=m*x,E=m*v,b=p*x,D=p*v;i[0]=_+D*h,i[4]=b*h-E,i[8]=d*p,i[1]=d*v,i[5]=d*x,i[9]=-h,i[2]=E*h-b,i[6]=D+_*h,i[10]=d*m}else if(e.order==="ZXY"){const _=m*x,E=m*v,b=p*x,D=p*v;i[0]=_-D*h,i[4]=-d*v,i[8]=b+E*h,i[1]=E+b*h,i[5]=d*x,i[9]=D-_*h,i[2]=-d*p,i[6]=h,i[10]=d*m}else if(e.order==="ZYX"){const _=d*x,E=d*v,b=h*x,D=h*v;i[0]=m*x,i[4]=b*p-E,i[8]=_*p+D,i[1]=m*v,i[5]=D*p+_,i[9]=E*p-b,i[2]=-p,i[6]=h*m,i[10]=d*m}else if(e.order==="YZX"){const _=d*m,E=d*p,b=h*m,D=h*p;i[0]=m*x,i[4]=D-_*v,i[8]=b*v+E,i[1]=v,i[5]=d*x,i[9]=-h*x,i[2]=-p*x,i[6]=E*v+b,i[10]=_-D*v}else if(e.order==="XZY"){const _=d*m,E=d*p,b=h*m,D=h*p;i[0]=m*x,i[4]=-v,i[8]=p*x,i[1]=_*v+D,i[5]=d*x,i[9]=E*v-b,i[2]=b*v-E,i[6]=h*x,i[10]=D*v+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sb,e,rb)}lookAt(e,i,s){const l=this.elements;return Si.subVectors(e,i),Si.lengthSq()===0&&(Si.z=1),Si.normalize(),xs.crossVectors(s,Si),xs.lengthSq()===0&&(Math.abs(s.z)===1?Si.x+=1e-4:Si.z+=1e-4,Si.normalize(),xs.crossVectors(s,Si)),xs.normalize(),iu.crossVectors(Si,xs),l[0]=xs.x,l[4]=iu.x,l[8]=Si.x,l[1]=xs.y,l[5]=iu.y,l[9]=Si.y,l[2]=xs.z,l[6]=iu.z,l[10]=Si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,d=s[0],h=s[4],m=s[8],p=s[12],x=s[1],v=s[5],_=s[9],E=s[13],b=s[2],D=s[6],S=s[10],y=s[14],A=s[3],P=s[7],w=s[11],I=s[15],O=l[0],M=l[4],R=l[8],V=l[12],H=l[1],W=l[5],Z=l[9],ct=l[13],X=l[2],tt=l[6],B=l[10],G=l[14],ut=l[3],et=l[7],ft=l[11],vt=l[15];return f[0]=d*O+h*H+m*X+p*ut,f[4]=d*M+h*W+m*tt+p*et,f[8]=d*R+h*Z+m*B+p*ft,f[12]=d*V+h*ct+m*G+p*vt,f[1]=x*O+v*H+_*X+E*ut,f[5]=x*M+v*W+_*tt+E*et,f[9]=x*R+v*Z+_*B+E*ft,f[13]=x*V+v*ct+_*G+E*vt,f[2]=b*O+D*H+S*X+y*ut,f[6]=b*M+D*W+S*tt+y*et,f[10]=b*R+D*Z+S*B+y*ft,f[14]=b*V+D*ct+S*G+y*vt,f[3]=A*O+P*H+w*X+I*ut,f[7]=A*M+P*W+w*tt+I*et,f[11]=A*R+P*Z+w*B+I*ft,f[15]=A*V+P*ct+w*G+I*vt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],f=e[12],d=e[1],h=e[5],m=e[9],p=e[13],x=e[2],v=e[6],_=e[10],E=e[14],b=e[3],D=e[7],S=e[11],y=e[15],A=m*E-p*_,P=h*E-p*v,w=h*_-m*v,I=d*E-p*x,O=d*_-m*x,M=d*v-h*x;return i*(D*A-S*P+y*w)-s*(b*A-S*I+y*O)+l*(b*P-D*I+y*M)-f*(b*w-D*O+S*M)}determinantAffine(){const e=this.elements,i=e[0],s=e[4],l=e[8],f=e[1],d=e[5],h=e[9],m=e[2],p=e[6],x=e[10];return i*(d*x-h*p)-s*(f*x-h*m)+l*(f*p-d*m)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],d=e[4],h=e[5],m=e[6],p=e[7],x=e[8],v=e[9],_=e[10],E=e[11],b=e[12],D=e[13],S=e[14],y=e[15],A=i*h-s*d,P=i*m-l*d,w=i*p-f*d,I=s*m-l*h,O=s*p-f*h,M=l*p-f*m,R=x*D-v*b,V=x*S-_*b,H=x*y-E*b,W=v*S-_*D,Z=v*y-E*D,ct=_*y-E*S,X=A*ct-P*Z+w*W+I*H-O*V+M*R;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const tt=1/X;return e[0]=(h*ct-m*Z+p*W)*tt,e[1]=(l*Z-s*ct-f*W)*tt,e[2]=(D*M-S*O+y*I)*tt,e[3]=(_*O-v*M-E*I)*tt,e[4]=(m*H-d*ct-p*V)*tt,e[5]=(i*ct-l*H+f*V)*tt,e[6]=(S*w-b*M-y*P)*tt,e[7]=(x*M-_*w+E*P)*tt,e[8]=(d*Z-h*H+p*R)*tt,e[9]=(s*H-i*Z-f*R)*tt,e[10]=(b*O-D*w+y*A)*tt,e[11]=(v*w-x*O-E*A)*tt,e[12]=(h*V-d*W-m*R)*tt,e[13]=(i*W-s*V+l*R)*tt,e[14]=(D*P-b*I-S*A)*tt,e[15]=(x*I-v*P+_*A)*tt,this}scale(e){const i=this.elements,s=e.x,l=e.y,f=e.z;return i[0]*=s,i[4]*=l,i[8]*=f,i[1]*=s,i[5]*=l,i[9]*=f,i[2]*=s,i[6]*=l,i[10]*=f,i[3]*=s,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),f=1-s,d=e.x,h=e.y,m=e.z,p=f*d,x=f*h;return this.set(p*d+s,p*h-l*m,p*m+l*h,0,p*h+l*m,x*h+s,x*m-l*d,0,p*m-l*h,x*m+l*d,f*m*m+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,f,d){return this.set(1,s,f,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,f=i._x,d=i._y,h=i._z,m=i._w,p=f+f,x=d+d,v=h+h,_=f*p,E=f*x,b=f*v,D=d*x,S=d*v,y=h*v,A=m*p,P=m*x,w=m*v,I=s.x,O=s.y,M=s.z;return l[0]=(1-(D+y))*I,l[1]=(E+w)*I,l[2]=(b-P)*I,l[3]=0,l[4]=(E-w)*O,l[5]=(1-(_+y))*O,l[6]=(S+A)*O,l[7]=0,l[8]=(b+P)*M,l[9]=(S-A)*M,l[10]=(1-(_+D))*M,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];const f=this.determinantAffine();if(f===0)return s.set(1,1,1),i.identity(),this;let d=$r.set(l[0],l[1],l[2]).length();const h=$r.set(l[4],l[5],l[6]).length(),m=$r.set(l[8],l[9],l[10]).length();f<0&&(d=-d),qi.copy(this);const p=1/d,x=1/h,v=1/m;return qi.elements[0]*=p,qi.elements[1]*=p,qi.elements[2]*=p,qi.elements[4]*=x,qi.elements[5]*=x,qi.elements[6]*=x,qi.elements[8]*=v,qi.elements[9]*=v,qi.elements[10]*=v,i.setFromRotationMatrix(qi),s.x=d,s.y=h,s.z=m,this}makePerspective(e,i,s,l,f,d,h=Ki,m=!1){const p=this.elements,x=2*f/(i-e),v=2*f/(s-l),_=(i+e)/(i-e),E=(s+l)/(s-l);let b,D;if(m)b=f/(d-f),D=d*f/(d-f);else if(h===Ki)b=-(d+f)/(d-f),D=-2*d*f/(d-f);else if(h===Cl)b=-d/(d-f),D=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=x,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=v,p[9]=E,p[13]=0,p[2]=0,p[6]=0,p[10]=b,p[14]=D,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,f,d,h=Ki,m=!1){const p=this.elements,x=2/(i-e),v=2/(s-l),_=-(i+e)/(i-e),E=-(s+l)/(s-l);let b,D;if(m)b=1/(d-f),D=d/(d-f);else if(h===Ki)b=-2/(d-f),D=-(d+f)/(d-f);else if(h===Cl)b=-1/(d-f),D=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=x,p[4]=0,p[8]=0,p[12]=_,p[1]=0,p[5]=v,p[9]=0,p[13]=E,p[2]=0,p[6]=0,p[10]=b,p[14]=D,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}};Gu.prototype.isMatrix4=!0;let on=Gu;const $r=new it,qi=new on,sb=new it(0,0,0),rb=new it(1,1,1),xs=new it,iu=new it,Si=new it,q_=new on,Y_=new xo;class _a{constructor(e=0,i=0,s=0,l=_a.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,f=l[0],d=l[4],h=l[8],m=l[1],p=l[5],x=l[9],v=l[2],_=l[6],E=l[10];switch(i){case"XYZ":this._y=Math.asin(He(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-x,E),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(_,p),this._z=0);break;case"YXZ":this._x=Math.asin(-He(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(h,E),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-v,f),this._z=0);break;case"ZXY":this._x=Math.asin(He(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-v,E),this._z=Math.atan2(-d,p)):(this._y=0,this._z=Math.atan2(m,f));break;case"ZYX":this._y=Math.asin(-He(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(_,E),this._z=Math.atan2(m,f)):(this._x=0,this._z=Math.atan2(-d,p));break;case"YZX":this._z=Math.asin(He(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-x,p),this._y=Math.atan2(-v,f)):(this._x=0,this._y=Math.atan2(h,E));break;case"XZY":this._z=Math.asin(-He(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(_,p),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-x,E),this._y=0);break;default:ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return q_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(q_,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Y_.setFromEuler(this),this.setFromQuaternion(Y_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_a.DEFAULT_ORDER="XYZ";class im{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ob=0;const j_=new it,to=new xo,Oa=new on,au=new it,vl=new it,lb=new it,cb=new xo,Z_=new it(1,0,0),K_=new it(0,1,0),Q_=new it(0,0,1),J_={type:"added"},ub={type:"removed"},eo={type:"childadded",child:null},Oh={type:"childremoved",child:null};class In extends rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ob++}),this.uuid=Ll(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=In.DEFAULT_UP.clone();const e=new it,i=new _a,s=new xo,l=new it(1,1,1);function f(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new on},normalMatrix:{value:new _e}}),this.matrix=new on,this.matrixWorld=new on,this.matrixAutoUpdate=In.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new im,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return to.setFromAxisAngle(e,i),this.quaternion.multiply(to),this}rotateOnWorldAxis(e,i){return to.setFromAxisAngle(e,i),this.quaternion.premultiply(to),this}rotateX(e){return this.rotateOnAxis(Z_,e)}rotateY(e){return this.rotateOnAxis(K_,e)}rotateZ(e){return this.rotateOnAxis(Q_,e)}translateOnAxis(e,i){return j_.copy(e).applyQuaternion(this.quaternion),this.position.add(j_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Z_,e)}translateY(e){return this.translateOnAxis(K_,e)}translateZ(e){return this.translateOnAxis(Q_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oa.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?au.copy(e):au.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),vl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oa.lookAt(vl,au,this.up):Oa.lookAt(au,vl,this.up),this.quaternion.setFromRotationMatrix(Oa),l&&(Oa.extractRotation(l.matrixWorld),to.setFromRotationMatrix(Oa),this.quaternion.premultiply(to.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(J_),eo.child=e,this.dispatchEvent(eo),eo.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(ub),Oh.child=e,this.dispatchEvent(Oh),Oh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oa.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(J_),eo.child=e,this.dispatchEvent(eo),eo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let f=0,d=l.length;f<d;f++)l[f].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vl,e,lb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vl,cb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,s=e.y,l=e.z,f=this.matrix.elements;f[12]+=i-f[0]*i-f[4]*s-f[8]*l,f[13]+=s-f[1]*i-f[5]*s-f[9]*l,f[14]+=l-f[2]*i-f[6]*s-f[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i,s=!1){const l=this.parent;if(e===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const f=this.children;for(let d=0,h=f.length;d<h;d++)f[d].updateWorldMatrix(!1,!0,s)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function f(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let p=0,x=m.length;p<x;p++){const v=m[p];f(e.shapes,v)}else f(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,p=this.material.length;m<p;m++)h.push(f(e.materials,this.material[m]));l.material=h}else l.material=f(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];l.animations.push(f(e.animations,m))}}if(i){const h=d(e.geometries),m=d(e.materials),p=d(e.textures),x=d(e.images),v=d(e.shapes),_=d(e.skeletons),E=d(e.animations),b=d(e.nodes);h.length>0&&(s.geometries=h),m.length>0&&(s.materials=m),p.length>0&&(s.textures=p),x.length>0&&(s.images=x),v.length>0&&(s.shapes=v),_.length>0&&(s.skeletons=_),E.length>0&&(s.animations=E),b.length>0&&(s.nodes=b)}return s.object=l,s;function d(h){const m=[];for(const p in h){const x=h[p];delete x.metadata,m.push(x)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}In.DEFAULT_UP=new it(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class pa extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fb={type:"move"};class Ph{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,f=null,d=null;const h=this._targetRay,m=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){d=!0;for(const D of e.hand.values()){const S=i.getJointPose(D,s),y=this._getHandJoint(p,D);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const x=p.joints["index-finger-tip"],v=p.joints["thumb-tip"],_=x.position.distanceTo(v.position),E=.02,b=.005;p.inputState.pinching&&_>E+b?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&_<=E-b&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,s),f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,f.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(f.linearVelocity)):m.hasLinearVelocity=!1,f.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(f.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&f!==null&&(l=f),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(fb)))}return h!==null&&(h.visible=l!==null),m!==null&&(m.visible=f!==null),p!==null&&(p.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new pa;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const dS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},su={h:0,s:0,l:0};function Ih(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class be{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=zi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Fe.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Fe.workingColorSpace){return this.r=e,this.g=i,this.b=s,Fe.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Fe.workingColorSpace){if(e=ZE(e,1),i=He(i,0,1),s=He(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,d=2*s-f;this.r=Ih(d,f,e+1/3),this.g=Ih(d,f,e),this.b=Ih(d,f,e-1/3)}return Fe.colorSpaceToWorking(this,l),this}setStyle(e,i=zi){function s(f){f!==void 0&&parseFloat(f)<1&&ge("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(100,parseFloat(f[1]))/100,Math.min(100,parseFloat(f[2]))/100,Math.min(100,parseFloat(f[3]))/100,i);break;case"hsl":case"hsla":if(f=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:ge("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=l[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(f,16),i);ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=zi){const s=dS[e.toLowerCase()];return s!==void 0?this.setHex(s,i):ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Va(e.r),this.g=Va(e.g),this.b=Va(e.b),this}copyLinearToSRGB(e){return this.r=ho(e.r),this.g=ho(e.g),this.b=ho(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zi){return Fe.workingToColorSpace(jn.copy(this),e),Math.round(He(jn.r*255,0,255))*65536+Math.round(He(jn.g*255,0,255))*256+Math.round(He(jn.b*255,0,255))}getHexString(e=zi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Fe.workingColorSpace){Fe.workingToColorSpace(jn.copy(this),i);const s=jn.r,l=jn.g,f=jn.b,d=Math.max(s,l,f),h=Math.min(s,l,f);let m,p;const x=(h+d)/2;if(h===d)m=0,p=0;else{const v=d-h;switch(p=x<=.5?v/(d+h):v/(2-d-h),d){case s:m=(l-f)/v+(l<f?6:0);break;case l:m=(f-s)/v+2;break;case f:m=(s-l)/v+4;break}m/=6}return e.h=m,e.s=p,e.l=x,e}getRGB(e,i=Fe.workingColorSpace){return Fe.workingToColorSpace(jn.copy(this),i),e.r=jn.r,e.g=jn.g,e.b=jn.b,e}getStyle(e=zi){Fe.workingToColorSpace(jn.copy(this),e);const i=jn.r,s=jn.g,l=jn.b;return e!==zi?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(Ss),this.setHSL(Ss.h+e,Ss.s+i,Ss.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(Ss),e.getHSL(su);const s=Ch(Ss.h,su.h,i),l=Ch(Ss.s,su.s,i),f=Ch(Ss.l,su.l,i);return this.setHSL(s,l,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,f=e.elements;return this.r=f[0]*i+f[3]*s+f[6]*l,this.g=f[1]*i+f[4]*s+f[7]*l,this.b=f[2]*i+f[5]*s+f[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const jn=new be;be.NAMES=dS;class Vu{constructor(e,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new be(e),this.density=i}clone(){return new Vu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class am{constructor(e,i=1,s=1e3){this.isFog=!0,this.name="",this.color=new be(e),this.near=i,this.far=s}clone(){return new am(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class sm extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _a,this.environmentIntensity=1,this.environmentRotation=new _a,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Yi=new it,Pa=new it,zh=new it,Ia=new it,no=new it,io=new it,$_=new it,Bh=new it,Fh=new it,Hh=new it,Gh=new pn,Vh=new pn,kh=new pn;class Zi{constructor(e=new it,i=new it,s=new it){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Yi.subVectors(e,i),l.cross(Yi);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(e,i,s,l,f){Yi.subVectors(l,i),Pa.subVectors(s,i),zh.subVectors(e,i);const d=Yi.dot(Yi),h=Yi.dot(Pa),m=Yi.dot(zh),p=Pa.dot(Pa),x=Pa.dot(zh),v=d*p-h*h;if(v===0)return f.set(0,0,0),null;const _=1/v,E=(p*m-h*x)*_,b=(d*x-h*m)*_;return f.set(1-E-b,b,E)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Ia)===null?!1:Ia.x>=0&&Ia.y>=0&&Ia.x+Ia.y<=1}static getInterpolation(e,i,s,l,f,d,h,m){return this.getBarycoord(e,i,s,l,Ia)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(f,Ia.x),m.addScaledVector(d,Ia.y),m.addScaledVector(h,Ia.z),m)}static getInterpolatedAttribute(e,i,s,l,f,d){return Gh.setScalar(0),Vh.setScalar(0),kh.setScalar(0),Gh.fromBufferAttribute(e,i),Vh.fromBufferAttribute(e,s),kh.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(Gh,f.x),d.addScaledVector(Vh,f.y),d.addScaledVector(kh,f.z),d}static isFrontFacing(e,i,s,l){return Yi.subVectors(s,i),Pa.subVectors(e,i),Yi.cross(Pa).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yi.subVectors(this.c,this.b),Pa.subVectors(this.a,this.b),Yi.cross(Pa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Zi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Zi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,f){return Zi.getInterpolation(e,this.a,this.b,this.c,i,s,l,f)}containsPoint(e){return Zi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Zi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,f=this.c;let d,h;no.subVectors(l,s),io.subVectors(f,s),Bh.subVectors(e,s);const m=no.dot(Bh),p=io.dot(Bh);if(m<=0&&p<=0)return i.copy(s);Fh.subVectors(e,l);const x=no.dot(Fh),v=io.dot(Fh);if(x>=0&&v<=x)return i.copy(l);const _=m*v-x*p;if(_<=0&&m>=0&&x<=0&&m-x>0)return d=m/(m-x),i.copy(s).addScaledVector(no,d);Hh.subVectors(e,f);const E=no.dot(Hh),b=io.dot(Hh);if(b>=0&&E<=b)return i.copy(f);const D=E*p-m*b;if(D<=0&&p>=0&&b<=0)return h=p/(p-b),i.copy(s).addScaledVector(io,h);const S=x*b-E*v;if(S<=0&&v-x>=0&&E-b>=0)return $_.subVectors(f,l),h=(v-x)/(v-x+(E-b)),i.copy(l).addScaledVector($_,h);const y=1/(S+D+_);return d=D*y,h=_*y,i.copy(s).addScaledVector(no,d).addScaledVector(io,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ul{constructor(e=new it(1/0,1/0,1/0),i=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(ji.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(ji.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=ji.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let d=0,h=f.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,ji):ji.fromBufferAttribute(f,d),ji.applyMatrix4(e.matrixWorld),this.expandByPoint(ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ru.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),ru.copy(s.boundingBox)),ru.applyMatrix4(e.matrixWorld),this.union(ru)}const l=e.children;for(let f=0,d=l.length;f<d;f++)this.expandByObject(l[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ji),ji.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_l),ou.subVectors(this.max,_l),ao.subVectors(e.a,_l),so.subVectors(e.b,_l),ro.subVectors(e.c,_l),ys.subVectors(so,ao),Ms.subVectors(ro,so),Qs.subVectors(ao,ro);let i=[0,-ys.z,ys.y,0,-Ms.z,Ms.y,0,-Qs.z,Qs.y,ys.z,0,-ys.x,Ms.z,0,-Ms.x,Qs.z,0,-Qs.x,-ys.y,ys.x,0,-Ms.y,Ms.x,0,-Qs.y,Qs.x,0];return!Xh(i,ao,so,ro,ou)||(i=[1,0,0,0,1,0,0,0,1],!Xh(i,ao,so,ro,ou))?!1:(lu.crossVectors(ys,Ms),i=[lu.x,lu.y,lu.z],Xh(i,ao,so,ro,ou))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(za[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),za[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),za[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),za[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),za[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),za[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),za[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),za[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(za),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const za=[new it,new it,new it,new it,new it,new it,new it,new it],ji=new it,ru=new Ul,ao=new it,so=new it,ro=new it,ys=new it,Ms=new it,Qs=new it,_l=new it,ou=new it,lu=new it,Js=new it;function Xh(o,e,i,s,l){for(let f=0,d=o.length-3;f<=d;f+=3){Js.fromArray(o,f);const h=l.x*Math.abs(Js.x)+l.y*Math.abs(Js.y)+l.z*Math.abs(Js.z),m=e.dot(Js),p=i.dot(Js),x=s.dot(Js);if(Math.max(-Math.max(m,p,x),Math.min(m,p,x))>h)return!1}return!0}const Tn=new it,cu=new we;let db=0;class nr extends rr{constructor(e,i,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:db++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=XE,this.updateRanges=[],this.gpuType=da,this.version=0,this._normalizationScale=e!==void 0?em(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)cu.fromBufferAttribute(this,i),cu.applyMatrix3(e),this.setXY(i,cu.x,cu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)Tn.fromBufferAttribute(this,i),Tn.applyMatrix3(e),this.setXYZ(i,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)Tn.fromBufferAttribute(this,i),Tn.applyMatrix4(e),this.setXYZ(i,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)Tn.fromBufferAttribute(this,i),Tn.applyNormalMatrix(e),this.setXYZ(i,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)Tn.fromBufferAttribute(this,i),Tn.transformDirection(e),this.setXYZ(i,Tn.x,Tn.y,Tn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(e,i,s){return this.normalized&&(s=this._normalize(s)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,f){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),f=this._normalize(f)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):QE(e,this.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):JE(e,this.array)}}class hS extends nr{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class pS extends nr{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class en extends nr{constructor(e,i,s){super(new Float32Array(e),i,s)}}const hb=new Ul,xl=new it,Wh=new it;class ku{constructor(e=new it,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):hb.setFromPoints(e).getCenter(s);let l=0;for(let f=0,d=e.length;f<d;f++)l=Math.max(l,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xl.subVectors(e,this.center);const i=xl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(xl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xl.copy(e.center).add(Wh)),this.expandByPoint(xl.copy(e.center).sub(Wh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let pb=0;const Ii=new on,qh=new In,oo=new it,yi=new Ul,Sl=new Ul,On=new it;class ui extends rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pb++}),this.uuid=Ll(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(WE(e)?pS:hS)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new _e().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ii.makeRotationFromQuaternion(e),this.applyMatrix4(Ii),this}rotateX(e){return Ii.makeRotationX(e),this.applyMatrix4(Ii),this}rotateY(e){return Ii.makeRotationY(e),this.applyMatrix4(Ii),this}rotateZ(e){return Ii.makeRotationZ(e),this.applyMatrix4(Ii),this}translate(e,i,s){return Ii.makeTranslation(e,i,s),this.applyMatrix4(Ii),this}scale(e,i,s){return Ii.makeScale(e,i,s),this.applyMatrix4(Ii),this}lookAt(e){return qh.lookAt(e),qh.updateMatrix(),this.applyMatrix4(qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oo).negate(),this.translate(oo.x,oo.y,oo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,f=e.length;l<f;l++){const d=e[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new en(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const f=e[l];i.setXYZ(l,f.x,f.y,f.z||0)}e.length>i.count&&ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ul);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const f=i[s];yi.setFromBufferAttribute(f),this.morphTargetsRelative?(On.addVectors(this.boundingBox.min,yi.min),this.boundingBox.expandByPoint(On),On.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(On)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ku);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(e){const s=this.boundingSphere.center;if(yi.setFromBufferAttribute(e),i)for(let f=0,d=i.length;f<d;f++){const h=i[f];Sl.setFromBufferAttribute(h),this.morphTargetsRelative?(On.addVectors(yi.min,Sl.min),yi.expandByPoint(On),On.addVectors(yi.max,Sl.max),yi.expandByPoint(On)):(yi.expandByPoint(Sl.min),yi.expandByPoint(Sl.max))}yi.getCenter(s);let l=0;for(let f=0,d=e.count;f<d;f++)On.fromBufferAttribute(e,f),l=Math.max(l,s.distanceToSquared(On));if(i)for(let f=0,d=i.length;f<d;f++){const h=i[f],m=this.morphTargetsRelative;for(let p=0,x=h.count;p<x;p++)On.fromBufferAttribute(h,p),m&&(oo.fromBufferAttribute(e,p),On.add(oo)),l=Math.max(l,s.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,f=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==s.count)&&(d=new nr(new Float32Array(4*s.count),4),this.setAttribute("tangent",d));const h=[],m=[],p=new Uint8Array(s.count);for(let V=0;V<s.count;V++)h[V]=new it,m[V]=new it;const x=new it,v=new it,_=new it,E=new we,b=new we,D=new we,S=new it,y=new it;function A(V,H,W){p[V]=p[H]=p[W]=1,x.fromBufferAttribute(s,V),v.fromBufferAttribute(s,H),_.fromBufferAttribute(s,W),E.fromBufferAttribute(f,V),b.fromBufferAttribute(f,H),D.fromBufferAttribute(f,W),v.sub(x),_.sub(x),b.sub(E),D.sub(E);const Z=1/(b.x*D.y-D.x*b.y);isFinite(Z)&&(S.copy(v).multiplyScalar(D.y).addScaledVector(_,-b.y).multiplyScalar(Z),y.copy(_).multiplyScalar(b.x).addScaledVector(v,-D.x).multiplyScalar(Z),h[V].add(S),h[H].add(S),h[W].add(S),m[V].add(y),m[H].add(y),m[W].add(y))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let V=0,H=P.length;V<H;++V){const W=P[V],Z=W.start,ct=W.count;for(let X=Z,tt=Z+ct;X<tt;X+=3)A(e.getX(X+0),e.getX(X+1),e.getX(X+2))}const w=new it,I=new it,O=new it,M=new it;function R(V){O.fromBufferAttribute(l,V),M.copy(O);const H=h[V];w.copy(H),w.sub(O.multiplyScalar(O.dot(H))).normalize(),I.crossVectors(M,H);const Z=I.dot(m[V])<0?-1:1;d.setXYZW(V,w.x,w.y,w.z,Z)}for(let V=0,H=s.count;V<H;++V)p[V]&&R(V);this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new nr(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let _=0,E=s.count;_<E;_++)s.setXYZ(_,0,0,0);const l=new it,f=new it,d=new it,h=new it,m=new it,p=new it,x=new it,v=new it;if(e)for(let _=0,E=e.count;_<E;_+=3){const b=e.getX(_+0),D=e.getX(_+1),S=e.getX(_+2);l.fromBufferAttribute(i,b),f.fromBufferAttribute(i,D),d.fromBufferAttribute(i,S),x.subVectors(d,f),v.subVectors(l,f),x.cross(v),h.fromBufferAttribute(s,b),m.fromBufferAttribute(s,D),p.fromBufferAttribute(s,S),h.add(x),m.add(x),p.add(x),s.setXYZ(b,h.x,h.y,h.z),s.setXYZ(D,m.x,m.y,m.z),s.setXYZ(S,p.x,p.y,p.z)}else for(let _=0,E=i.count;_<E;_+=3)l.fromBufferAttribute(i,_+0),f.fromBufferAttribute(i,_+1),d.fromBufferAttribute(i,_+2),x.subVectors(d,f),v.subVectors(l,f),x.cross(v),s.setXYZ(_+0,x.x,x.y,x.z),s.setXYZ(_+1,x.x,x.y,x.z),s.setXYZ(_+2,x.x,x.y,x.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)On.fromBufferAttribute(e,i),On.normalize(),e.setXYZ(i,On.x,On.y,On.z)}toNonIndexed(){function e(h,m){const p=h.array,x=h.itemSize,v=h.normalized,_=new p.constructor(m.length*x);let E=0,b=0;for(let D=0,S=m.length;D<S;D++){h.isInterleavedBufferAttribute?E=m[D]*h.data.stride+h.offset:E=m[D]*x;for(let y=0;y<x;y++)_[b++]=p[E++]}return new nr(_,x,v)}if(this.index===null)return ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ui,s=this.index.array,l=this.attributes;for(const h in l){const m=l[h],p=e(m,s);i.setAttribute(h,p)}const f=this.morphAttributes;for(const h in f){const m=[],p=f[h];for(let x=0,v=p.length;x<v;x++){const _=p[x],E=e(_,s);m.push(E)}i.morphAttributes[h]=m}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,m=d.length;h<m;h++){const p=d[h];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const p=s[m];e.data.attributes[m]=p.toJSON(e.data)}const l={};let f=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],x=[];for(let v=0,_=p.length;v<_;v++){const E=p[v];x.push(E.toJSON(e.data))}x.length>0&&(l[m]=x,f=!0)}f&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const p in l){const x=l[p];this.setAttribute(p,x.clone(i))}const f=e.morphAttributes;for(const p in f){const x=[],v=f[p];for(let _=0,E=v.length;_<E;_++)x.push(v[_].clone(i));this.morphAttributes[p]=x}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let p=0,x=d.length;p<x;p++){const v=d[p];this.addGroup(v.start,v.count,v.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yh=new it,mb=new it,gb=new _e;class bs{constructor(e=new it(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Yh.subVectors(s,i).cross(mb.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,s=!0){const l=e.delta(Yh),f=this.normal.dot(l);if(f===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const d=-(e.start.dot(this.normal)+this.constant)/f;return s===!0&&(d<0||d>1)?null:i.copy(e.start).addScaledVector(l,d)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||gb.getNormalMatrix(e),l=this.coplanarPoint(Yh).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let vb=0;class So extends rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vb++}),this.uuid=Ll(),this.name="",this.type="Material",this.blending=Tl,this.side=ir,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xx,this.blendDst=Wx,this.blendEquation=uo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=Al,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=BE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wh,this.stencilZFail=wh,this.stencilZPass=wh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){ge(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ge(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(f=>f.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(f){const d=[];for(const h in f){const m=f[h];delete m.metadata,d.push(m)}return d}if(i){const f=l(e.textures),d=l(e.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(s=>new bs().fromJSON(s))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new we().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new we().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let f=0;f!==l;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ba=new it,jh=new it,uu=new it,fu=new it;class rm{constructor(e=new it,i=new it(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ba)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Ba.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Ba.copy(this.origin).addScaledVector(this.direction,i),Ba.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){jh.copy(e).add(i).multiplyScalar(.5),uu.copy(i).sub(e).normalize(),fu.copy(this.origin).sub(jh);const f=e.distanceTo(i)*.5,d=-this.direction.dot(uu),h=fu.dot(this.direction),m=-fu.dot(uu),p=fu.lengthSq(),x=Math.abs(1-d*d);let v,_,E,b;if(x>0)if(v=d*m-h,_=d*h-m,b=f*x,v>=0)if(_>=-b)if(_<=b){const D=1/x;v*=D,_*=D,E=v*(v+d*_+2*h)+_*(d*v+_+2*m)+p}else _=f,v=Math.max(0,-(d*_+h)),E=-v*v+_*(_+2*m)+p;else _=-f,v=Math.max(0,-(d*_+h)),E=-v*v+_*(_+2*m)+p;else _<=-b?(v=Math.max(0,-(-d*f+h)),_=v>0?-f:Math.min(Math.max(-f,-m),f),E=-v*v+_*(_+2*m)+p):_<=b?(v=0,_=Math.min(Math.max(-f,-m),f),E=_*(_+2*m)+p):(v=Math.max(0,-(d*f+h)),_=v>0?f:Math.min(Math.max(-f,-m),f),E=-v*v+_*(_+2*m)+p);else _=d>0?-f:f,v=Math.max(0,-(d*_+h)),E=-v*v+_*(_+2*m)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,v),l&&l.copy(jh).addScaledVector(uu,_),E}intersectSphere(e,i){if(e.radius<0)return null;Ba.subVectors(e.center,this.origin);const s=Ba.dot(this.direction),l=Ba.dot(Ba)-s*s,f=e.radius*e.radius;if(l>f)return null;const d=Math.sqrt(f-l),h=s-d,m=s+d;return m<0?null:h<0?this.at(m,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,f,d,h,m;const p=1/this.direction.x,x=1/this.direction.y,v=1/this.direction.z,_=this.origin;return p>=0?(s=(e.min.x-_.x)*p,l=(e.max.x-_.x)*p):(s=(e.max.x-_.x)*p,l=(e.min.x-_.x)*p),x>=0?(f=(e.min.y-_.y)*x,d=(e.max.y-_.y)*x):(f=(e.max.y-_.y)*x,d=(e.min.y-_.y)*x),s>d||f>l||((f>s||isNaN(s))&&(s=f),(d<l||isNaN(l))&&(l=d),v>=0?(h=(e.min.z-_.z)*v,m=(e.max.z-_.z)*v):(h=(e.max.z-_.z)*v,m=(e.min.z-_.z)*v),s>m||h>l)||((h>s||s!==s)&&(s=h),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,Ba)!==null}intersectTriangle(e,i,s,l,f){const d=this.origin,h=this.direction,m=h.x,p=h.y,x=h.z,v=e.x-d.x,_=e.y-d.y,E=e.z-d.z,b=i.x-d.x,D=i.y-d.y,S=i.z-d.z,y=s.x-d.x,A=s.y-d.y,P=s.z-d.z,w=Math.abs(m),I=Math.abs(p),O=Math.abs(x);let M,R,V,H,W,Z,ct,X,tt,B,G,ut;if(w>=I&&w>=O?(V=m,Z=v,tt=b,ut=y,m>=0?(M=p,R=x,H=_,W=E,ct=D,X=S,B=A,G=P):(M=x,R=p,H=E,W=_,ct=S,X=D,B=P,G=A)):I>=O?(V=p,Z=_,tt=D,ut=A,p>=0?(M=x,R=m,H=E,W=v,ct=S,X=b,B=P,G=y):(M=m,R=x,H=v,W=E,ct=b,X=S,B=y,G=P)):(V=x,Z=E,tt=S,ut=P,x>=0?(M=m,R=p,H=v,W=_,ct=b,X=D,B=y,G=A):(M=p,R=m,H=_,W=v,ct=D,X=b,B=A,G=y)),V===0)return null;const et=M/V,ft=R/V,vt=1/V,Ft=H-et*Z,se=W-ft*Z,L=ct-et*tt,Q=X-ft*tt,xt=B-et*ut,Tt=G-ft*ut,At=xt*Q-Tt*L,Ot=Ft*Tt-se*xt,Wt=L*se-Q*Ft;if(l){if(At<0||Ot<0||Wt<0)return null}else if((At<0||Ot<0||Wt<0)&&(At>0||Ot>0||Wt>0))return null;const nt=At+Ot+Wt;if(nt===0)return null;const ht=vt*(At*Z+Ot*tt+Wt*ut);return(nt>0?ht<0:ht>0)?null:this.at(ht/nt,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ua extends So{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _a,this.combine=qx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const tx=new on,$s=new rm,du=new ku,ex=new it,hu=new it,pu=new it,mu=new it,Zh=new it,gu=new it,nx=new it,vu=new it;class Te extends In{constructor(e=new ui,i=new ua){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=l.length;f<d;f++){const h=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(f&&h){gu.set(0,0,0);for(let m=0,p=f.length;m<p;m++){const x=h[m],v=f[m];x!==0&&(Zh.fromBufferAttribute(v,e),d?gu.addScaledVector(Zh,x):gu.addScaledVector(Zh.sub(i),x))}i.add(gu)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const s=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),du.copy(s.boundingSphere),du.applyMatrix4(f),$s.copy(e.ray).recast(e.near),!(du.containsPoint($s.origin)===!1&&($s.intersectSphere(du,ex)===null||$s.origin.distanceToSquared(ex)>(e.far-e.near)**2))&&(tx.copy(f).invert(),$s.copy(e.ray).applyMatrix4(tx),!(s.boundingBox!==null&&$s.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,$s)))}_computeIntersections(e,i,s){let l;const f=this.geometry,d=this.material,h=f.index,m=f.attributes.position,p=f.attributes.uv,x=f.attributes.uv1,v=f.attributes.normal,_=f.groups,E=f.drawRange;if(h!==null)if(Array.isArray(d))for(let b=0,D=_.length;b<D;b++){const S=_[b],y=d[S.materialIndex],A=Math.max(S.start,E.start),P=Math.min(h.count,Math.min(S.start+S.count,E.start+E.count));for(let w=A,I=P;w<I;w+=3){const O=h.getX(w),M=h.getX(w+1),R=h.getX(w+2);l=_u(this,y,e,s,p,x,v,O,M,R),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const b=Math.max(0,E.start),D=Math.min(h.count,E.start+E.count);for(let S=b,y=D;S<y;S+=3){const A=h.getX(S),P=h.getX(S+1),w=h.getX(S+2);l=_u(this,d,e,s,p,x,v,A,P,w),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(d))for(let b=0,D=_.length;b<D;b++){const S=_[b],y=d[S.materialIndex],A=Math.max(S.start,E.start),P=Math.min(m.count,Math.min(S.start+S.count,E.start+E.count));for(let w=A,I=P;w<I;w+=3){const O=w,M=w+1,R=w+2;l=_u(this,y,e,s,p,x,v,O,M,R),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const b=Math.max(0,E.start),D=Math.min(m.count,E.start+E.count);for(let S=b,y=D;S<y;S+=3){const A=S,P=S+1,w=S+2;l=_u(this,d,e,s,p,x,v,A,P,w),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function _b(o,e,i,s,l,f,d,h){let m;if(e.side===ci?m=s.intersectTriangle(d,f,l,!0,h):m=s.intersectTriangle(l,f,d,e.side===ir,h),m===null)return null;vu.copy(h),vu.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(vu);return p<i.near||p>i.far?null:{distance:p,point:vu.clone(),object:o}}function _u(o,e,i,s,l,f,d,h,m,p){o.getVertexPosition(h,hu),o.getVertexPosition(m,pu),o.getVertexPosition(p,mu);const x=_b(o,e,i,s,hu,pu,mu,nx);if(x){const v=new it;Zi.getBarycoord(nx,hu,pu,mu,v),l&&(x.uv=Zi.getInterpolatedAttribute(l,h,m,p,v,new we)),f&&(x.uv1=Zi.getInterpolatedAttribute(f,h,m,p,v,new we)),d&&(x.normal=Zi.getInterpolatedAttribute(d,h,m,p,v,new it),x.normal.dot(s.direction)>0&&x.normal.multiplyScalar(-1));const _={a:h,b:m,c:p,normal:new it,materialIndex:0};Zi.getNormal(hu,pu,mu,_.normal),x.face=_,x.barycoord=v}return x}class xb extends ei{constructor(e=null,i=1,s=1,l,f,d,h,m,p=Xn,x=Xn,v,_){super(null,d,h,m,p,x,l,f,v,_),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const tr=new ku,Sb=new we(.5,.5),xu=new it;class Nl{constructor(e=new bs,i=new bs,s=new bs,l=new bs,f=new bs,d=new bs){this.planes=[e,i,s,l,f,d]}set(e,i,s,l,f,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(f),h[5].copy(d),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Ki,s=!1){const l=this.planes,f=e.elements,d=f[0],h=f[1],m=f[2],p=f[3],x=f[4],v=f[5],_=f[6],E=f[7],b=f[8],D=f[9],S=f[10],y=f[11],A=f[12],P=f[13],w=f[14],I=f[15];if(l[0].setComponents(p-d,E-x,y-b,I-A).normalize(),l[1].setComponents(p+d,E+x,y+b,I+A).normalize(),l[2].setComponents(p+h,E+v,y+D,I+P).normalize(),l[3].setComponents(p-h,E-v,y-D,I-P).normalize(),s)l[4].setComponents(m,_,S,w).normalize(),l[5].setComponents(p-m,E-_,y-S,I-w).normalize();else if(l[4].setComponents(p-m,E-_,y-S,I-w).normalize(),i===Ki)l[5].setComponents(p+m,E+_,y+S,I+w).normalize();else if(i===Cl)l[5].setComponents(m,_,S,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),tr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(e){tr.center.set(0,0,0);const i=Sb.distanceTo(e.center);return tr.radius=.7071067811865476+i,tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(xu.x=l.normal.x>0?e.max.x:e.min.x,xu.y=l.normal.y>0?e.max.y:e.min.y,xu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(xu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ix=new on;class om{constructor(){this.coordinateSystem=Ki,this._frustums=[],this._count=0}setFromArrayCamera(e){const i=e.cameras,s=this._frustums;for(let l=0;l<i.length;l++){const f=i[l];ix.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),s[l]===void 0&&(s[l]=new Nl),s[l].setFromProjectionMatrix(ix,f.coordinateSystem,f.reversedDepth)}return this._count=i.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(e))return!0;return!1}intersectsSprite(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(e))return!0;return!1}intersectsBox(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(e))return!0;return!1}containsPoint(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const i=this._frustums,s=e._frustums;for(let l=0;l<e._count;l++)i[l]===void 0&&(i[l]=new Nl),i[l].copy(s[l]);return this._count=e._count,this}clone(){return new om().copy(this)}}class mS extends So{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Bu=new it,Fu=new it,ax=new on,yl=new rm,Su=new ku,Kh=new it,sx=new it;class yb extends In{constructor(e=new ui,i=new mS){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[0];for(let l=1,f=i.count;l<f;l++)Bu.fromBufferAttribute(i,l-1),Fu.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=Bu.distanceTo(Fu);e.setAttribute("lineDistance",new en(s,1))}else ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const s=this.geometry,l=this.matrixWorld,f=e.params.Line.threshold,d=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Su.copy(s.boundingSphere),Su.applyMatrix4(l),Su.radius+=f,e.ray.intersectsSphere(Su)===!1)return;ax.copy(l).invert(),yl.copy(e.ray).applyMatrix4(ax);const h=f/((this.scale.x+this.scale.y+this.scale.z)/3),m=h*h,p=this.isLineSegments?2:1,x=s.index,_=s.attributes.position;if(x!==null){const E=Math.max(0,d.start),b=Math.min(x.count,d.start+d.count);for(let D=E,S=b-1;D<S;D+=p){const y=x.getX(D),A=x.getX(D+1),P=yu(this,e,yl,m,y,A,D);P&&i.push(P)}if(this.isLineLoop){const D=x.getX(b-1),S=x.getX(E),y=yu(this,e,yl,m,D,S,b-1);y&&i.push(y)}}else{const E=Math.max(0,d.start),b=Math.min(_.count,d.start+d.count);for(let D=E,S=b-1;D<S;D+=p){const y=yu(this,e,yl,m,D,D+1,D);y&&i.push(y)}if(this.isLineLoop){const D=yu(this,e,yl,m,b-1,E,b-1);D&&i.push(D)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=l.length;f<d;f++){const h=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}}function yu(o,e,i,s,l,f,d){const h=o.geometry.attributes.position;if(Bu.fromBufferAttribute(h,l),Fu.fromBufferAttribute(h,f),i.distanceSqToSegment(Bu,Fu,Kh,sx)>s)return;Kh.applyMatrix4(o.matrixWorld);const p=e.ray.origin.distanceTo(Kh);if(!(p<e.near||p>e.far))return{distance:p,point:sx.clone().applyMatrix4(o.matrixWorld),index:d,face:null,faceIndex:null,barycoord:null,object:o}}const rx=new it,ox=new it;class Mb extends yb{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[];for(let l=0,f=i.count;l<f;l+=2)rx.fromBufferAttribute(i,l),ox.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+rx.distanceTo(ox);e.setAttribute("lineDistance",new en(s,1))}else ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class gS extends ei{constructor(e=[],i=mo,s,l,f,d,h,m,p,x){super(e,i,s,l,f,d,h,m,p,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class vo extends ei{constructor(e,i,s=ga,l,f,d,h=Xn,m=Xn,p,x=Rs,v=1){if(x!==Rs&&x!==ws)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:e,height:i,depth:v};super(_,l,f,d,h,m,x,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return i.compareFunction=this.compareFunction,i}}class vS extends vo{constructor(e,i=ga,s=mo,l,f,d=Xn,h=Xn,m,p=Rs){const x={width:e,height:e,depth:1},v=[x,x,x,x,x,x];super(e,e,i,s,l,f,d,h,m,p),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class _S extends ei{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class _n extends ui{constructor(e=1,i=1,s=1,l=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:f,depthSegments:d};const h=this;l=Math.floor(l),f=Math.floor(f),d=Math.floor(d);const m=[],p=[],x=[],v=[];let _=0,E=0;b("z","y","x",-1,-1,s,i,e,d,f,0),b("z","y","x",1,-1,s,i,-e,d,f,1),b("x","z","y",1,1,e,s,i,l,d,2),b("x","z","y",1,-1,e,s,-i,l,d,3),b("x","y","z",1,-1,e,i,s,l,f,4),b("x","y","z",-1,-1,e,i,-s,l,f,5),this.setIndex(m),this.setAttribute("position",new en(p,3)),this.setAttribute("normal",new en(x,3)),this.setAttribute("uv",new en(v,2));function b(D,S,y,A,P,w,I,O,M,R,V){const H=w/M,W=I/R,Z=w/2,ct=I/2,X=O/2,tt=M+1,B=R+1;let G=0,ut=0;const et=new it;for(let ft=0;ft<B;ft++){const vt=ft*W-ct;for(let Ft=0;Ft<tt;Ft++){const se=Ft*H-Z;et[D]=se*A,et[S]=vt*P,et[y]=X,p.push(et.x,et.y,et.z),et[D]=0,et[S]=0,et[y]=O>0?1:-1,x.push(et.x,et.y,et.z),v.push(Ft/M),v.push(1-ft/R),G+=1}}for(let ft=0;ft<R;ft++)for(let vt=0;vt<M;vt++){const Ft=_+vt+tt*ft,se=_+vt+tt*(ft+1),L=_+(vt+1)+tt*(ft+1),Q=_+(vt+1)+tt*ft;m.push(Ft,se,Q),m.push(se,L,Q),ut+=6}h.addGroup(E,ut,V),E+=ut,_+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class lm extends ui{constructor(e=1,i=32,s=0,l=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:i,thetaStart:s,thetaLength:l},i=Math.max(3,i);const f=[],d=[],h=[],m=[],p=new it,x=new we;d.push(0,0,0),h.push(0,0,1),m.push(.5,.5);for(let v=0,_=3;v<=i;v++,_+=3){const E=s+v/i*l;p.x=e*Math.cos(E),p.y=e*Math.sin(E),d.push(p.x,p.y,p.z),h.push(0,0,1),x.x=(d[_]/e+1)/2,x.y=(d[_+1]/e+1)/2,m.push(x.x,x.y)}for(let v=1;v<=i;v++)f.push(v,v+1,0);this.setIndex(f),this.setAttribute("position",new en(d,3)),this.setAttribute("normal",new en(h,3)),this.setAttribute("uv",new en(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lm(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Dl extends ui{constructor(e=1,i=1,s=1,l=32,f=1,d=!1,h=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:f,openEnded:d,thetaStart:h,thetaLength:m};const p=this;l=Math.floor(l),f=Math.floor(f);const x=[],v=[],_=[],E=[];let b=0;const D=[],S=s/2;let y=0;A(),d===!1&&(e>0&&P(!0),i>0&&P(!1)),this.setIndex(x),this.setAttribute("position",new en(v,3)),this.setAttribute("normal",new en(_,3)),this.setAttribute("uv",new en(E,2));function A(){const w=new it,I=new it;let O=0;const M=(i-e)/s;for(let R=0;R<=f;R++){const V=[],H=R/f,W=H*(i-e)+e;for(let Z=0;Z<=l;Z++){const ct=Z/l,X=ct*m+h,tt=Math.sin(X),B=Math.cos(X);I.x=W*tt,I.y=-H*s+S,I.z=W*B,v.push(I.x,I.y,I.z),w.set(tt,M,B).normalize(),_.push(w.x,w.y,w.z),E.push(ct,1-H),V.push(b++)}D.push(V)}for(let R=0;R<l;R++)for(let V=0;V<f;V++){const H=D[V][R],W=D[V+1][R],Z=D[V+1][R+1],ct=D[V][R+1];(e>0||V!==0)&&(x.push(H,W,ct),O+=3),(i>0||V!==f-1)&&(x.push(W,Z,ct),O+=3)}p.addGroup(y,O,0),y+=O}function P(w){const I=b,O=new we,M=new it;let R=0;const V=w===!0?e:i,H=w===!0?1:-1;for(let Z=1;Z<=l;Z++)v.push(0,S*H,0),_.push(0,H,0),E.push(.5,.5),b++;const W=b;for(let Z=0;Z<=l;Z++){const X=Z/l*m+h,tt=Math.cos(X),B=Math.sin(X);M.x=V*B,M.y=S*H,M.z=V*tt,v.push(M.x,M.y,M.z),_.push(0,H,0),O.x=tt*.5+.5,O.y=B*.5*H+.5,E.push(O.x,O.y),b++}for(let Z=0;Z<l;Z++){const ct=I+Z,X=W+Z;w===!0?x.push(X,X+1,ct):x.push(X+1,X,ct),R+=3}p.addGroup(y,R,w===!0?1:2),y+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dl(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class er extends Dl{constructor(e=1,i=1,s=32,l=1,f=!1,d=0,h=Math.PI*2){super(0,e,i,s,l,f,d,h),this.type="ConeGeometry",this.parameters={radius:e,height:i,radialSegments:s,heightSegments:l,openEnded:f,thetaStart:d,thetaLength:h}}static fromJSON(e){return new er(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class cm extends ui{constructor(e=[],i=[],s=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:s,detail:l};const f=[],d=[];h(l),p(s),x(),this.setAttribute("position",new en(f,3)),this.setAttribute("normal",new en(f.slice(),3)),this.setAttribute("uv",new en(d,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function h(A){const P=new it,w=new it,I=new it;for(let O=0;O<i.length;O+=3)E(i[O+0],P),E(i[O+1],w),E(i[O+2],I),m(P,w,I,A)}function m(A,P,w,I){const O=I+1,M=[];for(let R=0;R<=O;R++){M[R]=[];const V=A.clone().lerp(w,R/O),H=P.clone().lerp(w,R/O),W=O-R;for(let Z=0;Z<=W;Z++)Z===0&&R===O?M[R][Z]=V:M[R][Z]=V.clone().lerp(H,Z/W)}for(let R=0;R<O;R++)for(let V=0;V<2*(O-R)-1;V++){const H=Math.floor(V/2);V%2===0?(_(M[R][H+1]),_(M[R+1][H]),_(M[R][H])):(_(M[R][H+1]),_(M[R+1][H+1]),_(M[R+1][H]))}}function p(A){const P=new it;for(let w=0;w<f.length;w+=3)P.x=f[w+0],P.y=f[w+1],P.z=f[w+2],P.normalize().multiplyScalar(A),f[w+0]=P.x,f[w+1]=P.y,f[w+2]=P.z}function x(){const A=new it;for(let P=0;P<f.length;P+=3){A.x=f[P+0],A.y=f[P+1],A.z=f[P+2];const w=S(A)/2/Math.PI+.5,I=y(A)/Math.PI+.5;d.push(w,1-I)}b(),v()}function v(){for(let A=0;A<d.length;A+=6){const P=d[A+0],w=d[A+2],I=d[A+4],O=Math.max(P,w,I),M=Math.min(P,w,I);O>.9&&M<.1&&(P<.2&&(d[A+0]+=1),w<.2&&(d[A+2]+=1),I<.2&&(d[A+4]+=1))}}function _(A){f.push(A.x,A.y,A.z)}function E(A,P){const w=A*3;P.x=e[w+0],P.y=e[w+1],P.z=e[w+2]}function b(){const A=new it,P=new it,w=new it,I=new it,O=new we,M=new we,R=new we;for(let V=0,H=0;V<f.length;V+=9,H+=6){A.set(f[V+0],f[V+1],f[V+2]),P.set(f[V+3],f[V+4],f[V+5]),w.set(f[V+6],f[V+7],f[V+8]),O.set(d[H+0],d[H+1]),M.set(d[H+2],d[H+3]),R.set(d[H+4],d[H+5]),I.copy(A).add(P).add(w).divideScalar(3);const W=S(I);D(O,H+0,A,W),D(M,H+2,P,W),D(R,H+4,w,W)}}function D(A,P,w,I){I<0&&A.x===1&&(d[P]=A.x-1),w.x===0&&w.z===0&&(d[P]=I/2/Math.PI+.5)}function S(A){return Math.atan2(A.z,-A.x)}function y(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cm(e.vertices,e.indices,e.radius,e.detail)}}class um extends cm{constructor(e=1,i=0){const s=(1+Math.sqrt(5))/2,l=1/s,f=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-l,-s,0,-l,s,0,l,-s,0,l,s,-l,-s,0,-l,s,0,l,-s,0,l,s,0,-s,0,-l,s,0,-l,-s,0,l,s,0,l],d=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(f,d,e,i),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new um(e.radius,e.detail)}}class or extends ui{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const f=e/2,d=i/2,h=Math.floor(s),m=Math.floor(l),p=h+1,x=m+1,v=e/h,_=i/m,E=[],b=[],D=[],S=[];for(let y=0;y<x;y++){const A=y*_-d;for(let P=0;P<p;P++){const w=P*v-f;b.push(w,-A,0),D.push(0,0,1),S.push(P/h),S.push(1-y/m)}}for(let y=0;y<m;y++)for(let A=0;A<h;A++){const P=A+p*y,w=A+p*(y+1),I=A+1+p*(y+1),O=A+1+p*y;E.push(P,w,O),E.push(w,I,O)}this.setIndex(E),this.setAttribute("position",new en(b,3)),this.setAttribute("normal",new en(D,3)),this.setAttribute("uv",new en(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new or(e.width,e.height,e.widthSegments,e.heightSegments)}}class po extends ui{constructor(e=1,i=32,s=16,l=0,f=Math.PI*2,d=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:l,phiLength:f,thetaStart:d,thetaLength:h},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const m=Math.min(d+h,Math.PI);let p=0;const x=[],v=new it,_=new it,E=[],b=[],D=[],S=[];for(let y=0;y<=s;y++){const A=[],P=y/s,w=d+P*h,I=e*Math.cos(w),O=Math.sqrt(e*e-I*I);let M=0;y===0&&d===0?M=.5/i:y===s&&m===Math.PI&&(M=-.5/i);for(let R=0;R<=i;R++){const V=R/i,H=l+V*f;v.x=-O*Math.cos(H),v.y=I,v.z=O*Math.sin(H),b.push(v.x,v.y,v.z),_.copy(v).normalize(),D.push(_.x,_.y,_.z),S.push(V+M,1-P),A.push(p++)}x.push(A)}for(let y=0;y<s;y++)for(let A=0;A<i;A++){const P=x[y][A+1],w=x[y][A],I=x[y+1][A],O=x[y+1][A+1];(y!==0||d>0)&&E.push(P,w,O),(y!==s-1||m<Math.PI)&&E.push(w,I,O)}this.setIndex(E),this.setAttribute("position",new en(b,3)),this.setAttribute("normal",new en(D,3)),this.setAttribute("uv",new en(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new po(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class fm extends ui{constructor(e=1,i=.4,s=12,l=48,f=Math.PI*2,d=0,h=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:s,tubularSegments:l,arc:f,thetaStart:d,thetaLength:h},s=Math.floor(s),l=Math.floor(l);const m=[],p=[],x=[],v=[],_=new it,E=new it,b=new it;for(let D=0;D<=s;D++){const S=d+D/s*h;for(let y=0;y<=l;y++){const A=y/l*f;E.x=(e+i*Math.cos(S))*Math.cos(A),E.y=(e+i*Math.cos(S))*Math.sin(A),E.z=i*Math.sin(S),p.push(E.x,E.y,E.z),_.x=e*Math.cos(A),_.y=e*Math.sin(A),b.subVectors(E,_).normalize(),x.push(b.x,b.y,b.z),v.push(y/l),v.push(D/s)}}for(let D=1;D<=s;D++)for(let S=1;S<=l;S++){const y=(l+1)*D+S-1,A=(l+1)*(D-1)+S-1,P=(l+1)*(D-1)+S,w=(l+1)*D+S;m.push(y,A,w),m.push(A,P,w)}this.setIndex(m),this.setAttribute("position",new en(p,3)),this.setAttribute("normal",new en(x,3)),this.setAttribute("uv",new en(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fm(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function _o(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];if(lx(l))l.isRenderTargetTexture?(ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone();else if(Array.isArray(l))if(lx(l[0])){const f=[];for(let d=0,h=l.length;d<h;d++)f[d]=l[d].clone();e[i][s]=f}else e[i][s]=l.slice();else e[i][s]=l}}return e}function ti(o){const e={};for(let i=0;i<o.length;i++){const s=_o(o[i]);for(const l in s)e[l]=s[l]}return e}function lx(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function Eb(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function xS(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Fe.workingColorSpace}const bb={clone:_o,merge:ti};var Tb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ab=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class sr extends So{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tb,this.fragmentShader=Ab,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_o(e.uniforms),this.uniformsGroups=Eb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const s in e.uniforms){const l=e.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new be().setHex(l.value);break;case"v2":this.uniforms[s].value=new we().fromArray(l.value);break;case"v3":this.uniforms[s].value=new it().fromArray(l.value);break;case"v4":this.uniforms[s].value=new pn().fromArray(l.value);break;case"m3":this.uniforms[s].value=new _e().fromArray(l.value);break;case"m4":this.uniforms[s].value=new on().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class wb extends sr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Sn extends So{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gp,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _a,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Rb extends So{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=IE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Cb extends So{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class SS extends In{static registerNode(e){this.prototype._lightNode=e}constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=i}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}class dm extends SS{constructor(e,i,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}toJSON(e){const i=super.toJSON(e);return i.object.groundColor=this.groundColor.getHex(),i}}const Qh=new on,cx=new it,ux=new it;class Nb{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=Ei,this.map=null,this.mapPass=null,this.matrix=new on,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nl,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new pn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera;cx.setFromMatrixPosition(e.matrixWorld),i.position.copy(cx),ux.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(ux),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(e,i,s,l){Qh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),s.setFromProjectionMatrix(Qh,e.coordinateSystem,e.reversedDepth);const f=this._frameExtents,d=l?l.z/f.x:1,h=l?l.w/f.y:1,m=l?l.x/f.x:0,p=l?l.y/f.y:0;e.coordinateSystem===Cl||e.reversedDepth?i.set(.5*d,0,0,.5*d+m,0,.5*h,0,.5*h+p,0,0,1,0,0,0,0,1):i.set(.5*d,0,0,.5*d+m,0,.5*h,0,.5*h+p,0,0,.5,.5,0,0,0,1),i.multiply(Qh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Mu=new it,Eu=new xo,la=new it;class yS extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new on,this.projectionMatrix=new on,this.projectionMatrixInverse=new on,this.coordinateSystem=Ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Mu,Eu,la),la.x===1&&la.y===1&&la.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mu,Eu,la.set(1,1,1)).invert()}updateWorldMatrix(e,i,s=!1){super.updateWorldMatrix(e,i,s),this.matrixWorld.decompose(Mu,Eu,la),la.x===1&&la.y===1&&la.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mu,Eu,la.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Es=new it,fx=new we,dx=new we;class Mi extends yS{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Vp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Rh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vp*2*Math.atan(Math.tan(Rh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Es.x,Es.y).multiplyScalar(-e/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Es.x,Es.y).multiplyScalar(-e/Es.z)}getViewSize(e,i){return this.getViewBounds(e,fx,dx),i.subVectors(dx,fx)}setViewOffset(e,i,s,l,f,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Rh*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,f=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const m=d.fullWidth,p=d.fullHeight;f+=d.offsetX*l/m,i-=d.offsetY*s/p,l*=d.width/m,s*=d.height/p}const h=this.filmOffset;h!==0&&(f+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class MS extends yS{constructor(e=-1,i=1,s=1,l=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=s-e,d=s+e,h=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=p*this.view.offsetX,d=f+p*this.view.width,h-=x*this.view.offsetY,m=h-x*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class Db extends Nb{constructor(){super(new MS(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hm extends SS{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new Db}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const i=super.toJSON(e);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}const lo=-90,co=1;class kp extends In{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Mi(lo,co,e,i);l.layers=this.layers,this.add(l);const f=new Mi(lo,co,e,i);f.layers=this.layers,this.add(f);const d=new Mi(lo,co,e,i);d.layers=this.layers,this.add(d);const h=new Mi(lo,co,e,i);h.layers=this.layers,this.add(h);const m=new Mi(lo,co,e,i);m.layers=this.layers,this.add(m);const p=new Mi(lo,co,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,f,d,h,m]=i;for(const p of i)this.remove(p);if(e===Ki)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Cl)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,m,p,x]=this.children,v=e.getRenderTarget(),_=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const D=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(s,0,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,f),e.setRenderTarget(s,1,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),e.setRenderTarget(s,2,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),e.setRenderTarget(s,3,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),e.setRenderTarget(s,4,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),s.texture.mipmapsAutoUpdate=D,e.setRenderTarget(s,5,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,x),e.setRenderTarget(v,_,E),e.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class Lb extends Mi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const hx=new on;class Ub{constructor(e,i,s=0,l=1/0){this.ray=new rm(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new im,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,i.projectionMatrix.elements[14]).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):Xe("Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return hx.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hx),this}intersectObject(e,i=!0,s=[]){return Xp(e,this,s,i),s.sort(px),s}intersectObjects(e,i=!0,s=[]){for(let l=0,f=e.length;l<f;l++)Xp(e[l],this,s,i);return s.sort(px),s}}function px(o,e){return o.distance-e.distance}function Xp(o,e,i,s){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const f=o.children;for(let d=0,h=f.length;d<h;d++)Xp(f[d],e,i,!0)}}class Ob extends Mb{constructor(e=10,i=10,s=4473924,l=8947848){s=new be(s),l=new be(l);const f=i/2,d=e/i,h=e/2,m=[],p=[];for(let _=0,E=0,b=-h;_<=i;_++,b+=d){m.push(-h,0,b,h,0,b),m.push(b,0,-h,b,0,h);const D=_===f?s:l;D.toArray(p,E),E+=3,D.toArray(p,E),E+=3,D.toArray(p,E),E+=3,D.toArray(p,E),E+=3}const x=new ui;x.setAttribute("position",new en(m,3)),x.setAttribute("color",new en(p,3));const v=new mS({vertexColors:!0,toneMapped:!1});super(x,v),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}function mx(o,e,i,s){const l=Pb(s);switch(i){case aS:return o*e;case rS:return o*e/l.components*l.byteLength;case Jp:return o*e/l.components*l.byteLength;case ar:return o*e*2/l.components*l.byteLength;case $p:return o*e*2/l.components*l.byteLength;case sS:return o*e*3/l.components*l.byteLength;case ha:return o*e*4/l.components*l.byteLength;case tm:return o*e*4/l.components*l.byteLength;case wu:case Ru:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Cu:case Nu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case dp:case pp:return Math.max(o,16)*Math.max(e,8)/4;case fp:case hp:return Math.max(o,8)*Math.max(e,8)/2;case mp:case gp:case _p:case xp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case vp:case Uu:case Sp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case yp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Mp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Ep:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case bp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Tp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Ap:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case wp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Rp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Cp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Np:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Dp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Lp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Up:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Op:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Pp:case Ip:case zp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Bp:case Fp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Ou:case Hp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Pb(o){switch(o){case Ei:case tS:return{byteLength:1,components:1};case Rl:case eS:case va:return{byteLength:2,components:1};case Kp:case Qp:return{byteLength:2,components:4};case ga:case Zp:case da:return{byteLength:4,components:1};case nS:case iS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yp}}));typeof window<"u"&&(window.__THREE__?ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ES(){let o=null,e=!1,i=null,s=null;function l(f,d){s=o.requestAnimationFrame(l),i(f,d)}return{start:function(){e!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function Ib(o){const e=new WeakMap;function i(h,m){const p=h.array,x=h.usage,v=p.byteLength,_=o.createBuffer();o.bindBuffer(m,_),o.bufferData(m,p,x),h.onUploadCallback();let E;if(p instanceof Float32Array)E=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)E=o.HALF_FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?E=o.HALF_FLOAT:E=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)E=o.SHORT;else if(p instanceof Uint32Array)E=o.UNSIGNED_INT;else if(p instanceof Int32Array)E=o.INT;else if(p instanceof Int8Array)E=o.BYTE;else if(p instanceof Uint8Array)E=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)E=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:_,type:E,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:v}}function s(h,m,p){const x=m.array,v=m.updateRanges;if(o.bindBuffer(p,h),v.length===0)o.bufferSubData(p,0,x);else{v.sort((E,b)=>E.start-b.start);let _=0;for(let E=1;E<v.length;E++){const b=v[_],D=v[E];D.start<=b.start+b.count+1?b.count=Math.max(b.count,D.start+D.count-b.start):(++_,v[_]=D)}v.length=_+1;for(let E=0,b=v.length;E<b;E++){const D=v[E];o.bufferSubData(p,D.start*x.BYTES_PER_ELEMENT,x,D.start,D.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=e.get(h);m&&(o.deleteBuffer(m.buffer),e.delete(h))}function d(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const x=e.get(h);(!x||x.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=e.get(h);if(p===void 0)e.set(h,i(h,m));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,h,m),p.version=h.version}}return{get:l,remove:f,update:d}}var zb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bb=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Fb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Xb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wb=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,qb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zb=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Kb=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Qb=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Jb=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,$b=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,iT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,aT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,rT=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,oT=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,lT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dT="gl_FragColor = linearToOutputTexel( gl_FragColor );",hT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,mT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gT=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,vT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_T=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,xT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ST=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,MT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ET=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,bT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,TT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,AT=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wT=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,RT=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,CT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,NT=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,DT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,LT=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,UT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,OT=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,PT=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,IT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,zT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,BT=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,FT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,HT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,VT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,XT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,WT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,qT=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,YT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ZT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,KT=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,QT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,JT=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,$T=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,eA=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,nA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,aA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sA=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,rA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,oA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fA=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,dA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_A=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,xA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,SA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,yA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,MA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,EA=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,bA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,TA=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,AA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,RA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,CA=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,NA=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,DA=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,LA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,UA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,OA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,PA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const IA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zA=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FA=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,GA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,kA=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,XA=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,WA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,qA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,YA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jA=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ZA=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,KA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,QA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,JA=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$A=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tw=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ew=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nw=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,iw=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,aw=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sw=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rw=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ow=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lw=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cw=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uw=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,fw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dw=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hw=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,pw=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ae={alphahash_fragment:zb,alphahash_pars_fragment:Bb,alphamap_fragment:Fb,alphamap_pars_fragment:Hb,alphatest_fragment:Gb,alphatest_pars_fragment:Vb,aomap_fragment:kb,aomap_pars_fragment:Xb,batching_pars_vertex:Wb,batching_vertex:qb,begin_vertex:Yb,beginnormal_vertex:jb,bsdfs:Zb,iridescence_fragment:Kb,bumpmap_pars_fragment:Qb,clipping_planes_fragment:Jb,clipping_planes_pars_fragment:$b,clipping_planes_pars_vertex:tT,clipping_planes_vertex:eT,color_fragment:nT,color_pars_fragment:iT,color_pars_vertex:aT,color_vertex:sT,common:rT,defaultnormal_vertex:oT,displacementmap_pars_vertex:lT,displacementmap_vertex:cT,emissivemap_fragment:uT,emissivemap_pars_fragment:fT,colorspace_fragment:dT,colorspace_pars_fragment:hT,envmap_fragment:pT,envmap_common_pars_fragment:mT,envmap_pars_fragment:gT,envmap_pars_vertex:vT,envmap_physical_pars_fragment:RT,envmap_vertex:_T,fog_vertex:xT,fog_pars_vertex:ST,fog_fragment:yT,fog_pars_fragment:MT,gradientmap_pars_fragment:ET,lightmap_pars_fragment:bT,lights_lambert_fragment:TT,lights_lambert_pars_fragment:AT,lights_pars_begin:wT,lights_toon_fragment:CT,lights_toon_pars_fragment:NT,lights_phong_fragment:DT,lights_phong_pars_fragment:LT,lights_physical_fragment:UT,lights_physical_pars_fragment:OT,lights_fragment_begin:PT,lights_fragment_maps:IT,lights_fragment_end:zT,lightprobes_pars_fragment:BT,logdepthbuf_fragment:FT,logdepthbuf_pars_fragment:HT,logdepthbuf_pars_vertex:GT,logdepthbuf_vertex:VT,map_fragment:kT,map_pars_fragment:XT,map_particle_fragment:WT,map_particle_pars_fragment:qT,metalnessmap_fragment:YT,metalnessmap_pars_fragment:jT,morphinstance_vertex:ZT,morphcolor_vertex:KT,morphnormal_vertex:QT,morphtarget_pars_vertex:JT,morphtarget_vertex:$T,normal_fragment_begin:tA,normal_fragment_maps:eA,normal_pars_fragment:nA,normal_pars_vertex:iA,normal_vertex:aA,normalmap_pars_fragment:sA,clearcoat_normal_fragment_begin:rA,clearcoat_normal_fragment_maps:oA,clearcoat_pars_fragment:lA,iridescence_pars_fragment:cA,opaque_fragment:uA,packing:fA,premultiplied_alpha_fragment:dA,project_vertex:hA,dithering_fragment:pA,dithering_pars_fragment:mA,roughnessmap_fragment:gA,roughnessmap_pars_fragment:vA,shadowmap_pars_fragment:_A,shadowmap_pars_vertex:xA,shadowmap_vertex:SA,shadowmask_pars_fragment:yA,skinbase_vertex:MA,skinning_pars_vertex:EA,skinning_vertex:bA,skinnormal_vertex:TA,specularmap_fragment:AA,specularmap_pars_fragment:wA,tonemapping_fragment:RA,tonemapping_pars_fragment:CA,transmission_fragment:NA,transmission_pars_fragment:DA,uv_pars_fragment:LA,uv_pars_vertex:UA,uv_vertex:OA,worldpos_vertex:PA,background_vert:IA,background_frag:zA,backgroundCube_vert:BA,backgroundCube_frag:FA,cube_vert:HA,cube_frag:GA,depth_vert:VA,depth_frag:kA,distance_vert:XA,distance_frag:WA,equirect_vert:qA,equirect_frag:YA,linedashed_vert:jA,linedashed_frag:ZA,meshbasic_vert:KA,meshbasic_frag:QA,meshlambert_vert:JA,meshlambert_frag:$A,meshmatcap_vert:tw,meshmatcap_frag:ew,meshnormal_vert:nw,meshnormal_frag:iw,meshphong_vert:aw,meshphong_frag:sw,meshphysical_vert:rw,meshphysical_frag:ow,meshtoon_vert:lw,meshtoon_frag:cw,points_vert:uw,points_frag:fw,shadow_vert:dw,shadow_frag:hw,sprite_vert:pw,sprite_frag:mw},jt={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},fa={basic:{uniforms:ti([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:ti([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new be(0)},envMapIntensity:{value:1}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:ti([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:ti([jt.common,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.roughnessmap,jt.metalnessmap,jt.fog,jt.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:ti([jt.common,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.gradientmap,jt.fog,jt.lights,{emissive:{value:new be(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:ti([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:ti([jt.points,jt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:ti([jt.common,jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:ti([jt.common,jt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:ti([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:ti([jt.sprite,jt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distance:{uniforms:ti([jt.common,jt.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distance_vert,fragmentShader:Ae.distance_frag},shadow:{uniforms:ti([jt.lights,jt.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};fa.physical={uniforms:ti([fa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};const bu={r:0,b:0,g:0},gw=new on,bS=new _e;bS.set(-1,0,0,0,1,0,0,0,1);function vw(o,e,i,s,l,f){const d=new be(0);let h=l===!0?0:1,m,p,x=null,v=0,_=null;function E(A){let P=A.isScene===!0?A.background:null;if(P&&P.isTexture){const w=A.backgroundBlurriness>0;P=e.get(P,w)}return P}function b(A){let P=!1;const w=E(A);w===null?S(d,h):w&&w.isColor&&(S(w,1),P=!0);const I=o.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,f):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,f),(o.autoClear||P)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function D(A,P){const w=E(P);w&&w.isCubeTexture?(p===void 0&&(p=new Te(new _n(1,1,1),new sr({name:"BackgroundCubeMaterial",uniforms:_o(fa.backgroundCube.uniforms),vertexShader:fa.backgroundCube.vertexShader,fragmentShader:fa.backgroundCube.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(I,O,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),p.material.uniforms.envMap.value=w,p.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(gw.makeRotationFromEuler(P.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(bS),p.material.toneMapped=Fe.getTransfer(w.colorSpace)!==$e,(x!==w||v!==w.version||_!==o.toneMapping)&&(p.material.needsUpdate=!0,x=w,v=w.version,_=o.toneMapping),p.layers.enableAll(),A.unshift(p,p.geometry,p.material,0,0,null)):w&&w.isTexture&&(m===void 0&&(m=new Te(new or(2,2),new sr({name:"BackgroundMaterial",uniforms:_o(fa.background.uniforms),vertexShader:fa.background.vertexShader,fragmentShader:fa.background.fragmentShader,side:ir,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(m)),m.material.uniforms.t2D.value=w,m.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,m.material.toneMapped=Fe.getTransfer(w.colorSpace)!==$e,w.matrixAutoUpdate===!0&&w.updateMatrix(),m.material.uniforms.uvTransform.value.copy(w.matrix),(x!==w||v!==w.version||_!==o.toneMapping)&&(m.material.needsUpdate=!0,x=w,v=w.version,_=o.toneMapping),m.layers.enableAll(),A.unshift(m,m.geometry,m.material,0,0,null))}function S(A,P){A.getRGB(bu,xS(o)),i.buffers.color.setClear(bu.r,bu.g,bu.b,P,f)}function y(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(A,P=1){d.set(A),h=P,S(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(A){h=A,S(d,h)},render:b,addToRenderList:D,dispose:y}}function _w(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=_(null);let f=l,d=!1;function h(W,Z,ct,X,tt){let B=!1;const G=v(W,X,ct,Z);f!==G&&(f=G,p(f.object)),B=E(W,X,ct,tt),B&&b(W,X,ct,tt),tt!==null&&e.update(tt,o.ELEMENT_ARRAY_BUFFER),(B||d)&&(d=!1,w(W,Z,ct,X),tt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(tt).buffer))}function m(){return o.createVertexArray()}function p(W){return o.bindVertexArray(W)}function x(W){return o.deleteVertexArray(W)}function v(W,Z,ct,X){const tt=X.wireframe===!0;let B=s[Z.id];B===void 0&&(B={},s[Z.id]=B);const G=W.isInstancedMesh===!0?W.id:0;let ut=B[G];ut===void 0&&(ut={},B[G]=ut);let et=ut[ct.id];et===void 0&&(et={},ut[ct.id]=et);let ft=et[tt];return ft===void 0&&(ft=_(m()),et[tt]=ft),ft}function _(W){const Z=[],ct=[],X=[];for(let tt=0;tt<i;tt++)Z[tt]=0,ct[tt]=0,X[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:ct,attributeDivisors:X,object:W,attributes:{},index:null}}function E(W,Z,ct,X){const tt=f.attributes,B=Z.attributes;let G=0;const ut=ct.getAttributes();for(const et in ut)if(ut[et].location>=0){const vt=tt[et];let Ft=B[et];if(Ft===void 0&&(et==="instanceMatrix"&&W.instanceMatrix&&(Ft=W.instanceMatrix),et==="instanceColor"&&W.instanceColor&&(Ft=W.instanceColor)),vt===void 0||vt.attribute!==Ft||Ft&&vt.data!==Ft.data)return!0;G++}return f.attributesNum!==G||f.index!==X}function b(W,Z,ct,X){const tt={},B=Z.attributes;let G=0;const ut=ct.getAttributes();for(const et in ut)if(ut[et].location>=0){let vt=B[et];vt===void 0&&(et==="instanceMatrix"&&W.instanceMatrix&&(vt=W.instanceMatrix),et==="instanceColor"&&W.instanceColor&&(vt=W.instanceColor));const Ft={};Ft.attribute=vt,vt&&vt.data&&(Ft.data=vt.data),tt[et]=Ft,G++}f.attributes=tt,f.attributesNum=G,f.index=X}function D(){const W=f.newAttributes;for(let Z=0,ct=W.length;Z<ct;Z++)W[Z]=0}function S(W){y(W,0)}function y(W,Z){const ct=f.newAttributes,X=f.enabledAttributes,tt=f.attributeDivisors;ct[W]=1,X[W]===0&&(o.enableVertexAttribArray(W),X[W]=1),tt[W]!==Z&&(o.vertexAttribDivisor(W,Z),tt[W]=Z)}function A(){const W=f.newAttributes,Z=f.enabledAttributes;for(let ct=0,X=Z.length;ct<X;ct++)Z[ct]!==W[ct]&&(o.disableVertexAttribArray(ct),Z[ct]=0)}function P(W,Z,ct,X,tt,B,G){G===!0?o.vertexAttribIPointer(W,Z,ct,tt,B):o.vertexAttribPointer(W,Z,ct,X,tt,B)}function w(W,Z,ct,X){D();const tt=X.attributes,B=ct.getAttributes(),G=Z.defaultAttributeValues;for(const ut in B){const et=B[ut];if(et.location>=0){let ft=tt[ut];if(ft===void 0&&(ut==="instanceMatrix"&&W.instanceMatrix&&(ft=W.instanceMatrix),ut==="instanceColor"&&W.instanceColor&&(ft=W.instanceColor)),ft!==void 0){const vt=ft.normalized,Ft=ft.itemSize,se=e.get(ft);if(se===void 0)continue;const L=se.buffer,Q=se.type,xt=se.bytesPerElement,Tt=Q===o.INT||Q===o.UNSIGNED_INT||ft.gpuType===Zp;if(ft.isInterleavedBufferAttribute){const At=ft.data,Ot=At.isInterleavedBuffer===!0?At.stride:At.itemSize,Wt=ft.offset;if(At.isInstancedInterleavedBuffer||At.isInstancedBufferAttribute){for(let nt=0;nt<et.locationSize;nt++)y(et.location+nt,At.meshPerAttribute);W.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let nt=0;nt<et.locationSize;nt++)S(et.location+nt);o.bindBuffer(o.ARRAY_BUFFER,L);for(let nt=0;nt<et.locationSize;nt++)P(et.location+nt,Ft/et.locationSize,Q,vt,Ot*xt,(Wt+Ft/et.locationSize*nt)*xt,Tt)}else{if(ft.isInstancedBufferAttribute){for(let At=0;At<et.locationSize;At++)y(et.location+At,ft.meshPerAttribute);W.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let At=0;At<et.locationSize;At++)S(et.location+At);o.bindBuffer(o.ARRAY_BUFFER,L);for(let At=0;At<et.locationSize;At++)P(et.location+At,Ft/et.locationSize,Q,vt,Ft*xt,Ft/et.locationSize*At*xt,Tt)}}else if(G!==void 0){const vt=G[ut];if(vt!==void 0)switch(vt.length){case 2:o.vertexAttrib2fv(et.location,vt);break;case 3:o.vertexAttrib3fv(et.location,vt);break;case 4:o.vertexAttrib4fv(et.location,vt);break;default:o.vertexAttrib1fv(et.location,vt)}}}}A()}function I(){V();for(const W in s){const Z=s[W];for(const ct in Z){const X=Z[ct];for(const tt in X){const B=X[tt];for(const G in B)x(B[G].object),delete B[G];delete X[tt]}}delete s[W]}}function O(W){if(s[W.id]===void 0)return;const Z=s[W.id];for(const ct in Z){const X=Z[ct];for(const tt in X){const B=X[tt];for(const G in B)x(B[G].object),delete B[G];delete X[tt]}}delete s[W.id]}function M(W){for(const Z in s){const ct=s[Z];for(const X in ct){const tt=ct[X];if(tt[W.id]===void 0)continue;const B=tt[W.id];for(const G in B)x(B[G].object),delete B[G];delete tt[W.id]}}}function R(W){for(const Z in s){const ct=s[Z],X=W.isInstancedMesh===!0?W.id:0,tt=ct[X];if(tt!==void 0){for(const B in tt){const G=tt[B];for(const ut in G)x(G[ut].object),delete G[ut];delete tt[B]}delete ct[X],Object.keys(ct).length===0&&delete s[Z]}}}function V(){H(),d=!0,f!==l&&(f=l,p(f.object))}function H(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:V,resetDefaultState:H,dispose:I,releaseStatesOfGeometry:O,releaseStatesOfObject:R,releaseStatesOfProgram:M,initAttributes:D,enableAttribute:S,disableUnusedAttributes:A}}function xw(o,e,i){let s;function l(m){s=m}function f(m,p){o.drawArrays(s,m,p),i.update(p,s,1)}function d(m,p,x){x!==0&&(o.drawArraysInstanced(s,m,p,x),i.update(p,s,x))}function h(m,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,p,0,x);let _=0;for(let E=0;E<x;E++)_+=p[E];i.update(_,s,1)}this.setMode=l,this.render=f,this.renderInstances=d,this.renderMultiDraw=h}function Sw(o,e,i,s){let l;function f(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(M){return!(M!==ha&&s.convert(M)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(M){const R=M===va&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Ei&&M!==da&&!R&&s.convert(M)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function m(M){if(M==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const x=m(p);x!==p&&(ge("WebGLRenderer:",p,"not supported, using",x,"instead."),p=x);const v=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),_=i.logarithmicDepthBuffer===!0&&v===!1;i.reversedDepthBuffer===!0&&v===!1&&ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&v===!0&&ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const E=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),A=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),P=o.getParameter(o.MAX_VARYING_VECTORS),w=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),I=o.getParameter(o.MAX_SAMPLES),O=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:m,textureFormatReadable:d,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:_,reversedDepthBuffer:v,maxTextures:E,maxVertexTextures:b,maxTextureSize:D,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:A,maxVaryings:P,maxFragmentUniforms:w,maxSamples:I,samples:O}}function yw(o){const e=this;let i=null,s=0,l=!1,f=!1;const d=new bs,h=new _e,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(v,_){const E=v.length!==0||_||s!==0||l;return l=_,s=v.length,E},this.beginShadows=function(){f=!0,x(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(v,_){i=x(v,_,0)},this.setState=function(v,_,E){const b=v.clippingPlanes,D=v.clipIntersection,S=v.clipShadows,y=o.get(v);if(!l||b===null||b.length===0||f&&!S)f?x(null):p();else{const A=f?0:s,P=A*4;let w=y.clippingState||null;m.value=w,w=x(b,_,P,E);for(let I=0;I!==P;++I)w[I]=i[I];y.clippingState=w,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=A}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function x(v,_,E,b){const D=v!==null?v.length:0;let S=null;if(D!==0){if(S=m.value,b!==!0||S===null){const y=E+D*4,A=_.matrixWorldInverse;h.getNormalMatrix(A),(S===null||S.length<y)&&(S=new Float32Array(y));for(let P=0,w=E;P!==D;++P,w+=4)d.copy(v[P]).applyMatrix4(A,h),d.normal.toArray(S,w),S[w+3]=d.constant}m.value=S,m.needsUpdate=!0}return e.numPlanes=D,e.numIntersection=0,S}}class pm extends ma{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new gS(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new _n(5,5,5),f=new sr({name:"CubemapFromEquirect",uniforms:_o(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ci,blending:fo});f.uniforms.tEquirect.value=i;const d=new Te(l,f),h=i.minFilter;return i.minFilter===As&&(i.minFilter=li),new kp(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const f=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,s,l);e.setRenderTarget(f)}}const gx=256,Mw=3,Ew=20,TS=256,AS=16,bw=3,Tw=new it,Aw=new be;class Hu{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new kp(1,10,null),this._boxMesh=new Te(new _n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,i=0,s=.1,l=100,f={}){const{size:d=256,position:h=Tw}=f,m=this._renderer;this._setSize(d);const p=this._allocateTarget(),x=this._getSourceTarget(!0);i>0&&(x.texture.mipmapsAutoUpdate=!1);const v=m.autoClear,_=m.autoClearColor,E=m.autoClearDepth,b=m.autoClearStencil,D=e.background;m.autoClear=!0,m.autoClearColor=!0,m.autoClearDepth=!0,m.autoClearStencil=!0,D===null&&(e.background=m.getClearColor(Aw));const S=new kp(s,l,x);return S.position.copy(h),S.update(m,e),m.autoClear=v,m.autoClearColor=_,m.autoClearDepth=E,m.autoClearStencil=b,e.background=D,i>0&&(x.texture.mipmapsAutoUpdate=!0,this._blur(p,i)),this._applyPMREM(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_x(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,i){return i>0?1-Math.sqrt(1-e/i):0}_setSize(e){this._cubeSize=Math.max(gx,KE(e))}_fromTexture(e,i){e.mapping===mo||e.mapping===wl?this._setSize(e.image.length===0?gx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const s=i||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(s),s}_allocateTarget(){const e=this._cubeSize,i=vx(e,!1,!1),s=Math.log2(e)-Mw;for(let l=0;l<=s;l++)i.texture.mipmaps.push({width:e>>l,height:e>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(e=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||e&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=vx(i,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,i,s){const l=this._boxMesh,f=this._cubeCamera;l.material=s,f.renderTarget=e,f.activeMipmapLevel=i;const d=e.width>>i;e.viewport.set(0,0,d,d),f.update(this._renderer,l),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let i;e.mapping===mo||e.mapping===wl?(this._cubemapMaterial===null&&(this._cubemapMaterial=xx()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_x()),i=this._equirectMaterial),i.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ww(),this._integrationMaterial=Rw());const i=this._cubeSize,s=e.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const f=this._integrationMaterial.uniforms;f.envMap.value=this._sourceTarget.texture,f.sourceLod.value=Math.log2(i/AS);for(let d=0;d<=s;d++){const h=Hu.lodToRoughness(d,s);if(d>s-bw)f.roughness.value=h,this._renderCube(e,d,this._integrationMaterial);else{const m=h>0?Math.log2(i)+.5*Math.log2(6/(TS*Math.pow(h,4)))+.5:0;l.roughness.value=h,l.lodBias.value=m,this._renderCube(e,d,this._ggxMaterial)}}}_blur(e,i){this._blurMaterial===null&&(this._blurMaterial=Cw());const s=this._blurMaterial,l=s.uniforms,f=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=f.texture,this._renderCube(e,0,s),l.envMap.value=e.texture,this._renderCube(f,0,s)}}function vx(o,e,i){return new pm(o,{minFilter:As,generateMipmaps:e,type:va,colorSpace:Pu,depthBuffer:i})}function Ol(o,e,i){return new sr({name:o,uniforms:e,vertexShader:Ae.cube_vert,fragmentShader:i,side:ci,blending:fo,depthTest:!1,depthWrite:!1})}function ww(){return Ol("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${TS}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Rw(){return Ol("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:AS}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Cw(){return Ol("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ew}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function _x(){return Ol("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function xx(){return Ol("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Nw(o){let e=new WeakMap,i=new WeakMap,s=null;function l(_,E=!1){return _==null?null:E?d(_):f(_)}function f(_){if(_&&_.isTexture){const E=_.mapping;if(E===bh||E===Th)if(e.has(_)){const b=e.get(_).texture;return h(b,_.mapping)}else{const b=_.image;if(b&&b.height>0){const D=new pm(b.height);return D.fromEquirectangularTexture(o,_),e.set(_,D),_.addEventListener("dispose",p),h(D.texture,_.mapping)}else return null}}return _}function d(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const E=_.mapping,b=E===bh||E===Th,D=E===mo||E===wl;if(b||D){let S=i.get(_);const y=S!==void 0?S.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==y)return s===null&&(s=new Hu(o)),S=b?s.fromEquirectangular(_,S):s.fromCubemap(_,S),S.texture.pmremVersion=_.pmremVersion,i.set(_,S),S.texture;if(S!==void 0)return S.texture;{const A=_.image;return b&&A&&A.height>0||D&&A&&m(A)?(s===null&&(s=new Hu(o)),S=b?s.fromEquirectangular(_):s.fromCubemap(_),S.texture.pmremVersion=_.pmremVersion,i.set(_,S),_.addEventListener("dispose",x),S.texture):null}}}return _}function h(_,E){return E===bh?_.mapping=mo:E===Th&&(_.mapping=wl),_}function m(_){let E=0;const b=6;for(let D=0;D<b;D++)_[D]!==void 0&&E++;return E===b}function p(_){const E=_.target;E.removeEventListener("dispose",p);const b=e.get(E);b!==void 0&&(e.delete(E),b.dispose())}function x(_){const E=_.target;E.removeEventListener("dispose",x);const b=i.get(E);b!==void 0&&(i.delete(E),b.dispose())}function v(){e=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:v}}function Dw(o){const e={};function i(s){if(e[s]!==void 0)return e[s];const l=o.getExtension(s);return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Du("WebGLRenderer: "+s+" extension not supported."),l}}}function Lw(o,e,i,s){const l={},f=new WeakMap,d=new FinalizationRegistry(b=>delete l[b]);function h(b){m(b.target)}function m(b){b.index!==null&&e.remove(b.index);for(const S in b.attributes)e.remove(b.attributes[S]);b.removeEventListener("dispose",h),delete l[b.id],d.unregister(b);const D=f.get(b);D&&(e.remove(D),f.delete(b)),s.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,i.memory.geometries--}function p(b,D){return l[D.id]!==void 0||(D.addEventListener("dispose",h),l[D.id]=new WeakRef(D),d.register(D,D.id,D),i.memory.geometries++),D}function x(b){const D=b.attributes;for(const S in D)e.update(D[S],o.ARRAY_BUFFER)}function v(b){const D=b.index,S=b.attributes.position;let y=0;if(S===void 0)return;const A=D!==null?D.array.length:S.array.length/3-1,P=S.count>=65535?pS:hS,w=new P(Math.ceil(A/3)*6,1),I=w.array;if(D!==null){const M=D.array;y=D.version;for(let R=0,V=0;R<A;R+=3){const H=M[R+0],W=M[R+1],Z=M[R+2];I[V++]=H,I[V++]=W,I[V++]=W,I[V++]=Z,I[V++]=Z,I[V++]=H}}else{y=S.version;for(let M=0,R=0;M<A;M+=3){const V=M+0,H=M+1,W=M+2;I[R++]=V,I[R++]=H,I[R++]=H,I[R++]=W,I[R++]=W,I[R++]=V}}w.version=y;const O=f.get(b);O&&e.remove(O),f.set(b,w)}function _(b){const D=f.get(b);if(D){const S=b.index;S!==null&&D.version<S.version&&v(b)}else v(b);return f.get(b)}function E(){for(const b in l){const D=l[b].deref();D!==void 0&&m(D)}}return{get:p,update:x,getWireframeAttribute:_,dispose:E}}function Uw(o,e,i){let s;function l(v){s=v}let f,d;function h(v){f=v.type,d=v.bytesPerElement}function m(v,_){o.drawElements(s,_,f,v*d),i.update(_,s,1)}function p(v,_,E){E!==0&&(o.drawElementsInstanced(s,_,f,v*d,E),i.update(_,s,E))}function x(v,_,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,_,0,f,v,0,E);let D=0;for(let S=0;S<E;S++)D+=_[S];i.update(D,s,1)}this.setMode=l,this.setIndex=h,this.render=m,this.renderInstances=p,this.renderMultiDraw=x}function Ow(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(f/3);break;case o.LINES:i.lines+=h*(f/2);break;case o.LINE_STRIP:i.lines+=h*(f-1);break;case o.LINE_LOOP:i.lines+=h*f;break;case o.POINTS:i.points+=h*f;break;default:Xe("WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function Pw(o,e,i){const s=new WeakMap,l=new pn;function f(d,h,m){const p=d.morphTargetInfluences,x=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=x!==void 0?x.length:0;let _=s.get(h);if(_===void 0||_.count!==v){let H=function(){R.dispose(),s.delete(h),h.removeEventListener("dispose",H)};var E=H;_!==void 0&&_.texture.dispose();const b=h.morphAttributes.position!==void 0,D=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],A=h.morphAttributes.normal||[],P=h.morphAttributes.color||[];let w=0;b===!0&&(w=1),D===!0&&(w=2),S===!0&&(w=3);let I=h.attributes.position.count*w,O=1;I>e.maxTextureSize&&(O=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const M=new Float32Array(I*O*4*v),R=new fS(M,I,O,v);R.type=da,R.needsUpdate=!0;const V=w*4;for(let W=0;W<v;W++){const Z=y[W],ct=A[W],X=P[W],tt=I*O*4*W;for(let B=0;B<Z.count;B++){const G=B*V;b===!0&&(l.fromBufferAttribute(Z,B),M[tt+G+0]=l.x,M[tt+G+1]=l.y,M[tt+G+2]=l.z,M[tt+G+3]=0),D===!0&&(l.fromBufferAttribute(ct,B),M[tt+G+4]=l.x,M[tt+G+5]=l.y,M[tt+G+6]=l.z,M[tt+G+7]=0),S===!0&&(l.fromBufferAttribute(X,B),M[tt+G+8]=l.x,M[tt+G+9]=l.y,M[tt+G+10]=l.z,M[tt+G+11]=X.itemSize===4?l.w:1)}}_={count:v,texture:R,size:new we(I,O)},s.set(h,_),h.addEventListener("dispose",H)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let b=0;for(let S=0;S<p.length;S++)b+=p[S];const D=h.morphTargetsRelative?1:1-b;m.getUniforms().setValue(o,"morphTargetBaseInfluence",D),m.getUniforms().setValue(o,"morphTargetInfluences",p)}m.getUniforms().setValue(o,"morphTargetsTexture",_.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",_.size)}return{update:f}}function Iw(o,e,i,s,l){let f=new WeakMap;function d(p){const x=l.render.frame,v=p.geometry,_=e.get(p,v);if(f.get(_)!==x&&(e.update(_),f.set(_,x)),p.isInstancedMesh&&(p.hasEventListener("dispose",m)===!1&&p.addEventListener("dispose",m),f.get(p)!==x&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),f.set(p,x))),p.isSkinnedMesh){const E=p.skeleton;f.get(E)!==x&&(E.update(),f.set(E,x))}return _}function h(){f=new WeakMap}function m(p){const x=p.target;x.removeEventListener("dispose",m),s.releaseStatesOfObject(x),i.remove(x.instanceMatrix),x.instanceColor!==null&&i.remove(x.instanceColor)}return{update:d,dispose:h}}const zw={[Yx]:"LINEAR_TONE_MAPPING",[jx]:"REINHARD_TONE_MAPPING",[Zx]:"CINEON_TONE_MAPPING",[jp]:"ACES_FILMIC_TONE_MAPPING",[Qx]:"AGX_TONE_MAPPING",[Jx]:"NEUTRAL_TONE_MAPPING",[Kx]:"CUSTOM_TONE_MAPPING"};function Bw(o,e,i,s,l,f){const d=new ma(e,i,{type:o,depthBuffer:l,stencilBuffer:f,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,m=null,p=null;const x=new ui;x.setAttribute("position",new en([-1,3,0,-1,-1,0,3,-1,0],3)),x.setAttribute("uv",new en([0,2,0,0,2,0],2));const v=new wb({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),_=new Te(x,v),E=new MS(-1,1,1,-1,0,1);let b=null,D=null,S=!1,y,A=null,P=[],w=!1;this.setSize=function(I,O){d.setSize(I,O),h!==null&&h.setSize(I,O),m!==null&&m.setSize(I,O);for(let M=0;M<P.length;M++){const R=P[M];R.setSize&&R.setSize(I,O)}},this.setEffects=function(I){P=I,w=P.length>0&&P[0].isRenderPass===!0;const O=d.width,M=d.height;P.length>0&&h===null&&(h=new ma(O,M,{type:va,depthBuffer:!1,stencilBuffer:!1}),m=new ma(O,M,{type:va,depthBuffer:!1,stencilBuffer:!1}));const R=l===!0&&P.some(V=>V.needsDepthTexture===!0);R!==(d.depthTexture!==null)&&(R===!0&&p===null&&(p=new vo(O,M),f===!0&&(p.format=ws,p.type=go)),d.dispose(),d.depthTexture=R?p:null,d.resolveDepthBuffer=R,d.storeMultisampledDepthBuffer=R);for(let V=0;V<P.length;V++){const H=P[V];H.setSize&&H.setSize(O,M),R&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(p)}},this.begin=function(I,O){if(S||I.toneMapping===Ga&&P.length===0)return!1;if(A=O,O!==null){const M=O.width,R=O.height;(d.width!==M||d.height!==R)&&this.setSize(M,R)}return w===!1&&I.setRenderTarget(d),y=I.toneMapping,I.toneMapping=Ga,!0},this.hasRenderPass=function(){return w},this.end=function(I,O){I.toneMapping=y,S=!0;let M=d,R=h;for(let V=0;V<P.length;V++){const H=P[V];H.enabled!==!1&&(H.render(I,R,M,O),H.needsSwap!==!1&&(M=R,R=R===h?m:h))}if(b!==I.outputColorSpace||D!==I.toneMapping){b=I.outputColorSpace,D=I.toneMapping,v.defines={},Fe.getTransfer(b)===$e&&(v.defines.SRGB_TRANSFER="");const V=zw[D];V&&(v.defines[V]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=M.texture,I.setRenderTarget(A),I.render(_,E),A=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){d.dispose(),h!==null&&h.dispose(),m!==null&&m.dispose(),x.dispose(),v.dispose()}}const wS=new ei,RS=new vo(1,1),CS=new vS(1),NS=new fS,DS=new ab,LS=new gS,Sx=[],yx=[],Mx=new Float32Array(16),Ex=new Float32Array(9),bx=new Float32Array(4);function yo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let f=Sx[l];if(f===void 0&&(f=new Float32Array(l),Sx[l]=f),e!==0){s.toArray(f,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(f,h)}return f}function Rn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function Cn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Xu(o,e){let i=yx[e];i===void 0&&(i=new Int32Array(e),yx[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function Fw(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function Hw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Rn(i,e))return;o.uniform2fv(this.addr,e),Cn(i,e)}}function Gw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Rn(i,e))return;o.uniform3fv(this.addr,e),Cn(i,e)}}function Vw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Rn(i,e))return;o.uniform4fv(this.addr,e),Cn(i,e)}}function kw(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Rn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),Cn(i,e)}else{if(Rn(i,s))return;bx.set(s),o.uniformMatrix2fv(this.addr,!1,bx),Cn(i,s)}}function Xw(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Rn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),Cn(i,e)}else{if(Rn(i,s))return;Ex.set(s),o.uniformMatrix3fv(this.addr,!1,Ex),Cn(i,s)}}function Ww(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Rn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),Cn(i,e)}else{if(Rn(i,s))return;Mx.set(s),o.uniformMatrix4fv(this.addr,!1,Mx),Cn(i,s)}}function qw(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function Yw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Rn(i,e))return;o.uniform2iv(this.addr,e),Cn(i,e)}}function jw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Rn(i,e))return;o.uniform3iv(this.addr,e),Cn(i,e)}}function Zw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Rn(i,e))return;o.uniform4iv(this.addr,e),Cn(i,e)}}function Kw(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function Qw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Rn(i,e))return;o.uniform2uiv(this.addr,e),Cn(i,e)}}function Jw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Rn(i,e))return;o.uniform3uiv(this.addr,e),Cn(i,e)}}function $w(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Rn(i,e))return;o.uniform4uiv(this.addr,e),Cn(i,e)}}function Wu(o){return o.version===0&&(o.compareFunction=cS,o.needsUpdate=!0),o}function t2(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?f=Wu(RS):f=wS,i.setTexture2D(e||f,l)}function e2(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||DS,l)}function n2(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_CUBE_SHADOW?f=Wu(CS):f=LS,i.setTextureCube(e||f,l)}function i2(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||NS,l)}function a2(o){switch(o){case 5126:return Fw;case 35664:return Hw;case 35665:return Gw;case 35666:return Vw;case 35674:return kw;case 35675:return Xw;case 35676:return Ww;case 5124:case 35670:return qw;case 35667:case 35671:return Yw;case 35668:case 35672:return jw;case 35669:case 35673:return Zw;case 5125:return Kw;case 36294:return Qw;case 36295:return Jw;case 36296:return $w;case 35678:case 36198:case 36298:case 36306:case 35682:return t2;case 35679:case 36299:case 36307:return e2;case 35680:case 36300:case 36308:case 36293:return n2;case 36289:case 36303:case 36311:case 36292:return i2}}function s2(o,e){o.uniform1fv(this.addr,e)}function r2(o,e){const i=yo(e,this.size,2);o.uniform2fv(this.addr,i)}function o2(o,e){const i=yo(e,this.size,3);o.uniform3fv(this.addr,i)}function l2(o,e){const i=yo(e,this.size,4);o.uniform4fv(this.addr,i)}function c2(o,e){const i=yo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function u2(o,e){const i=yo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function f2(o,e){const i=yo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function d2(o,e){o.uniform1iv(this.addr,e)}function h2(o,e){o.uniform2iv(this.addr,e)}function p2(o,e){o.uniform3iv(this.addr,e)}function m2(o,e){o.uniform4iv(this.addr,e)}function g2(o,e){o.uniform1uiv(this.addr,e)}function v2(o,e){o.uniform2uiv(this.addr,e)}function _2(o,e){o.uniform3uiv(this.addr,e)}function x2(o,e){o.uniform4uiv(this.addr,e)}function S2(o,e,i){const s=this.cache,l=e.length,f=Xu(i,l);Rn(s,f)||(o.uniform1iv(this.addr,f),Cn(s,f));let d;this.type===o.SAMPLER_2D_SHADOW?d=Wu(RS):d=wS;for(let h=0;h!==l;++h)i.setTexture2D(e[h]||d,f[h])}function y2(o,e,i){const s=this.cache,l=e.length,f=Xu(i,l);Rn(s,f)||(o.uniform1iv(this.addr,f),Cn(s,f));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||DS,f[d])}function M2(o,e,i){const s=this.cache,l=e.length,f=Xu(i,l);Rn(s,f)||(o.uniform1iv(this.addr,f),Cn(s,f));let d;this.type===o.SAMPLER_CUBE_SHADOW?d=Wu(CS):d=LS;for(let h=0;h!==l;++h)i.setTextureCube(e[h]||d,f[h])}function E2(o,e,i){const s=this.cache,l=e.length,f=Xu(i,l);Rn(s,f)||(o.uniform1iv(this.addr,f),Cn(s,f));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||NS,f[d])}function b2(o){switch(o){case 5126:return s2;case 35664:return r2;case 35665:return o2;case 35666:return l2;case 35674:return c2;case 35675:return u2;case 35676:return f2;case 5124:case 35670:return d2;case 35667:case 35671:return h2;case 35668:case 35672:return p2;case 35669:case 35673:return m2;case 5125:return g2;case 36294:return v2;case 36295:return _2;case 36296:return x2;case 35678:case 36198:case 36298:case 36306:case 35682:return S2;case 35679:case 36299:case 36307:return y2;case 35680:case 36300:case 36308:case 36293:return M2;case 36289:case 36303:case 36311:case 36292:return E2}}class T2{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=a2(i.type)}}class A2{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=b2(i.type)}}class w2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let f=0,d=l.length;f!==d;++f){const h=l[f];h.setValue(e,i[h.id],s)}}}const Jh=/(\w+)(\])?(\[|\.)?/g;function Tx(o,e){o.seq.push(e),o.map[e.id]=e}function R2(o,e,i){const s=o.name,l=s.length;for(Jh.lastIndex=0;;){const f=Jh.exec(s),d=Jh.lastIndex;let h=f[1];const m=f[2]==="]",p=f[3];if(m&&(h=h|0),p===void 0||p==="["&&d+2===l){Tx(i,p===void 0?new T2(h,o,e):new A2(h,o,e));break}else{let v=i.map[h];v===void 0&&(v=new w2(h),Tx(i,v)),i=v}}}class Lu{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let d=0;d<s;++d){const h=e.getActiveUniform(i,d),m=e.getUniformLocation(i,h.name);R2(h,m,this)}const l=[],f=[];for(const d of this.seq)d.type===e.SAMPLER_2D_SHADOW||d.type===e.SAMPLER_CUBE_SHADOW||d.type===e.SAMPLER_2D_ARRAY_SHADOW?l.push(d):f.push(d);l.length>0&&(this.seq=l.concat(f))}setValue(e,i,s,l){const f=this.map[i];f!==void 0&&f.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let f=0,d=i.length;f!==d;++f){const h=i[f],m=s[h.id];m.needsUpdate!==!1&&h.setValue(e,m.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,f=e.length;l!==f;++l){const d=e[l];d.id in i&&s.push(d)}return s}}function Ax(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const C2=37297;let N2=0;function D2(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let d=l;d<f;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const wx=new _e;function L2(o){Fe._getMatrix(wx,Fe.workingColorSpace,o);const e=`mat3( ${wx.elements.map(i=>i.toFixed(4))} )`;switch(Fe.getTransfer(o)){case Iu:return[e,"LinearTransferOETF"];case $e:return[e,"sRGBTransferOETF"];default:return ge("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Rx(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(s&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+f+`

`+D2(o.getShaderSource(e),h)}else return f}function U2(o,e){const i=L2(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const O2={[Yx]:"Linear",[jx]:"Reinhard",[Zx]:"Cineon",[jp]:"ACESFilmic",[Qx]:"AgX",[Jx]:"Neutral",[Kx]:"Custom"};function P2(o,e){const i=O2[e];return i===void 0?(ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Tu=new it;function I2(){Fe.getLuminanceCoefficients(Tu);const o=Tu.x.toFixed(4),e=Tu.y.toFixed(4),i=Tu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z2(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bl).join(`
`)}function B2(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function F2(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const f=o.getActiveAttrib(e,l),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),i[d]={type:f.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function bl(o){return o!==""}function Cx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Nx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const H2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wp(o){return o.replace(H2,G2)}function G2(o,e){const i=Ae[e];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wp(i)}const V2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dx(o){return o.replace(V2,k2)}function k2(o,e,i,s){let l="";for(let f=parseInt(e);f<parseInt(i);f++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function Lx(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const X2={[Au]:"SHADOWMAP_TYPE_PCF",[El]:"SHADOWMAP_TYPE_VSM"};function W2(o){return X2[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const q2={[wl]:"ENVMAP_MODE_REFRACTION"};function Y2(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":q2[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const j2={[qx]:"ENVMAP_BLENDING_MULTIPLY",[UE]:"ENVMAP_BLENDING_MIX",[OE]:"ENVMAP_BLENDING_ADD"};function Z2(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":j2[o.combine]||"ENVMAP_BLENDING_NONE"}function K2(o,e,i,s){const l=o.getContext(),f=i.defines;let d=i.vertexShader,h=i.fragmentShader;const m=W2(i),p=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",x=Y2(i),v=Z2(i),_=z2(i),E=B2(f),b=l.createProgram();let D,S,y=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(D=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(bl).join(`
`),D.length>0&&(D+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(bl).join(`
`),S.length>0&&(S+=`
`)):(D=[Lx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+x:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bl).join(`
`),S=[Lx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+x:"",i.envMap?"#define "+v:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ga?"#define TONE_MAPPING":"",i.toneMapping!==Ga?Ae.tonemapping_pars_fragment:"",i.toneMapping!==Ga?P2("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,U2("linearToOutputTexel",i.outputColorSpace),I2(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(bl).join(`
`)),d=Wp(d),d=Cx(d,i),d=Nx(d,i),h=Wp(h),h=Cx(h,i),h=Nx(h,i),d=Dx(d),h=Dx(h),i.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,D=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+D,S=["#define varying in",i.glslVersion===H_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===H_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const A=y+D+d,P=y+S+h,w=Ax(l,l.VERTEX_SHADER,A),I=Ax(l,l.FRAGMENT_SHADER,P);l.attachShader(b,w),l.attachShader(b,I),i.index0AttributeName!==void 0?l.bindAttribLocation(b,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(b,0,"position"),l.linkProgram(b);function O(H){if(o.debug.checkShaderErrors){const W=l.getProgramInfoLog(b)||"",Z=l.getShaderInfoLog(w)||"",ct=l.getShaderInfoLog(I)||"",X=W.trim(),tt=Z.trim(),B=ct.trim();let G=!0,ut=!0;if(l.getProgramParameter(b,l.LINK_STATUS)===!1)if(G=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,b,w,I);else{const et=Rx(l,w,"vertex"),ft=Rx(l,I,"fragment");Xe("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(b,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+X+`
`+et+`
`+ft)}else X!==""?ge("WebGLProgram: Program Info Log:",X):(tt===""||B==="")&&(ut=!1);ut&&(H.diagnostics={runnable:G,programLog:X,vertexShader:{log:tt,prefix:D},fragmentShader:{log:B,prefix:S}})}l.deleteShader(w),l.deleteShader(I),M=new Lu(l,b),R=F2(l,b)}let M;this.getUniforms=function(){return M===void 0&&O(this),M};let R;this.getAttributes=function(){return R===void 0&&O(this),R};let V=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=l.getProgramParameter(b,C2)),V},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(b),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=N2++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=w,this.fragmentShader=I,this}let Q2=0;class J2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,s){const l=this._getShaderCacheForMaterial(e);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new $2(e),i.set(e,s)),s}}class $2{constructor(e){this.id=Q2++,this.code=e,this.usedTimes=0}}function t3(o){return o===ar||o===Uu||o===Ou}function e3(o,e,i,s,l,f){const d=new im,h=new J2,m=new Set,p=[],x=new Map,v=s.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(M){return m.add(M),M===0?"uv":`uv${M}`}function b(M,R,V,H,W,Z){const ct=H.fog,X=W.geometry,tt=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?H.environment:null,B=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,G=e.get(M.envMap||tt,B),ut=_[M.type];let et=s.precision;M.precision!==null&&(et=s.getMaxPrecision(M.precision),et!==M.precision&&ge("WebGLProgram.getParameters:",M.precision,"not supported, using",et,"instead."));const ft=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,vt=ft!==void 0?ft.length:0;let Ft=0;X.morphAttributes.position!==void 0&&(Ft=1),X.morphAttributes.normal!==void 0&&(Ft=2),X.morphAttributes.color!==void 0&&(Ft=3);let se,L,Q,xt;if(ut){const Yt=fa[ut];se=Yt.vertexShader,L=Yt.fragmentShader}else{se=M.vertexShader,L=M.fragmentShader;const Yt=h.getVertexShaderStage(M),We=h.getFragmentShaderStage(M);h.update(M,Yt,We),Q=Yt.id,xt=We.id}const Tt=o.getRenderTarget(),At=o.state.buffers.depth.getReversed(),Ot=W.isInstancedMesh===!0,Wt=W.isBatchedMesh===!0,nt=!!M.map,ht=!!M.matcap,wt=!!G,Nt=wt&&G.isPMREMTexture===!0,kt=!!M.aoMap,ee=!!M.lightMap,ce=!!M.bumpMap&&M.wireframe===!1,_t=!!M.normalMap,Oe=!!M.displacementMap,Zt=!!M.emissiveMap,ne=!!M.metalnessMap,me=!!M.roughnessMap,Re=M.anisotropy>0,j=M.clearcoat>0,ln=M.diffuseRoughness>0,Ce=M.dispersion>0,ke=M.retroreflectivity>0,Ht=M.iridescence>0,Pe=M.sheen>0,re=M.transmission>0,ue=Re&&!!M.anisotropyMap,z=j&&!!M.clearcoatMap,T=j&&!!M.clearcoatNormalMap,at=j&&!!M.clearcoatRoughnessMap,Rt=ln&&!!M.diffuseRoughnessMap,bt=Ht&&!!M.iridescenceMap,Pt=Ht&&!!M.iridescenceThicknessMap,Gt=Pe&&!!M.sheenColorMap,mt=Pe&&!!M.sheenRoughnessMap,yt=!!M.specularMap,It=!!M.specularColorMap,k=!!M.specularIntensityMap,St=re&&!!M.transmissionMap,gt=re&&!!M.thicknessMap,zt=!!M.gradientMap,Dt=!!M.alphaMap,Bt=M.alphaTest>0,oe=!!M.alphaHash,fe=!!M.extensions;let Ct=Ga;M.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(Ct=o.toneMapping);const Jt=Nt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,xe={shaderID:ut,shaderType:M.type,shaderName:M.name,vertexShader:se,fragmentShader:L,defines:M.defines,customVertexShaderID:Q,customFragmentShaderID:xt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:et,batching:Wt,batchingColor:Wt&&W._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&W.instanceColor!==null,instancingMorph:Ot&&W.morphTexture!==null,outputColorSpace:Tt===null?o.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:Fe.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:nt,matcap:ht,envMap:wt,envMapMode:wt&&G.mapping,envMapPMREM:Nt,envMapMaxLod:Nt?Jt.length-1:null,envMapSize:Nt?Jt[0].width:null,aoMap:kt,lightMap:ee,bumpMap:ce,normalMap:_t,displacementMap:Oe,emissiveMap:Zt,normalMapObjectSpace:_t&&M.normalMapType===zE,normalMapTangentSpace:_t&&M.normalMapType===Gp,packedNormalMap:_t&&M.normalMapType===Gp&&t3(M.normalMap.format),metalnessMap:ne,roughnessMap:me,anisotropy:Re,anisotropyMap:ue,clearcoat:j,clearcoatMap:z,clearcoatNormalMap:T,clearcoatRoughnessMap:at,diffuseRoughness:ln,diffuseRoughnessMap:Rt,dispersion:Ce,retroreflection:ke,iridescence:Ht,iridescenceMap:bt,iridescenceThicknessMap:Pt,sheen:Pe,sheenColorMap:Gt,sheenRoughnessMap:mt,specularMap:yt,specularColorMap:It,specularIntensityMap:k,transmission:re,transmissionMap:St,thicknessMap:gt,gradientMap:zt,opaque:M.transparent===!1&&M.blending===Tl&&M.alphaToCoverage===!1,alphaMap:Dt,alphaTest:Bt,alphaHash:oe,combine:M.combine,mapUv:nt&&E(M.map.channel),aoMapUv:kt&&E(M.aoMap.channel),lightMapUv:ee&&E(M.lightMap.channel),bumpMapUv:ce&&E(M.bumpMap.channel),normalMapUv:_t&&E(M.normalMap.channel),displacementMapUv:Oe&&E(M.displacementMap.channel),emissiveMapUv:Zt&&E(M.emissiveMap.channel),metalnessMapUv:ne&&E(M.metalnessMap.channel),roughnessMapUv:me&&E(M.roughnessMap.channel),anisotropyMapUv:ue&&E(M.anisotropyMap.channel),clearcoatMapUv:z&&E(M.clearcoatMap.channel),clearcoatNormalMapUv:T&&E(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&E(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Rt&&E(M.diffuseRoughnessMap.channel),iridescenceMapUv:bt&&E(M.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&E(M.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&E(M.sheenColorMap.channel),sheenRoughnessMapUv:mt&&E(M.sheenRoughnessMap.channel),specularMapUv:yt&&E(M.specularMap.channel),specularColorMapUv:It&&E(M.specularColorMap.channel),specularIntensityMapUv:k&&E(M.specularIntensityMap.channel),transmissionMapUv:St&&E(M.transmissionMap.channel),thicknessMapUv:gt&&E(M.thicknessMap.channel),alphaMapUv:Dt&&E(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(_t||Re),vertexNormals:!!X.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!X.attributes.uv&&(nt||Dt),fog:!!ct,useFog:M.fog===!0,fogExp2:!!ct&&ct.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||X.attributes.normal===void 0&&_t===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:At,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Ft,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:Z.filter(Yt=>Yt.texture!==null).length,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:M.dithering,shadowMapEnabled:o.shadowMap.enabled&&V.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ct,decodeVideoTexture:nt&&M.map.isVideoTexture===!0&&Fe.getTransfer(M.map.colorSpace)===$e,decodeVideoTextureEmissive:Zt&&M.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(M.emissiveMap.colorSpace)===$e,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Fa,flipSided:M.side===ci,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:fe&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&M.extensions.multiDraw===!0||Wt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return xe.vertexUv1s=m.has(1),xe.vertexUv2s=m.has(2),xe.vertexUv3s=m.has(3),m.clear(),xe}function D(M){const R=[];if(M.shaderID?R.push(M.shaderID):(R.push(M.customVertexShaderID),R.push(M.customFragmentShaderID)),M.defines!==void 0)for(const V in M.defines)R.push(V),R.push(M.defines[V]);return M.isRawShaderMaterial===!1&&(S(R,M),y(R,M),R.push(o.outputColorSpace)),R.push(M.customProgramCacheKey),R.join()}function S(M,R){M.push(R.precision),M.push(R.outputColorSpace),M.push(R.envMapMode),M.push(R.envMapPMREM),M.push(R.envMapMaxLod),M.push(R.envMapSize),M.push(R.mapUv),M.push(R.alphaMapUv),M.push(R.lightMapUv),M.push(R.aoMapUv),M.push(R.bumpMapUv),M.push(R.normalMapUv),M.push(R.displacementMapUv),M.push(R.emissiveMapUv),M.push(R.metalnessMapUv),M.push(R.roughnessMapUv),M.push(R.anisotropyMapUv),M.push(R.clearcoatMapUv),M.push(R.clearcoatNormalMapUv),M.push(R.clearcoatRoughnessMapUv),M.push(R.diffuseRoughnessMapUv),M.push(R.iridescenceMapUv),M.push(R.iridescenceThicknessMapUv),M.push(R.sheenColorMapUv),M.push(R.sheenRoughnessMapUv),M.push(R.specularMapUv),M.push(R.specularColorMapUv),M.push(R.specularIntensityMapUv),M.push(R.transmissionMapUv),M.push(R.thicknessMapUv),M.push(R.combine),M.push(R.fogExp2),M.push(R.sizeAttenuation),M.push(R.morphTargetsCount),M.push(R.numSunLights),M.push(R.numDirLights),M.push(R.numPointLights),M.push(R.numSpotLights),M.push(R.numSpotLightMaps),M.push(R.numHemiLights),M.push(R.numRectAreaLights),M.push(R.numSunLightShadows),M.push(R.numDirLightShadows),M.push(R.numPointLightShadows),M.push(R.numSpotLightShadows),M.push(R.numSpotLightShadowsWithMaps),M.push(R.numLightProbes),M.push(R.numLightProbeGrids),M.push(R.shadowMapType),M.push(R.toneMapping),M.push(R.numClippingPlanes),M.push(R.numClipIntersection),M.push(R.depthPacking)}function y(M,R){d.disableAll(),R.instancing&&d.enable(0),R.instancingColor&&d.enable(1),R.instancingMorph&&d.enable(2),R.matcap&&d.enable(3),R.envMap&&d.enable(4),R.normalMapObjectSpace&&d.enable(5),R.normalMapTangentSpace&&d.enable(6),R.clearcoat&&d.enable(7),R.iridescence&&d.enable(8),R.alphaTest&&d.enable(9),R.vertexColors&&d.enable(10),R.vertexAlphas&&d.enable(11),R.vertexUv1s&&d.enable(12),R.vertexUv2s&&d.enable(13),R.vertexUv3s&&d.enable(14),R.vertexTangents&&d.enable(15),R.anisotropy&&d.enable(16),R.alphaHash&&d.enable(17),R.batching&&d.enable(18),R.dispersion&&d.enable(19),R.retroreflection&&d.enable(24),R.diffuseRoughness&&d.enable(25),R.batchingColor&&d.enable(20),R.gradientMap&&d.enable(21),R.packedNormalMap&&d.enable(22),R.vertexNormals&&d.enable(23),M.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reversedDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),R.numLightProbeGrids>0&&d.enable(22),R.hasPositionAttribute&&d.enable(23),M.push(d.mask)}function A(M){const R=_[M.type];let V;if(R){const H=fa[R];V=bb.clone(H.uniforms)}else V=M.uniforms;return V}function P(M,R){let V=x.get(R);return V!==void 0?++V.usedTimes:(V=new K2(o,R,M,l),p.push(V),x.set(R,V)),V}function w(M){if(--M.usedTimes===0){const R=p.indexOf(M);p[R]=p[p.length-1],p.pop(),x.delete(M.cacheKey),M.destroy()}}function I(M){h.remove(M)}function O(){h.dispose()}return{getParameters:b,getProgramCacheKey:D,getUniforms:A,acquireProgram:P,releaseProgram:w,releaseShaderCache:I,programs:p,dispose:O}}function n3(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function l(d,h,m){o.get(d)[h]=m}function f(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:f}}function i3(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.materialVariant!==e.materialVariant?o.materialVariant-e.materialVariant:o.z!==e.z?o.z-e.z:o.id-e.id}function Ux(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Ox(){const o=[];let e=0;const i=[],s=[],l=[];function f(){e=0,i.length=0,s.length=0,l.length=0}function d(_){let E=0;return _.isInstancedMesh&&(E+=2),_.isSkinnedMesh&&(E+=1),E}function h(_,E,b,D,S,y){let A=o[e];return A===void 0?(A={id:_.id,object:_,geometry:E,material:b,materialVariant:d(_),groupOrder:D,renderOrder:_.renderOrder,z:S,group:y},o[e]=A):(A.id=_.id,A.object=_,A.geometry=E,A.material=b,A.materialVariant=d(_),A.groupOrder=D,A.renderOrder=_.renderOrder,A.z=S,A.group=y),e++,A}function m(_,E,b,D,S,y,A){A.reversedDepth===!0&&(S=-S);const P=h(_,E,b,D,S,y);b.transmission>0?s.push(P):b.transparent===!0?l.push(P):i.push(P)}function p(_,E,b,D,S,y){const A=h(_,E,b,D,S,y);b.transmission>0?s.unshift(A):b.transparent===!0?l.unshift(A):i.unshift(A)}function x(_,E){i.length>1&&i.sort(_||i3),s.length>1&&s.sort(E||Ux),l.length>1&&l.sort(E||Ux)}function v(){for(let _=e,E=o.length;_<E;_++){const b=o[_];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:s,transparent:l,init:f,push:m,unshift:p,finish:v,sort:x}}function a3(){let o=new WeakMap;function e(s,l){const f=o.get(s);let d;return f===void 0?(d=new Ox,o.set(s,[d])):l>=f.length?(d=new Ox,f.push(d)):d=f[l],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function s3(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new it,color:new be};break;case"SpotLight":i={position:new it,direction:new it,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new it,color:new be,distance:0,decay:0};break;case"HemisphereLight":i={direction:new it,skyColor:new be,groundColor:new be};break;case"RectAreaLight":i={color:new be,position:new it,halfWidth:new it,halfHeight:new it};break}return o[e.id]=i,i}}}function r3(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let o3=0;function l3(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function c3(o){const e=new s3,i=r3(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new it);const l=new it,f=new on,d=new on;function h(p){let x=0,v=0,_=0;for(let Z=0;Z<9;Z++)s.probe[Z].set(0,0,0);let E=0,b=0,D=0,S=0,y=0,A=0,P=0,w=0,I=0,O=0,M=0,R=0,V=0,H=0;p.sort(l3);for(let Z=0,ct=p.length;Z<ct;Z++){const X=p[Z],tt=X.color,B=X.intensity,G=X.distance;let ut=null;if(X.shadow&&X.shadow.map&&(X.shadow.map.texture.format===ar?ut=X.shadow.map.texture:ut=X.shadow.map.depthTexture||X.shadow.map.texture),X.isAmbientLight)x+=tt.r*B,v+=tt.g*B,_+=tt.b*B;else if(X.isLightProbe){for(let et=0;et<9;et++)s.probe[et].addScaledVector(X.sh.coefficients[et],B);H++}else if(X.isSunLight){const et=e.get(X);if(et.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){const ft=X.shadow,vt=i.get(X);vt.shadowIntensity=ft.intensity,vt.shadowBias=ft.bias,vt.shadowNormalBias=ft.normalBias,vt.shadowRadius=ft.radius,vt.shadowMapSize.copy(ft.mapSize).multiply(ft.getFrameExtents()),s.sunShadow[b]=vt,s.sunShadowMap[b]=ut;const Ft=ft.getViewportCount();for(let se=0;se<Ft;se++)s.sunShadowMatrix[D+se]=ft.getMatrix(se),s.sunShadowCascade[D+se]=ft._cascadeData[se];D+=Ft,b++}s.sun[E]=et,E++}else if(X.isDirectionalLight){const et=e.get(X);if(et.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){const ft=X.shadow,vt=i.get(X);vt.shadowIntensity=ft.intensity,vt.shadowBias=ft.bias,vt.shadowNormalBias=ft.normalBias,vt.shadowRadius=ft.radius,vt.shadowMapSize=ft.mapSize,s.directionalShadow[S]=vt,s.directionalShadowMap[S]=ut,s.directionalShadowMatrix[S]=X.shadow.matrix,I++}s.directional[S]=et,S++}else if(X.isSpotLight){const et=e.get(X);et.position.setFromMatrixPosition(X.matrixWorld),et.color.copy(tt).multiplyScalar(B),et.distance=G,et.coneCos=Math.cos(X.angle),et.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),et.decay=X.decay,s.spot[A]=et;const ft=X.shadow;if(X.map&&(s.spotLightMap[R]=X.map,R++,ft.updateMatrices(X),X.castShadow&&V++),s.spotLightMatrix[A]=ft.matrix,X.castShadow){const vt=i.get(X);vt.shadowIntensity=ft.intensity,vt.shadowBias=ft.bias,vt.shadowNormalBias=ft.normalBias,vt.shadowRadius=ft.radius,vt.shadowMapSize=ft.mapSize,s.spotShadow[A]=vt,s.spotShadowMap[A]=ut,M++}A++}else if(X.isRectAreaLight){const et=e.get(X);et.color.copy(tt).multiplyScalar(B),et.halfWidth.set(X.width*.5,0,0),et.halfHeight.set(0,X.height*.5,0),s.rectArea[P]=et,P++}else if(X.isPointLight){const et=e.get(X);if(et.color.copy(X.color).multiplyScalar(X.intensity),et.distance=X.distance,et.decay=X.decay,X.castShadow){const ft=X.shadow,vt=i.get(X);vt.shadowIntensity=ft.intensity,vt.shadowBias=ft.bias,vt.shadowNormalBias=ft.normalBias,vt.shadowRadius=ft.radius,vt.shadowMapSize=ft.mapSize,vt.shadowCameraNear=ft.camera.near,vt.shadowCameraFar=ft.camera.far,s.pointShadow[y]=vt,s.pointShadowMap[y]=ut,s.pointShadowMatrix[y]=X.shadow.matrix,O++}s.point[y]=et,y++}else if(X.isHemisphereLight){const et=e.get(X);et.skyColor.copy(X.color).multiplyScalar(B),et.groundColor.copy(X.groundColor).multiplyScalar(B),s.hemi[w]=et,w++}}P>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=jt.LTC_FLOAT_1,s.rectAreaLTC2=jt.LTC_FLOAT_2):(s.rectAreaLTC1=jt.LTC_HALF_1,s.rectAreaLTC2=jt.LTC_HALF_2)),s.ambient[0]=x,s.ambient[1]=v,s.ambient[2]=_;const W=s.hash;(W.sunLength!==E||W.directionalLength!==S||W.pointLength!==y||W.spotLength!==A||W.rectAreaLength!==P||W.hemiLength!==w||W.numSunShadows!==b||W.numDirectionalShadows!==I||W.numPointShadows!==O||W.numSpotShadows!==M||W.numSpotMaps!==R||W.numLightProbes!==H)&&(s.sun.length=E,s.directional.length=S,s.spot.length=A,s.rectArea.length=P,s.point.length=y,s.hemi.length=w,s.sunShadow.length=b,s.sunShadowMap.length=b,s.sunShadowMatrix.length=D,s.sunShadowCascade.length=D,s.directionalShadow.length=I,s.directionalShadowMap.length=I,s.directionalShadowMatrix.length=I,s.pointShadow.length=O,s.pointShadowMap.length=O,s.pointShadowMatrix.length=O,s.spotShadow.length=M,s.spotShadowMap.length=M,s.spotLightMatrix.length=M+R-V,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=V,s.numLightProbes=H,W.sunLength=E,W.directionalLength=S,W.pointLength=y,W.spotLength=A,W.rectAreaLength=P,W.hemiLength=w,W.numSunShadows=b,W.numDirectionalShadows=I,W.numPointShadows=O,W.numSpotShadows=M,W.numSpotMaps=R,W.numLightProbes=H,s.version=o3++)}function m(p,x){let v=0,_=0,E=0,b=0,D=0,S=0;const y=x.matrixWorldInverse;for(let A=0,P=p.length;A<P;A++){const w=p[A];if(w.isSunLight){const I=s.sun[v];I.direction.setFromMatrixPosition(w.matrixWorld),I.direction.transformDirection(y),v++}else if(w.isDirectionalLight){const I=s.directional[_];I.direction.setFromMatrixPosition(w.matrixWorld),l.setFromMatrixPosition(w.target.matrixWorld),I.direction.sub(l),I.direction.transformDirection(y),_++}else if(w.isSpotLight){const I=s.spot[b];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(y),I.direction.setFromMatrixPosition(w.matrixWorld),l.setFromMatrixPosition(w.target.matrixWorld),I.direction.sub(l),I.direction.transformDirection(y),b++}else if(w.isRectAreaLight){const I=s.rectArea[D];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(y),d.identity(),f.copy(w.matrixWorld),f.premultiply(y),d.extractRotation(f),I.halfWidth.set(w.width*.5,0,0),I.halfHeight.set(0,w.height*.5,0),I.halfWidth.applyMatrix4(d),I.halfHeight.applyMatrix4(d),D++}else if(w.isPointLight){const I=s.point[E];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(y),E++}else if(w.isHemisphereLight){const I=s.hemi[S];I.direction.setFromMatrixPosition(w.matrixWorld),I.direction.transformDirection(y),S++}}}return{setup:h,setupView:m,state:s}}function Px(o){const e=new c3(o),i=[],s=[],l=[];function f(v){x.camera=v,i.length=0,s.length=0,l.length=0}function d(v){v.isLightProbeGrid?l.push(v):i.push(v)}function h(v){s.push(v)}function m(){e.setup(i),l.sort((v,_)=>v.priority-_.priority||v.id-_.id)}function p(v){e.setupView(i,v)}const x={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:f,state:x,setupLights:m,setupLightsView:p,pushLight:d,pushShadow:h}}function u3(o){let e=new WeakMap;function i(l,f=0){const d=e.get(l);let h;return d===void 0?(h=new Px(o),e.set(l,[h])):f>=d.length?(h=new Px(o),d.push(h)):h=d[f],h}function s(){e=new WeakMap}return{get:i,dispose:s}}const f3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,h3=[new it(1,0,0),new it(-1,0,0),new it(0,1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1)],p3=[new it(0,-1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1),new it(0,-1,0),new it(0,-1,0)],Ix=new on,Ml=new it,$h=new it;function m3(o,e,i){let s=new Nl;const l=new we,f=new we,d=new pn,h=new Rb,m=new Cb,p={},x=i.maxTextureSize,v={[ir]:ci,[ci]:ir,[Fa]:Fa},_=new sr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:f3,fragmentShader:d3}),E=_.clone();E.defines.HORIZONTAL_PASS=1;const b=new ui;b.setAttribute("position",new nr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const D=new Te(b,_),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Au;let y=this.type;this.render=function(O,M,R){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||O.length===0)return;this.type===kx&&(ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Au);const V=o.getRenderTarget(),H=o.getActiveCubeFace(),W=o.getActiveMipmapLevel(),Z=o.state;Z.setBlending(fo),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const ct=y!==this.type;ct&&M.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(tt=>tt.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,tt=O.length;X<tt;X++){const B=O[X],G=B.shadow;if(G===void 0){ge("WebGLShadowMap:",B,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;l.copy(G.mapSize);const ut=G.getFrameExtents();l.multiply(ut),f.copy(G.mapSize),(l.x>x||l.y>x)&&(l.x>x&&(f.x=Math.floor(x/ut.x),l.x=f.x*ut.x,G.mapSize.x=f.x),l.y>x&&(f.y=Math.floor(x/ut.y),l.y=f.y*ut.y,G.mapSize.y=f.y));const et=o.state.buffers.depth.getReversed();if(G.camera._reversedDepth=et,G.map===null||ct===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===El){if(B.isPointLight){ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new ma(l.x,l.y,{format:ar,type:va,minFilter:li,magFilter:li,generateMipmaps:!1}),G.map.texture.name=B.name+".shadowMap",G.map.depthTexture=new vo(l.x,l.y,da),G.map.depthTexture.name=B.name+".shadowMapDepth",G.map.depthTexture.format=Rs,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Xn,G.map.depthTexture.magFilter=Xn}else B.isPointLight?(G.map=new pm(l.x),G.map.depthTexture=new vS(l.x,ga)):(G.map=new ma(l.x,l.y),G.map.depthTexture=new vo(l.x,l.y,ga)),G.map.depthTexture.name=B.name+".shadowMap",G.map.depthTexture.format=Rs,this.type===Au?(G.map.depthTexture.compareFunction=et?lS:oS,G.map.depthTexture.minFilter=li,G.map.depthTexture.magFilter=li):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Xn,G.map.depthTexture.magFilter=Xn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==l.x||G.map.height!==l.y)&&G.map.setSize(l.x,l.y);const ft=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();B.isPointLight!==!0&&G.updateMatrices(B,R);const vt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:R.layers;for(let Ft=0;Ft<ft;Ft++){const se=G.getCamera(Ft);if(B.isPointLight){const L=G.camera,Q=G.matrix,xt=B.distance||L.far;xt!==L.far&&(L.far=xt,L.updateProjectionMatrix()),Ml.setFromMatrixPosition(B.matrixWorld),L.position.copy(Ml),$h.copy(L.position),$h.add(h3[Ft]),L.up.copy(p3[Ft]),L.lookAt($h),L.updateMatrixWorld(),Q.makeTranslation(-Ml.x,-Ml.y,-Ml.z),Ix.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Ix,L.coordinateSystem,L.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)o.setRenderTarget(G.map,Ft),o.clear();else{Ft===0&&(o.setRenderTarget(G.map),o.clear());const L=G.getViewport(Ft);d.set(f.x*L.x,f.y*L.y,f.x*L.z,f.y*L.w),Z.viewport(d)}s=G.getFrustum(Ft),w(M,R,se,B,vt,this.type)}G.isPointLightShadow!==!0&&this.type===El&&A(G,R),G.needsUpdate=!1}y=this.type,S.needsUpdate=!1,o.setRenderTarget(V,H,W)};function A(O,M){const R=e.update(D);_.defines.VSM_SAMPLES!==O.blurSamples&&(_.defines.VSM_SAMPLES=O.blurSamples,E.defines.VSM_SAMPLES=O.blurSamples,_.needsUpdate=!0,E.needsUpdate=!0),O.mapPass===null?O.mapPass=new ma(l.x,l.y,{format:ar,type:va}):(O.mapPass.width!==O.map.width||O.mapPass.height!==O.map.height)&&O.mapPass.setSize(O.map.width,O.map.height),_.uniforms.shadow_pass.value=O.map.depthTexture,_.uniforms.resolution.value.set(O.map.width,O.map.height),_.uniforms.radius.value=O.radius,o.setRenderTarget(O.mapPass),o.clear(),o.renderBufferDirect(M,null,R,_,D,null),E.uniforms.shadow_pass.value=O.mapPass.texture,E.uniforms.resolution.value.set(O.map.width,O.map.height),E.uniforms.radius.value=O.radius,o.setRenderTarget(O.map),o.clear(),o.renderBufferDirect(M,null,R,E,D,null)}function P(O,M,R,V){let H=null;const W=R.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(W!==void 0)H=W;else if(H=R.isPointLight===!0?m:h,o.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const Z=H.uuid,ct=M.uuid;let X=p[Z];X===void 0&&(X={},p[Z]=X);let tt=X[ct];tt===void 0&&(tt=H.clone(),X[ct]=tt,M.addEventListener("dispose",I)),H=tt}if(H.visible=M.visible,H.wireframe=M.wireframe,V===El?H.side=M.shadowSide!==null?M.shadowSide:M.side:H.side=M.shadowSide!==null?M.shadowSide:v[M.side],H.alphaMap=M.alphaMap,H.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,H.map=M.map,H.clipShadows=M.clipShadows,H.clippingPlanes=M.clippingPlanes,H.clipIntersection=M.clipIntersection,H.displacementMap=M.displacementMap,H.displacementScale=M.displacementScale,H.displacementBias=M.displacementBias,H.wireframeLinewidth=M.wireframeLinewidth,H.linewidth=M.linewidth,R.isPointLight===!0&&H.isMeshDistanceMaterial===!0){const Z=o.properties.get(H);Z.light=R}return H}function w(O,M,R,V,H,W){if(O.visible===!1)return;if(O.layers.test(H)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&W===El)&&(!O.frustumCulled||O.intersectsFrustum(s))){O.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,O.matrixWorld);const X=e.update(O),tt=O.material;if(Array.isArray(tt)){const B=X.groups;for(let G=0,ut=B.length;G<ut;G++){const et=B[G],ft=tt[et.materialIndex];if(ft&&ft.visible){const vt=P(O,ft,V,W);O.onBeforeShadow(o,O,M,R,X,vt,et),o.renderBufferDirect(R,null,X,vt,O,et),O.onAfterShadow(o,O,M,R,X,vt,et)}}}else if(tt.visible){const B=P(O,tt,V,W);O.onBeforeShadow(o,O,M,R,X,B,null),o.renderBufferDirect(R,null,X,B,O,null),O.onAfterShadow(o,O,M,R,X,B,null)}}const ct=O.children;for(let X=0,tt=ct.length;X<tt;X++)w(ct[X],M,R,V,H,W)}function I(O){O.target.removeEventListener("dispose",I);for(const R in p){const V=p[R],H=O.target.uuid;H in V&&(V[H].dispose(),delete V[H])}}}function g3(o,e){function i(){let k=!1;const St=new pn;let gt=null;const zt=new pn(0,0,0,0);return{setMask:function(Dt){gt!==Dt&&!k&&(o.colorMask(Dt,Dt,Dt,Dt),gt=Dt)},setLocked:function(Dt){k=Dt},setClear:function(Dt,Bt,oe,fe,Ct){Ct===!0&&(Dt*=fe,Bt*=fe,oe*=fe),St.set(Dt,Bt,oe,fe),zt.equals(St)===!1&&(o.clearColor(Dt,Bt,oe,fe),zt.copy(St))},reset:function(){k=!1,gt=null,zt.set(-1,0,0,0)}}}function s(){let k=!1,St=!1,gt=null,zt=null,Dt=null;return{setReversed:function(Bt){if(St!==Bt){const oe=e.get("EXT_clip_control");Bt?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),St=Bt;const fe=Dt;Dt=null,this.setClear(fe)}},getReversed:function(){return St},setTest:function(Bt){Bt?At(o.DEPTH_TEST):Ot(o.DEPTH_TEST)},setMask:function(Bt){gt!==Bt&&!k&&(o.depthMask(Bt),gt=Bt)},setFunc:function(Bt){if(St&&(Bt=jE[Bt]),zt!==Bt){switch(Bt){case np:o.depthFunc(o.NEVER);break;case ip:o.depthFunc(o.ALWAYS);break;case ap:o.depthFunc(o.LESS);break;case Al:o.depthFunc(o.LEQUAL);break;case sp:o.depthFunc(o.EQUAL);break;case rp:o.depthFunc(o.GEQUAL);break;case op:o.depthFunc(o.GREATER);break;case lp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}zt=Bt}},setLocked:function(Bt){k=Bt},setClear:function(Bt){Dt!==Bt&&(Dt=Bt,St&&(Bt=1-Bt),o.clearDepth(Bt))},reset:function(){k=!1,gt=null,zt=null,Dt=null,St=!1}}}function l(){let k=!1,St=null,gt=null,zt=null,Dt=null,Bt=null,oe=null,fe=null,Ct=null;return{setTest:function(Jt){k||(Jt?At(o.STENCIL_TEST):Ot(o.STENCIL_TEST))},setMask:function(Jt){St!==Jt&&!k&&(o.stencilMask(Jt),St=Jt)},setFunc:function(Jt,xe,Yt){(gt!==Jt||zt!==xe||Dt!==Yt)&&(o.stencilFunc(Jt,xe,Yt),gt=Jt,zt=xe,Dt=Yt)},setOp:function(Jt,xe,Yt){(Bt!==Jt||oe!==xe||fe!==Yt)&&(o.stencilOp(Jt,xe,Yt),Bt=Jt,oe=xe,fe=Yt)},setLocked:function(Jt){k=Jt},setClear:function(Jt){Ct!==Jt&&(o.clearStencil(Jt),Ct=Jt)},reset:function(){k=!1,St=null,gt=null,zt=null,Dt=null,Bt=null,oe=null,fe=null,Ct=null}}}const f=new i,d=new s,h=new l;let m={};const p=new WeakMap;let x={},v={},_={},E=new WeakMap,b=[],D=null,S=!1,y=null,A=null,P=null,w=null,I=null,O=null,M=null,R=new be(0,0,0),V=0,H=!1,W=null,Z=null,ct=null,X=null,tt=null;const B=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,ut=0;const et=o.getParameter(o.VERSION);et.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(et)[1]),G=ut>=1):et.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),G=ut>=2);let ft=null,vt={};const Ft=o.getParameter(o.SCISSOR_BOX),se=o.getParameter(o.VIEWPORT),L=new pn().fromArray(Ft),Q=new pn().fromArray(se);function xt(k,St,gt,zt){const Dt=new Uint8Array(4),Bt=o.createTexture();o.bindTexture(k,Bt),o.texParameteri(k,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(k,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let oe=0;oe<gt;oe++)k===o.TEXTURE_3D||k===o.TEXTURE_2D_ARRAY?o.texImage3D(St,0,o.RGBA,1,1,zt,0,o.RGBA,o.UNSIGNED_BYTE,Dt):o.texImage2D(St+oe,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Dt);return Bt}const Tt={};Tt[o.TEXTURE_2D]=xt(o.TEXTURE_2D,o.TEXTURE_2D,1),Tt[o.TEXTURE_CUBE_MAP]=xt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[o.TEXTURE_2D_ARRAY]=xt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Tt[o.TEXTURE_3D]=xt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),At(o.DEPTH_TEST),d.setFunc(Al),ce(!1),_t(I_),At(o.CULL_FACE),kt(fo);function At(k){x[k]!==!0&&(o.enable(k),x[k]=!0)}function Ot(k){x[k]!==!1&&(o.disable(k),x[k]=!1)}function Wt(k,St){return _[k]!==St?(o.bindFramebuffer(k,St),_[k]=St,k===o.DRAW_FRAMEBUFFER&&(_[o.FRAMEBUFFER]=St),k===o.FRAMEBUFFER&&(_[o.DRAW_FRAMEBUFFER]=St),!0):!1}function nt(k,St){let gt=b,zt=!1;if(k){gt=E.get(St),gt===void 0&&(gt=[],E.set(St,gt));const Dt=k.textures;if(gt.length!==Dt.length||gt[0]!==o.COLOR_ATTACHMENT0){for(let Bt=0,oe=Dt.length;Bt<oe;Bt++)gt[Bt]=o.COLOR_ATTACHMENT0+Bt;gt.length=Dt.length,zt=!0}}else gt[0]!==o.BACK&&(gt[0]=o.BACK,zt=!0);zt&&o.drawBuffers(gt)}function ht(k){return D!==k?(o.useProgram(k),D=k,!0):!1}const wt={[uo]:o.FUNC_ADD,[gE]:o.FUNC_SUBTRACT,[vE]:o.FUNC_REVERSE_SUBTRACT};wt[_E]=o.MIN,wt[xE]=o.MAX;const Nt={[SE]:o.ZERO,[yE]:o.ONE,[ME]:o.SRC_COLOR,[Xx]:o.SRC_ALPHA,[RE]:o.SRC_ALPHA_SATURATE,[AE]:o.DST_COLOR,[bE]:o.DST_ALPHA,[EE]:o.ONE_MINUS_SRC_COLOR,[Wx]:o.ONE_MINUS_SRC_ALPHA,[wE]:o.ONE_MINUS_DST_COLOR,[TE]:o.ONE_MINUS_DST_ALPHA,[CE]:o.CONSTANT_COLOR,[NE]:o.ONE_MINUS_CONSTANT_COLOR,[DE]:o.CONSTANT_ALPHA,[LE]:o.ONE_MINUS_CONSTANT_ALPHA};function kt(k,St,gt,zt,Dt,Bt,oe,fe,Ct,Jt){if(k===fo){S===!0&&(Ot(o.BLEND),S=!1);return}if(S===!1&&(At(o.BLEND),S=!0),k!==mE){if(k!==y||Jt!==H){if((A!==uo||I!==uo)&&(o.blendEquation(o.FUNC_ADD),A=uo,I=uo),Jt)switch(k){case Tl:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case z_:o.blendFunc(o.ONE,o.ONE);break;case B_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case F_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Xe("WebGLState: Invalid blending: ",k);break}else switch(k){case Tl:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case z_:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case B_:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case F_:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",k);break}P=null,w=null,O=null,M=null,R.set(0,0,0),V=0,y=k,H=Jt}return}Dt=Dt||St,Bt=Bt||gt,oe=oe||zt,(St!==A||Dt!==I)&&(o.blendEquationSeparate(wt[St],wt[Dt]),A=St,I=Dt),(gt!==P||zt!==w||Bt!==O||oe!==M)&&(o.blendFuncSeparate(Nt[gt],Nt[zt],Nt[Bt],Nt[oe]),P=gt,w=zt,O=Bt,M=oe),(fe.equals(R)===!1||Ct!==V)&&(o.blendColor(fe.r,fe.g,fe.b,Ct),R.copy(fe),V=Ct),y=k,H=!1}function ee(k,St){k.side===Fa?Ot(o.CULL_FACE):At(o.CULL_FACE);let gt=k.side===ci;St&&(gt=!gt),ce(gt),k.blending===Tl&&k.transparent===!1?kt(fo):kt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),d.setFunc(k.depthFunc),d.setTest(k.depthTest),d.setMask(k.depthWrite),f.setMask(k.colorWrite);const zt=k.stencilWrite;h.setTest(zt),zt&&(h.setMask(k.stencilWriteMask),h.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),h.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Zt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?At(o.SAMPLE_ALPHA_TO_COVERAGE):Ot(o.SAMPLE_ALPHA_TO_COVERAGE)}function ce(k){W!==k&&(k?o.frontFace(o.CW):o.frontFace(o.CCW),W=k)}function _t(k){k!==hE?(At(o.CULL_FACE),k!==Z&&(k===I_?o.cullFace(o.BACK):k===pE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Ot(o.CULL_FACE),Z=k}function Oe(k){k!==ct&&(G&&o.lineWidth(k),ct=k)}function Zt(k,St,gt){k?(At(o.POLYGON_OFFSET_FILL),(X!==St||tt!==gt)&&(X=St,tt=gt,d.getReversed()&&(St=-St,gt=-gt),o.polygonOffset(St,gt))):Ot(o.POLYGON_OFFSET_FILL)}function ne(k){k?At(o.SCISSOR_TEST):Ot(o.SCISSOR_TEST)}function me(k){k===void 0&&(k=o.TEXTURE0+B-1),ft!==k&&(o.activeTexture(k),ft=k)}function Re(k,St,gt){gt===void 0&&(ft===null?gt=o.TEXTURE0+B-1:gt=ft);let zt=vt[gt];zt===void 0&&(zt={type:void 0,texture:void 0},vt[gt]=zt),(zt.type!==k||zt.texture!==St)&&(ft!==gt&&(o.activeTexture(gt),ft=gt),o.bindTexture(k,St||Tt[k]),zt.type=k,zt.texture=St)}function j(){const k=vt[ft];k!==void 0&&k.type!==void 0&&(o.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ln(){try{o.compressedTexImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function Ce(){try{o.compressedTexImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function ke(){try{o.texSubImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function Ht(){try{o.texSubImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function Pe(){try{o.compressedTexSubImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function re(){try{o.compressedTexSubImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function ue(){try{o.texStorage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function z(){try{o.texStorage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function T(){try{o.texImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function at(){try{o.texImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function Rt(k){return v[k]!==void 0?v[k]:o.getParameter(k)}function bt(k,St){v[k]!==St&&(o.pixelStorei(k,St),v[k]=St)}function Pt(k){L.equals(k)===!1&&(o.scissor(k.x,k.y,k.z,k.w),L.copy(k))}function Gt(k){Q.equals(k)===!1&&(o.viewport(k.x,k.y,k.z,k.w),Q.copy(k))}function mt(k,St){let gt=p.get(St);gt===void 0&&(gt=new WeakMap,p.set(St,gt));let zt=gt.get(k);zt===void 0&&(zt=o.getUniformBlockIndex(St,k.name),o.uniformBlockBinding(St,zt,zt),gt.set(k,zt))}function yt(k,St,gt){const Dt=p.get(St).get(k);m[Dt]!==gt&&(o.bindBufferBase(o.UNIFORM_BUFFER,Dt,gt),m[Dt]=gt)}function It(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),x={},v={},ft=null,vt={},_={},m={},E=new WeakMap,b=[],D=null,S=!1,y=null,A=null,P=null,w=null,I=null,O=null,M=null,R=new be(0,0,0),V=0,H=!1,W=null,Z=null,ct=null,X=null,tt=null,L.set(0,0,o.canvas.width,o.canvas.height),Q.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:At,disable:Ot,bindFramebuffer:Wt,drawBuffers:nt,useProgram:ht,setBlending:kt,setMaterial:ee,setFlipSided:ce,setCullFace:_t,setLineWidth:Oe,setPolygonOffset:Zt,setScissorTest:ne,activeTexture:me,bindTexture:Re,unbindTexture:j,compressedTexImage2D:ln,compressedTexImage3D:Ce,texImage2D:T,texImage3D:at,pixelStorei:bt,getParameter:Rt,updateUBOMapping:mt,uniformBlockBinding:yt,texStorage2D:ue,texStorage3D:z,texSubImage2D:ke,texSubImage3D:Ht,compressedTexSubImage2D:Pe,compressedTexSubImage3D:re,scissor:Pt,viewport:Gt,reset:It}}function v3(o,e,i,s,l,f,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new we,x=new WeakMap,v=new Set;let _;const E=new WeakMap,b=new Set,D=new FinalizationRegistry(z=>b.delete(z));let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(z,T){return S?new OffscreenCanvas(z,T):zu("canvas")}function A(z,T,at){let Rt=1;const bt=ue(z);if((bt.width>at||bt.height>at)&&(Rt=at/Math.max(bt.width,bt.height)),Rt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){const Pt=Math.floor(Rt*bt.width),Gt=Math.floor(Rt*bt.height);_===void 0&&(_=y(Pt,Gt));const mt=T?y(Pt,Gt):_;return mt.width=Pt,mt.height=Gt,mt.getContext("2d").drawImage(z,0,0,Pt,Gt),ge("WebGLRenderer: Texture has been resized from ("+bt.width+"x"+bt.height+") to ("+Pt+"x"+Gt+")."),mt}else return"data"in z&&ge("WebGLRenderer: Image in DataTexture is too big ("+bt.width+"x"+bt.height+")."),z;return z}function P(z){return z.generateMipmaps}function w(z){o.generateMipmap(z)}function I(z){return z.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?o.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(z,T,at,Rt,bt,Pt=!1){if(z!==null){if(o[z]!==void 0)return o[z];ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Gt;Rt&&(Gt=e.get("EXT_texture_norm16"),Gt||ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let mt=T;if(T===o.RED&&(at===o.FLOAT&&(mt=o.R32F),at===o.HALF_FLOAT&&(mt=o.R16F),at===o.UNSIGNED_BYTE&&(mt=o.R8),at===o.UNSIGNED_SHORT&&Gt&&(mt=Gt.R16_EXT),at===o.SHORT&&Gt&&(mt=Gt.R16_SNORM_EXT)),T===o.RED_INTEGER&&(at===o.UNSIGNED_BYTE&&(mt=o.R8UI),at===o.UNSIGNED_SHORT&&(mt=o.R16UI),at===o.UNSIGNED_INT&&(mt=o.R32UI),at===o.BYTE&&(mt=o.R8I),at===o.SHORT&&(mt=o.R16I),at===o.INT&&(mt=o.R32I)),T===o.RG&&(at===o.FLOAT&&(mt=o.RG32F),at===o.HALF_FLOAT&&(mt=o.RG16F),at===o.UNSIGNED_BYTE&&(mt=o.RG8),at===o.UNSIGNED_SHORT&&Gt&&(mt=Gt.RG16_EXT),at===o.SHORT&&Gt&&(mt=Gt.RG16_SNORM_EXT)),T===o.RG_INTEGER&&(at===o.UNSIGNED_BYTE&&(mt=o.RG8UI),at===o.UNSIGNED_SHORT&&(mt=o.RG16UI),at===o.UNSIGNED_INT&&(mt=o.RG32UI),at===o.BYTE&&(mt=o.RG8I),at===o.SHORT&&(mt=o.RG16I),at===o.INT&&(mt=o.RG32I)),T===o.RGB_INTEGER&&(at===o.UNSIGNED_BYTE&&(mt=o.RGB8UI),at===o.UNSIGNED_SHORT&&(mt=o.RGB16UI),at===o.UNSIGNED_INT&&(mt=o.RGB32UI),at===o.BYTE&&(mt=o.RGB8I),at===o.SHORT&&(mt=o.RGB16I),at===o.INT&&(mt=o.RGB32I)),T===o.RGBA_INTEGER&&(at===o.UNSIGNED_BYTE&&(mt=o.RGBA8UI),at===o.UNSIGNED_SHORT&&(mt=o.RGBA16UI),at===o.UNSIGNED_INT&&(mt=o.RGBA32UI),at===o.BYTE&&(mt=o.RGBA8I),at===o.SHORT&&(mt=o.RGBA16I),at===o.INT&&(mt=o.RGBA32I)),T===o.RGB&&(at===o.UNSIGNED_SHORT&&Gt&&(mt=Gt.RGB16_EXT),at===o.SHORT&&Gt&&(mt=Gt.RGB16_SNORM_EXT),at===o.UNSIGNED_INT_5_9_9_9_REV&&(mt=o.RGB9_E5),at===o.UNSIGNED_INT_10F_11F_11F_REV&&(mt=o.R11F_G11F_B10F)),T===o.RGBA){const yt=Pt?Iu:Fe.getTransfer(bt);at===o.FLOAT&&(mt=o.RGBA32F),at===o.HALF_FLOAT&&(mt=o.RGBA16F),at===o.UNSIGNED_BYTE&&(mt=yt===$e?o.SRGB8_ALPHA8:o.RGBA8),at===o.UNSIGNED_SHORT&&Gt&&(mt=Gt.RGBA16_EXT),at===o.SHORT&&Gt&&(mt=Gt.RGBA16_SNORM_EXT),at===o.UNSIGNED_SHORT_4_4_4_4&&(mt=o.RGBA4),at===o.UNSIGNED_SHORT_5_5_5_1&&(mt=o.RGB5_A1)}return(mt===o.R16F||mt===o.R32F||mt===o.RG16F||mt===o.RG32F||mt===o.RGBA16F||mt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),mt}function M(z,T){let at;return z?T===null||T===ga||T===go?at=o.DEPTH24_STENCIL8:T===da?at=o.DEPTH32F_STENCIL8:T===Rl&&(at=o.DEPTH24_STENCIL8,ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ga||T===go?at=o.DEPTH_COMPONENT24:T===da?at=o.DEPTH_COMPONENT32F:T===Rl&&(at=o.DEPTH_COMPONENT16),at}function R(z,T){return P(z)===!0||z.isFramebufferTexture&&z.minFilter!==Xn&&z.minFilter!==li?Math.log2(Math.max(T.width,T.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?T.mipmaps.length:1}function V(z){const T=new WeakRef(z);s.get(z).__ref=T,b.add(T),D.register(z,T,T)}function H(z){const T=s.get(z).__ref;T!==void 0&&(b.delete(T),D.unregister(T))}function W(z){ct(z.target)}function Z(z){X(z.target)}function ct(z){z.removeEventListener("dispose",W),H(z),B(z),z.isVideoTexture&&x.delete(z),z.isHTMLTexture&&v.delete(z)}function X(z){z.removeEventListener("dispose",Z),H(z),ut(z)}function tt(){for(const z of b){const T=z.deref();T!==void 0&&(T.isRenderTarget===!0?X(T):ct(T))}b.clear(),v.clear()}function B(z){const T=s.get(z);if(T.__webglInit===void 0)return;const at=z.source,Rt=E.get(at);if(Rt){const bt=Rt[T.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&G(z),Object.keys(Rt).length===0&&E.delete(at)}s.remove(z)}function G(z){const T=s.get(z);o.deleteTexture(T.__webglTexture);const at=z.source,Rt=E.get(at);delete Rt[T.__cacheKey],d.memory.textures--}function ut(z){const T=s.get(z);T.__depthDisposeCallback&&T.__depthDisposeCallback();const at=z.depthTexture;if(at&&at.renderTarget===z&&ct(at),z.isWebGLCubeRenderTarget)for(let bt=0;bt<6;bt++){if(Array.isArray(T.__webglFramebuffer[bt]))for(let Pt=0;Pt<T.__webglFramebuffer[bt].length;Pt++)o.deleteFramebuffer(T.__webglFramebuffer[bt][Pt]);else o.deleteFramebuffer(T.__webglFramebuffer[bt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[bt])}else{if(Array.isArray(T.__webglFramebuffer))for(let bt=0;bt<T.__webglFramebuffer.length;bt++)o.deleteFramebuffer(T.__webglFramebuffer[bt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let bt=0;bt<T.__webglColorRenderbuffer.length;bt++)T.__webglColorRenderbuffer[bt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[bt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Rt=z.textures;for(let bt=0,Pt=Rt.length;bt<Pt;bt++){const Gt=s.get(Rt[bt]);Gt.__webglTexture&&(o.deleteTexture(Gt.__webglTexture),d.memory.textures--),s.remove(Rt[bt])}s.remove(z)}let et=0;function ft(){et=0}function vt(){return et}function Ft(z){et=z}function se(){const z=et;return z>=l.maxTextures&&ge("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+l.maxTextures),et+=1,z}function L(z){const T=[];return T.push(z.wrapS),T.push(z.wrapT),T.push(z.wrapR||0),T.push(z.magFilter),T.push(z.minFilter),T.push(z.anisotropy),T.push(z.internalFormat),T.push(z.format),T.push(z.type),T.push(z.generateMipmaps),T.push(z.mipmapsAutoUpdate),T.push(z.premultiplyAlpha),T.push(z.flipY),T.push(z.unpackAlignment),T.push(z.colorSpace),T.join()}function Q(z,T){const at=s.get(z);if(z.isVideoTexture&&Pe(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&at.__version!==z.version){const Rt=z.image;if(Rt===null)ge("WebGLRenderer: Texture marked for update but no image data found.");else if(Rt.complete===!1)ge("WebGLRenderer: Texture marked for update but image is incomplete");else{ee(at,z,T);return}}else z.isExternalTexture&&(at.__webglTexture=z.sourceTexture?z.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,at.__webglTexture,o.TEXTURE0+T)}function xt(z,T){const at=s.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&at.__version!==z.version){ee(at,z,T);return}else z.isExternalTexture&&(at.__webglTexture=z.sourceTexture?z.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,at.__webglTexture,o.TEXTURE0+T)}function Tt(z,T){const at=s.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&at.__version!==z.version){ee(at,z,T);return}i.bindTexture(o.TEXTURE_3D,at.__webglTexture,o.TEXTURE0+T)}function At(z,T){const at=s.get(z);if(z.version>0&&at.__version!==z.version){ce(at,z,T);return}i.bindTexture(o.TEXTURE_CUBE_MAP,at.__webglTexture,o.TEXTURE0+T)}const Ot={[cp]:o.REPEAT,[Ha]:o.CLAMP_TO_EDGE,[up]:o.MIRRORED_REPEAT},Wt={[Xn]:o.NEAREST,[PE]:o.NEAREST_MIPMAP_NEAREST,[nu]:o.NEAREST_MIPMAP_LINEAR,[li]:o.LINEAR,[Ah]:o.LINEAR_MIPMAP_NEAREST,[As]:o.LINEAR_MIPMAP_LINEAR},nt={[FE]:o.NEVER,[cS]:o.ALWAYS,[HE]:o.LESS,[oS]:o.LEQUAL,[GE]:o.EQUAL,[lS]:o.GEQUAL,[VE]:o.GREATER,[kE]:o.NOTEQUAL};function ht(z,T){if(T.type===da&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===li||T.magFilter===Ah||T.magFilter===nu||T.magFilter===As||T.minFilter===li||T.minFilter===Ah||T.minFilter===nu||T.minFilter===As)&&ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(z,o.TEXTURE_WRAP_S,Ot[T.wrapS]),o.texParameteri(z,o.TEXTURE_WRAP_T,Ot[T.wrapT]),(z===o.TEXTURE_3D||z===o.TEXTURE_2D_ARRAY)&&o.texParameteri(z,o.TEXTURE_WRAP_R,Ot[T.wrapR]),o.texParameteri(z,o.TEXTURE_MAG_FILTER,Wt[T.magFilter]),o.texParameteri(z,o.TEXTURE_MIN_FILTER,Wt[T.minFilter]),T.compareFunction&&(o.texParameteri(z,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(z,o.TEXTURE_COMPARE_FUNC,nt[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Xn||T.minFilter!==nu&&T.minFilter!==As||T.type===da&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const at=e.get("EXT_texture_filter_anisotropic");o.texParameterf(z,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function wt(z,T){let at=!1;z.__webglInit===void 0&&(z.__webglInit=!0,T.addEventListener("dispose",W),V(T));const Rt=T.source;let bt=E.get(Rt);bt===void 0&&(bt={},E.set(Rt,bt));const Pt=L(T);if(Pt!==z.__cacheKey){bt[Pt]===void 0&&(bt[Pt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,at=!0),bt[Pt].usedTimes++;const Gt=bt[z.__cacheKey];Gt!==void 0&&(bt[z.__cacheKey].usedTimes--,Gt.usedTimes===0&&G(T)),z.__cacheKey=Pt,z.__webglTexture=bt[Pt].texture}return at}function Nt(z,T,at){return Math.floor(Math.floor(z/at)/T)}function kt(z,T,at,Rt){const Pt=z.updateRanges;if(Pt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,at,Rt,T.data);else{Pt.sort((k,St)=>k.start-St.start);let Gt=0;for(let k=1;k<Pt.length;k++){const St=Pt[Gt],gt=Pt[k],zt=St.start+St.count,Dt=Nt(gt.start,T.width,4),Bt=Nt(St.start,T.width,4);gt.start<=zt+1&&Dt===Bt&&Nt(gt.start+gt.count-1,T.width,4)===Dt?St.count=Math.max(St.count,gt.start+gt.count-St.start):(++Gt,Pt[Gt]=gt)}Pt.length=Gt+1;const mt=i.getParameter(o.UNPACK_ROW_LENGTH),yt=i.getParameter(o.UNPACK_SKIP_PIXELS),It=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let k=0,St=Pt.length;k<St;k++){const gt=Pt[k],zt=Math.floor(gt.start/4),Dt=Math.ceil(gt.count/4),Bt=zt%T.width,oe=Math.floor(zt/T.width),fe=Dt,Ct=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Bt),i.pixelStorei(o.UNPACK_SKIP_ROWS,oe),i.texSubImage2D(o.TEXTURE_2D,0,Bt,oe,fe,Ct,at,Rt,T.data)}z.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,mt),i.pixelStorei(o.UNPACK_SKIP_PIXELS,yt),i.pixelStorei(o.UNPACK_SKIP_ROWS,It)}}function ee(z,T,at){let Rt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Rt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Rt=o.TEXTURE_3D);const bt=wt(z,T),Pt=T.source;i.bindTexture(Rt,z.__webglTexture,o.TEXTURE0+at);const Gt=s.get(Pt);if(Pt.version!==Gt.__version||bt===!0){if(i.activeTexture(o.TEXTURE0+at),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Ct=Fe.getPrimaries(Fe.workingColorSpace),Jt=T.colorSpace===Ts?null:Fe.getPrimaries(T.colorSpace),xe=T.colorSpace===Ts||Ct===Jt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe)}i.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment);let yt=A(T.image,!1,l.maxTextureSize);yt=re(T,yt);const It=f.convert(T.format,T.colorSpace),k=f.convert(T.type);let St=O(T.internalFormat,It,k,T.normalized,T.colorSpace,T.isVideoTexture);ht(Rt,T);let gt;const zt=T.mipmaps,Dt=T.isVideoTexture!==!0,Bt=Gt.__version===void 0||bt===!0,oe=Pt.dataReady,fe=R(T,yt);if(T.isDepthTexture)St=M(T.format===ws,T.type),Bt&&(Dt?i.texStorage2D(o.TEXTURE_2D,1,St,yt.width,yt.height):i.texImage2D(o.TEXTURE_2D,0,St,yt.width,yt.height,0,It,k,null));else if(T.isDataTexture)if(zt.length>0){Dt&&Bt&&i.texStorage2D(o.TEXTURE_2D,fe,St,zt[0].width,zt[0].height);for(let Ct=0,Jt=zt.length;Ct<Jt;Ct++)gt=zt[Ct],Dt?oe&&i.texSubImage2D(o.TEXTURE_2D,Ct,0,0,gt.width,gt.height,It,k,gt.data):i.texImage2D(o.TEXTURE_2D,Ct,St,gt.width,gt.height,0,It,k,gt.data);T.generateMipmaps=!1}else Dt?(Bt&&i.texStorage2D(o.TEXTURE_2D,fe,St,yt.width,yt.height),oe&&kt(T,yt,It,k)):i.texImage2D(o.TEXTURE_2D,0,St,yt.width,yt.height,0,It,k,yt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Dt&&Bt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,fe,St,zt[0].width,zt[0].height,yt.depth);for(let Ct=0,Jt=zt.length;Ct<Jt;Ct++)if(gt=zt[Ct],T.format!==ha)if(It!==null)if(Dt){if(oe)if(T.layerUpdates.size>0){const xe=mx(gt.width,gt.height,T.format,T.type);for(const Yt of T.layerUpdates){const We=gt.data.subarray(Yt*xe/gt.data.BYTES_PER_ELEMENT,(Yt+1)*xe/gt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Ct,0,0,Yt,gt.width,gt.height,1,It,We)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Ct,0,0,0,gt.width,gt.height,yt.depth,It,gt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Ct,St,gt.width,gt.height,yt.depth,0,gt.data,0,0);else ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?oe&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Ct,0,0,0,gt.width,gt.height,yt.depth,It,k,gt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Ct,St,gt.width,gt.height,yt.depth,0,It,k,gt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Dt&&Bt&&i.texStorage2D(o.TEXTURE_2D,fe,St,zt[0].width,zt[0].height);for(let Ct=0,Jt=zt.length;Ct<Jt;Ct++)gt=zt[Ct],T.format!==ha?It!==null?Dt?oe&&i.compressedTexSubImage2D(o.TEXTURE_2D,Ct,0,0,gt.width,gt.height,It,gt.data):i.compressedTexImage2D(o.TEXTURE_2D,Ct,St,gt.width,gt.height,0,gt.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?oe&&i.texSubImage2D(o.TEXTURE_2D,Ct,0,0,gt.width,gt.height,It,k,gt.data):i.texImage2D(o.TEXTURE_2D,Ct,St,gt.width,gt.height,0,It,k,gt.data)}else if(T.isDataArrayTexture)if(Dt){if(Bt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,fe,St,yt.width,yt.height,yt.depth),oe)if(T.layerUpdates.size>0){const Ct=mx(yt.width,yt.height,T.format,T.type);for(const Jt of T.layerUpdates){const xe=yt.data.subarray(Jt*Ct/yt.data.BYTES_PER_ELEMENT,(Jt+1)*Ct/yt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Jt,yt.width,yt.height,1,It,k,xe)}T.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,It,k,yt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,St,yt.width,yt.height,yt.depth,0,It,k,yt.data);else if(T.isData3DTexture)Dt?(Bt&&i.texStorage3D(o.TEXTURE_3D,fe,St,yt.width,yt.height,yt.depth),oe&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,It,k,yt.data)):i.texImage3D(o.TEXTURE_3D,0,St,yt.width,yt.height,yt.depth,0,It,k,yt.data);else if(T.isFramebufferTexture){if(Bt)if(Dt)i.texStorage2D(o.TEXTURE_2D,fe,St,yt.width,yt.height);else{let Ct=yt.width,Jt=yt.height;for(let xe=0;xe<fe;xe++)i.texImage2D(o.TEXTURE_2D,xe,St,Ct,Jt,0,It,k,null),Ct>>=1,Jt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in o){const Ct=o.canvas;if(Ct.hasAttribute("layoutsubtree")||Ct.setAttribute("layoutsubtree","true"),yt.parentNode!==Ct){Ct.appendChild(yt),v.add(T),Ct.onpaint=Jt=>{const xe=Jt.changedElements;for(const Yt of v)xe.includes(Yt.image)&&(Yt.needsUpdate=!0)},Ct.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,yt);else{const xe=o.RGBA,Yt=o.RGBA,We=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,xe,Yt,We,yt)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(zt.length>0){if(Dt&&Bt){const Ct=ue(zt[0]);i.texStorage2D(o.TEXTURE_2D,fe,St,Ct.width,Ct.height)}for(let Ct=0,Jt=zt.length;Ct<Jt;Ct++)gt=zt[Ct],Dt?oe&&i.texSubImage2D(o.TEXTURE_2D,Ct,0,0,It,k,gt):i.texImage2D(o.TEXTURE_2D,Ct,St,It,k,gt);T.generateMipmaps=!1}else if(Dt){if(Bt){const Ct=ue(yt);i.texStorage2D(o.TEXTURE_2D,fe,St,Ct.width,Ct.height)}oe&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,It,k,yt)}else i.texImage2D(o.TEXTURE_2D,0,St,It,k,yt);P(T)&&T.mipmapsAutoUpdate===!0&&w(Rt),Gt.__version=Pt.version,T.onUpdate&&T.onUpdate(T)}z.__version=T.version}function ce(z,T,at){if(T.image.length!==6)return;const Rt=wt(z,T),bt=T.source;i.bindTexture(o.TEXTURE_CUBE_MAP,z.__webglTexture,o.TEXTURE0+at);const Pt=s.get(bt);if(bt.version!==Pt.__version||Rt===!0){i.activeTexture(o.TEXTURE0+at);const Gt=Fe.getPrimaries(Fe.workingColorSpace),mt=T.colorSpace===Ts?null:Fe.getPrimaries(T.colorSpace),yt=T.colorSpace===Ts||Gt===mt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const It=T.isCompressedTexture||T.image[0].isCompressedTexture,k=T.image[0]&&T.image[0].isDataTexture,St=[];for(let Yt=0;Yt<6;Yt++)!It&&!k?St[Yt]=A(T.image[Yt],!0,l.maxCubemapSize):St[Yt]=k?T.image[Yt].image:T.image[Yt],St[Yt]=re(T,St[Yt]);const gt=St[0],zt=f.convert(T.format,T.colorSpace),Dt=f.convert(T.type);let Bt=O(T.internalFormat,zt,Dt,T.normalized,T.colorSpace);const oe=T.isVideoTexture!==!0,fe=Pt.__version===void 0||Rt===!0,Ct=bt.dataReady;let Jt=R(T,gt);ht(o.TEXTURE_CUBE_MAP,T);let xe;if(T.isDepthTexture){if(Bt=M(T.format===ws,T.type),fe)if(oe)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Bt,gt.width,gt.height);else for(let Yt=0;Yt<6;Yt++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,Bt,gt.width,gt.height,0,zt,Dt,null)}else if(It){oe&&fe&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Jt,Bt,gt.width,gt.height);for(let Yt=0;Yt<6;Yt++){xe=St[Yt].mipmaps;for(let We=0;We<xe.length;We++){const un=xe[We];T.format!==ha?zt!==null?oe?Ct&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,We,0,0,un.width,un.height,zt,un.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,We,Bt,un.width,un.height,0,un.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?Ct&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,We,0,0,un.width,un.height,zt,Dt,un.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,We,Bt,un.width,un.height,0,zt,Dt,un.data)}}}else{if(xe=T.mipmaps,oe&&fe){xe.length>0&&Jt++;const Yt=ue(St[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Jt,Bt,Yt.width,Yt.height)}for(let Yt=0;Yt<6;Yt++)if(k){oe?Ct&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,0,0,St[Yt].width,St[Yt].height,zt,Dt,St[Yt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,Bt,St[Yt].width,St[Yt].height,0,zt,Dt,St[Yt].data);for(let We=0;We<xe.length;We++){const fi=xe[We].image[Yt].image;oe?Ct&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,We+1,0,0,fi.width,fi.height,zt,Dt,fi.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,We+1,Bt,fi.width,fi.height,0,zt,Dt,fi.data)}}else{oe?Ct&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,0,0,zt,Dt,St[Yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,Bt,zt,Dt,St[Yt]);for(let We=0;We<xe.length;We++){const un=xe[We];oe?Ct&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,We+1,0,0,zt,Dt,un.image[Yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,We+1,Bt,zt,Dt,un.image[Yt])}}}P(T)&&T.mipmapsAutoUpdate===!0&&w(o.TEXTURE_CUBE_MAP),Pt.__version=bt.version,T.onUpdate&&T.onUpdate(T)}z.__version=T.version}function _t(z,T,at,Rt,bt,Pt){const Gt=f.convert(at.format,at.colorSpace),mt=f.convert(at.type),yt=O(at.internalFormat,Gt,mt,at.normalized,at.colorSpace),It=s.get(T),k=s.get(at);if(k.__renderTarget=T,!It.__hasExternalTextures){const St=Math.max(1,T.width>>Pt),gt=Math.max(1,T.height>>Pt);bt===o.TEXTURE_3D||bt===o.TEXTURE_2D_ARRAY?i.texImage3D(bt,Pt,yt,St,gt,T.depth,0,Gt,mt,null):i.texImage2D(bt,Pt,yt,St,gt,0,Gt,mt,null)}i.bindFramebuffer(o.FRAMEBUFFER,z),Ht(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Rt,bt,k.__webglTexture,0,ke(T)):(bt===o.TEXTURE_2D||bt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Rt,bt,k.__webglTexture,Pt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Oe(z,T,at){if(o.bindRenderbuffer(o.RENDERBUFFER,z),T.depthBuffer){const Rt=T.depthTexture,bt=Rt&&Rt.isDepthTexture?Rt.type:null,Pt=M(T.stencilBuffer,bt),Gt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Ht(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ke(T),Pt,T.width,T.height):at?o.renderbufferStorageMultisample(o.RENDERBUFFER,ke(T),Pt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,Pt,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Gt,o.RENDERBUFFER,z)}else{const Rt=T.textures;for(let bt=0;bt<Rt.length;bt++){const Pt=Rt[bt],Gt=f.convert(Pt.format,Pt.colorSpace),mt=f.convert(Pt.type),yt=O(Pt.internalFormat,Gt,mt,Pt.normalized,Pt.colorSpace);Ht(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ke(T),yt,T.width,T.height):at?o.renderbufferStorageMultisample(o.RENDERBUFFER,ke(T),yt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,yt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Zt(z,T,at){const Rt=T.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,z),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const bt=s.get(T.depthTexture);bt.__renderTarget=T;const Pt=Rt?T.depthTexture.image[0]:T.depthTexture.image;(!bt.__webglTexture||Pt.width!==T.width||Pt.height!==T.height)&&(Pt.width=T.width,Pt.height=T.height,T.depthTexture.needsUpdate=!0),Rt?At(T.depthTexture,0):Q(T.depthTexture,0);const Gt=bt.__webglTexture,mt=ke(T),yt=Rt?o.TEXTURE_CUBE_MAP_POSITIVE_X+at:o.TEXTURE_2D,It=T.depthTexture.format===ws?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(T.depthTexture.format===Rs)Ht(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,It,yt,Gt,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,It,yt,Gt,0);else if(T.depthTexture.format===ws)Ht(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,It,yt,Gt,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,It,yt,Gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(z){const T=s.get(z),at=z.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==z.depthTexture){const Rt=z.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Rt){const bt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Rt.removeEventListener("dispose",bt)};Rt.addEventListener("dispose",bt),T.__depthDisposeCallback=bt}T.__boundDepthTexture=Rt}if(z.depthTexture&&!T.__autoAllocateDepthBuffer)if(at)for(let Rt=0;Rt<6;Rt++)Zt(T.__webglFramebuffer[Rt],z,Rt);else z.texture.mipmaps.length>0?Zt(T.__webglFramebuffer[0],z,0):Zt(T.__webglFramebuffer,z,0);else if(at){T.__webglDepthbuffer=[];for(let Rt=0;Rt<6;Rt++)if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[Rt]),T.__webglDepthbuffer[Rt]===void 0)T.__webglDepthbuffer[Rt]=o.createRenderbuffer(),Oe(T.__webglDepthbuffer[Rt],z,!1);else{const bt=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Pt=T.__webglDepthbuffer[Rt];o.bindRenderbuffer(o.RENDERBUFFER,Pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,bt,o.RENDERBUFFER,Pt)}}else if(z.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),Oe(T.__webglDepthbuffer,z,!1);else{const bt=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Pt=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,bt,o.RENDERBUFFER,Pt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function me(z,T,at){const Rt=s.get(z);T!==void 0&&_t(Rt.__webglFramebuffer,z,z.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),at!==void 0&&ne(z)}function Re(z){const T=z.texture,at=s.get(z),Rt=s.get(T);z.addEventListener("dispose",Z),V(z);const bt=z.textures,Pt=z.isWebGLCubeRenderTarget===!0,Gt=bt.length>1;if(Gt||(Rt.__webglTexture===void 0&&(Rt.__webglTexture=o.createTexture()),Rt.__version=T.version,d.memory.textures++),Pt){at.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(T.mipmaps.length>0){at.__webglFramebuffer[mt]=[];for(let yt=0;yt<T.mipmaps.length;yt++)at.__webglFramebuffer[mt][yt]=o.createFramebuffer()}else at.__webglFramebuffer[mt]=o.createFramebuffer()}else{if(T.mipmaps.length>0){at.__webglFramebuffer=[];for(let mt=0;mt<T.mipmaps.length;mt++)at.__webglFramebuffer[mt]=o.createFramebuffer()}else at.__webglFramebuffer=o.createFramebuffer();if(Gt)for(let mt=0,yt=bt.length;mt<yt;mt++){const It=s.get(bt[mt]);It.__webglTexture===void 0&&(It.__webglTexture=o.createTexture(),d.memory.textures++)}if(z.samples>0&&Ht(z)===!1){at.__webglMultisampledFramebuffer=o.createFramebuffer(),at.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let mt=0;mt<bt.length;mt++){const yt=bt[mt];at.__webglColorRenderbuffer[mt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,at.__webglColorRenderbuffer[mt]);const It=f.convert(yt.format,yt.colorSpace),k=f.convert(yt.type),St=O(yt.internalFormat,It,k,yt.normalized,yt.colorSpace,z.isXRRenderTarget===!0),gt=ke(z);o.renderbufferStorageMultisample(o.RENDERBUFFER,gt,St,z.width,z.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+mt,o.RENDERBUFFER,at.__webglColorRenderbuffer[mt])}o.bindRenderbuffer(o.RENDERBUFFER,null),z.depthBuffer&&(at.__webglDepthRenderbuffer=o.createRenderbuffer(),Oe(at.__webglDepthRenderbuffer,z,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Pt){i.bindTexture(o.TEXTURE_CUBE_MAP,Rt.__webglTexture),ht(o.TEXTURE_CUBE_MAP,T);for(let mt=0;mt<6;mt++)if(T.mipmaps.length>0)for(let yt=0;yt<T.mipmaps.length;yt++)_t(at.__webglFramebuffer[mt][yt],z,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,yt);else _t(at.__webglFramebuffer[mt],z,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);P(T)?w(o.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}else if(Gt){for(let mt=0,yt=bt.length;mt<yt;mt++){const It=bt[mt],k=s.get(It);let St=o.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(St=z.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(St,k.__webglTexture),ht(St,It),_t(at.__webglFramebuffer,z,It,o.COLOR_ATTACHMENT0+mt,St,0),P(It)&&w(St)}i.unbindTexture()}else{let mt=o.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(mt=z.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(mt,Rt.__webglTexture),ht(mt,T),T.mipmaps.length>0)for(let yt=0;yt<T.mipmaps.length;yt++)_t(at.__webglFramebuffer[yt],z,T,o.COLOR_ATTACHMENT0,mt,yt);else _t(at.__webglFramebuffer,z,T,o.COLOR_ATTACHMENT0,mt,0);P(T)?w(mt):T.mipmaps.length>0&&o.texParameteri(mt,o.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}z.depthBuffer&&ne(z)}function j(z){const T=z.textures;for(let at=0,Rt=T.length;at<Rt;at++){const bt=T[at];if(P(bt)&&bt.mipmapsAutoUpdate===!0){const Pt=I(z),Gt=s.get(bt).__webglTexture;i.bindTexture(Pt,Gt),w(Pt),i.unbindTexture()}}}const ln=[];function Ce(z){if(z.samples>0){if(Ht(z)===!1){const T=z.textures,at=z.width,Rt=z.height;let bt=o.COLOR_BUFFER_BIT;const Pt=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Gt=s.get(z),mt=T.length>1;if(mt)for(let It=0;It<T.length;It++)i.bindFramebuffer(o.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Gt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let It=0;It<T.length;It++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(bt|=o.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(bt|=o.STENCIL_BUFFER_BIT)),mt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Gt.__webglColorRenderbuffer[It]);const k=s.get(T[It]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,k,0)}o.blitFramebuffer(0,0,at,Rt,0,0,at,Rt,bt,o.NEAREST),m===!0&&(ln.length=0,ln.push(o.COLOR_ATTACHMENT0+It),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&ln.push(Pt),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ln))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),mt)for(let It=0;It<T.length;It++){i.bindFramebuffer(o.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.RENDERBUFFER,Gt.__webglColorRenderbuffer[It]);const k=s.get(T[It]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Gt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.TEXTURE_2D,k,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&m){const T=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function ke(z){return Math.min(l.maxSamples,z.samples)}function Ht(z){const T=s.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Pe(z){const T=d.render.frame;x.get(z)!==T&&(x.set(z,T),z.update())}function re(z,T){const at=z.colorSpace,Rt=z.format,bt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||at!==Pu&&at!==Ts&&(Fe.getTransfer(at)===$e?(Rt!==ha||bt!==Ei)&&ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",at)),T}function ue(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(p.width=z.naturalWidth||z.width,p.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(p.width=z.displayWidth,p.height=z.displayHeight):(p.width=z.width,p.height=z.height),p}this.allocateTextureUnit=se,this.resetTextureUnits=ft,this.getTextureUnits=vt,this.setTextureUnits=Ft,this.setTexture2D=Q,this.setTexture2DArray=xt,this.setTexture3D=Tt,this.setTextureCube=At,this.rebindTextures=me,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Ht,this.dispose=tt}function _3(o,e){function i(s,l=Ts){let f;const d=Fe.getTransfer(l);if(s===Ei)return o.UNSIGNED_BYTE;if(s===Kp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Qp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===nS)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===iS)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===tS)return o.BYTE;if(s===eS)return o.SHORT;if(s===Rl)return o.UNSIGNED_SHORT;if(s===Zp)return o.INT;if(s===ga)return o.UNSIGNED_INT;if(s===da)return o.FLOAT;if(s===va)return o.HALF_FLOAT;if(s===aS)return o.ALPHA;if(s===sS)return o.RGB;if(s===ha)return o.RGBA;if(s===Rs)return o.DEPTH_COMPONENT;if(s===ws)return o.DEPTH_STENCIL;if(s===rS)return o.RED;if(s===Jp)return o.RED_INTEGER;if(s===ar)return o.RG;if(s===$p)return o.RG_INTEGER;if(s===tm)return o.RGBA_INTEGER;if(s===wu||s===Ru||s===Cu||s===Nu)if(d===$e)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===wu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Ru)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Cu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Nu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===wu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Ru)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Cu)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Nu)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===fp||s===dp||s===hp||s===pp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===fp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===dp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===hp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===pp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===mp||s===gp||s===vp||s===_p||s===xp||s===Uu||s===Sp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===mp||s===gp)return d===$e?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===vp)return d===$e?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC;if(s===_p)return f.COMPRESSED_R11_EAC;if(s===xp)return f.COMPRESSED_SIGNED_R11_EAC;if(s===Uu)return f.COMPRESSED_RG11_EAC;if(s===Sp)return f.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===yp||s===Mp||s===Ep||s===bp||s===Tp||s===Ap||s===wp||s===Rp||s===Cp||s===Np||s===Dp||s===Lp||s===Up||s===Op)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===yp)return d===$e?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Mp)return d===$e?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Ep)return d===$e?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===bp)return d===$e?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Tp)return d===$e?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Ap)return d===$e?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===wp)return d===$e?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Rp)return d===$e?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Cp)return d===$e?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Np)return d===$e?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Dp)return d===$e?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Lp)return d===$e?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Up)return d===$e?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Op)return d===$e?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Pp||s===Ip||s===zp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===Pp)return d===$e?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Ip)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===zp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Bp||s===Fp||s===Ou||s===Hp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===Bp)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Fp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Ou)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Hp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===go?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const x3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S3=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class y3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new _S(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new sr({vertexShader:x3,fragmentShader:S3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Te(new or(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class M3 extends rr{constructor(e,i){super();const s=this;let l=null,f=1,d=null,h="local-floor",m=1,p=null,x=null,v=null,_=null,E=null,b=null;const D=typeof XRWebGLBinding<"u",S=new y3,y={},A=i.getContextAttributes();let P=null,w=null;const I=[],O=[],M=new we;let R=null,V=null;const H=new Mi;H.viewport=new pn;const W=new Mi;W.viewport=new pn;const Z=[H,W],ct=new Lb;let X=null,tt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let Q=I[L];return Q===void 0&&(Q=new Ph,I[L]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(L){let Q=I[L];return Q===void 0&&(Q=new Ph,I[L]=Q),Q.getGripSpace()},this.getHand=function(L){let Q=I[L];return Q===void 0&&(Q=new Ph,I[L]=Q),Q.getHandSpace()};function B(L){const Q=O.indexOf(L.inputSource);if(Q===-1)return;const xt=I[Q];xt!==void 0&&(xt.update(L.inputSource,L.frame,p||d),xt.dispatchEvent({type:L.type,data:L.inputSource}))}function G(){l.removeEventListener("select",B),l.removeEventListener("selectstart",B),l.removeEventListener("selectend",B),l.removeEventListener("squeeze",B),l.removeEventListener("squeezestart",B),l.removeEventListener("squeezeend",B),l.removeEventListener("end",G),l.removeEventListener("inputsourceschange",ut);for(let L=0;L<I.length;L++){const Q=O[L];Q!==null&&(O[L]=null,I[L].disconnect(Q))}X=null,tt=null,S.reset();for(const L in y)delete y[L];if(e.setRenderTarget(P),E=null,_=null,v=null,l=null,w=null,se.stop(),s.isPresenting=!1,e.setPixelRatio(R),e.setSize(M.width,M.height,!1),V!==null){const L=V.camera;L.fov=V.fov,L.zoom=V.zoom,L.updateProjectionMatrix(),V=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){f=L,s.isPresenting===!0&&ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){h=L,s.isPresenting===!0&&ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||d},this.setReferenceSpace=function(L){p=L},this.getBaseLayer=function(){return _!==null?_:E},this.getBinding=function(){return v===null&&D&&(v=new XRWebGLBinding(l,i)),v},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(L){if(l=L,l!==null){if(P=e.getRenderTarget(),l.addEventListener("select",B),l.addEventListener("selectstart",B),l.addEventListener("selectend",B),l.addEventListener("squeeze",B),l.addEventListener("squeezestart",B),l.addEventListener("squeezeend",B),l.addEventListener("end",G),l.addEventListener("inputsourceschange",ut),A.xrCompatible!==!0&&await i.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(M),D&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Tt=null,At=null;A.depth&&(At=A.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,xt=A.stencil?ws:Rs,Tt=A.stencil?go:ga);const Ot={colorFormat:i.RGBA8,depthFormat:At,scaleFactor:f};v=this.getBinding(),_=v.createProjectionLayer(Ot),l.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),w=new ma(_.textureWidth,_.textureHeight,{format:ha,type:Ei,depthTexture:new vo(_.textureWidth,_.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const xt={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:f};E=new XRWebGLLayer(l,i,xt),l.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),w=new ma(E.framebufferWidth,E.framebufferHeight,{format:ha,type:Ei,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(m),p=null,d=await l.requestReferenceSpace(h),se.setContext(l),se.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function ut(L){for(let Q=0;Q<L.removed.length;Q++){const xt=L.removed[Q],Tt=O.indexOf(xt);Tt>=0&&(O[Tt]=null,I[Tt].disconnect(xt))}for(let Q=0;Q<L.added.length;Q++){const xt=L.added[Q];let Tt=O.indexOf(xt);if(Tt===-1){for(let Ot=0;Ot<I.length;Ot++)if(Ot>=O.length){O.push(xt),Tt=Ot;break}else if(O[Ot]===null){O[Ot]=xt,Tt=Ot;break}if(Tt===-1)break}const At=I[Tt];At&&At.connect(xt)}}function et(L,Q){Q===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(Q.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(l===null)return;let Q=L.near,xt=L.far;S.texture!==null&&(S.depthNear>0&&(Q=S.depthNear),S.depthFar>0&&(xt=S.depthFar)),ct.near=W.near=H.near=Q,ct.far=W.far=H.far=xt,(X!==ct.near||tt!==ct.far)&&(l.updateRenderState({depthNear:ct.near,depthFar:ct.far}),X=ct.near,tt=ct.far),ct.layers.mask=L.layers.mask|6,H.layers.mask=ct.layers.mask&-5,W.layers.mask=ct.layers.mask&-3;const Tt=L.parent,At=ct.cameras;et(ct,Tt);for(let Ot=0;Ot<At.length;Ot++)et(At[Ot],Tt);ct.projectionMatrix.copy(H.projectionMatrix),ct.projectionMatrixInverse.copy(H.projectionMatrixInverse),V===null&&L.isPerspectiveCamera&&(V={camera:L,fov:L.fov,zoom:L.zoom}),ft(L,ct,Tt)};function ft(L,Q,xt){xt===null?L.matrix.copy(Q.matrixWorld):(L.matrix.copy(xt.matrixWorld),L.matrix.invert(),L.matrix.multiply(Q.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(Q.projectionMatrix),L.projectionMatrixInverse.copy(Q.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=Vp*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return ct},this.getFoveation=function(){if(!(_===null&&E===null))return m},this.setFoveation=function(L){m=L,_!==null&&(_.fixedFoveation=L),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=L)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(ct)},this.getCameraTexture=function(L){return y[L]};let vt=null;function Ft(L,Q){if(x=Q.getViewerPose(p||d),b=Q,x!==null){const xt=x.views;E!==null&&(e.setRenderTargetFramebuffer(w,E.framebuffer),e.setRenderTarget(w));let Tt=!1;xt.length!==ct.cameras.length&&(ct.cameras.length=0,Tt=!0);for(let nt=0;nt<xt.length;nt++){const ht=xt[nt];let wt=null;if(E!==null)wt=E.getViewport(ht);else{const kt=v.getViewSubImage(_,ht);wt=kt.viewport,nt===0&&(e.setRenderTargetTextures(w,kt.colorTexture,kt.depthStencilTexture),e.setRenderTarget(w))}let Nt=Z[nt];Nt===void 0&&(Nt=new Mi,Nt.layers.enable(nt),Nt.viewport=new pn,Z[nt]=Nt),Nt.matrix.fromArray(ht.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(ht.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(wt.x,wt.y,wt.width,wt.height),nt===0&&(ct.matrix.copy(Nt.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale)),Tt===!0&&ct.cameras.push(Nt)}const At=l.enabledFeatures;if(At&&At.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&D){v=s.getBinding();const nt=v.getDepthInformation(xt[0]);nt&&nt.isValid&&nt.texture&&S.init(nt,l.renderState)}if(At&&At.includes("camera-access")&&D){e.state.unbindTexture(),v=s.getBinding();for(let nt=0;nt<xt.length;nt++){const ht=xt[nt].camera;if(ht){let wt=y[ht];wt||(wt=new _S,y[ht]=wt);const Nt=v.getCameraImage(ht);wt.sourceTexture=Nt}}}}for(let xt=0;xt<I.length;xt++){const Tt=O[xt],At=I[xt];Tt!==null&&At!==void 0&&At.update(Tt,Q,p||d)}vt&&vt(L,Q),Q.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Q}),b=null}const se=new ES;se.setAnimationLoop(Ft),this.setAnimationLoop=function(L){vt=L},this.dispose=function(){}}}const E3=new on,US=new _e;US.set(-1,0,0,0,1,0,0,0,1);function b3(o,e){function i(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function s(S,y){y.color.getRGB(S.fogColor.value,xS(o)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function l(S,y,A,P,w){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?f(S,y):y.isMeshLambertMaterial?(f(S,y),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(f(S,y),v(S,y)):y.isMeshPhongMaterial?(f(S,y),x(S,y),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(f(S,y),_(S,y),y.isMeshPhysicalMaterial&&E(S,y,w)):y.isMeshMatcapMaterial?(f(S,y),b(S,y)):y.isMeshDepthMaterial?f(S,y):y.isMeshDistanceMaterial?(f(S,y),D(S,y)):y.isMeshNormalMaterial?f(S,y):y.isLineBasicMaterial?(d(S,y),y.isLineDashedMaterial&&h(S,y)):y.isPointsMaterial?m(S,y,A,P):y.isSpriteMaterial?p(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function f(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,i(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,i(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===ci&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,i(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===ci&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,i(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,i(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const A=e.get(y),P=A.envMap,w=A.envMapRotation;P&&(S.envMap.value=P,S.envMapRotation.value.setFromMatrix4(E3.makeRotationFromEuler(w)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(US),S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,S.aoMapTransform))}function d(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,i(y.map,S.mapTransform))}function h(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function m(S,y,A,P){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*A,S.scale.value=P*.5,y.map&&(S.map.value=y.map,i(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function p(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,i(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function x(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function v(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function _(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function E(S,y,A){S.ior.value=y.ior,y.diffuseRoughness>0&&(S.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(S.diffuseRoughnessMap.value=y.diffuseRoughnessMap,i(y.diffuseRoughnessMap,S.diffuseRoughnessMapTransform))),y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ci&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.retroreflectivity>0&&(S.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,S.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=A.texture,S.transmissionSamplerSize.value.set(A.width,A.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,S.specularIntensityMapTransform))}function b(S,y){y.matcap&&(S.matcap.value=y.matcap)}function D(S,y){const A=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(A.matrixWorld),S.nearDistance.value=A.shadow.camera.near,S.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function T3(o,e,i,s){let l={},f={};function d(A,P){const w=P.program;s.uniformBlockBinding(A,w,l[A.id])}function h(A,P){let w=l[A.id];w===void 0&&(b(A),w=m(A),l[A.id]=w,A.addEventListener("dispose",S));const I=P.program;s.updateUBOMapping(A,I);const O=e.render.frame;f[A.id]!==O&&(p(A),f[A.id]=O)}function m(A){const P=o.createBuffer(),w=A.__size,I=A.usage;return o.bindBuffer(o.UNIFORM_BUFFER,P),o.bufferData(o.UNIFORM_BUFFER,w,I),o.bindBuffer(o.UNIFORM_BUFFER,null),P}function p(A){const P=l[A.id],w=A.uniforms,I=A.__cache;o.bindBuffer(o.UNIFORM_BUFFER,P);for(let O=0,M=w.length;O<M;O++){const R=w[O];if(Array.isArray(R))for(let V=0,H=R.length;V<H;V++)x(R[V],O,V,I);else x(R,O,0,I)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function x(A,P,w,I){if(_(A,P,w,I)===!0){const O=A.__offset,M=A.value;if(Array.isArray(M)){let R=0;for(let V=0;V<M.length;V++){const H=M[V],W=D(H,!0);v(H,A.__data,R),R+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else v(M,A.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,O,A.__data)}}function v(A,P,w){typeof A=="number"||typeof A=="boolean"?P[w]=A:A.isMatrix3?(P[w]=A.elements[0],P[w+1]=A.elements[1],P[w+2]=A.elements[2],P[w+3]=0,P[w+4]=A.elements[3],P[w+5]=A.elements[4],P[w+6]=A.elements[5],P[w+7]=0,P[w+8]=A.elements[6],P[w+9]=A.elements[7],P[w+10]=A.elements[8],P[w+11]=0):ArrayBuffer.isView(A)?P.set(A.subarray(0,P.length-w),w):A.toArray(P,w)}function _(A,P,w,I){const O=A.value,M=P+"_"+w;if(Array.isArray(O)){I[M]===void 0&&(I[M]=[]);const R=I[M];let V=!1;for(let H=0;H<O.length;H++)E(O[H],R,H)===!0&&(V=!0);return V}return E(O,I,M)}function E(A,P,w){if(P[w]===void 0)return typeof A=="number"||typeof A=="boolean"?P[w]=A:ArrayBuffer.isView(A)?P[w]=A.slice():P[w]=A.clone(),!0;{const I=P[w];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return P[w]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(I.equals(A)===!1)return I.copy(A),!0}}return!1}function b(A){const P=A.uniforms;let w=0;const I=16;for(let M=0,R=P.length;M<R;M++){const V=Array.isArray(P[M])?P[M]:[P[M]];for(let H=0,W=V.length;H<W;H++){const Z=V[H],ct=Array.isArray(Z.value)?Z.value:[Z.value],X=Array.isArray(P[M])||Array.isArray(Z.value);let tt=w;for(let G=0,ut=ct.length;G<ut;G++){const et=ct[G],ft=D(et,X),vt=w%I,Ft=vt%ft.boundary,se=vt+Ft;w+=Ft,se!==0&&I-se<ft.storage&&(w+=I-se),G===0&&(tt=w),w+=ft.storage}const B=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new B((w-tt)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=tt}}const O=w%I;return O>0&&(w+=I-O),A.__size=w,A.__cache={},this}function D(A,P){const w={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(w.boundary=4,w.storage=4):A.isVector2?(w.boundary=8,w.storage=8):A.isVector3||A.isColor?(w.boundary=16,w.storage=12):A.isVector4?(w.boundary=16,w.storage=16):A.isMatrix3?(w.boundary=16,w.storage=48):A.isMatrix4?(w.boundary=16,w.storage=64):A.isTexture?ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(w.boundary=16,w.storage=A.byteLength):ge("WebGLRenderer: Unsupported uniform value type.",A),P===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function S(A){const P=A.target;P.removeEventListener("dispose",S),o.deleteBuffer(l[P.id]),delete l[P.id],delete f[P.id]}function y(){for(const A in l)o.deleteBuffer(l[A]);l={},f={}}return{bind:d,update:h,dispose:y}}const A3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ca=null;function w3(){return ca===null&&(ca=new xb(A3,16,16,ar,va),ca.name="DFG_LUT",ca.minFilter=li,ca.magFilter=li,ca.wrapS=Ha,ca.wrapT=Ha,ca.generateMipmaps=!1,ca.needsUpdate=!0),ca}class mm{constructor(e={}){const{canvas:i=qE(),context:s=null,depth:l=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:_=!1,outputBufferType:E=Ei}=e;this.isWebGLRenderer=!0;let b;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=s.getContextAttributes().alpha}else b=d;const D=E,S=new Set([tm,$p,Jp]),y=new Set([Ei,ga,Rl,go,Kp,Qp]),A=new Uint32Array(4),P=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]};let I=null,O=null;const M=[],R=[];let V=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ga,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const H=this;let W=!1,Z=null,ct=null,X=null,tt=null;this._outputColorSpace=zi;let B=0,G=0,ut=null,et=-1,ft=null;const vt=new pn,Ft=new pn;let se=null;const L=new be(0);let Q=0,xt=i.width,Tt=i.height,At=1,Ot=null,Wt=null;const nt=new pn(0,0,xt,Tt),ht=new pn(0,0,xt,Tt);let wt=!1;const Nt=new Nl,kt=new om;let ee=!1,ce=!1;const _t=new on,Oe=new it,Zt=new pn,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let me=!1;function Re(){return ut===null?At:1}let j=s;function ln(N,q){return i.getContext(N,q)}let Ce,ke,Ht,Pe,re,ue,z,T,at,Rt,bt,Pt,Gt,mt,yt,It,k,St,gt,zt,Dt,Bt,oe;try{const N={alpha:!0,depth:l,stencil:f,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:x,failIfMajorPerformanceCaveat:v};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Yp}`),i.addEventListener("webglcontextlost",Jt,!1),i.addEventListener("webglcontextrestored",xe,!1),i.addEventListener("webglcontextcreationerror",Yt,!1),j===null){const q="webgl2";if(j=ln(q,N),j===null)throw ln(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}fe()}catch(N){throw i.removeEventListener("webglcontextlost",Jt,!1),i.removeEventListener("webglcontextrestored",xe,!1),i.removeEventListener("webglcontextcreationerror",Yt,!1),Xe("WebGLRenderer: "+N.message),N}function fe(){Ce=new Dw(j),Ce.init(),Dt=new _3(j,Ce),ke=new Sw(j,Ce,e,Dt),Ht=new g3(j,Ce),ke.reversedDepthBuffer&&_&&Ht.buffers.depth.setReversed(!0),ct=j.createFramebuffer(),X=j.createFramebuffer(),tt=j.createFramebuffer(),Pe=new Ow(j),re=new n3,ue=new v3(j,Ce,Ht,re,ke,Dt,Pe),z=new Nw(H),T=new Ib(j),Bt=new _w(j,T),at=new Lw(j,T,Pe,Bt),Rt=new Iw(j,at,T,Bt,Pe),St=new Pw(j,ke,ue),yt=new yw(re),bt=new e3(H,z,Ce,ke,Bt,yt),Pt=new b3(H,re),Gt=new a3,mt=new u3(Ce),k=new vw(H,z,Ht,Rt,b,m),It=new m3(H,Rt,ke),oe=new T3(j,Pe,ke,Ht),gt=new xw(j,Ce,Pe),zt=new Uw(j,Ce,Pe),Pe.programs=bt.programs,H.capabilities=ke,H.extensions=Ce,H.properties=re,H.renderLists=Gt,H.shadowMap=It,H.state=Ht,H.info=Pe}D!==Ei&&(V=new Bw(D,i.width,i.height,h,l,f));const Ct=new M3(H,j);this.xr=Ct,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){const N=Ce.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=Ce.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(N){N!==void 0&&(At=N,this.setSize(xt,Tt,!1))},this.getSize=function(N){return N.set(xt,Tt)},this.setSize=function(N,q,pt=!0){if(Ct.isPresenting){ge("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=N,Tt=q,i.width=Math.floor(N*At),i.height=Math.floor(q*At),pt===!0&&(i.style.width=N+"px",i.style.height=q+"px"),V!==null&&V.setSize(i.width,i.height),this.setViewport(0,0,N,q)},this.getDrawingBufferSize=function(N){return N.set(xt*At,Tt*At).floor()},this.setDrawingBufferSize=function(N,q,pt){xt=N,Tt=q,At=pt,i.width=Math.floor(N*pt),i.height=Math.floor(q*pt),this.setViewport(0,0,N,q)},this.setEffects=function(N){if(D===Ei){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let q=0;q<N.length;q++)if(N[q].isOutputPass===!0){ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(vt)},this.getViewport=function(N){return N.copy(nt)},this.setViewport=function(N,q,pt,rt){N.isVector4?nt.set(N.x,N.y,N.z,N.w):nt.set(N,q,pt,rt),Ht.viewport(vt.copy(nt).multiplyScalar(Re()).round())},this.getScissor=function(N){return N.copy(ht)},this.setScissor=function(N,q,pt,rt){N.isVector4?ht.set(N.x,N.y,N.z,N.w):ht.set(N,q,pt,rt),Ht.scissor(Ft.copy(ht).multiplyScalar(Re()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(N){Ht.setScissorTest(wt=N)},this.setOpaqueSort=function(N){Ot=N},this.setTransparentSort=function(N){Wt=N},this.getClearColor=function(N){return N.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(N=!0,q=!0,pt=!0){let rt=0;if(N){let ot=!1;if(ut!==null){const Lt=ut.texture.format;ot=S.has(Lt)}if(ot){const Lt=ut.texture.type,Qt=y.has(Lt),Ut=k.getClearColor(),Xt=k.getClearAlpha(),te=Ut.r,de=Ut.g,Se=Ut.b;Qt?(A[0]=te,A[1]=de,A[2]=Se,A[3]=Xt,j.clearBufferuiv(j.COLOR,0,A)):(P[0]=te,P[1]=de,P[2]=Se,P[3]=Xt,j.clearBufferiv(j.COLOR,0,P))}else rt|=j.COLOR_BUFFER_BIT}q&&(rt|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pt&&(rt|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt!==0&&j.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),Z=N},this.dispose=function(){i.removeEventListener("webglcontextlost",Jt,!1),i.removeEventListener("webglcontextrestored",xe,!1),i.removeEventListener("webglcontextcreationerror",Yt,!1),k.dispose(),Gt.dispose(),mt.dispose(),ue.dispose(),re.dispose(),z.dispose(),Rt.dispose(),at.dispose(),Bt.dispose(),oe.dispose(),bt.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",ka),Ct.removeEventListener("sessionend",Mo),xa.stop()};function Jt(N){N.preventDefault(),V_("WebGLRenderer: Context Lost."),W=!0}function xe(){V_("WebGLRenderer: Context Restored."),W=!1;const N=Pe.autoReset,q=It.enabled,pt=It.autoUpdate,rt=It.needsUpdate,ot=It.type;fe(),Pe.autoReset=N,It.enabled=q,It.autoUpdate=pt,It.needsUpdate=rt,It.type=ot}function Yt(N){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function We(N){const q=N.target;q.removeEventListener("dispose",We),un(q)}function un(N){fi(N),re.remove(N)}function fi(N){const q=re.get(N).programs;q!==void 0&&(q.forEach(function(pt){bt.releaseProgram(pt)}),N.isShaderMaterial&&bt.releaseShaderCache(N))}this.renderBufferDirect=function(N,q,pt,rt,ot,Lt){q===null&&(q=ne);const Qt=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Ut=Pl(N,q,pt,rt,ot);Ht.setMaterial(rt,Qt);let Xt=pt.index,te=1;if(rt.wireframe===!0){if(Xt=at.getWireframeAttribute(pt),Xt===void 0)return;te=2}const de=pt.drawRange,Se=pt.attributes.position;let Vt=de.start*te,Ne=(de.start+de.count)*te;Lt!==null&&(Vt=Math.max(Vt,Lt.start*te),Ne=Math.min(Ne,(Lt.start+Lt.count)*te)),Xt!==null?(Vt=Math.max(Vt,0),Ne=Math.min(Ne,Xt.count)):Se!=null&&(Vt=Math.max(Vt,0),Ne=Math.min(Ne,Se.count));const fn=Ne-Vt;if(fn<0||fn===1/0)return;Bt.setup(ot,rt,Ut,pt,Xt);let Ze,Be=gt;if(Xt!==null&&(Ze=T.get(Xt),Be=zt,Be.setIndex(Ze)),ot.isMesh)rt.wireframe===!0?(Ht.setLineWidth(rt.wireframeLinewidth*Re()),Be.setMode(j.LINES)):Be.setMode(j.TRIANGLES);else if(ot.isLine){let dn=rt.linewidth;dn===void 0&&(dn=1),Ht.setLineWidth(dn*Re()),ot.isLineSegments?Be.setMode(j.LINES):ot.isLineLoop?Be.setMode(j.LINE_LOOP):Be.setMode(j.LINE_STRIP)}else ot.isPoints?Be.setMode(j.POINTS):ot.isSprite&&Be.setMode(j.TRIANGLES);if(ot.isBatchedMesh)if(Ce.get("WEBGL_multi_draw"))Be.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{const dn=ot._multiDrawStarts,ie=ot._multiDrawCounts,Nn=ot._multiDrawCount,Ge=Xt?T.get(Xt).bytesPerElement:1,Sa=re.get(rt).currentProgram.getUniforms();for(let pe=0;pe<Nn;pe++)Sa.setValue(j,"_gl_DrawID",pe),Be.render(dn[pe]/Ge,ie[pe])}else if(ot.isInstancedMesh)Be.renderInstances(Vt,fn,ot.count);else if(pt.isInstancedBufferGeometry){const dn=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,ie=Math.min(pt.instanceCount,dn);Be.renderInstances(Vt,fn,ie)}else Be.render(Vt,fn)};function Cs(N,q,pt,rt){Z!==null&&N.isNodeMaterial&&Z.setObject(rt,N),ee===!0&&yt.setState(N,pt,!1),N.transparent===!0&&N.side===Fa&&N.forceSinglePass===!1?(N.side=ci,N.needsUpdate=!0,Wa(N,q,rt),N.side=ir,N.needsUpdate=!0,Wa(N,q,rt),N.side=Fa):Wa(N,q,rt)}this.compile=function(N,q,pt=null){pt===null&&(pt=N),Z!==null&&Z.renderStart(N,q,pt),O=mt.get(pt),O.init(q),R.push(O),pt.traverseVisible(function(ot){ot.isLight&&ot.layers.test(q.layers)&&(O.pushLight(ot),ot.castShadow&&O.pushShadow(ot))}),N!==pt&&N.traverseVisible(function(ot){ot.isLight&&ot.layers.test(q.layers)&&(O.pushLight(ot),ot.castShadow&&O.pushShadow(ot))}),O.setupLights(),Z!==null&&Z.updateLights(O.state.lightsArray),ce=this.localClippingEnabled,ee=yt.init(this.clippingPlanes,ce),ee===!0&&yt.setGlobalState(this.clippingPlanes,q),Z!==null&&It.render(O.state.shadowsArray,pt,q);const rt=new Set;return N.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;const Lt=ot.material;if(Lt)if(Array.isArray(Lt))for(let Qt=0;Qt<Lt.length;Qt++){const Ut=Lt[Qt];Cs(Ut,pt,q,ot),rt.add(Ut)}else Cs(Lt,pt,q,ot),rt.add(Lt)}),O=R.pop(),Z!==null&&Z.renderEnd(),rt},this.compileAsync=function(N,q,pt=null){const rt=this.compile(N,q,pt);return new Promise(ot=>{function Lt(){if(rt.forEach(function(Qt){const Xt=re.get(Qt).currentProgram;(Xt===void 0||Xt.isReady())&&rt.delete(Qt)}),rt.size===0){ot(N);return}setTimeout(Lt,10)}Ce.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let Bi=null;function lr(N){Bi&&Bi(N)}function ka(){xa.stop()}function Mo(){xa.start()}const xa=new ES;xa.setAnimationLoop(lr),typeof self<"u"&&xa.setContext(self),this.setAnimationLoop=function(N){Bi=N,Ct.setAnimationLoop(N),N===null?xa.stop():xa.start()},Ct.addEventListener("sessionstart",ka),Ct.addEventListener("sessionend",Mo),this.render=function(N,q){if(q!==void 0&&q.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;Z!==null&&Z.renderStart(N,q);const pt=Ct.enabled===!0&&Ct.isPresenting===!0,rt=V!==null&&(ut===null||pt)&&V.begin(H,ut);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(V===null||V.isCompositing()===!1)&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(q),q=Ct.getCamera()),N.isScene===!0&&N.onBeforeRender(H,N,q,ut),O=mt.get(N,R.length),O.init(q),O.state.textureUnits=ue.getTextureUnits(),R.push(O),_t.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?kt.setFromArrayCamera(q):Nt.setFromProjectionMatrix(_t,Ki,q.reversedDepth),ce=this.localClippingEnabled,ee=yt.init(this.clippingPlanes,ce),I=Gt.get(N,M.length),I.init(),M.push(I),this.info.render.frame++,Ct.enabled===!0&&Ct.isPresenting===!0){const Qt=H.xr.getDepthSensingMesh();Qt!==null&&cr(Qt,q,-1/0,H.sortObjects)}cr(N,q,0,H.sortObjects),I.finish(),Z!==null&&Z.updateLights(O.state.lightsArray),H.sortObjects===!0&&I.sort(Ot,Wt),me=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,me&&k.addToRenderList(I,N),this.info.autoReset===!0&&this.info.reset(),ee===!0&&yt.beginShadows();const ot=O.state.shadowsArray;if(It.render(ot,N,q),ee===!0&&yt.endShadows(),(rt&&V.hasRenderPass())===!1){const Qt=I.opaque,Ut=I.transmissive;if(O.setupLights(),q.isArrayCamera){const Xt=q.cameras;if(Ut.length>0)for(let te=0,de=Xt.length;te<de;te++){const Se=Xt[te];Xa(Qt,Ut,N,Se)}me&&k.render(N);for(let te=0,de=Xt.length;te<de;te++){const Se=Xt[te];ur(I,N,Se,Se.viewport)}}else Ut.length>0&&Xa(Qt,Ut,N,q),me&&k.render(N),ur(I,N,q)}ut!==null&&G===0&&(ue.updateMultisampleRenderTarget(ut),ue.updateRenderTargetMipmap(ut)),rt&&V.end(H),N.isScene===!0&&N.onAfterRender(H,N,q),Bt.resetDefaultState(),et=-1,ft=null,R.pop(),R.length>0?(O=R[R.length-1],ue.setTextureUnits(O.state.textureUnits),ee===!0&&yt.setGlobalState(H.clippingPlanes,O.state.camera)):O=null,M.pop(),M.length>0?I=M[M.length-1]:I=null,Z!==null&&Z.renderEnd()};function cr(N,q,pt,rt){if(N.visible===!1)return;if(N.layers.test(q.layers)){if(N.isGroup)pt=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(q);else if(N.isLight)O.pushLight(N),N.castShadow&&O.pushShadow(N);else if(N.isSprite){const Qt=q.isArrayCamera?kt:Nt;if(!N.frustumCulled||N.intersectsFrustum(Qt)){rt&&Zt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(_t);const Ut=Rt.update(N),Xt=N.material;Xt.visible&&I.push(N,Ut,Xt,pt,Zt.z,null,q)}}else if(N.isMesh||N.isLine||N.isPoints){const Qt=q.isArrayCamera?kt:Nt;if(!N.frustumCulled||N.intersectsFrustum(Qt)){const Ut=Rt.update(N),Xt=N.material;if(rt&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Zt.copy(N.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Zt.copy(Ut.boundingSphere.center)),Zt.applyMatrix4(N.matrixWorld).applyMatrix4(_t)),Array.isArray(Xt)){const te=Ut.groups;for(let de=0,Se=te.length;de<Se;de++){const Vt=te[de],Ne=Xt[Vt.materialIndex];Ne&&Ne.visible&&I.push(N,Ut,Ne,pt,Zt.z,Vt,q)}}else Xt.visible&&I.push(N,Ut,Xt,pt,Zt.z,null,q)}}}const Lt=N.children;for(let Qt=0,Ut=Lt.length;Qt<Ut;Qt++)cr(Lt[Qt],q,pt,rt)}function ur(N,q,pt,rt){const{opaque:ot,transmissive:Lt,transparent:Qt}=N;O.setupLightsView(pt),ee===!0&&yt.setGlobalState(H.clippingPlanes,pt),rt&&Ht.viewport(vt.copy(rt)),ot.length>0&&fr(ot,q,pt),Lt.length>0&&fr(Lt,q,pt),Qt.length>0&&fr(Qt,q,pt),Ht.buffers.depth.setTest(!0),Ht.buffers.depth.setMask(!0),Ht.buffers.color.setMask(!0),Ht.setPolygonOffset(!1)}function Xa(N,q,pt,rt){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[rt.id]===void 0){const Vt=Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float");O.state.transmissionRenderTarget[rt.id]=new ma(1,1,{generateMipmaps:!0,type:Vt?va:Ei,minFilter:As,samples:Math.max(4,ke.samples),stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Fe.workingColorSpace})}const Lt=O.state.transmissionRenderTarget[rt.id],Qt=rt.viewport||vt;Lt.setSize(Qt.z*H.transmissionResolutionScale,Qt.w*H.transmissionResolutionScale);const Ut=H.getRenderTarget(),Xt=H.getActiveCubeFace(),te=H.getActiveMipmapLevel();H.setRenderTarget(Lt),H.getClearColor(L),Q=H.getClearAlpha(),Q<1&&H.setClearColor(16777215,.5),H.clear(),me&&k.render(pt);const de=H.toneMapping;H.toneMapping=Ga;const Se=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),O.setupLightsView(rt),ee===!0&&yt.setGlobalState(H.clippingPlanes,rt),fr(N,pt,rt),ue.updateMultisampleRenderTarget(Lt),ue.updateRenderTargetMipmap(Lt),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Ne=0,fn=q.length;Ne<fn;Ne++){const Ze=q[Ne],{object:Be,geometry:dn,material:ie,group:Nn}=Ze;if(ie.side===Fa&&Be.layers.test(rt.layers)){const Ge=ie.side;ie.side=ci,ie.needsUpdate=!0,Eo(Be,pt,rt,dn,ie,Nn),ie.side=Ge,ie.needsUpdate=!0,Vt=!0}}Vt===!0&&(ue.updateMultisampleRenderTarget(Lt),ue.updateRenderTargetMipmap(Lt))}H.setRenderTarget(Ut,Xt,te),H.setClearColor(L,Q),Se!==void 0&&(rt.viewport=Se),H.toneMapping=de}function fr(N,q,pt){const rt=q.isScene===!0?q.overrideMaterial:null;for(let ot=0,Lt=N.length;ot<Lt;ot++){const Qt=N[ot],{object:Ut,geometry:Xt,group:te}=Qt;let de=Qt.material;de.allowOverride===!0&&rt!==null&&(de=rt),Ut.layers.test(pt.layers)&&Eo(Ut,q,pt,Xt,de,te)}}function Eo(N,q,pt,rt,ot,Lt){Z!==null&&ot.isNodeMaterial&&Z.setObject(N,ot),N.onBeforeRender(H,q,pt,rt,ot,Lt),N.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),ot.onBeforeRender(H,q,pt,rt,N,Lt),ot.transparent===!0&&ot.side===Fa&&ot.forceSinglePass===!1?(ot.side=ci,ot.needsUpdate=!0,H.renderBufferDirect(pt,q,rt,ot,N,Lt),ot.side=ir,ot.needsUpdate=!0,H.renderBufferDirect(pt,q,rt,ot,N,Lt),ot.side=Fa):H.renderBufferDirect(pt,q,rt,ot,N,Lt),N.onAfterRender(H,q,pt,rt,ot,Lt)}function bo(N){let q=0;for(const pt of N)pt.texture!==null&&q++;return q}function Wa(N,q,pt){q.isScene!==!0&&(q=ne);const rt=re.get(N),ot=O.state.lights,Lt=O.state.shadowsArray,Qt=ot.state.version,Ut=bt.getParameters(N,ot.state,Lt,q,pt,O.state.lightProbeGridArray),Xt=bt.getProgramCacheKey(Ut);let te=rt.programs;rt.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?q.environment:null,rt.fog=q.fog;const de=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;rt.envMap=z.get(N.envMap||rt.environment,de),rt.envMapRotation=rt.environment!==null&&N.envMap===null?q.environmentRotation:N.envMapRotation,te===void 0&&(N.addEventListener("dispose",We),te=new Map,rt.programs=te,rt.programVariants=new Map);let Se=te.get(Xt);if(Se!==void 0){if(rt.currentProgram===Se&&rt.lightsStateVersion===Qt)return Ao(N,Ut),Se}else Ut.uniforms=bt.getUniforms(N),Z!==null&&N.isNodeMaterial&&Z.build(N,pt,Ut),N.onBeforeCompile(Ut,H),Se=bt.acquireProgram(Ut,Xt),te.set(Xt,Se),rt.uniforms=Ut.uniforms;const Vt=rt.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Vt.clippingPlanes=yt.uniform),Ao(N,Ut),rt.needsLights=An(N),rt.lightsStateVersion=Qt,rt.needsLights&&(Vt.ambientLightColor.value=ot.state.ambient,Vt.lightProbe.value=ot.state.probe,Vt.sunLights.value=ot.state.sun,Vt.sunLightShadows.value=ot.state.sunShadow,Vt.directionalLights.value=ot.state.directional,Vt.directionalLightShadows.value=ot.state.directionalShadow,Vt.spotLights.value=ot.state.spot,Vt.spotLightShadows.value=ot.state.spotShadow,Vt.rectAreaLights.value=ot.state.rectArea,Vt.ltc_1.value=ot.state.rectAreaLTC1,Vt.ltc_2.value=ot.state.rectAreaLTC2,Vt.pointLights.value=ot.state.point,Vt.pointLightShadows.value=ot.state.pointShadow,Vt.hemisphereLights.value=ot.state.hemi,Vt.sunShadowMatrix.value=ot.state.sunShadowMatrix,Vt.sunShadowCascade.value=ot.state.sunShadowCascade,Vt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,Vt.spotLightMatrix.value=ot.state.spotLightMatrix,Vt.spotLightMap.value=ot.state.spotLightMap,Vt.pointShadowMatrix.value=ot.state.pointShadowMatrix),rt.numLightProbeGrids=bo(O.state.lightProbeGridArray),rt.currentProgram=Se,rt.uniformsList=null,Se}function To(N,q,pt,rt,ot){const Lt=re.get(N),Qt=Lt.currentProgram.id+","+rt+","+ot;let Ut=Lt.programVariants.get(Qt);return Ut===void 0?(Ut=Wa(N,q,pt),Lt.programVariants.set(Qt,Ut)):(Lt.currentProgram=Ut,Lt.uniformsList=null,Lt.outputColorSpace=rt,Lt.toneMapping=ot),Ut}function dr(N){if(N.uniformsList===null){const q=N.currentProgram.getUniforms();N.uniformsList=Lu.seqWithValue(q.seq,N.uniforms)}return N.uniformsList}function Ao(N,q){const pt=re.get(N);pt.outputColorSpace=q.outputColorSpace,pt.batching=q.batching,pt.batchingColor=q.batchingColor,pt.instancing=q.instancing,pt.instancingColor=q.instancingColor,pt.instancingMorph=q.instancingMorph,pt.skinning=q.skinning,pt.morphTargets=q.morphTargets,pt.morphNormals=q.morphNormals,pt.morphColors=q.morphColors,pt.morphTargetsCount=q.morphTargetsCount,pt.numClippingPlanes=q.numClippingPlanes,pt.numIntersection=q.numClipIntersection,pt.vertexAlphas=q.vertexAlphas,pt.vertexTangents=q.vertexTangents,pt.toneMapping=q.toneMapping}function Pl(N,q,pt,rt,ot){q.isScene!==!0&&(q=ne),ue.resetTextureUnits();const Lt=q.fog,Qt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial?q.environment:null,Ut=ut===null?H.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Fe.workingColorSpace,Xt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial&&!rt.envMap||rt.isMeshPhongMaterial&&!rt.envMap,te=z.get(rt.envMap||Qt,Xt),de=rt.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,Se=!!pt.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Vt=!!pt.morphAttributes.position,Ne=!!pt.morphAttributes.normal,fn=!!pt.morphAttributes.color;let Ze=Ga;rt.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Ze=H.toneMapping);const Be=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,dn=Be!==void 0?Be.length:0,ie=re.get(rt),Nn=O.state.lights;if(ee===!0&&(ce===!0||N!==ft)){const rn=N===ft&&rt.id===et;yt.setState(rt,N,rn)}let Ge=!1,Sa=!1;rt.version===ie.__version?ie.needsLights&&ie.lightsStateVersion!==Nn.state.version||ot.isBatchedMesh&&ie.batching===!1||!ot.isBatchedMesh&&ie.batching===!0||ot.isBatchedMesh&&ie.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&ie.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&ie.instancing===!1||!ot.isInstancedMesh&&ie.instancing===!0||ot.isSkinnedMesh&&ie.skinning===!1||!ot.isSkinnedMesh&&ie.skinning===!0||ot.isInstancedMesh&&ie.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&ie.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&ie.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&ie.instancingMorph===!1&&ot.morphTexture!==null||ie.envMap!==te||rt.fog===!0&&ie.fog!==Lt||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==yt.numPlanes||ie.numIntersection!==yt.numIntersection)||ie.vertexAlphas!==de||ie.vertexTangents!==Se||ie.morphTargets!==Vt||ie.morphNormals!==Ne||ie.morphColors!==fn||ie.morphTargetsCount!==dn||ie.numLightProbeGrids!==bo(O.state.lightProbeGridArray)?Ge=!0:(ie.outputColorSpace!==Ut||ie.toneMapping!==Ze)&&(Sa=!0):(Ge=!0,ie.__version=rt.version);let pe=ie.currentProgram;(Ge===!0||Sa===!0)&&(pe=Sa===!0?To(rt,q,ot,Ut,Ze):Wa(rt,q,ot),Z&&rt.isNodeMaterial&&Z.onUpdateProgram(rt,pe,ie));let Ns=!1,di=!1,Ti=!1;const ye=pe.getUniforms(),qe=ie.uniforms;if(Ht.useProgram(pe.program)&&(Ns=!0,di=!0,Ti=!0),rt.id!==et&&(et=rt.id,di=!0),Ns||ft!==N){Ht.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),ye.setValue(j,"projectionMatrix",N.projectionMatrix),ye.setValue(j,"viewMatrix",N.matrixWorldInverse);const mn=ye.map.cameraPosition;mn!==void 0&&mn.setValue(j,Oe.setFromMatrixPosition(N.matrixWorld)),ke.logarithmicDepthBuffer&&ye.setValue(j,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&ye.setValue(j,"isOrthographic",N.isOrthographicCamera===!0),ft!==N&&(ft=N,di=!0,Ti=!0)}if(ie.needsLights&&(Nn.state.sunShadowMap.length>0&&ye.setValue(j,"sunShadowMap",Nn.state.sunShadowMap,ue),Nn.state.directionalShadowMap.length>0&&ye.setValue(j,"directionalShadowMap",Nn.state.directionalShadowMap,ue),Nn.state.spotShadowMap.length>0&&ye.setValue(j,"spotShadowMap",Nn.state.spotShadowMap,ue),Nn.state.pointShadowMap.length>0&&ye.setValue(j,"pointShadowMap",Nn.state.pointShadowMap,ue)),ot.isSkinnedMesh){ye.setOptional(j,ot,"bindMatrix"),ye.setOptional(j,ot,"bindMatrixInverse");const rn=ot.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),ye.setValue(j,"boneTexture",rn.boneTexture,ue))}ot.isBatchedMesh&&(ye.setOptional(j,ot,"batchingTexture"),ye.setValue(j,"batchingTexture",ot._matricesTexture,ue),ye.setOptional(j,ot,"batchingIdTexture"),ye.setValue(j,"batchingIdTexture",ot._indirectTexture,ue),ye.setOptional(j,ot,"batchingColorTexture"),ot._colorsTexture!==null&&ye.setValue(j,"batchingColorTexture",ot._colorsTexture,ue));const ni=pt.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&St.update(ot,pt,pe),(di||ie.receiveShadow!==ot.receiveShadow)&&(ie.receiveShadow=ot.receiveShadow,ye.setValue(j,"receiveShadow",ot.receiveShadow)),(rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial)&&rt.envMap===null&&q.environment!==null&&(qe.envMapIntensity.value=q.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=w3()),di){if(ye.setValue(j,"toneMappingExposure",H.toneMappingExposure),ie.needsLights&&Fi(qe,Ti),Lt&&rt.fog===!0&&Pt.refreshFogUniforms(qe,Lt),Pt.refreshMaterialUniforms(qe,rt,At,Tt,O.state.transmissionRenderTarget[N.id]),ie.needsLights&&ie.numLightProbeGrids>0){const rn=w;let mn=0;for(const Ai of O.state.lightProbeGridArray)Ai.texture!==null&&(rn.textures[mn]=Ai.texture,rn.min[mn]=Ai.boundingBox.min,rn.max[mn]=Ai.boundingBox.max,rn.resolution[mn]=Ai.resolution,mn++);for(const Ai in rn)rn[Ai].length=mn;qe.probesSH.value=rn.textures,qe.probesMin.value=rn.min,qe.probesMax.value=rn.max,qe.probesResolution.value=rn.resolution}Lu.upload(j,dr(ie),qe,ue)}if(rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Lu.upload(j,dr(ie),qe,ue),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&ye.setValue(j,"center",ot.center),ye.setValue(j,"modelViewMatrix",ot.modelViewMatrix),ye.setValue(j,"normalMatrix",ot.normalMatrix),ye.setValue(j,"modelMatrix",ot.matrixWorld),rt.uniformsGroups!==void 0){const rn=rt.uniformsGroups;for(let mn=0,Ai=rn.length;mn<Ai;mn++){const Il=rn[mn];oe.update(Il,pe),oe.bind(Il,pe)}}return pe}function Fi(N,q){N.ambientLightColor.needsUpdate=q,N.lightProbe.needsUpdate=q,N.sunLights.needsUpdate=q,N.sunLightShadows.needsUpdate=q,N.directionalLights.needsUpdate=q,N.directionalLightShadows.needsUpdate=q,N.pointLights.needsUpdate=q,N.pointLightShadows.needsUpdate=q,N.spotLights.needsUpdate=q,N.spotLightShadows.needsUpdate=q,N.rectAreaLights.needsUpdate=q,N.hemisphereLights.needsUpdate=q}function An(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ut},this.setRenderTargetTextures=function(N,q,pt){const rt=re.get(N);rt.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),re.get(N.texture).__webglTexture=q,re.get(N.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:pt,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,q){const pt=re.get(N);pt.__webglFramebuffer=q,pt.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(N,q=0,pt=0){ut=N,B=q,G=pt;let rt=null,ot=!1,Lt=!1;if(N){const Ut=re.get(N);if(Ut.__useDefaultFramebuffer!==void 0){Ht.bindFramebuffer(j.FRAMEBUFFER,Ut.__webglFramebuffer),vt.copy(N.viewport),Ft.copy(N.scissor),se=N.scissorTest,Ht.viewport(vt),Ht.scissor(Ft),Ht.setScissorTest(se),et=-1;return}else if(Ut.__webglFramebuffer===void 0)ue.setupRenderTarget(N);else if(Ut.__hasExternalTextures)ue.rebindTextures(N,re.get(N.texture).__webglTexture,re.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const de=N.depthTexture;if(Ut.__boundDepthTexture!==de){if(de!==null&&re.has(de)&&(N.width!==de.image.width||N.height!==de.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(N)}}const Xt=N.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Lt=!0);const te=re.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(te[q])?rt=te[q][pt]:rt=te[q],ot=!0):N.samples>0&&ue.useMultisampledRTT(N)===!1?rt=re.get(N).__webglMultisampledFramebuffer:Array.isArray(te)?rt=te[pt]:rt=te,vt.copy(N.viewport),Ft.copy(N.scissor),se=N.scissorTest}else vt.copy(nt).multiplyScalar(At).floor(),Ft.copy(ht).multiplyScalar(At).floor(),se=wt;if(pt!==0&&(rt=ct),Ht.bindFramebuffer(j.FRAMEBUFFER,rt)&&Ht.drawBuffers(N,rt),Ht.viewport(vt),Ht.scissor(Ft),Ht.setScissorTest(se),ot){const Ut=re.get(N.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ut.__webglTexture,pt)}else if(Lt){const Ut=q;for(let Xt=0;Xt<N.textures.length;Xt++){const te=re.get(N.textures[Xt]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+Xt,te.__webglTexture,pt,Ut)}}else if(N!==null&&pt!==0){const Ut=re.get(N.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Ut.__webglTexture,pt)}et=-1};function zn(N){const q=re.get(N);return(q.__readFormat!==N.format||q.__readType!==N.type)&&(q.__readFormat=N.format,q.__readType=N.type,q.__formatReadable=ke.textureFormatReadable(N.format),q.__typeReadable=ke.textureTypeReadable(N.type)),q}this.readRenderTargetPixels=function(N,q,pt,rt,ot,Lt,Qt,Ut=0){if(!(N&&N.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=re.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Qt!==void 0&&(Xt=Xt[Qt],Array.isArray(Xt)&&(Xt=Xt[0])),Xt){Ht.bindFramebuffer(j.FRAMEBUFFER,Xt);try{const te=N.textures[Ut],de=te.format,Se=te.type;N.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Ut);const Vt=zn(te);if(Vt.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=N.width-rt&&pt>=0&&pt<=N.height-ot&&j.readPixels(q,pt,rt,ot,Dt.convert(de),Dt.convert(Se),Lt)}finally{const te=ut!==null?re.get(ut).__webglFramebuffer:null;Ht.bindFramebuffer(j.FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(N,q,pt,rt,ot,Lt,Qt,Ut=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=re.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Qt!==void 0&&(Xt=Xt[Qt],Array.isArray(Xt)&&(Xt=Xt[0])),Xt)if(q>=0&&q<=N.width-rt&&pt>=0&&pt<=N.height-ot){Ht.bindFramebuffer(j.FRAMEBUFFER,Xt);const te=N.textures[Ut],de=te.format,Se=te.type;N.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Ut);const Vt=zn(te);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ne=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Ne),j.bufferData(j.PIXEL_PACK_BUFFER,Lt.byteLength,j.STREAM_READ),j.readPixels(q,pt,rt,ot,Dt.convert(de),Dt.convert(Se),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null);const fn=ut!==null?re.get(ut).__webglFramebuffer:null;Ht.bindFramebuffer(j.FRAMEBUFFER,fn);const Ze=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await YE(j,Ze,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Ne),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Lt),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(Ne),j.deleteSync(Ze),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,q=null,pt=0){const rt=Math.pow(2,-pt),ot=Math.floor(N.image.width*rt),Lt=Math.floor(N.image.height*rt),Qt=q!==null?q.x:0,Ut=q!==null?q.y:0;ue.setTexture2D(N,0),j.copyTexSubImage2D(j.TEXTURE_2D,pt,0,0,Qt,Ut,ot,Lt),Ht.unbindTexture()},this.copyTextureToTexture=function(N,q,pt=null,rt=null,ot=0,Lt=0){let Qt,Ut,Xt,te,de,Se,Vt,Ne,fn;const Ze=N.isCompressedTexture?N.mipmaps[Lt]:N.image;if(pt!==null)Qt=pt.max.x-pt.min.x,Ut=pt.max.y-pt.min.y,Xt=pt.isBox3?pt.max.z-pt.min.z:1,te=pt.min.x,de=pt.min.y,Se=pt.isBox3?pt.min.z:0;else{const ye=Math.pow(2,-ot);Qt=Math.floor(Ze.width*ye),Ut=Math.floor(Ze.height*ye),N.isDataArrayTexture?Xt=Ze.depth:N.isData3DTexture?Xt=Math.floor(Ze.depth*ye):Xt=1,te=0,de=0,Se=0}rt!==null?(Vt=rt.x,Ne=rt.y,fn=rt.z):(Vt=0,Ne=0,fn=0);const Be=Dt.convert(q.format),dn=Dt.convert(q.type);let ie;q.isData3DTexture?(ue.setTexture3D(q,0),ie=j.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ue.setTexture2DArray(q,0),ie=j.TEXTURE_2D_ARRAY):(ue.setTexture2D(q,0),ie=j.TEXTURE_2D),Ht.activeTexture(j.TEXTURE0),Ht.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,q.flipY),Ht.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Ht.pixelStorei(j.UNPACK_ALIGNMENT,q.unpackAlignment);const Nn=Ht.getParameter(j.UNPACK_ROW_LENGTH),Ge=Ht.getParameter(j.UNPACK_IMAGE_HEIGHT),Sa=Ht.getParameter(j.UNPACK_SKIP_PIXELS),pe=Ht.getParameter(j.UNPACK_SKIP_ROWS),Ns=Ht.getParameter(j.UNPACK_SKIP_IMAGES);Ht.pixelStorei(j.UNPACK_ROW_LENGTH,Ze.width),Ht.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Ze.height),Ht.pixelStorei(j.UNPACK_SKIP_PIXELS,te),Ht.pixelStorei(j.UNPACK_SKIP_ROWS,de),Ht.pixelStorei(j.UNPACK_SKIP_IMAGES,Se);const di=N.isDataArrayTexture||N.isData3DTexture,Ti=q.isDataArrayTexture||q.isData3DTexture;if(N.isDepthTexture){const ye=re.get(N),qe=re.get(q),ni=re.get(ye.__renderTarget),rn=re.get(qe.__renderTarget);Ht.bindFramebuffer(j.READ_FRAMEBUFFER,ni.__webglFramebuffer),Ht.bindFramebuffer(j.DRAW_FRAMEBUFFER,rn.__webglFramebuffer);for(let mn=0;mn<Xt;mn++)di&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,re.get(N).__webglTexture,ot,Se+mn),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,re.get(q).__webglTexture,Lt,fn+mn)),j.blitFramebuffer(te,de,te+Qt,de+Ut,Vt,Ne,Vt+Qt,Ne+Ut,j.DEPTH_BUFFER_BIT,j.NEAREST);Ht.bindFramebuffer(j.READ_FRAMEBUFFER,null),Ht.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(ot!==0||N.isRenderTargetTexture||re.has(N)){const ye=re.get(N),qe=re.get(q);Ht.bindFramebuffer(j.READ_FRAMEBUFFER,X),Ht.bindFramebuffer(j.DRAW_FRAMEBUFFER,tt);for(let ni=0;ni<Xt;ni++)di?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ye.__webglTexture,ot,Se+ni):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,ye.__webglTexture,ot),Ti?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,qe.__webglTexture,Lt,fn+ni):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,qe.__webglTexture,Lt),ot!==0?j.blitFramebuffer(te,de,te+Qt,de+Ut,Vt,Ne,Vt+Qt,Ne+Ut,j.COLOR_BUFFER_BIT,j.NEAREST):Ti?j.copyTexSubImage3D(ie,Lt,Vt,Ne,fn+ni,te,de,Qt,Ut):j.copyTexSubImage2D(ie,Lt,Vt,Ne,te,de,Qt,Ut);Ht.bindFramebuffer(j.READ_FRAMEBUFFER,null),Ht.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Ti?N.isDataTexture||N.isData3DTexture?j.texSubImage3D(ie,Lt,Vt,Ne,fn,Qt,Ut,Xt,Be,dn,Ze.data):q.isCompressedArrayTexture?j.compressedTexSubImage3D(ie,Lt,Vt,Ne,fn,Qt,Ut,Xt,Be,Ze.data):j.texSubImage3D(ie,Lt,Vt,Ne,fn,Qt,Ut,Xt,Be,dn,Ze):N.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Lt,Vt,Ne,Qt,Ut,Be,dn,Ze.data):N.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Lt,Vt,Ne,Ze.width,Ze.height,Be,Ze.data):j.texSubImage2D(j.TEXTURE_2D,Lt,Vt,Ne,Qt,Ut,Be,dn,Ze);Ht.pixelStorei(j.UNPACK_ROW_LENGTH,Nn),Ht.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Ge),Ht.pixelStorei(j.UNPACK_SKIP_PIXELS,Sa),Ht.pixelStorei(j.UNPACK_SKIP_ROWS,pe),Ht.pixelStorei(j.UNPACK_SKIP_IMAGES,Ns),Lt===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&j.generateMipmap(ie),Ht.unbindTexture()},this.initRenderTarget=function(N){re.get(N).__webglFramebuffer===void 0&&ue.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?ue.setTextureCube(N,0):N.isData3DTexture?ue.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?ue.setTexture2DArray(N,0):ue.setTexture2D(N,0),Ht.unbindTexture()},this.resetState=function(){B=0,G=0,ut=null,Ht.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(e),i.unpackColorSpace=Fe._getUnpackColorSpace()}}class R3{constructor(){gh(this,"ctx",null);gh(this,"muted",!1)}getCtx(){if(this.muted||typeof window>"u")return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}playTone(e,i=.08,s="triangle",l=.08,f){const d=this.getCtx();if(!d)return;const h=d.currentTime,m=d.createOscillator(),p=d.createGain();m.type=s,m.frequency.setValueAtTime(e,h),f!==void 0&&m.frequency.exponentialRampToValueAtTime(Math.max(20,f),h+i),p.gain.setValueAtTime(l,h),p.gain.exponentialRampToValueAtTime(.001,h+i),m.connect(p),p.connect(d.destination),m.start(h),m.stop(h+i)}laser(){this.playTone(680,.07,"sawtooth",.045,220)}hit(e=1){this.playTone(320+Math.min(e,12)*45,.06,"triangle",.06,520)}explode(){this.playTone(140,.18,"sawtooth",.09,36)}pickup(){this.playTone(580,.06,"sine",.055,880)}levelUp(){[440,554.37,659.25,880].forEach((i,s)=>{setTimeout(()=>this.playTone(i,.14,"triangle",.07),s*65)})}gameOver(){[360,290,220,150].forEach((i,s)=>{setTimeout(()=>this.playTone(i,.16,"sawtooth",.07),s*90)})}}const bi=new R3,C3=({onGameOver:o})=>{const e=Kt.useRef(null),[i,s]=Kt.useState(!1),[l,f]=Kt.useState({score:0,rings:0,speed:120,altitude:32,boost:100}),d=Kt.useRef(!1);return d.current=i,Kt.useEffect(()=>{const h=e.current;if(!h)return;const m=new sm;m.background=new be(8246268),m.fog=new Vu(9684477,.0022);const p=new Mi(62,h.clientWidth/h.clientHeight,.5,900),x=new mm({antialias:!0,powerPreference:"high-performance"});x.setSize(h.clientWidth,h.clientHeight),x.setPixelRatio(Math.min(window.devicePixelRatio,2)),x.toneMapping=jp,x.toneMappingExposure=1.1,h.innerHTML="",h.appendChild(x.domElement);const v=new dm(14742270,165063,.95);m.add(v);const _=new hm(16776171,1.45);_.position.set(160,220,120),m.add(_);const E=new Te(new po(26,20,20),new ua({color:16707722}));E.position.set(280,260,-450),m.add(E);const b=new or(1800,1800,48,48);b.rotateX(-Math.PI/2);const D=new Sn({color:165063,roughness:.25,metalness:.15,flatShading:!0}),S=new Te(b,D);m.add(S);const y=b.attributes.position,A=new pa;for(let Zt=0;Zt<28;Zt++){const ne=Zt/28*Math.PI*2+Zt%3*.4,me=95+Zt%5*85+Math.random()*55,Re=Math.cos(ne)*me,j=Math.sin(ne)*me,ln=18+Math.random()*28,Ce=10+Math.random()*34,ke=new Te(new Dl(ln*.85,ln*1.12,3.5,8),new Sn({color:16639626,flatShading:!0}));ke.position.set(Re,1,j),A.add(ke);const Ht=new Te(new er(ln*.72,Ce,7),new Sn({color:Zt%4===0?1096065:2278750,flatShading:!0,roughness:.85}));Ht.position.set(Re,Ce/2+1.5,j),A.add(Ht);for(let Pe=0;Pe<4;Pe++){const re=Pe/4*Math.PI*2+Zt,ue=Re+Math.cos(re)*ln*.55,z=j+Math.sin(re)*ln*.55,T=new Te(new er(2.6,8,5),new Sn({color:366185,flatShading:!0}));T.position.set(ue,6.5,z),A.add(T)}if(Zt===0){const Pe=new Te(new Dl(2.2,3.4,24,8),new Sn({color:15680580,flatShading:!0}));Pe.position.set(Re,Ce+10,j),A.add(Pe);const re=new Te(new po(2.8,10,10),new ua({color:16707722}));re.position.set(Re,Ce+23,j),A.add(re)}}m.add(A);const P=new Sn({color:16777215,flatShading:!0,roughness:.9});for(let Zt=0;Zt<36;Zt++){const ne=new pa;for(let me=0;me<3;me++){const Re=new Te(new um(8+Math.random()*6,0),P);Re.position.set((me-1)*9,(Math.random()-.5)*3,(Math.random()-.5)*4),Re.scale.set(1.3,.72,1),ne.add(Re)}ne.position.set((Math.random()-.5)*900,62+Math.random()*58,(Math.random()-.5)*900),m.add(ne)}const w=[16007006,16096779,9133302,15485081,1357990],I=[];for(let Zt=0;Zt<8;Zt++){const ne=new pa,me=new Te(new po(7,10,10),new Sn({color:w[Zt%w.length],flatShading:!0}));me.scale.set(1,1.25,1),ne.add(me);const Re=new Te(new _n(3,2.5,3),new Sn({color:9584654}));Re.position.y=-11,ne.add(Re),ne.position.set((Math.random()-.5)*520,42+Math.random()*40,(Math.random()-.5)*520),m.add(ne),I.push(ne)}const O=[],M=new fm(9.5,1.15,10,26),R=(Zt,ne)=>{const me=ne/14*Math.PI*2+Math.random()*.4,Re=70+Math.random()*240;Zt.position.set(Math.cos(me)*Re,24+Math.random()*44,Math.sin(me)*Re),Zt.rotation.y=Math.random()*Math.PI};for(let Zt=0;Zt<14;Zt++){const ne=new Te(M,new Sn({color:16436245,emissive:14251782,emissiveIntensity:.55,metalness:.6,roughness:.25}));R(ne,Zt),m.add(ne),O.push({mesh:ne,collected:!1})}const V=new pa,H=new Sn({color:16007006,flatShading:!0,metalness:.2,roughness:.4}),W=new Sn({color:16777215,flatShading:!0,roughness:.4}),Z=new Sn({color:988970,flatShading:!0}),ct=new Te(new _n(1.5,1.35,6.2),H);V.add(ct);const X=new Te(new er(.95,1.8,6),W);X.rotation.x=-Math.PI/2,X.position.z=-3.9,V.add(X);const tt=new Te(new _n(9.2,.22,1.8),W);tt.position.set(0,.85,-.5),V.add(tt);const B=new Te(new _n(8.2,.22,1.6),H);B.position.set(0,-.55,-.5),V.add(B);const G=new Te(new _n(.22,1.7,1.5),H);G.position.set(0,.9,2.5),V.add(G);const ut=new Te(new _n(3.4,.2,1.1),W);ut.position.set(0,.2,2.6),V.add(ut);const et=new Te(new _n(2.6,.22,.14),Z);et.position.set(0,0,-4.85),V.add(et);const ft=new Te(new er(.55,2.6,8),new ua({color:3718648,transparent:!0,opacity:.7}));ft.rotation.x=Math.PI/2,ft.position.set(0,0,4.1),V.add(ft),V.position.set(0,34,80),m.add(V);const vt=new Set,Ft=Zt=>{["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(Zt.code)&&d.current&&Zt.preventDefault(),vt.add(Zt.key.toLowerCase()),(Zt.code==="ShiftLeft"||Zt.code==="ShiftRight")&&vt.add("shift")},se=Zt=>{vt.delete(Zt.key.toLowerCase()),(Zt.code==="ShiftLeft"||Zt.code==="ShiftRight")&&vt.delete("shift")};window.addEventListener("keydown",Ft),window.addEventListener("keyup",se);let L=0,Q=0,xt=0,Tt=46,At=100,Ot=0,Wt=0,nt=1,ht=0,wt=0,Nt=0,kt=0,ee=performance.now();const ce=()=>{h&&(p.aspect=h.clientWidth/h.clientHeight,p.updateProjectionMatrix(),x.setSize(h.clientWidth,h.clientHeight))},_t=new ResizeObserver(ce);_t.observe(h);const Oe=Zt=>{const ne=Math.min(.05,(Zt-ee)/1e3);ee=Zt,wt+=ne;for(let me=0;me<y.count;me++){const Re=y.getX(me),j=y.getZ(me);y.setY(me,Math.sin(Re*.03+wt*1.8)*1.1+Math.cos(j*.025+wt*1.4)*1.1)}if(y.needsUpdate=!0,et.rotation.z+=ne*32,I.forEach((me,Re)=>{me.position.y+=Math.sin(wt*1.1+Re)*ne*1.8}),O.forEach(me=>{me.mesh.rotation.z+=ne*1.2}),d.current){const me=vt.has("a")||vt.has("arrowleft"),Re=vt.has("d")||vt.has("arrowright"),j=vt.has("w")||vt.has("arrowup"),ln=vt.has("s")||vt.has("arrowdown"),Ce=(vt.has("shift")||vt.has(" "))&&At>5;xt+=((me?.65:Re?-.65:0)-xt)*Math.min(1,ne*6),L+=xt*ne*1.7,Q+=((j?.42:ln?-.42:0)-Q)*Math.min(1,ne*5),Tt+=((Ce?86:48)-Tt)*Math.min(1,ne*4),At=Ce?Math.max(0,At-ne*28):Math.min(100,At+ne*14),ft.scale.setScalar(Ce?1.55:.75);const re=Ce?76:62;p.fov+=(re-p.fov)*Math.min(1,ne*5),p.updateProjectionMatrix();const ue=new it(0,0,-1).applyEuler(new _a(Q,L,0,"YXZ"));V.position.addScaledVector(ue,Tt*ne),V.position.y=Math.max(7,Math.min(130,V.position.y)),V.position.length()>460&&(L+=ne*1.4),V.rotation.set(Q,L,xt,"YXZ");const z=new it(0,6.2,20).applyEuler(new _a(Q*.4,L,0,"YXZ")),T=V.position.clone().add(z);p.position.lerp(T,Math.min(1,ne*7)),p.lookAt(V.position.clone().addScaledVector(ue,18)),Ot+=ne*Tt*.5,ht=Math.max(0,ht-ne),ht<=0&&(nt=1);for(let at=0;at<O.length;at++){const Rt=O[at];V.position.distanceTo(Rt.mesh.position)<12.5&&(Wt+=1,Ot+=500*nt,nt=Math.min(8,nt+1),ht=8,At=Math.min(100,At+35),bi.levelUp(),R(Rt.mesh,at))}Nt+=ne,Nt>.12&&(Nt=0,f({score:Math.round(Ot),rings:Wt,speed:Math.round(Tt*3.8),altitude:Math.round(V.position.y),boost:Math.round(At)}))}else{const me=wt*.22;V.position.set(Math.cos(me)*75,36+Math.sin(wt)*3,Math.sin(me)*75),V.rotation.set(0,-me,.25),p.position.set(V.position.x+Math.cos(me+.35)*28,V.position.y+10,V.position.z+Math.sin(me+.35)*28),p.lookAt(V.position)}x.render(m,p),kt=requestAnimationFrame(Oe)};return kt=requestAnimationFrame(Oe),()=>{cancelAnimationFrame(kt),_t.disconnect(),window.removeEventListener("keydown",Ft),window.removeEventListener("keyup",se),x.dispose()}},[]),U.jsxs("div",{className:"relative h-[560px] w-full overflow-hidden rounded-3xl bg-sky-300 shadow-xl select-none",children:[U.jsx("div",{ref:e,className:"h-full w-full"}),i&&U.jsxs("div",{className:"pointer-events-none absolute inset-x-4 top-4 flex flex-wrap items-center justify-between gap-2",children:[U.jsxs("div",{className:"flex items-center gap-3 rounded-2xl bg-white/85 px-4 py-2 text-xs font-semibold text-slate-800 shadow-lg backdrop-blur-md",children:[U.jsxs("span",{children:["🏆 ",l.score.toLocaleString()]}),U.jsxs("span",{children:["⭕ ",l.rings," 金环"]}),U.jsxs("span",{children:["💨 ",l.speed," km/h"]}),U.jsxs("span",{children:["⛰️ ",l.altitude,"m"]})]}),U.jsxs("div",{className:"pointer-events-auto flex items-center gap-2",children:[U.jsxs("div",{className:"flex items-center gap-2 rounded-2xl bg-white/85 px-3 py-2 text-xs font-semibold text-slate-700 shadow-lg backdrop-blur-md",children:[U.jsx("span",{children:"⚡ 氮气"}),U.jsx("div",{className:"h-2 w-20 overflow-hidden rounded-full bg-slate-200",children:U.jsx("div",{className:"h-full bg-sky-500 transition-all",style:{width:`${l.boost}%`}})})]}),U.jsx("button",{onClick:()=>o(l.score,`${l.rings} 金环 · ${l.speed} km/h`),className:"rounded-2xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white shadow-lg hover:bg-slate-800 cursor-pointer",children:"提交榜单"})]})]}),i&&U.jsx("div",{className:"pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-slate-900/65 px-4 py-1.5 text-xs text-white backdrop-blur-md",children:"W/S 爬升俯冲 · A/D 压坡转弯 · Shift / Space 喷射加速 · 穿越金色光环连击得分"}),!i&&U.jsx("div",{className:"absolute inset-0 flex flex-col items-center justify-center bg-sky-950/25 backdrop-blur-[2px] p-6 text-center",children:U.jsxs("div",{className:"rounded-3xl bg-white/92 px-8 py-7 shadow-2xl backdrop-blur-md max-w-md",children:[U.jsx("div",{className:"text-4xl",children:"✈️"}),U.jsx("h3",{className:"mt-2 text-2xl font-black tracking-tight text-slate-900",children:"Sky Drift 3D"}),U.jsx("p",{className:"mt-2 text-sm text-slate-600",children:"飞越 Three.js 实时渲染的蔚蓝海岛、漂浮云海与热气球群，穿梭金色光环冲刺高分！"}),U.jsx("button",{onClick:()=>{s(!0),bi.levelUp()},className:"mt-5 w-full rounded-2xl bg-sky-500 py-3 text-sm font-bold text-white shadow-lg shadow-sky-500/30 hover:bg-sky-600 transition cursor-pointer",children:"立即起飞"})]})})]})},N3=({onGameOver:o})=>{const e=Kt.useRef(null),[i,s]=Kt.useState("ready"),[l,f]=Kt.useState({score:0,speed:210,nearMiss:0,nitro:100}),d=Kt.useRef(i);d.current=i;const h=Kt.useRef(0),m=()=>{h.current+=1,s("playing"),bi.levelUp()};return Kt.useEffect(()=>{const p=e.current;if(!p)return;const x=new sm;x.background=new be(1444398),x.fog=new Vu(2035006,.0085);const v=new Mi(64,p.clientWidth/p.clientHeight,.2,420),_=new mm({antialias:!0,powerPreference:"high-performance"});_.setSize(p.clientWidth,p.clientHeight),_.setPixelRatio(Math.min(window.devicePixelRatio,2)),p.innerHTML="",p.appendChild(_.domElement),x.add(new dm(16020150,1973067,1.1));const E=new hm(16638023,1.2);E.position.set(0,30,-80),x.add(E);const b=new Te(new lm(46,36),new ua({color:16478597}));b.position.set(0,32,-260),x.add(b);const D=new Te(new or(24,520),new Sn({color:988970,roughness:.4,metalness:.4}));D.rotation.x=-Math.PI/2,D.position.z=-180,x.add(D);const S=new ua({color:2282478});[-12.2,12.2].forEach(nt=>{const ht=new Te(new _n(.45,.8,520),S);ht.position.set(nt,.4,-180),x.add(ht)});const y=[],A=new _n(.28,.06,5.5),P=new ua({color:16020150});for(let nt=0;nt<24;nt++)[-4,4].forEach(ht=>{const wt=new Te(A,P);wt.position.set(ht,.05,-nt*18),x.add(wt),y.push(wt)});const w=[],I=[1973067,3215426,1516884];for(let nt=0;nt<48;nt++){const ht=nt%2===0?-1:1,wt=7+Math.random()*10,Nt=16+Math.random()*52,kt=new Te(new _n(wt,Nt,10+Math.random()*8),new Sn({color:I[nt%I.length],emissive:nt%5===0?440020:8266446,emissiveIntensity:.25,roughness:.5}));kt.position.set(ht*(20+Math.random()*28),Nt/2-1,-nt*11),x.add(kt),w.push(kt)}const O=new pa,M=new Te(new _n(2.4,.72,4.8),new Sn({color:440020,metalness:.7,roughness:.2}));M.position.y=.6,O.add(M);const R=new Te(new _n(1.9,.62,2.2),new Sn({color:132631,metalness:.9,roughness:.1}));R.position.set(0,1.15,.1),O.add(R);const V=new Te(new _n(2.25,.2,.15),new ua({color:16007006}));V.position.set(0,.75,2.42),O.add(V);const H=new Te(new er(.28,1.8,8),new ua({color:3718648}));H.rotation.x=Math.PI/2,H.position.set(-.55,.45,3.2),O.add(H);const W=H.clone();W.position.x=.55,O.add(W),O.position.set(0,0,0),x.add(O);const Z=[-8,0,8],ct=[],X=[16007006,16096779,11032055,1096065],tt=nt=>{const ht=new pa,wt=new Te(new _n(2.5,1,4.9),new Sn({color:X[nt%X.length],metalness:.5,roughness:.3}));wt.position.y=.7,ht.add(wt);const Nt=new Te(new _n(2,.65,2.3),new Sn({color:988970}));Nt.position.y=1.4,ht.add(Nt);const kt=new Te(new _n(2.3,.22,.14),new ua({color:16707722}));kt.position.set(0,.7,2.48),ht.add(kt);const ee=Math.floor(Math.random()*3),ce=-90-nt*42;return ht.position.set(Z[ee],0,ce),x.add(ht),{mesh:ht,lane:ee,z:ce,speed:24+Math.random()*14,passed:!1}};for(let nt=0;nt<8;nt++)ct.push(tt(nt));const B=new Set,G=nt=>{["ArrowLeft","ArrowRight","Space"].includes(nt.code)&&d.current==="playing"&&nt.preventDefault(),B.add(nt.key.toLowerCase()),nt.code==="Space"&&B.add("space")},ut=nt=>{B.delete(nt.key.toLowerCase()),nt.code==="Space"&&B.delete("space")};window.addEventListener("keydown",G),window.addEventListener("keyup",ut);let et=0,ft=0,vt=82,Ft=100,se=0,L=0,Q=0,xt=0,Tt=performance.now();const At=()=>{et=0,ft=0,vt=86,Ft=100,se=0,ct.forEach((nt,ht)=>{nt.lane=Math.floor(Math.random()*3),nt.z=-95-ht*44,nt.passed=!1,nt.mesh.position.set(Z[nt.lane],0,nt.z)})},Ot=new ResizeObserver(()=>{p&&(v.aspect=p.clientWidth/p.clientHeight,v.updateProjectionMatrix(),_.setSize(p.clientWidth,p.clientHeight))});Ot.observe(p);const Wt=nt=>{const ht=Math.min(.05,(nt-Tt)/1e3);Tt=nt,h.current!==L&&(L=h.current,At());const wt=d.current==="playing",Nt=wt&&B.has("space")&&Ft>4,kt=wt?vt*(Nt?1.55:1):45;for(const ee of y)ee.position.z+=kt*ht,ee.position.z>20&&(ee.position.z-=432);for(const ee of w)ee.position.z+=kt*ht*.95,ee.position.z>30&&(ee.position.z-=528);if(wt){vt=Math.min(155,vt+ht*1.4),Ft=Nt?Math.max(0,Ft-ht*32):Math.min(100,Ft+ht*12),ft+=ht*kt*(Nt?2.2:1.1);const ee=(B.has("d")||B.has("arrowright")?1:0)-(B.has("a")||B.has("arrowleft")?1:0);et=Math.max(-9.8,Math.min(9.8,et+ee*24*ht)),O.position.x+=(et-O.position.x)*Math.min(1,ht*14),O.rotation.z=-ee*.12,O.rotation.y=-ee*.08,H.visible=Nt,W.visible=Nt;const ce=Nt?84:64;v.fov+=(ce-v.fov)*Math.min(1,ht*6),v.updateProjectionMatrix();for(const _t of ct)_t.z+=(kt-_t.speed)*ht,_t.mesh.position.z=_t.z,Math.abs(_t.z)<4.1&&Math.abs(_t.mesh.position.x-O.position.x)<2.15?(s("gameover"),bi.gameOver(),o(Math.round(ft),`${Math.round(kt*2.5)} km/h · ${se} 次擦车`)):!_t.passed&&_t.z>4.2&&(_t.passed=!0,Math.abs(_t.mesh.position.x-O.position.x)<4.5&&(se+=1,ft+=300,Ft=Math.min(100,Ft+18),bi.pickup())),_t.z>24&&(_t.lane=Math.floor(Math.random()*3),_t.z=-280-Math.random()*90,_t.passed=!1,_t.mesh.position.set(Z[_t.lane],0,_t.z));Q+=ht,Q>.1&&(Q=0,f({score:Math.round(ft),speed:Math.round(kt*2.5),nearMiss:se,nitro:Math.round(Ft)}))}else H.visible=!1,W.visible=!1,O.position.x=Math.sin(nt*.0012)*3.5,O.rotation.z=-Math.cos(nt*.0012)*.05;v.position.set(O.position.x*.6,4.4,10.5),v.lookAt(O.position.x*.35,1.8,-32),_.render(x,v),xt=requestAnimationFrame(Wt)};return xt=requestAnimationFrame(Wt),()=>{cancelAnimationFrame(xt),Ot.disconnect(),window.removeEventListener("keydown",G),window.removeEventListener("keyup",ut),_.dispose()}},[o]),U.jsxs("div",{className:"relative h-[560px] w-full overflow-hidden rounded-3xl bg-[#160a2e] shadow-xl select-none",children:[U.jsx("div",{ref:e,className:"h-full w-full"}),i==="playing"&&U.jsxs("div",{className:"pointer-events-none absolute inset-x-4 top-4 flex flex-wrap items-center justify-between gap-2",children:[U.jsxs("div",{className:"flex items-center gap-4 rounded-2xl bg-slate-950/75 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md",children:[U.jsxs("span",{children:["🏆 ",l.score.toLocaleString()]}),U.jsxs("span",{className:"text-pink-300",children:["🏎️ ",l.speed," km/h"]}),U.jsxs("span",{className:"text-amber-300",children:["🔥 擦车 ×",l.nearMiss]})]}),U.jsxs("div",{className:"flex items-center gap-2 rounded-2xl bg-slate-950/75 px-3.5 py-2 text-xs text-cyan-300 backdrop-blur-md",children:[U.jsx("span",{children:"⚡ NITRO"}),U.jsx("div",{className:"h-2 w-24 overflow-hidden rounded-full bg-white/15",children:U.jsx("div",{className:"h-full bg-cyan-400 transition-all",style:{width:`${l.nitro}%`}})})]})]}),i==="ready"&&U.jsx("div",{className:"absolute inset-0 flex flex-col items-center justify-center bg-slate-950/35 backdrop-blur-[2px] p-6 text-center",children:U.jsxs("div",{className:"rounded-3xl bg-white/95 px-8 py-7 shadow-2xl max-w-md",children:[U.jsx("div",{className:"text-4xl",children:"🏎️"}),U.jsx("h3",{className:"mt-2 text-2xl font-black text-slate-900",children:"Neon Highway 3D"}),U.jsx("p",{className:"mt-2 text-sm text-slate-600",children:"A/D 或 ←/→ 变道漂移，按住 Space 触发广角氮气加速，贴身超车触发擦车连击！"}),U.jsx("button",{onClick:m,className:"mt-5 w-full rounded-2xl bg-pink-500 py-3 text-sm font-bold text-white shadow-lg shadow-pink-500/30 hover:bg-pink-600 transition cursor-pointer",children:"踩下油门"})]})}),i==="gameover"&&U.jsx("div",{className:"absolute inset-0 flex flex-col items-center justify-center bg-slate-950/60 backdrop-blur-sm p-6 text-center",children:U.jsxs("div",{className:"rounded-3xl bg-white px-8 py-7 shadow-2xl max-w-sm",children:[U.jsx("div",{className:"text-xs font-bold uppercase tracking-widest text-rose-500",children:"CRASHED"}),U.jsxs("h3",{className:"mt-1 text-3xl font-black text-slate-900",children:[l.score.toLocaleString()," 分"]}),U.jsxs("p",{className:"mt-1 text-sm text-slate-500",children:["极速 ",l.speed," km/h · 擦车 ",l.nearMiss," 次"]}),U.jsx("button",{onClick:m,className:"mt-5 w-full rounded-2xl bg-slate-900 py-3 text-sm font-bold text-white hover:bg-slate-800 cursor-pointer",children:"再来一局"})]})})]})},D3=({onGameOver:o})=>{const e=Kt.useRef(null),[i,s]=Kt.useState("tower"),[l,f]=Kt.useState("cannon"),[d,h]=Kt.useState(!1),[m,p]=Kt.useState(0),[x,v]=Kt.useState(0),_=Kt.useRef(l);_.current=l;const E=Kt.useRef(d);E.current=d;const b=Kt.useRef(null);Kt.useEffect(()=>{const S=e.current;if(!S)return;const y=new sm;y.background=new be(15857145),y.fog=new am(15857145,55,160);const A=new Mi(48,S.clientWidth/S.clientHeight,.2,220),P=new mm({antialias:!0,powerPreference:"high-performance"});P.setSize(S.clientWidth,S.clientHeight),P.setPixelRatio(Math.min(window.devicePixelRatio,2)),P.shadowMap.enabled=!0,P.shadowMap.type=kx,S.innerHTML="",S.appendChild(P.domElement),y.add(new dm(16777215,9741240,1));const w=new hm(16777215,1.15);w.position.set(26,44,24),w.castShadow=!0,w.shadow.mapSize.set(1024,1024),w.shadow.camera.left=-28,w.shadow.camera.right=28,w.shadow.camera.top=32,w.shadow.camera.bottom=-20,y.add(w);const I=new Te(new or(180,180),new Sn({color:14870768,roughness:.9}));I.rotation.x=-Math.PI/2,I.receiveShadow=!0,y.add(I);const O=new Ob(90,45,13358561,14412542);O.position.y=.02,y.add(O);let M=[],R=[];const V=new _n(1.5,1.5,1.5),H=[959977,16007006,16096779,1096065,9133302,15485081],W=Wt=>{M.forEach(wt=>y.remove(wt.mesh)),R.forEach(wt=>y.remove(wt.mesh)),M=[],R=[],p(0),v(0);const nt=(wt,Nt,kt,ee)=>{const ce=new Te(V,new Sn({color:H[ee%H.length],roughness:.35,metalness:.08}));ce.position.set(wt,Nt,kt),ce.castShadow=!0,ce.receiveShadow=!0,y.add(ce),M.push({mesh:ce,initPos:new it(wt,Nt,kt),vel:new it,angVel:new it,awake:!1,fallen:!1})},ht=1.54;if(Wt==="tower")for(let wt=0;wt<11;wt++)for(let Nt=-1;Nt<=1;Nt++)for(let kt=-1;kt<=1;kt++)Nt===0&&kt===0&&wt<10||nt(Nt*ht,.78+wt*ht,kt*ht,wt);else if(Wt==="pyramid")for(let wt=0;wt<6;wt++){const Nt=5-wt;for(let kt=-Nt;kt<=Nt;kt+=1)for(let ee=-Nt;ee<=Nt;ee+=1)Math.abs(kt)<Nt&&Math.abs(ee)<Nt||nt(kt*ht,.78+wt*ht,ee*ht,wt+2)}else if(Wt==="castle")for(let wt=0;wt<5;wt++)for(let Nt=-3;Nt<=3;Nt++)for(let kt=-3;kt<=3;kt++){const ee=Math.abs(Nt)===3||Math.abs(kt)===3,ce=Math.abs(Nt)===3&&Math.abs(kt)===3;ee&&(wt===4&&!ce&&(Nt+kt)%2===0||nt(Nt*ht,.78+wt*ht,kt*ht,ce?1:0))}else{for(let wt=0;wt<7;wt++)[-4,4].forEach(Nt=>{for(let kt=-1;kt<=1;kt++)nt(Nt*ht,.78+wt*ht,kt*ht,wt)});for(let wt=-4;wt<=4;wt++)for(let Nt=-1;Nt<=1;Nt++)nt(wt*ht,.78+7*ht,Nt*ht,Math.abs(wt)),nt(wt*ht,.78+8*ht,Nt*ht,Math.abs(wt)+1)}};W("tower"),b.current=W;let Z=.6,ct=.36,X=30,tt=!1,B=0,G=0,ut=0;const et=new Ub,ft=(Wt,nt)=>{const ht=P.domElement.getBoundingClientRect(),wt=new we((Wt-ht.left)/ht.width*2-1,-((nt-ht.top)/ht.height)*2+1);et.setFromCamera(wt,A);const Nt=et.ray.direction.clone().normalize(),kt=_.current,ee=kt==="cluster"?5:1;for(let ce=0;ce<ee;ce++){const _t=Nt.clone();ee>1&&(_t.x+=(Math.random()-.5)*.14,_t.y+=(Math.random()-.5)*.14,_t.z+=(Math.random()-.5)*.14,_t.normalize());const Oe=kt==="blackhole"?1.2:kt==="cluster"?.65:1,Zt=kt==="blackhole"?8141549:kt==="cluster"?16347926:988970,ne=new Te(new po(Oe,16,16),new Sn({color:Zt,emissive:kt==="blackhole"?7153881:0,roughness:.25,metalness:.6}));ne.position.copy(A.position).addScaledVector(_t,2.5),ne.castShadow=!0,y.add(ne),R.push({mesh:ne,vel:_t.multiplyScalar(kt==="blackhole"?32:52),kind:kt,life:kt==="blackhole"?2.1:3.2,exploded:!1})}v(ce=>ce+1),bi.laser()},vt=Wt=>{tt=!0,B=0,G=Wt.clientX,ut=Wt.clientY},Ft=Wt=>{if(!tt)return;const nt=Wt.clientX-G,ht=Wt.clientY-ut;B+=Math.hypot(nt,ht),G=Wt.clientX,ut=Wt.clientY,Z-=nt*.008,ct=Math.max(.12,Math.min(1.15,ct+ht*.006))},se=Wt=>{tt&&B<8&&ft(Wt.clientX,Wt.clientY),tt=!1};P.domElement.addEventListener("pointerdown",vt),window.addEventListener("pointermove",Ft),window.addEventListener("pointerup",se);const L=new ResizeObserver(()=>{S&&(A.aspect=S.clientWidth/S.clientHeight,A.updateProjectionMatrix(),P.setSize(S.clientWidth,S.clientHeight))});L.observe(S);let Q=0,xt=performance.now(),Tt=0;const At=(Wt,nt,ht)=>{bi.explode();for(const wt of M){const Nt=wt.mesh.position.clone().sub(Wt),kt=Nt.length();if(kt<nt){wt.awake=!0;const ee=(1-kt/nt)*ht;Nt.normalize(),wt.vel.addScaledVector(Nt,ee),wt.vel.y+=ee*.42,wt.angVel.set((Math.random()-.5)*9,(Math.random()-.5)*9,(Math.random()-.5)*9)}}},Ot=Wt=>{const nt=Math.min(.04,(Wt-xt)/1e3);xt=Wt;const ht=nt*(E.current?.25:1),wt=Math.sin(Z)*Math.cos(ct)*X,Nt=Math.sin(ct)*X+4,kt=Math.cos(Z)*Math.cos(ct)*X;A.position.set(wt,Nt,kt),A.lookAt(0,6.5,0);const ee=[];for(const _t of R){if(_t.life-=ht,_t.kind!=="blackhole"&&(_t.vel.y-=26*ht),_t.mesh.position.addScaledVector(_t.vel,ht),_t.kind==="blackhole"){_t.vel.multiplyScalar(.95);for(const Oe of M){const Zt=_t.mesh.position.clone().sub(Oe.mesh.position),ne=Zt.length();ne<14&&ne>1&&(Oe.awake=!0,Zt.normalize(),Oe.vel.addScaledVector(Zt,48*ht),Oe.angVel.x+=ht*4)}_t.life<=.05&&!_t.exploded&&(_t.exploded=!0,At(_t.mesh.position,18,42))}else{let Oe=_t.mesh.position.y<=1;if(!Oe){for(const Zt of M)if(Zt.mesh.position.distanceTo(_t.mesh.position)<2){Oe=!0;break}}Oe&&!_t.exploded&&(_t.exploded=!0,At(_t.mesh.position,_t.kind==="cluster"?7.5:10.5,_t.kind==="cluster"?24:34),_t.life=0)}_t.life>0?ee.push(_t):y.remove(_t.mesh)}R=ee;let ce=0;for(const _t of M)_t.awake&&(_t.vel.y-=34*ht,_t.mesh.position.addScaledVector(_t.vel,ht),_t.mesh.rotation.x+=_t.angVel.x*ht,_t.mesh.rotation.y+=_t.angVel.y*ht,_t.mesh.rotation.z+=_t.angVel.z*ht,_t.mesh.position.y<.78&&(_t.mesh.position.y=.78,_t.vel.y*=-.32,_t.vel.x*=.82,_t.vel.z*=.82,_t.angVel.multiplyScalar(.8))),_t.mesh.position.distanceTo(_t.initPos)>1.8&&(_t.fallen=!0,ce++);for(const _t of M)!_t.awake&&_t.initPos.y>1.5&&(M.some(Zt=>Zt!==_t&&!Zt.fallen&&Math.abs(Zt.initPos.x-_t.initPos.x)<1.8&&Math.abs(Zt.initPos.z-_t.initPos.z)<1.8&&Math.abs(Zt.initPos.y-(_t.initPos.y-1.54))<.6)||(_t.awake=!0,_t.vel.set((Math.random()-.5)*2,-1,(Math.random()-.5)*2),_t.angVel.set((Math.random()-.5)*3,0,(Math.random()-.5)*3)));if(Tt+=nt,Tt>.15){Tt=0;const _t=M.length>0?Math.round(ce/M.length*100):0;p(_t)}P.render(y,A),Q=requestAnimationFrame(Ot)};return Q=requestAnimationFrame(Ot),()=>{cancelAnimationFrame(Q),L.disconnect(),P.domElement.removeEventListener("pointerdown",vt),window.removeEventListener("pointermove",Ft),window.removeEventListener("pointerup",se),P.dispose()}},[]);const D=S=>{var y;s(S),(y=b.current)==null||y.call(b,S),bi.pickup()};return U.jsxs("div",{className:"relative h-[560px] w-full overflow-hidden rounded-3xl bg-slate-100 shadow-xl select-none",children:[U.jsx("div",{ref:e,className:"h-full w-full cursor-crosshair"}),U.jsxs("div",{className:"pointer-events-none absolute inset-x-4 top-4 flex flex-wrap items-center justify-between gap-2",children:[U.jsx("div",{className:"pointer-events-auto flex flex-wrap items-center gap-1.5 rounded-2xl bg-white/90 p-1.5 shadow-lg backdrop-blur-md",children:[["tower","🗼 摩天塔"],["castle","🏰 城堡"],["pyramid","🔺 金字塔"],["arch","🌉 彩虹桥"]].map(([S,y])=>U.jsx("button",{onClick:()=>D(S),className:`rounded-xl px-3 py-1.5 text-xs font-bold transition cursor-pointer ${i===S?"bg-slate-900 text-white":"text-slate-600 hover:bg-slate-100"}`,children:y},S))}),U.jsxs("div",{className:"pointer-events-auto flex items-center gap-2 rounded-2xl bg-white/90 px-4 py-2 text-xs font-bold text-slate-800 shadow-lg backdrop-blur-md",children:[U.jsxs("span",{children:["💥 摧毁度 ",m,"%"]}),U.jsx("span",{className:"text-slate-400",children:"·"}),U.jsxs("span",{children:["开火 ",x," 次"]}),m>=70&&U.jsx("button",{onClick:()=>o(Math.max(100,m*100-x*40),`${i} · ${m}% (${x} shots)`),className:"ml-1 rounded-lg bg-amber-500 px-2.5 py-1 text-white hover:bg-amber-600 cursor-pointer",children:"提交成绩"})]})]}),U.jsxs("div",{className:"absolute bottom-4 left-1/2 flex -translate-x-1/2 flex-wrap items-center justify-center gap-2 rounded-2xl bg-white/92 p-2 shadow-xl backdrop-blur-md",children:[[["cannon","💣 冲击炮"],["cluster","🌠 五连霰弹"],["blackhole","🌀 黑洞引力弹"]].map(([S,y])=>U.jsx("button",{onClick:()=>f(S),className:`rounded-xl px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${l===S?"bg-amber-500 text-white shadow":"text-slate-700 hover:bg-slate-100"}`,children:y},S)),U.jsxs("button",{onClick:()=>h(S=>!S),className:`rounded-xl px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${d?"bg-indigo-600 text-white":"bg-slate-100 text-slate-700 hover:bg-slate-200"}`,children:["⏱️ ",d?"0.25x 慢动作中":"慢动作"]}),U.jsx("button",{onClick:()=>{var S;return(S=b.current)==null?void 0:S.call(b,i)},className:"rounded-xl bg-slate-900 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer",children:"🔄 重建"})]})]})},tp=[{name:"火",emoji:"🔥"},{name:"水",emoji:"💧"},{name:"土",emoji:"🌍"},{name:"风",emoji:"💨"},{name:"电",emoji:"⚡"},{name:"AI",emoji:"🤖"}],L3=({onGameOver:o})=>{const[e,i]=Kt.useState(tp),[s,l]=Kt.useState(null),[f,d]=Kt.useState(null),[h,m]=Kt.useState(!1),[p,x]=Kt.useState(null),[v,_]=Kt.useState(0),E=async(y,A)=>{m(!0);try{const P=await Pn.combineAlchemy(y.name,A.name),w=e.some(O=>O.name===P.name),I={name:P.name,emoji:P.emoji,firstDiscovery:P.isFirstDiscovery};w?bi.pickup():(i(O=>[I,...O]),bi.levelUp(),P.isFirstDiscovery&&_(O=>O+1)),x({a:y,b:A,res:I,isNew:!w,via:P.via})}catch{bi.explode()}finally{m(!1),l(null),d(null)}},b=y=>{h||(s?(d(y),E(s,y)):(l(y),bi.hit(1)))},D=()=>{if(h||e.length<2)return;const y=e[Math.floor(Math.random()*e.length)],A=e[Math.floor(Math.random()*e.length)];l(y),d(A),E(y,A)},S=(e.length-tp.length)*150+v*250;return U.jsxs("div",{className:"rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80",children:[U.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4",children:[U.jsxs("div",{className:"flex items-center gap-3 text-xs font-bold text-slate-600",children:[U.jsxs("span",{className:"rounded-full bg-slate-100 px-3 py-1",children:["已发现 ",e.length," 项"]}),U.jsxs("span",{className:"rounded-full bg-amber-50 px-3 py-1 text-amber-700",children:["🏆 首创 ",v]}),U.jsxs("span",{className:"rounded-full bg-sky-50 px-3 py-1 text-sky-700",children:["积分 ",S]})]}),U.jsxs("div",{className:"flex items-center gap-2",children:[U.jsxs("button",{onClick:D,disabled:h,className:"inline-flex items-center gap-1 rounded-full bg-slate-900 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer",children:[U.jsx(K1,{className:"h-3.5 w-3.5"})," 随机组合"]}),U.jsxs("button",{onClick:()=>o(S,`解锁 ${e.length} 元素 · ${v} 首创`),disabled:S===0,className:"inline-flex items-center gap-1 rounded-full bg-amber-400 px-3.5 py-1.5 text-xs font-bold text-slate-950 disabled:opacity-40 cursor-pointer",children:[U.jsx(Gx,{className:"h-3.5 w-3.5"})," 提交榜单"]}),U.jsx("button",{onClick:()=>{i(tp),l(null),d(null),x(null),_(0)},className:"rounded-full bg-slate-100 p-2 text-slate-500 hover:text-slate-900 cursor-pointer",children:U.jsx(j1,{className:"h-3.5 w-3.5"})})]})]}),U.jsxs("div",{className:"mt-5 flex flex-col items-center justify-center rounded-2xl bg-slate-50/90 p-7 ring-1 ring-slate-200/70",children:[U.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4",children:[U.jsx("button",{onClick:()=>l(null),className:`flex h-14 min-w-36 items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-4 text-sm font-bold transition cursor-pointer ${s?"border-slate-900 bg-white text-slate-900 shadow-sm":"border-slate-300 text-slate-400"}`,children:s?U.jsxs(U.Fragment,{children:[U.jsx("span",{className:"text-xl",children:s.emoji}),U.jsx("span",{children:s.name})]}):"点选元素 A"}),U.jsx("span",{className:"text-2xl font-black text-slate-300",children:"+"}),U.jsx("div",{className:`flex h-14 min-w-36 items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-4 text-sm font-bold ${f?"border-sky-500 bg-white text-slate-900 shadow-sm":"border-slate-300 text-slate-400"}`,children:f?U.jsxs(U.Fragment,{children:[U.jsx("span",{className:"text-xl",children:f.emoji}),U.jsx("span",{children:f.name})]}):"点选元素 B"})]}),p&&U.jsxs("div",{className:"mt-5 flex flex-wrap items-center justify-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-sm shadow-sm ring-1 ring-slate-200",children:[U.jsxs("span",{className:"text-slate-400",children:[p.a.emoji," ",p.a.name," + ",p.b.emoji," ",p.b.name," ="]}),U.jsxs("span",{className:"font-extrabold text-slate-900",children:[p.res.emoji," ",p.res.name]}),p.isNew&&U.jsx("span",{className:"rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-700",children:"新发现"}),p.res.firstDiscovery&&U.jsxs("span",{className:"inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-700",children:[U.jsx(J1,{className:"h-3 w-3"})," 全服首创"]})]})]}),U.jsx("div",{className:"mt-5 flex max-h-64 flex-wrap gap-2 overflow-y-auto p-1",children:e.map(y=>{const A=(s==null?void 0:s.name)===y.name;return U.jsxs("button",{onClick:()=>b(y),className:`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-bold transition cursor-pointer ${A?"bg-slate-900 text-white shadow-md":"bg-white text-slate-800 shadow-xs ring-1 ring-slate-200 hover:-translate-y-0.5 hover:ring-slate-400"}`,children:[U.jsx("span",{children:y.emoji}),U.jsx("span",{children:y.name})]},y.name)})})]})},U3=({games:o,initialGameSlug:e,isEmbed:i=!1,syncingGitHub:s,onSyncGitHub:l,onGamesMutated:f})=>{const[d,h]=Kt.useState("all"),[m,p]=Kt.useState(null),[x,v]=Kt.useState(!1),[_,E]=Kt.useState(null),[b,D]=Kt.useState(!1),[S,y]=Kt.useState([]),[A,P]=Kt.useState(!1),[w,I]=Kt.useState(null),[O,M]=Kt.useState(()=>localStorage.getItem("aigame_callsign")||"Player1"),[R,V]=Kt.useState(!1);Kt.useEffect(()=>{bi.muted=A},[A]),Kt.useEffect(()=>{if(x||!e||o.length===0)return;const B=o.find(G=>G.slug===e);B&&(v(!0),ct(B))},[e,o,x]);const W=[...o.filter(B=>B.mode==="builtin"||B.mode==="curated-external"&&!!B.coverImage)].sort((B,G)=>B.mode==="builtin"&&G.mode!=="builtin"?-1:G.mode==="builtin"&&B.mode!=="builtin"?1:G.likes-B.likes),Z=d==="community"?o.filter(B=>B.mode==="community-sandbox"):W.filter(B=>d==="builtin"?B.mode==="builtin":d==="3d"?!!B.is3D:!0),ct=async B=>{if(B.mode==="curated-external"){E(B),D(!1),Pn.recordPlay(B.slug).catch(()=>{});return}p(B),I(null),window.scrollTo({top:0,behavior:"smooth"});try{await Pn.recordPlay(B.slug);const G=await Pn.getGameDetail(B.slug);p(G.game),y(G.scores),f()}catch{y([])}},X=async B=>{const G=await Pn.likeGame(B);(m==null?void 0:m.slug)===B&&G.game&&p(G.game),(_==null?void 0:_.slug)===B&&G.game&&E(G.game),f()},tt=async B=>{if(B.preventDefault(),!(!m||!w||!O.trim())){V(!0);try{localStorage.setItem("aigame_callsign",O.trim());const G=await Pn.submitScore(m.slug,O.trim(),w.score,w.meta);y(G.scores),I(null)}finally{V(!1)}}};if(m){const B=(G,ut)=>{G>0&&I({score:G,meta:ut})};return U.jsxs("div",{className:"mx-auto max-w-5xl space-y-5",children:[U.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[U.jsxs("div",{className:"flex items-center gap-3",children:[U.jsxs("button",{onClick:()=>{i&&window.parent!==window?window.parent.postMessage("leave-arcade",window.location.origin):p(null)},className:"inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-sm ring-1 ring-slate-200 hover:bg-slate-50 cursor-pointer",children:[U.jsx(Fx,{className:"h-3.5 w-3.5"})," 返回",i?"游戏厅":"画廊"]}),U.jsx("h2",{className:"text-xl font-black tracking-tight text-slate-900",children:m.title})]}),U.jsxs("div",{className:"flex items-center gap-2",children:[m.mode==="builtin"&&U.jsxs("button",{onClick:()=>P(G=>!G),className:"inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 shadow-sm ring-1 ring-slate-200 hover:bg-slate-50 cursor-pointer",children:[A?U.jsx(iE,{className:"h-3.5 w-3.5 text-rose-500"}):U.jsx(eE,{className:"h-3.5 w-3.5 text-sky-500"}),A?"静音":"音效"]}),U.jsxs("button",{onClick:()=>X(m.slug),className:"inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm ring-1 ring-slate-200 hover:text-rose-500 cursor-pointer",children:[U.jsx(H1,{className:"h-3.5 w-3.5"})," ",m.likes]})]})]}),U.jsxs("div",{children:[m.slug==="sky-drift-3d"&&U.jsx(C3,{onGameOver:B}),m.slug==="cyber-highway-3d"&&U.jsx(N3,{onGameOver:B}),m.slug==="voxel-smash-3d"&&U.jsx(D3,{onGameOver:B}),m.slug==="synthesis-lab"&&U.jsx(L3,{onGameOver:B}),m.mode==="community-sandbox"&&m.htmlCode&&U.jsx("div",{className:"overflow-hidden rounded-3xl bg-slate-950 shadow-xl",children:U.jsx("iframe",{title:m.title,srcDoc:m.htmlCode,sandbox:"allow-scripts allow-pointer-lock",className:"h-[560px] w-full"})})]}),w&&U.jsxs("form",{onSubmit:tt,className:"flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-amber-50 p-4 ring-1 ring-amber-200",children:[U.jsxs("div",{className:"text-sm font-bold text-slate-800",children:["🏆 本局成绩 ",U.jsx("span",{className:"text-amber-600",children:w.score.toLocaleString()}),"（",w.meta,"）"]}),U.jsxs("div",{className:"flex items-center gap-2",children:[U.jsx("input",{value:O,onChange:G=>M(G.target.value),placeholder:"你的昵称",maxLength:20,className:"w-36 rounded-xl bg-white px-3 py-2 text-xs text-slate-900 ring-1 ring-slate-200 focus:outline-none"}),U.jsx("button",{type:"submit",disabled:R,className:"rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer",children:"上榜"})]})]}),U.jsxs("div",{className:"grid grid-cols-1 gap-4 md:grid-cols-3",children:[U.jsxs("div",{className:"md:col-span-2 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200/80",children:[U.jsx("div",{className:"text-xs font-bold uppercase tracking-wider text-slate-400",children:"玩法说明"}),U.jsx("p",{className:"mt-1.5 text-sm leading-relaxed text-slate-600",children:m.description}),U.jsxs("p",{className:"mt-2 text-xs text-slate-400",children:["操作：",m.controls]})]}),U.jsxs("div",{className:"rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200/80",children:[U.jsxs("div",{className:"flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400",children:[U.jsx(Gx,{className:"h-3.5 w-3.5 text-amber-500"})," 高分榜"]}),S.length===0?U.jsx("div",{className:"mt-3 text-xs text-slate-400",children:"成为第一位留名玩家"}):U.jsx("div",{className:"mt-3 space-y-2",children:S.slice(0,5).map((G,ut)=>U.jsxs("div",{className:"flex items-center justify-between text-xs",children:[U.jsxs("span",{className:"font-semibold text-slate-700",children:[ut+1,". ",G.playerName]}),U.jsx("span",{className:"font-mono font-bold text-sky-600",children:G.score.toLocaleString()})]},G.id))})]})]})]})}return U.jsxs("div",{className:"space-y-6",children:[U.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[U.jsx("div",{className:"flex flex-wrap items-center gap-1.5",children:[["all",`精选全部 (${W.length})`],["builtin",`⚡ 站内秒玩 (${W.filter(B=>B.mode==="builtin").length})`],["3d",`🧊 3D 大作 (${W.filter(B=>B.is3D).length})`],["community",`🧪 沙盒投稿 (${o.filter(B=>B.mode==="community-sandbox").length})`]].map(([B,G])=>U.jsx("button",{onClick:()=>h(B),className:`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${d===B?"bg-slate-900 text-white shadow-sm":"bg-white text-slate-600 ring-1 ring-slate-200/80 hover:bg-slate-100"}`,children:G},B))}),!1]}),U.jsx("div",{className:"grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3",children:Z.map(B=>U.jsx(dE,{game:B,onClick:()=>ct(B)},B.id))}),_&&U.jsx("div",{onClick:()=>E(null),className:"fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-sm",children:U.jsx("div",{onClick:B=>B.stopPropagation(),className:"w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl",children:b&&_.externalUrl?U.jsxs("div",{className:"relative",children:[U.jsxs("div",{className:"flex items-center justify-between border-b border-slate-100 px-5 py-3 text-xs",children:[U.jsx("span",{className:"font-bold text-slate-800",children:_.title}),U.jsxs("div",{className:"flex items-center gap-2",children:[U.jsx("a",{href:_.externalUrl,target:"_blank",rel:"noreferrer",className:"rounded-full bg-slate-900 px-3 py-1 font-bold text-white",children:"新窗口全屏 ↗"}),U.jsx("button",{onClick:()=>E(null),className:"rounded-full bg-slate-100 p-1.5 text-slate-500 hover:text-slate-900 cursor-pointer",children:U.jsx(ep,{className:"h-4 w-4"})})]})]}),U.jsx("iframe",{title:_.title,src:_.externalUrl,className:"h-[520px] w-full bg-slate-950",allow:"fullscreen; pointer-lock; gamepad"})]}):U.jsxs(U.Fragment,{children:[U.jsxs("div",{className:"relative aspect-[16/9] w-full overflow-hidden bg-slate-100",children:[_.coverImage?U.jsx("img",{src:_.coverImage,alt:_.title,className:"h-full w-full object-cover"}):U.jsx("div",{className:"flex h-full w-full items-center justify-center text-7xl",style:{background:`linear-gradient(135deg, ${_.accentColor}25, ${_.accentColor}65)`},children:_.coverEmoji}),U.jsx("button",{onClick:()=>E(null),className:"absolute right-4 top-4 rounded-full bg-white/90 p-2 text-slate-700 shadow-md hover:bg-white cursor-pointer",children:U.jsx(ep,{className:"h-4 w-4"})})]}),U.jsxs("div",{className:"p-6",children:[U.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[_.is3D&&U.jsx("span",{className:"rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-bold text-sky-700",children:"3D WebGL"}),_.modelUsed&&U.jsx("span",{className:"rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600",children:_.modelUsed}),_.sourceRepo&&U.jsxs("a",{href:`https://github.com/${_.sourceRepo}`,target:"_blank",rel:"noreferrer",className:"inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] text-slate-600 hover:bg-slate-200",children:[U.jsx(B1,{className:"h-3 w-3"})," ",_.sourceRepo]})]}),U.jsx("h3",{className:"mt-3 text-2xl font-black tracking-tight text-slate-900",children:_.title}),U.jsx("p",{className:"mt-2 text-sm leading-relaxed text-slate-600",children:_.description}),U.jsxs("div",{className:"mt-6 flex flex-wrap items-center gap-3",children:[_.externalUrl&&U.jsxs("a",{href:_.externalUrl,target:"_blank",rel:"noreferrer",className:"inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-slate-900 px-6 py-3 text-sm font-bold text-white shadow-lg hover:bg-slate-800 transition",children:["立即在浏览器开玩 ",U.jsx(Hx,{className:"h-4 w-4"})]}),U.jsx("button",{onClick:()=>D(!0),className:"rounded-2xl bg-slate-100 px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-200 cursor-pointer",children:"尝试站内嵌玩"}),_.sourceTweet&&U.jsx("a",{href:_.sourceTweet,target:"_blank",rel:"noreferrer",className:"rounded-2xl bg-slate-100 px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-200",children:"X 原帖 ↗"})]})]})]})})})]})},O3=[["all","全部"],["world-model","世界模型"],["ai-native-game","AI原生游戏"],["vibe-coding","Vibe Coding"],["ai-npc-engine","引擎 & NPC"],["open-source","开源"],["industry","行业"]],P3=({items:o,briefing:e,category:i,pipelineRunning:s,onCategoryChange:l,onTriggerPipeline:f})=>{const[d,h]=Kt.useState(!1),[m,p]=Kt.useState(!1),[x,v]=Kt.useState([]),[_,E]=Kt.useState({}),[b,D]=Kt.useState({configured:!1,baseUrl:"https://api.openai.com/v1",model:"gpt-4o-mini"}),[S,y]=Kt.useState(""),A=()=>{if(!e)return;const w=`# AI 游戏日报 (${e.date})

${e.headline}

${e.overview}

${e.highlights.map((I,O)=>`${O+1}. ${I.title} — ${I.insight}`).join(`
`)}`;navigator.clipboard.writeText(w),h(!0),setTimeout(()=>h(!1),1800)},P=async w=>{w.preventDefault();const I=await Pn.saveLlmConfig({apiKey:S,baseUrl:b.baseUrl,model:b.model});D(I),y("")};return U.jsxs("div",{className:"mx-auto max-w-3xl space-y-7",children:[e&&U.jsxs("section",{className:"rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80",children:[U.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[U.jsxs("span",{className:"font-mono text-xs font-bold uppercase tracking-wider text-sky-600",children:["AI 游戏日报 · ",e.date]}),U.jsxs("div",{className:"flex items-center gap-2",children:[U.jsxs("button",{onClick:A,className:"inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-200 cursor-pointer",children:[d?U.jsx(D1,{className:"h-3.5 w-3.5 text-emerald-600"}):U.jsx(U1,{className:"h-3.5 w-3.5"}),d?"已复制":"复制简报"]}),!1]})]}),U.jsx("h2",{className:"mt-2.5 text-xl font-black leading-snug text-slate-900",children:e.headline}),U.jsx("p",{className:"mt-2 text-sm leading-relaxed text-slate-600",children:e.overview}),U.jsx("div",{className:"mt-4 space-y-2 border-t border-slate-100 pt-4",children:e.highlights.slice(0,4).map((w,I)=>U.jsxs("div",{className:"flex items-start gap-2.5 text-sm",children:[U.jsxs("span",{className:"mt-0.5 font-mono text-xs font-bold text-slate-400",children:["0",I+1]}),U.jsxs("div",{className:"flex-1",children:[U.jsx("span",{className:"font-bold text-slate-800",children:w.title}),U.jsxs("span",{className:"text-slate-500",children:[" — ",w.insight]})]})]},I))})]}),U.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[U.jsx("div",{className:"flex flex-wrap gap-1.5",children:O3.map(([w,I])=>U.jsx("button",{onClick:()=>l(w),className:`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${i===w?"bg-slate-900 text-white":"bg-white text-slate-600 ring-1 ring-slate-200/80 hover:bg-slate-100"}`,children:I},w))}),!1]}),U.jsx("div",{className:"divide-y divide-slate-200/70 overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200/80",children:o.map((w,I)=>U.jsxs("a",{href:w.url,target:"_blank",rel:"noreferrer",className:"group flex items-start justify-between gap-4 p-5 transition hover:bg-slate-50/80",children:[U.jsxs("div",{className:"flex items-start gap-3.5 min-w-0",children:[U.jsx("span",{className:"mt-0.5 w-5 shrink-0 font-mono text-sm font-bold text-slate-300 group-hover:text-sky-500",children:I+1}),U.jsxs("div",{className:"min-w-0",children:[U.jsx("h3",{className:"text-[15px] font-bold leading-snug text-slate-900 group-hover:text-sky-600 transition-colors",children:w.title}),U.jsx("p",{className:"mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500",children:w.summary}),U.jsxs("div",{className:"mt-2 flex flex-wrap items-center gap-3 text-[11px] text-slate-400",children:[U.jsx("span",{children:w.sourceName}),U.jsxs("span",{children:["双评 ",w.finalScore]}),w.clusterCount>1&&U.jsxs("span",{className:"inline-flex items-center gap-1 text-emerald-600 font-medium",children:[U.jsx(V1,{className:"h-3 w-3"})," ",w.clusterCount,"源聚簇"]})]})]})]}),U.jsxs("div",{className:"flex shrink-0 flex-col items-end gap-2",children:[U.jsxs("span",{className:"inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-0.5 font-mono text-xs font-bold text-orange-600",children:[U.jsx(I1,{className:"h-3 w-3"})," ",w.heatScore]}),U.jsx(Hx,{className:"h-3.5 w-3.5 text-slate-300 group-hover:text-slate-600"})]})]},w.id))}),m&&U.jsx("div",{onClick:()=>p(!1),className:"fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm",children:U.jsxs("div",{onClick:w=>w.stopPropagation(),className:"max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl space-y-5",children:[U.jsxs("div",{className:"flex items-center justify-between",children:[U.jsx("h3",{className:"text-lg font-black text-slate-900",children:"AIHOT 策展引擎配置（信源 & 模型）"}),U.jsx("button",{onClick:()=>p(!1),className:"rounded-full bg-slate-100 p-1.5 text-slate-500 hover:text-slate-900 cursor-pointer",children:U.jsx(ep,{className:"h-4 w-4"})})]}),U.jsxs("form",{onSubmit:P,className:"space-y-2.5 rounded-2xl bg-slate-50 p-4",children:[U.jsxs("div",{className:"flex items-center justify-between text-xs font-bold text-slate-700",children:[U.jsx("span",{children:"可选：连接 OpenAI 兼容大模型（双评 + 中文精编 + 炼金无限合成）"}),U.jsx("span",{className:b.configured?"text-emerald-600":"text-slate-400",children:b.configured?`已启用 ${b.model}`:"零 Key 启发式模式"})]}),U.jsxs("div",{className:"grid grid-cols-1 gap-2 sm:grid-cols-3",children:[U.jsx("input",{value:b.baseUrl,onChange:w=>D({...b,baseUrl:w.target.value}),placeholder:"Base URL",className:"rounded-xl bg-white px-3 py-2 text-xs ring-1 ring-slate-200"}),U.jsx("input",{value:b.model,onChange:w=>D({...b,model:w.target.value}),placeholder:"Model",className:"rounded-xl bg-white px-3 py-2 text-xs ring-1 ring-slate-200"}),U.jsx("input",{type:"password",value:S,onChange:w=>y(w.target.value),placeholder:"API Key（留空关闭）",className:"rounded-xl bg-white px-3 py-2 text-xs ring-1 ring-slate-200"})]}),U.jsx("button",{type:"submit",className:"rounded-xl bg-slate-900 px-4 py-1.5 text-xs font-bold text-white cursor-pointer",children:"保存模型配置"})]}),U.jsxs("div",{className:"space-y-2",children:[U.jsx("div",{className:"text-xs font-bold text-slate-500",children:"已解耦信源（industry/sources.json）"}),x.map(w=>U.jsxs("div",{className:"flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs",children:[U.jsxs("div",{children:[U.jsx("div",{className:"font-bold text-slate-800",children:w.name}),U.jsx("div",{className:"text-slate-400",children:w.description})]}),U.jsx("button",{onClick:async()=>{const I=await Pn.toggleSource(w.id,!w.enabled);v(I.sources)},className:`rounded-full px-3 py-1 font-bold cursor-pointer ${w.enabled?"bg-emerald-100 text-emerald-700":"bg-slate-200 text-slate-500"}`,children:w.enabled?"启用":"停用"})]},w.id))]}),_["score.md"]&&U.jsxs("div",{children:[U.jsx("div",{className:"text-xs font-bold text-slate-500 mb-1.5",children:"双评提示词预览（industry/prompts/score.md）"}),U.jsx("pre",{className:"max-h-40 overflow-auto rounded-xl bg-slate-900 p-3 font-mono text-[11px] text-slate-200 whitespace-pre-wrap",children:_["score.md"]})]})]})})]})},I3=`<!doctype html>
<html>
<head><meta charset="utf-8"/><style>html,body{margin:0;height:100%;overflow:hidden;background:#0f172a;font-family:sans-serif;}</style></head>
<body>
<script type="module">
import * as THREE from 'https://unpkg.com/three@0.170.0/build/three.module.js';
const scene = new THREE.Scene();
scene.background = new THREE.Color('#0f172a');
const camera = new THREE.PerspectiveCamera(60, innerWidth/innerHeight, 0.1, 100);
camera.position.set(0, 2.5, 6);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0x38bdf8, 0xf43f5e, 1.4));
const cubes = [];
for (let i = 0; i < 18; i++) {
  const m = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.45, 0),
    new THREE.MeshStandardMaterial({ color: new THREE.Color().setHSL(i/18, 0.8, 0.6), flatShading: true })
  );
  m.position.set((Math.random()-0.5)*6, (Math.random()-0.5)*4, (Math.random()-0.5)*4);
  scene.add(m); cubes.push(m);
}
window.addEventListener('pointerdown', () => cubes.forEach(c => c.scale.setScalar(1.6)));
function loop(t) {
  cubes.forEach((c, i) => {
    c.rotation.x = t*0.001 + i;
    c.rotation.y = t*0.0014 + i;
    c.scale.lerp(new THREE.Vector3(1,1,1), 0.08);
  });
  renderer.render(scene, camera);
  requestAnimationFrame(loop);
}
loop(0);
<\/script>
</body>
</html>`,z3=({onPublished:o})=>{const[e,i]=Kt.useState("3D 水晶引力球 · Crystal Bounce"),[s,l]=Kt.useState("用 AI 生成的单文件 Three.js 3D 互动玩具"),[f,d]=Kt.useState("VibeCoder"),[h,m]=Kt.useState("💎"),[p,x]=Kt.useState(I3),[v,_]=Kt.useState(0),[E,b]=Kt.useState(!1),D=async S=>{if(S.preventDefault(),!(!e.trim()||!p.trim())){b(!0);try{await Pn.publishSandboxGame({title:e,subtitle:s,description:s,authorName:f,controls:"点击画面或使用键鼠交互",coverEmoji:h,accentColor:"#0ea5e9",htmlCode:p}),o()}finally{b(!1)}}};return U.jsxs("div",{className:"mx-auto max-w-5xl space-y-5",children:[U.jsxs("div",{className:"text-center",children:[U.jsx("h2",{className:"text-2xl font-black text-slate-900",children:"投稿你的 AI 游戏"}),U.jsx("p",{className:"mt-1 text-sm text-slate-500",children:"把 Claude / Gemini / ChatGPT 生成的单文件 HTML / Three.js 游戏代码贴进来，右侧实时试玩，一键上架到首页画廊"})]}),U.jsxs("div",{className:"grid grid-cols-1 gap-5 lg:grid-cols-2",children:[U.jsxs("div",{className:"flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200/80",children:[U.jsxs("div",{className:"flex items-center justify-between border-b border-slate-100 px-4 py-3 text-xs font-bold text-slate-500",children:[U.jsx("span",{children:"HTML / Three.js 单文件代码"}),U.jsxs("button",{onClick:()=>_(S=>S+1),className:"inline-flex items-center gap-1 rounded-full bg-slate-900 px-3 py-1 text-white cursor-pointer",children:[U.jsx(X1,{className:"h-3 w-3 fill-current"})," 运行预览"]})]}),U.jsx("textarea",{value:p,onChange:S=>x(S.target.value),spellCheck:!1,className:"h-[420px] w-full resize-none bg-slate-950 p-4 font-mono text-xs leading-relaxed text-sky-200 focus:outline-none"})]}),U.jsx("div",{className:"overflow-hidden rounded-3xl bg-slate-950 shadow-sm ring-1 ring-slate-200/80",children:U.jsx("iframe",{title:"preview",srcDoc:p,sandbox:"allow-scripts allow-pointer-lock",className:"h-[468px] w-full"},v)})]}),U.jsxs("form",{onSubmit:D,className:"flex flex-wrap items-center gap-3 rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-200/80",children:[U.jsx("input",{value:h,onChange:S=>m(S.target.value),className:"w-14 rounded-xl bg-slate-100 py-2.5 text-center text-base focus:outline-none"}),U.jsx("input",{value:e,onChange:S=>i(S.target.value),placeholder:"游戏标题",required:!0,className:"min-w-44 flex-1 rounded-xl bg-slate-100 px-3.5 py-2.5 text-xs font-semibold text-slate-900 focus:outline-none"}),U.jsx("input",{value:s,onChange:S=>l(S.target.value),placeholder:"一句话简介",className:"min-w-48 flex-1 rounded-xl bg-slate-100 px-3.5 py-2.5 text-xs text-slate-700 focus:outline-none"}),U.jsx("input",{value:f,onChange:S=>d(S.target.value),placeholder:"作者名",className:"w-32 rounded-xl bg-slate-100 px-3.5 py-2.5 text-xs text-slate-700 focus:outline-none"}),U.jsxs("button",{type:"submit",disabled:E,className:"inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-slate-800 disabled:opacity-50 cursor-pointer",children:[U.jsx(q1,{className:"h-3.5 w-3.5"})," ",E?"发布中...":"发布到画廊"]})]})]})};function B3(){const o=new URLSearchParams(window.location.search),e=o.get("tab"),i=o.get("game"),s=o.get("embed")==="1";return{tab:e==="news"?"news":e==="submit"?"submit":"games",gameSlug:i,isEmbed:s}}function F3(){const o=B3(),[e,i]=Kt.useState(o.tab),[s]=Kt.useState(o.gameSlug),[l]=Kt.useState(o.isEmbed),[f,d]=Kt.useState([]),[h,m]=Kt.useState([]),[p,x]=Kt.useState(null),[v,_]=Kt.useState("all"),[E,b]=Kt.useState(!1),[D,S]=Kt.useState(!1),[y,A]=Kt.useState(null),P=R=>{A(R),setTimeout(()=>A(null),3500)},w=Kt.useCallback(async()=>{const R=await Pn.getGames();d(R.games)},[]),I=Kt.useCallback(async()=>{const[R,V]=await Promise.all([Pn.getNews({category:v}),Pn.getBriefings()]);m(R.items),x(V.briefings[0]||null)},[v]);Kt.useEffect(()=>{w()},[w]),Kt.useEffect(()=>{I()},[I]);const O=async()=>{S(!0);try{const R=await Pn.syncGitHubGames();d(R.games),P(`🐙 已从 GitHub 同步 ${R.summary.totalParsed} 款 3D & 爆款 AI 游戏！`)}catch{P("⚠️ GitHub 同步暂时受限，请稍后再试")}finally{S(!1)}},M=async()=>{b(!0);try{const{run:R}=await Pn.runPipeline();await I(),P(`⚡ ${R.message}`)}finally{b(!1)}};return U.jsxs("div",{className:"min-h-screen flex flex-col",children:[!l&&U.jsx("header",{className:"relative pt-8 pb-6",children:U.jsxs("div",{className:"mx-auto flex max-w-6xl flex-col items-center justify-center gap-4 px-5 text-center",children:[U.jsx("div",{className:"w-full flex justify-start sm:absolute sm:left-6 sm:top-8 sm:w-auto",children:U.jsxs("a",{href:lE,className:"inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-sm ring-1 ring-slate-200 hover:bg-slate-50 transition",children:[U.jsx(Fx,{className:"h-3.5 w-3.5"})," 返回桌面"]})}),U.jsxs("button",{onClick:()=>i("games"),className:"text-3xl sm:text-4xl font-black tracking-tight text-slate-900 hover:opacity-80 transition cursor-pointer",children:["AIGAME",U.jsx("span",{className:"text-sky-500",children:".FUN"})]}),U.jsx("nav",{className:"inline-flex items-center gap-1 rounded-full bg-white p-1 shadow-sm ring-1 ring-slate-200/80",children:[["games","🎮 AI 游戏画廊"],["news","📰 AI 游戏资讯"],["submit","✨ 沙盒试玩"]].map(([R,V])=>U.jsx("button",{onClick:()=>i(R),className:`rounded-full px-4 py-1.5 text-xs font-bold transition cursor-pointer ${e===R?"bg-slate-900 text-white":"text-slate-600 hover:text-slate-900"}`,children:V},R))})]})}),y&&U.jsx("div",{className:"fixed bottom-5 right-5 z-50 rounded-2xl bg-slate-900 px-4 py-3 text-xs font-semibold text-white shadow-xl",children:y}),U.jsxs("main",{className:`mx-auto w-full max-w-6xl flex-1 ${l?"px-3 py-3":"px-5 pb-16"}`,children:[e==="games"&&U.jsx(U3,{games:f,initialGameSlug:s,isEmbed:l,syncingGitHub:D,onSyncGitHub:O,onGamesMutated:w}),e==="news"&&U.jsx(P3,{items:h,briefing:p,category:v,pipelineRunning:E,onCategoryChange:_,onTriggerPipeline:M}),e==="submit"&&U.jsx(z3,{onPublished:async()=>{await w(),i("games"),P("🎉 已保存到本地画廊！")}})]}),!l&&U.jsx("footer",{className:"py-8 text-center text-xs text-slate-400",children:"AIGAME.FUN · 灵感致敬 neal.fun & aihot.news · 开源聚合 awesome-gpt-astra-6.3-games / awesome-claude-fable-games / awesome-ai-games"})]})}T1.createRoot(document.getElementById("root")).render(U.jsx(v1.StrictMode,{children:U.jsx(F3,{})}));
