(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const f of c.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&r(f)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var Sd={exports:{}},Go={};var l_;function P1(){if(l_)return Go;l_=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,l,c){var f=null;if(c!==void 0&&(f=""+c),l.key!==void 0&&(f=""+l.key),"key"in l){c={};for(var p in l)p!=="key"&&(c[p]=l[p])}else c=l;return l=c.ref,{$$typeof:s,type:r,key:f,ref:l!==void 0?l:null,props:c}}return Go.Fragment=e,Go.jsx=i,Go.jsxs=i,Go}var c_;function I1(){return c_||(c_=1,Sd.exports=P1()),Sd.exports}var I=I1(),bd={exports:{}},Vo={},Ed={exports:{}},Md={};var u_;function F1(){return u_||(u_=1,(function(s){function e(O,k){var le=O.length;O.push(k);e:for(;0<le;){var _e=le-1>>>1,Ee=O[_e];if(0<l(Ee,k))O[_e]=k,O[le]=Ee,le=_e;else break e}}function i(O){return O.length===0?null:O[0]}function r(O){if(O.length===0)return null;var k=O[0],le=O.pop();if(le!==k){O[0]=le;e:for(var _e=0,Ee=O.length,P=Ee>>>1;_e<P;){var $=2*(_e+1)-1,ye=O[$],Re=$+1,Le=O[Re];if(0>l(ye,le))Re<Ee&&0>l(Le,ye)?(O[_e]=Le,O[Re]=le,_e=Re):(O[_e]=ye,O[$]=le,_e=$);else if(Re<Ee&&0>l(Le,le))O[_e]=Le,O[Re]=le,_e=Re;else break e}}return k}function l(O,k){var le=O.sortIndex-k.sortIndex;return le!==0?le:O.id-k.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;s.unstable_now=function(){return c.now()}}else{var f=Date,p=f.now();s.unstable_now=function(){return f.now()-p}}var m=[],h=[],x=1,_=null,g=3,b=!1,E=!1,w=!1,y=!1,S=typeof setTimeout=="function"?setTimeout:null,A=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function D(O){for(var k=i(h);k!==null;){if(k.callback===null)r(h);else if(k.startTime<=O)r(h),k.sortIndex=k.expirationTime,e(m,k);else break;k=i(h)}}function B(O){if(w=!1,D(O),!E)if(i(m)!==null)E=!0,U||(U=!0,J());else{var k=i(h);k!==null&&j(B,k.startTime-O)}}var U=!1,F=-1,T=5,z=-1;function Y(){return y?!0:!(s.unstable_now()-z<T)}function G(){if(y=!1,U){var O=s.unstable_now();z=O;var k=!0;try{e:{E=!1,w&&(w=!1,A(F),F=-1),b=!0;var le=g;try{t:{for(D(O),_=i(m);_!==null&&!(_.expirationTime>O&&Y());){var _e=_.callback;if(typeof _e=="function"){_.callback=null,g=_.priorityLevel;var Ee=_e(_.expirationTime<=O);if(O=s.unstable_now(),typeof Ee=="function"){_.callback=Ee,D(O),k=!0;break t}_===i(m)&&r(m),D(O)}else r(m);_=i(m)}if(_!==null)k=!0;else{var P=i(h);P!==null&&j(B,P.startTime-O),k=!1}}break e}finally{_=null,g=le,b=!1}k=void 0}}finally{k?J():U=!1}}}var J;if(typeof N=="function")J=function(){N(G)};else if(typeof MessageChannel<"u"){var fe=new MessageChannel,me=fe.port2;fe.port1.onmessage=G,J=function(){me.postMessage(null)}}else J=function(){S(G,0)};function j(O,k){F=S(function(){O(s.unstable_now())},k)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(O){O.callback=null},s.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):T=0<O?Math.floor(1e3/O):5},s.unstable_getCurrentPriorityLevel=function(){return g},s.unstable_next=function(O){switch(g){case 1:case 2:case 3:var k=3;break;default:k=g}var le=g;g=k;try{return O()}finally{g=le}},s.unstable_requestPaint=function(){y=!0},s.unstable_runWithPriority=function(O,k){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var le=g;g=O;try{return k()}finally{g=le}},s.unstable_scheduleCallback=function(O,k,le){var _e=s.unstable_now();switch(typeof le=="object"&&le!==null?(le=le.delay,le=typeof le=="number"&&0<le?_e+le:_e):le=_e,O){case 1:var Ee=-1;break;case 2:Ee=250;break;case 5:Ee=1073741823;break;case 4:Ee=1e4;break;default:Ee=5e3}return Ee=le+Ee,O={id:x++,callback:k,priorityLevel:O,startTime:le,expirationTime:Ee,sortIndex:-1},le>_e?(O.sortIndex=le,e(h,O),i(m)===null&&O===i(h)&&(w?(A(F),F=-1):w=!0,j(B,le-_e))):(O.sortIndex=Ee,e(m,O),E||b||(E=!0,U||(U=!0,J()))),O},s.unstable_shouldYield=Y,s.unstable_wrapCallback=function(O){var k=g;return function(){var le=g;g=k;try{return O.apply(this,arguments)}finally{g=le}}}})(Md)),Md}var f_;function z1(){return f_||(f_=1,Ed.exports=F1()),Ed.exports}var Td={exports:{}},rt={};var d_;function B1(){if(d_)return rt;d_=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),f=Symbol.for("react.context"),p=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),g=Symbol.iterator;function b(P){return P===null||typeof P!="object"?null:(P=g&&P[g]||P["@@iterator"],typeof P=="function"?P:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,y={};function S(P,$,ye){this.props=P,this.context=$,this.refs=y,this.updater=ye||E}S.prototype.isReactComponent={},S.prototype.setState=function(P,$){if(typeof P!="object"&&typeof P!="function"&&P!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,P,$,"setState")},S.prototype.forceUpdate=function(P){this.updater.enqueueForceUpdate(this,P,"forceUpdate")};function A(){}A.prototype=S.prototype;function N(P,$,ye){this.props=P,this.context=$,this.refs=y,this.updater=ye||E}var D=N.prototype=new A;D.constructor=N,w(D,S.prototype),D.isPureReactComponent=!0;var B=Array.isArray;function U(){}var F={H:null,A:null,T:null,S:null},T=Object.prototype.hasOwnProperty;function z(P,$,ye){var Re=ye.ref;return{$$typeof:s,type:P,key:$,ref:Re!==void 0?Re:null,props:ye}}function Y(P,$){return z(P.type,$,P.props)}function G(P){return typeof P=="object"&&P!==null&&P.$$typeof===s}function J(P){var $={"=":"=0",":":"=2"};return"$"+P.replace(/[=:]/g,function(ye){return $[ye]})}var fe=/\/+/g;function me(P,$){return typeof P=="object"&&P!==null&&P.key!=null?J(""+P.key):$.toString(36)}function j(P){switch(P.status){case"fulfilled":return P.value;case"rejected":throw P.reason;default:switch(typeof P.status=="string"?P.then(U,U):(P.status="pending",P.then(function($){P.status==="pending"&&(P.status="fulfilled",P.value=$)},function($){P.status==="pending"&&(P.status="rejected",P.reason=$)})),P.status){case"fulfilled":return P.value;case"rejected":throw P.reason}}throw P}function O(P,$,ye,Re,Le){var oe=typeof P;(oe==="undefined"||oe==="boolean")&&(P=null);var Se=!1;if(P===null)Se=!0;else switch(oe){case"bigint":case"string":case"number":Se=!0;break;case"object":switch(P.$$typeof){case s:case e:Se=!0;break;case x:return Se=P._init,O(Se(P._payload),$,ye,Re,Le)}}if(Se)return Le=Le(P),Se=Re===""?"."+me(P,0):Re,B(Le)?(ye="",Se!=null&&(ye=Se.replace(fe,"$&/")+"/"),O(Le,$,ye,"",function(et){return et})):Le!=null&&(G(Le)&&(Le=Y(Le,ye+(Le.key==null||P&&P.key===Le.key?"":(""+Le.key).replace(fe,"$&/")+"/")+Se)),$.push(Le)),1;Se=0;var Te=Re===""?".":Re+":";if(B(P))for(var He=0;He<P.length;He++)Re=P[He],oe=Te+me(Re,He),Se+=O(Re,$,ye,oe,Le);else if(He=b(P),typeof He=="function")for(P=He.call(P),He=0;!(Re=P.next()).done;)Re=Re.value,oe=Te+me(Re,He++),Se+=O(Re,$,ye,oe,Le);else if(oe==="object"){if(typeof P.then=="function")return O(j(P),$,ye,Re,Le);throw $=String(P),Error("Objects are not valid as a React child (found: "+($==="[object Object]"?"object with keys {"+Object.keys(P).join(", ")+"}":$)+"). If you meant to render a collection of children, use an array instead.")}return Se}function k(P,$,ye){if(P==null)return P;var Re=[],Le=0;return O(P,Re,"","",function(oe){return $.call(ye,oe,Le++)}),Re}function le(P){if(P._status===-1){var $=P._result;$=$(),$.then(function(ye){(P._status===0||P._status===-1)&&(P._status=1,P._result=ye)},function(ye){(P._status===0||P._status===-1)&&(P._status=2,P._result=ye)}),P._status===-1&&(P._status=0,P._result=$)}if(P._status===1)return P._result.default;throw P._result}var _e=typeof reportError=="function"?reportError:function(P){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var $=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof P=="object"&&P!==null&&typeof P.message=="string"?String(P.message):String(P),error:P});if(!window.dispatchEvent($))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",P);return}console.error(P)},Ee={map:k,forEach:function(P,$,ye){k(P,function(){$.apply(this,arguments)},ye)},count:function(P){var $=0;return k(P,function(){$++}),$},toArray:function(P){return k(P,function($){return $})||[]},only:function(P){if(!G(P))throw Error("React.Children.only expected to receive a single React element child.");return P}};return rt.Activity=_,rt.Children=Ee,rt.Component=S,rt.Fragment=i,rt.Profiler=l,rt.PureComponent=N,rt.StrictMode=r,rt.Suspense=m,rt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=F,rt.__COMPILER_RUNTIME={__proto__:null,c:function(P){return F.H.useMemoCache(P)}},rt.cache=function(P){return function(){return P.apply(null,arguments)}},rt.cacheSignal=function(){return null},rt.cloneElement=function(P,$,ye){if(P==null)throw Error("The argument must be a React element, but you passed "+P+".");var Re=w({},P.props),Le=P.key;if($!=null)for(oe in $.key!==void 0&&(Le=""+$.key),$)!T.call($,oe)||oe==="key"||oe==="__self"||oe==="__source"||oe==="ref"&&$.ref===void 0||(Re[oe]=$[oe]);var oe=arguments.length-2;if(oe===1)Re.children=ye;else if(1<oe){for(var Se=Array(oe),Te=0;Te<oe;Te++)Se[Te]=arguments[Te+2];Re.children=Se}return z(P.type,Le,Re)},rt.createContext=function(P){return P={$$typeof:f,_currentValue:P,_currentValue2:P,_threadCount:0,Provider:null,Consumer:null},P.Provider=P,P.Consumer={$$typeof:c,_context:P},P},rt.createElement=function(P,$,ye){var Re,Le={},oe=null;if($!=null)for(Re in $.key!==void 0&&(oe=""+$.key),$)T.call($,Re)&&Re!=="key"&&Re!=="__self"&&Re!=="__source"&&(Le[Re]=$[Re]);var Se=arguments.length-2;if(Se===1)Le.children=ye;else if(1<Se){for(var Te=Array(Se),He=0;He<Se;He++)Te[He]=arguments[He+2];Le.children=Te}if(P&&P.defaultProps)for(Re in Se=P.defaultProps,Se)Le[Re]===void 0&&(Le[Re]=Se[Re]);return z(P,oe,Le)},rt.createRef=function(){return{current:null}},rt.forwardRef=function(P){return{$$typeof:p,render:P}},rt.isValidElement=G,rt.lazy=function(P){return{$$typeof:x,_payload:{_status:-1,_result:P},_init:le}},rt.memo=function(P,$){return{$$typeof:h,type:P,compare:$===void 0?null:$}},rt.startTransition=function(P){var $=F.T,ye={};F.T=ye;try{var Re=P(),Le=F.S;Le!==null&&Le(ye,Re),typeof Re=="object"&&Re!==null&&typeof Re.then=="function"&&Re.then(U,_e)}catch(oe){_e(oe)}finally{$!==null&&ye.types!==null&&($.types=ye.types),F.T=$}},rt.unstable_useCacheRefresh=function(){return F.H.useCacheRefresh()},rt.use=function(P){return F.H.use(P)},rt.useActionState=function(P,$,ye){return F.H.useActionState(P,$,ye)},rt.useCallback=function(P,$){return F.H.useCallback(P,$)},rt.useContext=function(P){return F.H.useContext(P)},rt.useDebugValue=function(){},rt.useDeferredValue=function(P,$){return F.H.useDeferredValue(P,$)},rt.useEffect=function(P,$){return F.H.useEffect(P,$)},rt.useEffectEvent=function(P){return F.H.useEffectEvent(P)},rt.useId=function(){return F.H.useId()},rt.useImperativeHandle=function(P,$,ye){return F.H.useImperativeHandle(P,$,ye)},rt.useInsertionEffect=function(P,$){return F.H.useInsertionEffect(P,$)},rt.useLayoutEffect=function(P,$){return F.H.useLayoutEffect(P,$)},rt.useMemo=function(P,$){return F.H.useMemo(P,$)},rt.useOptimistic=function(P,$){return F.H.useOptimistic(P,$)},rt.useReducer=function(P,$,ye){return F.H.useReducer(P,$,ye)},rt.useRef=function(P){return F.H.useRef(P)},rt.useState=function(P){return F.H.useState(P)},rt.useSyncExternalStore=function(P,$,ye){return F.H.useSyncExternalStore(P,$,ye)},rt.useTransition=function(){return F.H.useTransition()},rt.version="19.2.3",rt}var h_;function ip(){return h_||(h_=1,Td.exports=B1()),Td.exports}var Ad={exports:{}},Un={};var p_;function k1(){if(p_)return Un;p_=1;var s=ip();function e(m){var h="https://react.dev/errors/"+m;if(1<arguments.length){h+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)h+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+m+"; visit "+h+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(m,h,x){var _=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:_==null?null:""+_,children:m,containerInfo:h,implementation:x}}var f=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(m,h){if(m==="font")return"";if(typeof h=="string")return h==="use-credentials"?h:""}return Un.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Un.createPortal=function(m,h){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!h||h.nodeType!==1&&h.nodeType!==9&&h.nodeType!==11)throw Error(e(299));return c(m,h,null,x)},Un.flushSync=function(m){var h=f.T,x=r.p;try{if(f.T=null,r.p=2,m)return m()}finally{f.T=h,r.p=x,r.d.f()}},Un.preconnect=function(m,h){typeof m=="string"&&(h?(h=h.crossOrigin,h=typeof h=="string"?h==="use-credentials"?h:"":void 0):h=null,r.d.C(m,h))},Un.prefetchDNS=function(m){typeof m=="string"&&r.d.D(m)},Un.preinit=function(m,h){if(typeof m=="string"&&h&&typeof h.as=="string"){var x=h.as,_=p(x,h.crossOrigin),g=typeof h.integrity=="string"?h.integrity:void 0,b=typeof h.fetchPriority=="string"?h.fetchPriority:void 0;x==="style"?r.d.S(m,typeof h.precedence=="string"?h.precedence:void 0,{crossOrigin:_,integrity:g,fetchPriority:b}):x==="script"&&r.d.X(m,{crossOrigin:_,integrity:g,fetchPriority:b,nonce:typeof h.nonce=="string"?h.nonce:void 0})}},Un.preinitModule=function(m,h){if(typeof m=="string")if(typeof h=="object"&&h!==null){if(h.as==null||h.as==="script"){var x=p(h.as,h.crossOrigin);r.d.M(m,{crossOrigin:x,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0})}}else h==null&&r.d.M(m)},Un.preload=function(m,h){if(typeof m=="string"&&typeof h=="object"&&h!==null&&typeof h.as=="string"){var x=h.as,_=p(x,h.crossOrigin);r.d.L(m,x,{crossOrigin:_,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,type:typeof h.type=="string"?h.type:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0,referrerPolicy:typeof h.referrerPolicy=="string"?h.referrerPolicy:void 0,imageSrcSet:typeof h.imageSrcSet=="string"?h.imageSrcSet:void 0,imageSizes:typeof h.imageSizes=="string"?h.imageSizes:void 0,media:typeof h.media=="string"?h.media:void 0})}},Un.preloadModule=function(m,h){if(typeof m=="string")if(h){var x=p(h.as,h.crossOrigin);r.d.m(m,{as:typeof h.as=="string"&&h.as!=="script"?h.as:void 0,crossOrigin:x,integrity:typeof h.integrity=="string"?h.integrity:void 0})}else r.d.m(m)},Un.requestFormReset=function(m){r.d.r(m)},Un.unstable_batchedUpdates=function(m,h){return m(h)},Un.useFormState=function(m,h,x){return f.H.useFormState(m,h,x)},Un.useFormStatus=function(){return f.H.useHostTransitionStatus()},Un.version="19.2.3",Un}var m_;function H1(){if(m_)return Ad.exports;m_=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Ad.exports=k1(),Ad.exports}var g_;function G1(){if(g_)return Vo;g_=1;var s=z1(),e=ip(),i=H1();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){var n=t,a=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(a=n.return),t=n.return;while(t)}return n.tag===3?a:null}function f(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(c(t)!==t)throw Error(r(188))}function h(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,o=n;;){var u=a.return;if(u===null)break;var d=u.alternate;if(d===null){if(o=u.return,o!==null){a=o;continue}break}if(u.child===d.child){for(d=u.child;d;){if(d===a)return m(u),t;if(d===o)return m(u),n;d=d.sibling}throw Error(r(188))}if(a.return!==o.return)a=u,o=d;else{for(var v=!1,C=u.child;C;){if(C===a){v=!0,a=u,o=d;break}if(C===o){v=!0,o=u,a=d;break}C=C.sibling}if(!v){for(C=d.child;C;){if(C===a){v=!0,a=d,o=u;break}if(C===o){v=!0,o=d,a=u;break}C=C.sibling}if(!v)throw Error(r(189))}}if(a.alternate!==o)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function x(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=x(t),n!==null)return n;t=t.sibling}return null}var _=Object.assign,g=Symbol.for("react.element"),b=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),w=Symbol.for("react.fragment"),y=Symbol.for("react.strict_mode"),S=Symbol.for("react.profiler"),A=Symbol.for("react.consumer"),N=Symbol.for("react.context"),D=Symbol.for("react.forward_ref"),B=Symbol.for("react.suspense"),U=Symbol.for("react.suspense_list"),F=Symbol.for("react.memo"),T=Symbol.for("react.lazy"),z=Symbol.for("react.activity"),Y=Symbol.for("react.memo_cache_sentinel"),G=Symbol.iterator;function J(t){return t===null||typeof t!="object"?null:(t=G&&t[G]||t["@@iterator"],typeof t=="function"?t:null)}var fe=Symbol.for("react.client.reference");function me(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===fe?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case w:return"Fragment";case S:return"Profiler";case y:return"StrictMode";case B:return"Suspense";case U:return"SuspenseList";case z:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case E:return"Portal";case N:return t.displayName||"Context";case A:return(t._context.displayName||"Context")+".Consumer";case D:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case F:return n=t.displayName||null,n!==null?n:me(t.type)||"Memo";case T:n=t._payload,t=t._init;try{return me(t(n))}catch{}}return null}var j=Array.isArray,O=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,k=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,le={pending:!1,data:null,method:null,action:null},_e=[],Ee=-1;function P(t){return{current:t}}function $(t){0>Ee||(t.current=_e[Ee],_e[Ee]=null,Ee--)}function ye(t,n){Ee++,_e[Ee]=t.current,t.current=n}var Re=P(null),Le=P(null),oe=P(null),Se=P(null);function Te(t,n){switch(ye(oe,n),ye(Le,t),ye(Re,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?L0(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=L0(n),t=N0(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}$(Re),ye(Re,t)}function He(){$(Re),$(Le),$(oe)}function et(t){t.memoizedState!==null&&ye(Se,t);var n=Re.current,a=N0(n,t.type);n!==a&&(ye(Le,t),ye(Re,a))}function Je(t){Le.current===t&&($(Re),$(Le)),Se.current===t&&($(Se),zo._currentValue=le)}var qt,dt;function xt(t){if(qt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);qt=n&&n[1]||"",dt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+qt+t+dt}var Nt=!1;function ct(t,n){if(!t||Nt)return"";Nt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var ve=function(){throw Error()};if(Object.defineProperty(ve.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ve,[])}catch(ce){var re=ce}Reflect.construct(t,[],ve)}else{try{ve.call()}catch(ce){re=ce}t.call(ve.prototype)}}else{try{throw Error()}catch(ce){re=ce}(ve=t())&&typeof ve.catch=="function"&&ve.catch(function(){})}}catch(ce){if(ce&&re&&typeof ce.stack=="string")return[ce.stack,re.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var d=o.DetermineComponentFrameRoot(),v=d[0],C=d[1];if(v&&C){var H=v.split(`
`),te=C.split(`
`);for(u=o=0;o<H.length&&!H[o].includes("DetermineComponentFrameRoot");)o++;for(;u<te.length&&!te[u].includes("DetermineComponentFrameRoot");)u++;if(o===H.length||u===te.length)for(o=H.length-1,u=te.length-1;1<=o&&0<=u&&H[o]!==te[u];)u--;for(;1<=o&&0<=u;o--,u--)if(H[o]!==te[u]){if(o!==1||u!==1)do if(o--,u--,0>u||H[o]!==te[u]){var he=`
`+H[o].replace(" at new "," at ");return t.displayName&&he.includes("<anonymous>")&&(he=he.replace("<anonymous>",t.displayName)),he}while(1<=o&&0<=u);break}}}finally{Nt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?xt(a):""}function sn(t,n){switch(t.tag){case 26:case 27:case 5:return xt(t.type);case 16:return xt("Lazy");case 13:return t.child!==n&&n!==null?xt("Suspense Fallback"):xt("Suspense");case 19:return xt("SuspenseList");case 0:case 15:return ct(t.type,!1);case 11:return ct(t.type.render,!1);case 1:return ct(t.type,!0);case 31:return xt("Activity");default:return""}}function Xt(t){try{var n="",a=null;do n+=sn(t,a),a=t,t=t.return;while(t);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var Mn=Object.prototype.hasOwnProperty,W=s.unstable_scheduleCallback,en=s.unstable_cancelCallback,ht=s.unstable_shouldYield,Bt=s.unstable_requestPaint,Ce=s.unstable_now,Qt=s.unstable_getCurrentPriorityLevel,L=s.unstable_ImmediatePriority,M=s.unstable_UserBlockingPriority,Z=s.unstable_NormalPriority,xe=s.unstable_LowPriority,Me=s.unstable_IdlePriority,we=s.log,Oe=s.unstable_setDisableYieldValue,ue=null,de=null;function Pe(t){if(typeof we=="function"&&Oe(t),de&&typeof de.setStrictMode=="function")try{de.setStrictMode(ue,t)}catch{}}var Ie=Math.clz32?Math.clz32:it,Ne=Math.log,De=Math.LN2;function it(t){return t>>>=0,t===0?32:31-(Ne(t)/De|0)|0}var at=256,pt=262144,V=4194304;function Ae(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function pe(t,n,a){var o=t.pendingLanes;if(o===0)return 0;var u=0,d=t.suspendedLanes,v=t.pingedLanes;t=t.warmLanes;var C=o&134217727;return C!==0?(o=C&~d,o!==0?u=Ae(o):(v&=C,v!==0?u=Ae(v):a||(a=C&~t,a!==0&&(u=Ae(a))))):(C=o&~d,C!==0?u=Ae(C):v!==0?u=Ae(v):a||(a=o&~t,a!==0&&(u=Ae(a)))),u===0?0:n!==0&&n!==u&&(n&d)===0&&(d=u&-u,a=n&-n,d>=a||d===32&&(a&4194048)!==0)?n:u}function Be(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Ue(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function be(){var t=V;return V<<=1,(V&62914560)===0&&(V=4194304),t}function Xe(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function tt(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function tn(t,n,a,o,u,d){var v=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var C=t.entanglements,H=t.expirationTimes,te=t.hiddenUpdates;for(a=v&~a;0<a;){var he=31-Ie(a),ve=1<<he;C[he]=0,H[he]=-1;var re=te[he];if(re!==null)for(te[he]=null,he=0;he<re.length;he++){var ce=re[he];ce!==null&&(ce.lane&=-536870913)}a&=~ve}o!==0&&Ct(t,o,0),d!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=d&~(v&~n))}function Ct(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var o=31-Ie(n);t.entangledLanes|=n,t.entanglements[o]=t.entanglements[o]|1073741824|a&261930}function li(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var o=31-Ie(a),u=1<<o;u&n|t[o]&n&&(t[o]|=n),a&=~u}}function Yn(t,n){var a=n&-n;return a=(a&42)!==0?1:pr(a),(a&(t.suspendedLanes|n))!==0?0:a}function pr(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Ks(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Qs(){var t=k.p;return t!==0?t:(t=window.event,t===void 0?32:t_(t.type))}function Zs(t,n){var a=k.p;try{return k.p=t,n()}finally{k.p=a}}var Ln=Math.random().toString(36).slice(2),on="__reactFiber$"+Ln,Tn="__reactProps$"+Ln,Qi="__reactContainer$"+Ln,Da="__reactEvents$"+Ln,ul="__reactListeners$"+Ln,Yr="__reactHandles$"+Ln,Js="__reactResources$"+Ln,La="__reactMarker$"+Ln;function $s(t){delete t[on],delete t[Tn],delete t[Da],delete t[ul],delete t[Yr]}function Na(t){var n=t[on];if(n)return n;for(var a=t.parentNode;a;){if(n=a[Qi]||a[on]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=B0(t);t!==null;){if(a=t[on])return a;t=B0(t)}return n}t=a,a=t.parentNode}return null}function Ua(t){if(t=t[on]||t[Qi]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function mr(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function Oa(t){var n=t[Js];return n||(n=t[Js]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function fn(t){t[La]=!0}var fl=new Set,R={};function X(t,n){ae(t,n),ae(t+"Capture",n)}function ae(t,n){for(R[t]=n,t=0;t<n.length;t++)fl.add(n[t])}var ne=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ie={},ze={};function Ve(t){return Mn.call(ze,t)?!0:Mn.call(ie,t)?!1:ne.test(t)?ze[t]=!0:(ie[t]=!0,!1)}function Fe(t,n,a){if(Ve(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,""+a)}}function je(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,""+a)}}function qe(t,n,a,o){if(o===null)t.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,""+o)}}function Qe(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function ot(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Ke(t,n,a){var o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,d=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(v){a=""+v,d.call(this,v)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(v){a=""+v},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Tt(t){if(!t._valueTracker){var n=ot(t)?"checked":"value";t._valueTracker=Ke(t,n,""+t[n])}}function Zt(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return t&&(o=ot(t)?t.checked?"true":"false":t.value),t=o,t!==a?(n.setValue(t),!0):!1}function jt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var Ut=/[\n"\\]/g;function Ot(t){return t.replace(Ut,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Ge(t,n,a,o,u,d,v,C){t.name="",v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?t.type=v:t.removeAttribute("type"),n!=null?v==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Qe(n)):t.value!==""+Qe(n)&&(t.value=""+Qe(n)):v!=="submit"&&v!=="reset"||t.removeAttribute("value"),n!=null?mt(t,v,Qe(n)):a!=null?mt(t,v,Qe(a)):o!=null&&t.removeAttribute("value"),u==null&&d!=null&&(t.defaultChecked=!!d),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),C!=null&&typeof C!="function"&&typeof C!="symbol"&&typeof C!="boolean"?t.name=""+Qe(C):t.removeAttribute("name")}function Nn(t,n,a,o,u,d,v,C){if(d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(t.type=d),n!=null||a!=null){if(!(d!=="submit"&&d!=="reset"||n!=null)){Tt(t);return}a=a!=null?""+Qe(a):"",n=n!=null?""+Qe(n):a,C||n===t.value||(t.value=n),t.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=C?t.checked:!!o,t.defaultChecked=!!o,v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(t.name=v),Tt(t)}function mt(t,n,a){n==="number"&&jt(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function _n(t,n,a,o){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&o&&(t[a].defaultSelected=!0)}else{for(a=""+Qe(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,o&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Kn(t,n,a){if(n!=null&&(n=""+Qe(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Qe(a):""}function Si(t,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(r(92));if(j(o)){if(1<o.length)throw Error(r(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=Qe(n),t.defaultValue=a,o=t.textContent,o===a&&o!==""&&o!==null&&(t.value=o),Tt(t)}function Qn(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Pt=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Jt(t,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":o?t.setProperty(n,a):typeof a!="number"||a===0||Pt.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function bi(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="");for(var u in n)o=n[u],n.hasOwnProperty(u)&&a[u]!==o&&Jt(t,u,o)}else for(var d in n)n.hasOwnProperty(d)&&Jt(t,d,n[d])}function Dt(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pi=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Pa=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function gr(t){return Pa.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Zi(){}var _u=null;function xu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Kr=null,Qr=null;function Dp(t){var n=Ua(t);if(n&&(t=n.stateNode)){var a=t[Tn]||null;e:switch(t=n.stateNode,n.type){case"input":if(Ge(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ot(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==t&&o.form===t.form){var u=o[Tn]||null;if(!u)throw Error(r(90));Ge(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===t.form&&Zt(o)}break e;case"textarea":Kn(t,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&_n(t,!!a.multiple,n,!1)}}}var vu=!1;function Lp(t,n,a){if(vu)return t(n,a);vu=!0;try{var o=t(n);return o}finally{if(vu=!1,(Kr!==null||Qr!==null)&&(Jl(),Kr&&(n=Kr,t=Qr,Qr=Kr=null,Dp(n),t)))for(n=0;n<t.length;n++)Dp(t[n])}}function eo(t,n){var a=t.stateNode;if(a===null)return null;var o=a[Tn]||null;if(o===null)return null;a=o[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var Ji=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),yu=!1;if(Ji)try{var to={};Object.defineProperty(to,"passive",{get:function(){yu=!0}}),window.addEventListener("test",to,to),window.removeEventListener("test",to,to)}catch{yu=!1}var Ia=null,Su=null,dl=null;function Np(){if(dl)return dl;var t,n=Su,a=n.length,o,u="value"in Ia?Ia.value:Ia.textContent,d=u.length;for(t=0;t<a&&n[t]===u[t];t++);var v=a-t;for(o=1;o<=v&&n[a-o]===u[d-o];o++);return dl=u.slice(t,1<o?1-o:void 0)}function hl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function pl(){return!0}function Up(){return!1}function kn(t){function n(a,o,u,d,v){this._reactName=a,this._targetInst=u,this.type=o,this.nativeEvent=d,this.target=v,this.currentTarget=null;for(var C in t)t.hasOwnProperty(C)&&(a=t[C],this[C]=a?a(d):d[C]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?pl:Up,this.isPropagationStopped=Up,this}return _(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=pl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=pl)},persist:function(){},isPersistent:pl}),n}var _r={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ml=kn(_r),no=_({},_r,{view:0,detail:0}),Uv=kn(no),bu,Eu,io,gl=_({},no,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Tu,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==io&&(io&&t.type==="mousemove"?(bu=t.screenX-io.screenX,Eu=t.screenY-io.screenY):Eu=bu=0,io=t),bu)},movementY:function(t){return"movementY"in t?t.movementY:Eu}}),Op=kn(gl),Ov=_({},gl,{dataTransfer:0}),Pv=kn(Ov),Iv=_({},no,{relatedTarget:0}),Mu=kn(Iv),Fv=_({},_r,{animationName:0,elapsedTime:0,pseudoElement:0}),zv=kn(Fv),Bv=_({},_r,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),kv=kn(Bv),Hv=_({},_r,{data:0}),Pp=kn(Hv),Gv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Vv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},qv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function jv(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=qv[t])?!!n[t]:!1}function Tu(){return jv}var Wv=_({},no,{key:function(t){if(t.key){var n=Gv[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=hl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Vv[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Tu,charCode:function(t){return t.type==="keypress"?hl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?hl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Xv=kn(Wv),Yv=_({},gl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ip=kn(Yv),Kv=_({},no,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Tu}),Qv=kn(Kv),Zv=_({},_r,{propertyName:0,elapsedTime:0,pseudoElement:0}),Jv=kn(Zv),$v=_({},gl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),ey=kn($v),ty=_({},_r,{newState:0,oldState:0}),ny=kn(ty),iy=[9,13,27,32],Au=Ji&&"CompositionEvent"in window,ao=null;Ji&&"documentMode"in document&&(ao=document.documentMode);var ay=Ji&&"TextEvent"in window&&!ao,Fp=Ji&&(!Au||ao&&8<ao&&11>=ao),zp=" ",Bp=!1;function kp(t,n){switch(t){case"keyup":return iy.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Hp(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Zr=!1;function ry(t,n){switch(t){case"compositionend":return Hp(n);case"keypress":return n.which!==32?null:(Bp=!0,zp);case"textInput":return t=n.data,t===zp&&Bp?null:t;default:return null}}function sy(t,n){if(Zr)return t==="compositionend"||!Au&&kp(t,n)?(t=Np(),dl=Su=Ia=null,Zr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Fp&&n.locale!=="ko"?null:n.data;default:return null}}var oy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Gp(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!oy[t.type]:n==="textarea"}function Vp(t,n,a,o){Kr?Qr?Qr.push(o):Qr=[o]:Kr=o,n=rc(n,"onChange"),0<n.length&&(a=new ml("onChange","change",null,a,o),t.push({event:a,listeners:n}))}var ro=null,so=null;function ly(t){T0(t,0)}function _l(t){var n=mr(t);if(Zt(n))return t}function qp(t,n){if(t==="change")return n}var jp=!1;if(Ji){var Ru;if(Ji){var Cu="oninput"in document;if(!Cu){var Wp=document.createElement("div");Wp.setAttribute("oninput","return;"),Cu=typeof Wp.oninput=="function"}Ru=Cu}else Ru=!1;jp=Ru&&(!document.documentMode||9<document.documentMode)}function Xp(){ro&&(ro.detachEvent("onpropertychange",Yp),so=ro=null)}function Yp(t){if(t.propertyName==="value"&&_l(so)){var n=[];Vp(n,so,t,xu(t)),Lp(ly,n)}}function cy(t,n,a){t==="focusin"?(Xp(),ro=n,so=a,ro.attachEvent("onpropertychange",Yp)):t==="focusout"&&Xp()}function uy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return _l(so)}function fy(t,n){if(t==="click")return _l(n)}function dy(t,n){if(t==="input"||t==="change")return _l(n)}function hy(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Zn=typeof Object.is=="function"?Object.is:hy;function oo(t,n){if(Zn(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var u=a[o];if(!Mn.call(n,u)||!Zn(t[u],n[u]))return!1}return!0}function Kp(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Qp(t,n){var a=Kp(t);t=0;for(var o;a;){if(a.nodeType===3){if(o=t+a.textContent.length,t<=n&&o>=n)return{node:a,offset:n-t};t=o}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Kp(a)}}function Zp(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Zp(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Jp(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=jt(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=jt(t.document)}return n}function wu(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var py=Ji&&"documentMode"in document&&11>=document.documentMode,Jr=null,Du=null,lo=null,Lu=!1;function $p(t,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Lu||Jr==null||Jr!==jt(o)||(o=Jr,"selectionStart"in o&&wu(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),lo&&oo(lo,o)||(lo=o,o=rc(Du,"onSelect"),0<o.length&&(n=new ml("onSelect","select",null,n,a),t.push({event:n,listeners:o}),n.target=Jr)))}function xr(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var $r={animationend:xr("Animation","AnimationEnd"),animationiteration:xr("Animation","AnimationIteration"),animationstart:xr("Animation","AnimationStart"),transitionrun:xr("Transition","TransitionRun"),transitionstart:xr("Transition","TransitionStart"),transitioncancel:xr("Transition","TransitionCancel"),transitionend:xr("Transition","TransitionEnd")},Nu={},em={};Ji&&(em=document.createElement("div").style,"AnimationEvent"in window||(delete $r.animationend.animation,delete $r.animationiteration.animation,delete $r.animationstart.animation),"TransitionEvent"in window||delete $r.transitionend.transition);function vr(t){if(Nu[t])return Nu[t];if(!$r[t])return t;var n=$r[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in em)return Nu[t]=n[a];return t}var tm=vr("animationend"),nm=vr("animationiteration"),im=vr("animationstart"),my=vr("transitionrun"),gy=vr("transitionstart"),_y=vr("transitioncancel"),am=vr("transitionend"),rm=new Map,Uu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Uu.push("scrollEnd");function Ei(t,n){rm.set(t,n),X(n,[t])}var xl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ci=[],es=0,Ou=0;function vl(){for(var t=es,n=Ou=es=0;n<t;){var a=ci[n];ci[n++]=null;var o=ci[n];ci[n++]=null;var u=ci[n];ci[n++]=null;var d=ci[n];if(ci[n++]=null,o!==null&&u!==null){var v=o.pending;v===null?u.next=u:(u.next=v.next,v.next=u),o.pending=u}d!==0&&sm(a,u,d)}}function yl(t,n,a,o){ci[es++]=t,ci[es++]=n,ci[es++]=a,ci[es++]=o,Ou|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function Pu(t,n,a,o){return yl(t,n,a,o),Sl(t)}function yr(t,n){return yl(t,null,null,n),Sl(t)}function sm(t,n,a){t.lanes|=a;var o=t.alternate;o!==null&&(o.lanes|=a);for(var u=!1,d=t.return;d!==null;)d.childLanes|=a,o=d.alternate,o!==null&&(o.childLanes|=a),d.tag===22&&(t=d.stateNode,t===null||t._visibility&1||(u=!0)),t=d,d=d.return;return t.tag===3?(d=t.stateNode,u&&n!==null&&(u=31-Ie(a),t=d.hiddenUpdates,o=t[u],o===null?t[u]=[n]:o.push(n),n.lane=a|536870912),d):null}function Sl(t){if(50<Lo)throw Lo=0,jf=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var ts={};function xy(t,n,a,o){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Jn(t,n,a,o){return new xy(t,n,a,o)}function Iu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function $i(t,n){var a=t.alternate;return a===null?(a=Jn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function om(t,n){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function bl(t,n,a,o,u,d){var v=0;if(o=t,typeof t=="function")Iu(t)&&(v=1);else if(typeof t=="string")v=E1(t,a,Re.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case z:return t=Jn(31,a,n,u),t.elementType=z,t.lanes=d,t;case w:return Sr(a.children,u,d,n);case y:v=8,u|=24;break;case S:return t=Jn(12,a,n,u|2),t.elementType=S,t.lanes=d,t;case B:return t=Jn(13,a,n,u),t.elementType=B,t.lanes=d,t;case U:return t=Jn(19,a,n,u),t.elementType=U,t.lanes=d,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case N:v=10;break e;case A:v=9;break e;case D:v=11;break e;case F:v=14;break e;case T:v=16,o=null;break e}v=29,a=Error(r(130,t===null?"null":typeof t,"")),o=null}return n=Jn(v,a,n,u),n.elementType=t,n.type=o,n.lanes=d,n}function Sr(t,n,a,o){return t=Jn(7,t,o,n),t.lanes=a,t}function Fu(t,n,a){return t=Jn(6,t,null,n),t.lanes=a,t}function lm(t){var n=Jn(18,null,null,0);return n.stateNode=t,n}function zu(t,n,a){return n=Jn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var cm=new WeakMap;function ui(t,n){if(typeof t=="object"&&t!==null){var a=cm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Xt(n)},cm.set(t,n),n)}return{value:t,source:n,stack:Xt(n)}}var ns=[],is=0,El=null,co=0,fi=[],di=0,Fa=null,Ii=1,Fi="";function ea(t,n){ns[is++]=co,ns[is++]=El,El=t,co=n}function um(t,n,a){fi[di++]=Ii,fi[di++]=Fi,fi[di++]=Fa,Fa=t;var o=Ii;t=Fi;var u=32-Ie(o)-1;o&=~(1<<u),a+=1;var d=32-Ie(n)+u;if(30<d){var v=u-u%5;d=(o&(1<<v)-1).toString(32),o>>=v,u-=v,Ii=1<<32-Ie(n)+u|a<<u|o,Fi=d+t}else Ii=1<<d|a<<u|o,Fi=t}function Bu(t){t.return!==null&&(ea(t,1),um(t,1,0))}function ku(t){for(;t===El;)El=ns[--is],ns[is]=null,co=ns[--is],ns[is]=null;for(;t===Fa;)Fa=fi[--di],fi[di]=null,Fi=fi[--di],fi[di]=null,Ii=fi[--di],fi[di]=null}function fm(t,n){fi[di++]=Ii,fi[di++]=Fi,fi[di++]=Fa,Ii=n.id,Fi=n.overflow,Fa=t}var An=null,Yt=null,St=!1,za=null,hi=!1,Hu=Error(r(519));function Ba(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw uo(ui(n,t)),Hu}function dm(t){var n=t.stateNode,a=t.type,o=t.memoizedProps;switch(n[on]=t,n[Tn]=o,a){case"dialog":_t("cancel",n),_t("close",n);break;case"iframe":case"object":case"embed":_t("load",n);break;case"video":case"audio":for(a=0;a<Uo.length;a++)_t(Uo[a],n);break;case"source":_t("error",n);break;case"img":case"image":case"link":_t("error",n),_t("load",n);break;case"details":_t("toggle",n);break;case"input":_t("invalid",n),Nn(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":_t("invalid",n);break;case"textarea":_t("invalid",n),Si(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||w0(n.textContent,a)?(o.popover!=null&&(_t("beforetoggle",n),_t("toggle",n)),o.onScroll!=null&&_t("scroll",n),o.onScrollEnd!=null&&_t("scrollend",n),o.onClick!=null&&(n.onclick=Zi),n=!0):n=!1,n||Ba(t,!0)}function hm(t){for(An=t.return;An;)switch(An.tag){case 5:case 31:case 13:hi=!1;return;case 27:case 3:hi=!0;return;default:An=An.return}}function as(t){if(t!==An)return!1;if(!St)return hm(t),St=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||sd(t.type,t.memoizedProps)),a=!a),a&&Yt&&Ba(t),hm(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Yt=z0(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Yt=z0(t)}else n===27?(n=Yt,$a(t.type)?(t=fd,fd=null,Yt=t):Yt=n):Yt=An?mi(t.stateNode.nextSibling):null;return!0}function br(){Yt=An=null,St=!1}function Gu(){var t=za;return t!==null&&(qn===null?qn=t:qn.push.apply(qn,t),za=null),t}function uo(t){za===null?za=[t]:za.push(t)}var Vu=P(null),Er=null,ta=null;function ka(t,n,a){ye(Vu,n._currentValue),n._currentValue=a}function na(t){t._currentValue=Vu.current,$(Vu)}function qu(t,n,a){for(;t!==null;){var o=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),t===a)break;t=t.return}}function ju(t,n,a,o){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var d=u.dependencies;if(d!==null){var v=u.child;d=d.firstContext;e:for(;d!==null;){var C=d;d=u;for(var H=0;H<n.length;H++)if(C.context===n[H]){d.lanes|=a,C=d.alternate,C!==null&&(C.lanes|=a),qu(d.return,a,t),o||(v=null);break e}d=C.next}}else if(u.tag===18){if(v=u.return,v===null)throw Error(r(341));v.lanes|=a,d=v.alternate,d!==null&&(d.lanes|=a),qu(v,a,t),v=null}else v=u.child;if(v!==null)v.return=u;else for(v=u;v!==null;){if(v===t){v=null;break}if(u=v.sibling,u!==null){u.return=v.return,v=u;break}v=v.return}u=v}}function rs(t,n,a,o){t=null;for(var u=n,d=!1;u!==null;){if(!d){if((u.flags&524288)!==0)d=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var v=u.alternate;if(v===null)throw Error(r(387));if(v=v.memoizedProps,v!==null){var C=u.type;Zn(u.pendingProps.value,v.value)||(t!==null?t.push(C):t=[C])}}else if(u===Se.current){if(v=u.alternate,v===null)throw Error(r(387));v.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(zo):t=[zo])}u=u.return}t!==null&&ju(n,t,a,o),n.flags|=262144}function Ml(t){for(t=t.firstContext;t!==null;){if(!Zn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Mr(t){Er=t,ta=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Rn(t){return pm(Er,t)}function Tl(t,n){return Er===null&&Mr(t),pm(t,n)}function pm(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ta===null){if(t===null)throw Error(r(308));ta=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ta=ta.next=n;return a}var vy=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,o){t.push(o)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},yy=s.unstable_scheduleCallback,Sy=s.unstable_NormalPriority,dn={$$typeof:N,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Wu(){return{controller:new vy,data:new Map,refCount:0}}function fo(t){t.refCount--,t.refCount===0&&yy(Sy,function(){t.controller.abort()})}var ho=null,Xu=0,ss=0,os=null;function by(t,n){if(ho===null){var a=ho=[];Xu=0,ss=Zf(),os={status:"pending",value:void 0,then:function(o){a.push(o)}}}return Xu++,n.then(mm,mm),n}function mm(){if(--Xu===0&&ho!==null){os!==null&&(os.status="fulfilled");var t=ho;ho=null,ss=0,os=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Ey(t,n){var a=[],o={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),o}var gm=O.S;O.S=function(t,n){$g=Ce(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&by(t,n),gm!==null&&gm(t,n)};var Tr=P(null);function Yu(){var t=Tr.current;return t!==null?t:Wt.pooledCache}function Al(t,n){n===null?ye(Tr,Tr.current):ye(Tr,n.pool)}function _m(){var t=Yu();return t===null?null:{parent:dn._currentValue,pool:t}}var ls=Error(r(460)),Ku=Error(r(474)),Rl=Error(r(542)),Cl={then:function(){}};function xm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function vm(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Zi,Zi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Sm(t),t;default:if(typeof n.status=="string")n.then(Zi,Zi);else{if(t=Wt,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Sm(t),t}throw Rr=n,ls}}function Ar(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Rr=a,ls):a}}var Rr=null;function ym(){if(Rr===null)throw Error(r(459));var t=Rr;return Rr=null,t}function Sm(t){if(t===ls||t===Rl)throw Error(r(483))}var cs=null,po=0;function wl(t){var n=po;return po+=1,cs===null&&(cs=[]),vm(cs,t,n)}function mo(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Dl(t,n){throw n.$$typeof===g?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function bm(t){function n(K,q){if(t){var ee=K.deletions;ee===null?(K.deletions=[q],K.flags|=16):ee.push(q)}}function a(K,q){if(!t)return null;for(;q!==null;)n(K,q),q=q.sibling;return null}function o(K){for(var q=new Map;K!==null;)K.key!==null?q.set(K.key,K):q.set(K.index,K),K=K.sibling;return q}function u(K,q){return K=$i(K,q),K.index=0,K.sibling=null,K}function d(K,q,ee){return K.index=ee,t?(ee=K.alternate,ee!==null?(ee=ee.index,ee<q?(K.flags|=67108866,q):ee):(K.flags|=67108866,q)):(K.flags|=1048576,q)}function v(K){return t&&K.alternate===null&&(K.flags|=67108866),K}function C(K,q,ee,ge){return q===null||q.tag!==6?(q=Fu(ee,K.mode,ge),q.return=K,q):(q=u(q,ee),q.return=K,q)}function H(K,q,ee,ge){var Ze=ee.type;return Ze===w?he(K,q,ee.props.children,ge,ee.key):q!==null&&(q.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===T&&Ar(Ze)===q.type)?(q=u(q,ee.props),mo(q,ee),q.return=K,q):(q=bl(ee.type,ee.key,ee.props,null,K.mode,ge),mo(q,ee),q.return=K,q)}function te(K,q,ee,ge){return q===null||q.tag!==4||q.stateNode.containerInfo!==ee.containerInfo||q.stateNode.implementation!==ee.implementation?(q=zu(ee,K.mode,ge),q.return=K,q):(q=u(q,ee.children||[]),q.return=K,q)}function he(K,q,ee,ge,Ze){return q===null||q.tag!==7?(q=Sr(ee,K.mode,ge,Ze),q.return=K,q):(q=u(q,ee),q.return=K,q)}function ve(K,q,ee){if(typeof q=="string"&&q!==""||typeof q=="number"||typeof q=="bigint")return q=Fu(""+q,K.mode,ee),q.return=K,q;if(typeof q=="object"&&q!==null){switch(q.$$typeof){case b:return ee=bl(q.type,q.key,q.props,null,K.mode,ee),mo(ee,q),ee.return=K,ee;case E:return q=zu(q,K.mode,ee),q.return=K,q;case T:return q=Ar(q),ve(K,q,ee)}if(j(q)||J(q))return q=Sr(q,K.mode,ee,null),q.return=K,q;if(typeof q.then=="function")return ve(K,wl(q),ee);if(q.$$typeof===N)return ve(K,Tl(K,q),ee);Dl(K,q)}return null}function re(K,q,ee,ge){var Ze=q!==null?q.key:null;if(typeof ee=="string"&&ee!==""||typeof ee=="number"||typeof ee=="bigint")return Ze!==null?null:C(K,q,""+ee,ge);if(typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case b:return ee.key===Ze?H(K,q,ee,ge):null;case E:return ee.key===Ze?te(K,q,ee,ge):null;case T:return ee=Ar(ee),re(K,q,ee,ge)}if(j(ee)||J(ee))return Ze!==null?null:he(K,q,ee,ge,null);if(typeof ee.then=="function")return re(K,q,wl(ee),ge);if(ee.$$typeof===N)return re(K,q,Tl(K,ee),ge);Dl(K,ee)}return null}function ce(K,q,ee,ge,Ze){if(typeof ge=="string"&&ge!==""||typeof ge=="number"||typeof ge=="bigint")return K=K.get(ee)||null,C(q,K,""+ge,Ze);if(typeof ge=="object"&&ge!==null){switch(ge.$$typeof){case b:return K=K.get(ge.key===null?ee:ge.key)||null,H(q,K,ge,Ze);case E:return K=K.get(ge.key===null?ee:ge.key)||null,te(q,K,ge,Ze);case T:return ge=Ar(ge),ce(K,q,ee,ge,Ze)}if(j(ge)||J(ge))return K=K.get(ee)||null,he(q,K,ge,Ze,null);if(typeof ge.then=="function")return ce(K,q,ee,wl(ge),Ze);if(ge.$$typeof===N)return ce(K,q,ee,Tl(q,ge),Ze);Dl(q,ge)}return null}function We(K,q,ee,ge){for(var Ze=null,At=null,Ye=q,ut=q=0,yt=null;Ye!==null&&ut<ee.length;ut++){Ye.index>ut?(yt=Ye,Ye=null):yt=Ye.sibling;var Rt=re(K,Ye,ee[ut],ge);if(Rt===null){Ye===null&&(Ye=yt);break}t&&Ye&&Rt.alternate===null&&n(K,Ye),q=d(Rt,q,ut),At===null?Ze=Rt:At.sibling=Rt,At=Rt,Ye=yt}if(ut===ee.length)return a(K,Ye),St&&ea(K,ut),Ze;if(Ye===null){for(;ut<ee.length;ut++)Ye=ve(K,ee[ut],ge),Ye!==null&&(q=d(Ye,q,ut),At===null?Ze=Ye:At.sibling=Ye,At=Ye);return St&&ea(K,ut),Ze}for(Ye=o(Ye);ut<ee.length;ut++)yt=ce(Ye,K,ut,ee[ut],ge),yt!==null&&(t&&yt.alternate!==null&&Ye.delete(yt.key===null?ut:yt.key),q=d(yt,q,ut),At===null?Ze=yt:At.sibling=yt,At=yt);return t&&Ye.forEach(function(ar){return n(K,ar)}),St&&ea(K,ut),Ze}function $e(K,q,ee,ge){if(ee==null)throw Error(r(151));for(var Ze=null,At=null,Ye=q,ut=q=0,yt=null,Rt=ee.next();Ye!==null&&!Rt.done;ut++,Rt=ee.next()){Ye.index>ut?(yt=Ye,Ye=null):yt=Ye.sibling;var ar=re(K,Ye,Rt.value,ge);if(ar===null){Ye===null&&(Ye=yt);break}t&&Ye&&ar.alternate===null&&n(K,Ye),q=d(ar,q,ut),At===null?Ze=ar:At.sibling=ar,At=ar,Ye=yt}if(Rt.done)return a(K,Ye),St&&ea(K,ut),Ze;if(Ye===null){for(;!Rt.done;ut++,Rt=ee.next())Rt=ve(K,Rt.value,ge),Rt!==null&&(q=d(Rt,q,ut),At===null?Ze=Rt:At.sibling=Rt,At=Rt);return St&&ea(K,ut),Ze}for(Ye=o(Ye);!Rt.done;ut++,Rt=ee.next())Rt=ce(Ye,K,ut,Rt.value,ge),Rt!==null&&(t&&Rt.alternate!==null&&Ye.delete(Rt.key===null?ut:Rt.key),q=d(Rt,q,ut),At===null?Ze=Rt:At.sibling=Rt,At=Rt);return t&&Ye.forEach(function(O1){return n(K,O1)}),St&&ea(K,ut),Ze}function Gt(K,q,ee,ge){if(typeof ee=="object"&&ee!==null&&ee.type===w&&ee.key===null&&(ee=ee.props.children),typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case b:e:{for(var Ze=ee.key;q!==null;){if(q.key===Ze){if(Ze=ee.type,Ze===w){if(q.tag===7){a(K,q.sibling),ge=u(q,ee.props.children),ge.return=K,K=ge;break e}}else if(q.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===T&&Ar(Ze)===q.type){a(K,q.sibling),ge=u(q,ee.props),mo(ge,ee),ge.return=K,K=ge;break e}a(K,q);break}else n(K,q);q=q.sibling}ee.type===w?(ge=Sr(ee.props.children,K.mode,ge,ee.key),ge.return=K,K=ge):(ge=bl(ee.type,ee.key,ee.props,null,K.mode,ge),mo(ge,ee),ge.return=K,K=ge)}return v(K);case E:e:{for(Ze=ee.key;q!==null;){if(q.key===Ze)if(q.tag===4&&q.stateNode.containerInfo===ee.containerInfo&&q.stateNode.implementation===ee.implementation){a(K,q.sibling),ge=u(q,ee.children||[]),ge.return=K,K=ge;break e}else{a(K,q);break}else n(K,q);q=q.sibling}ge=zu(ee,K.mode,ge),ge.return=K,K=ge}return v(K);case T:return ee=Ar(ee),Gt(K,q,ee,ge)}if(j(ee))return We(K,q,ee,ge);if(J(ee)){if(Ze=J(ee),typeof Ze!="function")throw Error(r(150));return ee=Ze.call(ee),$e(K,q,ee,ge)}if(typeof ee.then=="function")return Gt(K,q,wl(ee),ge);if(ee.$$typeof===N)return Gt(K,q,Tl(K,ee),ge);Dl(K,ee)}return typeof ee=="string"&&ee!==""||typeof ee=="number"||typeof ee=="bigint"?(ee=""+ee,q!==null&&q.tag===6?(a(K,q.sibling),ge=u(q,ee),ge.return=K,K=ge):(a(K,q),ge=Fu(ee,K.mode,ge),ge.return=K,K=ge),v(K)):a(K,q)}return function(K,q,ee,ge){try{po=0;var Ze=Gt(K,q,ee,ge);return cs=null,Ze}catch(Ye){if(Ye===ls||Ye===Rl)throw Ye;var At=Jn(29,Ye,null,K.mode);return At.lanes=ge,At.return=K,At}}}var Cr=bm(!0),Em=bm(!1),Ha=!1;function Qu(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Zu(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ga(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Va(t,n,a){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,(wt&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=Sl(t),sm(t,null,a),n}return yl(t,o,n,a),Sl(t)}function go(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,li(t,a)}}function Ju(t,n){var a=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var u=null,d=null;if(a=a.firstBaseUpdate,a!==null){do{var v={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};d===null?u=d=v:d=d.next=v,a=a.next}while(a!==null);d===null?u=d=n:d=d.next=n}else u=d=n;a={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:d,shared:o.shared,callbacks:o.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var $u=!1;function _o(){if($u){var t=os;if(t!==null)throw t}}function xo(t,n,a,o){$u=!1;var u=t.updateQueue;Ha=!1;var d=u.firstBaseUpdate,v=u.lastBaseUpdate,C=u.shared.pending;if(C!==null){u.shared.pending=null;var H=C,te=H.next;H.next=null,v===null?d=te:v.next=te,v=H;var he=t.alternate;he!==null&&(he=he.updateQueue,C=he.lastBaseUpdate,C!==v&&(C===null?he.firstBaseUpdate=te:C.next=te,he.lastBaseUpdate=H))}if(d!==null){var ve=u.baseState;v=0,he=te=H=null,C=d;do{var re=C.lane&-536870913,ce=re!==C.lane;if(ce?(vt&re)===re:(o&re)===re){re!==0&&re===ss&&($u=!0),he!==null&&(he=he.next={lane:0,tag:C.tag,payload:C.payload,callback:null,next:null});e:{var We=t,$e=C;re=n;var Gt=a;switch($e.tag){case 1:if(We=$e.payload,typeof We=="function"){ve=We.call(Gt,ve,re);break e}ve=We;break e;case 3:We.flags=We.flags&-65537|128;case 0:if(We=$e.payload,re=typeof We=="function"?We.call(Gt,ve,re):We,re==null)break e;ve=_({},ve,re);break e;case 2:Ha=!0}}re=C.callback,re!==null&&(t.flags|=64,ce&&(t.flags|=8192),ce=u.callbacks,ce===null?u.callbacks=[re]:ce.push(re))}else ce={lane:re,tag:C.tag,payload:C.payload,callback:C.callback,next:null},he===null?(te=he=ce,H=ve):he=he.next=ce,v|=re;if(C=C.next,C===null){if(C=u.shared.pending,C===null)break;ce=C,C=ce.next,ce.next=null,u.lastBaseUpdate=ce,u.shared.pending=null}}while(!0);he===null&&(H=ve),u.baseState=H,u.firstBaseUpdate=te,u.lastBaseUpdate=he,d===null&&(u.shared.lanes=0),Ya|=v,t.lanes=v,t.memoizedState=ve}}function Mm(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function Tm(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Mm(a[t],n)}var us=P(null),Ll=P(0);function Am(t,n){t=fa,ye(Ll,t),ye(us,n),fa=t|n.baseLanes}function ef(){ye(Ll,fa),ye(us,us.current)}function tf(){fa=Ll.current,$(us),$(Ll)}var $n=P(null),pi=null;function qa(t){var n=t.alternate;ye(ln,ln.current&1),ye($n,t),pi===null&&(n===null||us.current!==null||n.memoizedState!==null)&&(pi=t)}function nf(t){ye(ln,ln.current),ye($n,t),pi===null&&(pi=t)}function Rm(t){t.tag===22?(ye(ln,ln.current),ye($n,t),pi===null&&(pi=t)):ja()}function ja(){ye(ln,ln.current),ye($n,$n.current)}function ei(t){$($n),pi===t&&(pi=null),$(ln)}var ln=P(0);function Nl(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||cd(a)||ud(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ia=0,lt=null,kt=null,hn=null,Ul=!1,fs=!1,wr=!1,Ol=0,vo=0,ds=null,My=0;function an(){throw Error(r(321))}function af(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!Zn(t[a],n[a]))return!1;return!0}function rf(t,n,a,o,u,d){return ia=d,lt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,O.H=t===null||t.memoizedState===null?ug:yf,wr=!1,d=a(o,u),wr=!1,fs&&(d=wm(n,a,o,u)),Cm(t),d}function Cm(t){O.H=bo;var n=kt!==null&&kt.next!==null;if(ia=0,hn=kt=lt=null,Ul=!1,vo=0,ds=null,n)throw Error(r(300));t===null||pn||(t=t.dependencies,t!==null&&Ml(t)&&(pn=!0))}function wm(t,n,a,o){lt=t;var u=0;do{if(fs&&(ds=null),vo=0,fs=!1,25<=u)throw Error(r(301));if(u+=1,hn=kt=null,t.updateQueue!=null){var d=t.updateQueue;d.lastEffect=null,d.events=null,d.stores=null,d.memoCache!=null&&(d.memoCache.index=0)}O.H=fg,d=n(a,o)}while(fs);return d}function Ty(){var t=O.H,n=t.useState()[0];return n=typeof n.then=="function"?yo(n):n,t=t.useState()[0],(kt!==null?kt.memoizedState:null)!==t&&(lt.flags|=1024),n}function sf(){var t=Ol!==0;return Ol=0,t}function of(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function lf(t){if(Ul){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Ul=!1}ia=0,hn=kt=lt=null,fs=!1,vo=Ol=0,ds=null}function zn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?lt.memoizedState=hn=t:hn=hn.next=t,hn}function cn(){if(kt===null){var t=lt.alternate;t=t!==null?t.memoizedState:null}else t=kt.next;var n=hn===null?lt.memoizedState:hn.next;if(n!==null)hn=n,kt=t;else{if(t===null)throw lt.alternate===null?Error(r(467)):Error(r(310));kt=t,t={memoizedState:kt.memoizedState,baseState:kt.baseState,baseQueue:kt.baseQueue,queue:kt.queue,next:null},hn===null?lt.memoizedState=hn=t:hn=hn.next=t}return hn}function Pl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function yo(t){var n=vo;return vo+=1,ds===null&&(ds=[]),t=vm(ds,t,n),n=lt,(hn===null?n.memoizedState:hn.next)===null&&(n=n.alternate,O.H=n===null||n.memoizedState===null?ug:yf),t}function Il(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return yo(t);if(t.$$typeof===N)return Rn(t)}throw Error(r(438,String(t)))}function cf(t){var n=null,a=lt.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=lt.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Pl(),lt.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),o=0;o<t;o++)a[o]=Y;return n.index++,a}function aa(t,n){return typeof n=="function"?n(t):n}function Fl(t){var n=cn();return uf(n,kt,t)}function uf(t,n,a){var o=t.queue;if(o===null)throw Error(r(311));o.lastRenderedReducer=a;var u=t.baseQueue,d=o.pending;if(d!==null){if(u!==null){var v=u.next;u.next=d.next,d.next=v}n.baseQueue=u=d,o.pending=null}if(d=t.baseState,u===null)t.memoizedState=d;else{n=u.next;var C=v=null,H=null,te=n,he=!1;do{var ve=te.lane&-536870913;if(ve!==te.lane?(vt&ve)===ve:(ia&ve)===ve){var re=te.revertLane;if(re===0)H!==null&&(H=H.next={lane:0,revertLane:0,gesture:null,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null}),ve===ss&&(he=!0);else if((ia&re)===re){te=te.next,re===ss&&(he=!0);continue}else ve={lane:0,revertLane:te.revertLane,gesture:null,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null},H===null?(C=H=ve,v=d):H=H.next=ve,lt.lanes|=re,Ya|=re;ve=te.action,wr&&a(d,ve),d=te.hasEagerState?te.eagerState:a(d,ve)}else re={lane:ve,revertLane:te.revertLane,gesture:te.gesture,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null},H===null?(C=H=re,v=d):H=H.next=re,lt.lanes|=ve,Ya|=ve;te=te.next}while(te!==null&&te!==n);if(H===null?v=d:H.next=C,!Zn(d,t.memoizedState)&&(pn=!0,he&&(a=os,a!==null)))throw a;t.memoizedState=d,t.baseState=v,t.baseQueue=H,o.lastRenderedState=d}return u===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function ff(t){var n=cn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var o=a.dispatch,u=a.pending,d=n.memoizedState;if(u!==null){a.pending=null;var v=u=u.next;do d=t(d,v.action),v=v.next;while(v!==u);Zn(d,n.memoizedState)||(pn=!0),n.memoizedState=d,n.baseQueue===null&&(n.baseState=d),a.lastRenderedState=d}return[d,o]}function Dm(t,n,a){var o=lt,u=cn(),d=St;if(d){if(a===void 0)throw Error(r(407));a=a()}else a=n();var v=!Zn((kt||u).memoizedState,a);if(v&&(u.memoizedState=a,pn=!0),u=u.queue,pf(Um.bind(null,o,u,t),[t]),u.getSnapshot!==n||v||hn!==null&&hn.memoizedState.tag&1){if(o.flags|=2048,hs(9,{destroy:void 0},Nm.bind(null,o,u,a,n),null),Wt===null)throw Error(r(349));d||(ia&127)!==0||Lm(o,n,a)}return a}function Lm(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=lt.updateQueue,n===null?(n=Pl(),lt.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Nm(t,n,a,o){n.value=a,n.getSnapshot=o,Om(n)&&Pm(t)}function Um(t,n,a){return a(function(){Om(n)&&Pm(t)})}function Om(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!Zn(t,a)}catch{return!0}}function Pm(t){var n=yr(t,2);n!==null&&jn(n,t,2)}function df(t){var n=zn();if(typeof t=="function"){var a=t;if(t=a(),wr){Pe(!0);try{a()}finally{Pe(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:aa,lastRenderedState:t},n}function Im(t,n,a,o){return t.baseState=a,uf(t,kt,typeof o=="function"?o:aa)}function Ay(t,n,a,o,u){if(kl(t))throw Error(r(485));if(t=n.action,t!==null){var d={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(v){d.listeners.push(v)}};O.T!==null?a(!0):d.isTransition=!1,o(d),a=n.pending,a===null?(d.next=n.pending=d,Fm(n,d)):(d.next=a.next,n.pending=a.next=d)}}function Fm(t,n){var a=n.action,o=n.payload,u=t.state;if(n.isTransition){var d=O.T,v={};O.T=v;try{var C=a(u,o),H=O.S;H!==null&&H(v,C),zm(t,n,C)}catch(te){hf(t,n,te)}finally{d!==null&&v.types!==null&&(d.types=v.types),O.T=d}}else try{d=a(u,o),zm(t,n,d)}catch(te){hf(t,n,te)}}function zm(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){Bm(t,n,o)},function(o){return hf(t,n,o)}):Bm(t,n,a)}function Bm(t,n,a){n.status="fulfilled",n.value=a,km(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Fm(t,a)))}function hf(t,n,a){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,km(n),n=n.next;while(n!==o)}t.action=null}function km(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Hm(t,n){return n}function Gm(t,n){if(St){var a=Wt.formState;if(a!==null){e:{var o=lt;if(St){if(Yt){t:{for(var u=Yt,d=hi;u.nodeType!==8;){if(!d){u=null;break t}if(u=mi(u.nextSibling),u===null){u=null;break t}}d=u.data,u=d==="F!"||d==="F"?u:null}if(u){Yt=mi(u.nextSibling),o=u.data==="F!";break e}}Ba(o)}o=!1}o&&(n=a[0])}}return a=zn(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Hm,lastRenderedState:n},a.queue=o,a=og.bind(null,lt,o),o.dispatch=a,o=df(!1),d=vf.bind(null,lt,!1,o.queue),o=zn(),u={state:n,dispatch:null,action:t,pending:null},o.queue=u,a=Ay.bind(null,lt,u,d,a),u.dispatch=a,o.memoizedState=t,[n,a,!1]}function Vm(t){var n=cn();return qm(n,kt,t)}function qm(t,n,a){if(n=uf(t,n,Hm)[0],t=Fl(aa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=yo(n)}catch(v){throw v===ls?Rl:v}else o=n;n=cn();var u=n.queue,d=u.dispatch;return a!==n.memoizedState&&(lt.flags|=2048,hs(9,{destroy:void 0},Ry.bind(null,u,a),null)),[o,d,t]}function Ry(t,n){t.action=n}function jm(t){var n=cn(),a=kt;if(a!==null)return qm(n,a,t);cn(),n=n.memoizedState,a=cn();var o=a.queue.dispatch;return a.memoizedState=t,[n,o,!1]}function hs(t,n,a,o){return t={tag:t,create:a,deps:o,inst:n,next:null},n=lt.updateQueue,n===null&&(n=Pl(),lt.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(o=a.next,a.next=t,t.next=o,n.lastEffect=t),t}function Wm(){return cn().memoizedState}function zl(t,n,a,o){var u=zn();lt.flags|=t,u.memoizedState=hs(1|n,{destroy:void 0},a,o===void 0?null:o)}function Bl(t,n,a,o){var u=cn();o=o===void 0?null:o;var d=u.memoizedState.inst;kt!==null&&o!==null&&af(o,kt.memoizedState.deps)?u.memoizedState=hs(n,d,a,o):(lt.flags|=t,u.memoizedState=hs(1|n,d,a,o))}function Xm(t,n){zl(8390656,8,t,n)}function pf(t,n){Bl(2048,8,t,n)}function Cy(t){lt.flags|=4;var n=lt.updateQueue;if(n===null)n=Pl(),lt.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Ym(t){var n=cn().memoizedState;return Cy({ref:n,nextImpl:t}),function(){if((wt&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function Km(t,n){return Bl(4,2,t,n)}function Qm(t,n){return Bl(4,4,t,n)}function Zm(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Jm(t,n,a){a=a!=null?a.concat([t]):null,Bl(4,4,Zm.bind(null,n,t),a)}function mf(){}function $m(t,n){var a=cn();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&af(n,o[1])?o[0]:(a.memoizedState=[t,n],t)}function eg(t,n){var a=cn();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&af(n,o[1]))return o[0];if(o=t(),wr){Pe(!0);try{t()}finally{Pe(!1)}}return a.memoizedState=[o,n],o}function gf(t,n,a){return a===void 0||(ia&1073741824)!==0&&(vt&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=t0(),lt.lanes|=t,Ya|=t,a)}function tg(t,n,a,o){return Zn(a,n)?a:us.current!==null?(t=gf(t,a,o),Zn(t,n)||(pn=!0),t):(ia&42)===0||(ia&1073741824)!==0&&(vt&261930)===0?(pn=!0,t.memoizedState=a):(t=t0(),lt.lanes|=t,Ya|=t,n)}function ng(t,n,a,o,u){var d=k.p;k.p=d!==0&&8>d?d:8;var v=O.T,C={};O.T=C,vf(t,!1,n,a);try{var H=u(),te=O.S;if(te!==null&&te(C,H),H!==null&&typeof H=="object"&&typeof H.then=="function"){var he=Ey(H,o);So(t,n,he,ii(t))}else So(t,n,o,ii(t))}catch(ve){So(t,n,{then:function(){},status:"rejected",reason:ve},ii())}finally{k.p=d,v!==null&&C.types!==null&&(v.types=C.types),O.T=v}}function wy(){}function _f(t,n,a,o){if(t.tag!==5)throw Error(r(476));var u=ig(t).queue;ng(t,u,n,le,a===null?wy:function(){return ag(t),a(o)})}function ig(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:le,baseState:le,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:aa,lastRenderedState:le},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:aa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function ag(t){var n=ig(t);n.next===null&&(n=t.alternate.memoizedState),So(t,n.next.queue,{},ii())}function xf(){return Rn(zo)}function rg(){return cn().memoizedState}function sg(){return cn().memoizedState}function Dy(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ii();t=Ga(a);var o=Va(n,t,a);o!==null&&(jn(o,n,a),go(o,n,a)),n={cache:Wu()},t.payload=n;return}n=n.return}}function Ly(t,n,a){var o=ii();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},kl(t)?lg(n,a):(a=Pu(t,n,a,o),a!==null&&(jn(a,t,o),cg(a,n,o)))}function og(t,n,a){var o=ii();So(t,n,a,o)}function So(t,n,a,o){var u={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(kl(t))lg(n,u);else{var d=t.alternate;if(t.lanes===0&&(d===null||d.lanes===0)&&(d=n.lastRenderedReducer,d!==null))try{var v=n.lastRenderedState,C=d(v,a);if(u.hasEagerState=!0,u.eagerState=C,Zn(C,v))return yl(t,n,u,0),Wt===null&&vl(),!1}catch{}if(a=Pu(t,n,u,o),a!==null)return jn(a,t,o),cg(a,n,o),!0}return!1}function vf(t,n,a,o){if(o={lane:2,revertLane:Zf(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},kl(t)){if(n)throw Error(r(479))}else n=Pu(t,a,o,2),n!==null&&jn(n,t,2)}function kl(t){var n=t.alternate;return t===lt||n!==null&&n===lt}function lg(t,n){fs=Ul=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function cg(t,n,a){if((a&4194048)!==0){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,li(t,a)}}var bo={readContext:Rn,use:Il,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useLayoutEffect:an,useInsertionEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useSyncExternalStore:an,useId:an,useHostTransitionStatus:an,useFormState:an,useActionState:an,useOptimistic:an,useMemoCache:an,useCacheRefresh:an};bo.useEffectEvent=an;var ug={readContext:Rn,use:Il,useCallback:function(t,n){return zn().memoizedState=[t,n===void 0?null:n],t},useContext:Rn,useEffect:Xm,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,zl(4194308,4,Zm.bind(null,n,t),a)},useLayoutEffect:function(t,n){return zl(4194308,4,t,n)},useInsertionEffect:function(t,n){zl(4,2,t,n)},useMemo:function(t,n){var a=zn();n=n===void 0?null:n;var o=t();if(wr){Pe(!0);try{t()}finally{Pe(!1)}}return a.memoizedState=[o,n],o},useReducer:function(t,n,a){var o=zn();if(a!==void 0){var u=a(n);if(wr){Pe(!0);try{a(n)}finally{Pe(!1)}}}else u=n;return o.memoizedState=o.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},o.queue=t,t=t.dispatch=Ly.bind(null,lt,t),[o.memoizedState,t]},useRef:function(t){var n=zn();return t={current:t},n.memoizedState=t},useState:function(t){t=df(t);var n=t.queue,a=og.bind(null,lt,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:mf,useDeferredValue:function(t,n){var a=zn();return gf(a,t,n)},useTransition:function(){var t=df(!1);return t=ng.bind(null,lt,t.queue,!0,!1),zn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var o=lt,u=zn();if(St){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Wt===null)throw Error(r(349));(vt&127)!==0||Lm(o,n,a)}u.memoizedState=a;var d={value:a,getSnapshot:n};return u.queue=d,Xm(Um.bind(null,o,d,t),[t]),o.flags|=2048,hs(9,{destroy:void 0},Nm.bind(null,o,d,a,n),null),a},useId:function(){var t=zn(),n=Wt.identifierPrefix;if(St){var a=Fi,o=Ii;a=(o&~(1<<32-Ie(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Ol++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=My++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:xf,useFormState:Gm,useActionState:Gm,useOptimistic:function(t){var n=zn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=vf.bind(null,lt,!0,a),a.dispatch=n,[t,n]},useMemoCache:cf,useCacheRefresh:function(){return zn().memoizedState=Dy.bind(null,lt)},useEffectEvent:function(t){var n=zn(),a={impl:t};return n.memoizedState=a,function(){if((wt&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},yf={readContext:Rn,use:Il,useCallback:$m,useContext:Rn,useEffect:pf,useImperativeHandle:Jm,useInsertionEffect:Km,useLayoutEffect:Qm,useMemo:eg,useReducer:Fl,useRef:Wm,useState:function(){return Fl(aa)},useDebugValue:mf,useDeferredValue:function(t,n){var a=cn();return tg(a,kt.memoizedState,t,n)},useTransition:function(){var t=Fl(aa)[0],n=cn().memoizedState;return[typeof t=="boolean"?t:yo(t),n]},useSyncExternalStore:Dm,useId:rg,useHostTransitionStatus:xf,useFormState:Vm,useActionState:Vm,useOptimistic:function(t,n){var a=cn();return Im(a,kt,t,n)},useMemoCache:cf,useCacheRefresh:sg};yf.useEffectEvent=Ym;var fg={readContext:Rn,use:Il,useCallback:$m,useContext:Rn,useEffect:pf,useImperativeHandle:Jm,useInsertionEffect:Km,useLayoutEffect:Qm,useMemo:eg,useReducer:ff,useRef:Wm,useState:function(){return ff(aa)},useDebugValue:mf,useDeferredValue:function(t,n){var a=cn();return kt===null?gf(a,t,n):tg(a,kt.memoizedState,t,n)},useTransition:function(){var t=ff(aa)[0],n=cn().memoizedState;return[typeof t=="boolean"?t:yo(t),n]},useSyncExternalStore:Dm,useId:rg,useHostTransitionStatus:xf,useFormState:jm,useActionState:jm,useOptimistic:function(t,n){var a=cn();return kt!==null?Im(a,kt,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:cf,useCacheRefresh:sg};fg.useEffectEvent=Ym;function Sf(t,n,a,o){n=t.memoizedState,a=a(o,n),a=a==null?n:_({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var bf={enqueueSetState:function(t,n,a){t=t._reactInternals;var o=ii(),u=Ga(o);u.payload=n,a!=null&&(u.callback=a),n=Va(t,u,o),n!==null&&(jn(n,t,o),go(n,t,o))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var o=ii(),u=Ga(o);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Va(t,u,o),n!==null&&(jn(n,t,o),go(n,t,o))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ii(),o=Ga(a);o.tag=2,n!=null&&(o.callback=n),n=Va(t,o,a),n!==null&&(jn(n,t,a),go(n,t,a))}};function dg(t,n,a,o,u,d,v){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,d,v):n.prototype&&n.prototype.isPureReactComponent?!oo(a,o)||!oo(u,d):!0}function hg(t,n,a,o){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==t&&bf.enqueueReplaceState(n,n.state,null)}function Dr(t,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(t=t.defaultProps){a===n&&(a=_({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function pg(t){xl(t)}function mg(t){console.error(t)}function gg(t){xl(t)}function Hl(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function _g(t,n,a){try{var o=t.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Ef(t,n,a){return a=Ga(a),a.tag=3,a.payload={element:null},a.callback=function(){Hl(t,n)},a}function xg(t){return t=Ga(t),t.tag=3,t}function vg(t,n,a,o){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var d=o.value;t.payload=function(){return u(d)},t.callback=function(){_g(n,a,o)}}var v=a.stateNode;v!==null&&typeof v.componentDidCatch=="function"&&(t.callback=function(){_g(n,a,o),typeof u!="function"&&(Ka===null?Ka=new Set([this]):Ka.add(this));var C=o.stack;this.componentDidCatch(o.value,{componentStack:C!==null?C:""})})}function Ny(t,n,a,o,u){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&rs(n,a,u,!0),a=$n.current,a!==null){switch(a.tag){case 31:case 13:return pi===null?$l():a.alternate===null&&rn===0&&(rn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,o===Cl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),Yf(t,o,u)),!1;case 22:return a.flags|=65536,o===Cl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),Yf(t,o,u)),!1}throw Error(r(435,a.tag))}return Yf(t,o,u),$l(),!1}if(St)return n=$n.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==Hu&&(t=Error(r(422),{cause:o}),uo(ui(t,a)))):(o!==Hu&&(n=Error(r(423),{cause:o}),uo(ui(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,o=ui(o,a),u=Ef(t.stateNode,o,u),Ju(t,u),rn!==4&&(rn=2)),!1;var d=Error(r(520),{cause:o});if(d=ui(d,a),Do===null?Do=[d]:Do.push(d),rn!==4&&(rn=2),n===null)return!0;o=ui(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=Ef(a.stateNode,o,t),Ju(a,t),!1;case 1:if(n=a.type,d=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(Ka===null||!Ka.has(d))))return a.flags|=65536,u&=-u,a.lanes|=u,u=xg(u),vg(u,t,a,o),Ju(a,u),!1}a=a.return}while(a!==null);return!1}var Mf=Error(r(461)),pn=!1;function Cn(t,n,a,o){n.child=t===null?Em(n,null,a,o):Cr(n,t.child,a,o)}function yg(t,n,a,o,u){a=a.render;var d=n.ref;if("ref"in o){var v={};for(var C in o)C!=="ref"&&(v[C]=o[C])}else v=o;return Mr(n),o=rf(t,n,a,v,d,u),C=sf(),t!==null&&!pn?(of(t,n,u),ra(t,n,u)):(St&&C&&Bu(n),n.flags|=1,Cn(t,n,o,u),n.child)}function Sg(t,n,a,o,u){if(t===null){var d=a.type;return typeof d=="function"&&!Iu(d)&&d.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=d,bg(t,n,d,o,u)):(t=bl(a.type,null,o,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(d=t.child,!Nf(t,u)){var v=d.memoizedProps;if(a=a.compare,a=a!==null?a:oo,a(v,o)&&t.ref===n.ref)return ra(t,n,u)}return n.flags|=1,t=$i(d,o),t.ref=n.ref,t.return=n,n.child=t}function bg(t,n,a,o,u){if(t!==null){var d=t.memoizedProps;if(oo(d,o)&&t.ref===n.ref)if(pn=!1,n.pendingProps=o=d,Nf(t,u))(t.flags&131072)!==0&&(pn=!0);else return n.lanes=t.lanes,ra(t,n,u)}return Tf(t,n,a,o,u)}function Eg(t,n,a,o){var u=o.children,d=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(d=d!==null?d.baseLanes|a:a,t!==null){for(o=n.child=t.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~d}else o=0,n.child=null;return Mg(t,n,d,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Al(n,d!==null?d.cachePool:null),d!==null?Am(n,d):ef(),Rm(n);else return o=n.lanes=536870912,Mg(t,n,d!==null?d.baseLanes|a:a,a,o)}else d!==null?(Al(n,d.cachePool),Am(n,d),ja(),n.memoizedState=null):(t!==null&&Al(n,null),ef(),ja());return Cn(t,n,u,a),n.child}function Eo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Mg(t,n,a,o,u){var d=Yu();return d=d===null?null:{parent:dn._currentValue,pool:d},n.memoizedState={baseLanes:a,cachePool:d},t!==null&&Al(n,null),ef(),Rm(n),t!==null&&rs(t,n,o,!0),n.childLanes=u,null}function Gl(t,n){return n=ql({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Tg(t,n,a){return Cr(n,t.child,null,a),t=Gl(n,n.pendingProps),t.flags|=2,ei(n),n.memoizedState=null,t}function Uy(t,n,a){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(St){if(o.mode==="hidden")return t=Gl(n,o),n.lanes=536870912,Eo(null,t);if(nf(n),(t=Yt)?(t=F0(t,hi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Fa!==null?{id:Ii,overflow:Fi}:null,retryLane:536870912,hydrationErrors:null},a=lm(t),a.return=n,n.child=a,An=n,Yt=null)):t=null,t===null)throw Ba(n);return n.lanes=536870912,null}return Gl(n,o)}var d=t.memoizedState;if(d!==null){var v=d.dehydrated;if(nf(n),u)if(n.flags&256)n.flags&=-257,n=Tg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(pn||rs(t,n,a,!1),u=(a&t.childLanes)!==0,pn||u){if(o=Wt,o!==null&&(v=Yn(o,a),v!==0&&v!==d.retryLane))throw d.retryLane=v,yr(t,v),jn(o,t,v),Mf;$l(),n=Tg(t,n,a)}else t=d.treeContext,Yt=mi(v.nextSibling),An=n,St=!0,za=null,hi=!1,t!==null&&fm(n,t),n=Gl(n,o),n.flags|=4096;return n}return t=$i(t.child,{mode:o.mode,children:o.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Vl(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Tf(t,n,a,o,u){return Mr(n),a=rf(t,n,a,o,void 0,u),o=sf(),t!==null&&!pn?(of(t,n,u),ra(t,n,u)):(St&&o&&Bu(n),n.flags|=1,Cn(t,n,a,u),n.child)}function Ag(t,n,a,o,u,d){return Mr(n),n.updateQueue=null,a=wm(n,o,a,u),Cm(t),o=sf(),t!==null&&!pn?(of(t,n,d),ra(t,n,d)):(St&&o&&Bu(n),n.flags|=1,Cn(t,n,a,d),n.child)}function Rg(t,n,a,o,u){if(Mr(n),n.stateNode===null){var d=ts,v=a.contextType;typeof v=="object"&&v!==null&&(d=Rn(v)),d=new a(o,d),n.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,d.updater=bf,n.stateNode=d,d._reactInternals=n,d=n.stateNode,d.props=o,d.state=n.memoizedState,d.refs={},Qu(n),v=a.contextType,d.context=typeof v=="object"&&v!==null?Rn(v):ts,d.state=n.memoizedState,v=a.getDerivedStateFromProps,typeof v=="function"&&(Sf(n,a,v,o),d.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(v=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),v!==d.state&&bf.enqueueReplaceState(d,d.state,null),xo(n,o,d,u),_o(),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(t===null){d=n.stateNode;var C=n.memoizedProps,H=Dr(a,C);d.props=H;var te=d.context,he=a.contextType;v=ts,typeof he=="object"&&he!==null&&(v=Rn(he));var ve=a.getDerivedStateFromProps;he=typeof ve=="function"||typeof d.getSnapshotBeforeUpdate=="function",C=n.pendingProps!==C,he||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(C||te!==v)&&hg(n,d,o,v),Ha=!1;var re=n.memoizedState;d.state=re,xo(n,o,d,u),_o(),te=n.memoizedState,C||re!==te||Ha?(typeof ve=="function"&&(Sf(n,a,ve,o),te=n.memoizedState),(H=Ha||dg(n,a,H,o,re,te,v))?(he||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount()),typeof d.componentDidMount=="function"&&(n.flags|=4194308)):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=te),d.props=o,d.state=te,d.context=v,o=H):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{d=n.stateNode,Zu(t,n),v=n.memoizedProps,he=Dr(a,v),d.props=he,ve=n.pendingProps,re=d.context,te=a.contextType,H=ts,typeof te=="object"&&te!==null&&(H=Rn(te)),C=a.getDerivedStateFromProps,(te=typeof C=="function"||typeof d.getSnapshotBeforeUpdate=="function")||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(v!==ve||re!==H)&&hg(n,d,o,H),Ha=!1,re=n.memoizedState,d.state=re,xo(n,o,d,u),_o();var ce=n.memoizedState;v!==ve||re!==ce||Ha||t!==null&&t.dependencies!==null&&Ml(t.dependencies)?(typeof C=="function"&&(Sf(n,a,C,o),ce=n.memoizedState),(he=Ha||dg(n,a,he,o,re,ce,H)||t!==null&&t.dependencies!==null&&Ml(t.dependencies))?(te||typeof d.UNSAFE_componentWillUpdate!="function"&&typeof d.componentWillUpdate!="function"||(typeof d.componentWillUpdate=="function"&&d.componentWillUpdate(o,ce,H),typeof d.UNSAFE_componentWillUpdate=="function"&&d.UNSAFE_componentWillUpdate(o,ce,H)),typeof d.componentDidUpdate=="function"&&(n.flags|=4),typeof d.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof d.componentDidUpdate!="function"||v===t.memoizedProps&&re===t.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&re===t.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=ce),d.props=o,d.state=ce,d.context=H,o=he):(typeof d.componentDidUpdate!="function"||v===t.memoizedProps&&re===t.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&re===t.memoizedState||(n.flags|=1024),o=!1)}return d=o,Vl(t,n),o=(n.flags&128)!==0,d||o?(d=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:d.render(),n.flags|=1,t!==null&&o?(n.child=Cr(n,t.child,null,u),n.child=Cr(n,null,a,u)):Cn(t,n,a,u),n.memoizedState=d.state,t=n.child):t=ra(t,n,u),t}function Cg(t,n,a,o){return br(),n.flags|=256,Cn(t,n,a,o),n.child}var Af={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Rf(t){return{baseLanes:t,cachePool:_m()}}function Cf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ni),t}function wg(t,n,a){var o=n.pendingProps,u=!1,d=(n.flags&128)!==0,v;if((v=d)||(v=t!==null&&t.memoizedState===null?!1:(ln.current&2)!==0),v&&(u=!0,n.flags&=-129),v=(n.flags&32)!==0,n.flags&=-33,t===null){if(St){if(u?qa(n):ja(),(t=Yt)?(t=F0(t,hi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Fa!==null?{id:Ii,overflow:Fi}:null,retryLane:536870912,hydrationErrors:null},a=lm(t),a.return=n,n.child=a,An=n,Yt=null)):t=null,t===null)throw Ba(n);return ud(t)?n.lanes=32:n.lanes=536870912,null}var C=o.children;return o=o.fallback,u?(ja(),u=n.mode,C=ql({mode:"hidden",children:C},u),o=Sr(o,u,a,null),C.return=n,o.return=n,C.sibling=o,n.child=C,o=n.child,o.memoizedState=Rf(a),o.childLanes=Cf(t,v,a),n.memoizedState=Af,Eo(null,o)):(qa(n),wf(n,C))}var H=t.memoizedState;if(H!==null&&(C=H.dehydrated,C!==null)){if(d)n.flags&256?(qa(n),n.flags&=-257,n=Df(t,n,a)):n.memoizedState!==null?(ja(),n.child=t.child,n.flags|=128,n=null):(ja(),C=o.fallback,u=n.mode,o=ql({mode:"visible",children:o.children},u),C=Sr(C,u,a,null),C.flags|=2,o.return=n,C.return=n,o.sibling=C,n.child=o,Cr(n,t.child,null,a),o=n.child,o.memoizedState=Rf(a),o.childLanes=Cf(t,v,a),n.memoizedState=Af,n=Eo(null,o));else if(qa(n),ud(C)){if(v=C.nextSibling&&C.nextSibling.dataset,v)var te=v.dgst;v=te,o=Error(r(419)),o.stack="",o.digest=v,uo({value:o,source:null,stack:null}),n=Df(t,n,a)}else if(pn||rs(t,n,a,!1),v=(a&t.childLanes)!==0,pn||v){if(v=Wt,v!==null&&(o=Yn(v,a),o!==0&&o!==H.retryLane))throw H.retryLane=o,yr(t,o),jn(v,t,o),Mf;cd(C)||$l(),n=Df(t,n,a)}else cd(C)?(n.flags|=192,n.child=t.child,n=null):(t=H.treeContext,Yt=mi(C.nextSibling),An=n,St=!0,za=null,hi=!1,t!==null&&fm(n,t),n=wf(n,o.children),n.flags|=4096);return n}return u?(ja(),C=o.fallback,u=n.mode,H=t.child,te=H.sibling,o=$i(H,{mode:"hidden",children:o.children}),o.subtreeFlags=H.subtreeFlags&65011712,te!==null?C=$i(te,C):(C=Sr(C,u,a,null),C.flags|=2),C.return=n,o.return=n,o.sibling=C,n.child=o,Eo(null,o),o=n.child,C=t.child.memoizedState,C===null?C=Rf(a):(u=C.cachePool,u!==null?(H=dn._currentValue,u=u.parent!==H?{parent:H,pool:H}:u):u=_m(),C={baseLanes:C.baseLanes|a,cachePool:u}),o.memoizedState=C,o.childLanes=Cf(t,v,a),n.memoizedState=Af,Eo(t.child,o)):(qa(n),a=t.child,t=a.sibling,a=$i(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,t!==null&&(v=n.deletions,v===null?(n.deletions=[t],n.flags|=16):v.push(t)),n.child=a,n.memoizedState=null,a)}function wf(t,n){return n=ql({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function ql(t,n){return t=Jn(22,t,null,n),t.lanes=0,t}function Df(t,n,a){return Cr(n,t.child,null,a),t=wf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Dg(t,n,a){t.lanes|=n;var o=t.alternate;o!==null&&(o.lanes|=n),qu(t.return,n,a)}function Lf(t,n,a,o,u,d){var v=t.memoizedState;v===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:u,treeForkCount:d}:(v.isBackwards=n,v.rendering=null,v.renderingStartTime=0,v.last=o,v.tail=a,v.tailMode=u,v.treeForkCount=d)}function Lg(t,n,a){var o=n.pendingProps,u=o.revealOrder,d=o.tail;o=o.children;var v=ln.current,C=(v&2)!==0;if(C?(v=v&1|2,n.flags|=128):v&=1,ye(ln,v),Cn(t,n,o,a),o=St?co:0,!C&&t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Dg(t,a,n);else if(t.tag===19)Dg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)t=a.alternate,t!==null&&Nl(t)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Lf(n,!1,u,a,d,o);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&Nl(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}Lf(n,!0,a,null,d,o);break;case"together":Lf(n,!1,null,null,void 0,o);break;default:n.memoizedState=null}return n.child}function ra(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Ya|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(rs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=$i(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=$i(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Nf(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Ml(t)))}function Oy(t,n,a){switch(n.tag){case 3:Te(n,n.stateNode.containerInfo),ka(n,dn,t.memoizedState.cache),br();break;case 27:case 5:et(n);break;case 4:Te(n,n.stateNode.containerInfo);break;case 10:ka(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,nf(n),null;break;case 13:var o=n.memoizedState;if(o!==null)return o.dehydrated!==null?(qa(n),n.flags|=128,null):(a&n.child.childLanes)!==0?wg(t,n,a):(qa(n),t=ra(t,n,a),t!==null?t.sibling:null);qa(n);break;case 19:var u=(t.flags&128)!==0;if(o=(a&n.childLanes)!==0,o||(rs(t,n,a,!1),o=(a&n.childLanes)!==0),u){if(o)return Lg(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),ye(ln,ln.current),o)break;return null;case 22:return n.lanes=0,Eg(t,n,a,n.pendingProps);case 24:ka(n,dn,t.memoizedState.cache)}return ra(t,n,a)}function Ng(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)pn=!0;else{if(!Nf(t,a)&&(n.flags&128)===0)return pn=!1,Oy(t,n,a);pn=(t.flags&131072)!==0}else pn=!1,St&&(n.flags&1048576)!==0&&um(n,co,n.index);switch(n.lanes=0,n.tag){case 16:e:{var o=n.pendingProps;if(t=Ar(n.elementType),n.type=t,typeof t=="function")Iu(t)?(o=Dr(t,o),n.tag=1,n=Rg(null,n,t,o,a)):(n.tag=0,n=Tf(null,n,t,o,a));else{if(t!=null){var u=t.$$typeof;if(u===D){n.tag=11,n=yg(null,n,t,o,a);break e}else if(u===F){n.tag=14,n=Sg(null,n,t,o,a);break e}}throw n=me(t)||t,Error(r(306,n,""))}}return n;case 0:return Tf(t,n,n.type,n.pendingProps,a);case 1:return o=n.type,u=Dr(o,n.pendingProps),Rg(t,n,o,u,a);case 3:e:{if(Te(n,n.stateNode.containerInfo),t===null)throw Error(r(387));o=n.pendingProps;var d=n.memoizedState;u=d.element,Zu(t,n),xo(n,o,null,a);var v=n.memoizedState;if(o=v.cache,ka(n,dn,o),o!==d.cache&&ju(n,[dn],a,!0),_o(),o=v.element,d.isDehydrated)if(d={element:o,isDehydrated:!1,cache:v.cache},n.updateQueue.baseState=d,n.memoizedState=d,n.flags&256){n=Cg(t,n,o,a);break e}else if(o!==u){u=ui(Error(r(424)),n),uo(u),n=Cg(t,n,o,a);break e}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Yt=mi(t.firstChild),An=n,St=!0,za=null,hi=!0,a=Em(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(br(),o===u){n=ra(t,n,a);break e}Cn(t,n,o,a)}n=n.child}return n;case 26:return Vl(t,n),t===null?(a=V0(n.type,null,n.pendingProps,null))?n.memoizedState=a:St||(a=n.type,t=n.pendingProps,o=sc(oe.current).createElement(a),o[on]=n,o[Tn]=t,wn(o,a,t),fn(o),n.stateNode=o):n.memoizedState=V0(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return et(n),t===null&&St&&(o=n.stateNode=k0(n.type,n.pendingProps,oe.current),An=n,hi=!0,u=Yt,$a(n.type)?(fd=u,Yt=mi(o.firstChild)):Yt=u),Cn(t,n,n.pendingProps.children,a),Vl(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&St&&((u=o=Yt)&&(o=u1(o,n.type,n.pendingProps,hi),o!==null?(n.stateNode=o,An=n,Yt=mi(o.firstChild),hi=!1,u=!0):u=!1),u||Ba(n)),et(n),u=n.type,d=n.pendingProps,v=t!==null?t.memoizedProps:null,o=d.children,sd(u,d)?o=null:v!==null&&sd(u,v)&&(n.flags|=32),n.memoizedState!==null&&(u=rf(t,n,Ty,null,null,a),zo._currentValue=u),Vl(t,n),Cn(t,n,o,a),n.child;case 6:return t===null&&St&&((t=a=Yt)&&(a=f1(a,n.pendingProps,hi),a!==null?(n.stateNode=a,An=n,Yt=null,t=!0):t=!1),t||Ba(n)),null;case 13:return wg(t,n,a);case 4:return Te(n,n.stateNode.containerInfo),o=n.pendingProps,t===null?n.child=Cr(n,null,o,a):Cn(t,n,o,a),n.child;case 11:return yg(t,n,n.type,n.pendingProps,a);case 7:return Cn(t,n,n.pendingProps,a),n.child;case 8:return Cn(t,n,n.pendingProps.children,a),n.child;case 12:return Cn(t,n,n.pendingProps.children,a),n.child;case 10:return o=n.pendingProps,ka(n,n.type,o.value),Cn(t,n,o.children,a),n.child;case 9:return u=n.type._context,o=n.pendingProps.children,Mr(n),u=Rn(u),o=o(u),n.flags|=1,Cn(t,n,o,a),n.child;case 14:return Sg(t,n,n.type,n.pendingProps,a);case 15:return bg(t,n,n.type,n.pendingProps,a);case 19:return Lg(t,n,a);case 31:return Uy(t,n,a);case 22:return Eg(t,n,a,n.pendingProps);case 24:return Mr(n),o=Rn(dn),t===null?(u=Yu(),u===null&&(u=Wt,d=Wu(),u.pooledCache=d,d.refCount++,d!==null&&(u.pooledCacheLanes|=a),u=d),n.memoizedState={parent:o,cache:u},Qu(n),ka(n,dn,u)):((t.lanes&a)!==0&&(Zu(t,n),xo(n,null,null,a),_o()),u=t.memoizedState,d=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),ka(n,dn,o)):(o=d.cache,ka(n,dn,o),o!==u.cache&&ju(n,[dn],a,!0))),Cn(t,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function sa(t){t.flags|=4}function Uf(t,n,a,o,u){if((n=(t.mode&32)!==0)&&(n=!1),n){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(r0())t.flags|=8192;else throw Rr=Cl,Ku}else t.flags&=-16777217}function Ug(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Y0(n))if(r0())t.flags|=8192;else throw Rr=Cl,Ku}function jl(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?be():536870912,t.lanes|=n,_s|=n)}function Mo(t,n){if(!St)switch(t.tailMode){case"hidden":n=t.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null}}function Kt(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,o=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags&65011712,o|=u.flags&65011712,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=o,t.childLanes=a,n}function Py(t,n,a){var o=n.pendingProps;switch(ku(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Kt(n),null;case 1:return Kt(n),null;case 3:return a=n.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),na(dn),He(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(as(n)?sa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Gu())),Kt(n),null;case 26:var u=n.type,d=n.memoizedState;return t===null?(sa(n),d!==null?(Kt(n),Ug(n,d)):(Kt(n),Uf(n,u,null,o,a))):d?d!==t.memoizedState?(sa(n),Kt(n),Ug(n,d)):(Kt(n),n.flags&=-16777217):(t=t.memoizedProps,t!==o&&sa(n),Kt(n),Uf(n,u,t,o,a)),null;case 27:if(Je(n),a=oe.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&sa(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return Kt(n),null}t=Re.current,as(n)?dm(n):(t=k0(u,o,a),n.stateNode=t,sa(n))}return Kt(n),null;case 5:if(Je(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&sa(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return Kt(n),null}if(d=Re.current,as(n))dm(n);else{var v=sc(oe.current);switch(d){case 1:d=v.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:d=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":d=v.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":d=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":d=v.createElement("div"),d.innerHTML="<script><\/script>",d=d.removeChild(d.firstChild);break;case"select":d=typeof o.is=="string"?v.createElement("select",{is:o.is}):v.createElement("select"),o.multiple?d.multiple=!0:o.size&&(d.size=o.size);break;default:d=typeof o.is=="string"?v.createElement(u,{is:o.is}):v.createElement(u)}}d[on]=n,d[Tn]=o;e:for(v=n.child;v!==null;){if(v.tag===5||v.tag===6)d.appendChild(v.stateNode);else if(v.tag!==4&&v.tag!==27&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===n)break e;for(;v.sibling===null;){if(v.return===null||v.return===n)break e;v=v.return}v.sibling.return=v.return,v=v.sibling}n.stateNode=d;e:switch(wn(d,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}o&&sa(n)}}return Kt(n),Uf(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==o&&sa(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(r(166));if(t=oe.current,as(n)){if(t=n.stateNode,a=n.memoizedProps,o=null,u=An,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}t[on]=n,t=!!(t.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||w0(t.nodeValue,a)),t||Ba(n,!0)}else t=sc(t).createTextNode(o),t[on]=n,n.stateNode=t}return Kt(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(o=as(n),a!==null){if(t===null){if(!o)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[on]=n}else br(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Kt(n),t=!1}else a=Gu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ei(n),n):(ei(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Kt(n),null;case 13:if(o=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=as(n),o!==null&&o.dehydrated!==null){if(t===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[on]=n}else br(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Kt(n),u=!1}else u=Gu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ei(n),n):(ei(n),null)}return ei(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,t=t!==null&&t.memoizedState!==null,a&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),d=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(d=o.memoizedState.cachePool.pool),d!==u&&(o.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),jl(n,n.updateQueue),Kt(n),null);case 4:return He(),t===null&&td(n.stateNode.containerInfo),Kt(n),null;case 10:return na(n.type),Kt(n),null;case 19:if($(ln),o=n.memoizedState,o===null)return Kt(n),null;if(u=(n.flags&128)!==0,d=o.rendering,d===null)if(u)Mo(o,!1);else{if(rn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(d=Nl(t),d!==null){for(n.flags|=128,Mo(o,!1),t=d.updateQueue,n.updateQueue=t,jl(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)om(a,t),a=a.sibling;return ye(ln,ln.current&1|2),St&&ea(n,o.treeForkCount),n.child}t=t.sibling}o.tail!==null&&Ce()>Ql&&(n.flags|=128,u=!0,Mo(o,!1),n.lanes=4194304)}else{if(!u)if(t=Nl(d),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,jl(n,t),Mo(o,!0),o.tail===null&&o.tailMode==="hidden"&&!d.alternate&&!St)return Kt(n),null}else 2*Ce()-o.renderingStartTime>Ql&&a!==536870912&&(n.flags|=128,u=!0,Mo(o,!1),n.lanes=4194304);o.isBackwards?(d.sibling=n.child,n.child=d):(t=o.last,t!==null?t.sibling=d:n.child=d,o.last=d)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=Ce(),t.sibling=null,a=ln.current,ye(ln,u?a&1|2:a&1),St&&ea(n,o.treeForkCount),t):(Kt(n),null);case 22:case 23:return ei(n),tf(),o=n.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(Kt(n),n.subtreeFlags&6&&(n.flags|=8192)):Kt(n),a=n.updateQueue,a!==null&&jl(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),t!==null&&$(Tr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),na(dn),Kt(n),null;case 25:return null;case 30:return null}throw Error(r(156,n.tag))}function Iy(t,n){switch(ku(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return na(dn),He(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Je(n),null;case 31:if(n.memoizedState!==null){if(ei(n),n.alternate===null)throw Error(r(340));br()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ei(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));br()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return $(ln),null;case 4:return He(),null;case 10:return na(n.type),null;case 22:case 23:return ei(n),tf(),t!==null&&$(Tr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return na(dn),null;case 25:return null;default:return null}}function Og(t,n){switch(ku(n),n.tag){case 3:na(dn),He();break;case 26:case 27:case 5:Je(n);break;case 4:He();break;case 31:n.memoizedState!==null&&ei(n);break;case 13:ei(n);break;case 19:$(ln);break;case 10:na(n.type);break;case 22:case 23:ei(n),tf(),t!==null&&$(Tr);break;case 24:na(dn)}}function To(t,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var u=o.next;a=u;do{if((a.tag&t)===t){o=void 0;var d=a.create,v=a.inst;o=d(),v.destroy=o}a=a.next}while(a!==u)}}catch(C){Ft(n,n.return,C)}}function Wa(t,n,a){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var d=u.next;o=d;do{if((o.tag&t)===t){var v=o.inst,C=v.destroy;if(C!==void 0){v.destroy=void 0,u=n;var H=a,te=C;try{te()}catch(he){Ft(u,H,he)}}}o=o.next}while(o!==d)}}catch(he){Ft(n,n.return,he)}}function Pg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Tm(n,a)}catch(o){Ft(t,t.return,o)}}}function Ig(t,n,a){a.props=Dr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(o){Ft(t,n,o)}}function Ao(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:o=t.stateNode;break;default:o=t.stateNode}typeof a=="function"?t.refCleanup=a(o):a.current=o}}catch(u){Ft(t,n,u)}}function zi(t,n){var a=t.ref,o=t.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(u){Ft(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Ft(t,n,u)}else a.current=null}function Fg(t){var n=t.type,a=t.memoizedProps,o=t.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break e;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(u){Ft(t,t.return,u)}}function Of(t,n,a){try{var o=t.stateNode;a1(o,t.type,a,n),o[Tn]=n}catch(u){Ft(t,t.return,u)}}function zg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&$a(t.type)||t.tag===4}function Pf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||zg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&$a(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function If(t,n,a){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(t),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Zi));else if(o!==4&&(o===27&&$a(t.type)&&(a=t.stateNode,n=null),t=t.child,t!==null))for(If(t,n,a),t=t.sibling;t!==null;)If(t,n,a),t=t.sibling}function Wl(t,n,a){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?a.insertBefore(t,n):a.appendChild(t);else if(o!==4&&(o===27&&$a(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(Wl(t,n,a),t=t.sibling;t!==null;)Wl(t,n,a),t=t.sibling}function Bg(t){var n=t.stateNode,a=t.memoizedProps;try{for(var o=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);wn(n,o,a),n[on]=t,n[Tn]=a}catch(d){Ft(t,t.return,d)}}var oa=!1,mn=!1,Ff=!1,kg=typeof WeakSet=="function"?WeakSet:Set,bn=null;function Fy(t,n){if(t=t.containerInfo,ad=hc,t=Jp(t),wu(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var o=a.getSelection&&a.getSelection();if(o&&o.rangeCount!==0){a=o.anchorNode;var u=o.anchorOffset,d=o.focusNode;o=o.focusOffset;try{a.nodeType,d.nodeType}catch{a=null;break e}var v=0,C=-1,H=-1,te=0,he=0,ve=t,re=null;t:for(;;){for(var ce;ve!==a||u!==0&&ve.nodeType!==3||(C=v+u),ve!==d||o!==0&&ve.nodeType!==3||(H=v+o),ve.nodeType===3&&(v+=ve.nodeValue.length),(ce=ve.firstChild)!==null;)re=ve,ve=ce;for(;;){if(ve===t)break t;if(re===a&&++te===u&&(C=v),re===d&&++he===o&&(H=v),(ce=ve.nextSibling)!==null)break;ve=re,re=ve.parentNode}ve=ce}a=C===-1||H===-1?null:{start:C,end:H}}else a=null}a=a||{start:0,end:0}}else a=null;for(rd={focusedElem:t,selectionRange:a},hc=!1,bn=n;bn!==null;)if(n=bn,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,bn=t;else for(;bn!==null;){switch(n=bn,d=n.alternate,t=n.flags,n.tag){case 0:if((t&4)!==0&&(t=n.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)u=t[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&d!==null){t=void 0,a=n,u=d.memoizedProps,d=d.memoizedState,o=a.stateNode;try{var We=Dr(a.type,u);t=o.getSnapshotBeforeUpdate(We,d),o.__reactInternalSnapshotBeforeUpdate=t}catch($e){Ft(a,a.return,$e)}}break;case 3:if((t&1024)!==0){if(t=n.stateNode.containerInfo,a=t.nodeType,a===9)ld(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":ld(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(r(163))}if(t=n.sibling,t!==null){t.return=n.return,bn=t;break}bn=n.return}}function Hg(t,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:ca(t,a),o&4&&To(5,a);break;case 1:if(ca(t,a),o&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(v){Ft(a,a.return,v)}else{var u=Dr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(v){Ft(a,a.return,v)}}o&64&&Pg(a),o&512&&Ao(a,a.return);break;case 3:if(ca(t,a),o&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Tm(t,n)}catch(v){Ft(a,a.return,v)}}break;case 27:n===null&&o&4&&Bg(a);case 26:case 5:ca(t,a),n===null&&o&4&&Fg(a),o&512&&Ao(a,a.return);break;case 12:ca(t,a);break;case 31:ca(t,a),o&4&&qg(t,a);break;case 13:ca(t,a),o&4&&jg(t,a),o&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Wy.bind(null,a),d1(t,a))));break;case 22:if(o=a.memoizedState!==null||oa,!o){n=n!==null&&n.memoizedState!==null||mn,u=oa;var d=mn;oa=o,(mn=n)&&!d?ua(t,a,(a.subtreeFlags&8772)!==0):ca(t,a),oa=u,mn=d}break;case 30:break;default:ca(t,a)}}function Gg(t){var n=t.alternate;n!==null&&(t.alternate=null,Gg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&$s(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var $t=null,Hn=!1;function la(t,n,a){for(a=a.child;a!==null;)Vg(t,n,a),a=a.sibling}function Vg(t,n,a){if(de&&typeof de.onCommitFiberUnmount=="function")try{de.onCommitFiberUnmount(ue,a)}catch{}switch(a.tag){case 26:mn||zi(a,n),la(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:mn||zi(a,n);var o=$t,u=Hn;$a(a.type)&&($t=a.stateNode,Hn=!1),la(t,n,a),Po(a.stateNode),$t=o,Hn=u;break;case 5:mn||zi(a,n);case 6:if(o=$t,u=Hn,$t=null,la(t,n,a),$t=o,Hn=u,$t!==null)if(Hn)try{($t.nodeType===9?$t.body:$t.nodeName==="HTML"?$t.ownerDocument.body:$t).removeChild(a.stateNode)}catch(d){Ft(a,n,d)}else try{$t.removeChild(a.stateNode)}catch(d){Ft(a,n,d)}break;case 18:$t!==null&&(Hn?(t=$t,P0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Ts(t)):P0($t,a.stateNode));break;case 4:o=$t,u=Hn,$t=a.stateNode.containerInfo,Hn=!0,la(t,n,a),$t=o,Hn=u;break;case 0:case 11:case 14:case 15:Wa(2,a,n),mn||Wa(4,a,n),la(t,n,a);break;case 1:mn||(zi(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&Ig(a,n,o)),la(t,n,a);break;case 21:la(t,n,a);break;case 22:mn=(o=mn)||a.memoizedState!==null,la(t,n,a),mn=o;break;default:la(t,n,a)}}function qg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ts(t)}catch(a){Ft(n,n.return,a)}}}function jg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ts(t)}catch(a){Ft(n,n.return,a)}}function zy(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new kg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new kg),n;default:throw Error(r(435,t.tag))}}function Xl(t,n){var a=zy(t);n.forEach(function(o){if(!a.has(o)){a.add(o);var u=Xy.bind(null,t,o);o.then(u,u)}})}function Gn(t,n){var a=n.deletions;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o],d=t,v=n,C=v;e:for(;C!==null;){switch(C.tag){case 27:if($a(C.type)){$t=C.stateNode,Hn=!1;break e}break;case 5:$t=C.stateNode,Hn=!1;break e;case 3:case 4:$t=C.stateNode.containerInfo,Hn=!0;break e}C=C.return}if($t===null)throw Error(r(160));Vg(d,v,u),$t=null,Hn=!1,d=u.alternate,d!==null&&(d.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Wg(n,t),n=n.sibling}var Mi=null;function Wg(t,n){var a=t.alternate,o=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Gn(n,t),Vn(t),o&4&&(Wa(3,t,t.return),To(3,t),Wa(5,t,t.return));break;case 1:Gn(n,t),Vn(t),o&512&&(mn||a===null||zi(a,a.return)),o&64&&oa&&(t=t.updateQueue,t!==null&&(o=t.callbacks,o!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?o:a.concat(o))));break;case 26:var u=Mi;if(Gn(n,t),Vn(t),o&512&&(mn||a===null||zi(a,a.return)),o&4){var d=a!==null?a.memoizedState:null;if(o=t.memoizedState,a===null)if(o===null)if(t.stateNode===null){e:{o=t.type,a=t.memoizedProps,u=u.ownerDocument||u;t:switch(o){case"title":d=u.getElementsByTagName("title")[0],(!d||d[La]||d[on]||d.namespaceURI==="http://www.w3.org/2000/svg"||d.hasAttribute("itemprop"))&&(d=u.createElement(o),u.head.insertBefore(d,u.querySelector("head > title"))),wn(d,o,a),d[on]=t,fn(d),o=d;break e;case"link":var v=W0("link","href",u).get(o+(a.href||""));if(v){for(var C=0;C<v.length;C++)if(d=v[C],d.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&d.getAttribute("rel")===(a.rel==null?null:a.rel)&&d.getAttribute("title")===(a.title==null?null:a.title)&&d.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){v.splice(C,1);break t}}d=u.createElement(o),wn(d,o,a),u.head.appendChild(d);break;case"meta":if(v=W0("meta","content",u).get(o+(a.content||""))){for(C=0;C<v.length;C++)if(d=v[C],d.getAttribute("content")===(a.content==null?null:""+a.content)&&d.getAttribute("name")===(a.name==null?null:a.name)&&d.getAttribute("property")===(a.property==null?null:a.property)&&d.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&d.getAttribute("charset")===(a.charSet==null?null:a.charSet)){v.splice(C,1);break t}}d=u.createElement(o),wn(d,o,a),u.head.appendChild(d);break;default:throw Error(r(468,o))}d[on]=t,fn(d),o=d}t.stateNode=o}else X0(u,t.type,t.stateNode);else t.stateNode=j0(u,o,t.memoizedProps);else d!==o?(d===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):d.count--,o===null?X0(u,t.type,t.stateNode):j0(u,o,t.memoizedProps)):o===null&&t.stateNode!==null&&Of(t,t.memoizedProps,a.memoizedProps)}break;case 27:Gn(n,t),Vn(t),o&512&&(mn||a===null||zi(a,a.return)),a!==null&&o&4&&Of(t,t.memoizedProps,a.memoizedProps);break;case 5:if(Gn(n,t),Vn(t),o&512&&(mn||a===null||zi(a,a.return)),t.flags&32){u=t.stateNode;try{Qn(u,"")}catch(We){Ft(t,t.return,We)}}o&4&&t.stateNode!=null&&(u=t.memoizedProps,Of(t,u,a!==null?a.memoizedProps:u)),o&1024&&(Ff=!0);break;case 6:if(Gn(n,t),Vn(t),o&4){if(t.stateNode===null)throw Error(r(162));o=t.memoizedProps,a=t.stateNode;try{a.nodeValue=o}catch(We){Ft(t,t.return,We)}}break;case 3:if(cc=null,u=Mi,Mi=oc(n.containerInfo),Gn(n,t),Mi=u,Vn(t),o&4&&a!==null&&a.memoizedState.isDehydrated)try{Ts(n.containerInfo)}catch(We){Ft(t,t.return,We)}Ff&&(Ff=!1,Xg(t));break;case 4:o=Mi,Mi=oc(t.stateNode.containerInfo),Gn(n,t),Vn(t),Mi=o;break;case 12:Gn(n,t),Vn(t);break;case 31:Gn(n,t),Vn(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Xl(t,o)));break;case 13:Gn(n,t),Vn(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Kl=Ce()),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Xl(t,o)));break;case 22:u=t.memoizedState!==null;var H=a!==null&&a.memoizedState!==null,te=oa,he=mn;if(oa=te||u,mn=he||H,Gn(n,t),mn=he,oa=te,Vn(t),o&8192)e:for(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||H||oa||mn||Lr(t)),a=null,n=t;;){if(n.tag===5||n.tag===26){if(a===null){H=a=n;try{if(d=H.stateNode,u)v=d.style,typeof v.setProperty=="function"?v.setProperty("display","none","important"):v.display="none";else{C=H.stateNode;var ve=H.memoizedProps.style,re=ve!=null&&ve.hasOwnProperty("display")?ve.display:null;C.style.display=re==null||typeof re=="boolean"?"":(""+re).trim()}}catch(We){Ft(H,H.return,We)}}}else if(n.tag===6){if(a===null){H=n;try{H.stateNode.nodeValue=u?"":H.memoizedProps}catch(We){Ft(H,H.return,We)}}}else if(n.tag===18){if(a===null){H=n;try{var ce=H.stateNode;u?I0(ce,!0):I0(H.stateNode,!1)}catch(We){Ft(H,H.return,We)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===t)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break e;for(;n.sibling===null;){if(n.return===null||n.return===t)break e;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}o&4&&(o=t.updateQueue,o!==null&&(a=o.retryQueue,a!==null&&(o.retryQueue=null,Xl(t,a))));break;case 19:Gn(n,t),Vn(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Xl(t,o)));break;case 30:break;case 21:break;default:Gn(n,t),Vn(t)}}function Vn(t){var n=t.flags;if(n&2){try{for(var a,o=t.return;o!==null;){if(zg(o)){a=o;break}o=o.return}if(a==null)throw Error(r(160));switch(a.tag){case 27:var u=a.stateNode,d=Pf(t);Wl(t,d,u);break;case 5:var v=a.stateNode;a.flags&32&&(Qn(v,""),a.flags&=-33);var C=Pf(t);Wl(t,C,v);break;case 3:case 4:var H=a.stateNode.containerInfo,te=Pf(t);If(t,te,H);break;default:throw Error(r(161))}}catch(he){Ft(t,t.return,he)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Xg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Xg(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),t=t.sibling}}function ca(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Hg(t,n.alternate,n),n=n.sibling}function Lr(t){for(t=t.child;t!==null;){var n=t;switch(n.tag){case 0:case 11:case 14:case 15:Wa(4,n,n.return),Lr(n);break;case 1:zi(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&Ig(n,n.return,a),Lr(n);break;case 27:Po(n.stateNode);case 26:case 5:zi(n,n.return),Lr(n);break;case 22:n.memoizedState===null&&Lr(n);break;case 30:Lr(n);break;default:Lr(n)}t=t.sibling}}function ua(t,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var o=n.alternate,u=t,d=n,v=d.flags;switch(d.tag){case 0:case 11:case 15:ua(u,d,a),To(4,d);break;case 1:if(ua(u,d,a),o=d,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(te){Ft(o,o.return,te)}if(o=d,u=o.updateQueue,u!==null){var C=o.stateNode;try{var H=u.shared.hiddenCallbacks;if(H!==null)for(u.shared.hiddenCallbacks=null,u=0;u<H.length;u++)Mm(H[u],C)}catch(te){Ft(o,o.return,te)}}a&&v&64&&Pg(d),Ao(d,d.return);break;case 27:Bg(d);case 26:case 5:ua(u,d,a),a&&o===null&&v&4&&Fg(d),Ao(d,d.return);break;case 12:ua(u,d,a);break;case 31:ua(u,d,a),a&&v&4&&qg(u,d);break;case 13:ua(u,d,a),a&&v&4&&jg(u,d);break;case 22:d.memoizedState===null&&ua(u,d,a),Ao(d,d.return);break;case 30:break;default:ua(u,d,a)}n=n.sibling}}function zf(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&fo(a))}function Bf(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&fo(t))}function Ti(t,n,a,o){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)Yg(t,n,a,o),n=n.sibling}function Yg(t,n,a,o){var u=n.flags;switch(n.tag){case 0:case 11:case 15:Ti(t,n,a,o),u&2048&&To(9,n);break;case 1:Ti(t,n,a,o);break;case 3:Ti(t,n,a,o),u&2048&&(t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&fo(t)));break;case 12:if(u&2048){Ti(t,n,a,o),t=n.stateNode;try{var d=n.memoizedProps,v=d.id,C=d.onPostCommit;typeof C=="function"&&C(v,n.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(H){Ft(n,n.return,H)}}else Ti(t,n,a,o);break;case 31:Ti(t,n,a,o);break;case 13:Ti(t,n,a,o);break;case 23:break;case 22:d=n.stateNode,v=n.alternate,n.memoizedState!==null?d._visibility&2?Ti(t,n,a,o):Ro(t,n):d._visibility&2?Ti(t,n,a,o):(d._visibility|=2,ps(t,n,a,o,(n.subtreeFlags&10256)!==0||!1)),u&2048&&zf(v,n);break;case 24:Ti(t,n,a,o),u&2048&&Bf(n.alternate,n);break;default:Ti(t,n,a,o)}}function ps(t,n,a,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var d=t,v=n,C=a,H=o,te=v.flags;switch(v.tag){case 0:case 11:case 15:ps(d,v,C,H,u),To(8,v);break;case 23:break;case 22:var he=v.stateNode;v.memoizedState!==null?he._visibility&2?ps(d,v,C,H,u):Ro(d,v):(he._visibility|=2,ps(d,v,C,H,u)),u&&te&2048&&zf(v.alternate,v);break;case 24:ps(d,v,C,H,u),u&&te&2048&&Bf(v.alternate,v);break;default:ps(d,v,C,H,u)}n=n.sibling}}function Ro(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,o=n,u=o.flags;switch(o.tag){case 22:Ro(a,o),u&2048&&zf(o.alternate,o);break;case 24:Ro(a,o),u&2048&&Bf(o.alternate,o);break;default:Ro(a,o)}n=n.sibling}}var Co=8192;function ms(t,n,a){if(t.subtreeFlags&Co)for(t=t.child;t!==null;)Kg(t,n,a),t=t.sibling}function Kg(t,n,a){switch(t.tag){case 26:ms(t,n,a),t.flags&Co&&t.memoizedState!==null&&M1(a,Mi,t.memoizedState,t.memoizedProps);break;case 5:ms(t,n,a);break;case 3:case 4:var o=Mi;Mi=oc(t.stateNode.containerInfo),ms(t,n,a),Mi=o;break;case 22:t.memoizedState===null&&(o=t.alternate,o!==null&&o.memoizedState!==null?(o=Co,Co=16777216,ms(t,n,a),Co=o):ms(t,n,a));break;default:ms(t,n,a)}}function Qg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function wo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];bn=o,Jg(o,t)}Qg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Zg(t),t=t.sibling}function Zg(t){switch(t.tag){case 0:case 11:case 15:wo(t),t.flags&2048&&Wa(9,t,t.return);break;case 3:wo(t);break;case 12:wo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Yl(t)):wo(t);break;default:wo(t)}}function Yl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];bn=o,Jg(o,t)}Qg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Wa(8,n,n.return),Yl(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Yl(n));break;default:Yl(n)}t=t.sibling}}function Jg(t,n){for(;bn!==null;){var a=bn;switch(a.tag){case 0:case 11:case 15:Wa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:fo(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,bn=o;else e:for(a=t;bn!==null;){o=bn;var u=o.sibling,d=o.return;if(Gg(o),o===a){bn=null;break e}if(u!==null){u.return=d,bn=u;break e}bn=d}}}var By={getCacheForType:function(t){var n=Rn(dn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Rn(dn).controller.signal}},ky=typeof WeakMap=="function"?WeakMap:Map,wt=0,Wt=null,gt=null,vt=0,It=0,ti=null,Xa=!1,gs=!1,kf=!1,fa=0,rn=0,Ya=0,Nr=0,Hf=0,ni=0,_s=0,Do=null,qn=null,Gf=!1,Kl=0,$g=0,Ql=1/0,Zl=null,Ka=null,xn=0,Qa=null,xs=null,da=0,Vf=0,qf=null,e0=null,Lo=0,jf=null;function ii(){return(wt&2)!==0&&vt!==0?vt&-vt:O.T!==null?Zf():Qs()}function t0(){if(ni===0)if((vt&536870912)===0||St){var t=pt;pt<<=1,(pt&3932160)===0&&(pt=262144),ni=t}else ni=536870912;return t=$n.current,t!==null&&(t.flags|=32),ni}function jn(t,n,a){(t===Wt&&(It===2||It===9)||t.cancelPendingCommit!==null)&&(vs(t,0),Za(t,vt,ni,!1)),tt(t,a),((wt&2)===0||t!==Wt)&&(t===Wt&&((wt&2)===0&&(Nr|=a),rn===4&&Za(t,vt,ni,!1)),Bi(t))}function n0(t,n,a){if((wt&6)!==0)throw Error(r(327));var o=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Be(t,n),u=o?Vy(t,n):Xf(t,n,!0),d=o;do{if(u===0){gs&&!o&&Za(t,n,0,!1);break}else{if(a=t.current.alternate,d&&!Hy(a)){u=Xf(t,n,!1),d=!1;continue}if(u===2){if(d=n,t.errorRecoveryDisabledLanes&d)var v=0;else v=t.pendingLanes&-536870913,v=v!==0?v:v&536870912?536870912:0;if(v!==0){n=v;e:{var C=t;u=Do;var H=C.current.memoizedState.isDehydrated;if(H&&(vs(C,v).flags|=256),v=Xf(C,v,!1),v!==2){if(kf&&!H){C.errorRecoveryDisabledLanes|=d,Nr|=d,u=4;break e}d=qn,qn=u,d!==null&&(qn===null?qn=d:qn.push.apply(qn,d))}u=v}if(d=!1,u!==2)continue}}if(u===1){vs(t,0),Za(t,n,0,!0);break}e:{switch(o=t,d=u,d){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n)break;case 6:Za(o,n,ni,!Xa);break e;case 2:qn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=Kl+300-Ce(),10<u)){if(Za(o,n,ni,!Xa),pe(o,0,!0)!==0)break e;da=n,o.timeoutHandle=U0(i0.bind(null,o,a,qn,Zl,Gf,n,ni,Nr,_s,Xa,d,"Throttled",-0,0),u);break e}i0(o,a,qn,Zl,Gf,n,ni,Nr,_s,Xa,d,null,-0,0)}}break}while(!0);Bi(t)}function i0(t,n,a,o,u,d,v,C,H,te,he,ve,re,ce){if(t.timeoutHandle=-1,ve=n.subtreeFlags,ve&8192||(ve&16785408)===16785408){ve={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Zi},Kg(n,d,ve);var We=(d&62914560)===d?Kl-Ce():(d&4194048)===d?$g-Ce():0;if(We=T1(ve,We),We!==null){da=d,t.cancelPendingCommit=We(f0.bind(null,t,n,d,a,o,u,v,C,H,he,ve,null,re,ce)),Za(t,d,v,!te);return}}f0(t,n,d,a,o,u,v,C,H)}function Hy(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var u=a[o],d=u.getSnapshot;u=u.value;try{if(!Zn(d(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Za(t,n,a,o){n&=~Hf,n&=~Nr,t.suspendedLanes|=n,t.pingedLanes&=~n,o&&(t.warmLanes|=n),o=t.expirationTimes;for(var u=n;0<u;){var d=31-Ie(u),v=1<<d;o[d]=-1,u&=~v}a!==0&&Ct(t,a,n)}function Jl(){return(wt&6)===0?(No(0),!1):!0}function Wf(){if(gt!==null){if(It===0)var t=gt.return;else t=gt,ta=Er=null,lf(t),cs=null,po=0,t=gt;for(;t!==null;)Og(t.alternate,t),t=t.return;gt=null}}function vs(t,n){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,o1(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),da=0,Wf(),Wt=t,gt=a=$i(t.current,null),vt=n,It=0,ti=null,Xa=!1,gs=Be(t,n),kf=!1,_s=ni=Hf=Nr=Ya=rn=0,qn=Do=null,Gf=!1,(n&8)!==0&&(n|=n&32);var o=t.entangledLanes;if(o!==0)for(t=t.entanglements,o&=n;0<o;){var u=31-Ie(o),d=1<<u;n|=t[u],o&=~d}return fa=n,vl(),a}function a0(t,n){lt=null,O.H=bo,n===ls||n===Rl?(n=ym(),It=3):n===Ku?(n=ym(),It=4):It=n===Mf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ti=n,gt===null&&(rn=1,Hl(t,ui(n,t.current)))}function r0(){var t=$n.current;return t===null?!0:(vt&4194048)===vt?pi===null:(vt&62914560)===vt||(vt&536870912)!==0?t===pi:!1}function s0(){var t=O.H;return O.H=bo,t===null?bo:t}function o0(){var t=O.A;return O.A=By,t}function $l(){rn=4,Xa||(vt&4194048)!==vt&&$n.current!==null||(gs=!0),(Ya&134217727)===0&&(Nr&134217727)===0||Wt===null||Za(Wt,vt,ni,!1)}function Xf(t,n,a){var o=wt;wt|=2;var u=s0(),d=o0();(Wt!==t||vt!==n)&&(Zl=null,vs(t,n)),n=!1;var v=rn;e:do try{if(It!==0&&gt!==null){var C=gt,H=ti;switch(It){case 8:Wf(),v=6;break e;case 3:case 2:case 9:case 6:$n.current===null&&(n=!0);var te=It;if(It=0,ti=null,ys(t,C,H,te),a&&gs){v=0;break e}break;default:te=It,It=0,ti=null,ys(t,C,H,te)}}Gy(),v=rn;break}catch(he){a0(t,he)}while(!0);return n&&t.shellSuspendCounter++,ta=Er=null,wt=o,O.H=u,O.A=d,gt===null&&(Wt=null,vt=0,vl()),v}function Gy(){for(;gt!==null;)l0(gt)}function Vy(t,n){var a=wt;wt|=2;var o=s0(),u=o0();Wt!==t||vt!==n?(Zl=null,Ql=Ce()+500,vs(t,n)):gs=Be(t,n);e:do try{if(It!==0&&gt!==null){n=gt;var d=ti;t:switch(It){case 1:It=0,ti=null,ys(t,n,d,1);break;case 2:case 9:if(xm(d)){It=0,ti=null,c0(n);break}n=function(){It!==2&&It!==9||Wt!==t||(It=7),Bi(t)},d.then(n,n);break e;case 3:It=7;break e;case 4:It=5;break e;case 7:xm(d)?(It=0,ti=null,c0(n)):(It=0,ti=null,ys(t,n,d,7));break;case 5:var v=null;switch(gt.tag){case 26:v=gt.memoizedState;case 5:case 27:var C=gt;if(v?Y0(v):C.stateNode.complete){It=0,ti=null;var H=C.sibling;if(H!==null)gt=H;else{var te=C.return;te!==null?(gt=te,ec(te)):gt=null}break t}}It=0,ti=null,ys(t,n,d,5);break;case 6:It=0,ti=null,ys(t,n,d,6);break;case 8:Wf(),rn=6;break e;default:throw Error(r(462))}}qy();break}catch(he){a0(t,he)}while(!0);return ta=Er=null,O.H=o,O.A=u,wt=a,gt!==null?0:(Wt=null,vt=0,vl(),rn)}function qy(){for(;gt!==null&&!ht();)l0(gt)}function l0(t){var n=Ng(t.alternate,t,fa);t.memoizedProps=t.pendingProps,n===null?ec(t):gt=n}function c0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Ag(a,n,n.pendingProps,n.type,void 0,vt);break;case 11:n=Ag(a,n,n.pendingProps,n.type.render,n.ref,vt);break;case 5:lf(n);default:Og(a,n),n=gt=om(n,fa),n=Ng(a,n,fa)}t.memoizedProps=t.pendingProps,n===null?ec(t):gt=n}function ys(t,n,a,o){ta=Er=null,lf(n),cs=null,po=0;var u=n.return;try{if(Ny(t,u,n,a,vt)){rn=1,Hl(t,ui(a,t.current)),gt=null;return}}catch(d){if(u!==null)throw gt=u,d;rn=1,Hl(t,ui(a,t.current)),gt=null;return}n.flags&32768?(St||o===1?t=!0:gs||(vt&536870912)!==0?t=!1:(Xa=t=!0,(o===2||o===9||o===3||o===6)&&(o=$n.current,o!==null&&o.tag===13&&(o.flags|=16384))),u0(n,t)):ec(n)}function ec(t){var n=t;do{if((n.flags&32768)!==0){u0(n,Xa);return}t=n.return;var a=Py(n.alternate,n,fa);if(a!==null){gt=a;return}if(n=n.sibling,n!==null){gt=n;return}gt=n=t}while(n!==null);rn===0&&(rn=5)}function u0(t,n){do{var a=Iy(t.alternate,t);if(a!==null){a.flags&=32767,gt=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){gt=t;return}gt=t=a}while(t!==null);rn=6,gt=null}function f0(t,n,a,o,u,d,v,C,H){t.cancelPendingCommit=null;do tc();while(xn!==0);if((wt&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));if(d=n.lanes|n.childLanes,d|=Ou,tn(t,a,d,v,C,H),t===Wt&&(gt=Wt=null,vt=0),xs=n,Qa=t,da=a,Vf=d,qf=u,e0=o,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,Yy(Z,function(){return g0(),null})):(t.callbackNode=null,t.callbackPriority=0),o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=O.T,O.T=null,u=k.p,k.p=2,v=wt,wt|=4;try{Fy(t,n,a)}finally{wt=v,k.p=u,O.T=o}}xn=1,d0(),h0(),p0()}}function d0(){if(xn===1){xn=0;var t=Qa,n=xs,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=O.T,O.T=null;var o=k.p;k.p=2;var u=wt;wt|=4;try{Wg(n,t);var d=rd,v=Jp(t.containerInfo),C=d.focusedElem,H=d.selectionRange;if(v!==C&&C&&C.ownerDocument&&Zp(C.ownerDocument.documentElement,C)){if(H!==null&&wu(C)){var te=H.start,he=H.end;if(he===void 0&&(he=te),"selectionStart"in C)C.selectionStart=te,C.selectionEnd=Math.min(he,C.value.length);else{var ve=C.ownerDocument||document,re=ve&&ve.defaultView||window;if(re.getSelection){var ce=re.getSelection(),We=C.textContent.length,$e=Math.min(H.start,We),Gt=H.end===void 0?$e:Math.min(H.end,We);!ce.extend&&$e>Gt&&(v=Gt,Gt=$e,$e=v);var K=Qp(C,$e),q=Qp(C,Gt);if(K&&q&&(ce.rangeCount!==1||ce.anchorNode!==K.node||ce.anchorOffset!==K.offset||ce.focusNode!==q.node||ce.focusOffset!==q.offset)){var ee=ve.createRange();ee.setStart(K.node,K.offset),ce.removeAllRanges(),$e>Gt?(ce.addRange(ee),ce.extend(q.node,q.offset)):(ee.setEnd(q.node,q.offset),ce.addRange(ee))}}}}for(ve=[],ce=C;ce=ce.parentNode;)ce.nodeType===1&&ve.push({element:ce,left:ce.scrollLeft,top:ce.scrollTop});for(typeof C.focus=="function"&&C.focus(),C=0;C<ve.length;C++){var ge=ve[C];ge.element.scrollLeft=ge.left,ge.element.scrollTop=ge.top}}hc=!!ad,rd=ad=null}finally{wt=u,k.p=o,O.T=a}}t.current=n,xn=2}}function h0(){if(xn===2){xn=0;var t=Qa,n=xs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=O.T,O.T=null;var o=k.p;k.p=2;var u=wt;wt|=4;try{Hg(t,n.alternate,n)}finally{wt=u,k.p=o,O.T=a}}xn=3}}function p0(){if(xn===4||xn===3){xn=0,Bt();var t=Qa,n=xs,a=da,o=e0;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?xn=5:(xn=0,xs=Qa=null,m0(t,t.pendingLanes));var u=t.pendingLanes;if(u===0&&(Ka=null),Ks(a),n=n.stateNode,de&&typeof de.onCommitFiberRoot=="function")try{de.onCommitFiberRoot(ue,n,void 0,(n.current.flags&128)===128)}catch{}if(o!==null){n=O.T,u=k.p,k.p=2,O.T=null;try{for(var d=t.onRecoverableError,v=0;v<o.length;v++){var C=o[v];d(C.value,{componentStack:C.stack})}}finally{O.T=n,k.p=u}}(da&3)!==0&&tc(),Bi(t),u=t.pendingLanes,(a&261930)!==0&&(u&42)!==0?t===jf?Lo++:(Lo=0,jf=t):Lo=0,No(0)}}function m0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,fo(n)))}function tc(){return d0(),h0(),p0(),g0()}function g0(){if(xn!==5)return!1;var t=Qa,n=Vf;Vf=0;var a=Ks(da),o=O.T,u=k.p;try{k.p=32>a?32:a,O.T=null,a=qf,qf=null;var d=Qa,v=da;if(xn=0,xs=Qa=null,da=0,(wt&6)!==0)throw Error(r(331));var C=wt;if(wt|=4,Zg(d.current),Yg(d,d.current,v,a),wt=C,No(0,!1),de&&typeof de.onPostCommitFiberRoot=="function")try{de.onPostCommitFiberRoot(ue,d)}catch{}return!0}finally{k.p=u,O.T=o,m0(t,n)}}function _0(t,n,a){n=ui(a,n),n=Ef(t.stateNode,n,2),t=Va(t,n,2),t!==null&&(tt(t,2),Bi(t))}function Ft(t,n,a){if(t.tag===3)_0(t,t,a);else for(;n!==null;){if(n.tag===3){_0(n,t,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Ka===null||!Ka.has(o))){t=ui(a,t),a=xg(2),o=Va(n,a,2),o!==null&&(vg(a,o,n,t),tt(o,2),Bi(o));break}}n=n.return}}function Yf(t,n,a){var o=t.pingCache;if(o===null){o=t.pingCache=new ky;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(a)||(kf=!0,u.add(a),t=jy.bind(null,t,n,a),n.then(t,t))}function jy(t,n,a){var o=t.pingCache;o!==null&&o.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Wt===t&&(vt&a)===a&&(rn===4||rn===3&&(vt&62914560)===vt&&300>Ce()-Kl?(wt&2)===0&&vs(t,0):Hf|=a,_s===vt&&(_s=0)),Bi(t)}function x0(t,n){n===0&&(n=be()),t=yr(t,n),t!==null&&(tt(t,n),Bi(t))}function Wy(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),x0(t,a)}function Xy(t,n){var a=0;switch(t.tag){case 31:case 13:var o=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(r(314))}o!==null&&o.delete(n),x0(t,a)}function Yy(t,n){return W(t,n)}var nc=null,Ss=null,Kf=!1,ic=!1,Qf=!1,Ja=0;function Bi(t){t!==Ss&&t.next===null&&(Ss===null?nc=Ss=t:Ss=Ss.next=t),ic=!0,Kf||(Kf=!0,Qy())}function No(t,n){if(!Qf&&ic){Qf=!0;do for(var a=!1,o=nc;o!==null;){if(t!==0){var u=o.pendingLanes;if(u===0)var d=0;else{var v=o.suspendedLanes,C=o.pingedLanes;d=(1<<31-Ie(42|t)+1)-1,d&=u&~(v&~C),d=d&201326741?d&201326741|1:d?d|2:0}d!==0&&(a=!0,b0(o,d))}else d=vt,d=pe(o,o===Wt?d:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(d&3)===0||Be(o,d)||(a=!0,b0(o,d));o=o.next}while(a);Qf=!1}}function Ky(){v0()}function v0(){ic=Kf=!1;var t=0;Ja!==0&&s1()&&(t=Ja);for(var n=Ce(),a=null,o=nc;o!==null;){var u=o.next,d=y0(o,n);d===0?(o.next=null,a===null?nc=u:a.next=u,u===null&&(Ss=a)):(a=o,(t!==0||(d&3)!==0)&&(ic=!0)),o=u}xn!==0&&xn!==5||No(t),Ja!==0&&(Ja=0)}function y0(t,n){for(var a=t.suspendedLanes,o=t.pingedLanes,u=t.expirationTimes,d=t.pendingLanes&-62914561;0<d;){var v=31-Ie(d),C=1<<v,H=u[v];H===-1?((C&a)===0||(C&o)!==0)&&(u[v]=Ue(C,n)):H<=n&&(t.expiredLanes|=C),d&=~C}if(n=Wt,a=vt,a=pe(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,a===0||t===n&&(It===2||It===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&en(o),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Be(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(o!==null&&en(o),Ks(a)){case 2:case 8:a=M;break;case 32:a=Z;break;case 268435456:a=Me;break;default:a=Z}return o=S0.bind(null,t),a=W(a,o),t.callbackPriority=n,t.callbackNode=a,n}return o!==null&&o!==null&&en(o),t.callbackPriority=2,t.callbackNode=null,2}function S0(t,n){if(xn!==0&&xn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(tc()&&t.callbackNode!==a)return null;var o=vt;return o=pe(t,t===Wt?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:(n0(t,o,n),y0(t,Ce()),t.callbackNode!=null&&t.callbackNode===a?S0.bind(null,t):null)}function b0(t,n){if(tc())return null;n0(t,n,!0)}function Qy(){l1(function(){(wt&6)!==0?W(L,Ky):v0()})}function Zf(){if(Ja===0){var t=ss;t===0&&(t=at,at<<=1,(at&261888)===0&&(at=256)),Ja=t}return Ja}function E0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:gr(""+t)}function M0(t,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,t.id&&a.setAttribute("form",t.id),n.parentNode.insertBefore(a,n),t=new FormData(t),a.parentNode.removeChild(a),t}function Zy(t,n,a,o,u){if(n==="submit"&&a&&a.stateNode===u){var d=E0((u[Tn]||null).action),v=o.submitter;v&&(n=(n=v[Tn]||null)?E0(n.formAction):v.getAttribute("formAction"),n!==null&&(d=n,v=null));var C=new ml("action","action",null,o,u);t.push({event:C,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Ja!==0){var H=v?M0(u,v):new FormData(u);_f(a,{pending:!0,data:H,method:u.method,action:d},null,H)}}else typeof d=="function"&&(C.preventDefault(),H=v?M0(u,v):new FormData(u),_f(a,{pending:!0,data:H,method:u.method,action:d},d,H))},currentTarget:u}]})}}for(var Jf=0;Jf<Uu.length;Jf++){var $f=Uu[Jf],Jy=$f.toLowerCase(),$y=$f[0].toUpperCase()+$f.slice(1);Ei(Jy,"on"+$y)}Ei(tm,"onAnimationEnd"),Ei(nm,"onAnimationIteration"),Ei(im,"onAnimationStart"),Ei("dblclick","onDoubleClick"),Ei("focusin","onFocus"),Ei("focusout","onBlur"),Ei(my,"onTransitionRun"),Ei(gy,"onTransitionStart"),Ei(_y,"onTransitionCancel"),Ei(am,"onTransitionEnd"),ae("onMouseEnter",["mouseout","mouseover"]),ae("onMouseLeave",["mouseout","mouseover"]),ae("onPointerEnter",["pointerout","pointerover"]),ae("onPointerLeave",["pointerout","pointerover"]),X("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),X("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),X("onBeforeInput",["compositionend","keypress","textInput","paste"]),X("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),X("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),X("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Uo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),e1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Uo));function T0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var o=t[a],u=o.event;o=o.listeners;e:{var d=void 0;if(n)for(var v=o.length-1;0<=v;v--){var C=o[v],H=C.instance,te=C.currentTarget;if(C=C.listener,H!==d&&u.isPropagationStopped())break e;d=C,u.currentTarget=te;try{d(u)}catch(he){xl(he)}u.currentTarget=null,d=H}else for(v=0;v<o.length;v++){if(C=o[v],H=C.instance,te=C.currentTarget,C=C.listener,H!==d&&u.isPropagationStopped())break e;d=C,u.currentTarget=te;try{d(u)}catch(he){xl(he)}u.currentTarget=null,d=H}}}}function _t(t,n){var a=n[Da];a===void 0&&(a=n[Da]=new Set);var o=t+"__bubble";a.has(o)||(A0(n,t,2,!1),a.add(o))}function ed(t,n,a){var o=0;n&&(o|=4),A0(a,t,o,n)}var ac="_reactListening"+Math.random().toString(36).slice(2);function td(t){if(!t[ac]){t[ac]=!0,fl.forEach(function(a){a!=="selectionchange"&&(e1.has(a)||ed(a,!1,t),ed(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[ac]||(n[ac]=!0,ed("selectionchange",!1,n))}}function A0(t,n,a,o){switch(t_(n)){case 2:var u=C1;break;case 8:u=w1;break;default:u=gd}a=u.bind(null,n,a,t),u=void 0,!yu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function nd(t,n,a,o,u){var d=o;if((n&1)===0&&(n&2)===0&&o!==null)e:for(;;){if(o===null)return;var v=o.tag;if(v===3||v===4){var C=o.stateNode.containerInfo;if(C===u)break;if(v===4)for(v=o.return;v!==null;){var H=v.tag;if((H===3||H===4)&&v.stateNode.containerInfo===u)return;v=v.return}for(;C!==null;){if(v=Na(C),v===null)return;if(H=v.tag,H===5||H===6||H===26||H===27){o=d=v;continue e}C=C.parentNode}}o=o.return}Lp(function(){var te=d,he=xu(a),ve=[];e:{var re=rm.get(t);if(re!==void 0){var ce=ml,We=t;switch(t){case"keypress":if(hl(a)===0)break e;case"keydown":case"keyup":ce=Xv;break;case"focusin":We="focus",ce=Mu;break;case"focusout":We="blur",ce=Mu;break;case"beforeblur":case"afterblur":ce=Mu;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ce=Op;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ce=Pv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ce=Qv;break;case tm:case nm:case im:ce=zv;break;case am:ce=Jv;break;case"scroll":case"scrollend":ce=Uv;break;case"wheel":ce=ey;break;case"copy":case"cut":case"paste":ce=kv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ce=Ip;break;case"toggle":case"beforetoggle":ce=ny}var $e=(n&4)!==0,Gt=!$e&&(t==="scroll"||t==="scrollend"),K=$e?re!==null?re+"Capture":null:re;$e=[];for(var q=te,ee;q!==null;){var ge=q;if(ee=ge.stateNode,ge=ge.tag,ge!==5&&ge!==26&&ge!==27||ee===null||K===null||(ge=eo(q,K),ge!=null&&$e.push(Oo(q,ge,ee))),Gt)break;q=q.return}0<$e.length&&(re=new ce(re,We,null,a,he),ve.push({event:re,listeners:$e}))}}if((n&7)===0){e:{if(re=t==="mouseover"||t==="pointerover",ce=t==="mouseout"||t==="pointerout",re&&a!==_u&&(We=a.relatedTarget||a.fromElement)&&(Na(We)||We[Qi]))break e;if((ce||re)&&(re=he.window===he?he:(re=he.ownerDocument)?re.defaultView||re.parentWindow:window,ce?(We=a.relatedTarget||a.toElement,ce=te,We=We?Na(We):null,We!==null&&(Gt=c(We),$e=We.tag,We!==Gt||$e!==5&&$e!==27&&$e!==6)&&(We=null)):(ce=null,We=te),ce!==We)){if($e=Op,ge="onMouseLeave",K="onMouseEnter",q="mouse",(t==="pointerout"||t==="pointerover")&&($e=Ip,ge="onPointerLeave",K="onPointerEnter",q="pointer"),Gt=ce==null?re:mr(ce),ee=We==null?re:mr(We),re=new $e(ge,q+"leave",ce,a,he),re.target=Gt,re.relatedTarget=ee,ge=null,Na(he)===te&&($e=new $e(K,q+"enter",We,a,he),$e.target=ee,$e.relatedTarget=Gt,ge=$e),Gt=ge,ce&&We)t:{for($e=t1,K=ce,q=We,ee=0,ge=K;ge;ge=$e(ge))ee++;ge=0;for(var Ze=q;Ze;Ze=$e(Ze))ge++;for(;0<ee-ge;)K=$e(K),ee--;for(;0<ge-ee;)q=$e(q),ge--;for(;ee--;){if(K===q||q!==null&&K===q.alternate){$e=K;break t}K=$e(K),q=$e(q)}$e=null}else $e=null;ce!==null&&R0(ve,re,ce,$e,!1),We!==null&&Gt!==null&&R0(ve,Gt,We,$e,!0)}}e:{if(re=te?mr(te):window,ce=re.nodeName&&re.nodeName.toLowerCase(),ce==="select"||ce==="input"&&re.type==="file")var At=qp;else if(Gp(re))if(jp)At=dy;else{At=uy;var Ye=cy}else ce=re.nodeName,!ce||ce.toLowerCase()!=="input"||re.type!=="checkbox"&&re.type!=="radio"?te&&Dt(te.elementType)&&(At=qp):At=fy;if(At&&(At=At(t,te))){Vp(ve,At,a,he);break e}Ye&&Ye(t,re,te),t==="focusout"&&te&&re.type==="number"&&te.memoizedProps.value!=null&&mt(re,"number",re.value)}switch(Ye=te?mr(te):window,t){case"focusin":(Gp(Ye)||Ye.contentEditable==="true")&&(Jr=Ye,Du=te,lo=null);break;case"focusout":lo=Du=Jr=null;break;case"mousedown":Lu=!0;break;case"contextmenu":case"mouseup":case"dragend":Lu=!1,$p(ve,a,he);break;case"selectionchange":if(py)break;case"keydown":case"keyup":$p(ve,a,he)}var ut;if(Au)e:{switch(t){case"compositionstart":var yt="onCompositionStart";break e;case"compositionend":yt="onCompositionEnd";break e;case"compositionupdate":yt="onCompositionUpdate";break e}yt=void 0}else Zr?kp(t,a)&&(yt="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(yt="onCompositionStart");yt&&(Fp&&a.locale!=="ko"&&(Zr||yt!=="onCompositionStart"?yt==="onCompositionEnd"&&Zr&&(ut=Np()):(Ia=he,Su="value"in Ia?Ia.value:Ia.textContent,Zr=!0)),Ye=rc(te,yt),0<Ye.length&&(yt=new Pp(yt,t,null,a,he),ve.push({event:yt,listeners:Ye}),ut?yt.data=ut:(ut=Hp(a),ut!==null&&(yt.data=ut)))),(ut=ay?ry(t,a):sy(t,a))&&(yt=rc(te,"onBeforeInput"),0<yt.length&&(Ye=new Pp("onBeforeInput","beforeinput",null,a,he),ve.push({event:Ye,listeners:yt}),Ye.data=ut)),Zy(ve,t,te,a,he)}T0(ve,n)})}function Oo(t,n,a){return{instance:t,listener:n,currentTarget:a}}function rc(t,n){for(var a=n+"Capture",o=[];t!==null;){var u=t,d=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||d===null||(u=eo(t,a),u!=null&&o.unshift(Oo(t,u,d)),u=eo(t,n),u!=null&&o.push(Oo(t,u,d))),t.tag===3)return o;t=t.return}return[]}function t1(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function R0(t,n,a,o,u){for(var d=n._reactName,v=[];a!==null&&a!==o;){var C=a,H=C.alternate,te=C.stateNode;if(C=C.tag,H!==null&&H===o)break;C!==5&&C!==26&&C!==27||te===null||(H=te,u?(te=eo(a,d),te!=null&&v.unshift(Oo(a,te,H))):u||(te=eo(a,d),te!=null&&v.push(Oo(a,te,H)))),a=a.return}v.length!==0&&t.push({event:n,listeners:v})}var n1=/\r\n?/g,i1=/\u0000|\uFFFD/g;function C0(t){return(typeof t=="string"?t:""+t).replace(n1,`
`).replace(i1,"")}function w0(t,n){return n=C0(n),C0(t)===n}function Ht(t,n,a,o,u,d){switch(a){case"children":typeof o=="string"?n==="body"||n==="textarea"&&o===""||Qn(t,o):(typeof o=="number"||typeof o=="bigint")&&n!=="body"&&Qn(t,""+o);break;case"className":je(t,"class",o);break;case"tabIndex":je(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":je(t,a,o);break;case"style":bi(t,o,d);break;case"data":if(n!=="object"){je(t,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=gr(""+o),t.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof d=="function"&&(a==="formAction"?(n!=="input"&&Ht(t,n,"name",u.name,u,null),Ht(t,n,"formEncType",u.formEncType,u,null),Ht(t,n,"formMethod",u.formMethod,u,null),Ht(t,n,"formTarget",u.formTarget,u,null)):(Ht(t,n,"encType",u.encType,u,null),Ht(t,n,"method",u.method,u,null),Ht(t,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=gr(""+o),t.setAttribute(a,o);break;case"onClick":o!=null&&(t.onclick=Zi);break;case"onScroll":o!=null&&_t("scroll",t);break;case"onScrollEnd":o!=null&&_t("scrollend",t);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(r(60));t.innerHTML=a}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}a=gr(""+o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""+o):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":o===!0?t.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(a,o):t.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(a):t.setAttribute(a,o);break;case"popover":_t("beforetoggle",t),_t("toggle",t),Fe(t,"popover",o);break;case"xlinkActuate":qe(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":qe(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":qe(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":qe(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":qe(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":qe(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":qe(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":qe(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":qe(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Fe(t,"is",o);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Pi.get(a)||a,Fe(t,a,o))}}function id(t,n,a,o,u,d){switch(a){case"style":bi(t,o,d);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(r(60));t.innerHTML=a}}break;case"children":typeof o=="string"?Qn(t,o):(typeof o=="number"||typeof o=="bigint")&&Qn(t,""+o);break;case"onScroll":o!=null&&_t("scroll",t);break;case"onScrollEnd":o!=null&&_t("scrollend",t);break;case"onClick":o!=null&&(t.onclick=Zi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!R.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),d=t[Tn]||null,d=d!=null?d[a]:null,typeof d=="function"&&t.removeEventListener(n,d,u),typeof o=="function")){typeof d!="function"&&d!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(n,o,u);break e}a in t?t[a]=o:o===!0?t.setAttribute(a,""):Fe(t,a,o)}}}function wn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":_t("error",t),_t("load",t);var o=!1,u=!1,d;for(d in a)if(a.hasOwnProperty(d)){var v=a[d];if(v!=null)switch(d){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ht(t,n,d,v,a,null)}}u&&Ht(t,n,"srcSet",a.srcSet,a,null),o&&Ht(t,n,"src",a.src,a,null);return;case"input":_t("invalid",t);var C=d=v=u=null,H=null,te=null;for(o in a)if(a.hasOwnProperty(o)){var he=a[o];if(he!=null)switch(o){case"name":u=he;break;case"type":v=he;break;case"checked":H=he;break;case"defaultChecked":te=he;break;case"value":d=he;break;case"defaultValue":C=he;break;case"children":case"dangerouslySetInnerHTML":if(he!=null)throw Error(r(137,n));break;default:Ht(t,n,o,he,a,null)}}Nn(t,d,C,H,te,v,u,!1);return;case"select":_t("invalid",t),o=v=d=null;for(u in a)if(a.hasOwnProperty(u)&&(C=a[u],C!=null))switch(u){case"value":d=C;break;case"defaultValue":v=C;break;case"multiple":o=C;default:Ht(t,n,u,C,a,null)}n=d,a=v,t.multiple=!!o,n!=null?_n(t,!!o,n,!1):a!=null&&_n(t,!!o,a,!0);return;case"textarea":_t("invalid",t),d=u=o=null;for(v in a)if(a.hasOwnProperty(v)&&(C=a[v],C!=null))switch(v){case"value":o=C;break;case"defaultValue":u=C;break;case"children":d=C;break;case"dangerouslySetInnerHTML":if(C!=null)throw Error(r(91));break;default:Ht(t,n,v,C,a,null)}Si(t,o,u,d);return;case"option":for(H in a)a.hasOwnProperty(H)&&(o=a[H],o!=null)&&(H==="selected"?t.selected=o&&typeof o!="function"&&typeof o!="symbol":Ht(t,n,H,o,a,null));return;case"dialog":_t("beforetoggle",t),_t("toggle",t),_t("cancel",t),_t("close",t);break;case"iframe":case"object":_t("load",t);break;case"video":case"audio":for(o=0;o<Uo.length;o++)_t(Uo[o],t);break;case"image":_t("error",t),_t("load",t);break;case"details":_t("toggle",t);break;case"embed":case"source":case"link":_t("error",t),_t("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(te in a)if(a.hasOwnProperty(te)&&(o=a[te],o!=null))switch(te){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ht(t,n,te,o,a,null)}return;default:if(Dt(n)){for(he in a)a.hasOwnProperty(he)&&(o=a[he],o!==void 0&&id(t,n,he,o,a,void 0));return}}for(C in a)a.hasOwnProperty(C)&&(o=a[C],o!=null&&Ht(t,n,C,o,a,null))}function a1(t,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,d=null,v=null,C=null,H=null,te=null,he=null;for(ce in a){var ve=a[ce];if(a.hasOwnProperty(ce)&&ve!=null)switch(ce){case"checked":break;case"value":break;case"defaultValue":H=ve;default:o.hasOwnProperty(ce)||Ht(t,n,ce,null,o,ve)}}for(var re in o){var ce=o[re];if(ve=a[re],o.hasOwnProperty(re)&&(ce!=null||ve!=null))switch(re){case"type":d=ce;break;case"name":u=ce;break;case"checked":te=ce;break;case"defaultChecked":he=ce;break;case"value":v=ce;break;case"defaultValue":C=ce;break;case"children":case"dangerouslySetInnerHTML":if(ce!=null)throw Error(r(137,n));break;default:ce!==ve&&Ht(t,n,re,ce,o,ve)}}Ge(t,v,C,H,te,he,d,u);return;case"select":ce=v=C=re=null;for(d in a)if(H=a[d],a.hasOwnProperty(d)&&H!=null)switch(d){case"value":break;case"multiple":ce=H;default:o.hasOwnProperty(d)||Ht(t,n,d,null,o,H)}for(u in o)if(d=o[u],H=a[u],o.hasOwnProperty(u)&&(d!=null||H!=null))switch(u){case"value":re=d;break;case"defaultValue":C=d;break;case"multiple":v=d;default:d!==H&&Ht(t,n,u,d,o,H)}n=C,a=v,o=ce,re!=null?_n(t,!!a,re,!1):!!o!=!!a&&(n!=null?_n(t,!!a,n,!0):_n(t,!!a,a?[]:"",!1));return;case"textarea":ce=re=null;for(C in a)if(u=a[C],a.hasOwnProperty(C)&&u!=null&&!o.hasOwnProperty(C))switch(C){case"value":break;case"children":break;default:Ht(t,n,C,null,o,u)}for(v in o)if(u=o[v],d=a[v],o.hasOwnProperty(v)&&(u!=null||d!=null))switch(v){case"value":re=u;break;case"defaultValue":ce=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==d&&Ht(t,n,v,u,o,d)}Kn(t,re,ce);return;case"option":for(var We in a)re=a[We],a.hasOwnProperty(We)&&re!=null&&!o.hasOwnProperty(We)&&(We==="selected"?t.selected=!1:Ht(t,n,We,null,o,re));for(H in o)re=o[H],ce=a[H],o.hasOwnProperty(H)&&re!==ce&&(re!=null||ce!=null)&&(H==="selected"?t.selected=re&&typeof re!="function"&&typeof re!="symbol":Ht(t,n,H,re,o,ce));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var $e in a)re=a[$e],a.hasOwnProperty($e)&&re!=null&&!o.hasOwnProperty($e)&&Ht(t,n,$e,null,o,re);for(te in o)if(re=o[te],ce=a[te],o.hasOwnProperty(te)&&re!==ce&&(re!=null||ce!=null))switch(te){case"children":case"dangerouslySetInnerHTML":if(re!=null)throw Error(r(137,n));break;default:Ht(t,n,te,re,o,ce)}return;default:if(Dt(n)){for(var Gt in a)re=a[Gt],a.hasOwnProperty(Gt)&&re!==void 0&&!o.hasOwnProperty(Gt)&&id(t,n,Gt,void 0,o,re);for(he in o)re=o[he],ce=a[he],!o.hasOwnProperty(he)||re===ce||re===void 0&&ce===void 0||id(t,n,he,re,o,ce);return}}for(var K in a)re=a[K],a.hasOwnProperty(K)&&re!=null&&!o.hasOwnProperty(K)&&Ht(t,n,K,null,o,re);for(ve in o)re=o[ve],ce=a[ve],!o.hasOwnProperty(ve)||re===ce||re==null&&ce==null||Ht(t,n,ve,re,o,ce)}function D0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function r1(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var u=a[o],d=u.transferSize,v=u.initiatorType,C=u.duration;if(d&&C&&D0(v)){for(v=0,C=u.responseEnd,o+=1;o<a.length;o++){var H=a[o],te=H.startTime;if(te>C)break;var he=H.transferSize,ve=H.initiatorType;he&&D0(ve)&&(H=H.responseEnd,v+=he*(H<C?1:(C-te)/(H-te)))}if(--o,n+=8*(d+v)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var ad=null,rd=null;function sc(t){return t.nodeType===9?t:t.ownerDocument}function L0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function N0(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function sd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var od=null;function s1(){var t=window.event;return t&&t.type==="popstate"?t===od?!1:(od=t,!0):(od=null,!1)}var U0=typeof setTimeout=="function"?setTimeout:void 0,o1=typeof clearTimeout=="function"?clearTimeout:void 0,O0=typeof Promise=="function"?Promise:void 0,l1=typeof queueMicrotask=="function"?queueMicrotask:typeof O0<"u"?function(t){return O0.resolve(null).then(t).catch(c1)}:U0;function c1(t){setTimeout(function(){throw t})}function $a(t){return t==="head"}function P0(t,n){var a=n,o=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(o===0){t.removeChild(u),Ts(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")Po(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Po(a);for(var d=a.firstChild;d;){var v=d.nextSibling,C=d.nodeName;d[La]||C==="SCRIPT"||C==="STYLE"||C==="LINK"&&d.rel.toLowerCase()==="stylesheet"||a.removeChild(d),d=v}}else a==="body"&&Po(t.ownerDocument.body);a=u}while(a);Ts(n)}function I0(t,n){var a=t;t=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=o}while(a)}function ld(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ld(a),$s(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function u1(t,n,a,o){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[La])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(d=t.getAttribute("rel"),d==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(d!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(d=t.getAttribute("src"),(d!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&d&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var d=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===d)return t}else return t;if(t=mi(t.nextSibling),t===null)break}return null}function f1(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=mi(t.nextSibling),t===null))return null;return t}function F0(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=mi(t.nextSibling),t===null))return null;return t}function cd(t){return t.data==="$?"||t.data==="$~"}function ud(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function d1(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function mi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var fd=null;function z0(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return mi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function B0(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function k0(t,n,a){switch(n=sc(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function Po(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);$s(t)}var gi=new Map,H0=new Set;function oc(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var ha=k.d;k.d={f:h1,r:p1,D:m1,C:g1,L:_1,m:x1,X:y1,S:v1,M:S1};function h1(){var t=ha.f(),n=Jl();return t||n}function p1(t){var n=Ua(t);n!==null&&n.tag===5&&n.type==="form"?ag(n):ha.r(t)}var bs=typeof document>"u"?null:document;function G0(t,n,a){var o=bs;if(o&&typeof n=="string"&&n){var u=Ot(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),H0.has(u)||(H0.add(u),t={rel:t,crossOrigin:a,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),wn(n,"link",t),fn(n),o.head.appendChild(n)))}}function m1(t){ha.D(t),G0("dns-prefetch",t,null)}function g1(t,n){ha.C(t,n),G0("preconnect",t,n)}function _1(t,n,a){ha.L(t,n,a);var o=bs;if(o&&t&&n){var u='link[rel="preload"][as="'+Ot(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+Ot(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+Ot(a.imageSizes)+'"]')):u+='[href="'+Ot(t)+'"]';var d=u;switch(n){case"style":d=Es(t);break;case"script":d=Ms(t)}gi.has(d)||(t=_({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),gi.set(d,t),o.querySelector(u)!==null||n==="style"&&o.querySelector(Io(d))||n==="script"&&o.querySelector(Fo(d))||(n=o.createElement("link"),wn(n,"link",t),fn(n),o.head.appendChild(n)))}}function x1(t,n){ha.m(t,n);var a=bs;if(a&&t){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+Ot(o)+'"][href="'+Ot(t)+'"]',d=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":d=Ms(t)}if(!gi.has(d)&&(t=_({rel:"modulepreload",href:t},n),gi.set(d,t),a.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Fo(d)))return}o=a.createElement("link"),wn(o,"link",t),fn(o),a.head.appendChild(o)}}}function v1(t,n,a){ha.S(t,n,a);var o=bs;if(o&&t){var u=Oa(o).hoistableStyles,d=Es(t);n=n||"default";var v=u.get(d);if(!v){var C={loading:0,preload:null};if(v=o.querySelector(Io(d)))C.loading=5;else{t=_({rel:"stylesheet",href:t,"data-precedence":n},a),(a=gi.get(d))&&dd(t,a);var H=v=o.createElement("link");fn(H),wn(H,"link",t),H._p=new Promise(function(te,he){H.onload=te,H.onerror=he}),H.addEventListener("load",function(){C.loading|=1}),H.addEventListener("error",function(){C.loading|=2}),C.loading|=4,lc(v,n,o)}v={type:"stylesheet",instance:v,count:1,state:C},u.set(d,v)}}}function y1(t,n){ha.X(t,n);var a=bs;if(a&&t){var o=Oa(a).hoistableScripts,u=Ms(t),d=o.get(u);d||(d=a.querySelector(Fo(u)),d||(t=_({src:t,async:!0},n),(n=gi.get(u))&&hd(t,n),d=a.createElement("script"),fn(d),wn(d,"link",t),a.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(u,d))}}function S1(t,n){ha.M(t,n);var a=bs;if(a&&t){var o=Oa(a).hoistableScripts,u=Ms(t),d=o.get(u);d||(d=a.querySelector(Fo(u)),d||(t=_({src:t,async:!0,type:"module"},n),(n=gi.get(u))&&hd(t,n),d=a.createElement("script"),fn(d),wn(d,"link",t),a.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(u,d))}}function V0(t,n,a,o){var u=(u=oe.current)?oc(u):null;if(!u)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=Es(a.href),a=Oa(u).hoistableStyles,o=a.get(n),o||(o={type:"style",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Es(a.href);var d=Oa(u).hoistableStyles,v=d.get(t);if(v||(u=u.ownerDocument||u,v={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},d.set(t,v),(d=u.querySelector(Io(t)))&&!d._p&&(v.instance=d,v.state.loading=5),gi.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},gi.set(t,a),d||b1(u,t,a,v.state))),n&&o===null)throw Error(r(528,""));return v}if(n&&o!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=Ms(a),a=Oa(u).hoistableScripts,o=a.get(n),o||(o={type:"script",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Es(t){return'href="'+Ot(t)+'"'}function Io(t){return'link[rel="stylesheet"]['+t+"]"}function q0(t){return _({},t,{"data-precedence":t.precedence,precedence:null})}function b1(t,n,a,o){t.querySelector('link[rel="preload"][as="style"]['+n+"]")?o.loading=1:(n=t.createElement("link"),o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2}),wn(n,"link",a),fn(n),t.head.appendChild(n))}function Ms(t){return'[src="'+Ot(t)+'"]'}function Fo(t){return"script[async]"+t}function j0(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=t.querySelector('style[data-href~="'+Ot(a.href)+'"]');if(o)return n.instance=o,fn(o),o;var u=_({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),fn(o),wn(o,"style",u),lc(o,a.precedence,t),n.instance=o;case"stylesheet":u=Es(a.href);var d=t.querySelector(Io(u));if(d)return n.state.loading|=4,n.instance=d,fn(d),d;o=q0(a),(u=gi.get(u))&&dd(o,u),d=(t.ownerDocument||t).createElement("link"),fn(d);var v=d;return v._p=new Promise(function(C,H){v.onload=C,v.onerror=H}),wn(d,"link",o),n.state.loading|=4,lc(d,a.precedence,t),n.instance=d;case"script":return d=Ms(a.src),(u=t.querySelector(Fo(d)))?(n.instance=u,fn(u),u):(o=a,(u=gi.get(d))&&(o=_({},a),hd(o,u)),t=t.ownerDocument||t,u=t.createElement("script"),fn(u),wn(u,"link",o),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,lc(o,a.precedence,t));return n.instance}function lc(t,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,d=u,v=0;v<o.length;v++){var C=o[v];if(C.dataset.precedence===n)d=C;else if(d!==u)break}d?d.parentNode.insertBefore(t,d.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function dd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function hd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var cc=null;function W0(t,n,a){if(cc===null){var o=new Map,u=cc=new Map;u.set(a,o)}else u=cc,o=u.get(a),o||(o=new Map,u.set(a,o));if(o.has(t))return o;for(o.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var d=a[u];if(!(d[La]||d[on]||t==="link"&&d.getAttribute("rel")==="stylesheet")&&d.namespaceURI!=="http://www.w3.org/2000/svg"){var v=d.getAttribute(n)||"";v=t+v;var C=o.get(v);C?C.push(d):o.set(v,[d])}}return o}function X0(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function E1(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Y0(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function M1(t,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Es(o.href),d=n.querySelector(Io(u));if(d){n=d._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=uc.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=d,fn(d);return}d=n.ownerDocument||n,o=q0(o),(u=gi.get(u))&&dd(o,u),d=d.createElement("link"),fn(d);var v=d;v._p=new Promise(function(C,H){v.onload=C,v.onerror=H}),wn(d,"link",o),a.instance=d}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=uc.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var pd=0;function T1(t,n){return t.stylesheets&&t.count===0&&dc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var o=setTimeout(function(){if(t.stylesheets&&dc(t,t.stylesheets),t.unsuspend){var d=t.unsuspend;t.unsuspend=null,d()}},6e4+n);0<t.imgBytes&&pd===0&&(pd=62500*r1());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&dc(t,t.stylesheets),t.unsuspend)){var d=t.unsuspend;t.unsuspend=null,d()}},(t.imgBytes>pd?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function uc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)dc(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var fc=null;function dc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,fc=new Map,n.forEach(A1,t),fc=null,uc.call(t))}function A1(t,n){if(!(n.state.loading&4)){var a=fc.get(t);if(a)var o=a.get(null);else{a=new Map,fc.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),d=0;d<u.length;d++){var v=u[d];(v.nodeName==="LINK"||v.getAttribute("media")!=="not all")&&(a.set(v.dataset.precedence,v),o=v)}o&&a.set(null,o)}u=n.instance,v=u.getAttribute("data-precedence"),d=a.get(v)||o,d===o&&a.set(null,u),a.set(v,u),this.count++,o=uc.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),d?d.parentNode.insertBefore(u,d.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var zo={$$typeof:N,Provider:null,Consumer:null,_currentValue:le,_currentValue2:le,_threadCount:0};function R1(t,n,a,o,u,d,v,C,H){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Xe(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Xe(0),this.hiddenUpdates=Xe(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=d,this.onRecoverableError=v,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=H,this.incompleteTransitions=new Map}function K0(t,n,a,o,u,d,v,C,H,te,he,ve){return t=new R1(t,n,a,v,H,te,he,ve,C),n=1,d===!0&&(n|=24),d=Jn(3,null,null,n),t.current=d,d.stateNode=t,n=Wu(),n.refCount++,t.pooledCache=n,n.refCount++,d.memoizedState={element:o,isDehydrated:a,cache:n},Qu(d),t}function Q0(t){return t?(t=ts,t):ts}function Z0(t,n,a,o,u,d){u=Q0(u),o.context===null?o.context=u:o.pendingContext=u,o=Ga(n),o.payload={element:a},d=d===void 0?null:d,d!==null&&(o.callback=d),a=Va(t,o,n),a!==null&&(jn(a,t,n),go(a,t,n))}function J0(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function md(t,n){J0(t,n),(t=t.alternate)&&J0(t,n)}function $0(t){if(t.tag===13||t.tag===31){var n=yr(t,67108864);n!==null&&jn(n,t,67108864),md(t,67108864)}}function e_(t){if(t.tag===13||t.tag===31){var n=ii();n=pr(n);var a=yr(t,n);a!==null&&jn(a,t,n),md(t,n)}}var hc=!0;function C1(t,n,a,o){var u=O.T;O.T=null;var d=k.p;try{k.p=2,gd(t,n,a,o)}finally{k.p=d,O.T=u}}function w1(t,n,a,o){var u=O.T;O.T=null;var d=k.p;try{k.p=8,gd(t,n,a,o)}finally{k.p=d,O.T=u}}function gd(t,n,a,o){if(hc){var u=_d(o);if(u===null)nd(t,n,o,pc,a),n_(t,o);else if(L1(u,t,n,a,o))o.stopPropagation();else if(n_(t,o),n&4&&-1<D1.indexOf(t)){for(;u!==null;){var d=Ua(u);if(d!==null)switch(d.tag){case 3:if(d=d.stateNode,d.current.memoizedState.isDehydrated){var v=Ae(d.pendingLanes);if(v!==0){var C=d;for(C.pendingLanes|=2,C.entangledLanes|=2;v;){var H=1<<31-Ie(v);C.entanglements[1]|=H,v&=~H}Bi(d),(wt&6)===0&&(Ql=Ce()+500,No(0))}}break;case 31:case 13:C=yr(d,2),C!==null&&jn(C,d,2),Jl(),md(d,2)}if(d=_d(o),d===null&&nd(t,n,o,pc,a),d===u)break;u=d}u!==null&&o.stopPropagation()}else nd(t,n,o,null,a)}}function _d(t){return t=xu(t),xd(t)}var pc=null;function xd(t){if(pc=null,t=Na(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=f(n),t!==null)return t;t=null}else if(a===31){if(t=p(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return pc=t,null}function t_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Qt()){case L:return 2;case M:return 8;case Z:case xe:return 32;case Me:return 268435456;default:return 32}default:return 32}}var vd=!1,er=null,tr=null,nr=null,Bo=new Map,ko=new Map,ir=[],D1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function n_(t,n){switch(t){case"focusin":case"focusout":er=null;break;case"dragenter":case"dragleave":tr=null;break;case"mouseover":case"mouseout":nr=null;break;case"pointerover":case"pointerout":Bo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ko.delete(n.pointerId)}}function Ho(t,n,a,o,u,d){return t===null||t.nativeEvent!==d?(t={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:d,targetContainers:[u]},n!==null&&(n=Ua(n),n!==null&&$0(n)),t):(t.eventSystemFlags|=o,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function L1(t,n,a,o,u){switch(n){case"focusin":return er=Ho(er,t,n,a,o,u),!0;case"dragenter":return tr=Ho(tr,t,n,a,o,u),!0;case"mouseover":return nr=Ho(nr,t,n,a,o,u),!0;case"pointerover":var d=u.pointerId;return Bo.set(d,Ho(Bo.get(d)||null,t,n,a,o,u)),!0;case"gotpointercapture":return d=u.pointerId,ko.set(d,Ho(ko.get(d)||null,t,n,a,o,u)),!0}return!1}function i_(t){var n=Na(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=f(a),n!==null){t.blockedOn=n,Zs(t.priority,function(){e_(a)});return}}else if(n===31){if(n=p(a),n!==null){t.blockedOn=n,Zs(t.priority,function(){e_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function mc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=_d(t.nativeEvent);if(a===null){a=t.nativeEvent;var o=new a.constructor(a.type,a);_u=o,a.target.dispatchEvent(o),_u=null}else return n=Ua(a),n!==null&&$0(n),t.blockedOn=a,!1;n.shift()}return!0}function a_(t,n,a){mc(t)&&a.delete(n)}function N1(){vd=!1,er!==null&&mc(er)&&(er=null),tr!==null&&mc(tr)&&(tr=null),nr!==null&&mc(nr)&&(nr=null),Bo.forEach(a_),ko.forEach(a_)}function gc(t,n){t.blockedOn===n&&(t.blockedOn=null,vd||(vd=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,N1)))}var _c=null;function r_(t){_c!==t&&(_c=t,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){_c===t&&(_c=null);for(var n=0;n<t.length;n+=3){var a=t[n],o=t[n+1],u=t[n+2];if(typeof o!="function"){if(xd(o||a)===null)continue;break}var d=Ua(a);d!==null&&(t.splice(n,3),n-=3,_f(d,{pending:!0,data:u,method:a.method,action:o},o,u))}}))}function Ts(t){function n(H){return gc(H,t)}er!==null&&gc(er,t),tr!==null&&gc(tr,t),nr!==null&&gc(nr,t),Bo.forEach(n),ko.forEach(n);for(var a=0;a<ir.length;a++){var o=ir[a];o.blockedOn===t&&(o.blockedOn=null)}for(;0<ir.length&&(a=ir[0],a.blockedOn===null);)i_(a),a.blockedOn===null&&ir.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var u=a[o],d=a[o+1],v=u[Tn]||null;if(typeof d=="function")v||r_(a);else if(v){var C=null;if(d&&d.hasAttribute("formAction")){if(u=d,v=d[Tn]||null)C=v.formAction;else if(xd(u)!==null)continue}else C=v.action;typeof C=="function"?a[o+1]=C:(a.splice(o,3),o-=3),r_(a)}}}function s_(){function t(d){d.canIntercept&&d.info==="react-transition"&&d.intercept({handler:function(){return new Promise(function(v){return u=v})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var d=navigation.currentEntry;d&&d.url!=null&&navigation.navigate(d.url,{state:d.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function yd(t){this._internalRoot=t}xc.prototype.render=yd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,o=ii();Z0(a,o,t,n,null,null)},xc.prototype.unmount=yd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Z0(t.current,2,null,t,null,null),Jl(),n[Qi]=null}};function xc(t){this._internalRoot=t}xc.prototype.unstable_scheduleHydration=function(t){if(t){var n=Qs();t={blockedOn:null,target:t,priority:n};for(var a=0;a<ir.length&&n!==0&&n<ir[a].priority;a++);ir.splice(a,0,t),a===0&&i_(t)}};var o_=e.version;if(o_!=="19.2.3")throw Error(r(527,o_,"19.2.3"));k.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=h(n),t=t!==null?x(t):null,t=t===null?null:t.stateNode,t};var U1={bundleType:0,version:"19.2.3",rendererPackageName:"react-dom",currentDispatcherRef:O,reconcilerVersion:"19.2.3"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var vc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!vc.isDisabled&&vc.supportsFiber)try{ue=vc.inject(U1),de=vc}catch{}}return Vo.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,o="",u=pg,d=mg,v=gg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(d=n.onCaughtError),n.onRecoverableError!==void 0&&(v=n.onRecoverableError)),n=K0(t,1,!1,null,null,a,o,null,u,d,v,s_),t[Qi]=n.current,td(t),new yd(n)},Vo.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var o=!1,u="",d=pg,v=mg,C=gg,H=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(d=a.onUncaughtError),a.onCaughtError!==void 0&&(v=a.onCaughtError),a.onRecoverableError!==void 0&&(C=a.onRecoverableError),a.formState!==void 0&&(H=a.formState)),n=K0(t,1,!0,n,a??null,o,u,H,d,v,C,s_),n.context=Q0(null),a=n.current,o=ii(),o=pr(o),u=Ga(o),u.callback=null,Va(a,u,o),a=o,n.current.lanes=a,tt(n,a),Bi(n),t[Qi]=n.current,td(t),new xc(n)},Vo.version="19.2.3",Vo}var __;function V1(){if(__)return bd.exports;__=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),bd.exports=G1(),bd.exports}var q1=V1(),Q=ip();var x_="popstate";function v_(s){return typeof s=="object"&&s!=null&&"pathname"in s&&"search"in s&&"hash"in s&&"state"in s&&"key"in s}function j1(s={}){function e(l,c){let{pathname:f="/",search:p="",hash:m=""}=Wr(l.location.hash.substring(1));return!f.startsWith("/")&&!f.startsWith(".")&&(f="/"+f),ch("",{pathname:f,search:p,hash:m},c.state&&c.state.usr||null,c.state&&c.state.key||"default")}function i(l,c){let f=l.document.querySelector("base"),p="";if(f&&f.getAttribute("href")){let m=l.location.href,h=m.indexOf("#");p=h===-1?m:m.slice(0,h)}return p+"#"+(typeof c=="string"?c:el(c))}function r(l,c){Ui(l.pathname.charAt(0)==="/",`relative pathnames are not supported in hash history.push(${JSON.stringify(c)})`)}return X1(e,i,r,s)}function nn(s,e){if(s===!1||s===null||typeof s>"u")throw new Error(e)}function Ui(s,e){if(!s){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function W1(){return Math.random().toString(36).substring(2,10)}function y_(s,e){return{usr:s.state,key:s.key,idx:e,masked:s.unstable_mask?{pathname:s.pathname,search:s.search,hash:s.hash}:void 0}}function ch(s,e,i=null,r,l){return{pathname:typeof s=="string"?s:s.pathname,search:"",hash:"",...typeof e=="string"?Wr(e):e,state:i,key:e&&e.key||r||W1(),unstable_mask:l}}function el({pathname:s="/",search:e="",hash:i=""}){return e&&e!=="?"&&(s+=e.charAt(0)==="?"?e:"?"+e),i&&i!=="#"&&(s+=i.charAt(0)==="#"?i:"#"+i),s}function Wr(s){let e={};if(s){let i=s.indexOf("#");i>=0&&(e.hash=s.substring(i),s=s.substring(0,i));let r=s.indexOf("?");r>=0&&(e.search=s.substring(r),s=s.substring(0,r)),s&&(e.pathname=s)}return e}function X1(s,e,i,r={}){let{window:l=document.defaultView,v5Compat:c=!1}=r,f=l.history,p="POP",m=null,h=x();h==null&&(h=0,f.replaceState({...f.state,idx:h},""));function x(){return(f.state||{idx:null}).idx}function _(){p="POP";let y=x(),S=y==null?null:y-h;h=y,m&&m({action:p,location:w.location,delta:S})}function g(y,S){p="PUSH";let A=v_(y)?y:ch(w.location,y,S);i&&i(A,y),h=x()+1;let N=y_(A,h),D=w.createHref(A.unstable_mask||A);try{f.pushState(N,"",D)}catch(B){if(B instanceof DOMException&&B.name==="DataCloneError")throw B;l.location.assign(D)}c&&m&&m({action:p,location:w.location,delta:1})}function b(y,S){p="REPLACE";let A=v_(y)?y:ch(w.location,y,S);i&&i(A,y),h=x();let N=y_(A,h),D=w.createHref(A.unstable_mask||A);f.replaceState(N,"",D),c&&m&&m({action:p,location:w.location,delta:0})}function E(y){return Y1(y)}let w={get action(){return p},get location(){return s(l,f)},listen(y){if(m)throw new Error("A history only accepts one active listener");return l.addEventListener(x_,_),m=y,()=>{l.removeEventListener(x_,_),m=null}},createHref(y){return e(l,y)},createURL:E,encodeLocation(y){let S=E(y);return{pathname:S.pathname,search:S.search,hash:S.hash}},push:g,replace:b,go(y){return f.go(y)}};return w}function Y1(s,e=!1){let i="http://localhost";typeof window<"u"&&(i=window.location.origin!=="null"?window.location.origin:window.location.href),nn(i,"No window.location.(origin|href) available to create URL");let r=typeof s=="string"?s:el(s);return r=r.replace(/ $/,"%20"),!e&&r.startsWith("//")&&(r=i+r),new URL(r,i)}function Tx(s,e,i="/"){return K1(s,e,i,!1)}function K1(s,e,i,r){let l=typeof e=="string"?Wr(e):e,c=Ma(l.pathname||"/",i);if(c==null)return null;let f=Ax(s);Q1(f);let p=null;for(let m=0;p==null&&m<f.length;++m){let h=oS(c);p=rS(f[m],h,r)}return p}function Ax(s,e=[],i=[],r="",l=!1){let c=(f,p,m=l,h)=>{let x={relativePath:h===void 0?f.path||"":h,caseSensitive:f.caseSensitive===!0,childrenIndex:p,route:f};if(x.relativePath.startsWith("/")){if(!x.relativePath.startsWith(r)&&m)return;nn(x.relativePath.startsWith(r),`Absolute route path "${x.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),x.relativePath=x.relativePath.slice(r.length)}let _=Ni([r,x.relativePath]),g=i.concat(x);f.children&&f.children.length>0&&(nn(f.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${_}".`),Ax(f.children,e,g,_,m)),!(f.path==null&&!f.index)&&e.push({path:_,score:iS(_,f.index),routesMeta:g})};return s.forEach((f,p)=>{if(f.path===""||!f.path?.includes("?"))c(f,p);else for(let m of Rx(f.path))c(f,p,!0,m)}),e}function Rx(s){let e=s.split("/");if(e.length===0)return[];let[i,...r]=e,l=i.endsWith("?"),c=i.replace(/\?$/,"");if(r.length===0)return l?[c,""]:[c];let f=Rx(r.join("/")),p=[];return p.push(...f.map(m=>m===""?c:[c,m].join("/"))),l&&p.push(...f),p.map(m=>s.startsWith("/")&&m===""?"/":m)}function Q1(s){s.sort((e,i)=>e.score!==i.score?i.score-e.score:aS(e.routesMeta.map(r=>r.childrenIndex),i.routesMeta.map(r=>r.childrenIndex)))}var Z1=/^:[\w-]+$/,J1=3,$1=2,eS=1,tS=10,nS=-2,S_=s=>s==="*";function iS(s,e){let i=s.split("/"),r=i.length;return i.some(S_)&&(r+=nS),e&&(r+=$1),i.filter(l=>!S_(l)).reduce((l,c)=>l+(Z1.test(c)?J1:c===""?eS:tS),r)}function aS(s,e){return s.length===e.length&&s.slice(0,-1).every((r,l)=>r===e[l])?s[s.length-1]-e[e.length-1]:0}function rS(s,e,i=!1){let{routesMeta:r}=s,l={},c="/",f=[];for(let p=0;p<r.length;++p){let m=r[p],h=p===r.length-1,x=c==="/"?e:e.slice(c.length)||"/",_=$c({path:m.relativePath,caseSensitive:m.caseSensitive,end:h},x),g=m.route;if(!_&&h&&i&&!r[r.length-1].route.index&&(_=$c({path:m.relativePath,caseSensitive:m.caseSensitive,end:!1},x)),!_)return null;Object.assign(l,_.params),f.push({params:l,pathname:Ni([c,_.pathname]),pathnameBase:fS(Ni([c,_.pathnameBase])),route:g}),_.pathnameBase!=="/"&&(c=Ni([c,_.pathnameBase]))}return f}function $c(s,e){typeof s=="string"&&(s={path:s,caseSensitive:!1,end:!0});let[i,r]=sS(s.path,s.caseSensitive,s.end),l=e.match(i);if(!l)return null;let c=l[0],f=c.replace(/(.)\/+$/,"$1"),p=l.slice(1);return{params:r.reduce((h,{paramName:x,isOptional:_},g)=>{if(x==="*"){let E=p[g]||"";f=c.slice(0,c.length-E.length).replace(/(.)\/+$/,"$1")}const b=p[g];return _&&!b?h[x]=void 0:h[x]=(b||"").replace(/%2F/g,"/"),h},{}),pathname:c,pathnameBase:f,pattern:s}}function sS(s,e=!1,i=!0){Ui(s==="*"||!s.endsWith("*")||s.endsWith("/*"),`Route path "${s}" will be treated as if it were "${s.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${s.replace(/\*$/,"/*")}".`);let r=[],l="^"+s.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(f,p,m,h,x)=>{if(r.push({paramName:p,isOptional:m!=null}),m){let _=x.charAt(h+f.length);return _&&_!=="/"?"/([^\\/]*)":"(?:/([^\\/]*))?"}return"/([^\\/]+)"}).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return s.endsWith("*")?(r.push({paramName:"*"}),l+=s==="*"||s==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):i?l+="\\/*$":s!==""&&s!=="/"&&(l+="(?:(?=\\/|$))"),[new RegExp(l,e?void 0:"i"),r]}function oS(s){try{return s.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return Ui(!1,`The URL path "${s}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${e}).`),s}}function Ma(s,e){if(e==="/")return s;if(!s.toLowerCase().startsWith(e.toLowerCase()))return null;let i=e.endsWith("/")?e.length-1:e.length,r=s.charAt(i);return r&&r!=="/"?null:s.slice(i)||"/"}var lS=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;function cS(s,e="/"){let{pathname:i,search:r="",hash:l=""}=typeof s=="string"?Wr(s):s,c;return i?(i=wx(i),i.startsWith("/")?c=b_(i.substring(1),"/"):c=b_(i,e)):c=e,{pathname:c,search:dS(r),hash:hS(l)}}function b_(s,e){let i=eu(e).split("/");return s.split("/").forEach(l=>{l===".."?i.length>1&&i.pop():l!=="."&&i.push(l)}),i.length>1?i.join("/"):"/"}function Rd(s,e,i,r){return`Cannot include a '${s}' character in a manually specified \`to.${e}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${i}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function uS(s){return s.filter((e,i)=>i===0||e.route.path&&e.route.path.length>0)}function Cx(s){let e=uS(s);return e.map((i,r)=>r===e.length-1?i.pathname:i.pathnameBase)}function ap(s,e,i,r=!1){let l;typeof s=="string"?l=Wr(s):(l={...s},nn(!l.pathname||!l.pathname.includes("?"),Rd("?","pathname","search",l)),nn(!l.pathname||!l.pathname.includes("#"),Rd("#","pathname","hash",l)),nn(!l.search||!l.search.includes("#"),Rd("#","search","hash",l)));let c=s===""||l.pathname==="",f=c?"/":l.pathname,p;if(f==null)p=i;else{let _=e.length-1;if(!r&&f.startsWith("..")){let g=f.split("/");for(;g[0]==="..";)g.shift(),_-=1;l.pathname=g.join("/")}p=_>=0?e[_]:"/"}let m=cS(l,p),h=f&&f!=="/"&&f.endsWith("/"),x=(c||f===".")&&i.endsWith("/");return!m.pathname.endsWith("/")&&(h||x)&&(m.pathname+="/"),m}var wx=s=>s.replace(/\/\/+/g,"/"),Ni=s=>wx(s.join("/")),eu=s=>s.replace(/\/+$/,""),fS=s=>eu(s).replace(/^\/*/,"/"),dS=s=>!s||s==="?"?"":s.startsWith("?")?s:"?"+s,hS=s=>!s||s==="#"?"":s.startsWith("#")?s:"#"+s,pS=class{constructor(s,e,i,r=!1){this.status=s,this.statusText=e||"",this.internal=r,i instanceof Error?(this.data=i.toString(),this.error=i):this.data=i}};function mS(s){return s!=null&&typeof s.status=="number"&&typeof s.statusText=="string"&&typeof s.internal=="boolean"&&"data"in s}function gS(s){let e=s.map(i=>i.route.path).filter(Boolean);return Ni(e)||"/"}var Dx=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function Lx(s,e){let i=s;if(typeof i!="string"||!lS.test(i))return{absoluteURL:void 0,isExternal:!1,to:i};let r=i,l=!1;if(Dx)try{let c=new URL(window.location.href),f=i.startsWith("//")?new URL(c.protocol+i):new URL(i),p=Ma(f.pathname,e);f.origin===c.origin&&p!=null?i=p+f.search+f.hash:l=!0}catch{Ui(!1,`<Link to="${i}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:l,to:i}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var Nx=["POST","PUT","PATCH","DELETE"];new Set(Nx);var _S=["GET",...Nx];new Set(_S);var Ws=Q.createContext(null);Ws.displayName="DataRouter";var fu=Q.createContext(null);fu.displayName="DataRouterState";var Ux=Q.createContext(!1);function xS(){return Q.useContext(Ux)}var Ox=Q.createContext({isTransitioning:!1});Ox.displayName="ViewTransition";var vS=Q.createContext(new Map);vS.displayName="Fetchers";var yS=Q.createContext(null);yS.displayName="Await";var yi=Q.createContext(null);yi.displayName="Navigation";var il=Q.createContext(null);il.displayName="Location";var Ra=Q.createContext({outlet:null,matches:[],isDataRoute:!1});Ra.displayName="Route";var rp=Q.createContext(null);rp.displayName="RouteError";var Px="REACT_ROUTER_ERROR",SS="REDIRECT",bS="ROUTE_ERROR_RESPONSE";function ES(s){if(s.startsWith(`${Px}:${SS}:{`))try{let e=JSON.parse(s.slice(28));if(typeof e=="object"&&e&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.location=="string"&&typeof e.reloadDocument=="boolean"&&typeof e.replace=="boolean")return e}catch{}}function MS(s){if(s.startsWith(`${Px}:${bS}:{`))try{let e=JSON.parse(s.slice(40));if(typeof e=="object"&&e&&typeof e.status=="number"&&typeof e.statusText=="string")return new pS(e.status,e.statusText,e.data)}catch{}}function TS(s,{relative:e}={}){nn(al(),"useHref() may be used only in the context of a <Router> component.");let{basename:i,navigator:r}=Q.useContext(yi),{hash:l,pathname:c,search:f}=rl(s,{relative:e}),p=c;return i!=="/"&&(p=c==="/"?i:Ni([i,c])),r.createHref({pathname:p,search:f,hash:l})}function al(){return Q.useContext(il)!=null}function Ca(){return nn(al(),"useLocation() may be used only in the context of a <Router> component."),Q.useContext(il).location}var Ix="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function Fx(s){Q.useContext(yi).static||Q.useLayoutEffect(s)}function AS(){let{isDataRoute:s}=Q.useContext(Ra);return s?BS():RS()}function RS(){nn(al(),"useNavigate() may be used only in the context of a <Router> component.");let s=Q.useContext(Ws),{basename:e,navigator:i}=Q.useContext(yi),{matches:r}=Q.useContext(Ra),{pathname:l}=Ca(),c=JSON.stringify(Cx(r)),f=Q.useRef(!1);return Fx(()=>{f.current=!0}),Q.useCallback((m,h={})=>{if(Ui(f.current,Ix),!f.current)return;if(typeof m=="number"){i.go(m);return}let x=ap(m,JSON.parse(c),l,h.relative==="path");s==null&&e!=="/"&&(x.pathname=x.pathname==="/"?e:Ni([e,x.pathname])),(h.replace?i.replace:i.push)(x,h.state,h)},[e,i,c,l,s])}Q.createContext(null);function rl(s,{relative:e}={}){let{matches:i}=Q.useContext(Ra),{pathname:r}=Ca(),l=JSON.stringify(Cx(i));return Q.useMemo(()=>ap(s,JSON.parse(l),r,e==="path"),[s,l,r,e])}function CS(s,e){return zx(s,e)}function zx(s,e,i){nn(al(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:r}=Q.useContext(yi),{matches:l}=Q.useContext(Ra),c=l[l.length-1],f=c?c.params:{},p=c?c.pathname:"/",m=c?c.pathnameBase:"/",h=c&&c.route;{let y=h&&h.path||"";kx(p,!h||y.endsWith("*")||y.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${p}" (under <Route path="${y}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${y}"> to <Route path="${y==="/"?"*":`${y}/*`}">.`)}let x=Ca(),_;if(e){let y=typeof e=="string"?Wr(e):e;nn(m==="/"||y.pathname?.startsWith(m),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${m}" but pathname "${y.pathname}" was given in the \`location\` prop.`),_=y}else _=x;let g=_.pathname||"/",b=g;if(m!=="/"){let y=m.replace(/^\//,"").split("/");b="/"+g.replace(/^\//,"").split("/").slice(y.length).join("/")}let E=Tx(s,{pathname:b});Ui(h||E!=null,`No routes matched location "${_.pathname}${_.search}${_.hash}" `),Ui(E==null||E[E.length-1].route.element!==void 0||E[E.length-1].route.Component!==void 0||E[E.length-1].route.lazy!==void 0,`Matched leaf route at location "${_.pathname}${_.search}${_.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let w=US(E&&E.map(y=>Object.assign({},y,{params:Object.assign({},f,y.params),pathname:Ni([m,r.encodeLocation?r.encodeLocation(y.pathname.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:y.pathname]),pathnameBase:y.pathnameBase==="/"?m:Ni([m,r.encodeLocation?r.encodeLocation(y.pathnameBase.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:y.pathnameBase])})),l,i);return e&&w?Q.createElement(il.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",unstable_mask:void 0,..._},navigationType:"POP"}},w):w}function wS(){let s=zS(),e=mS(s)?`${s.status} ${s.statusText}`:s instanceof Error?s.message:JSON.stringify(s),i=s instanceof Error?s.stack:null,r="rgba(200,200,200, 0.5)",l={padding:"0.5rem",backgroundColor:r},c={padding:"2px 4px",backgroundColor:r},f=null;return console.error("Error handled by React Router default ErrorBoundary:",s),f=Q.createElement(Q.Fragment,null,Q.createElement("p",null,"💿 Hey developer 👋"),Q.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",Q.createElement("code",{style:c},"ErrorBoundary")," or"," ",Q.createElement("code",{style:c},"errorElement")," prop on your route.")),Q.createElement(Q.Fragment,null,Q.createElement("h2",null,"Unexpected Application Error!"),Q.createElement("h3",{style:{fontStyle:"italic"}},e),i?Q.createElement("pre",{style:l},i):null,f)}var DS=Q.createElement(wS,null),Bx=class extends Q.Component{constructor(s){super(s),this.state={location:s.location,revalidation:s.revalidation,error:s.error}}static getDerivedStateFromError(s){return{error:s}}static getDerivedStateFromProps(s,e){return e.location!==s.location||e.revalidation!=="idle"&&s.revalidation==="idle"?{error:s.error,location:s.location,revalidation:s.revalidation}:{error:s.error!==void 0?s.error:e.error,location:e.location,revalidation:s.revalidation||e.revalidation}}componentDidCatch(s,e){this.props.onError?this.props.onError(s,e):console.error("React Router caught the following error during render",s)}render(){let s=this.state.error;if(this.context&&typeof s=="object"&&s&&"digest"in s&&typeof s.digest=="string"){const i=MS(s.digest);i&&(s=i)}let e=s!==void 0?Q.createElement(Ra.Provider,{value:this.props.routeContext},Q.createElement(rp.Provider,{value:s,children:this.props.component})):this.props.children;return this.context?Q.createElement(LS,{error:s},e):e}};Bx.contextType=Ux;var Cd=new WeakMap;function LS({children:s,error:e}){let{basename:i}=Q.useContext(yi);if(typeof e=="object"&&e&&"digest"in e&&typeof e.digest=="string"){let r=ES(e.digest);if(r){let l=Cd.get(e);if(l)throw l;let c=Lx(r.location,i);if(Dx&&!Cd.get(e))if(c.isExternal||r.reloadDocument)window.location.href=c.absoluteURL||c.to;else{const f=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(c.to,{replace:r.replace}));throw Cd.set(e,f),f}return Q.createElement("meta",{httpEquiv:"refresh",content:`0;url=${c.absoluteURL||c.to}`})}}return s}function NS({routeContext:s,match:e,children:i}){let r=Q.useContext(Ws);return r&&r.static&&r.staticContext&&(e.route.errorElement||e.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=e.route.id),Q.createElement(Ra.Provider,{value:s},i)}function US(s,e=[],i){let r=i?.state;if(s==null){if(!r)return null;if(r.errors)s=r.matches;else if(e.length===0&&!r.initialized&&r.matches.length>0)s=r.matches;else return null}let l=s,c=r?.errors;if(c!=null){let x=l.findIndex(_=>_.route.id&&c?.[_.route.id]!==void 0);nn(x>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(c).join(",")}`),l=l.slice(0,Math.min(l.length,x+1))}let f=!1,p=-1;if(i&&r){f=r.renderFallback;for(let x=0;x<l.length;x++){let _=l[x];if((_.route.HydrateFallback||_.route.hydrateFallbackElement)&&(p=x),_.route.id){let{loaderData:g,errors:b}=r,E=_.route.loader&&!g.hasOwnProperty(_.route.id)&&(!b||b[_.route.id]===void 0);if(_.route.lazy||E){i.isStatic&&(f=!0),p>=0?l=l.slice(0,p+1):l=[l[0]];break}}}}let m=i?.onError,h=r&&m?(x,_)=>{m(x,{location:r.location,params:r.matches?.[0]?.params??{},unstable_pattern:gS(r.matches),errorInfo:_})}:void 0;return l.reduceRight((x,_,g)=>{let b,E=!1,w=null,y=null;r&&(b=c&&_.route.id?c[_.route.id]:void 0,w=_.route.errorElement||DS,f&&(p<0&&g===0?(kx("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),E=!0,y=null):p===g&&(E=!0,y=_.route.hydrateFallbackElement||null)));let S=e.concat(l.slice(0,g+1)),A=()=>{let N;return b?N=w:E?N=y:_.route.Component?N=Q.createElement(_.route.Component,null):_.route.element?N=_.route.element:N=x,Q.createElement(NS,{match:_,routeContext:{outlet:x,matches:S,isDataRoute:r!=null},children:N})};return r&&(_.route.ErrorBoundary||_.route.errorElement||g===0)?Q.createElement(Bx,{location:r.location,revalidation:r.revalidation,component:w,error:b,children:A(),routeContext:{outlet:null,matches:S,isDataRoute:!0},onError:h}):A()},null)}function sp(s){return`${s} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function OS(s){let e=Q.useContext(Ws);return nn(e,sp(s)),e}function PS(s){let e=Q.useContext(fu);return nn(e,sp(s)),e}function IS(s){let e=Q.useContext(Ra);return nn(e,sp(s)),e}function op(s){let e=IS(s),i=e.matches[e.matches.length-1];return nn(i.route.id,`${s} can only be used on routes that contain a unique "id"`),i.route.id}function FS(){return op("useRouteId")}function zS(){let s=Q.useContext(rp),e=PS("useRouteError"),i=op("useRouteError");return s!==void 0?s:e.errors?.[i]}function BS(){let{router:s}=OS("useNavigate"),e=op("useNavigate"),i=Q.useRef(!1);return Fx(()=>{i.current=!0}),Q.useCallback(async(l,c={})=>{Ui(i.current,Ix),i.current&&(typeof l=="number"?await s.navigate(l):await s.navigate(l,{fromRouteId:e,...c}))},[s,e])}var E_={};function kx(s,e,i){!e&&!E_[s]&&(E_[s]=!0,Ui(!1,i))}Q.memo(kS);function kS({routes:s,future:e,state:i,isStatic:r,onError:l}){return zx(s,void 0,{state:i,isStatic:r,onError:l})}function uh(s){nn(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function HS({basename:s="/",children:e=null,location:i,navigationType:r="POP",navigator:l,static:c=!1,unstable_useTransitions:f}){nn(!al(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let p=s.replace(/^\/*/,"/"),m=Q.useMemo(()=>({basename:p,navigator:l,static:c,unstable_useTransitions:f,future:{}}),[p,l,c,f]);typeof i=="string"&&(i=Wr(i));let{pathname:h="/",search:x="",hash:_="",state:g=null,key:b="default",unstable_mask:E}=i,w=Q.useMemo(()=>{let y=Ma(h,p);return y==null?null:{location:{pathname:y,search:x,hash:_,state:g,key:b,unstable_mask:E},navigationType:r}},[p,h,x,_,g,b,r,E]);return Ui(w!=null,`<Router basename="${p}"> is not able to match the URL "${h}${x}${_}" because it does not start with the basename, so the <Router> won't render anything.`),w==null?null:Q.createElement(yi.Provider,{value:m},Q.createElement(il.Provider,{children:e,value:w}))}function GS({children:s,location:e}){return CS(fh(s),e)}function fh(s,e=[]){let i=[];return Q.Children.forEach(s,(r,l)=>{if(!Q.isValidElement(r))return;let c=[...e,l];if(r.type===Q.Fragment){i.push.apply(i,fh(r.props.children,c));return}nn(r.type===uh,`[${typeof r.type=="string"?r.type:r.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),nn(!r.props.index||!r.props.children,"An index route cannot have child routes.");let f={id:r.props.id||c.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,middleware:r.props.middleware,loader:r.props.loader,action:r.props.action,hydrateFallbackElement:r.props.hydrateFallbackElement,HydrateFallback:r.props.HydrateFallback,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.hasErrorBoundary===!0||r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(f.children=fh(r.props.children,c)),i.push(f)}),i}var jc="get",Wc="application/x-www-form-urlencoded";function du(s){return typeof HTMLElement<"u"&&s instanceof HTMLElement}function VS(s){return du(s)&&s.tagName.toLowerCase()==="button"}function qS(s){return du(s)&&s.tagName.toLowerCase()==="form"}function jS(s){return du(s)&&s.tagName.toLowerCase()==="input"}function WS(s){return!!(s.metaKey||s.altKey||s.ctrlKey||s.shiftKey)}function XS(s,e){return s.button===0&&(!e||e==="_self")&&!WS(s)}var yc=null;function YS(){if(yc===null)try{new FormData(document.createElement("form"),0),yc=!1}catch{yc=!0}return yc}var KS=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function wd(s){return s!=null&&!KS.has(s)?(Ui(!1,`"${s}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Wc}"`),null):s}function QS(s,e){let i,r,l,c,f;if(qS(s)){let p=s.getAttribute("action");r=p?Ma(p,e):null,i=s.getAttribute("method")||jc,l=wd(s.getAttribute("enctype"))||Wc,c=new FormData(s)}else if(VS(s)||jS(s)&&(s.type==="submit"||s.type==="image")){let p=s.form;if(p==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let m=s.getAttribute("formaction")||p.getAttribute("action");if(r=m?Ma(m,e):null,i=s.getAttribute("formmethod")||p.getAttribute("method")||jc,l=wd(s.getAttribute("formenctype"))||wd(p.getAttribute("enctype"))||Wc,c=new FormData(p,s),!YS()){let{name:h,type:x,value:_}=s;if(x==="image"){let g=h?`${h}.`:"";c.append(`${g}x`,"0"),c.append(`${g}y`,"0")}else h&&c.append(h,_)}}else{if(du(s))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');i=jc,r=null,l=Wc,f=s}return c&&l==="text/plain"&&(f=c,c=void 0),{action:r,method:i.toLowerCase(),encType:l,formData:c,body:f}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function lp(s,e){if(s===!1||s===null||typeof s>"u")throw new Error(e)}function Hx(s,e,i,r){let l=typeof s=="string"?new URL(s,typeof window>"u"?"server://singlefetch/":window.location.origin):s;return i?l.pathname.endsWith("/")?l.pathname=`${l.pathname}_.${r}`:l.pathname=`${l.pathname}.${r}`:l.pathname==="/"?l.pathname=`_root.${r}`:e&&Ma(l.pathname,e)==="/"?l.pathname=`${eu(e)}/_root.${r}`:l.pathname=`${eu(l.pathname)}.${r}`,l}async function ZS(s,e){if(s.id in e)return e[s.id];try{let i=await import(s.module);return e[s.id]=i,i}catch(i){return console.error(`Error loading route module \`${s.module}\`, reloading page...`),console.error(i),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function JS(s){return s==null?!1:s.href==null?s.rel==="preload"&&typeof s.imageSrcSet=="string"&&typeof s.imageSizes=="string":typeof s.rel=="string"&&typeof s.href=="string"}async function $S(s,e,i){let r=await Promise.all(s.map(async l=>{let c=e.routes[l.route.id];if(c){let f=await ZS(c,i);return f.links?f.links():[]}return[]}));return ib(r.flat(1).filter(JS).filter(l=>l.rel==="stylesheet"||l.rel==="preload").map(l=>l.rel==="stylesheet"?{...l,rel:"prefetch",as:"style"}:{...l,rel:"prefetch"}))}function M_(s,e,i,r,l,c){let f=(m,h)=>i[h]?m.route.id!==i[h].route.id:!0,p=(m,h)=>i[h].pathname!==m.pathname||i[h].route.path?.endsWith("*")&&i[h].params["*"]!==m.params["*"];return c==="assets"?e.filter((m,h)=>f(m,h)||p(m,h)):c==="data"?e.filter((m,h)=>{let x=r.routes[m.route.id];if(!x||!x.hasLoader)return!1;if(f(m,h)||p(m,h))return!0;if(m.route.shouldRevalidate){let _=m.route.shouldRevalidate({currentUrl:new URL(l.pathname+l.search+l.hash,window.origin),currentParams:i[0]?.params||{},nextUrl:new URL(s,window.origin),nextParams:m.params,defaultShouldRevalidate:!0});if(typeof _=="boolean")return _}return!0}):[]}function eb(s,e,{includeHydrateFallback:i}={}){return tb(s.map(r=>{let l=e.routes[r.route.id];if(!l)return[];let c=[l.module];return l.clientActionModule&&(c=c.concat(l.clientActionModule)),l.clientLoaderModule&&(c=c.concat(l.clientLoaderModule)),i&&l.hydrateFallbackModule&&(c=c.concat(l.hydrateFallbackModule)),l.imports&&(c=c.concat(l.imports)),c}).flat(1))}function tb(s){return[...new Set(s)]}function nb(s){let e={},i=Object.keys(s).sort();for(let r of i)e[r]=s[r];return e}function ib(s,e){let i=new Set;return new Set(e),s.reduce((r,l)=>{let c=JSON.stringify(nb(l));return i.has(c)||(i.add(c),r.push({key:c,link:l})),r},[])}function cp(){let s=Q.useContext(Ws);return lp(s,"You must render this element inside a <DataRouterContext.Provider> element"),s}function ab(){let s=Q.useContext(fu);return lp(s,"You must render this element inside a <DataRouterStateContext.Provider> element"),s}var up=Q.createContext(void 0);up.displayName="FrameworkContext";function fp(){let s=Q.useContext(up);return lp(s,"You must render this element inside a <HydratedRouter> element"),s}function rb(s,e){let i=Q.useContext(up),[r,l]=Q.useState(!1),[c,f]=Q.useState(!1),{onFocus:p,onBlur:m,onMouseEnter:h,onMouseLeave:x,onTouchStart:_}=e,g=Q.useRef(null);Q.useEffect(()=>{if(s==="render"&&f(!0),s==="viewport"){let w=S=>{S.forEach(A=>{f(A.isIntersecting)})},y=new IntersectionObserver(w,{threshold:.5});return g.current&&y.observe(g.current),()=>{y.disconnect()}}},[s]),Q.useEffect(()=>{if(r){let w=setTimeout(()=>{f(!0)},100);return()=>{clearTimeout(w)}}},[r]);let b=()=>{l(!0)},E=()=>{l(!1),f(!1)};return i?s!=="intent"?[c,g,{}]:[c,g,{onFocus:qo(p,b),onBlur:qo(m,E),onMouseEnter:qo(h,b),onMouseLeave:qo(x,E),onTouchStart:qo(_,b)}]:[!1,g,{}]}function qo(s,e){return i=>{s&&s(i),i.defaultPrevented||e(i)}}function sb({page:s,...e}){let i=xS(),{router:r}=cp(),l=Q.useMemo(()=>Tx(r.routes,s,r.basename),[r.routes,s,r.basename]);return l?i?Q.createElement(lb,{page:s,matches:l,...e}):Q.createElement(cb,{page:s,matches:l,...e}):null}function ob(s){let{manifest:e,routeModules:i}=fp(),[r,l]=Q.useState([]);return Q.useEffect(()=>{let c=!1;return $S(s,e,i).then(f=>{c||l(f)}),()=>{c=!0}},[s,e,i]),r}function lb({page:s,matches:e,...i}){let r=Ca(),{future:l}=fp(),{basename:c}=cp(),f=Q.useMemo(()=>{if(s===r.pathname+r.search+r.hash)return[];let p=Hx(s,c,l.unstable_trailingSlashAwareDataRequests,"rsc"),m=!1,h=[];for(let x of e)typeof x.route.shouldRevalidate=="function"?m=!0:h.push(x.route.id);return m&&h.length>0&&p.searchParams.set("_routes",h.join(",")),[p.pathname+p.search]},[c,l.unstable_trailingSlashAwareDataRequests,s,r,e]);return Q.createElement(Q.Fragment,null,f.map(p=>Q.createElement("link",{key:p,rel:"prefetch",as:"fetch",href:p,...i})))}function cb({page:s,matches:e,...i}){let r=Ca(),{future:l,manifest:c,routeModules:f}=fp(),{basename:p}=cp(),{loaderData:m,matches:h}=ab(),x=Q.useMemo(()=>M_(s,e,h,c,r,"data"),[s,e,h,c,r]),_=Q.useMemo(()=>M_(s,e,h,c,r,"assets"),[s,e,h,c,r]),g=Q.useMemo(()=>{if(s===r.pathname+r.search+r.hash)return[];let w=new Set,y=!1;if(e.forEach(A=>{let N=c.routes[A.route.id];!N||!N.hasLoader||(!x.some(D=>D.route.id===A.route.id)&&A.route.id in m&&f[A.route.id]?.shouldRevalidate||N.hasClientLoader?y=!0:w.add(A.route.id))}),w.size===0)return[];let S=Hx(s,p,l.unstable_trailingSlashAwareDataRequests,"data");return y&&w.size>0&&S.searchParams.set("_routes",e.filter(A=>w.has(A.route.id)).map(A=>A.route.id).join(",")),[S.pathname+S.search]},[p,l.unstable_trailingSlashAwareDataRequests,m,r,c,x,e,s,f]),b=Q.useMemo(()=>eb(_,c),[_,c]),E=ob(_);return Q.createElement(Q.Fragment,null,g.map(w=>Q.createElement("link",{key:w,rel:"prefetch",as:"fetch",href:w,...i})),b.map(w=>Q.createElement("link",{key:w,rel:"modulepreload",href:w,...i})),E.map(({key:w,link:y})=>Q.createElement("link",{key:w,nonce:i.nonce,...y,crossOrigin:y.crossOrigin??i.crossOrigin})))}function ub(...s){return e=>{s.forEach(i=>{typeof i=="function"?i(e):i!=null&&(i.current=e)})}}var fb=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{fb&&(window.__reactRouterVersion="7.14.1")}catch{}function db({basename:s,children:e,unstable_useTransitions:i,window:r}){let l=Q.useRef();l.current==null&&(l.current=j1({window:r,v5Compat:!0}));let c=l.current,[f,p]=Q.useState({action:c.action,location:c.location}),m=Q.useCallback(h=>{i===!1?p(h):Q.startTransition(()=>p(h))},[i]);return Q.useLayoutEffect(()=>c.listen(m),[c,m]),Q.createElement(HS,{basename:s,children:e,location:f.location,navigationType:f.action,navigator:c,unstable_useTransitions:i})}var Gx=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Vx=Q.forwardRef(function({onClick:e,discover:i="render",prefetch:r="none",relative:l,reloadDocument:c,replace:f,unstable_mask:p,state:m,target:h,to:x,preventScrollReset:_,viewTransition:g,unstable_defaultShouldRevalidate:b,...E},w){let{basename:y,navigator:S,unstable_useTransitions:A}=Q.useContext(yi),N=typeof x=="string"&&Gx.test(x),D=Lx(x,y);x=D.to;let B=TS(x,{relative:l}),U=Ca(),F=null;if(p){let j=ap(p,[],U.unstable_mask?U.unstable_mask.pathname:"/",!0);y!=="/"&&(j.pathname=j.pathname==="/"?y:Ni([y,j.pathname])),F=S.createHref(j)}let[T,z,Y]=rb(r,E),G=gb(x,{replace:f,unstable_mask:p,state:m,target:h,preventScrollReset:_,relative:l,viewTransition:g,unstable_defaultShouldRevalidate:b,unstable_useTransitions:A});function J(j){e&&e(j),j.defaultPrevented||G(j)}let fe=!(D.isExternal||c),me=Q.createElement("a",{...E,...Y,href:(fe?F:void 0)||D.absoluteURL||B,onClick:fe?J:e,ref:ub(w,z),target:h,"data-discover":!N&&i==="render"?"true":void 0});return T&&!N?Q.createElement(Q.Fragment,null,me,Q.createElement(sb,{page:B})):me});Vx.displayName="Link";var hb=Q.forwardRef(function({"aria-current":e="page",caseSensitive:i=!1,className:r="",end:l=!1,style:c,to:f,viewTransition:p,children:m,...h},x){let _=rl(f,{relative:h.relative}),g=Ca(),b=Q.useContext(fu),{navigator:E,basename:w}=Q.useContext(yi),y=b!=null&&Sb(_)&&p===!0,S=E.encodeLocation?E.encodeLocation(_).pathname:_.pathname,A=g.pathname,N=b&&b.navigation&&b.navigation.location?b.navigation.location.pathname:null;i||(A=A.toLowerCase(),N=N?N.toLowerCase():null,S=S.toLowerCase()),N&&w&&(N=Ma(N,w)||N);const D=S!=="/"&&S.endsWith("/")?S.length-1:S.length;let B=A===S||!l&&A.startsWith(S)&&A.charAt(D)==="/",U=N!=null&&(N===S||!l&&N.startsWith(S)&&N.charAt(S.length)==="/"),F={isActive:B,isPending:U,isTransitioning:y},T=B?e:void 0,z;typeof r=="function"?z=r(F):z=[r,B?"active":null,U?"pending":null,y?"transitioning":null].filter(Boolean).join(" ");let Y=typeof c=="function"?c(F):c;return Q.createElement(Vx,{...h,"aria-current":T,className:z,ref:x,style:Y,to:f,viewTransition:p},typeof m=="function"?m(F):m)});hb.displayName="NavLink";var pb=Q.forwardRef(({discover:s="render",fetcherKey:e,navigate:i,reloadDocument:r,replace:l,state:c,method:f=jc,action:p,onSubmit:m,relative:h,preventScrollReset:x,viewTransition:_,unstable_defaultShouldRevalidate:g,...b},E)=>{let{unstable_useTransitions:w}=Q.useContext(yi),y=vb(),S=yb(p,{relative:h}),A=f.toLowerCase()==="get"?"get":"post",N=typeof p=="string"&&Gx.test(p),D=B=>{if(m&&m(B),B.defaultPrevented)return;B.preventDefault();let U=B.nativeEvent.submitter,F=U?.getAttribute("formmethod")||f,T=()=>y(U||B.currentTarget,{fetcherKey:e,method:F,navigate:i,replace:l,state:c,relative:h,preventScrollReset:x,viewTransition:_,unstable_defaultShouldRevalidate:g});w&&i!==!1?Q.startTransition(()=>T()):T()};return Q.createElement("form",{ref:E,method:A,action:S,onSubmit:r?m:D,...b,"data-discover":!N&&s==="render"?"true":void 0})});pb.displayName="Form";function mb(s){return`${s} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function qx(s){let e=Q.useContext(Ws);return nn(e,mb(s)),e}function gb(s,{target:e,replace:i,unstable_mask:r,state:l,preventScrollReset:c,relative:f,viewTransition:p,unstable_defaultShouldRevalidate:m,unstable_useTransitions:h}={}){let x=AS(),_=Ca(),g=rl(s,{relative:f});return Q.useCallback(b=>{if(XS(b,e)){b.preventDefault();let E=i!==void 0?i:el(_)===el(g),w=()=>x(s,{replace:E,unstable_mask:r,state:l,preventScrollReset:c,relative:f,viewTransition:p,unstable_defaultShouldRevalidate:m});h?Q.startTransition(()=>w()):w()}},[_,x,g,i,r,l,e,s,c,f,p,m,h])}var _b=0,xb=()=>`__${String(++_b)}__`;function vb(){let{router:s}=qx("useSubmit"),{basename:e}=Q.useContext(yi),i=FS(),r=s.fetch,l=s.navigate;return Q.useCallback(async(c,f={})=>{let{action:p,method:m,encType:h,formData:x,body:_}=QS(c,e);if(f.navigate===!1){let g=f.fetcherKey||xb();await r(g,i,f.action||p,{unstable_defaultShouldRevalidate:f.unstable_defaultShouldRevalidate,preventScrollReset:f.preventScrollReset,formData:x,body:_,formMethod:f.method||m,formEncType:f.encType||h,flushSync:f.flushSync})}else await l(f.action||p,{unstable_defaultShouldRevalidate:f.unstable_defaultShouldRevalidate,preventScrollReset:f.preventScrollReset,formData:x,body:_,formMethod:f.method||m,formEncType:f.encType||h,replace:f.replace,state:f.state,fromRouteId:i,flushSync:f.flushSync,viewTransition:f.viewTransition})},[r,l,e,i])}function yb(s,{relative:e}={}){let{basename:i}=Q.useContext(yi),r=Q.useContext(Ra);nn(r,"useFormAction must be used inside a RouteContext");let[l]=r.matches.slice(-1),c={...rl(s||".",{relative:e})},f=Ca();if(s==null){c.search=f.search;let p=new URLSearchParams(c.search),m=p.getAll("index");if(m.some(x=>x==="")){p.delete("index"),m.filter(_=>_).forEach(_=>p.append("index",_));let x=p.toString();c.search=x?`?${x}`:""}}return(!s||s===".")&&l.route.index&&(c.search=c.search?c.search.replace(/^\?/,"?index&"):"?index"),i!=="/"&&(c.pathname=c.pathname==="/"?i:Ni([i,c.pathname])),el(c)}function Sb(s,{relative:e}={}){let i=Q.useContext(Ox);nn(i!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=qx("useViewTransitionState"),l=rl(s,{relative:e});if(!i.isTransitioning)return!1;let c=Ma(i.currentLocation.pathname,r)||i.currentLocation.pathname,f=Ma(i.nextLocation.pathname,r)||i.nextLocation.pathname;return $c(l.pathname,f)!=null||$c(l.pathname,c)!=null}function bb(){const s=Q.useRef(null),e=Q.useRef(null),i=Q.useRef({x:0,y:0}),r=Q.useRef({x:0,y:0});return Q.useEffect(()=>{const l=p=>{i.current={x:p.clientX,y:p.clientY}};let c;const f=()=>{const p=s.current,m=e.current;if(!p||!m){c=requestAnimationFrame(f);return}const h=i.current,x=r.current;x.x+=(h.x-x.x)*.15,x.y+=(h.y-x.y)*.15,p.style.transform=`translate(${h.x-4}px, ${h.y-4}px)`,m.style.transform=`translate(${x.x-4}px, ${x.y-4}px)`,c=requestAnimationFrame(f)};return window.addEventListener("mousemove",l),c=requestAnimationFrame(f),()=>{window.removeEventListener("mousemove",l),cancelAnimationFrame(c)}},[]),I.jsxs(I.Fragment,{children:[I.jsx("div",{"code-path":"src/components/CustomCursor.tsx:42:7",ref:s,style:{position:"fixed",top:0,left:0,width:8,height:8,backgroundColor:"#ffffff",pointerEvents:"none",zIndex:9999,mixBlendMode:"exclusion"}}),I.jsx("div",{"code-path":"src/components/CustomCursor.tsx:50:7",ref:e,style:{position:"fixed",top:0,left:0,width:8,height:8,backgroundColor:"#b9f08e",pointerEvents:"none",zIndex:9998,opacity:.5,mixBlendMode:"screen"}})]})}function Eb({onSectionClick:s}){const[e,i]=Q.useState(!1);return Q.useEffect(()=>{const r=()=>i(window.scrollY>50);return window.addEventListener("scroll",r,{passive:!0}),()=>window.removeEventListener("scroll",r)},[]),I.jsx("nav",{"code-path":"src/components/Navigation.tsx:17:5",className:"fixed top-0 left-0 w-full font-mono text-xs tracking-widest",style:{height:48,backgroundColor:e?"rgba(5,5,5,0.95)":"rgba(5,5,5,0.7)",backdropFilter:"blur(8px)",borderBottom:"1px solid #111111",zIndex:100,transition:"background-color 0.2s"},children:I.jsxs("div",{"code-path":"src/components/Navigation.tsx:28:7",className:"flex items-center justify-between h-full px-6",children:[I.jsx("button",{"code-path":"src/components/Navigation.tsx:29:9",onClick:()=>s("hero"),className:"font-mono text-sm tracking-tighter uppercase terminal-hover px-3 py-1",children:"ROBOCORE"}),I.jsx("div",{"code-path":"src/components/Navigation.tsx:35:9",className:"flex gap-1",children:[{label:"ACADEMY",section:"hero"},{label:"CURRICULUM",section:"curriculum"},{label:"PROJECTS",section:"projects"},{label:"PROBLEM_SETS",section:"problems"},{label:"RESEARCH",section:"terminal"}].map(r=>I.jsx("button",{"code-path":"src/components/Navigation.tsx:43:13",onClick:()=>s(r.section),className:"font-mono text-xs tracking-widest uppercase px-4 py-1 terminal-hover",children:r.label},r.label))})]})})}const dp="184",Mb=0,T_=1,Tb=2,Xc=1,Ab=2,Jo=3,hr=0,Xn=1,va=2,Sa=0,ks=1,A_=2,R_=3,C_=4,Rb=5,zr=100,Cb=101,wb=102,Db=103,Lb=104,Nb=200,Ub=201,Ob=202,Pb=203,dh=204,hh=205,Ib=206,Fb=207,zb=208,Bb=209,kb=210,Hb=211,Gb=212,Vb=213,qb=214,ph=0,mh=1,gh=2,Gs=3,_h=4,xh=5,vh=6,yh=7,jx=0,jb=1,Wb=2,ji=0,Wx=1,Xx=2,Yx=3,Kx=4,Qx=5,Zx=6,Jx=7,$x=300,Vr=301,Vs=302,Dd=303,Ld=304,hu=306,Sh=1e3,ya=1001,bh=1002,Dn=1003,Xb=1004,Sc=1005,In=1006,Nd=1007,Hr=1008,vi=1009,ev=1010,tv=1011,tl=1012,hp=1013,Yi=1014,Vi=1015,Ta=1016,pp=1017,mp=1018,nl=1020,nv=35902,iv=35899,av=1021,rv=1022,Li=1023,Aa=1026,Gr=1027,sv=1028,gp=1029,qr=1030,_p=1031,xp=1033,Yc=33776,Kc=33777,Qc=33778,Zc=33779,Eh=35840,Mh=35841,Th=35842,Ah=35843,Rh=36196,Ch=37492,wh=37496,Dh=37488,Lh=37489,tu=37490,Nh=37491,Uh=37808,Oh=37809,Ph=37810,Ih=37811,Fh=37812,zh=37813,Bh=37814,kh=37815,Hh=37816,Gh=37817,Vh=37818,qh=37819,jh=37820,Wh=37821,Xh=36492,Yh=36494,Kh=36495,Qh=36283,Zh=36284,nu=36285,Jh=36286,Yb=3200,w_=0,Kb=1,fr="",xi="srgb",iu="srgb-linear",au="linear",zt="srgb",As=7680,D_=519,Qb=512,Zb=513,Jb=514,vp=515,$b=516,eE=517,yp=518,tE=519,L_=35044,N_="300 es",qi=2e3,ru=2001;function nE(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function su(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function iE(){const s=su("canvas");return s.style.display="block",s}const U_={};function O_(...s){const e="THREE."+s.shift();console.log(e,...s)}function ov(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=s[1];i&&i.isStackTrace?s[0]+=" "+i.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function nt(...s){s=ov(s);const e="THREE."+s.shift();{const i=s[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...s)}}function Mt(...s){s=ov(s);const e="THREE."+s.shift();{const i=s[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...s)}}function $h(...s){const e=s.join(" ");e in U_||(U_[e]=!0,nt(...s))}function aE(s,e,i){return new Promise(function(r,l){function c(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:l();break;case s.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:r()}}setTimeout(c,i)})}const rE={[ph]:mh,[gh]:vh,[_h]:yh,[Gs]:xh,[mh]:ph,[vh]:gh,[yh]:_h,[xh]:Gs};class Xr{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const l=r[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let c=0,f=l.length;c<f;c++)l[c].call(this,e);e.target=null}}}const On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ud=Math.PI/180,ep=180/Math.PI;function sl(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(On[s&255]+On[s>>8&255]+On[s>>16&255]+On[s>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[i&63|128]+On[i>>8&255]+"-"+On[i>>16&255]+On[i>>24&255]+On[r&255]+On[r>>8&255]+On[r>>16&255]+On[r>>24&255]).toLowerCase()}function Et(s,e,i){return Math.max(e,Math.min(i,s))}function sE(s,e){return(s%e+e)%e}function Od(s,e,i){return(1-i)*s+i*e}function jo(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Wn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Tp=class Tp{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Et(this.x,e.x,i.x),this.y=Et(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Et(this.x,e,i),this.y=Et(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Et(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Et(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),c=this.x-e.x,f=this.y-e.y;return this.x=c*r-f*l+e.x,this.y=c*l+f*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Tp.prototype.isVector2=!0;let Lt=Tp;class Xs{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,c,f,p){let m=r[l+0],h=r[l+1],x=r[l+2],_=r[l+3],g=c[f+0],b=c[f+1],E=c[f+2],w=c[f+3];if(_!==w||m!==g||h!==b||x!==E){let y=m*g+h*b+x*E+_*w;y<0&&(g=-g,b=-b,E=-E,w=-w,y=-y);let S=1-p;if(y<.9995){const A=Math.acos(y),N=Math.sin(A);S=Math.sin(S*A)/N,p=Math.sin(p*A)/N,m=m*S+g*p,h=h*S+b*p,x=x*S+E*p,_=_*S+w*p}else{m=m*S+g*p,h=h*S+b*p,x=x*S+E*p,_=_*S+w*p;const A=1/Math.sqrt(m*m+h*h+x*x+_*_);m*=A,h*=A,x*=A,_*=A}}e[i]=m,e[i+1]=h,e[i+2]=x,e[i+3]=_}static multiplyQuaternionsFlat(e,i,r,l,c,f){const p=r[l],m=r[l+1],h=r[l+2],x=r[l+3],_=c[f],g=c[f+1],b=c[f+2],E=c[f+3];return e[i]=p*E+x*_+m*b-h*g,e[i+1]=m*E+x*g+h*_-p*b,e[i+2]=h*E+x*b+p*g-m*_,e[i+3]=x*E-p*_-m*g-h*b,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,c=e._z,f=e._order,p=Math.cos,m=Math.sin,h=p(r/2),x=p(l/2),_=p(c/2),g=m(r/2),b=m(l/2),E=m(c/2);switch(f){case"XYZ":this._x=g*x*_+h*b*E,this._y=h*b*_-g*x*E,this._z=h*x*E+g*b*_,this._w=h*x*_-g*b*E;break;case"YXZ":this._x=g*x*_+h*b*E,this._y=h*b*_-g*x*E,this._z=h*x*E-g*b*_,this._w=h*x*_+g*b*E;break;case"ZXY":this._x=g*x*_-h*b*E,this._y=h*b*_+g*x*E,this._z=h*x*E+g*b*_,this._w=h*x*_-g*b*E;break;case"ZYX":this._x=g*x*_-h*b*E,this._y=h*b*_+g*x*E,this._z=h*x*E-g*b*_,this._w=h*x*_+g*b*E;break;case"YZX":this._x=g*x*_+h*b*E,this._y=h*b*_+g*x*E,this._z=h*x*E-g*b*_,this._w=h*x*_-g*b*E;break;case"XZY":this._x=g*x*_-h*b*E,this._y=h*b*_-g*x*E,this._z=h*x*E+g*b*_,this._w=h*x*_+g*b*E;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+f)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],c=i[8],f=i[1],p=i[5],m=i[9],h=i[2],x=i[6],_=i[10],g=r+p+_;if(g>0){const b=.5/Math.sqrt(g+1);this._w=.25/b,this._x=(x-m)*b,this._y=(c-h)*b,this._z=(f-l)*b}else if(r>p&&r>_){const b=2*Math.sqrt(1+r-p-_);this._w=(x-m)/b,this._x=.25*b,this._y=(l+f)/b,this._z=(c+h)/b}else if(p>_){const b=2*Math.sqrt(1+p-r-_);this._w=(c-h)/b,this._x=(l+f)/b,this._y=.25*b,this._z=(m+x)/b}else{const b=2*Math.sqrt(1+_-r-p);this._w=(f-l)/b,this._x=(c+h)/b,this._y=(m+x)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,c=e._z,f=e._w,p=i._x,m=i._y,h=i._z,x=i._w;return this._x=r*x+f*p+l*h-c*m,this._y=l*x+f*m+c*p-r*h,this._z=c*x+f*h+r*m-l*p,this._w=f*x-r*p-l*m-c*h,this._onChangeCallback(),this}slerp(e,i){let r=e._x,l=e._y,c=e._z,f=e._w,p=this.dot(e);p<0&&(r=-r,l=-l,c=-c,f=-f,p=-p);let m=1-i;if(p<.9995){const h=Math.acos(p),x=Math.sin(h);m=Math.sin(m*h)/x,i=Math.sin(i*h)/x,this._x=this._x*m+r*i,this._y=this._y*m+l*i,this._z=this._z*m+c*i,this._w=this._w*m+f*i,this._onChangeCallback()}else this._x=this._x*m+r*i,this._y=this._y*m+l*i,this._z=this._z*m+c*i,this._w=this._w*m+f*i,this.normalize();return this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ap=class Ap{constructor(e=0,i=0,r=0){this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(P_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(P_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*r+c[6]*l,this.y=c[1]*i+c[4]*r+c[7]*l,this.z=c[2]*i+c[5]*r+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=e.elements,f=1/(c[3]*i+c[7]*r+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*r+c[8]*l+c[12])*f,this.y=(c[1]*i+c[5]*r+c[9]*l+c[13])*f,this.z=(c[2]*i+c[6]*r+c[10]*l+c[14])*f,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,c=e.x,f=e.y,p=e.z,m=e.w,h=2*(f*l-p*r),x=2*(p*i-c*l),_=2*(c*r-f*i);return this.x=i+m*h+f*_-p*x,this.y=r+m*x+p*h-c*_,this.z=l+m*_+c*x-f*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*r+c[8]*l,this.y=c[1]*i+c[5]*r+c[9]*l,this.z=c[2]*i+c[6]*r+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Et(this.x,e.x,i.x),this.y=Et(this.y,e.y,i.y),this.z=Et(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Et(this.x,e,i),this.y=Et(this.y,e,i),this.z=Et(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Et(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,c=e.z,f=i.x,p=i.y,m=i.z;return this.x=l*m-c*p,this.y=c*f-r*m,this.z=r*p-l*f,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Pd.copy(this).projectOnVector(e),this.sub(Pd)}reflect(e){return this.sub(Pd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Et(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ap.prototype.isVector3=!0;let se=Ap;const Pd=new se,P_=new Xs,Rp=class Rp{constructor(e,i,r,l,c,f,p,m,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,f,p,m,h)}set(e,i,r,l,c,f,p,m,h){const x=this.elements;return x[0]=e,x[1]=l,x[2]=p,x[3]=i,x[4]=c,x[5]=m,x[6]=r,x[7]=f,x[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,f=r[0],p=r[3],m=r[6],h=r[1],x=r[4],_=r[7],g=r[2],b=r[5],E=r[8],w=l[0],y=l[3],S=l[6],A=l[1],N=l[4],D=l[7],B=l[2],U=l[5],F=l[8];return c[0]=f*w+p*A+m*B,c[3]=f*y+p*N+m*U,c[6]=f*S+p*D+m*F,c[1]=h*w+x*A+_*B,c[4]=h*y+x*N+_*U,c[7]=h*S+x*D+_*F,c[2]=g*w+b*A+E*B,c[5]=g*y+b*N+E*U,c[8]=g*S+b*D+E*F,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],f=e[4],p=e[5],m=e[6],h=e[7],x=e[8];return i*f*x-i*p*h-r*c*x+r*p*m+l*c*h-l*f*m}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],f=e[4],p=e[5],m=e[6],h=e[7],x=e[8],_=x*f-p*h,g=p*m-x*c,b=h*c-f*m,E=i*_+r*g+l*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/E;return e[0]=_*w,e[1]=(l*h-x*r)*w,e[2]=(p*r-l*f)*w,e[3]=g*w,e[4]=(x*i-l*m)*w,e[5]=(l*c-p*i)*w,e[6]=b*w,e[7]=(r*m-h*i)*w,e[8]=(f*i-r*c)*w,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,c,f,p){const m=Math.cos(c),h=Math.sin(c);return this.set(r*m,r*h,-r*(m*f+h*p)+f+e,-l*h,l*m,-l*(-h*f+m*p)+p+i,0,0,1),this}scale(e,i){return this.premultiply(Id.makeScale(e,i)),this}rotate(e){return this.premultiply(Id.makeRotation(-e)),this}translate(e,i){return this.premultiply(Id.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Rp.prototype.isMatrix3=!0;let st=Rp;const Id=new st,I_=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),F_=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function oE(){const s={enabled:!0,workingColorSpace:iu,spaces:{},convert:function(l,c,f){return this.enabled===!1||c===f||!c||!f||(this.spaces[c].transfer===zt&&(l.r=ba(l.r),l.g=ba(l.g),l.b=ba(l.b)),this.spaces[c].primaries!==this.spaces[f].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[f].fromXYZ)),this.spaces[f].transfer===zt&&(l.r=Hs(l.r),l.g=Hs(l.g),l.b=Hs(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===fr?au:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,f){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[f].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return $h("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return $h("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(l,c)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[iu]:{primaries:e,whitePoint:r,transfer:au,toXYZ:I_,fromXYZ:F_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:xi},outputColorSpaceConfig:{drawingBufferColorSpace:xi}},[xi]:{primaries:e,whitePoint:r,transfer:zt,toXYZ:I_,fromXYZ:F_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:xi}}}),s}const bt=oE();function ba(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Hs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Rs;class lE{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Rs===void 0&&(Rs=su("canvas")),Rs.width=e.width,Rs.height=e.height;const l=Rs.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),r=Rs}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=su("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),c=l.data;for(let f=0;f<c.length;f++)c[f]=ba(c[f]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(ba(i[r]/255)*255):i[r]=ba(i[r]);return{data:i,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let cE=0;class Sp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cE++}),this.uuid=sl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let f=0,p=l.length;f<p;f++)l[f].isDataTexture?c.push(Fd(l[f].image)):c.push(Fd(l[f]))}else c=Fd(l);r.url=c}return i||(e.images[this.uuid]=r),r}}function Fd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?lE.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}let uE=0;const zd=new se;class Fn extends Xr{constructor(e=Fn.DEFAULT_IMAGE,i=Fn.DEFAULT_MAPPING,r=ya,l=ya,c=In,f=Hr,p=Li,m=vi,h=Fn.DEFAULT_ANISOTROPY,x=fr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uE++}),this.uuid=sl(),this.name="",this.source=new Sp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=c,this.minFilter=f,this.anisotropy=h,this.format=p,this.internalFormat=null,this.type=m,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(zd).x}get height(){return this.source.getSize(zd).y}get depth(){return this.source.getSize(zd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){nt(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){nt(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&r&&l.isVector2&&r.isVector2||l&&r&&l.isVector3&&r.isVector3||l&&r&&l.isMatrix3&&r.isMatrix3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$x)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sh:e.x=e.x-Math.floor(e.x);break;case ya:e.x=e.x<0?0:1;break;case bh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sh:e.y=e.y-Math.floor(e.y);break;case ya:e.y=e.y<0?0:1;break;case bh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=$x;Fn.DEFAULT_ANISOTROPY=1;const Cp=class Cp{constructor(e=0,i=0,r=0,l=1){this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=this.w,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*l+f[12]*c,this.y=f[1]*i+f[5]*r+f[9]*l+f[13]*c,this.z=f[2]*i+f[6]*r+f[10]*l+f[14]*c,this.w=f[3]*i+f[7]*r+f[11]*l+f[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,c;const m=e.elements,h=m[0],x=m[4],_=m[8],g=m[1],b=m[5],E=m[9],w=m[2],y=m[6],S=m[10];if(Math.abs(x-g)<.01&&Math.abs(_-w)<.01&&Math.abs(E-y)<.01){if(Math.abs(x+g)<.1&&Math.abs(_+w)<.1&&Math.abs(E+y)<.1&&Math.abs(h+b+S-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const N=(h+1)/2,D=(b+1)/2,B=(S+1)/2,U=(x+g)/4,F=(_+w)/4,T=(E+y)/4;return N>D&&N>B?N<.01?(r=0,l=.707106781,c=.707106781):(r=Math.sqrt(N),l=U/r,c=F/r):D>B?D<.01?(r=.707106781,l=0,c=.707106781):(l=Math.sqrt(D),r=U/l,c=T/l):B<.01?(r=.707106781,l=.707106781,c=0):(c=Math.sqrt(B),r=F/c,l=T/c),this.set(r,l,c,i),this}let A=Math.sqrt((y-E)*(y-E)+(_-w)*(_-w)+(g-x)*(g-x));return Math.abs(A)<.001&&(A=1),this.x=(y-E)/A,this.y=(_-w)/A,this.z=(g-x)/A,this.w=Math.acos((h+b+S-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Et(this.x,e.x,i.x),this.y=Et(this.y,e.y,i.y),this.z=Et(this.z,e.z,i.z),this.w=Et(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Et(this.x,e,i),this.y=Et(this.y,e,i),this.z=Et(this.z,e,i),this.w=Et(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Et(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Cp.prototype.isVector4=!0;let un=Cp;class fE extends Xr{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new un(0,0,e,i),this.scissorTest=!1,this.viewport=new un(0,0,e,i),this.textures=[];const l={width:e,height:i,depth:r.depth},c=new Fn(l),f=r.count;for(let p=0;p<f;p++)this.textures[p]=c.clone(),this.textures[p].isRenderTargetTexture=!0,this.textures[p].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const i={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Sp(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wi extends fE{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class lv extends Fn{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=ya,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class dE extends Fn{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=ya,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const uu=class uu{constructor(e,i,r,l,c,f,p,m,h,x,_,g,b,E,w,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,f,p,m,h,x,_,g,b,E,w,y)}set(e,i,r,l,c,f,p,m,h,x,_,g,b,E,w,y){const S=this.elements;return S[0]=e,S[4]=i,S[8]=r,S[12]=l,S[1]=c,S[5]=f,S[9]=p,S[13]=m,S[2]=h,S[6]=x,S[10]=_,S[14]=g,S[3]=b,S[7]=E,S[11]=w,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new uu().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return this.determinant()===0?(e.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const i=this.elements,r=e.elements,l=1/Cs.setFromMatrixColumn(e,0).length(),c=1/Cs.setFromMatrixColumn(e,1).length(),f=1/Cs.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*c,i[5]=r[5]*c,i[6]=r[6]*c,i[7]=0,i[8]=r[8]*f,i[9]=r[9]*f,i[10]=r[10]*f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,c=e.z,f=Math.cos(r),p=Math.sin(r),m=Math.cos(l),h=Math.sin(l),x=Math.cos(c),_=Math.sin(c);if(e.order==="XYZ"){const g=f*x,b=f*_,E=p*x,w=p*_;i[0]=m*x,i[4]=-m*_,i[8]=h,i[1]=b+E*h,i[5]=g-w*h,i[9]=-p*m,i[2]=w-g*h,i[6]=E+b*h,i[10]=f*m}else if(e.order==="YXZ"){const g=m*x,b=m*_,E=h*x,w=h*_;i[0]=g+w*p,i[4]=E*p-b,i[8]=f*h,i[1]=f*_,i[5]=f*x,i[9]=-p,i[2]=b*p-E,i[6]=w+g*p,i[10]=f*m}else if(e.order==="ZXY"){const g=m*x,b=m*_,E=h*x,w=h*_;i[0]=g-w*p,i[4]=-f*_,i[8]=E+b*p,i[1]=b+E*p,i[5]=f*x,i[9]=w-g*p,i[2]=-f*h,i[6]=p,i[10]=f*m}else if(e.order==="ZYX"){const g=f*x,b=f*_,E=p*x,w=p*_;i[0]=m*x,i[4]=E*h-b,i[8]=g*h+w,i[1]=m*_,i[5]=w*h+g,i[9]=b*h-E,i[2]=-h,i[6]=p*m,i[10]=f*m}else if(e.order==="YZX"){const g=f*m,b=f*h,E=p*m,w=p*h;i[0]=m*x,i[4]=w-g*_,i[8]=E*_+b,i[1]=_,i[5]=f*x,i[9]=-p*x,i[2]=-h*x,i[6]=b*_+E,i[10]=g-w*_}else if(e.order==="XZY"){const g=f*m,b=f*h,E=p*m,w=p*h;i[0]=m*x,i[4]=-_,i[8]=h*x,i[1]=g*_+w,i[5]=f*x,i[9]=b*_-E,i[2]=E*_-b,i[6]=p*x,i[10]=w*_+g}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hE,e,pE)}lookAt(e,i,r){const l=this.elements;return ai.subVectors(e,i),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),rr.crossVectors(r,ai),rr.lengthSq()===0&&(Math.abs(r.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),rr.crossVectors(r,ai)),rr.normalize(),bc.crossVectors(ai,rr),l[0]=rr.x,l[4]=bc.x,l[8]=ai.x,l[1]=rr.y,l[5]=bc.y,l[9]=ai.y,l[2]=rr.z,l[6]=bc.z,l[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,f=r[0],p=r[4],m=r[8],h=r[12],x=r[1],_=r[5],g=r[9],b=r[13],E=r[2],w=r[6],y=r[10],S=r[14],A=r[3],N=r[7],D=r[11],B=r[15],U=l[0],F=l[4],T=l[8],z=l[12],Y=l[1],G=l[5],J=l[9],fe=l[13],me=l[2],j=l[6],O=l[10],k=l[14],le=l[3],_e=l[7],Ee=l[11],P=l[15];return c[0]=f*U+p*Y+m*me+h*le,c[4]=f*F+p*G+m*j+h*_e,c[8]=f*T+p*J+m*O+h*Ee,c[12]=f*z+p*fe+m*k+h*P,c[1]=x*U+_*Y+g*me+b*le,c[5]=x*F+_*G+g*j+b*_e,c[9]=x*T+_*J+g*O+b*Ee,c[13]=x*z+_*fe+g*k+b*P,c[2]=E*U+w*Y+y*me+S*le,c[6]=E*F+w*G+y*j+S*_e,c[10]=E*T+w*J+y*O+S*Ee,c[14]=E*z+w*fe+y*k+S*P,c[3]=A*U+N*Y+D*me+B*le,c[7]=A*F+N*G+D*j+B*_e,c[11]=A*T+N*J+D*O+B*Ee,c[15]=A*z+N*fe+D*k+B*P,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],c=e[12],f=e[1],p=e[5],m=e[9],h=e[13],x=e[2],_=e[6],g=e[10],b=e[14],E=e[3],w=e[7],y=e[11],S=e[15],A=m*b-h*g,N=p*b-h*_,D=p*g-m*_,B=f*b-h*x,U=f*g-m*x,F=f*_-p*x;return i*(w*A-y*N+S*D)-r*(E*A-y*B+S*U)+l*(E*N-w*B+S*F)-c*(E*D-w*U+y*F)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],f=e[4],p=e[5],m=e[6],h=e[7],x=e[8],_=e[9],g=e[10],b=e[11],E=e[12],w=e[13],y=e[14],S=e[15],A=i*p-r*f,N=i*m-l*f,D=i*h-c*f,B=r*m-l*p,U=r*h-c*p,F=l*h-c*m,T=x*w-_*E,z=x*y-g*E,Y=x*S-b*E,G=_*y-g*w,J=_*S-b*w,fe=g*S-b*y,me=A*fe-N*J+D*G+B*Y-U*z+F*T;if(me===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const j=1/me;return e[0]=(p*fe-m*J+h*G)*j,e[1]=(l*J-r*fe-c*G)*j,e[2]=(w*F-y*U+S*B)*j,e[3]=(g*U-_*F-b*B)*j,e[4]=(m*Y-f*fe-h*z)*j,e[5]=(i*fe-l*Y+c*z)*j,e[6]=(y*D-E*F-S*N)*j,e[7]=(x*F-g*D+b*N)*j,e[8]=(f*J-p*Y+h*T)*j,e[9]=(r*Y-i*J-c*T)*j,e[10]=(E*U-w*D+S*A)*j,e[11]=(_*D-x*U-b*A)*j,e[12]=(p*z-f*G-m*T)*j,e[13]=(i*G-r*z+l*T)*j,e[14]=(w*N-E*B-y*A)*j,e[15]=(x*B-_*N+g*A)*j,this}scale(e){const i=this.elements,r=e.x,l=e.y,c=e.z;return i[0]*=r,i[4]*=l,i[8]*=c,i[1]*=r,i[5]*=l,i[9]*=c,i[2]*=r,i[6]*=l,i[10]*=c,i[3]*=r,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),c=1-r,f=e.x,p=e.y,m=e.z,h=c*f,x=c*p;return this.set(h*f+r,h*p-l*m,h*m+l*p,0,h*p+l*m,x*p+r,x*m-l*f,0,h*m-l*p,x*m+l*f,c*m*m+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,c,f){return this.set(1,r,c,0,e,1,f,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,c=i._x,f=i._y,p=i._z,m=i._w,h=c+c,x=f+f,_=p+p,g=c*h,b=c*x,E=c*_,w=f*x,y=f*_,S=p*_,A=m*h,N=m*x,D=m*_,B=r.x,U=r.y,F=r.z;return l[0]=(1-(w+S))*B,l[1]=(b+D)*B,l[2]=(E-N)*B,l[3]=0,l[4]=(b-D)*U,l[5]=(1-(g+S))*U,l[6]=(y+A)*U,l[7]=0,l[8]=(E+N)*F,l[9]=(y-A)*F,l[10]=(1-(g+w))*F,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];const c=this.determinant();if(c===0)return r.set(1,1,1),i.identity(),this;let f=Cs.set(l[0],l[1],l[2]).length();const p=Cs.set(l[4],l[5],l[6]).length(),m=Cs.set(l[8],l[9],l[10]).length();c<0&&(f=-f),Ai.copy(this);const h=1/f,x=1/p,_=1/m;return Ai.elements[0]*=h,Ai.elements[1]*=h,Ai.elements[2]*=h,Ai.elements[4]*=x,Ai.elements[5]*=x,Ai.elements[6]*=x,Ai.elements[8]*=_,Ai.elements[9]*=_,Ai.elements[10]*=_,i.setFromRotationMatrix(Ai),r.x=f,r.y=p,r.z=m,this}makePerspective(e,i,r,l,c,f,p=qi,m=!1){const h=this.elements,x=2*c/(i-e),_=2*c/(r-l),g=(i+e)/(i-e),b=(r+l)/(r-l);let E,w;if(m)E=c/(f-c),w=f*c/(f-c);else if(p===qi)E=-(f+c)/(f-c),w=-2*f*c/(f-c);else if(p===ru)E=-f/(f-c),w=-f*c/(f-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+p);return h[0]=x,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=_,h[9]=b,h[13]=0,h[2]=0,h[6]=0,h[10]=E,h[14]=w,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,i,r,l,c,f,p=qi,m=!1){const h=this.elements,x=2/(i-e),_=2/(r-l),g=-(i+e)/(i-e),b=-(r+l)/(r-l);let E,w;if(m)E=1/(f-c),w=f/(f-c);else if(p===qi)E=-2/(f-c),w=-(f+c)/(f-c);else if(p===ru)E=-1/(f-c),w=-c/(f-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+p);return h[0]=x,h[4]=0,h[8]=0,h[12]=g,h[1]=0,h[5]=_,h[9]=0,h[13]=b,h[2]=0,h[6]=0,h[10]=E,h[14]=w,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}};uu.prototype.isMatrix4=!0;let vn=uu;const Cs=new se,Ai=new vn,hE=new se(0,0,0),pE=new se(1,1,1),rr=new se,bc=new se,ai=new se,z_=new vn,B_=new Xs;class jr{constructor(e=0,i=0,r=0,l=jr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,c=l[0],f=l[4],p=l[8],m=l[1],h=l[5],x=l[9],_=l[2],g=l[6],b=l[10];switch(i){case"XYZ":this._y=Math.asin(Et(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-x,b),this._z=Math.atan2(-f,c)):(this._x=Math.atan2(g,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(p,b),this._z=Math.atan2(m,h)):(this._y=Math.atan2(-_,c),this._z=0);break;case"ZXY":this._x=Math.asin(Et(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-_,b),this._z=Math.atan2(-f,h)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-Et(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(g,b),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-f,h));break;case"YZX":this._z=Math.asin(Et(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-x,h),this._y=Math.atan2(-_,c)):(this._x=0,this._y=Math.atan2(p,b));break;case"XZY":this._z=Math.asin(-Et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(g,h),this._y=Math.atan2(p,c)):(this._x=Math.atan2(-x,b),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return z_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(z_,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return B_.setFromEuler(this),this.setFromQuaternion(B_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}jr.DEFAULT_ORDER="XYZ";class cv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mE=0;const k_=new se,ws=new Xs,pa=new vn,Ec=new se,Wo=new se,gE=new se,_E=new Xs,H_=new se(1,0,0),G_=new se(0,1,0),V_=new se(0,0,1),q_={type:"added"},xE={type:"removed"},Ds={type:"childadded",child:null},Bd={type:"childremoved",child:null};class si extends Xr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mE++}),this.uuid=sl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=si.DEFAULT_UP.clone();const e=new se,i=new jr,r=new Xs,l=new se(1,1,1);function c(){r.setFromEuler(i,!1)}function f(){i.setFromQuaternion(r,void 0,!1)}i._onChange(c),r._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new vn},normalMatrix:{value:new st}}),this.matrix=new vn,this.matrixWorld=new vn,this.matrixAutoUpdate=si.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return ws.setFromAxisAngle(e,i),this.quaternion.multiply(ws),this}rotateOnWorldAxis(e,i){return ws.setFromAxisAngle(e,i),this.quaternion.premultiply(ws),this}rotateX(e){return this.rotateOnAxis(H_,e)}rotateY(e){return this.rotateOnAxis(G_,e)}rotateZ(e){return this.rotateOnAxis(V_,e)}translateOnAxis(e,i){return k_.copy(e).applyQuaternion(this.quaternion),this.position.add(k_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(H_,e)}translateY(e){return this.translateOnAxis(G_,e)}translateZ(e){return this.translateOnAxis(V_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pa.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?Ec.copy(e):Ec.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pa.lookAt(Wo,Ec,this.up):pa.lookAt(Ec,Wo,this.up),this.quaternion.setFromRotationMatrix(pa),l&&(pa.extractRotation(l.matrixWorld),ws.setFromRotationMatrix(pa),this.quaternion.premultiply(ws.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(Mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(q_),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):Mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(xE),Bd.child=e,this.dispatchEvent(Bd),Bd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pa.multiply(e.parent.matrixWorld)),e.applyMatrix4(pa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(q_),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const f=this.children[r].getObjectByProperty(e,i);if(f!==void 0)return f}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,e,gE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,_E,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,r=e.y,l=e.z,c=this.matrix.elements;c[12]+=i-c[0]*i-c[4]*r-c[8]*l,c[13]+=r-c[1]*i-c[5]*r-c[9]*l,c[14]+=l-c[2]*i-c[6]*r-c[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),this.static!==!1&&(l.static=this.static),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(p=>({...p,boundingBox:p.boundingBox?p.boundingBox.toJSON():void 0,boundingSphere:p.boundingSphere?p.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(p=>({...p})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(p,m){return p[m.uuid]===void 0&&(p[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const p=this.geometry.parameters;if(p!==void 0&&p.shapes!==void 0){const m=p.shapes;if(Array.isArray(m))for(let h=0,x=m.length;h<x;h++){const _=m[h];c(e.shapes,_)}else c(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const p=[];for(let m=0,h=this.material.length;m<h;m++)p.push(c(e.materials,this.material[m]));l.material=p}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let p=0;p<this.children.length;p++)l.children.push(this.children[p].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let p=0;p<this.animations.length;p++){const m=this.animations[p];l.animations.push(c(e.animations,m))}}if(i){const p=f(e.geometries),m=f(e.materials),h=f(e.textures),x=f(e.images),_=f(e.shapes),g=f(e.skeletons),b=f(e.animations),E=f(e.nodes);p.length>0&&(r.geometries=p),m.length>0&&(r.materials=m),h.length>0&&(r.textures=h),x.length>0&&(r.images=x),_.length>0&&(r.shapes=_),g.length>0&&(r.skeletons=g),b.length>0&&(r.animations=b),E.length>0&&(r.nodes=E)}return r.object=l,r;function f(p){const m=[];for(const h in p){const x=p[h];delete x.metadata,m.push(x)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}si.DEFAULT_UP=new se(0,1,0);si.DEFAULT_MATRIX_AUTO_UPDATE=!0;si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Mc extends si{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vE={type:"move"};class kd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new se,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new se),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new se,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new se,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,c=null,f=null;const p=this._targetRay,m=this._grip,h=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(h&&e.hand){f=!0;for(const w of e.hand.values()){const y=i.getJointPose(w,r),S=this._getHandJoint(h,w);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const x=h.joints["index-finger-tip"],_=h.joints["thumb-tip"],g=x.position.distanceTo(_.position),b=.02,E=.005;h.inputState.pinching&&g>b+E?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&g<=b-E&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,r),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:e,target:this})));p!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&c!==null&&(l=c),l!==null&&(p.matrix.fromArray(l.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,l.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(l.linearVelocity)):p.hasLinearVelocity=!1,l.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(l.angularVelocity)):p.hasAngularVelocity=!1,this.dispatchEvent(vE)))}return p!==null&&(p.visible=l!==null),m!==null&&(m.visible=c!==null),h!==null&&(h.visible=f!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new Mc;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}const uv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sr={h:0,s:0,l:0},Tc={h:0,s:0,l:0};function Hd(s,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?s+(e-s)*6*i:i<1/2?e:i<2/3?s+(e-s)*6*(2/3-i):s}class Vt{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=xi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,i),this}setRGB(e,i,r,l=bt.workingColorSpace){return this.r=e,this.g=i,this.b=r,bt.colorSpaceToWorking(this,l),this}setHSL(e,i,r,l=bt.workingColorSpace){if(e=sE(e,1),i=Et(i,0,1),r=Et(r,0,1),i===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+i):r+i-r*i,f=2*r-c;this.r=Hd(f,c,e+1/3),this.g=Hd(f,c,e),this.b=Hd(f,c,e-1/3)}return bt.colorSpaceToWorking(this,l),this}setStyle(e,i=xi){function r(c){c!==void 0&&parseFloat(c)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const f=l[1],p=l[2];switch(f){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:nt("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],f=c.length;if(f===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(f===6)return this.setHex(parseInt(c,16),i);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=xi){const r=uv[e.toLowerCase()];return r!==void 0?this.setHex(r,i):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ba(e.r),this.g=ba(e.g),this.b=ba(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xi){return bt.workingToColorSpace(Pn.copy(this),e),Math.round(Et(Pn.r*255,0,255))*65536+Math.round(Et(Pn.g*255,0,255))*256+Math.round(Et(Pn.b*255,0,255))}getHexString(e=xi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=bt.workingColorSpace){bt.workingToColorSpace(Pn.copy(this),i);const r=Pn.r,l=Pn.g,c=Pn.b,f=Math.max(r,l,c),p=Math.min(r,l,c);let m,h;const x=(p+f)/2;if(p===f)m=0,h=0;else{const _=f-p;switch(h=x<=.5?_/(f+p):_/(2-f-p),f){case r:m=(l-c)/_+(l<c?6:0);break;case l:m=(c-r)/_+2;break;case c:m=(r-l)/_+4;break}m/=6}return e.h=m,e.s=h,e.l=x,e}getRGB(e,i=bt.workingColorSpace){return bt.workingToColorSpace(Pn.copy(this),i),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=xi){bt.workingToColorSpace(Pn.copy(this),e);const i=Pn.r,r=Pn.g,l=Pn.b;return e!==xi?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(sr),this.setHSL(sr.h+e,sr.s+i,sr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(sr),e.getHSL(Tc);const r=Od(sr.h,Tc.h,i),l=Od(sr.s,Tc.s,i),c=Od(sr.l,Tc.l,i);return this.setHSL(r,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*r+c[6]*l,this.g=c[1]*i+c[4]*r+c[7]*l,this.b=c[2]*i+c[5]*r+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pn=new Vt;Vt.NAMES=uv;class yE extends si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jr,this.environmentIntensity=1,this.environmentRotation=new jr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Ri=new se,ma=new se,Gd=new se,ga=new se,Ls=new se,Ns=new se,j_=new se,Vd=new se,qd=new se,jd=new se,Wd=new un,Xd=new un,Yd=new un;class Di{constructor(e=new se,i=new se,r=new se){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),Ri.subVectors(e,i),l.cross(Ri);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,r,l,c){Ri.subVectors(l,i),ma.subVectors(r,i),Gd.subVectors(e,i);const f=Ri.dot(Ri),p=Ri.dot(ma),m=Ri.dot(Gd),h=ma.dot(ma),x=ma.dot(Gd),_=f*h-p*p;if(_===0)return c.set(0,0,0),null;const g=1/_,b=(h*m-p*x)*g,E=(f*x-p*m)*g;return c.set(1-b-E,E,b)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,ga)===null?!1:ga.x>=0&&ga.y>=0&&ga.x+ga.y<=1}static getInterpolation(e,i,r,l,c,f,p,m){return this.getBarycoord(e,i,r,l,ga)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,ga.x),m.addScaledVector(f,ga.y),m.addScaledVector(p,ga.z),m)}static getInterpolatedAttribute(e,i,r,l,c,f){return Wd.setScalar(0),Xd.setScalar(0),Yd.setScalar(0),Wd.fromBufferAttribute(e,i),Xd.fromBufferAttribute(e,r),Yd.fromBufferAttribute(e,l),f.setScalar(0),f.addScaledVector(Wd,c.x),f.addScaledVector(Xd,c.y),f.addScaledVector(Yd,c.z),f}static isFrontFacing(e,i,r,l){return Ri.subVectors(r,i),ma.subVectors(e,i),Ri.cross(ma).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ri.subVectors(this.c,this.b),ma.subVectors(this.a,this.b),Ri.cross(ma).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Di.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Di.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,c){return Di.getInterpolation(e,this.a,this.b,this.c,i,r,l,c)}containsPoint(e){return Di.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Di.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,c=this.c;let f,p;Ls.subVectors(l,r),Ns.subVectors(c,r),Vd.subVectors(e,r);const m=Ls.dot(Vd),h=Ns.dot(Vd);if(m<=0&&h<=0)return i.copy(r);qd.subVectors(e,l);const x=Ls.dot(qd),_=Ns.dot(qd);if(x>=0&&_<=x)return i.copy(l);const g=m*_-x*h;if(g<=0&&m>=0&&x<=0)return f=m/(m-x),i.copy(r).addScaledVector(Ls,f);jd.subVectors(e,c);const b=Ls.dot(jd),E=Ns.dot(jd);if(E>=0&&b<=E)return i.copy(c);const w=b*h-m*E;if(w<=0&&h>=0&&E<=0)return p=h/(h-E),i.copy(r).addScaledVector(Ns,p);const y=x*E-b*_;if(y<=0&&_-x>=0&&b-E>=0)return j_.subVectors(c,l),p=(_-x)/(_-x+(b-E)),i.copy(l).addScaledVector(j_,p);const S=1/(y+w+g);return f=w*S,p=g*S,i.copy(r).addScaledVector(Ls,f).addScaledVector(Ns,p)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ol{constructor(e=new se(1/0,1/0,1/0),i=new se(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Ci.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Ci.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Ci.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const c=r.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let f=0,p=c.count;f<p;f++)e.isMesh===!0?e.getVertexPosition(f,Ci):Ci.fromBufferAttribute(c,f),Ci.applyMatrix4(e.matrixWorld),this.expandByPoint(Ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ac.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Ac.copy(r.boundingBox)),Ac.applyMatrix4(e.matrixWorld),this.union(Ac)}const l=e.children;for(let c=0,f=l.length;c<f;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ci),Ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xo),Rc.subVectors(this.max,Xo),Us.subVectors(e.a,Xo),Os.subVectors(e.b,Xo),Ps.subVectors(e.c,Xo),or.subVectors(Os,Us),lr.subVectors(Ps,Os),Ur.subVectors(Us,Ps);let i=[0,-or.z,or.y,0,-lr.z,lr.y,0,-Ur.z,Ur.y,or.z,0,-or.x,lr.z,0,-lr.x,Ur.z,0,-Ur.x,-or.y,or.x,0,-lr.y,lr.x,0,-Ur.y,Ur.x,0];return!Kd(i,Us,Os,Ps,Rc)||(i=[1,0,0,0,1,0,0,0,1],!Kd(i,Us,Os,Ps,Rc))?!1:(Cc.crossVectors(or,lr),i=[Cc.x,Cc.y,Cc.z],Kd(i,Us,Os,Ps,Rc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_a[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_a[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_a[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_a[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_a[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_a[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_a[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_a[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_a),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const _a=[new se,new se,new se,new se,new se,new se,new se,new se],Ci=new se,Ac=new ol,Us=new se,Os=new se,Ps=new se,or=new se,lr=new se,Ur=new se,Xo=new se,Rc=new se,Cc=new se,Or=new se;function Kd(s,e,i,r,l){for(let c=0,f=s.length-3;c<=f;c+=3){Or.fromArray(s,c);const p=l.x*Math.abs(Or.x)+l.y*Math.abs(Or.y)+l.z*Math.abs(Or.z),m=e.dot(Or),h=i.dot(Or),x=r.dot(Or);if(Math.max(-Math.max(m,h,x),Math.min(m,h,x))>p)return!1}return!0}const gn=new se,wc=new Lt;let SE=0;class Xi extends Xr{constructor(e,i,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:SE++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=L_,this.updateRanges=[],this.gpuType=Vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)wc.fromBufferAttribute(this,i),wc.applyMatrix3(e),this.setXY(i,wc.x,wc.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)gn.fromBufferAttribute(this,i),gn.applyMatrix3(e),this.setXYZ(i,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)gn.fromBufferAttribute(this,i),gn.applyMatrix4(e),this.setXYZ(i,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)gn.fromBufferAttribute(this,i),gn.applyNormalMatrix(e),this.setXYZ(i,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)gn.fromBufferAttribute(this,i),gn.transformDirection(e),this.setXYZ(i,gn.x,gn.y,gn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=jo(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=Wn(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=jo(i,this.array)),i}setX(e,i){return this.normalized&&(i=Wn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=jo(i,this.array)),i}setY(e,i){return this.normalized&&(i=Wn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=jo(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Wn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=jo(i,this.array)),i}setW(e,i){return this.normalized&&(i=Wn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=Wn(i,this.array),r=Wn(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=Wn(i,this.array),r=Wn(r,this.array),l=Wn(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,c){return e*=this.itemSize,this.normalized&&(i=Wn(i,this.array),r=Wn(r,this.array),l=Wn(l,this.array),c=Wn(c,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==L_&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class fv extends Xi{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class dv extends Xi{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class Ea extends Xi{constructor(e,i,r){super(new Float32Array(e),i,r)}}const bE=new ol,Yo=new se,Qd=new se;class bp{constructor(e=new se,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):bE.setFromPoints(e).getCenter(r);let l=0;for(let c=0,f=e.length;c<f;c++)l=Math.max(l,r.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yo.subVectors(e,this.center);const i=Yo.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(Yo,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yo.copy(e.center).add(Qd)),this.expandByPoint(Yo.copy(e.center).sub(Qd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let EE=0;const _i=new vn,Zd=new si,Is=new se,ri=new ol,Ko=new ol,En=new se;class wa extends Xr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:EE++}),this.uuid=sl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nE(e)?dv:fv)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new st().getNormalMatrix(e);r.applyNormalMatrix(c),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,i,r){return _i.makeTranslation(e,i,r),this.applyMatrix4(_i),this}scale(e,i,r){return _i.makeScale(e,i,r),this.applyMatrix4(_i),this}lookAt(e){return Zd.lookAt(e),Zd.updateMatrix(),this.applyMatrix4(Zd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,c=e.length;l<c;l++){const f=e[l];r.push(f.x,f.y,f.z||0)}this.setAttribute("position",new Ea(r,3))}else{const r=Math.min(e.length,i.count);for(let l=0;l<r;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ol);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new se(-1/0,-1/0,-1/0),new se(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const c=i[r];ri.setFromBufferAttribute(c),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bp);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new se,1/0);return}if(e){const r=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),i)for(let c=0,f=i.length;c<f;c++){const p=i[c];Ko.setFromBufferAttribute(p),this.morphTargetsRelative?(En.addVectors(ri.min,Ko.min),ri.expandByPoint(En),En.addVectors(ri.max,Ko.max),ri.expandByPoint(En)):(ri.expandByPoint(Ko.min),ri.expandByPoint(Ko.max))}ri.getCenter(r);let l=0;for(let c=0,f=e.count;c<f;c++)En.fromBufferAttribute(e,c),l=Math.max(l,r.distanceToSquared(En));if(i)for(let c=0,f=i.length;c<f;c++){const p=i[c],m=this.morphTargetsRelative;for(let h=0,x=p.count;h<x;h++)En.fromBufferAttribute(p,h),m&&(Is.fromBufferAttribute(e,h),En.add(Is)),l=Math.max(l,r.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xi(new Float32Array(4*r.count),4));const f=this.getAttribute("tangent"),p=[],m=[];for(let T=0;T<r.count;T++)p[T]=new se,m[T]=new se;const h=new se,x=new se,_=new se,g=new Lt,b=new Lt,E=new Lt,w=new se,y=new se;function S(T,z,Y){h.fromBufferAttribute(r,T),x.fromBufferAttribute(r,z),_.fromBufferAttribute(r,Y),g.fromBufferAttribute(c,T),b.fromBufferAttribute(c,z),E.fromBufferAttribute(c,Y),x.sub(h),_.sub(h),b.sub(g),E.sub(g);const G=1/(b.x*E.y-E.x*b.y);isFinite(G)&&(w.copy(x).multiplyScalar(E.y).addScaledVector(_,-b.y).multiplyScalar(G),y.copy(_).multiplyScalar(b.x).addScaledVector(x,-E.x).multiplyScalar(G),p[T].add(w),p[z].add(w),p[Y].add(w),m[T].add(y),m[z].add(y),m[Y].add(y))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let T=0,z=A.length;T<z;++T){const Y=A[T],G=Y.start,J=Y.count;for(let fe=G,me=G+J;fe<me;fe+=3)S(e.getX(fe+0),e.getX(fe+1),e.getX(fe+2))}const N=new se,D=new se,B=new se,U=new se;function F(T){B.fromBufferAttribute(l,T),U.copy(B);const z=p[T];N.copy(z),N.sub(B.multiplyScalar(B.dot(z))).normalize(),D.crossVectors(U,z);const G=D.dot(m[T])<0?-1:1;f.setXYZW(T,N.x,N.y,N.z,G)}for(let T=0,z=A.length;T<z;++T){const Y=A[T],G=Y.start,J=Y.count;for(let fe=G,me=G+J;fe<me;fe+=3)F(e.getX(fe+0)),F(e.getX(fe+1)),F(e.getX(fe+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Xi(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let g=0,b=r.count;g<b;g++)r.setXYZ(g,0,0,0);const l=new se,c=new se,f=new se,p=new se,m=new se,h=new se,x=new se,_=new se;if(e)for(let g=0,b=e.count;g<b;g+=3){const E=e.getX(g+0),w=e.getX(g+1),y=e.getX(g+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,w),f.fromBufferAttribute(i,y),x.subVectors(f,c),_.subVectors(l,c),x.cross(_),p.fromBufferAttribute(r,E),m.fromBufferAttribute(r,w),h.fromBufferAttribute(r,y),p.add(x),m.add(x),h.add(x),r.setXYZ(E,p.x,p.y,p.z),r.setXYZ(w,m.x,m.y,m.z),r.setXYZ(y,h.x,h.y,h.z)}else for(let g=0,b=i.count;g<b;g+=3)l.fromBufferAttribute(i,g+0),c.fromBufferAttribute(i,g+1),f.fromBufferAttribute(i,g+2),x.subVectors(f,c),_.subVectors(l,c),x.cross(_),r.setXYZ(g+0,x.x,x.y,x.z),r.setXYZ(g+1,x.x,x.y,x.z),r.setXYZ(g+2,x.x,x.y,x.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)En.fromBufferAttribute(e,i),En.normalize(),e.setXYZ(i,En.x,En.y,En.z)}toNonIndexed(){function e(p,m){const h=p.array,x=p.itemSize,_=p.normalized,g=new h.constructor(m.length*x);let b=0,E=0;for(let w=0,y=m.length;w<y;w++){p.isInterleavedBufferAttribute?b=m[w]*p.data.stride+p.offset:b=m[w]*x;for(let S=0;S<x;S++)g[E++]=h[b++]}return new Xi(g,x,_)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new wa,r=this.index.array,l=this.attributes;for(const p in l){const m=l[p],h=e(m,r);i.setAttribute(p,h)}const c=this.morphAttributes;for(const p in c){const m=[],h=c[p];for(let x=0,_=h.length;x<_;x++){const g=h[x],b=e(g,r);m.push(b)}i.morphAttributes[p]=m}i.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let p=0,m=f.length;p<m;p++){const h=f[p];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const h in m)m[h]!==void 0&&(e[h]=m[h]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const m in r){const h=r[m];e.data.attributes[m]=h.toJSON(e.data)}const l={};let c=!1;for(const m in this.morphAttributes){const h=this.morphAttributes[m],x=[];for(let _=0,g=h.length;_<g;_++){const b=h[_];x.push(b.toJSON(e.data))}x.length>0&&(l[m]=x,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(e.data.groups=JSON.parse(JSON.stringify(f)));const p=this.boundingSphere;return p!==null&&(e.data.boundingSphere=p.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const l=e.attributes;for(const h in l){const x=l[h];this.setAttribute(h,x.clone(i))}const c=e.morphAttributes;for(const h in c){const x=[],_=c[h];for(let g=0,b=_.length;g<b;g++)x.push(_[g].clone(i));this.morphAttributes[h]=x}this.morphTargetsRelative=e.morphTargetsRelative;const f=e.groups;for(let h=0,x=f.length;h<x;h++){const _=f[h];this.addGroup(_.start,_.count,_.materialIndex)}const p=e.boundingBox;p!==null&&(this.boundingBox=p.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let ME=0;class pu extends Xr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ME++}),this.uuid=sl(),this.name="",this.type="Material",this.blending=ks,this.side=hr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dh,this.blendDst=hh,this.blendEquation=zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=D_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){nt(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){nt(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==ks&&(r.blending=this.blending),this.side!==hr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==dh&&(r.blendSrc=this.blendSrc),this.blendDst!==hh&&(r.blendDst=this.blendDst),this.blendEquation!==zr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Gs&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==D_&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==As&&(r.stencilFail=this.stencilFail),this.stencilZFail!==As&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==As&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.allowOverride===!1&&(r.allowOverride=!1),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(c){const f=[];for(const p in c){const m=c[p];delete m.metadata,f.push(m)}return f}if(i){const c=l(e.textures),f=l(e.images);c.length>0&&(r.textures=c),f.length>0&&(r.images=f)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let c=0;c!==l;++c)r[c]=i[c].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const xa=new se,Jd=new se,Dc=new se,cr=new se,$d=new se,Lc=new se,eh=new se;class TE{constructor(e=new se,i=new se(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=xa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(xa.copy(this.origin).addScaledVector(this.direction,i),xa.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){Jd.copy(e).add(i).multiplyScalar(.5),Dc.copy(i).sub(e).normalize(),cr.copy(this.origin).sub(Jd);const c=e.distanceTo(i)*.5,f=-this.direction.dot(Dc),p=cr.dot(this.direction),m=-cr.dot(Dc),h=cr.lengthSq(),x=Math.abs(1-f*f);let _,g,b,E;if(x>0)if(_=f*m-p,g=f*p-m,E=c*x,_>=0)if(g>=-E)if(g<=E){const w=1/x;_*=w,g*=w,b=_*(_+f*g+2*p)+g*(f*_+g+2*m)+h}else g=c,_=Math.max(0,-(f*g+p)),b=-_*_+g*(g+2*m)+h;else g=-c,_=Math.max(0,-(f*g+p)),b=-_*_+g*(g+2*m)+h;else g<=-E?(_=Math.max(0,-(-f*c+p)),g=_>0?-c:Math.min(Math.max(-c,-m),c),b=-_*_+g*(g+2*m)+h):g<=E?(_=0,g=Math.min(Math.max(-c,-m),c),b=g*(g+2*m)+h):(_=Math.max(0,-(f*c+p)),g=_>0?c:Math.min(Math.max(-c,-m),c),b=-_*_+g*(g+2*m)+h);else g=f>0?-c:c,_=Math.max(0,-(f*g+p)),b=-_*_+g*(g+2*m)+h;return r&&r.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(Jd).addScaledVector(Dc,g),b}intersectSphere(e,i){xa.subVectors(e.center,this.origin);const r=xa.dot(this.direction),l=xa.dot(xa)-r*r,c=e.radius*e.radius;if(l>c)return null;const f=Math.sqrt(c-l),p=r-f,m=r+f;return m<0?null:p<0?this.at(m,i):this.at(p,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,c,f,p,m;const h=1/this.direction.x,x=1/this.direction.y,_=1/this.direction.z,g=this.origin;return h>=0?(r=(e.min.x-g.x)*h,l=(e.max.x-g.x)*h):(r=(e.max.x-g.x)*h,l=(e.min.x-g.x)*h),x>=0?(c=(e.min.y-g.y)*x,f=(e.max.y-g.y)*x):(c=(e.max.y-g.y)*x,f=(e.min.y-g.y)*x),r>f||c>l||((c>r||isNaN(r))&&(r=c),(f<l||isNaN(l))&&(l=f),_>=0?(p=(e.min.z-g.z)*_,m=(e.max.z-g.z)*_):(p=(e.max.z-g.z)*_,m=(e.min.z-g.z)*_),r>m||p>l)||((p>r||r!==r)&&(r=p),(m<l||l!==l)&&(l=m),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,xa)!==null}intersectTriangle(e,i,r,l,c){$d.subVectors(i,e),Lc.subVectors(r,e),eh.crossVectors($d,Lc);let f=this.direction.dot(eh),p;if(f>0){if(l)return null;p=1}else if(f<0)p=-1,f=-f;else return null;cr.subVectors(this.origin,e);const m=p*this.direction.dot(Lc.crossVectors(cr,Lc));if(m<0)return null;const h=p*this.direction.dot($d.cross(cr));if(h<0||m+h>f)return null;const x=-p*cr.dot(eh);return x<0?null:this.at(x/f,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class hv extends pu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jr,this.combine=jx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const W_=new vn,Pr=new TE,Nc=new bp,X_=new se,Uc=new se,Oc=new se,Pc=new se,th=new se,Ic=new se,Y_=new se,Fc=new se;class Ki extends si{constructor(e=new wa,i=new hv){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const p=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=c}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,c=r.morphAttributes.position,f=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const p=this.morphTargetInfluences;if(c&&p){Ic.set(0,0,0);for(let m=0,h=c.length;m<h;m++){const x=p[m],_=c[m];x!==0&&(th.fromBufferAttribute(_,e),f?Ic.addScaledVector(th,x):Ic.addScaledVector(th.sub(i),x))}i.add(Ic)}return i}raycast(e,i){const r=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Nc.copy(r.boundingSphere),Nc.applyMatrix4(c),Pr.copy(e.ray).recast(e.near),!(Nc.containsPoint(Pr.origin)===!1&&(Pr.intersectSphere(Nc,X_)===null||Pr.origin.distanceToSquared(X_)>(e.far-e.near)**2))&&(W_.copy(c).invert(),Pr.copy(e.ray).applyMatrix4(W_),!(r.boundingBox!==null&&Pr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Pr)))}_computeIntersections(e,i,r){let l;const c=this.geometry,f=this.material,p=c.index,m=c.attributes.position,h=c.attributes.uv,x=c.attributes.uv1,_=c.attributes.normal,g=c.groups,b=c.drawRange;if(p!==null)if(Array.isArray(f))for(let E=0,w=g.length;E<w;E++){const y=g[E],S=f[y.materialIndex],A=Math.max(y.start,b.start),N=Math.min(p.count,Math.min(y.start+y.count,b.start+b.count));for(let D=A,B=N;D<B;D+=3){const U=p.getX(D),F=p.getX(D+1),T=p.getX(D+2);l=zc(this,S,e,r,h,x,_,U,F,T),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const E=Math.max(0,b.start),w=Math.min(p.count,b.start+b.count);for(let y=E,S=w;y<S;y+=3){const A=p.getX(y),N=p.getX(y+1),D=p.getX(y+2);l=zc(this,f,e,r,h,x,_,A,N,D),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(f))for(let E=0,w=g.length;E<w;E++){const y=g[E],S=f[y.materialIndex],A=Math.max(y.start,b.start),N=Math.min(m.count,Math.min(y.start+y.count,b.start+b.count));for(let D=A,B=N;D<B;D+=3){const U=D,F=D+1,T=D+2;l=zc(this,S,e,r,h,x,_,U,F,T),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const E=Math.max(0,b.start),w=Math.min(m.count,b.start+b.count);for(let y=E,S=w;y<S;y+=3){const A=y,N=y+1,D=y+2;l=zc(this,f,e,r,h,x,_,A,N,D),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}}}function AE(s,e,i,r,l,c,f,p){let m;if(e.side===Xn?m=r.intersectTriangle(f,c,l,!0,p):m=r.intersectTriangle(l,c,f,e.side===hr,p),m===null)return null;Fc.copy(p),Fc.applyMatrix4(s.matrixWorld);const h=i.ray.origin.distanceTo(Fc);return h<i.near||h>i.far?null:{distance:h,point:Fc.clone(),object:s}}function zc(s,e,i,r,l,c,f,p,m,h){s.getVertexPosition(p,Uc),s.getVertexPosition(m,Oc),s.getVertexPosition(h,Pc);const x=AE(s,e,i,r,Uc,Oc,Pc,Y_);if(x){const _=new se;Di.getBarycoord(Y_,Uc,Oc,Pc,_),l&&(x.uv=Di.getInterpolatedAttribute(l,p,m,h,_,new Lt)),c&&(x.uv1=Di.getInterpolatedAttribute(c,p,m,h,_,new Lt)),f&&(x.normal=Di.getInterpolatedAttribute(f,p,m,h,_,new se),x.normal.dot(r.direction)>0&&x.normal.multiplyScalar(-1));const g={a:p,b:m,c:h,normal:new se,materialIndex:0};Di.getNormal(Uc,Oc,Pc,g.normal),x.face=g,x.barycoord=_}return x}class RE extends Fn{constructor(e=null,i=1,r=1,l,c,f,p,m,h=Dn,x=Dn,_,g){super(null,f,p,m,h,x,l,c,_,g),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const nh=new se,CE=new se,wE=new st;class Fr{constructor(e=new se(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=nh.subVectors(r,i).cross(CE.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,r=!0){const l=e.delta(nh),c=this.normal.dot(l);if(c===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/c;return r===!0&&(f<0||f>1)?null:i.copy(e.start).addScaledVector(l,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||wE.getNormalMatrix(e),l=this.coplanarPoint(nh).applyMatrix4(e),c=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ir=new bp,DE=new Lt(.5,.5),Bc=new se;class pv{constructor(e=new Fr,i=new Fr,r=new Fr,l=new Fr,c=new Fr,f=new Fr){this.planes=[e,i,r,l,c,f]}set(e,i,r,l,c,f){const p=this.planes;return p[0].copy(e),p[1].copy(i),p[2].copy(r),p[3].copy(l),p[4].copy(c),p[5].copy(f),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=qi,r=!1){const l=this.planes,c=e.elements,f=c[0],p=c[1],m=c[2],h=c[3],x=c[4],_=c[5],g=c[6],b=c[7],E=c[8],w=c[9],y=c[10],S=c[11],A=c[12],N=c[13],D=c[14],B=c[15];if(l[0].setComponents(h-f,b-x,S-E,B-A).normalize(),l[1].setComponents(h+f,b+x,S+E,B+A).normalize(),l[2].setComponents(h+p,b+_,S+w,B+N).normalize(),l[3].setComponents(h-p,b-_,S-w,B-N).normalize(),r)l[4].setComponents(m,g,y,D).normalize(),l[5].setComponents(h-m,b-g,S-y,B-D).normalize();else if(l[4].setComponents(h-m,b-g,S-y,B-D).normalize(),i===qi)l[5].setComponents(h+m,b+g,S+y,B+D).normalize();else if(i===ru)l[5].setComponents(m,g,y,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Ir.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ir)}intersectsSprite(e){Ir.center.set(0,0,0);const i=DE.distanceTo(e.center);return Ir.radius=.7071067811865476+i,Ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ir)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(Bc.x=l.normal.x>0?e.max.x:e.min.x,Bc.y=l.normal.y>0?e.max.y:e.min.y,Bc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Bc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class mv extends Fn{constructor(e=[],i=Vr,r,l,c,f,p,m,h,x){super(e,i,r,l,c,f,p,m,h,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class qs extends Fn{constructor(e,i,r=Yi,l,c,f,p=Dn,m=Dn,h,x=Aa,_=1){if(x!==Aa&&x!==Gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:e,height:i,depth:_};super(g,l,c,f,p,m,x,r,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class LE extends qs{constructor(e,i=Yi,r=Vr,l,c,f=Dn,p=Dn,m,h=Aa){const x={width:e,height:e,depth:1},_=[x,x,x,x,x,x];super(e,e,i,r,l,c,f,p,m,h),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class gv extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ll extends wa{constructor(e=1,i=1,r=1,l=1,c=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:c,depthSegments:f};const p=this;l=Math.floor(l),c=Math.floor(c),f=Math.floor(f);const m=[],h=[],x=[],_=[];let g=0,b=0;E("z","y","x",-1,-1,r,i,e,f,c,0),E("z","y","x",1,-1,r,i,-e,f,c,1),E("x","z","y",1,1,e,r,i,l,f,2),E("x","z","y",1,-1,e,r,-i,l,f,3),E("x","y","z",1,-1,e,i,r,l,c,4),E("x","y","z",-1,-1,e,i,-r,l,c,5),this.setIndex(m),this.setAttribute("position",new Ea(h,3)),this.setAttribute("normal",new Ea(x,3)),this.setAttribute("uv",new Ea(_,2));function E(w,y,S,A,N,D,B,U,F,T,z){const Y=D/F,G=B/T,J=D/2,fe=B/2,me=U/2,j=F+1,O=T+1;let k=0,le=0;const _e=new se;for(let Ee=0;Ee<O;Ee++){const P=Ee*G-fe;for(let $=0;$<j;$++){const ye=$*Y-J;_e[w]=ye*A,_e[y]=P*N,_e[S]=me,h.push(_e.x,_e.y,_e.z),_e[w]=0,_e[y]=0,_e[S]=U>0?1:-1,x.push(_e.x,_e.y,_e.z),_.push($/F),_.push(1-Ee/T),k+=1}}for(let Ee=0;Ee<T;Ee++)for(let P=0;P<F;P++){const $=g+P+j*Ee,ye=g+P+j*(Ee+1),Re=g+(P+1)+j*(Ee+1),Le=g+(P+1)+j*Ee;m.push($,ye,Le),m.push(ye,Re,Le),le+=6}p.addGroup(b,le,z),b+=le,g+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ll(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class cl extends wa{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const c=e/2,f=i/2,p=Math.floor(r),m=Math.floor(l),h=p+1,x=m+1,_=e/p,g=i/m,b=[],E=[],w=[],y=[];for(let S=0;S<x;S++){const A=S*g-f;for(let N=0;N<h;N++){const D=N*_-c;E.push(D,-A,0),w.push(0,0,1),y.push(N/p),y.push(1-S/m)}}for(let S=0;S<m;S++)for(let A=0;A<p;A++){const N=A+h*S,D=A+h*(S+1),B=A+1+h*(S+1),U=A+1+h*S;b.push(N,D,U),b.push(D,B,U)}this.setIndex(b),this.setAttribute("position",new Ea(E,3)),this.setAttribute("normal",new Ea(w,3)),this.setAttribute("uv",new Ea(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cl(e.width,e.height,e.widthSegments,e.heightSegments)}}function js(s){const e={};for(const i in s){e[i]={};for(const r in s[i]){const l=s[i][r];if(K_(l))l.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone();else if(Array.isArray(l))if(K_(l[0])){const c=[];for(let f=0,p=l.length;f<p;f++)c[f]=l[f].clone();e[i][r]=c}else e[i][r]=l.slice();else e[i][r]=l}}return e}function Bn(s){const e={};for(let i=0;i<s.length;i++){const r=js(s[i]);for(const l in r)e[l]=r[l]}return e}function K_(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function NE(s){const e=[];for(let i=0;i<s.length;i++)e.push(s[i].clone());return e}function _v(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}const UE={clone:js,merge:Bn};var OE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,PE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Oi extends pu{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=OE,this.fragmentShader=PE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=NE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const f=this.uniforms[l].value;f&&f.isTexture?i.uniforms[l]={type:"t",value:f.toJSON(e).uuid}:f&&f.isColor?i.uniforms[l]={type:"c",value:f.getHex()}:f&&f.isVector2?i.uniforms[l]={type:"v2",value:f.toArray()}:f&&f.isVector3?i.uniforms[l]={type:"v3",value:f.toArray()}:f&&f.isVector4?i.uniforms[l]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?i.uniforms[l]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?i.uniforms[l]={type:"m4",value:f.toArray()}:i.uniforms[l]={value:f}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class IE extends Oi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class FE extends pu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class zE extends pu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const kc=new se,Hc=new Xs,ki=new se;class xv extends si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vn,this.projectionMatrix=new vn,this.projectionMatrixInverse=new vn,this.coordinateSystem=qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(kc,Hc,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kc,Hc,ki.set(1,1,1)).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorld.decompose(kc,Hc,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kc,Hc,ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ur=new se,Q_=new Lt,Z_=new Lt;class wi extends xv{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=ep*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ud*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ep*2*Math.atan(Math.tan(Ud*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ur.x,ur.y).multiplyScalar(-e/ur.z),ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(ur.x,ur.y).multiplyScalar(-e/ur.z)}getViewSize(e,i){return this.getViewBounds(e,Q_,Z_),i.subVectors(Z_,Q_)}setViewOffset(e,i,r,l,c,f){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Ud*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,c=-.5*l;const f=this.view;if(this.view!==null&&this.view.enabled){const m=f.fullWidth,h=f.fullHeight;c+=f.offsetX*l/m,i-=f.offsetY*r/h,l*=f.width/m,r*=f.height/h}const p=this.filmOffset;p!==0&&(c+=e*p/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class Ep extends xv{constructor(e=-1,i=1,r=1,l=-1,c=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=c,this.far=f,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,c,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=r-e,f=r+e,p=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=h*this.view.offsetX,f=c+h*this.view.width,p-=x*this.view.offsetY,m=p-x*this.view.height}this.projectionMatrix.makeOrthographic(c,f,p,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const Fs=-90,zs=1;class BE extends si{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new wi(Fs,zs,e,i);l.layers=this.layers,this.add(l);const c=new wi(Fs,zs,e,i);c.layers=this.layers,this.add(c);const f=new wi(Fs,zs,e,i);f.layers=this.layers,this.add(f);const p=new wi(Fs,zs,e,i);p.layers=this.layers,this.add(p);const m=new wi(Fs,zs,e,i);m.layers=this.layers,this.add(m);const h=new wi(Fs,zs,e,i);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,c,f,p,m]=i;for(const h of i)this.remove(h);if(e===qi)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),p.up.set(0,1,0),p.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===ru)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),p.up.set(0,-1,0),p.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of i)this.add(h),h.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,f,p,m,h,x]=this.children,_=e.getRenderTarget(),g=e.getActiveCubeFace(),b=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const w=r.texture.generateMipmaps;r.texture.generateMipmaps=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(r,0,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,c),e.setRenderTarget(r,1,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,f),e.setRenderTarget(r,2,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),e.setRenderTarget(r,3,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),e.setRenderTarget(r,4,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),r.texture.generateMipmaps=w,e.setRenderTarget(r,5,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,x),e.setRenderTarget(_,g,b),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class kE extends wi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Br{constructor(e){this.value=e}clone(){return new Br(this.value.clone===void 0?this.value:this.value.clone())}}const wp=class wp{constructor(e,i,r,l){this.elements=[1,0,0,1],e!==void 0&&this.set(e,i,r,l)}identity(){return this.set(1,0,0,1),this}fromArray(e,i=0){for(let r=0;r<4;r++)this.elements[r]=e[r+i];return this}set(e,i,r,l){const c=this.elements;return c[0]=e,c[2]=i,c[1]=r,c[3]=l,this}};wp.prototype.isMatrix2=!0;let J_=wp;function $_(s,e,i,r){const l=HE(r);switch(i){case av:return s*e;case sv:return s*e/l.components*l.byteLength;case gp:return s*e/l.components*l.byteLength;case qr:return s*e*2/l.components*l.byteLength;case _p:return s*e*2/l.components*l.byteLength;case rv:return s*e*3/l.components*l.byteLength;case Li:return s*e*4/l.components*l.byteLength;case xp:return s*e*4/l.components*l.byteLength;case Yc:case Kc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Qc:case Zc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Mh:case Ah:return Math.max(s,16)*Math.max(e,8)/4;case Eh:case Th:return Math.max(s,8)*Math.max(e,8)/2;case Rh:case Ch:case Dh:case Lh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case wh:case tu:case Nh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Uh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Oh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ph:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case zh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Bh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case kh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Hh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Gh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Vh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case qh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case jh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Wh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Xh:case Yh:case Kh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Qh:case Zh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case nu:case Jh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function HE(s){switch(s){case vi:case ev:return{byteLength:1,components:1};case tl:case tv:case Ta:return{byteLength:2,components:1};case pp:case mp:return{byteLength:2,components:4};case Yi:case hp:case Vi:return{byteLength:4,components:1};case nv:case iv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dp}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dp);function vv(){let s=null,e=!1,i=null,r=null;function l(c,f){i(c,f),r=s.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&s!==null&&(r=s.requestAnimationFrame(l),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){s=c}}}function GE(s){const e=new WeakMap;function i(p,m){const h=p.array,x=p.usage,_=h.byteLength,g=s.createBuffer();s.bindBuffer(m,g),s.bufferData(m,h,x),p.onUploadCallback();let b;if(h instanceof Float32Array)b=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)b=s.HALF_FLOAT;else if(h instanceof Uint16Array)p.isFloat16BufferAttribute?b=s.HALF_FLOAT:b=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)b=s.SHORT;else if(h instanceof Uint32Array)b=s.UNSIGNED_INT;else if(h instanceof Int32Array)b=s.INT;else if(h instanceof Int8Array)b=s.BYTE;else if(h instanceof Uint8Array)b=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)b=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:b,bytesPerElement:h.BYTES_PER_ELEMENT,version:p.version,size:_}}function r(p,m,h){const x=m.array,_=m.updateRanges;if(s.bindBuffer(h,p),_.length===0)s.bufferSubData(h,0,x);else{_.sort((b,E)=>b.start-E.start);let g=0;for(let b=1;b<_.length;b++){const E=_[g],w=_[b];w.start<=E.start+E.count+1?E.count=Math.max(E.count,w.start+w.count-E.start):(++g,_[g]=w)}_.length=g+1;for(let b=0,E=_.length;b<E;b++){const w=_[b];s.bufferSubData(h,w.start*x.BYTES_PER_ELEMENT,x,w.start,w.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(p){return p.isInterleavedBufferAttribute&&(p=p.data),e.get(p)}function c(p){p.isInterleavedBufferAttribute&&(p=p.data);const m=e.get(p);m&&(s.deleteBuffer(m.buffer),e.delete(p))}function f(p,m){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){const x=e.get(p);(!x||x.version<p.version)&&e.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}const h=e.get(p);if(h===void 0)e.set(p,i(p,m));else if(h.version<p.version){if(h.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,p,m),h.version=p.version}}return{get:l,remove:c,update:f}}var VE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qE=`#ifdef USE_ALPHAHASH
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
#endif`,jE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,WE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,XE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,YE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,KE=`#ifdef USE_AOMAP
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
#endif`,QE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ZE=`#ifdef USE_BATCHING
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
#endif`,JE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$E=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nM=`#ifdef USE_IRIDESCENCE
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
#endif`,iM=`#ifdef USE_BUMPMAP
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
#endif`,aM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,oM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,uM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dM=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,hM=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,pM=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,mM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_M=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vM="gl_FragColor = linearToOutputTexel( gl_FragColor );",yM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,SM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,bM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,EM=`#ifdef USE_ENVMAP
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
#endif`,MM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,TM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,AM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,RM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,CM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,DM=`#ifdef USE_GRADIENTMAP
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
}`,LM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,NM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,UM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,OM=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#include <lightprobes_pars_fragment>`,PM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,IM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,FM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,BM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,HM=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,GM=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,VM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qM=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jM=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,WM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,XM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,YM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,KM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,QM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ZM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,JM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$M=`#if defined( USE_POINTS_UV )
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
#endif`,eT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,iT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,aT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rT=`#ifdef USE_MORPHTARGETS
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
#endif`,sT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,lT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dT=`#ifdef USE_NORMALMAP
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
#endif`,hT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_T=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ST=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ET=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,MT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,TT=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,AT=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,RT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,CT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,wT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,DT=`#ifdef USE_SKINNING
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
#endif`,LT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,NT=`#ifdef USE_SKINNING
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
#endif`,UT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,OT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,PT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,IT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,FT=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zT=`#ifdef USE_TRANSMISSION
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
#endif`,BT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,HT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,GT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const VT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qT=`uniform sampler2D t2D;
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
}`,jT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,WT=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,KT=`#include <common>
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
}`,QT=`#if DEPTH_PACKING == 3200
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
}`,ZT=`#define DISTANCE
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
}`,JT=`#define DISTANCE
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
void main () {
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
}`,$T=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tA=`uniform float scale;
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
}`,nA=`uniform vec3 diffuse;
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
}`,iA=`#include <common>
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
}`,aA=`uniform vec3 diffuse;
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
}`,rA=`#define LAMBERT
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
}`,sA=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,oA=`#define MATCAP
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
}`,lA=`#define MATCAP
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
}`,cA=`#define NORMAL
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
}`,uA=`#define NORMAL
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
}`,fA=`#define PHONG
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
}`,dA=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,hA=`#define STANDARD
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
}`,pA=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`,mA=`#define TOON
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
}`,gA=`#define TOON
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
}`,_A=`uniform float size;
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
}`,xA=`uniform vec3 diffuse;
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
}`,vA=`#include <common>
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
}`,yA=`uniform vec3 color;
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
}`,SA=`uniform float rotation;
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
}`,bA=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:VE,alphahash_pars_fragment:qE,alphamap_fragment:jE,alphamap_pars_fragment:WE,alphatest_fragment:XE,alphatest_pars_fragment:YE,aomap_fragment:KE,aomap_pars_fragment:QE,batching_pars_vertex:ZE,batching_vertex:JE,begin_vertex:$E,beginnormal_vertex:eM,bsdfs:tM,iridescence_fragment:nM,bumpmap_pars_fragment:iM,clipping_planes_fragment:aM,clipping_planes_pars_fragment:rM,clipping_planes_pars_vertex:sM,clipping_planes_vertex:oM,color_fragment:lM,color_pars_fragment:cM,color_pars_vertex:uM,color_vertex:fM,common:dM,cube_uv_reflection_fragment:hM,defaultnormal_vertex:pM,displacementmap_pars_vertex:mM,displacementmap_vertex:gM,emissivemap_fragment:_M,emissivemap_pars_fragment:xM,colorspace_fragment:vM,colorspace_pars_fragment:yM,envmap_fragment:SM,envmap_common_pars_fragment:bM,envmap_pars_fragment:EM,envmap_pars_vertex:MM,envmap_physical_pars_fragment:PM,envmap_vertex:TM,fog_vertex:AM,fog_pars_vertex:RM,fog_fragment:CM,fog_pars_fragment:wM,gradientmap_pars_fragment:DM,lightmap_pars_fragment:LM,lights_lambert_fragment:NM,lights_lambert_pars_fragment:UM,lights_pars_begin:OM,lights_toon_fragment:IM,lights_toon_pars_fragment:FM,lights_phong_fragment:zM,lights_phong_pars_fragment:BM,lights_physical_fragment:kM,lights_physical_pars_fragment:HM,lights_fragment_begin:GM,lights_fragment_maps:VM,lights_fragment_end:qM,lightprobes_pars_fragment:jM,logdepthbuf_fragment:WM,logdepthbuf_pars_fragment:XM,logdepthbuf_pars_vertex:YM,logdepthbuf_vertex:KM,map_fragment:QM,map_pars_fragment:ZM,map_particle_fragment:JM,map_particle_pars_fragment:$M,metalnessmap_fragment:eT,metalnessmap_pars_fragment:tT,morphinstance_vertex:nT,morphcolor_vertex:iT,morphnormal_vertex:aT,morphtarget_pars_vertex:rT,morphtarget_vertex:sT,normal_fragment_begin:oT,normal_fragment_maps:lT,normal_pars_fragment:cT,normal_pars_vertex:uT,normal_vertex:fT,normalmap_pars_fragment:dT,clearcoat_normal_fragment_begin:hT,clearcoat_normal_fragment_maps:pT,clearcoat_pars_fragment:mT,iridescence_pars_fragment:gT,opaque_fragment:_T,packing:xT,premultiplied_alpha_fragment:vT,project_vertex:yT,dithering_fragment:ST,dithering_pars_fragment:bT,roughnessmap_fragment:ET,roughnessmap_pars_fragment:MT,shadowmap_pars_fragment:TT,shadowmap_pars_vertex:AT,shadowmap_vertex:RT,shadowmask_pars_fragment:CT,skinbase_vertex:wT,skinning_pars_vertex:DT,skinning_vertex:LT,skinnormal_vertex:NT,specularmap_fragment:UT,specularmap_pars_fragment:OT,tonemapping_fragment:PT,tonemapping_pars_fragment:IT,transmission_fragment:FT,transmission_pars_fragment:zT,uv_pars_fragment:BT,uv_pars_vertex:kT,uv_vertex:HT,worldpos_vertex:GT,background_vert:VT,background_frag:qT,backgroundCube_vert:jT,backgroundCube_frag:WT,cube_vert:XT,cube_frag:YT,depth_vert:KT,depth_frag:QT,distance_vert:ZT,distance_frag:JT,equirect_vert:$T,equirect_frag:eA,linedashed_vert:tA,linedashed_frag:nA,meshbasic_vert:iA,meshbasic_frag:aA,meshlambert_vert:rA,meshlambert_frag:sA,meshmatcap_vert:oA,meshmatcap_frag:lA,meshnormal_vert:cA,meshnormal_frag:uA,meshphong_vert:fA,meshphong_frag:dA,meshphysical_vert:hA,meshphysical_frag:pA,meshtoon_vert:mA,meshtoon_frag:gA,points_vert:_A,points_frag:xA,shadow_vert:vA,shadow_frag:yA,sprite_vert:SA,sprite_frag:bA},ke={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new se},probesMax:{value:new se},probesResolution:{value:new se}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Gi={basic:{uniforms:Bn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Bn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Bn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Bn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Bn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Vt(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Bn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Bn([ke.points,ke.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Bn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Bn([ke.common,ke.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Bn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Bn([ke.sprite,ke.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:Bn([ke.common,ke.displacementmap,{referencePosition:{value:new se},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:Bn([ke.lights,ke.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Gi.physical={uniforms:Bn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};const Gc={r:0,b:0,g:0},EA=new vn,yv=new st;yv.set(-1,0,0,0,1,0,0,0,1);function MA(s,e,i,r,l,c){const f=new Vt(0);let p=l===!0?0:1,m,h,x=null,_=0,g=null;function b(A){let N=A.isScene===!0?A.background:null;if(N&&N.isTexture){const D=A.backgroundBlurriness>0;N=e.get(N,D)}return N}function E(A){let N=!1;const D=b(A);D===null?y(f,p):D&&D.isColor&&(y(D,1),N=!0);const B=s.xr.getEnvironmentBlendMode();B==="additive"?i.buffers.color.setClear(0,0,0,1,c):B==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(s.autoClear||N)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function w(A,N){const D=b(N);D&&(D.isCubeTexture||D.mapping===hu)?(h===void 0&&(h=new Ki(new ll(1,1,1),new Oi({name:"BackgroundCubeMaterial",uniforms:js(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(B,U,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=D,h.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(EA.makeRotationFromEuler(N.backgroundRotation)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(yv),h.material.toneMapped=bt.getTransfer(D.colorSpace)!==zt,(x!==D||_!==D.version||g!==s.toneMapping)&&(h.material.needsUpdate=!0,x=D,_=D.version,g=s.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):D&&D.isTexture&&(m===void 0&&(m=new Ki(new cl(2,2),new Oi({name:"BackgroundMaterial",uniforms:js(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:hr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(m)),m.material.uniforms.t2D.value=D,m.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,m.material.toneMapped=bt.getTransfer(D.colorSpace)!==zt,D.matrixAutoUpdate===!0&&D.updateMatrix(),m.material.uniforms.uvTransform.value.copy(D.matrix),(x!==D||_!==D.version||g!==s.toneMapping)&&(m.material.needsUpdate=!0,x=D,_=D.version,g=s.toneMapping),m.layers.enableAll(),A.unshift(m,m.geometry,m.material,0,0,null))}function y(A,N){A.getRGB(Gc,_v(s)),i.buffers.color.setClear(Gc.r,Gc.g,Gc.b,N,c)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return f},setClearColor:function(A,N=1){f.set(A),p=N,y(f,p)},getClearAlpha:function(){return p},setClearAlpha:function(A){p=A,y(f,p)},render:E,addToRenderList:w,dispose:S}}function TA(s,e){const i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},l=g(null);let c=l,f=!1;function p(G,J,fe,me,j){let O=!1;const k=_(G,me,fe,J);c!==k&&(c=k,h(c.object)),O=b(G,me,fe,j),O&&E(G,me,fe,j),j!==null&&e.update(j,s.ELEMENT_ARRAY_BUFFER),(O||f)&&(f=!1,D(G,J,fe,me),j!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function m(){return s.createVertexArray()}function h(G){return s.bindVertexArray(G)}function x(G){return s.deleteVertexArray(G)}function _(G,J,fe,me){const j=me.wireframe===!0;let O=r[J.id];O===void 0&&(O={},r[J.id]=O);const k=G.isInstancedMesh===!0?G.id:0;let le=O[k];le===void 0&&(le={},O[k]=le);let _e=le[fe.id];_e===void 0&&(_e={},le[fe.id]=_e);let Ee=_e[j];return Ee===void 0&&(Ee=g(m()),_e[j]=Ee),Ee}function g(G){const J=[],fe=[],me=[];for(let j=0;j<i;j++)J[j]=0,fe[j]=0,me[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:fe,attributeDivisors:me,object:G,attributes:{},index:null}}function b(G,J,fe,me){const j=c.attributes,O=J.attributes;let k=0;const le=fe.getAttributes();for(const _e in le)if(le[_e].location>=0){const P=j[_e];let $=O[_e];if($===void 0&&(_e==="instanceMatrix"&&G.instanceMatrix&&($=G.instanceMatrix),_e==="instanceColor"&&G.instanceColor&&($=G.instanceColor)),P===void 0||P.attribute!==$||$&&P.data!==$.data)return!0;k++}return c.attributesNum!==k||c.index!==me}function E(G,J,fe,me){const j={},O=J.attributes;let k=0;const le=fe.getAttributes();for(const _e in le)if(le[_e].location>=0){let P=O[_e];P===void 0&&(_e==="instanceMatrix"&&G.instanceMatrix&&(P=G.instanceMatrix),_e==="instanceColor"&&G.instanceColor&&(P=G.instanceColor));const $={};$.attribute=P,P&&P.data&&($.data=P.data),j[_e]=$,k++}c.attributes=j,c.attributesNum=k,c.index=me}function w(){const G=c.newAttributes;for(let J=0,fe=G.length;J<fe;J++)G[J]=0}function y(G){S(G,0)}function S(G,J){const fe=c.newAttributes,me=c.enabledAttributes,j=c.attributeDivisors;fe[G]=1,me[G]===0&&(s.enableVertexAttribArray(G),me[G]=1),j[G]!==J&&(s.vertexAttribDivisor(G,J),j[G]=J)}function A(){const G=c.newAttributes,J=c.enabledAttributes;for(let fe=0,me=J.length;fe<me;fe++)J[fe]!==G[fe]&&(s.disableVertexAttribArray(fe),J[fe]=0)}function N(G,J,fe,me,j,O,k){k===!0?s.vertexAttribIPointer(G,J,fe,j,O):s.vertexAttribPointer(G,J,fe,me,j,O)}function D(G,J,fe,me){w();const j=me.attributes,O=fe.getAttributes(),k=J.defaultAttributeValues;for(const le in O){const _e=O[le];if(_e.location>=0){let Ee=j[le];if(Ee===void 0&&(le==="instanceMatrix"&&G.instanceMatrix&&(Ee=G.instanceMatrix),le==="instanceColor"&&G.instanceColor&&(Ee=G.instanceColor)),Ee!==void 0){const P=Ee.normalized,$=Ee.itemSize,ye=e.get(Ee);if(ye===void 0)continue;const Re=ye.buffer,Le=ye.type,oe=ye.bytesPerElement,Se=Le===s.INT||Le===s.UNSIGNED_INT||Ee.gpuType===hp;if(Ee.isInterleavedBufferAttribute){const Te=Ee.data,He=Te.stride,et=Ee.offset;if(Te.isInstancedInterleavedBuffer){for(let Je=0;Je<_e.locationSize;Je++)S(_e.location+Je,Te.meshPerAttribute);G.isInstancedMesh!==!0&&me._maxInstanceCount===void 0&&(me._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let Je=0;Je<_e.locationSize;Je++)y(_e.location+Je);s.bindBuffer(s.ARRAY_BUFFER,Re);for(let Je=0;Je<_e.locationSize;Je++)N(_e.location+Je,$/_e.locationSize,Le,P,He*oe,(et+$/_e.locationSize*Je)*oe,Se)}else{if(Ee.isInstancedBufferAttribute){for(let Te=0;Te<_e.locationSize;Te++)S(_e.location+Te,Ee.meshPerAttribute);G.isInstancedMesh!==!0&&me._maxInstanceCount===void 0&&(me._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let Te=0;Te<_e.locationSize;Te++)y(_e.location+Te);s.bindBuffer(s.ARRAY_BUFFER,Re);for(let Te=0;Te<_e.locationSize;Te++)N(_e.location+Te,$/_e.locationSize,Le,P,$*oe,$/_e.locationSize*Te*oe,Se)}}else if(k!==void 0){const P=k[le];if(P!==void 0)switch(P.length){case 2:s.vertexAttrib2fv(_e.location,P);break;case 3:s.vertexAttrib3fv(_e.location,P);break;case 4:s.vertexAttrib4fv(_e.location,P);break;default:s.vertexAttrib1fv(_e.location,P)}}}}A()}function B(){z();for(const G in r){const J=r[G];for(const fe in J){const me=J[fe];for(const j in me){const O=me[j];for(const k in O)x(O[k].object),delete O[k];delete me[j]}}delete r[G]}}function U(G){if(r[G.id]===void 0)return;const J=r[G.id];for(const fe in J){const me=J[fe];for(const j in me){const O=me[j];for(const k in O)x(O[k].object),delete O[k];delete me[j]}}delete r[G.id]}function F(G){for(const J in r){const fe=r[J];for(const me in fe){const j=fe[me];if(j[G.id]===void 0)continue;const O=j[G.id];for(const k in O)x(O[k].object),delete O[k];delete j[G.id]}}}function T(G){for(const J in r){const fe=r[J],me=G.isInstancedMesh===!0?G.id:0,j=fe[me];if(j!==void 0){for(const O in j){const k=j[O];for(const le in k)x(k[le].object),delete k[le];delete j[O]}delete fe[me],Object.keys(fe).length===0&&delete r[J]}}}function z(){Y(),f=!0,c!==l&&(c=l,h(c.object))}function Y(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:p,reset:z,resetDefaultState:Y,dispose:B,releaseStatesOfGeometry:U,releaseStatesOfObject:T,releaseStatesOfProgram:F,initAttributes:w,enableAttribute:y,disableUnusedAttributes:A}}function AA(s,e,i){let r;function l(m){r=m}function c(m,h){s.drawArrays(r,m,h),i.update(h,r,1)}function f(m,h,x){x!==0&&(s.drawArraysInstanced(r,m,h,x),i.update(h,r,x))}function p(m,h,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,h,0,x);let g=0;for(let b=0;b<x;b++)g+=h[b];i.update(g,r,1)}this.setMode=l,this.render=c,this.renderInstances=f,this.renderMultiDraw=p}function RA(s,e,i,r){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const F=e.get("EXT_texture_filter_anisotropic");l=s.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function f(F){return!(F!==Li&&r.convert(F)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function p(F){const T=F===Ta&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==vi&&r.convert(F)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==Vi&&!T)}function m(F){if(F==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp";const x=m(h);x!==h&&(nt("WebGLRenderer:",h,"not supported, using",x,"instead."),h=x);const _=i.logarithmicDepthBuffer===!0,g=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control");i.reversedDepthBuffer===!0&&g===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const b=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),y=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),S=s.getParameter(s.MAX_VERTEX_ATTRIBS),A=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),N=s.getParameter(s.MAX_VARYING_VECTORS),D=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),B=s.getParameter(s.MAX_SAMPLES),U=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:f,textureTypeReadable:p,precision:h,logarithmicDepthBuffer:_,reversedDepthBuffer:g,maxTextures:b,maxVertexTextures:E,maxTextureSize:w,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:A,maxVaryings:N,maxFragmentUniforms:D,maxSamples:B,samples:U}}function CA(s){const e=this;let i=null,r=0,l=!1,c=!1;const f=new Fr,p=new st,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(_,g){const b=_.length!==0||g||r!==0||l;return l=g,r=_.length,b},this.beginShadows=function(){c=!0,x(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(_,g){i=x(_,g,0)},this.setState=function(_,g,b){const E=_.clippingPlanes,w=_.clipIntersection,y=_.clipShadows,S=s.get(_);if(!l||E===null||E.length===0||c&&!y)c?x(null):h();else{const A=c?0:r,N=A*4;let D=S.clippingState||null;m.value=D,D=x(E,g,N,b);for(let B=0;B!==N;++B)D[B]=i[B];S.clippingState=D,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=A}};function h(){m.value!==i&&(m.value=i,m.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function x(_,g,b,E){const w=_!==null?_.length:0;let y=null;if(w!==0){if(y=m.value,E!==!0||y===null){const S=b+w*4,A=g.matrixWorldInverse;p.getNormalMatrix(A),(y===null||y.length<S)&&(y=new Float32Array(S));for(let N=0,D=b;N!==w;++N,D+=4)f.copy(_[N]).applyMatrix4(A,p),f.normal.toArray(y,D),y[D+3]=f.constant}m.value=y,m.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,y}}const dr=4,ex=[.125,.215,.35,.446,.526,.582],kr=20,wA=256,Qo=new Ep,tx=new Vt;let ih=null,ah=0,rh=0,sh=!1;const DA=new se;class nx{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,i=0,r=.1,l=100,c={}){const{size:f=256,position:p=DA}=c;ih=this._renderer.getRenderTarget(),ah=this._renderer.getActiveCubeFace(),rh=this._renderer.getActiveMipmapLevel(),sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(f);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,r,l,m,p),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ax(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ih,ah,rh),this._renderer.xr.enabled=sh,e.scissorTest=!1,Bs(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===Vr||e.mapping===Vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ih=this._renderer.getRenderTarget(),ah=this._renderer.getActiveCubeFace(),rh=this._renderer.getActiveMipmapLevel(),sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:In,minFilter:In,generateMipmaps:!1,type:Ta,format:Li,colorSpace:iu,depthBuffer:!1},l=ix(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ix(e,i,r);const{_lodMax:c}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=LA(c)),this._blurMaterial=UA(c,e,i),this._ggxMaterial=NA(c,e,i)}return l}_compileMaterial(e){const i=new Ki(new wa,e);this._renderer.compile(i,Qo)}_sceneToCubeUV(e,i,r,l,c){const m=new wi(90,1,i,r),h=[1,-1,1,1,1,1],x=[1,1,1,-1,-1,-1],_=this._renderer,g=_.autoClear,b=_.toneMapping;_.getClearColor(tx),_.toneMapping=ji,_.autoClear=!1,_.state.buffers.depth.getReversed()&&(_.setRenderTarget(l),_.clearDepth(),_.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ki(new ll,new hv({name:"PMREM.Background",side:Xn,depthWrite:!1,depthTest:!1})));const w=this._backgroundBox,y=w.material;let S=!1;const A=e.background;A?A.isColor&&(y.color.copy(A),e.background=null,S=!0):(y.color.copy(tx),S=!0);for(let N=0;N<6;N++){const D=N%3;D===0?(m.up.set(0,h[N],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x+x[N],c.y,c.z)):D===1?(m.up.set(0,0,h[N]),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y+x[N],c.z)):(m.up.set(0,h[N],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y,c.z+x[N]));const B=this._cubeSize;Bs(l,D*B,N>2?B:0,B,B),_.setRenderTarget(l),S&&_.render(w,m),_.render(e,m)}_.toneMapping=b,_.autoClear=g,e.background=A}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===Vr||e.mapping===Vs;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=rx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ax());const c=l?this._cubemapMaterial:this._equirectMaterial,f=this._lodMeshes[0];f.material=c;const p=c.uniforms;p.envMap.value=e;const m=this._cubeSize;Bs(i,0,0,3*m,2*m),r.setRenderTarget(i),r.render(f,Qo)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodMeshes.length;for(let c=1;c<l;c++)this._applyGGXFilter(e,c-1,c);i.autoClear=r}_applyGGXFilter(e,i,r){const l=this._renderer,c=this._pingPongRenderTarget,f=this._ggxMaterial,p=this._lodMeshes[r];p.material=f;const m=f.uniforms,h=r/(this._lodMeshes.length-1),x=i/(this._lodMeshes.length-1),_=Math.sqrt(h*h-x*x),g=0+h*1.25,b=_*g,{_lodMax:E}=this,w=this._sizeLods[r],y=3*w*(r>E-dr?r-E+dr:0),S=4*(this._cubeSize-w);m.envMap.value=e.texture,m.roughness.value=b,m.mipInt.value=E-i,Bs(c,y,S,3*w,2*w),l.setRenderTarget(c),l.render(p,Qo),m.envMap.value=c.texture,m.roughness.value=0,m.mipInt.value=E-r,Bs(e,y,S,3*w,2*w),l.setRenderTarget(e),l.render(p,Qo)}_blur(e,i,r,l,c){const f=this._pingPongRenderTarget;this._halfBlur(e,f,i,r,l,"latitudinal",c),this._halfBlur(f,e,r,r,l,"longitudinal",c)}_halfBlur(e,i,r,l,c,f,p){const m=this._renderer,h=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&Mt("blur direction must be either latitudinal or longitudinal!");const x=3,_=this._lodMeshes[l];_.material=h;const g=h.uniforms,b=this._sizeLods[r]-1,E=isFinite(c)?Math.PI/(2*b):2*Math.PI/(2*kr-1),w=c/E,y=isFinite(c)?1+Math.floor(x*w):kr;y>kr&&nt(`sigmaRadians, ${c}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${kr}`);const S=[];let A=0;for(let F=0;F<kr;++F){const T=F/w,z=Math.exp(-T*T/2);S.push(z),F===0?A+=z:F<y&&(A+=2*z)}for(let F=0;F<S.length;F++)S[F]=S[F]/A;g.envMap.value=e.texture,g.samples.value=y,g.weights.value=S,g.latitudinal.value=f==="latitudinal",p&&(g.poleAxis.value=p);const{_lodMax:N}=this;g.dTheta.value=E,g.mipInt.value=N-r;const D=this._sizeLods[l],B=3*D*(l>N-dr?l-N+dr:0),U=4*(this._cubeSize-D);Bs(i,B,U,3*D,2*D),m.setRenderTarget(i),m.render(_,Qo)}}function LA(s){const e=[],i=[],r=[];let l=s;const c=s-dr+1+ex.length;for(let f=0;f<c;f++){const p=Math.pow(2,l);e.push(p);let m=1/p;f>s-dr?m=ex[f-s+dr-1]:f===0&&(m=0),i.push(m);const h=1/(p-2),x=-h,_=1+h,g=[x,x,_,x,_,_,x,x,_,_,x,_],b=6,E=6,w=3,y=2,S=1,A=new Float32Array(w*E*b),N=new Float32Array(y*E*b),D=new Float32Array(S*E*b);for(let U=0;U<b;U++){const F=U%3*2/3-1,T=U>2?0:-1,z=[F,T,0,F+2/3,T,0,F+2/3,T+1,0,F,T,0,F+2/3,T+1,0,F,T+1,0];A.set(z,w*E*U),N.set(g,y*E*U);const Y=[U,U,U,U,U,U];D.set(Y,S*E*U)}const B=new wa;B.setAttribute("position",new Xi(A,w)),B.setAttribute("uv",new Xi(N,y)),B.setAttribute("faceIndex",new Xi(D,S)),r.push(new Ki(B,null)),l>dr&&l--}return{lodMeshes:r,sizeLods:e,sigmas:i}}function ix(s,e,i){const r=new Wi(s,e,i);return r.texture.mapping=hu,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Bs(s,e,i,r,l){s.viewport.set(e,i,r,l),s.scissor.set(e,i,r,l)}function NA(s,e,i){return new Oi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:wA,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:mu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Sa,depthTest:!1,depthWrite:!1})}function UA(s,e,i){const r=new Float32Array(kr),l=new se(0,1,0);return new Oi({name:"SphericalGaussianBlur",defines:{n:kr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Sa,depthTest:!1,depthWrite:!1})}function ax(){return new Oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Sa,depthTest:!1,depthWrite:!1})}function rx(){return new Oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Sa,depthTest:!1,depthWrite:!1})}function mu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class Sv extends Wi{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new mv(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new ll(5,5,5),c=new Oi({name:"CubemapFromEquirect",uniforms:js(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Xn,blending:Sa});c.uniforms.tEquirect.value=i;const f=new Ki(l,c),p=i.minFilter;return i.minFilter===Hr&&(i.minFilter=In),new BE(1,10,this).update(e,f),i.minFilter=p,f.geometry.dispose(),f.material.dispose(),this}clear(e,i=!0,r=!0,l=!0){const c=e.getRenderTarget();for(let f=0;f<6;f++)e.setRenderTarget(this,f),e.clear(i,r,l);e.setRenderTarget(c)}}function OA(s){let e=new WeakMap,i=new WeakMap,r=null;function l(g,b=!1){return g==null?null:b?f(g):c(g)}function c(g){if(g&&g.isTexture){const b=g.mapping;if(b===Dd||b===Ld)if(e.has(g)){const E=e.get(g).texture;return p(E,g.mapping)}else{const E=g.image;if(E&&E.height>0){const w=new Sv(E.height);return w.fromEquirectangularTexture(s,g),e.set(g,w),g.addEventListener("dispose",h),p(w.texture,g.mapping)}else return null}}return g}function f(g){if(g&&g.isTexture){const b=g.mapping,E=b===Dd||b===Ld,w=b===Vr||b===Vs;if(E||w){let y=i.get(g);const S=y!==void 0?y.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==S)return r===null&&(r=new nx(s)),y=E?r.fromEquirectangular(g,y):r.fromCubemap(g,y),y.texture.pmremVersion=g.pmremVersion,i.set(g,y),y.texture;if(y!==void 0)return y.texture;{const A=g.image;return E&&A&&A.height>0||w&&A&&m(A)?(r===null&&(r=new nx(s)),y=E?r.fromEquirectangular(g):r.fromCubemap(g),y.texture.pmremVersion=g.pmremVersion,i.set(g,y),g.addEventListener("dispose",x),y.texture):null}}}return g}function p(g,b){return b===Dd?g.mapping=Vr:b===Ld&&(g.mapping=Vs),g}function m(g){let b=0;const E=6;for(let w=0;w<E;w++)g[w]!==void 0&&b++;return b===E}function h(g){const b=g.target;b.removeEventListener("dispose",h);const E=e.get(b);E!==void 0&&(e.delete(b),E.dispose())}function x(g){const b=g.target;b.removeEventListener("dispose",x);const E=i.get(b);E!==void 0&&(i.delete(b),E.dispose())}function _(){e=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:l,dispose:_}}function PA(s){const e={};function i(r){if(e[r]!==void 0)return e[r];const l=s.getExtension(r);return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&$h("WebGLRenderer: "+r+" extension not supported."),l}}}function IA(s,e,i,r){const l={},c=new WeakMap;function f(_){const g=_.target;g.index!==null&&e.remove(g.index);for(const E in g.attributes)e.remove(g.attributes[E]);g.removeEventListener("dispose",f),delete l[g.id];const b=c.get(g);b&&(e.remove(b),c.delete(g)),r.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,i.memory.geometries--}function p(_,g){return l[g.id]===!0||(g.addEventListener("dispose",f),l[g.id]=!0,i.memory.geometries++),g}function m(_){const g=_.attributes;for(const b in g)e.update(g[b],s.ARRAY_BUFFER)}function h(_){const g=[],b=_.index,E=_.attributes.position;let w=0;if(E===void 0)return;if(b!==null){const A=b.array;w=b.version;for(let N=0,D=A.length;N<D;N+=3){const B=A[N+0],U=A[N+1],F=A[N+2];g.push(B,U,U,F,F,B)}}else{const A=E.array;w=E.version;for(let N=0,D=A.length/3-1;N<D;N+=3){const B=N+0,U=N+1,F=N+2;g.push(B,U,U,F,F,B)}}const y=new(E.count>=65535?dv:fv)(g,1);y.version=w;const S=c.get(_);S&&e.remove(S),c.set(_,y)}function x(_){const g=c.get(_);if(g){const b=_.index;b!==null&&g.version<b.version&&h(_)}else h(_);return c.get(_)}return{get:p,update:m,getWireframeAttribute:x}}function FA(s,e,i){let r;function l(_){r=_}let c,f;function p(_){c=_.type,f=_.bytesPerElement}function m(_,g){s.drawElements(r,g,c,_*f),i.update(g,r,1)}function h(_,g,b){b!==0&&(s.drawElementsInstanced(r,g,c,_*f,b),i.update(g,r,b))}function x(_,g,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,g,0,c,_,0,b);let w=0;for(let y=0;y<b;y++)w+=g[y];i.update(w,r,1)}this.setMode=l,this.setIndex=p,this.render=m,this.renderInstances=h,this.renderMultiDraw=x}function zA(s){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,f,p){switch(i.calls++,f){case s.TRIANGLES:i.triangles+=p*(c/3);break;case s.LINES:i.lines+=p*(c/2);break;case s.LINE_STRIP:i.lines+=p*(c-1);break;case s.LINE_LOOP:i.lines+=p*c;break;case s.POINTS:i.points+=p*c;break;default:Mt("WebGLInfo: Unknown draw mode:",f);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function BA(s,e,i){const r=new WeakMap,l=new un;function c(f,p,m){const h=f.morphTargetInfluences,x=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,_=x!==void 0?x.length:0;let g=r.get(p);if(g===void 0||g.count!==_){let Y=function(){T.dispose(),r.delete(p),p.removeEventListener("dispose",Y)};var b=Y;g!==void 0&&g.texture.dispose();const E=p.morphAttributes.position!==void 0,w=p.morphAttributes.normal!==void 0,y=p.morphAttributes.color!==void 0,S=p.morphAttributes.position||[],A=p.morphAttributes.normal||[],N=p.morphAttributes.color||[];let D=0;E===!0&&(D=1),w===!0&&(D=2),y===!0&&(D=3);let B=p.attributes.position.count*D,U=1;B>e.maxTextureSize&&(U=Math.ceil(B/e.maxTextureSize),B=e.maxTextureSize);const F=new Float32Array(B*U*4*_),T=new lv(F,B,U,_);T.type=Vi,T.needsUpdate=!0;const z=D*4;for(let G=0;G<_;G++){const J=S[G],fe=A[G],me=N[G],j=B*U*4*G;for(let O=0;O<J.count;O++){const k=O*z;E===!0&&(l.fromBufferAttribute(J,O),F[j+k+0]=l.x,F[j+k+1]=l.y,F[j+k+2]=l.z,F[j+k+3]=0),w===!0&&(l.fromBufferAttribute(fe,O),F[j+k+4]=l.x,F[j+k+5]=l.y,F[j+k+6]=l.z,F[j+k+7]=0),y===!0&&(l.fromBufferAttribute(me,O),F[j+k+8]=l.x,F[j+k+9]=l.y,F[j+k+10]=l.z,F[j+k+11]=me.itemSize===4?l.w:1)}}g={count:_,texture:T,size:new Lt(B,U)},r.set(p,g),p.addEventListener("dispose",Y)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)m.getUniforms().setValue(s,"morphTexture",f.morphTexture,i);else{let E=0;for(let y=0;y<h.length;y++)E+=h[y];const w=p.morphTargetsRelative?1:1-E;m.getUniforms().setValue(s,"morphTargetBaseInfluence",w),m.getUniforms().setValue(s,"morphTargetInfluences",h)}m.getUniforms().setValue(s,"morphTargetsTexture",g.texture,i),m.getUniforms().setValue(s,"morphTargetsTextureSize",g.size)}return{update:c}}function kA(s,e,i,r,l){let c=new WeakMap;function f(h){const x=l.render.frame,_=h.geometry,g=e.get(h,_);if(c.get(g)!==x&&(e.update(g),c.set(g,x)),h.isInstancedMesh&&(h.hasEventListener("dispose",m)===!1&&h.addEventListener("dispose",m),c.get(h)!==x&&(i.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&i.update(h.instanceColor,s.ARRAY_BUFFER),c.set(h,x))),h.isSkinnedMesh){const b=h.skeleton;c.get(b)!==x&&(b.update(),c.set(b,x))}return g}function p(){c=new WeakMap}function m(h){const x=h.target;x.removeEventListener("dispose",m),r.releaseStatesOfObject(x),i.remove(x.instanceMatrix),x.instanceColor!==null&&i.remove(x.instanceColor)}return{update:f,dispose:p}}const HA={[Wx]:"LINEAR_TONE_MAPPING",[Xx]:"REINHARD_TONE_MAPPING",[Yx]:"CINEON_TONE_MAPPING",[Kx]:"ACES_FILMIC_TONE_MAPPING",[Zx]:"AGX_TONE_MAPPING",[Jx]:"NEUTRAL_TONE_MAPPING",[Qx]:"CUSTOM_TONE_MAPPING"};function GA(s,e,i,r,l){const c=new Wi(e,i,{type:s,depthBuffer:r,stencilBuffer:l,depthTexture:r?new qs(e,i):void 0}),f=new Wi(e,i,{type:Ta,depthBuffer:!1,stencilBuffer:!1}),p=new wa;p.setAttribute("position",new Ea([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new Ea([0,2,0,0,2,0],2));const m=new IE({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ki(p,m),x=new Ep(-1,1,1,-1,0,1);let _=null,g=null,b=!1,E,w=null,y=[],S=!1;this.setSize=function(A,N){c.setSize(A,N),f.setSize(A,N);for(let D=0;D<y.length;D++){const B=y[D];B.setSize&&B.setSize(A,N)}},this.setEffects=function(A){y=A,S=y.length>0&&y[0].isRenderPass===!0;const N=c.width,D=c.height;for(let B=0;B<y.length;B++){const U=y[B];U.setSize&&U.setSize(N,D)}},this.begin=function(A,N){if(b||A.toneMapping===ji&&y.length===0)return!1;if(w=N,N!==null){const D=N.width,B=N.height;(c.width!==D||c.height!==B)&&this.setSize(D,B)}return S===!1&&A.setRenderTarget(c),E=A.toneMapping,A.toneMapping=ji,!0},this.hasRenderPass=function(){return S},this.end=function(A,N){A.toneMapping=E,b=!0;let D=c,B=f;for(let U=0;U<y.length;U++){const F=y[U];if(F.enabled!==!1&&(F.render(A,B,D,N),F.needsSwap!==!1)){const T=D;D=B,B=T}}if(_!==A.outputColorSpace||g!==A.toneMapping){_=A.outputColorSpace,g=A.toneMapping,m.defines={},bt.getTransfer(_)===zt&&(m.defines.SRGB_TRANSFER="");const U=HA[g];U&&(m.defines[U]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=D.texture,A.setRenderTarget(w),A.render(h,x),w=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){c.depthTexture&&c.depthTexture.dispose(),c.dispose(),f.dispose(),p.dispose(),m.dispose()}}const bv=new Fn,tp=new qs(1,1),Ev=new lv,Mv=new dE,Tv=new mv,sx=[],ox=[],lx=new Float32Array(16),cx=new Float32Array(9),ux=new Float32Array(4);function Ys(s,e,i){const r=s[0];if(r<=0||r>0)return s;const l=e*i;let c=sx[l];if(c===void 0&&(c=new Float32Array(l),sx[l]=c),e!==0){r.toArray(c,0);for(let f=1,p=0;f!==e;++f)p+=i,s[f].toArray(c,p)}return c}function yn(s,e){if(s.length!==e.length)return!1;for(let i=0,r=s.length;i<r;i++)if(s[i]!==e[i])return!1;return!0}function Sn(s,e){for(let i=0,r=e.length;i<r;i++)s[i]=e[i]}function gu(s,e){let i=ox[e];i===void 0&&(i=new Int32Array(e),ox[e]=i);for(let r=0;r!==e;++r)i[r]=s.allocateTextureUnit();return i}function VA(s,e){const i=this.cache;i[0]!==e&&(s.uniform1f(this.addr,e),i[0]=e)}function qA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(yn(i,e))return;s.uniform2fv(this.addr,e),Sn(i,e)}}function jA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(yn(i,e))return;s.uniform3fv(this.addr,e),Sn(i,e)}}function WA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(yn(i,e))return;s.uniform4fv(this.addr,e),Sn(i,e)}}function XA(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(yn(i,e))return;s.uniformMatrix2fv(this.addr,!1,e),Sn(i,e)}else{if(yn(i,r))return;ux.set(r),s.uniformMatrix2fv(this.addr,!1,ux),Sn(i,r)}}function YA(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(yn(i,e))return;s.uniformMatrix3fv(this.addr,!1,e),Sn(i,e)}else{if(yn(i,r))return;cx.set(r),s.uniformMatrix3fv(this.addr,!1,cx),Sn(i,r)}}function KA(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(yn(i,e))return;s.uniformMatrix4fv(this.addr,!1,e),Sn(i,e)}else{if(yn(i,r))return;lx.set(r),s.uniformMatrix4fv(this.addr,!1,lx),Sn(i,r)}}function QA(s,e){const i=this.cache;i[0]!==e&&(s.uniform1i(this.addr,e),i[0]=e)}function ZA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(yn(i,e))return;s.uniform2iv(this.addr,e),Sn(i,e)}}function JA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(yn(i,e))return;s.uniform3iv(this.addr,e),Sn(i,e)}}function $A(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(yn(i,e))return;s.uniform4iv(this.addr,e),Sn(i,e)}}function e2(s,e){const i=this.cache;i[0]!==e&&(s.uniform1ui(this.addr,e),i[0]=e)}function t2(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(yn(i,e))return;s.uniform2uiv(this.addr,e),Sn(i,e)}}function n2(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(yn(i,e))return;s.uniform3uiv(this.addr,e),Sn(i,e)}}function i2(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(yn(i,e))return;s.uniform4uiv(this.addr,e),Sn(i,e)}}function a2(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l);let c;this.type===s.SAMPLER_2D_SHADOW?(tp.compareFunction=i.isReversedDepthBuffer()?yp:vp,c=tp):c=bv,i.setTexture2D(e||c,l)}function r2(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||Mv,l)}function s2(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||Tv,l)}function o2(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||Ev,l)}function l2(s){switch(s){case 5126:return VA;case 35664:return qA;case 35665:return jA;case 35666:return WA;case 35674:return XA;case 35675:return YA;case 35676:return KA;case 5124:case 35670:return QA;case 35667:case 35671:return ZA;case 35668:case 35672:return JA;case 35669:case 35673:return $A;case 5125:return e2;case 36294:return t2;case 36295:return n2;case 36296:return i2;case 35678:case 36198:case 36298:case 36306:case 35682:return a2;case 35679:case 36299:case 36307:return r2;case 35680:case 36300:case 36308:case 36293:return s2;case 36289:case 36303:case 36311:case 36292:return o2}}function c2(s,e){s.uniform1fv(this.addr,e)}function u2(s,e){const i=Ys(e,this.size,2);s.uniform2fv(this.addr,i)}function f2(s,e){const i=Ys(e,this.size,3);s.uniform3fv(this.addr,i)}function d2(s,e){const i=Ys(e,this.size,4);s.uniform4fv(this.addr,i)}function h2(s,e){const i=Ys(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,i)}function p2(s,e){const i=Ys(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,i)}function m2(s,e){const i=Ys(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,i)}function g2(s,e){s.uniform1iv(this.addr,e)}function _2(s,e){s.uniform2iv(this.addr,e)}function x2(s,e){s.uniform3iv(this.addr,e)}function v2(s,e){s.uniform4iv(this.addr,e)}function y2(s,e){s.uniform1uiv(this.addr,e)}function S2(s,e){s.uniform2uiv(this.addr,e)}function b2(s,e){s.uniform3uiv(this.addr,e)}function E2(s,e){s.uniform4uiv(this.addr,e)}function M2(s,e,i){const r=this.cache,l=e.length,c=gu(i,l);yn(r,c)||(s.uniform1iv(this.addr,c),Sn(r,c));let f;this.type===s.SAMPLER_2D_SHADOW?f=tp:f=bv;for(let p=0;p!==l;++p)i.setTexture2D(e[p]||f,c[p])}function T2(s,e,i){const r=this.cache,l=e.length,c=gu(i,l);yn(r,c)||(s.uniform1iv(this.addr,c),Sn(r,c));for(let f=0;f!==l;++f)i.setTexture3D(e[f]||Mv,c[f])}function A2(s,e,i){const r=this.cache,l=e.length,c=gu(i,l);yn(r,c)||(s.uniform1iv(this.addr,c),Sn(r,c));for(let f=0;f!==l;++f)i.setTextureCube(e[f]||Tv,c[f])}function R2(s,e,i){const r=this.cache,l=e.length,c=gu(i,l);yn(r,c)||(s.uniform1iv(this.addr,c),Sn(r,c));for(let f=0;f!==l;++f)i.setTexture2DArray(e[f]||Ev,c[f])}function C2(s){switch(s){case 5126:return c2;case 35664:return u2;case 35665:return f2;case 35666:return d2;case 35674:return h2;case 35675:return p2;case 35676:return m2;case 5124:case 35670:return g2;case 35667:case 35671:return _2;case 35668:case 35672:return x2;case 35669:case 35673:return v2;case 5125:return y2;case 36294:return S2;case 36295:return b2;case 36296:return E2;case 35678:case 36198:case 36298:case 36306:case 35682:return M2;case 35679:case 36299:case 36307:return T2;case 35680:case 36300:case 36308:case 36293:return A2;case 36289:case 36303:case 36311:case 36292:return R2}}class w2{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=l2(i.type)}}class D2{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=C2(i.type)}}class L2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let c=0,f=l.length;c!==f;++c){const p=l[c];p.setValue(e,i[p.id],r)}}}const oh=/(\w+)(\])?(\[|\.)?/g;function fx(s,e){s.seq.push(e),s.map[e.id]=e}function N2(s,e,i){const r=s.name,l=r.length;for(oh.lastIndex=0;;){const c=oh.exec(r),f=oh.lastIndex;let p=c[1];const m=c[2]==="]",h=c[3];if(m&&(p=p|0),h===void 0||h==="["&&f+2===l){fx(i,h===void 0?new w2(p,s,e):new D2(p,s,e));break}else{let _=i.map[p];_===void 0&&(_=new L2(p),fx(i,_)),i=_}}}class Jc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let f=0;f<r;++f){const p=e.getActiveUniform(i,f),m=e.getUniformLocation(i,p.name);N2(p,m,this)}const l=[],c=[];for(const f of this.seq)f.type===e.SAMPLER_2D_SHADOW||f.type===e.SAMPLER_CUBE_SHADOW||f.type===e.SAMPLER_2D_ARRAY_SHADOW?l.push(f):c.push(f);l.length>0&&(this.seq=l.concat(c))}setValue(e,i,r,l){const c=this.map[i];c!==void 0&&c.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let c=0,f=i.length;c!==f;++c){const p=i[c],m=r[p.id];m.needsUpdate!==!1&&p.setValue(e,m.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,c=e.length;l!==c;++l){const f=e[l];f.id in i&&r.push(f)}return r}}function dx(s,e,i){const r=s.createShader(e);return s.shaderSource(r,i),s.compileShader(r),r}const U2=37297;let O2=0;function P2(s,e){const i=s.split(`
`),r=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let f=l;f<c;f++){const p=f+1;r.push(`${p===e?">":" "} ${p}: ${i[f]}`)}return r.join(`
`)}const hx=new st;function I2(s){bt._getMatrix(hx,bt.workingColorSpace,s);const e=`mat3( ${hx.elements.map(i=>i.toFixed(4))} )`;switch(bt.getTransfer(s)){case au:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function px(s,e,i){const r=s.getShaderParameter(e,s.COMPILE_STATUS),c=(s.getShaderInfoLog(e)||"").trim();if(r&&c==="")return"";const f=/ERROR: 0:(\d+)/.exec(c);if(f){const p=parseInt(f[1]);return i.toUpperCase()+`

`+c+`

`+P2(s.getShaderSource(e),p)}else return c}function F2(s,e){const i=I2(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}const z2={[Wx]:"Linear",[Xx]:"Reinhard",[Yx]:"Cineon",[Kx]:"ACESFilmic",[Zx]:"AgX",[Jx]:"Neutral",[Qx]:"Custom"};function B2(s,e){const i=z2[e];return i===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Vc=new se;function k2(){bt.getLuminanceCoefficients(Vc);const s=Vc.x.toFixed(4),e=Vc.y.toFixed(4),i=Vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function G2(s){const e=[];for(const i in s){const r=s[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function V2(s,e){const i={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const c=s.getActiveAttrib(e,l),f=c.name;let p=1;c.type===s.FLOAT_MAT2&&(p=2),c.type===s.FLOAT_MAT3&&(p=3),c.type===s.FLOAT_MAT4&&(p=4),i[f]={type:c.type,location:s.getAttribLocation(e,f),locationSize:p}}return i}function $o(s){return s!==""}function mx(s,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gx(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const q2=/^[ \t]*#include +<([\w\d./]+)>/gm;function np(s){return s.replace(q2,W2)}const j2=new Map;function W2(s,e){let i=ft[e];if(i===void 0){const r=j2.get(e);if(r!==void 0)i=ft[r],nt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return np(i)}const X2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _x(s){return s.replace(X2,Y2)}function Y2(s,e,i,r){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function xx(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const K2={[Xc]:"SHADOWMAP_TYPE_PCF",[Jo]:"SHADOWMAP_TYPE_VSM"};function Q2(s){return K2[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Z2={[Vr]:"ENVMAP_TYPE_CUBE",[Vs]:"ENVMAP_TYPE_CUBE",[hu]:"ENVMAP_TYPE_CUBE_UV"};function J2(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":Z2[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const $2={[Vs]:"ENVMAP_MODE_REFRACTION"};function eR(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":$2[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const tR={[jx]:"ENVMAP_BLENDING_MULTIPLY",[jb]:"ENVMAP_BLENDING_MIX",[Wb]:"ENVMAP_BLENDING_ADD"};function nR(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":tR[s.combine]||"ENVMAP_BLENDING_NONE"}function iR(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function aR(s,e,i,r){const l=s.getContext(),c=i.defines;let f=i.vertexShader,p=i.fragmentShader;const m=Q2(i),h=J2(i),x=eR(i),_=nR(i),g=iR(i),b=H2(i),E=G2(c),w=l.createProgram();let y,S,A=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter($o).join(`
`),y.length>0&&(y+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter($o).join(`
`),S.length>0&&(S+=`
`)):(y=[xx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+x:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),S=[xx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+x:"",i.envMap?"#define "+_:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ji?"#define TONE_MAPPING":"",i.toneMapping!==ji?ft.tonemapping_pars_fragment:"",i.toneMapping!==ji?B2("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,F2("linearToOutputTexel",i.outputColorSpace),k2(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter($o).join(`
`)),f=np(f),f=mx(f,i),f=gx(f,i),p=np(p),p=mx(p,i),p=gx(p,i),f=_x(f),p=_x(p),i.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,y=[b,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,S=["#define varying in",i.glslVersion===N_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===N_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const N=A+y+f,D=A+S+p,B=dx(l,l.VERTEX_SHADER,N),U=dx(l,l.FRAGMENT_SHADER,D);l.attachShader(w,B),l.attachShader(w,U),i.index0AttributeName!==void 0?l.bindAttribLocation(w,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(w,0,"position"),l.linkProgram(w);function F(G){if(s.debug.checkShaderErrors){const J=l.getProgramInfoLog(w)||"",fe=l.getShaderInfoLog(B)||"",me=l.getShaderInfoLog(U)||"",j=J.trim(),O=fe.trim(),k=me.trim();let le=!0,_e=!0;if(l.getProgramParameter(w,l.LINK_STATUS)===!1)if(le=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(l,w,B,U);else{const Ee=px(l,B,"vertex"),P=px(l,U,"fragment");Mt("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(w,l.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+j+`
`+Ee+`
`+P)}else j!==""?nt("WebGLProgram: Program Info Log:",j):(O===""||k==="")&&(_e=!1);_e&&(G.diagnostics={runnable:le,programLog:j,vertexShader:{log:O,prefix:y},fragmentShader:{log:k,prefix:S}})}l.deleteShader(B),l.deleteShader(U),T=new Jc(l,w),z=V2(l,w)}let T;this.getUniforms=function(){return T===void 0&&F(this),T};let z;this.getAttributes=function(){return z===void 0&&F(this),z};let Y=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Y===!1&&(Y=l.getProgramParameter(w,U2)),Y},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(w),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=O2++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=B,this.fragmentShader=U,this}let rR=0;class sR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(r),f=this._getShaderCacheForMaterial(e);return f.has(l)===!1&&(f.add(l),l.usedTimes++),f.has(c)===!1&&(f.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new oR(e),i.set(e,r)),r}}class oR{constructor(e){this.id=rR++,this.code=e,this.usedTimes=0}}function lR(s){return s===qr||s===tu||s===nu}function cR(s,e,i,r,l,c){const f=new cv,p=new sR,m=new Set,h=[],x=new Map,_=r.logarithmicDepthBuffer;let g=r.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(T){return m.add(T),T===0?"uv":`uv${T}`}function w(T,z,Y,G,J,fe){const me=G.fog,j=J.geometry,O=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?G.environment:null,k=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap,le=e.get(T.envMap||O,k),_e=le&&le.mapping===hu?le.image.height:null,Ee=b[T.type];T.precision!==null&&(g=r.getMaxPrecision(T.precision),g!==T.precision&&nt("WebGLProgram.getParameters:",T.precision,"not supported, using",g,"instead."));const P=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,$=P!==void 0?P.length:0;let ye=0;j.morphAttributes.position!==void 0&&(ye=1),j.morphAttributes.normal!==void 0&&(ye=2),j.morphAttributes.color!==void 0&&(ye=3);let Re,Le,oe,Se;if(Ee){const tt=Gi[Ee];Re=tt.vertexShader,Le=tt.fragmentShader}else Re=T.vertexShader,Le=T.fragmentShader,p.update(T),oe=p.getVertexShaderID(T),Se=p.getFragmentShaderID(T);const Te=s.getRenderTarget(),He=s.state.buffers.depth.getReversed(),et=J.isInstancedMesh===!0,Je=J.isBatchedMesh===!0,qt=!!T.map,dt=!!T.matcap,xt=!!le,Nt=!!T.aoMap,ct=!!T.lightMap,sn=!!T.bumpMap,Xt=!!T.normalMap,Mn=!!T.displacementMap,W=!!T.emissiveMap,en=!!T.metalnessMap,ht=!!T.roughnessMap,Bt=T.anisotropy>0,Ce=T.clearcoat>0,Qt=T.dispersion>0,L=T.iridescence>0,M=T.sheen>0,Z=T.transmission>0,xe=Bt&&!!T.anisotropyMap,Me=Ce&&!!T.clearcoatMap,we=Ce&&!!T.clearcoatNormalMap,Oe=Ce&&!!T.clearcoatRoughnessMap,ue=L&&!!T.iridescenceMap,de=L&&!!T.iridescenceThicknessMap,Pe=M&&!!T.sheenColorMap,Ie=M&&!!T.sheenRoughnessMap,Ne=!!T.specularMap,De=!!T.specularColorMap,it=!!T.specularIntensityMap,at=Z&&!!T.transmissionMap,pt=Z&&!!T.thicknessMap,V=!!T.gradientMap,Ae=!!T.alphaMap,pe=T.alphaTest>0,Be=!!T.alphaHash,Ue=!!T.extensions;let be=ji;T.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(be=s.toneMapping);const Xe={shaderID:Ee,shaderType:T.type,shaderName:T.name,vertexShader:Re,fragmentShader:Le,defines:T.defines,customVertexShaderID:oe,customFragmentShaderID:Se,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:g,batching:Je,batchingColor:Je&&J._colorsTexture!==null,instancing:et,instancingColor:et&&J.instanceColor!==null,instancingMorph:et&&J.morphTexture!==null,outputColorSpace:Te===null?s.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!T.alphaToCoverage,map:qt,matcap:dt,envMap:xt,envMapMode:xt&&le.mapping,envMapCubeUVHeight:_e,aoMap:Nt,lightMap:ct,bumpMap:sn,normalMap:Xt,displacementMap:Mn,emissiveMap:W,normalMapObjectSpace:Xt&&T.normalMapType===Kb,normalMapTangentSpace:Xt&&T.normalMapType===w_,packedNormalMap:Xt&&T.normalMapType===w_&&lR(T.normalMap.format),metalnessMap:en,roughnessMap:ht,anisotropy:Bt,anisotropyMap:xe,clearcoat:Ce,clearcoatMap:Me,clearcoatNormalMap:we,clearcoatRoughnessMap:Oe,dispersion:Qt,iridescence:L,iridescenceMap:ue,iridescenceThicknessMap:de,sheen:M,sheenColorMap:Pe,sheenRoughnessMap:Ie,specularMap:Ne,specularColorMap:De,specularIntensityMap:it,transmission:Z,transmissionMap:at,thicknessMap:pt,gradientMap:V,opaque:T.transparent===!1&&T.blending===ks&&T.alphaToCoverage===!1,alphaMap:Ae,alphaTest:pe,alphaHash:Be,combine:T.combine,mapUv:qt&&E(T.map.channel),aoMapUv:Nt&&E(T.aoMap.channel),lightMapUv:ct&&E(T.lightMap.channel),bumpMapUv:sn&&E(T.bumpMap.channel),normalMapUv:Xt&&E(T.normalMap.channel),displacementMapUv:Mn&&E(T.displacementMap.channel),emissiveMapUv:W&&E(T.emissiveMap.channel),metalnessMapUv:en&&E(T.metalnessMap.channel),roughnessMapUv:ht&&E(T.roughnessMap.channel),anisotropyMapUv:xe&&E(T.anisotropyMap.channel),clearcoatMapUv:Me&&E(T.clearcoatMap.channel),clearcoatNormalMapUv:we&&E(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&E(T.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&E(T.iridescenceMap.channel),iridescenceThicknessMapUv:de&&E(T.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&E(T.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&E(T.sheenRoughnessMap.channel),specularMapUv:Ne&&E(T.specularMap.channel),specularColorMapUv:De&&E(T.specularColorMap.channel),specularIntensityMapUv:it&&E(T.specularIntensityMap.channel),transmissionMapUv:at&&E(T.transmissionMap.channel),thicknessMapUv:pt&&E(T.thicknessMap.channel),alphaMapUv:Ae&&E(T.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Xt||Bt),vertexNormals:!!j.attributes.normal,vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!j.attributes.uv&&(qt||Ae),fog:!!me,useFog:T.fog===!0,fogExp2:!!me&&me.isFogExp2,flatShading:T.wireframe===!1&&(T.flatShading===!0||j.attributes.normal===void 0&&Xt===!1&&(T.isMeshLambertMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isMeshPhysicalMaterial)),sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:He,skinning:J.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ye,numDirLights:z.directional.length,numPointLights:z.point.length,numSpotLights:z.spot.length,numSpotLightMaps:z.spotLightMap.length,numRectAreaLights:z.rectArea.length,numHemiLights:z.hemi.length,numDirLightShadows:z.directionalShadowMap.length,numPointLightShadows:z.pointShadowMap.length,numSpotLightShadows:z.spotShadowMap.length,numSpotLightShadowsWithMaps:z.numSpotLightShadowsWithMaps,numLightProbes:z.numLightProbes,numLightProbeGrids:fe.length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&Y.length>0,shadowMapType:s.shadowMap.type,toneMapping:be,decodeVideoTexture:qt&&T.map.isVideoTexture===!0&&bt.getTransfer(T.map.colorSpace)===zt,decodeVideoTextureEmissive:W&&T.emissiveMap.isVideoTexture===!0&&bt.getTransfer(T.emissiveMap.colorSpace)===zt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===va,flipSided:T.side===Xn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ue&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&T.extensions.multiDraw===!0||Je)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Xe.vertexUv1s=m.has(1),Xe.vertexUv2s=m.has(2),Xe.vertexUv3s=m.has(3),m.clear(),Xe}function y(T){const z=[];if(T.shaderID?z.push(T.shaderID):(z.push(T.customVertexShaderID),z.push(T.customFragmentShaderID)),T.defines!==void 0)for(const Y in T.defines)z.push(Y),z.push(T.defines[Y]);return T.isRawShaderMaterial===!1&&(S(z,T),A(z,T),z.push(s.outputColorSpace)),z.push(T.customProgramCacheKey),z.join()}function S(T,z){T.push(z.precision),T.push(z.outputColorSpace),T.push(z.envMapMode),T.push(z.envMapCubeUVHeight),T.push(z.mapUv),T.push(z.alphaMapUv),T.push(z.lightMapUv),T.push(z.aoMapUv),T.push(z.bumpMapUv),T.push(z.normalMapUv),T.push(z.displacementMapUv),T.push(z.emissiveMapUv),T.push(z.metalnessMapUv),T.push(z.roughnessMapUv),T.push(z.anisotropyMapUv),T.push(z.clearcoatMapUv),T.push(z.clearcoatNormalMapUv),T.push(z.clearcoatRoughnessMapUv),T.push(z.iridescenceMapUv),T.push(z.iridescenceThicknessMapUv),T.push(z.sheenColorMapUv),T.push(z.sheenRoughnessMapUv),T.push(z.specularMapUv),T.push(z.specularColorMapUv),T.push(z.specularIntensityMapUv),T.push(z.transmissionMapUv),T.push(z.thicknessMapUv),T.push(z.combine),T.push(z.fogExp2),T.push(z.sizeAttenuation),T.push(z.morphTargetsCount),T.push(z.morphAttributeCount),T.push(z.numDirLights),T.push(z.numPointLights),T.push(z.numSpotLights),T.push(z.numSpotLightMaps),T.push(z.numHemiLights),T.push(z.numRectAreaLights),T.push(z.numDirLightShadows),T.push(z.numPointLightShadows),T.push(z.numSpotLightShadows),T.push(z.numSpotLightShadowsWithMaps),T.push(z.numLightProbes),T.push(z.shadowMapType),T.push(z.toneMapping),T.push(z.numClippingPlanes),T.push(z.numClipIntersection),T.push(z.depthPacking)}function A(T,z){f.disableAll(),z.instancing&&f.enable(0),z.instancingColor&&f.enable(1),z.instancingMorph&&f.enable(2),z.matcap&&f.enable(3),z.envMap&&f.enable(4),z.normalMapObjectSpace&&f.enable(5),z.normalMapTangentSpace&&f.enable(6),z.clearcoat&&f.enable(7),z.iridescence&&f.enable(8),z.alphaTest&&f.enable(9),z.vertexColors&&f.enable(10),z.vertexAlphas&&f.enable(11),z.vertexUv1s&&f.enable(12),z.vertexUv2s&&f.enable(13),z.vertexUv3s&&f.enable(14),z.vertexTangents&&f.enable(15),z.anisotropy&&f.enable(16),z.alphaHash&&f.enable(17),z.batching&&f.enable(18),z.dispersion&&f.enable(19),z.batchingColor&&f.enable(20),z.gradientMap&&f.enable(21),z.packedNormalMap&&f.enable(22),z.vertexNormals&&f.enable(23),T.push(f.mask),f.disableAll(),z.fog&&f.enable(0),z.useFog&&f.enable(1),z.flatShading&&f.enable(2),z.logarithmicDepthBuffer&&f.enable(3),z.reversedDepthBuffer&&f.enable(4),z.skinning&&f.enable(5),z.morphTargets&&f.enable(6),z.morphNormals&&f.enable(7),z.morphColors&&f.enable(8),z.premultipliedAlpha&&f.enable(9),z.shadowMapEnabled&&f.enable(10),z.doubleSided&&f.enable(11),z.flipSided&&f.enable(12),z.useDepthPacking&&f.enable(13),z.dithering&&f.enable(14),z.transmission&&f.enable(15),z.sheen&&f.enable(16),z.opaque&&f.enable(17),z.pointsUvs&&f.enable(18),z.decodeVideoTexture&&f.enable(19),z.decodeVideoTextureEmissive&&f.enable(20),z.alphaToCoverage&&f.enable(21),z.numLightProbeGrids>0&&f.enable(22),T.push(f.mask)}function N(T){const z=b[T.type];let Y;if(z){const G=Gi[z];Y=UE.clone(G.uniforms)}else Y=T.uniforms;return Y}function D(T,z){let Y=x.get(z);return Y!==void 0?++Y.usedTimes:(Y=new aR(s,z,T,l),h.push(Y),x.set(z,Y)),Y}function B(T){if(--T.usedTimes===0){const z=h.indexOf(T);h[z]=h[h.length-1],h.pop(),x.delete(T.cacheKey),T.destroy()}}function U(T){p.remove(T)}function F(){p.dispose()}return{getParameters:w,getProgramCacheKey:y,getUniforms:N,acquireProgram:D,releaseProgram:B,releaseShaderCache:U,programs:h,dispose:F}}function uR(){let s=new WeakMap;function e(f){return s.has(f)}function i(f){let p=s.get(f);return p===void 0&&(p={},s.set(f,p)),p}function r(f){s.delete(f)}function l(f,p,m){s.get(f)[p]=m}function c(){s=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:c}}function fR(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function vx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function yx(){const s=[];let e=0;const i=[],r=[],l=[];function c(){e=0,i.length=0,r.length=0,l.length=0}function f(g){let b=0;return g.isInstancedMesh&&(b+=2),g.isSkinnedMesh&&(b+=1),b}function p(g,b,E,w,y,S){let A=s[e];return A===void 0?(A={id:g.id,object:g,geometry:b,material:E,materialVariant:f(g),groupOrder:w,renderOrder:g.renderOrder,z:y,group:S},s[e]=A):(A.id=g.id,A.object=g,A.geometry=b,A.material=E,A.materialVariant=f(g),A.groupOrder=w,A.renderOrder=g.renderOrder,A.z=y,A.group=S),e++,A}function m(g,b,E,w,y,S){const A=p(g,b,E,w,y,S);E.transmission>0?r.push(A):E.transparent===!0?l.push(A):i.push(A)}function h(g,b,E,w,y,S){const A=p(g,b,E,w,y,S);E.transmission>0?r.unshift(A):E.transparent===!0?l.unshift(A):i.unshift(A)}function x(g,b){i.length>1&&i.sort(g||fR),r.length>1&&r.sort(b||vx),l.length>1&&l.sort(b||vx)}function _(){for(let g=e,b=s.length;g<b;g++){const E=s[g];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:i,transmissive:r,transparent:l,init:c,push:m,unshift:h,finish:_,sort:x}}function dR(){let s=new WeakMap;function e(r,l){const c=s.get(r);let f;return c===void 0?(f=new yx,s.set(r,[f])):l>=c.length?(f=new yx,c.push(f)):f=c[l],f}function i(){s=new WeakMap}return{get:e,dispose:i}}function hR(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new se,color:new Vt};break;case"SpotLight":i={position:new se,direction:new se,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new se,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new se,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":i={color:new Vt,position:new se,halfWidth:new se,halfHeight:new se};break}return s[e.id]=i,i}}}function pR(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=i,i}}}let mR=0;function gR(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function _R(s){const e=new hR,i=pR(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new se);const l=new se,c=new vn,f=new vn;function p(h){let x=0,_=0,g=0;for(let z=0;z<9;z++)r.probe[z].set(0,0,0);let b=0,E=0,w=0,y=0,S=0,A=0,N=0,D=0,B=0,U=0,F=0;h.sort(gR);for(let z=0,Y=h.length;z<Y;z++){const G=h[z],J=G.color,fe=G.intensity,me=G.distance;let j=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===qr?j=G.shadow.map.texture:j=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)x+=J.r*fe,_+=J.g*fe,g+=J.b*fe;else if(G.isLightProbe){for(let O=0;O<9;O++)r.probe[O].addScaledVector(G.sh.coefficients[O],fe);F++}else if(G.isDirectionalLight){const O=e.get(G);if(O.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const k=G.shadow,le=i.get(G);le.shadowIntensity=k.intensity,le.shadowBias=k.bias,le.shadowNormalBias=k.normalBias,le.shadowRadius=k.radius,le.shadowMapSize=k.mapSize,r.directionalShadow[b]=le,r.directionalShadowMap[b]=j,r.directionalShadowMatrix[b]=G.shadow.matrix,A++}r.directional[b]=O,b++}else if(G.isSpotLight){const O=e.get(G);O.position.setFromMatrixPosition(G.matrixWorld),O.color.copy(J).multiplyScalar(fe),O.distance=me,O.coneCos=Math.cos(G.angle),O.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),O.decay=G.decay,r.spot[w]=O;const k=G.shadow;if(G.map&&(r.spotLightMap[B]=G.map,B++,k.updateMatrices(G),G.castShadow&&U++),r.spotLightMatrix[w]=k.matrix,G.castShadow){const le=i.get(G);le.shadowIntensity=k.intensity,le.shadowBias=k.bias,le.shadowNormalBias=k.normalBias,le.shadowRadius=k.radius,le.shadowMapSize=k.mapSize,r.spotShadow[w]=le,r.spotShadowMap[w]=j,D++}w++}else if(G.isRectAreaLight){const O=e.get(G);O.color.copy(J).multiplyScalar(fe),O.halfWidth.set(G.width*.5,0,0),O.halfHeight.set(0,G.height*.5,0),r.rectArea[y]=O,y++}else if(G.isPointLight){const O=e.get(G);if(O.color.copy(G.color).multiplyScalar(G.intensity),O.distance=G.distance,O.decay=G.decay,G.castShadow){const k=G.shadow,le=i.get(G);le.shadowIntensity=k.intensity,le.shadowBias=k.bias,le.shadowNormalBias=k.normalBias,le.shadowRadius=k.radius,le.shadowMapSize=k.mapSize,le.shadowCameraNear=k.camera.near,le.shadowCameraFar=k.camera.far,r.pointShadow[E]=le,r.pointShadowMap[E]=j,r.pointShadowMatrix[E]=G.shadow.matrix,N++}r.point[E]=O,E++}else if(G.isHemisphereLight){const O=e.get(G);O.skyColor.copy(G.color).multiplyScalar(fe),O.groundColor.copy(G.groundColor).multiplyScalar(fe),r.hemi[S]=O,S++}}y>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ke.LTC_FLOAT_1,r.rectAreaLTC2=ke.LTC_FLOAT_2):(r.rectAreaLTC1=ke.LTC_HALF_1,r.rectAreaLTC2=ke.LTC_HALF_2)),r.ambient[0]=x,r.ambient[1]=_,r.ambient[2]=g;const T=r.hash;(T.directionalLength!==b||T.pointLength!==E||T.spotLength!==w||T.rectAreaLength!==y||T.hemiLength!==S||T.numDirectionalShadows!==A||T.numPointShadows!==N||T.numSpotShadows!==D||T.numSpotMaps!==B||T.numLightProbes!==F)&&(r.directional.length=b,r.spot.length=w,r.rectArea.length=y,r.point.length=E,r.hemi.length=S,r.directionalShadow.length=A,r.directionalShadowMap.length=A,r.pointShadow.length=N,r.pointShadowMap.length=N,r.spotShadow.length=D,r.spotShadowMap.length=D,r.directionalShadowMatrix.length=A,r.pointShadowMatrix.length=N,r.spotLightMatrix.length=D+B-U,r.spotLightMap.length=B,r.numSpotLightShadowsWithMaps=U,r.numLightProbes=F,T.directionalLength=b,T.pointLength=E,T.spotLength=w,T.rectAreaLength=y,T.hemiLength=S,T.numDirectionalShadows=A,T.numPointShadows=N,T.numSpotShadows=D,T.numSpotMaps=B,T.numLightProbes=F,r.version=mR++)}function m(h,x){let _=0,g=0,b=0,E=0,w=0;const y=x.matrixWorldInverse;for(let S=0,A=h.length;S<A;S++){const N=h[S];if(N.isDirectionalLight){const D=r.directional[_];D.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(y),_++}else if(N.isSpotLight){const D=r.spot[b];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(y),D.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(y),b++}else if(N.isRectAreaLight){const D=r.rectArea[E];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(y),f.identity(),c.copy(N.matrixWorld),c.premultiply(y),f.extractRotation(c),D.halfWidth.set(N.width*.5,0,0),D.halfHeight.set(0,N.height*.5,0),D.halfWidth.applyMatrix4(f),D.halfHeight.applyMatrix4(f),E++}else if(N.isPointLight){const D=r.point[g];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(y),g++}else if(N.isHemisphereLight){const D=r.hemi[w];D.direction.setFromMatrixPosition(N.matrixWorld),D.direction.transformDirection(y),w++}}}return{setup:p,setupView:m,state:r}}function Sx(s){const e=new _R(s),i=[],r=[],l=[];function c(g){_.camera=g,i.length=0,r.length=0,l.length=0}function f(g){i.push(g)}function p(g){r.push(g)}function m(g){l.push(g)}function h(){e.setup(i)}function x(g){e.setupView(i,g)}const _={lightsArray:i,shadowsArray:r,lightProbeGridArray:l,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:_,setupLights:h,setupLightsView:x,pushLight:f,pushShadow:p,pushLightProbeGrid:m}}function xR(s){let e=new WeakMap;function i(l,c=0){const f=e.get(l);let p;return f===void 0?(p=new Sx(s),e.set(l,[p])):c>=f.length?(p=new Sx(s),f.push(p)):p=f[c],p}function r(){e=new WeakMap}return{get:i,dispose:r}}const vR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yR=`uniform sampler2D shadow_pass;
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
}`,SR=[new se(1,0,0),new se(-1,0,0),new se(0,1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1)],bR=[new se(0,-1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1),new se(0,-1,0),new se(0,-1,0)],bx=new vn,Zo=new se,lh=new se;function ER(s,e,i){let r=new pv;const l=new Lt,c=new Lt,f=new un,p=new FE,m=new zE,h={},x=i.maxTextureSize,_={[hr]:Xn,[Xn]:hr,[va]:va},g=new Oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:vR,fragmentShader:yR}),b=g.clone();b.defines.HORIZONTAL_PASS=1;const E=new wa;E.setAttribute("position",new Xi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new Ki(E,g),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xc;let S=this.type;this.render=function(U,F,T){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||U.length===0)return;this.type===Ab&&(nt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Xc);const z=s.getRenderTarget(),Y=s.getActiveCubeFace(),G=s.getActiveMipmapLevel(),J=s.state;J.setBlending(Sa),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);const fe=S!==this.type;fe&&F.traverse(function(me){me.material&&(Array.isArray(me.material)?me.material.forEach(j=>j.needsUpdate=!0):me.material.needsUpdate=!0)});for(let me=0,j=U.length;me<j;me++){const O=U[me],k=O.shadow;if(k===void 0){nt("WebGLShadowMap:",O,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;l.copy(k.mapSize);const le=k.getFrameExtents();l.multiply(le),c.copy(k.mapSize),(l.x>x||l.y>x)&&(l.x>x&&(c.x=Math.floor(x/le.x),l.x=c.x*le.x,k.mapSize.x=c.x),l.y>x&&(c.y=Math.floor(x/le.y),l.y=c.y*le.y,k.mapSize.y=c.y));const _e=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=_e,k.map===null||fe===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Jo){if(O.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Wi(l.x,l.y,{format:qr,type:Ta,minFilter:In,magFilter:In,generateMipmaps:!1}),k.map.texture.name=O.name+".shadowMap",k.map.depthTexture=new qs(l.x,l.y,Vi),k.map.depthTexture.name=O.name+".shadowMapDepth",k.map.depthTexture.format=Aa,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Dn,k.map.depthTexture.magFilter=Dn}else O.isPointLight?(k.map=new Sv(l.x),k.map.depthTexture=new LE(l.x,Yi)):(k.map=new Wi(l.x,l.y),k.map.depthTexture=new qs(l.x,l.y,Yi)),k.map.depthTexture.name=O.name+".shadowMap",k.map.depthTexture.format=Aa,this.type===Xc?(k.map.depthTexture.compareFunction=_e?yp:vp,k.map.depthTexture.minFilter=In,k.map.depthTexture.magFilter=In):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Dn,k.map.depthTexture.magFilter=Dn);k.camera.updateProjectionMatrix()}const Ee=k.map.isWebGLCubeRenderTarget?6:1;for(let P=0;P<Ee;P++){if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,P),s.clear();else{P===0&&(s.setRenderTarget(k.map),s.clear());const $=k.getViewport(P);f.set(c.x*$.x,c.y*$.y,c.x*$.z,c.y*$.w),J.viewport(f)}if(O.isPointLight){const $=k.camera,ye=k.matrix,Re=O.distance||$.far;Re!==$.far&&($.far=Re,$.updateProjectionMatrix()),Zo.setFromMatrixPosition(O.matrixWorld),$.position.copy(Zo),lh.copy($.position),lh.add(SR[P]),$.up.copy(bR[P]),$.lookAt(lh),$.updateMatrixWorld(),ye.makeTranslation(-Zo.x,-Zo.y,-Zo.z),bx.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),k._frustum.setFromProjectionMatrix(bx,$.coordinateSystem,$.reversedDepth)}else k.updateMatrices(O);r=k.getFrustum(),D(F,T,k.camera,O,this.type)}k.isPointLightShadow!==!0&&this.type===Jo&&A(k,T),k.needsUpdate=!1}S=this.type,y.needsUpdate=!1,s.setRenderTarget(z,Y,G)};function A(U,F){const T=e.update(w);g.defines.VSM_SAMPLES!==U.blurSamples&&(g.defines.VSM_SAMPLES=U.blurSamples,b.defines.VSM_SAMPLES=U.blurSamples,g.needsUpdate=!0,b.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new Wi(l.x,l.y,{format:qr,type:Ta})),g.uniforms.shadow_pass.value=U.map.depthTexture,g.uniforms.resolution.value=U.mapSize,g.uniforms.radius.value=U.radius,s.setRenderTarget(U.mapPass),s.clear(),s.renderBufferDirect(F,null,T,g,w,null),b.uniforms.shadow_pass.value=U.mapPass.texture,b.uniforms.resolution.value=U.mapSize,b.uniforms.radius.value=U.radius,s.setRenderTarget(U.map),s.clear(),s.renderBufferDirect(F,null,T,b,w,null)}function N(U,F,T,z){let Y=null;const G=T.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(G!==void 0)Y=G;else if(Y=T.isPointLight===!0?m:p,s.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){const J=Y.uuid,fe=F.uuid;let me=h[J];me===void 0&&(me={},h[J]=me);let j=me[fe];j===void 0&&(j=Y.clone(),me[fe]=j,F.addEventListener("dispose",B)),Y=j}if(Y.visible=F.visible,Y.wireframe=F.wireframe,z===Jo?Y.side=F.shadowSide!==null?F.shadowSide:F.side:Y.side=F.shadowSide!==null?F.shadowSide:_[F.side],Y.alphaMap=F.alphaMap,Y.alphaTest=F.alphaToCoverage===!0?.5:F.alphaTest,Y.map=F.map,Y.clipShadows=F.clipShadows,Y.clippingPlanes=F.clippingPlanes,Y.clipIntersection=F.clipIntersection,Y.displacementMap=F.displacementMap,Y.displacementScale=F.displacementScale,Y.displacementBias=F.displacementBias,Y.wireframeLinewidth=F.wireframeLinewidth,Y.linewidth=F.linewidth,T.isPointLight===!0&&Y.isMeshDistanceMaterial===!0){const J=s.properties.get(Y);J.light=T}return Y}function D(U,F,T,z,Y){if(U.visible===!1)return;if(U.layers.test(F.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&Y===Jo)&&(!U.frustumCulled||r.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,U.matrixWorld);const fe=e.update(U),me=U.material;if(Array.isArray(me)){const j=fe.groups;for(let O=0,k=j.length;O<k;O++){const le=j[O],_e=me[le.materialIndex];if(_e&&_e.visible){const Ee=N(U,_e,z,Y);U.onBeforeShadow(s,U,F,T,fe,Ee,le),s.renderBufferDirect(T,null,fe,Ee,U,le),U.onAfterShadow(s,U,F,T,fe,Ee,le)}}}else if(me.visible){const j=N(U,me,z,Y);U.onBeforeShadow(s,U,F,T,fe,j,null),s.renderBufferDirect(T,null,fe,j,U,null),U.onAfterShadow(s,U,F,T,fe,j,null)}}const J=U.children;for(let fe=0,me=J.length;fe<me;fe++)D(J[fe],F,T,z,Y)}function B(U){U.target.removeEventListener("dispose",B);for(const T in h){const z=h[T],Y=U.target.uuid;Y in z&&(z[Y].dispose(),delete z[Y])}}}function MR(s,e){function i(){let V=!1;const Ae=new un;let pe=null;const Be=new un(0,0,0,0);return{setMask:function(Ue){pe!==Ue&&!V&&(s.colorMask(Ue,Ue,Ue,Ue),pe=Ue)},setLocked:function(Ue){V=Ue},setClear:function(Ue,be,Xe,tt,tn){tn===!0&&(Ue*=tt,be*=tt,Xe*=tt),Ae.set(Ue,be,Xe,tt),Be.equals(Ae)===!1&&(s.clearColor(Ue,be,Xe,tt),Be.copy(Ae))},reset:function(){V=!1,pe=null,Be.set(-1,0,0,0)}}}function r(){let V=!1,Ae=!1,pe=null,Be=null,Ue=null;return{setReversed:function(be){if(Ae!==be){const Xe=e.get("EXT_clip_control");be?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),Ae=be;const tt=Ue;Ue=null,this.setClear(tt)}},getReversed:function(){return Ae},setTest:function(be){be?Te(s.DEPTH_TEST):He(s.DEPTH_TEST)},setMask:function(be){pe!==be&&!V&&(s.depthMask(be),pe=be)},setFunc:function(be){if(Ae&&(be=rE[be]),Be!==be){switch(be){case ph:s.depthFunc(s.NEVER);break;case mh:s.depthFunc(s.ALWAYS);break;case gh:s.depthFunc(s.LESS);break;case Gs:s.depthFunc(s.LEQUAL);break;case _h:s.depthFunc(s.EQUAL);break;case xh:s.depthFunc(s.GEQUAL);break;case vh:s.depthFunc(s.GREATER);break;case yh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Be=be}},setLocked:function(be){V=be},setClear:function(be){Ue!==be&&(Ue=be,Ae&&(be=1-be),s.clearDepth(be))},reset:function(){V=!1,pe=null,Be=null,Ue=null,Ae=!1}}}function l(){let V=!1,Ae=null,pe=null,Be=null,Ue=null,be=null,Xe=null,tt=null,tn=null;return{setTest:function(Ct){V||(Ct?Te(s.STENCIL_TEST):He(s.STENCIL_TEST))},setMask:function(Ct){Ae!==Ct&&!V&&(s.stencilMask(Ct),Ae=Ct)},setFunc:function(Ct,li,Yn){(pe!==Ct||Be!==li||Ue!==Yn)&&(s.stencilFunc(Ct,li,Yn),pe=Ct,Be=li,Ue=Yn)},setOp:function(Ct,li,Yn){(be!==Ct||Xe!==li||tt!==Yn)&&(s.stencilOp(Ct,li,Yn),be=Ct,Xe=li,tt=Yn)},setLocked:function(Ct){V=Ct},setClear:function(Ct){tn!==Ct&&(s.clearStencil(Ct),tn=Ct)},reset:function(){V=!1,Ae=null,pe=null,Be=null,Ue=null,be=null,Xe=null,tt=null,tn=null}}}const c=new i,f=new r,p=new l,m=new WeakMap,h=new WeakMap;let x={},_={},g={},b=new WeakMap,E=[],w=null,y=!1,S=null,A=null,N=null,D=null,B=null,U=null,F=null,T=new Vt(0,0,0),z=0,Y=!1,G=null,J=null,fe=null,me=null,j=null;const O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,le=0;const _e=s.getParameter(s.VERSION);_e.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(_e)[1]),k=le>=1):_e.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(_e)[1]),k=le>=2);let Ee=null,P={};const $=s.getParameter(s.SCISSOR_BOX),ye=s.getParameter(s.VIEWPORT),Re=new un().fromArray($),Le=new un().fromArray(ye);function oe(V,Ae,pe,Be){const Ue=new Uint8Array(4),be=s.createTexture();s.bindTexture(V,be),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Xe=0;Xe<pe;Xe++)V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?s.texImage3D(Ae,0,s.RGBA,1,1,Be,0,s.RGBA,s.UNSIGNED_BYTE,Ue):s.texImage2D(Ae+Xe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ue);return be}const Se={};Se[s.TEXTURE_2D]=oe(s.TEXTURE_2D,s.TEXTURE_2D,1),Se[s.TEXTURE_CUBE_MAP]=oe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[s.TEXTURE_2D_ARRAY]=oe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Se[s.TEXTURE_3D]=oe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),c.setClear(0,0,0,1),f.setClear(1),p.setClear(0),Te(s.DEPTH_TEST),f.setFunc(Gs),sn(!1),Xt(T_),Te(s.CULL_FACE),Nt(Sa);function Te(V){x[V]!==!0&&(s.enable(V),x[V]=!0)}function He(V){x[V]!==!1&&(s.disable(V),x[V]=!1)}function et(V,Ae){return g[V]!==Ae?(s.bindFramebuffer(V,Ae),g[V]=Ae,V===s.DRAW_FRAMEBUFFER&&(g[s.FRAMEBUFFER]=Ae),V===s.FRAMEBUFFER&&(g[s.DRAW_FRAMEBUFFER]=Ae),!0):!1}function Je(V,Ae){let pe=E,Be=!1;if(V){pe=b.get(Ae),pe===void 0&&(pe=[],b.set(Ae,pe));const Ue=V.textures;if(pe.length!==Ue.length||pe[0]!==s.COLOR_ATTACHMENT0){for(let be=0,Xe=Ue.length;be<Xe;be++)pe[be]=s.COLOR_ATTACHMENT0+be;pe.length=Ue.length,Be=!0}}else pe[0]!==s.BACK&&(pe[0]=s.BACK,Be=!0);Be&&s.drawBuffers(pe)}function qt(V){return w!==V?(s.useProgram(V),w=V,!0):!1}const dt={[zr]:s.FUNC_ADD,[Cb]:s.FUNC_SUBTRACT,[wb]:s.FUNC_REVERSE_SUBTRACT};dt[Db]=s.MIN,dt[Lb]=s.MAX;const xt={[Nb]:s.ZERO,[Ub]:s.ONE,[Ob]:s.SRC_COLOR,[dh]:s.SRC_ALPHA,[kb]:s.SRC_ALPHA_SATURATE,[zb]:s.DST_COLOR,[Ib]:s.DST_ALPHA,[Pb]:s.ONE_MINUS_SRC_COLOR,[hh]:s.ONE_MINUS_SRC_ALPHA,[Bb]:s.ONE_MINUS_DST_COLOR,[Fb]:s.ONE_MINUS_DST_ALPHA,[Hb]:s.CONSTANT_COLOR,[Gb]:s.ONE_MINUS_CONSTANT_COLOR,[Vb]:s.CONSTANT_ALPHA,[qb]:s.ONE_MINUS_CONSTANT_ALPHA};function Nt(V,Ae,pe,Be,Ue,be,Xe,tt,tn,Ct){if(V===Sa){y===!0&&(He(s.BLEND),y=!1);return}if(y===!1&&(Te(s.BLEND),y=!0),V!==Rb){if(V!==S||Ct!==Y){if((A!==zr||B!==zr)&&(s.blendEquation(s.FUNC_ADD),A=zr,B=zr),Ct)switch(V){case ks:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case A_:s.blendFunc(s.ONE,s.ONE);break;case R_:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case C_:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Mt("WebGLState: Invalid blending: ",V);break}else switch(V){case ks:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case A_:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case R_:Mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case C_:Mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Mt("WebGLState: Invalid blending: ",V);break}N=null,D=null,U=null,F=null,T.set(0,0,0),z=0,S=V,Y=Ct}return}Ue=Ue||Ae,be=be||pe,Xe=Xe||Be,(Ae!==A||Ue!==B)&&(s.blendEquationSeparate(dt[Ae],dt[Ue]),A=Ae,B=Ue),(pe!==N||Be!==D||be!==U||Xe!==F)&&(s.blendFuncSeparate(xt[pe],xt[Be],xt[be],xt[Xe]),N=pe,D=Be,U=be,F=Xe),(tt.equals(T)===!1||tn!==z)&&(s.blendColor(tt.r,tt.g,tt.b,tn),T.copy(tt),z=tn),S=V,Y=!1}function ct(V,Ae){V.side===va?He(s.CULL_FACE):Te(s.CULL_FACE);let pe=V.side===Xn;Ae&&(pe=!pe),sn(pe),V.blending===ks&&V.transparent===!1?Nt(Sa):Nt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),f.setFunc(V.depthFunc),f.setTest(V.depthTest),f.setMask(V.depthWrite),c.setMask(V.colorWrite);const Be=V.stencilWrite;p.setTest(Be),Be&&(p.setMask(V.stencilWriteMask),p.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),p.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),W(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Te(s.SAMPLE_ALPHA_TO_COVERAGE):He(s.SAMPLE_ALPHA_TO_COVERAGE)}function sn(V){G!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),G=V)}function Xt(V){V!==Mb?(Te(s.CULL_FACE),V!==J&&(V===T_?s.cullFace(s.BACK):V===Tb?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):He(s.CULL_FACE),J=V}function Mn(V){V!==fe&&(k&&s.lineWidth(V),fe=V)}function W(V,Ae,pe){V?(Te(s.POLYGON_OFFSET_FILL),(me!==Ae||j!==pe)&&(me=Ae,j=pe,f.getReversed()&&(Ae=-Ae),s.polygonOffset(Ae,pe))):He(s.POLYGON_OFFSET_FILL)}function en(V){V?Te(s.SCISSOR_TEST):He(s.SCISSOR_TEST)}function ht(V){V===void 0&&(V=s.TEXTURE0+O-1),Ee!==V&&(s.activeTexture(V),Ee=V)}function Bt(V,Ae,pe){pe===void 0&&(Ee===null?pe=s.TEXTURE0+O-1:pe=Ee);let Be=P[pe];Be===void 0&&(Be={type:void 0,texture:void 0},P[pe]=Be),(Be.type!==V||Be.texture!==Ae)&&(Ee!==pe&&(s.activeTexture(pe),Ee=pe),s.bindTexture(V,Ae||Se[V]),Be.type=V,Be.texture=Ae)}function Ce(){const V=P[Ee];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Qt(){try{s.compressedTexImage2D(...arguments)}catch(V){Mt("WebGLState:",V)}}function L(){try{s.compressedTexImage3D(...arguments)}catch(V){Mt("WebGLState:",V)}}function M(){try{s.texSubImage2D(...arguments)}catch(V){Mt("WebGLState:",V)}}function Z(){try{s.texSubImage3D(...arguments)}catch(V){Mt("WebGLState:",V)}}function xe(){try{s.compressedTexSubImage2D(...arguments)}catch(V){Mt("WebGLState:",V)}}function Me(){try{s.compressedTexSubImage3D(...arguments)}catch(V){Mt("WebGLState:",V)}}function we(){try{s.texStorage2D(...arguments)}catch(V){Mt("WebGLState:",V)}}function Oe(){try{s.texStorage3D(...arguments)}catch(V){Mt("WebGLState:",V)}}function ue(){try{s.texImage2D(...arguments)}catch(V){Mt("WebGLState:",V)}}function de(){try{s.texImage3D(...arguments)}catch(V){Mt("WebGLState:",V)}}function Pe(V){return _[V]!==void 0?_[V]:s.getParameter(V)}function Ie(V,Ae){_[V]!==Ae&&(s.pixelStorei(V,Ae),_[V]=Ae)}function Ne(V){Re.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),Re.copy(V))}function De(V){Le.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),Le.copy(V))}function it(V,Ae){let pe=h.get(Ae);pe===void 0&&(pe=new WeakMap,h.set(Ae,pe));let Be=pe.get(V);Be===void 0&&(Be=s.getUniformBlockIndex(Ae,V.name),pe.set(V,Be))}function at(V,Ae){const Be=h.get(Ae).get(V);m.get(Ae)!==Be&&(s.uniformBlockBinding(Ae,Be,V.__bindingPointIndex),m.set(Ae,Be))}function pt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),f.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),x={},_={},Ee=null,P={},g={},b=new WeakMap,E=[],w=null,y=!1,S=null,A=null,N=null,D=null,B=null,U=null,F=null,T=new Vt(0,0,0),z=0,Y=!1,G=null,J=null,fe=null,me=null,j=null,Re.set(0,0,s.canvas.width,s.canvas.height),Le.set(0,0,s.canvas.width,s.canvas.height),c.reset(),f.reset(),p.reset()}return{buffers:{color:c,depth:f,stencil:p},enable:Te,disable:He,bindFramebuffer:et,drawBuffers:Je,useProgram:qt,setBlending:Nt,setMaterial:ct,setFlipSided:sn,setCullFace:Xt,setLineWidth:Mn,setPolygonOffset:W,setScissorTest:en,activeTexture:ht,bindTexture:Bt,unbindTexture:Ce,compressedTexImage2D:Qt,compressedTexImage3D:L,texImage2D:ue,texImage3D:de,pixelStorei:Ie,getParameter:Pe,updateUBOMapping:it,uniformBlockBinding:at,texStorage2D:we,texStorage3D:Oe,texSubImage2D:M,texSubImage3D:Z,compressedTexSubImage2D:xe,compressedTexSubImage3D:Me,scissor:Ne,viewport:De,reset:pt}}function TR(s,e,i,r,l,c,f){const p=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Lt,x=new WeakMap,_=new Set;let g;const b=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(L,M){return E?new OffscreenCanvas(L,M):su("canvas")}function y(L,M,Z){let xe=1;const Me=Qt(L);if((Me.width>Z||Me.height>Z)&&(xe=Z/Math.max(Me.width,Me.height)),xe<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const we=Math.floor(xe*Me.width),Oe=Math.floor(xe*Me.height);g===void 0&&(g=w(we,Oe));const ue=M?w(we,Oe):g;return ue.width=we,ue.height=Oe,ue.getContext("2d").drawImage(L,0,0,we,Oe),nt("WebGLRenderer: Texture has been resized from ("+Me.width+"x"+Me.height+") to ("+we+"x"+Oe+")."),ue}else return"data"in L&&nt("WebGLRenderer: Image in DataTexture is too big ("+Me.width+"x"+Me.height+")."),L;return L}function S(L){return L.generateMipmaps}function A(L){s.generateMipmap(L)}function N(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function D(L,M,Z,xe,Me,we=!1){if(L!==null){if(s[L]!==void 0)return s[L];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Oe;xe&&(Oe=e.get("EXT_texture_norm16"),Oe||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=M;if(M===s.RED&&(Z===s.FLOAT&&(ue=s.R32F),Z===s.HALF_FLOAT&&(ue=s.R16F),Z===s.UNSIGNED_BYTE&&(ue=s.R8),Z===s.UNSIGNED_SHORT&&Oe&&(ue=Oe.R16_EXT),Z===s.SHORT&&Oe&&(ue=Oe.R16_SNORM_EXT)),M===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ue=s.R8UI),Z===s.UNSIGNED_SHORT&&(ue=s.R16UI),Z===s.UNSIGNED_INT&&(ue=s.R32UI),Z===s.BYTE&&(ue=s.R8I),Z===s.SHORT&&(ue=s.R16I),Z===s.INT&&(ue=s.R32I)),M===s.RG&&(Z===s.FLOAT&&(ue=s.RG32F),Z===s.HALF_FLOAT&&(ue=s.RG16F),Z===s.UNSIGNED_BYTE&&(ue=s.RG8),Z===s.UNSIGNED_SHORT&&Oe&&(ue=Oe.RG16_EXT),Z===s.SHORT&&Oe&&(ue=Oe.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ue=s.RG8UI),Z===s.UNSIGNED_SHORT&&(ue=s.RG16UI),Z===s.UNSIGNED_INT&&(ue=s.RG32UI),Z===s.BYTE&&(ue=s.RG8I),Z===s.SHORT&&(ue=s.RG16I),Z===s.INT&&(ue=s.RG32I)),M===s.RGB_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ue=s.RGB8UI),Z===s.UNSIGNED_SHORT&&(ue=s.RGB16UI),Z===s.UNSIGNED_INT&&(ue=s.RGB32UI),Z===s.BYTE&&(ue=s.RGB8I),Z===s.SHORT&&(ue=s.RGB16I),Z===s.INT&&(ue=s.RGB32I)),M===s.RGBA_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ue=s.RGBA8UI),Z===s.UNSIGNED_SHORT&&(ue=s.RGBA16UI),Z===s.UNSIGNED_INT&&(ue=s.RGBA32UI),Z===s.BYTE&&(ue=s.RGBA8I),Z===s.SHORT&&(ue=s.RGBA16I),Z===s.INT&&(ue=s.RGBA32I)),M===s.RGB&&(Z===s.UNSIGNED_SHORT&&Oe&&(ue=Oe.RGB16_EXT),Z===s.SHORT&&Oe&&(ue=Oe.RGB16_SNORM_EXT),Z===s.UNSIGNED_INT_5_9_9_9_REV&&(ue=s.RGB9_E5),Z===s.UNSIGNED_INT_10F_11F_11F_REV&&(ue=s.R11F_G11F_B10F)),M===s.RGBA){const de=we?au:bt.getTransfer(Me);Z===s.FLOAT&&(ue=s.RGBA32F),Z===s.HALF_FLOAT&&(ue=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(ue=de===zt?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT&&Oe&&(ue=Oe.RGBA16_EXT),Z===s.SHORT&&Oe&&(ue=Oe.RGBA16_SNORM_EXT),Z===s.UNSIGNED_SHORT_4_4_4_4&&(ue=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(ue=s.RGB5_A1)}return(ue===s.R16F||ue===s.R32F||ue===s.RG16F||ue===s.RG32F||ue===s.RGBA16F||ue===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function B(L,M){let Z;return L?M===null||M===Yi||M===nl?Z=s.DEPTH24_STENCIL8:M===Vi?Z=s.DEPTH32F_STENCIL8:M===tl&&(Z=s.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Yi||M===nl?Z=s.DEPTH_COMPONENT24:M===Vi?Z=s.DEPTH_COMPONENT32F:M===tl&&(Z=s.DEPTH_COMPONENT16),Z}function U(L,M){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==Dn&&L.minFilter!==In?Math.log2(Math.max(M.width,M.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?M.mipmaps.length:1}function F(L){const M=L.target;M.removeEventListener("dispose",F),z(M),M.isVideoTexture&&x.delete(M),M.isHTMLTexture&&_.delete(M)}function T(L){const M=L.target;M.removeEventListener("dispose",T),G(M)}function z(L){const M=r.get(L);if(M.__webglInit===void 0)return;const Z=L.source,xe=b.get(Z);if(xe){const Me=xe[M.__cacheKey];Me.usedTimes--,Me.usedTimes===0&&Y(L),Object.keys(xe).length===0&&b.delete(Z)}r.remove(L)}function Y(L){const M=r.get(L);s.deleteTexture(M.__webglTexture);const Z=L.source,xe=b.get(Z);delete xe[M.__cacheKey],f.memory.textures--}function G(L){const M=r.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),r.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(M.__webglFramebuffer[xe]))for(let Me=0;Me<M.__webglFramebuffer[xe].length;Me++)s.deleteFramebuffer(M.__webglFramebuffer[xe][Me]);else s.deleteFramebuffer(M.__webglFramebuffer[xe]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[xe])}else{if(Array.isArray(M.__webglFramebuffer))for(let xe=0;xe<M.__webglFramebuffer.length;xe++)s.deleteFramebuffer(M.__webglFramebuffer[xe]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let xe=0;xe<M.__webglColorRenderbuffer.length;xe++)M.__webglColorRenderbuffer[xe]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[xe]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const Z=L.textures;for(let xe=0,Me=Z.length;xe<Me;xe++){const we=r.get(Z[xe]);we.__webglTexture&&(s.deleteTexture(we.__webglTexture),f.memory.textures--),r.remove(Z[xe])}r.remove(L)}let J=0;function fe(){J=0}function me(){return J}function j(L){J=L}function O(){const L=J;return L>=l.maxTextures&&nt("WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+l.maxTextures),J+=1,L}function k(L){const M=[];return M.push(L.wrapS),M.push(L.wrapT),M.push(L.wrapR||0),M.push(L.magFilter),M.push(L.minFilter),M.push(L.anisotropy),M.push(L.internalFormat),M.push(L.format),M.push(L.type),M.push(L.generateMipmaps),M.push(L.premultiplyAlpha),M.push(L.flipY),M.push(L.unpackAlignment),M.push(L.colorSpace),M.join()}function le(L,M){const Z=r.get(L);if(L.isVideoTexture&&Bt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Z.__version!==L.version){const xe=L.image;if(xe===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{He(Z,L,M);return}}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+M)}function _e(L,M){const Z=r.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){He(Z,L,M);return}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+M)}function Ee(L,M){const Z=r.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){He(Z,L,M);return}i.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+M)}function P(L,M){const Z=r.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&Z.__version!==L.version){et(Z,L,M);return}i.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+M)}const $={[Sh]:s.REPEAT,[ya]:s.CLAMP_TO_EDGE,[bh]:s.MIRRORED_REPEAT},ye={[Dn]:s.NEAREST,[Xb]:s.NEAREST_MIPMAP_NEAREST,[Sc]:s.NEAREST_MIPMAP_LINEAR,[In]:s.LINEAR,[Nd]:s.LINEAR_MIPMAP_NEAREST,[Hr]:s.LINEAR_MIPMAP_LINEAR},Re={[Qb]:s.NEVER,[tE]:s.ALWAYS,[Zb]:s.LESS,[vp]:s.LEQUAL,[Jb]:s.EQUAL,[yp]:s.GEQUAL,[$b]:s.GREATER,[eE]:s.NOTEQUAL};function Le(L,M){if(M.type===Vi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===In||M.magFilter===Nd||M.magFilter===Sc||M.magFilter===Hr||M.minFilter===In||M.minFilter===Nd||M.minFilter===Sc||M.minFilter===Hr)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,$[M.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,$[M.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,$[M.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,ye[M.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,ye[M.minFilter]),M.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,Re[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Dn||M.minFilter!==Sc&&M.minFilter!==Hr||M.type===Vi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||r.get(M).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,l.getMaxAnisotropy())),r.get(M).__currentAnisotropy=M.anisotropy}}}function oe(L,M){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,M.addEventListener("dispose",F));const xe=M.source;let Me=b.get(xe);Me===void 0&&(Me={},b.set(xe,Me));const we=k(M);if(we!==L.__cacheKey){Me[we]===void 0&&(Me[we]={texture:s.createTexture(),usedTimes:0},f.memory.textures++,Z=!0),Me[we].usedTimes++;const Oe=Me[L.__cacheKey];Oe!==void 0&&(Me[L.__cacheKey].usedTimes--,Oe.usedTimes===0&&Y(M)),L.__cacheKey=we,L.__webglTexture=Me[we].texture}return Z}function Se(L,M,Z){return Math.floor(Math.floor(L/Z)/M)}function Te(L,M,Z,xe){const we=L.updateRanges;if(we.length===0)i.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,Z,xe,M.data);else{we.sort((Ie,Ne)=>Ie.start-Ne.start);let Oe=0;for(let Ie=1;Ie<we.length;Ie++){const Ne=we[Oe],De=we[Ie],it=Ne.start+Ne.count,at=Se(De.start,M.width,4),pt=Se(Ne.start,M.width,4);De.start<=it+1&&at===pt&&Se(De.start+De.count-1,M.width,4)===at?Ne.count=Math.max(Ne.count,De.start+De.count-Ne.start):(++Oe,we[Oe]=De)}we.length=Oe+1;const ue=i.getParameter(s.UNPACK_ROW_LENGTH),de=i.getParameter(s.UNPACK_SKIP_PIXELS),Pe=i.getParameter(s.UNPACK_SKIP_ROWS);i.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let Ie=0,Ne=we.length;Ie<Ne;Ie++){const De=we[Ie],it=Math.floor(De.start/4),at=Math.ceil(De.count/4),pt=it%M.width,V=Math.floor(it/M.width),Ae=at,pe=1;i.pixelStorei(s.UNPACK_SKIP_PIXELS,pt),i.pixelStorei(s.UNPACK_SKIP_ROWS,V),i.texSubImage2D(s.TEXTURE_2D,0,pt,V,Ae,pe,Z,xe,M.data)}L.clearUpdateRanges(),i.pixelStorei(s.UNPACK_ROW_LENGTH,ue),i.pixelStorei(s.UNPACK_SKIP_PIXELS,de),i.pixelStorei(s.UNPACK_SKIP_ROWS,Pe)}}function He(L,M,Z){let xe=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(xe=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(xe=s.TEXTURE_3D);const Me=oe(L,M),we=M.source;i.bindTexture(xe,L.__webglTexture,s.TEXTURE0+Z);const Oe=r.get(we);if(we.version!==Oe.__version||Me===!0){if(i.activeTexture(s.TEXTURE0+Z),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const pe=bt.getPrimaries(bt.workingColorSpace),Be=M.colorSpace===fr?null:bt.getPrimaries(M.colorSpace),Ue=M.colorSpace===fr||pe===Be?s.NONE:s.BROWSER_DEFAULT_WEBGL;i.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}i.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let de=y(M.image,!1,l.maxTextureSize);de=Ce(M,de);const Pe=c.convert(M.format,M.colorSpace),Ie=c.convert(M.type);let Ne=D(M.internalFormat,Pe,Ie,M.normalized,M.colorSpace,M.isVideoTexture);Le(xe,M);let De;const it=M.mipmaps,at=M.isVideoTexture!==!0,pt=Oe.__version===void 0||Me===!0,V=we.dataReady,Ae=U(M,de);if(M.isDepthTexture)Ne=B(M.format===Gr,M.type),pt&&(at?i.texStorage2D(s.TEXTURE_2D,1,Ne,de.width,de.height):i.texImage2D(s.TEXTURE_2D,0,Ne,de.width,de.height,0,Pe,Ie,null));else if(M.isDataTexture)if(it.length>0){at&&pt&&i.texStorage2D(s.TEXTURE_2D,Ae,Ne,it[0].width,it[0].height);for(let pe=0,Be=it.length;pe<Be;pe++)De=it[pe],at?V&&i.texSubImage2D(s.TEXTURE_2D,pe,0,0,De.width,De.height,Pe,Ie,De.data):i.texImage2D(s.TEXTURE_2D,pe,Ne,De.width,De.height,0,Pe,Ie,De.data);M.generateMipmaps=!1}else at?(pt&&i.texStorage2D(s.TEXTURE_2D,Ae,Ne,de.width,de.height),V&&Te(M,de,Pe,Ie)):i.texImage2D(s.TEXTURE_2D,0,Ne,de.width,de.height,0,Pe,Ie,de.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){at&&pt&&i.texStorage3D(s.TEXTURE_2D_ARRAY,Ae,Ne,it[0].width,it[0].height,de.depth);for(let pe=0,Be=it.length;pe<Be;pe++)if(De=it[pe],M.format!==Li)if(Pe!==null)if(at){if(V)if(M.layerUpdates.size>0){const Ue=$_(De.width,De.height,M.format,M.type);for(const be of M.layerUpdates){const Xe=De.data.subarray(be*Ue/De.data.BYTES_PER_ELEMENT,(be+1)*Ue/De.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,be,De.width,De.height,1,Pe,Xe)}M.clearLayerUpdates()}else i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,0,De.width,De.height,de.depth,Pe,De.data)}else i.compressedTexImage3D(s.TEXTURE_2D_ARRAY,pe,Ne,De.width,De.height,de.depth,0,De.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?V&&i.texSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,0,De.width,De.height,de.depth,Pe,Ie,De.data):i.texImage3D(s.TEXTURE_2D_ARRAY,pe,Ne,De.width,De.height,de.depth,0,Pe,Ie,De.data)}else{at&&pt&&i.texStorage2D(s.TEXTURE_2D,Ae,Ne,it[0].width,it[0].height);for(let pe=0,Be=it.length;pe<Be;pe++)De=it[pe],M.format!==Li?Pe!==null?at?V&&i.compressedTexSubImage2D(s.TEXTURE_2D,pe,0,0,De.width,De.height,Pe,De.data):i.compressedTexImage2D(s.TEXTURE_2D,pe,Ne,De.width,De.height,0,De.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?V&&i.texSubImage2D(s.TEXTURE_2D,pe,0,0,De.width,De.height,Pe,Ie,De.data):i.texImage2D(s.TEXTURE_2D,pe,Ne,De.width,De.height,0,Pe,Ie,De.data)}else if(M.isDataArrayTexture)if(at){if(pt&&i.texStorage3D(s.TEXTURE_2D_ARRAY,Ae,Ne,de.width,de.height,de.depth),V)if(M.layerUpdates.size>0){const pe=$_(de.width,de.height,M.format,M.type);for(const Be of M.layerUpdates){const Ue=de.data.subarray(Be*pe/de.data.BYTES_PER_ELEMENT,(Be+1)*pe/de.data.BYTES_PER_ELEMENT);i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Be,de.width,de.height,1,Pe,Ie,Ue)}M.clearLayerUpdates()}else i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Pe,Ie,de.data)}else i.texImage3D(s.TEXTURE_2D_ARRAY,0,Ne,de.width,de.height,de.depth,0,Pe,Ie,de.data);else if(M.isData3DTexture)at?(pt&&i.texStorage3D(s.TEXTURE_3D,Ae,Ne,de.width,de.height,de.depth),V&&i.texSubImage3D(s.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Pe,Ie,de.data)):i.texImage3D(s.TEXTURE_3D,0,Ne,de.width,de.height,de.depth,0,Pe,Ie,de.data);else if(M.isFramebufferTexture){if(pt)if(at)i.texStorage2D(s.TEXTURE_2D,Ae,Ne,de.width,de.height);else{let pe=de.width,Be=de.height;for(let Ue=0;Ue<Ae;Ue++)i.texImage2D(s.TEXTURE_2D,Ue,Ne,pe,Be,0,Pe,Ie,null),pe>>=1,Be>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in s){const pe=s.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),de.parentNode!==pe){pe.appendChild(de),_.add(M),pe.onpaint=tt=>{const tn=tt.changedElements;for(const Ct of _)tn.includes(Ct.image)&&(Ct.needsUpdate=!0)},pe.requestPaint();return}const Be=0,Ue=s.RGBA,be=s.RGBA,Xe=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,Be,Ue,be,Xe,de),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(it.length>0){if(at&&pt){const pe=Qt(it[0]);i.texStorage2D(s.TEXTURE_2D,Ae,Ne,pe.width,pe.height)}for(let pe=0,Be=it.length;pe<Be;pe++)De=it[pe],at?V&&i.texSubImage2D(s.TEXTURE_2D,pe,0,0,Pe,Ie,De):i.texImage2D(s.TEXTURE_2D,pe,Ne,Pe,Ie,De);M.generateMipmaps=!1}else if(at){if(pt){const pe=Qt(de);i.texStorage2D(s.TEXTURE_2D,Ae,Ne,pe.width,pe.height)}V&&i.texSubImage2D(s.TEXTURE_2D,0,0,0,Pe,Ie,de)}else i.texImage2D(s.TEXTURE_2D,0,Ne,Pe,Ie,de);S(M)&&A(xe),Oe.__version=we.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function et(L,M,Z){if(M.image.length!==6)return;const xe=oe(L,M),Me=M.source;i.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+Z);const we=r.get(Me);if(Me.version!==we.__version||xe===!0){i.activeTexture(s.TEXTURE0+Z);const Oe=bt.getPrimaries(bt.workingColorSpace),ue=M.colorSpace===fr?null:bt.getPrimaries(M.colorSpace),de=M.colorSpace===fr||Oe===ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;i.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);const Pe=M.isCompressedTexture||M.image[0].isCompressedTexture,Ie=M.image[0]&&M.image[0].isDataTexture,Ne=[];for(let be=0;be<6;be++)!Pe&&!Ie?Ne[be]=y(M.image[be],!0,l.maxCubemapSize):Ne[be]=Ie?M.image[be].image:M.image[be],Ne[be]=Ce(M,Ne[be]);const De=Ne[0],it=c.convert(M.format,M.colorSpace),at=c.convert(M.type),pt=D(M.internalFormat,it,at,M.normalized,M.colorSpace),V=M.isVideoTexture!==!0,Ae=we.__version===void 0||xe===!0,pe=Me.dataReady;let Be=U(M,De);Le(s.TEXTURE_CUBE_MAP,M);let Ue;if(Pe){V&&Ae&&i.texStorage2D(s.TEXTURE_CUBE_MAP,Be,pt,De.width,De.height);for(let be=0;be<6;be++){Ue=Ne[be].mipmaps;for(let Xe=0;Xe<Ue.length;Xe++){const tt=Ue[Xe];M.format!==Li?it!==null?V?pe&&i.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe,0,0,tt.width,tt.height,it,tt.data):i.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe,pt,tt.width,tt.height,0,tt.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?pe&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe,0,0,tt.width,tt.height,it,at,tt.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe,pt,tt.width,tt.height,0,it,at,tt.data)}}}else{if(Ue=M.mipmaps,V&&Ae){Ue.length>0&&Be++;const be=Qt(Ne[0]);i.texStorage2D(s.TEXTURE_CUBE_MAP,Be,pt,be.width,be.height)}for(let be=0;be<6;be++)if(Ie){V?pe&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Ne[be].width,Ne[be].height,it,at,Ne[be].data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pt,Ne[be].width,Ne[be].height,0,it,at,Ne[be].data);for(let Xe=0;Xe<Ue.length;Xe++){const tn=Ue[Xe].image[be].image;V?pe&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe+1,0,0,tn.width,tn.height,it,at,tn.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe+1,pt,tn.width,tn.height,0,it,at,tn.data)}}else{V?pe&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,it,at,Ne[be]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pt,it,at,Ne[be]);for(let Xe=0;Xe<Ue.length;Xe++){const tt=Ue[Xe];V?pe&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe+1,0,0,it,at,tt.image[be]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe+1,pt,it,at,tt.image[be])}}}S(M)&&A(s.TEXTURE_CUBE_MAP),we.__version=Me.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function Je(L,M,Z,xe,Me,we){const Oe=c.convert(Z.format,Z.colorSpace),ue=c.convert(Z.type),de=D(Z.internalFormat,Oe,ue,Z.normalized,Z.colorSpace),Pe=r.get(M),Ie=r.get(Z);if(Ie.__renderTarget=M,!Pe.__hasExternalTextures){const Ne=Math.max(1,M.width>>we),De=Math.max(1,M.height>>we);Me===s.TEXTURE_3D||Me===s.TEXTURE_2D_ARRAY?i.texImage3D(Me,we,de,Ne,De,M.depth,0,Oe,ue,null):i.texImage2D(Me,we,de,Ne,De,0,Oe,ue,null)}i.bindFramebuffer(s.FRAMEBUFFER,L),ht(M)?p.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xe,Me,Ie.__webglTexture,0,en(M)):(Me===s.TEXTURE_2D||Me>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Me<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,xe,Me,Ie.__webglTexture,we),i.bindFramebuffer(s.FRAMEBUFFER,null)}function qt(L,M,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,L),M.depthBuffer){const xe=M.depthTexture,Me=xe&&xe.isDepthTexture?xe.type:null,we=B(M.stencilBuffer,Me),Oe=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ht(M)?p.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,en(M),we,M.width,M.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,en(M),we,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,we,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Oe,s.RENDERBUFFER,L)}else{const xe=M.textures;for(let Me=0;Me<xe.length;Me++){const we=xe[Me],Oe=c.convert(we.format,we.colorSpace),ue=c.convert(we.type),de=D(we.internalFormat,Oe,ue,we.normalized,we.colorSpace);ht(M)?p.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,en(M),de,M.width,M.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,en(M),de,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,de,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function dt(L,M,Z){const xe=M.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(s.FRAMEBUFFER,L),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Me=r.get(M.depthTexture);if(Me.__renderTarget=M,(!Me.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),xe){if(Me.__webglInit===void 0&&(Me.__webglInit=!0,M.depthTexture.addEventListener("dispose",F)),Me.__webglTexture===void 0){Me.__webglTexture=s.createTexture(),i.bindTexture(s.TEXTURE_CUBE_MAP,Me.__webglTexture),Le(s.TEXTURE_CUBE_MAP,M.depthTexture);const Pe=c.convert(M.depthTexture.format),Ie=c.convert(M.depthTexture.type);let Ne;M.depthTexture.format===Aa?Ne=s.DEPTH_COMPONENT24:M.depthTexture.format===Gr&&(Ne=s.DEPTH24_STENCIL8);for(let De=0;De<6;De++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ne,M.width,M.height,0,Pe,Ie,null)}}else le(M.depthTexture,0);const we=Me.__webglTexture,Oe=en(M),ue=xe?s.TEXTURE_CUBE_MAP_POSITIVE_X+Z:s.TEXTURE_2D,de=M.depthTexture.format===Gr?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===Aa)ht(M)?p.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,de,ue,we,0,Oe):s.framebufferTexture2D(s.FRAMEBUFFER,de,ue,we,0);else if(M.depthTexture.format===Gr)ht(M)?p.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,de,ue,we,0,Oe):s.framebufferTexture2D(s.FRAMEBUFFER,de,ue,we,0);else throw new Error("Unknown depthTexture format")}function xt(L){const M=r.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==L.depthTexture){const xe=L.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),xe){const Me=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,xe.removeEventListener("dispose",Me)};xe.addEventListener("dispose",Me),M.__depthDisposeCallback=Me}M.__boundDepthTexture=xe}if(L.depthTexture&&!M.__autoAllocateDepthBuffer)if(Z)for(let xe=0;xe<6;xe++)dt(M.__webglFramebuffer[xe],L,xe);else{const xe=L.texture.mipmaps;xe&&xe.length>0?dt(M.__webglFramebuffer[0],L,0):dt(M.__webglFramebuffer,L,0)}else if(Z){M.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(i.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[xe]),M.__webglDepthbuffer[xe]===void 0)M.__webglDepthbuffer[xe]=s.createRenderbuffer(),qt(M.__webglDepthbuffer[xe],L,!1);else{const Me=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=M.__webglDepthbuffer[xe];s.bindRenderbuffer(s.RENDERBUFFER,we),s.framebufferRenderbuffer(s.FRAMEBUFFER,Me,s.RENDERBUFFER,we)}}else{const xe=L.texture.mipmaps;if(xe&&xe.length>0?i.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):i.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),qt(M.__webglDepthbuffer,L,!1);else{const Me=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,we),s.framebufferRenderbuffer(s.FRAMEBUFFER,Me,s.RENDERBUFFER,we)}}i.bindFramebuffer(s.FRAMEBUFFER,null)}function Nt(L,M,Z){const xe=r.get(L);M!==void 0&&Je(xe.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&xt(L)}function ct(L){const M=L.texture,Z=r.get(L),xe=r.get(M);L.addEventListener("dispose",T);const Me=L.textures,we=L.isWebGLCubeRenderTarget===!0,Oe=Me.length>1;if(Oe||(xe.__webglTexture===void 0&&(xe.__webglTexture=s.createTexture()),xe.__version=M.version,f.memory.textures++),we){Z.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(M.mipmaps&&M.mipmaps.length>0){Z.__webglFramebuffer[ue]=[];for(let de=0;de<M.mipmaps.length;de++)Z.__webglFramebuffer[ue][de]=s.createFramebuffer()}else Z.__webglFramebuffer[ue]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ue=0;ue<M.mipmaps.length;ue++)Z.__webglFramebuffer[ue]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if(Oe)for(let ue=0,de=Me.length;ue<de;ue++){const Pe=r.get(Me[ue]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=s.createTexture(),f.memory.textures++)}if(L.samples>0&&ht(L)===!1){Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],i.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ue=0;ue<Me.length;ue++){const de=Me[ue];Z.__webglColorRenderbuffer[ue]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[ue]);const Pe=c.convert(de.format,de.colorSpace),Ie=c.convert(de.type),Ne=D(de.internalFormat,Pe,Ie,de.normalized,de.colorSpace,L.isXRRenderTarget===!0),De=en(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,De,Ne,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,Z.__webglColorRenderbuffer[ue])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),qt(Z.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(s.FRAMEBUFFER,null)}}if(we){i.bindTexture(s.TEXTURE_CUBE_MAP,xe.__webglTexture),Le(s.TEXTURE_CUBE_MAP,M);for(let ue=0;ue<6;ue++)if(M.mipmaps&&M.mipmaps.length>0)for(let de=0;de<M.mipmaps.length;de++)Je(Z.__webglFramebuffer[ue][de],L,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,de);else Je(Z.__webglFramebuffer[ue],L,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);S(M)&&A(s.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Oe){for(let ue=0,de=Me.length;ue<de;ue++){const Pe=Me[ue],Ie=r.get(Pe);let Ne=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ne=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),i.bindTexture(Ne,Ie.__webglTexture),Le(Ne,Pe),Je(Z.__webglFramebuffer,L,Pe,s.COLOR_ATTACHMENT0+ue,Ne,0),S(Pe)&&A(Ne)}i.unbindTexture()}else{let ue=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ue=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),i.bindTexture(ue,xe.__webglTexture),Le(ue,M),M.mipmaps&&M.mipmaps.length>0)for(let de=0;de<M.mipmaps.length;de++)Je(Z.__webglFramebuffer[de],L,M,s.COLOR_ATTACHMENT0,ue,de);else Je(Z.__webglFramebuffer,L,M,s.COLOR_ATTACHMENT0,ue,0);S(M)&&A(ue),i.unbindTexture()}L.depthBuffer&&xt(L)}function sn(L){const M=L.textures;for(let Z=0,xe=M.length;Z<xe;Z++){const Me=M[Z];if(S(Me)){const we=N(L),Oe=r.get(Me).__webglTexture;i.bindTexture(we,Oe),A(we),i.unbindTexture()}}}const Xt=[],Mn=[];function W(L){if(L.samples>0){if(ht(L)===!1){const M=L.textures,Z=L.width,xe=L.height;let Me=s.COLOR_BUFFER_BIT;const we=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Oe=r.get(L),ue=M.length>1;if(ue)for(let Pe=0;Pe<M.length;Pe++)i.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,null),i.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,null,0);i.bindFramebuffer(s.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer);const de=L.texture.mipmaps;de&&de.length>0?i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Pe=0;Pe<M.length;Pe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Me|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Me|=s.STENCIL_BUFFER_BIT)),ue){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Oe.__webglColorRenderbuffer[Pe]);const Ie=r.get(M[Pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ie,0)}s.blitFramebuffer(0,0,Z,xe,0,0,Z,xe,Me,s.NEAREST),m===!0&&(Xt.length=0,Mn.length=0,Xt.push(s.COLOR_ATTACHMENT0+Pe),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Xt.push(we),Mn.push(we),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Mn)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Xt))}if(i.bindFramebuffer(s.READ_FRAMEBUFFER,null),i.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ue)for(let Pe=0;Pe<M.length;Pe++){i.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,Oe.__webglColorRenderbuffer[Pe]);const Ie=r.get(M[Pe]).__webglTexture;i.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,Ie,0)}i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&m){const M=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function en(L){return Math.min(l.maxSamples,L.samples)}function ht(L){const M=r.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Bt(L){const M=f.render.frame;x.get(L)!==M&&(x.set(L,M),L.update())}function Ce(L,M){const Z=L.colorSpace,xe=L.format,Me=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==iu&&Z!==fr&&(bt.getTransfer(Z)===zt?(xe!==Li||Me!==vi)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Mt("WebGLTextures: Unsupported texture color space:",Z)),M}function Qt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=O,this.resetTextureUnits=fe,this.getTextureUnits=me,this.setTextureUnits=j,this.setTexture2D=le,this.setTexture2DArray=_e,this.setTexture3D=Ee,this.setTextureCube=P,this.rebindTextures=Nt,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=sn,this.updateMultisampleRenderTarget=W,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=Je,this.useMultisampledRTT=ht,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function AR(s,e){function i(r,l=fr){let c;const f=bt.getTransfer(l);if(r===vi)return s.UNSIGNED_BYTE;if(r===pp)return s.UNSIGNED_SHORT_4_4_4_4;if(r===mp)return s.UNSIGNED_SHORT_5_5_5_1;if(r===nv)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===iv)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===ev)return s.BYTE;if(r===tv)return s.SHORT;if(r===tl)return s.UNSIGNED_SHORT;if(r===hp)return s.INT;if(r===Yi)return s.UNSIGNED_INT;if(r===Vi)return s.FLOAT;if(r===Ta)return s.HALF_FLOAT;if(r===av)return s.ALPHA;if(r===rv)return s.RGB;if(r===Li)return s.RGBA;if(r===Aa)return s.DEPTH_COMPONENT;if(r===Gr)return s.DEPTH_STENCIL;if(r===sv)return s.RED;if(r===gp)return s.RED_INTEGER;if(r===qr)return s.RG;if(r===_p)return s.RG_INTEGER;if(r===xp)return s.RGBA_INTEGER;if(r===Yc||r===Kc||r===Qc||r===Zc)if(f===zt)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===Yc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Kc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Qc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Zc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===Yc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Kc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Qc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Zc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Eh||r===Mh||r===Th||r===Ah)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===Eh)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Mh)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Th)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ah)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Rh||r===Ch||r===wh||r===Dh||r===Lh||r===tu||r===Nh)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(r===Rh||r===Ch)return f===zt?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===wh)return f===zt?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(r===Dh)return c.COMPRESSED_R11_EAC;if(r===Lh)return c.COMPRESSED_SIGNED_R11_EAC;if(r===tu)return c.COMPRESSED_RG11_EAC;if(r===Nh)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Uh||r===Oh||r===Ph||r===Ih||r===Fh||r===zh||r===Bh||r===kh||r===Hh||r===Gh||r===Vh||r===qh||r===jh||r===Wh)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(r===Uh)return f===zt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Oh)return f===zt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ph)return f===zt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ih)return f===zt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Fh)return f===zt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===zh)return f===zt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Bh)return f===zt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===kh)return f===zt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Hh)return f===zt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Gh)return f===zt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Vh)return f===zt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===qh)return f===zt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===jh)return f===zt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Wh)return f===zt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Xh||r===Yh||r===Kh)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(r===Xh)return f===zt?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Yh)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Kh)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Qh||r===Zh||r===nu||r===Jh)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(r===Qh)return c.COMPRESSED_RED_RGTC1_EXT;if(r===Zh)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===nu)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Jh)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===nl?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:i}}const RR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,CR=`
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

}`;class wR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new gv(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new Oi({vertexShader:RR,fragmentShader:CR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Ki(new cl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class DR extends Xr{constructor(e,i){super();const r=this;let l=null,c=1,f=null,p="local-floor",m=1,h=null,x=null,_=null,g=null,b=null,E=null;const w=typeof XRWebGLBinding<"u",y=new wR,S={},A=i.getContextAttributes();let N=null,D=null;const B=[],U=[],F=new Lt;let T=null;const z=new wi;z.viewport=new un;const Y=new wi;Y.viewport=new un;const G=[z,Y],J=new kE;let fe=null,me=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let Se=B[oe];return Se===void 0&&(Se=new kd,B[oe]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(oe){let Se=B[oe];return Se===void 0&&(Se=new kd,B[oe]=Se),Se.getGripSpace()},this.getHand=function(oe){let Se=B[oe];return Se===void 0&&(Se=new kd,B[oe]=Se),Se.getHandSpace()};function j(oe){const Se=U.indexOf(oe.inputSource);if(Se===-1)return;const Te=B[Se];Te!==void 0&&(Te.update(oe.inputSource,oe.frame,h||f),Te.dispatchEvent({type:oe.type,data:oe.inputSource}))}function O(){l.removeEventListener("select",j),l.removeEventListener("selectstart",j),l.removeEventListener("selectend",j),l.removeEventListener("squeeze",j),l.removeEventListener("squeezestart",j),l.removeEventListener("squeezeend",j),l.removeEventListener("end",O),l.removeEventListener("inputsourceschange",k);for(let oe=0;oe<B.length;oe++){const Se=U[oe];Se!==null&&(U[oe]=null,B[oe].disconnect(Se))}fe=null,me=null,y.reset();for(const oe in S)delete S[oe];e.setRenderTarget(N),b=null,g=null,_=null,l=null,D=null,Le.stop(),r.isPresenting=!1,e.setPixelRatio(T),e.setSize(F.width,F.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){c=oe,r.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){p=oe,r.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||f},this.setReferenceSpace=function(oe){h=oe},this.getBaseLayer=function(){return g!==null?g:b},this.getBinding=function(){return _===null&&w&&(_=new XRWebGLBinding(l,i)),_},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(oe){if(l=oe,l!==null){if(N=e.getRenderTarget(),l.addEventListener("select",j),l.addEventListener("selectstart",j),l.addEventListener("selectend",j),l.addEventListener("squeeze",j),l.addEventListener("squeezestart",j),l.addEventListener("squeezeend",j),l.addEventListener("end",O),l.addEventListener("inputsourceschange",k),A.xrCompatible!==!0&&await i.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(F),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,He=null,et=null;A.depth&&(et=A.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Te=A.stencil?Gr:Aa,He=A.stencil?nl:Yi);const Je={colorFormat:i.RGBA8,depthFormat:et,scaleFactor:c};_=this.getBinding(),g=_.createProjectionLayer(Je),l.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),D=new Wi(g.textureWidth,g.textureHeight,{format:Li,type:vi,depthTexture:new qs(g.textureWidth,g.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{const Te={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:c};b=new XRWebGLLayer(l,i,Te),l.updateRenderState({baseLayer:b}),e.setPixelRatio(1),e.setSize(b.framebufferWidth,b.framebufferHeight,!1),D=new Wi(b.framebufferWidth,b.framebufferHeight,{format:Li,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:b.ignoreDepthValues===!1,resolveStencilBuffer:b.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(m),h=null,f=await l.requestReferenceSpace(p),Le.setContext(l),Le.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function k(oe){for(let Se=0;Se<oe.removed.length;Se++){const Te=oe.removed[Se],He=U.indexOf(Te);He>=0&&(U[He]=null,B[He].disconnect(Te))}for(let Se=0;Se<oe.added.length;Se++){const Te=oe.added[Se];let He=U.indexOf(Te);if(He===-1){for(let Je=0;Je<B.length;Je++)if(Je>=U.length){U.push(Te),He=Je;break}else if(U[Je]===null){U[Je]=Te,He=Je;break}if(He===-1)break}const et=B[He];et&&et.connect(Te)}}const le=new se,_e=new se;function Ee(oe,Se,Te){le.setFromMatrixPosition(Se.matrixWorld),_e.setFromMatrixPosition(Te.matrixWorld);const He=le.distanceTo(_e),et=Se.projectionMatrix.elements,Je=Te.projectionMatrix.elements,qt=et[14]/(et[10]-1),dt=et[14]/(et[10]+1),xt=(et[9]+1)/et[5],Nt=(et[9]-1)/et[5],ct=(et[8]-1)/et[0],sn=(Je[8]+1)/Je[0],Xt=qt*ct,Mn=qt*sn,W=He/(-ct+sn),en=W*-ct;if(Se.matrixWorld.decompose(oe.position,oe.quaternion,oe.scale),oe.translateX(en),oe.translateZ(W),oe.matrixWorld.compose(oe.position,oe.quaternion,oe.scale),oe.matrixWorldInverse.copy(oe.matrixWorld).invert(),et[10]===-1)oe.projectionMatrix.copy(Se.projectionMatrix),oe.projectionMatrixInverse.copy(Se.projectionMatrixInverse);else{const ht=qt+W,Bt=dt+W,Ce=Xt-en,Qt=Mn+(He-en),L=xt*dt/Bt*ht,M=Nt*dt/Bt*ht;oe.projectionMatrix.makePerspective(Ce,Qt,L,M,ht,Bt),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert()}}function P(oe,Se){Se===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(Se.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(l===null)return;let Se=oe.near,Te=oe.far;y.texture!==null&&(y.depthNear>0&&(Se=y.depthNear),y.depthFar>0&&(Te=y.depthFar)),J.near=Y.near=z.near=Se,J.far=Y.far=z.far=Te,(fe!==J.near||me!==J.far)&&(l.updateRenderState({depthNear:J.near,depthFar:J.far}),fe=J.near,me=J.far),J.layers.mask=oe.layers.mask|6,z.layers.mask=J.layers.mask&-5,Y.layers.mask=J.layers.mask&-3;const He=oe.parent,et=J.cameras;P(J,He);for(let Je=0;Je<et.length;Je++)P(et[Je],He);et.length===2?Ee(J,z,Y):J.projectionMatrix.copy(z.projectionMatrix),$(oe,J,He)};function $(oe,Se,Te){Te===null?oe.matrix.copy(Se.matrixWorld):(oe.matrix.copy(Te.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(Se.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(Se.projectionMatrix),oe.projectionMatrixInverse.copy(Se.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=ep*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(g===null&&b===null))return m},this.setFoveation=function(oe){m=oe,g!==null&&(g.fixedFoveation=oe),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=oe)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(J)},this.getCameraTexture=function(oe){return S[oe]};let ye=null;function Re(oe,Se){if(x=Se.getViewerPose(h||f),E=Se,x!==null){const Te=x.views;b!==null&&(e.setRenderTargetFramebuffer(D,b.framebuffer),e.setRenderTarget(D));let He=!1;Te.length!==J.cameras.length&&(J.cameras.length=0,He=!0);for(let dt=0;dt<Te.length;dt++){const xt=Te[dt];let Nt=null;if(b!==null)Nt=b.getViewport(xt);else{const sn=_.getViewSubImage(g,xt);Nt=sn.viewport,dt===0&&(e.setRenderTargetTextures(D,sn.colorTexture,sn.depthStencilTexture),e.setRenderTarget(D))}let ct=G[dt];ct===void 0&&(ct=new wi,ct.layers.enable(dt),ct.viewport=new un,G[dt]=ct),ct.matrix.fromArray(xt.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(xt.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),dt===0&&(J.matrix.copy(ct.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),He===!0&&J.cameras.push(ct)}const et=l.enabledFeatures;if(et&&et.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&w){_=r.getBinding();const dt=_.getDepthInformation(Te[0]);dt&&dt.isValid&&dt.texture&&y.init(dt,l.renderState)}if(et&&et.includes("camera-access")&&w){e.state.unbindTexture(),_=r.getBinding();for(let dt=0;dt<Te.length;dt++){const xt=Te[dt].camera;if(xt){let Nt=S[xt];Nt||(Nt=new gv,S[xt]=Nt);const ct=_.getCameraImage(xt);Nt.sourceTexture=ct}}}}for(let Te=0;Te<B.length;Te++){const He=U[Te],et=B[Te];He!==null&&et!==void 0&&et.update(He,Se,h||f)}ye&&ye(oe,Se),Se.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:Se}),E=null}const Le=new vv;Le.setAnimationLoop(Re),this.setAnimationLoop=function(oe){ye=oe},this.dispose=function(){}}}const LR=new vn,Av=new st;Av.set(-1,0,0,0,1,0,0,0,1);function NR(s,e){function i(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function r(y,S){S.color.getRGB(y.fogColor.value,_v(s)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function l(y,S,A,N,D){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?c(y,S):S.isMeshLambertMaterial?(c(y,S),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(c(y,S),_(y,S)):S.isMeshPhongMaterial?(c(y,S),x(y,S),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(c(y,S),g(y,S),S.isMeshPhysicalMaterial&&b(y,S,D)):S.isMeshMatcapMaterial?(c(y,S),E(y,S)):S.isMeshDepthMaterial?c(y,S):S.isMeshDistanceMaterial?(c(y,S),w(y,S)):S.isMeshNormalMaterial?c(y,S):S.isLineBasicMaterial?(f(y,S),S.isLineDashedMaterial&&p(y,S)):S.isPointsMaterial?m(y,S,A,N):S.isSpriteMaterial?h(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function c(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,i(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,i(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===Xn&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,i(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===Xn&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,i(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,i(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,i(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const A=e.get(S),N=A.envMap,D=A.envMapRotation;N&&(y.envMap.value=N,y.envMapRotation.value.setFromMatrix4(LR.makeRotationFromEuler(D)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(Av),y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,i(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,i(S.aoMap,y.aoMapTransform))}function f(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,i(S.map,y.mapTransform))}function p(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function m(y,S,A,N){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*A,y.scale.value=N*.5,S.map&&(y.map.value=S.map,i(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function h(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,i(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function x(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function _(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function g(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,i(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,i(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function b(y,S,A){y.ior.value=S.ior,S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,i(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,i(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,i(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,i(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,i(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===Xn&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,i(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,i(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=A.texture,y.transmissionSamplerSize.value.set(A.width,A.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,i(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,i(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,i(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,i(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,i(S.specularIntensityMap,y.specularIntensityMapTransform))}function E(y,S){S.matcap&&(y.matcap.value=S.matcap)}function w(y,S){const A=e.get(S).light;y.referencePosition.value.setFromMatrixPosition(A.matrixWorld),y.nearDistance.value=A.shadow.camera.near,y.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function UR(s,e,i,r){let l={},c={},f=[];const p=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function m(A,N){const D=N.program;r.uniformBlockBinding(A,D)}function h(A,N){let D=l[A.id];D===void 0&&(E(A),D=x(A),l[A.id]=D,A.addEventListener("dispose",y));const B=N.program;r.updateUBOMapping(A,B);const U=e.render.frame;c[A.id]!==U&&(g(A),c[A.id]=U)}function x(A){const N=_();A.__bindingPointIndex=N;const D=s.createBuffer(),B=A.__size,U=A.usage;return s.bindBuffer(s.UNIFORM_BUFFER,D),s.bufferData(s.UNIFORM_BUFFER,B,U),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,N,D),D}function _(){for(let A=0;A<p;A++)if(f.indexOf(A)===-1)return f.push(A),A;return Mt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(A){const N=l[A.id],D=A.uniforms,B=A.__cache;s.bindBuffer(s.UNIFORM_BUFFER,N);for(let U=0,F=D.length;U<F;U++){const T=Array.isArray(D[U])?D[U]:[D[U]];for(let z=0,Y=T.length;z<Y;z++){const G=T[z];if(b(G,U,z,B)===!0){const J=G.__offset,fe=Array.isArray(G.value)?G.value:[G.value];let me=0;for(let j=0;j<fe.length;j++){const O=fe[j],k=w(O);typeof O=="number"||typeof O=="boolean"?(G.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,J+me,G.__data)):O.isMatrix3?(G.__data[0]=O.elements[0],G.__data[1]=O.elements[1],G.__data[2]=O.elements[2],G.__data[3]=0,G.__data[4]=O.elements[3],G.__data[5]=O.elements[4],G.__data[6]=O.elements[5],G.__data[7]=0,G.__data[8]=O.elements[6],G.__data[9]=O.elements[7],G.__data[10]=O.elements[8],G.__data[11]=0):ArrayBuffer.isView(O)?G.__data.set(new O.constructor(O.buffer,O.byteOffset,G.__data.length)):(O.toArray(G.__data,me),me+=k.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,J,G.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function b(A,N,D,B){const U=A.value,F=N+"_"+D;if(B[F]===void 0)return typeof U=="number"||typeof U=="boolean"?B[F]=U:ArrayBuffer.isView(U)?B[F]=U.slice():B[F]=U.clone(),!0;{const T=B[F];if(typeof U=="number"||typeof U=="boolean"){if(T!==U)return B[F]=U,!0}else{if(ArrayBuffer.isView(U))return!0;if(T.equals(U)===!1)return T.copy(U),!0}}return!1}function E(A){const N=A.uniforms;let D=0;const B=16;for(let F=0,T=N.length;F<T;F++){const z=Array.isArray(N[F])?N[F]:[N[F]];for(let Y=0,G=z.length;Y<G;Y++){const J=z[Y],fe=Array.isArray(J.value)?J.value:[J.value];for(let me=0,j=fe.length;me<j;me++){const O=fe[me],k=w(O),le=D%B,_e=le%k.boundary,Ee=le+_e;D+=_e,Ee!==0&&B-Ee<k.storage&&(D+=B-Ee),J.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=D,D+=k.storage}}}const U=D%B;return U>0&&(D+=B-U),A.__size=D,A.__cache={},this}function w(A){const N={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(N.boundary=4,N.storage=4):A.isVector2?(N.boundary=8,N.storage=8):A.isVector3||A.isColor?(N.boundary=16,N.storage=12):A.isVector4?(N.boundary=16,N.storage=16):A.isMatrix3?(N.boundary=48,N.storage=48):A.isMatrix4?(N.boundary=64,N.storage=64):A.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(N.boundary=16,N.storage=A.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",A),N}function y(A){const N=A.target;N.removeEventListener("dispose",y);const D=f.indexOf(N.__bindingPointIndex);f.splice(D,1),s.deleteBuffer(l[N.id]),delete l[N.id],delete c[N.id]}function S(){for(const A in l)s.deleteBuffer(l[A]);f=[],l={},c={}}return{bind:m,update:h,dispose:S}}const OR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Hi=null;function PR(){return Hi===null&&(Hi=new RE(OR,16,16,qr,Ta),Hi.name="DFG_LUT",Hi.minFilter=In,Hi.magFilter=In,Hi.wrapS=ya,Hi.wrapT=ya,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}class IR{constructor(e={}){const{canvas:i=iE(),context:r=null,depth:l=!0,stencil:c=!1,alpha:f=!1,antialias:p=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:h=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:g=!1,outputBufferType:b=vi}=e;this.isWebGLRenderer=!0;let E;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=r.getContextAttributes().alpha}else E=f;const w=b,y=new Set([xp,_p,gp]),S=new Set([vi,Yi,tl,nl,pp,mp]),A=new Uint32Array(4),N=new Int32Array(4),D=new se;let B=null,U=null;const F=[],T=[];let z=null;this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const Y=this;let G=!1,J=null;this._outputColorSpace=xi;let fe=0,me=0,j=null,O=-1,k=null;const le=new un,_e=new un;let Ee=null;const P=new Vt(0);let $=0,ye=i.width,Re=i.height,Le=1,oe=null,Se=null;const Te=new un(0,0,ye,Re),He=new un(0,0,ye,Re);let et=!1;const Je=new pv;let qt=!1,dt=!1;const xt=new vn,Nt=new se,ct=new un,sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function Mn(){return j===null?Le:1}let W=r;function en(R,X){return i.getContext(R,X)}try{const R={alpha:!0,depth:l,stencil:c,antialias:p,premultipliedAlpha:m,preserveDrawingBuffer:h,powerPreference:x,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${dp}`),i.addEventListener("webglcontextlost",be,!1),i.addEventListener("webglcontextrestored",Xe,!1),i.addEventListener("webglcontextcreationerror",tt,!1),W===null){const X="webgl2";if(W=en(X,R),W===null)throw en(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw Mt("WebGLRenderer: "+R.message),R}let ht,Bt,Ce,Qt,L,M,Z,xe,Me,we,Oe,ue,de,Pe,Ie,Ne,De,it,at,pt,V,Ae,pe;function Be(){ht=new PA(W),ht.init(),V=new AR(W,ht),Bt=new RA(W,ht,e,V),Ce=new MR(W,ht),Bt.reversedDepthBuffer&&g&&Ce.buffers.depth.setReversed(!0),Qt=new zA(W),L=new uR,M=new TR(W,ht,Ce,L,Bt,V,Qt),Z=new OA(Y),xe=new GE(W),Ae=new TA(W,xe),Me=new IA(W,xe,Qt,Ae),we=new kA(W,Me,xe,Ae,Qt),it=new BA(W,Bt,M),Ie=new CA(L),Oe=new cR(Y,Z,ht,Bt,Ae,Ie),ue=new NR(Y,L),de=new dR,Pe=new xR(ht),De=new MA(Y,Z,Ce,we,E,m),Ne=new ER(Y,we,Bt),pe=new UR(W,Qt,Bt,Ce),at=new AA(W,ht,Qt),pt=new FA(W,ht,Qt),Qt.programs=Oe.programs,Y.capabilities=Bt,Y.extensions=ht,Y.properties=L,Y.renderLists=de,Y.shadowMap=Ne,Y.state=Ce,Y.info=Qt}Be(),w!==vi&&(z=new GA(w,i.width,i.height,l,c));const Ue=new DR(Y,W);this.xr=Ue,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const R=ht.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ht.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Le},this.setPixelRatio=function(R){R!==void 0&&(Le=R,this.setSize(ye,Re,!1))},this.getSize=function(R){return R.set(ye,Re)},this.setSize=function(R,X,ae=!0){if(Ue.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=R,Re=X,i.width=Math.floor(R*Le),i.height=Math.floor(X*Le),ae===!0&&(i.style.width=R+"px",i.style.height=X+"px"),z!==null&&z.setSize(i.width,i.height),this.setViewport(0,0,R,X)},this.getDrawingBufferSize=function(R){return R.set(ye*Le,Re*Le).floor()},this.setDrawingBufferSize=function(R,X,ae){ye=R,Re=X,Le=ae,i.width=Math.floor(R*ae),i.height=Math.floor(X*ae),this.setViewport(0,0,R,X)},this.setEffects=function(R){if(w===vi){Mt("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let X=0;X<R.length;X++)if(R[X].isOutputPass===!0){nt("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(le)},this.getViewport=function(R){return R.copy(Te)},this.setViewport=function(R,X,ae,ne){R.isVector4?Te.set(R.x,R.y,R.z,R.w):Te.set(R,X,ae,ne),Ce.viewport(le.copy(Te).multiplyScalar(Le).round())},this.getScissor=function(R){return R.copy(He)},this.setScissor=function(R,X,ae,ne){R.isVector4?He.set(R.x,R.y,R.z,R.w):He.set(R,X,ae,ne),Ce.scissor(_e.copy(He).multiplyScalar(Le).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(R){Ce.setScissorTest(et=R)},this.setOpaqueSort=function(R){oe=R},this.setTransparentSort=function(R){Se=R},this.getClearColor=function(R){return R.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(R=!0,X=!0,ae=!0){let ne=0;if(R){let ie=!1;if(j!==null){const ze=j.texture.format;ie=y.has(ze)}if(ie){const ze=j.texture.type,Ve=S.has(ze),Fe=De.getClearColor(),je=De.getClearAlpha(),qe=Fe.r,Qe=Fe.g,ot=Fe.b;Ve?(A[0]=qe,A[1]=Qe,A[2]=ot,A[3]=je,W.clearBufferuiv(W.COLOR,0,A)):(N[0]=qe,N[1]=Qe,N[2]=ot,N[3]=je,W.clearBufferiv(W.COLOR,0,N))}else ne|=W.COLOR_BUFFER_BIT}X&&(ne|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(ne|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&W.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),J=R},this.dispose=function(){i.removeEventListener("webglcontextlost",be,!1),i.removeEventListener("webglcontextrestored",Xe,!1),i.removeEventListener("webglcontextcreationerror",tt,!1),De.dispose(),de.dispose(),Pe.dispose(),L.dispose(),Z.dispose(),we.dispose(),Ae.dispose(),pe.dispose(),Oe.dispose(),Ue.dispose(),Ue.removeEventListener("sessionstart",Qs),Ue.removeEventListener("sessionend",Zs),Ln.stop()};function be(R){R.preventDefault(),O_("WebGLRenderer: Context Lost."),G=!0}function Xe(){O_("WebGLRenderer: Context Restored."),G=!1;const R=Qt.autoReset,X=Ne.enabled,ae=Ne.autoUpdate,ne=Ne.needsUpdate,ie=Ne.type;Be(),Qt.autoReset=R,Ne.enabled=X,Ne.autoUpdate=ae,Ne.needsUpdate=ne,Ne.type=ie}function tt(R){Mt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function tn(R){const X=R.target;X.removeEventListener("dispose",tn),Ct(X)}function Ct(R){li(R),L.remove(R)}function li(R){const X=L.get(R).programs;X!==void 0&&(X.forEach(function(ae){Oe.releaseProgram(ae)}),R.isShaderMaterial&&Oe.releaseShaderCache(R))}this.renderBufferDirect=function(R,X,ae,ne,ie,ze){X===null&&(X=sn);const Ve=ie.isMesh&&ie.matrixWorld.determinant()<0,Fe=Na(R,X,ae,ne,ie);Ce.setMaterial(ne,Ve);let je=ae.index,qe=1;if(ne.wireframe===!0){if(je=Me.getWireframeAttribute(ae),je===void 0)return;qe=2}const Qe=ae.drawRange,ot=ae.attributes.position;let Ke=Qe.start*qe,Tt=(Qe.start+Qe.count)*qe;ze!==null&&(Ke=Math.max(Ke,ze.start*qe),Tt=Math.min(Tt,(ze.start+ze.count)*qe)),je!==null?(Ke=Math.max(Ke,0),Tt=Math.min(Tt,je.count)):ot!=null&&(Ke=Math.max(Ke,0),Tt=Math.min(Tt,ot.count));const Zt=Tt-Ke;if(Zt<0||Zt===1/0)return;Ae.setup(ie,ne,Fe,ae,je);let jt,Ut=at;if(je!==null&&(jt=xe.get(je),Ut=pt,Ut.setIndex(jt)),ie.isMesh)ne.wireframe===!0?(Ce.setLineWidth(ne.wireframeLinewidth*Mn()),Ut.setMode(W.LINES)):Ut.setMode(W.TRIANGLES);else if(ie.isLine){let Ot=ne.linewidth;Ot===void 0&&(Ot=1),Ce.setLineWidth(Ot*Mn()),ie.isLineSegments?Ut.setMode(W.LINES):ie.isLineLoop?Ut.setMode(W.LINE_LOOP):Ut.setMode(W.LINE_STRIP)}else ie.isPoints?Ut.setMode(W.POINTS):ie.isSprite&&Ut.setMode(W.TRIANGLES);if(ie.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))Ut.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{const Ot=ie._multiDrawStarts,Ge=ie._multiDrawCounts,Nn=ie._multiDrawCount,mt=je?xe.get(je).bytesPerElement:1,_n=L.get(ne).currentProgram.getUniforms();for(let Kn=0;Kn<Nn;Kn++)_n.setValue(W,"_gl_DrawID",Kn),Ut.render(Ot[Kn]/mt,Ge[Kn])}else if(ie.isInstancedMesh)Ut.renderInstances(Ke,Zt,ie.count);else if(ae.isInstancedBufferGeometry){const Ot=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Ge=Math.min(ae.instanceCount,Ot);Ut.renderInstances(Ke,Zt,Ge)}else Ut.render(Ke,Zt)};function Yn(R,X,ae){R.transparent===!0&&R.side===va&&R.forceSinglePass===!1?(R.side=Xn,R.needsUpdate=!0,Yr(R,X,ae),R.side=hr,R.needsUpdate=!0,Yr(R,X,ae),R.side=va):Yr(R,X,ae)}this.compile=function(R,X,ae=null){ae===null&&(ae=R),U=Pe.get(ae),U.init(X),T.push(U),ae.traverseVisible(function(ie){ie.isLight&&ie.layers.test(X.layers)&&(U.pushLight(ie),ie.castShadow&&U.pushShadow(ie))}),R!==ae&&R.traverseVisible(function(ie){ie.isLight&&ie.layers.test(X.layers)&&(U.pushLight(ie),ie.castShadow&&U.pushShadow(ie))}),U.setupLights();const ne=new Set;return R.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;const ze=ie.material;if(ze)if(Array.isArray(ze))for(let Ve=0;Ve<ze.length;Ve++){const Fe=ze[Ve];Yn(Fe,ae,ie),ne.add(Fe)}else Yn(ze,ae,ie),ne.add(ze)}),U=T.pop(),ne},this.compileAsync=function(R,X,ae=null){const ne=this.compile(R,X,ae);return new Promise(ie=>{function ze(){if(ne.forEach(function(Ve){L.get(Ve).currentProgram.isReady()&&ne.delete(Ve)}),ne.size===0){ie(R);return}setTimeout(ze,10)}ht.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let pr=null;function Ks(R){pr&&pr(R)}function Qs(){Ln.stop()}function Zs(){Ln.start()}const Ln=new vv;Ln.setAnimationLoop(Ks),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(R){pr=R,Ue.setAnimationLoop(R),R===null?Ln.stop():Ln.start()},Ue.addEventListener("sessionstart",Qs),Ue.addEventListener("sessionend",Zs),this.render=function(R,X){if(X!==void 0&&X.isCamera!==!0){Mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;J!==null&&J.renderStart(R,X);const ae=Ue.enabled===!0&&Ue.isPresenting===!0,ne=z!==null&&(j===null||ae)&&z.begin(Y,j);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Ue.enabled===!0&&Ue.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(Ue.cameraAutoUpdate===!0&&Ue.updateCamera(X),X=Ue.getCamera()),R.isScene===!0&&R.onBeforeRender(Y,R,X,j),U=Pe.get(R,T.length),U.init(X),U.state.textureUnits=M.getTextureUnits(),T.push(U),xt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Je.setFromProjectionMatrix(xt,qi,X.reversedDepth),dt=this.localClippingEnabled,qt=Ie.init(this.clippingPlanes,dt),B=de.get(R,F.length),B.init(),F.push(B),Ue.enabled===!0&&Ue.isPresenting===!0){const Ve=Y.xr.getDepthSensingMesh();Ve!==null&&on(Ve,X,-1/0,Y.sortObjects)}on(R,X,0,Y.sortObjects),B.finish(),Y.sortObjects===!0&&B.sort(oe,Se),Xt=Ue.enabled===!1||Ue.isPresenting===!1||Ue.hasDepthSensing()===!1,Xt&&De.addToRenderList(B,R),this.info.render.frame++,qt===!0&&Ie.beginShadows();const ie=U.state.shadowsArray;if(Ne.render(ie,R,X),qt===!0&&Ie.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ne&&z.hasRenderPass())===!1){const Ve=B.opaque,Fe=B.transmissive;if(U.setupLights(),X.isArrayCamera){const je=X.cameras;if(Fe.length>0)for(let qe=0,Qe=je.length;qe<Qe;qe++){const ot=je[qe];Qi(Ve,Fe,R,ot)}Xt&&De.render(R);for(let qe=0,Qe=je.length;qe<Qe;qe++){const ot=je[qe];Tn(B,R,ot,ot.viewport)}}else Fe.length>0&&Qi(Ve,Fe,R,X),Xt&&De.render(R),Tn(B,R,X)}j!==null&&me===0&&(M.updateMultisampleRenderTarget(j),M.updateRenderTargetMipmap(j)),ne&&z.end(Y),R.isScene===!0&&R.onAfterRender(Y,R,X),Ae.resetDefaultState(),O=-1,k=null,T.pop(),T.length>0?(U=T[T.length-1],M.setTextureUnits(U.state.textureUnits),qt===!0&&Ie.setGlobalState(Y.clippingPlanes,U.state.camera)):U=null,F.pop(),F.length>0?B=F[F.length-1]:B=null,J!==null&&J.renderEnd()};function on(R,X,ae,ne){if(R.visible===!1)return;if(R.layers.test(X.layers)){if(R.isGroup)ae=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(X);else if(R.isLightProbeGrid)U.pushLightProbeGrid(R);else if(R.isLight)U.pushLight(R),R.castShadow&&U.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Je.intersectsSprite(R)){ne&&ct.setFromMatrixPosition(R.matrixWorld).applyMatrix4(xt);const Ve=we.update(R),Fe=R.material;Fe.visible&&B.push(R,Ve,Fe,ae,ct.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Je.intersectsObject(R))){const Ve=we.update(R),Fe=R.material;if(ne&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ct.copy(R.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),ct.copy(Ve.boundingSphere.center)),ct.applyMatrix4(R.matrixWorld).applyMatrix4(xt)),Array.isArray(Fe)){const je=Ve.groups;for(let qe=0,Qe=je.length;qe<Qe;qe++){const ot=je[qe],Ke=Fe[ot.materialIndex];Ke&&Ke.visible&&B.push(R,Ve,Ke,ae,ct.z,ot)}}else Fe.visible&&B.push(R,Ve,Fe,ae,ct.z,null)}}const ze=R.children;for(let Ve=0,Fe=ze.length;Ve<Fe;Ve++)on(ze[Ve],X,ae,ne)}function Tn(R,X,ae,ne){const{opaque:ie,transmissive:ze,transparent:Ve}=R;U.setupLightsView(ae),qt===!0&&Ie.setGlobalState(Y.clippingPlanes,ae),ne&&Ce.viewport(le.copy(ne)),ie.length>0&&Da(ie,X,ae),ze.length>0&&Da(ze,X,ae),Ve.length>0&&Da(Ve,X,ae),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function Qi(R,X,ae,ne){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(U.state.transmissionRenderTarget[ne.id]===void 0){const Ke=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");U.state.transmissionRenderTarget[ne.id]=new Wi(1,1,{generateMipmaps:!0,type:Ke?Ta:vi,minFilter:Hr,samples:Math.max(4,Bt.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:bt.workingColorSpace})}const ze=U.state.transmissionRenderTarget[ne.id],Ve=ne.viewport||le;ze.setSize(Ve.z*Y.transmissionResolutionScale,Ve.w*Y.transmissionResolutionScale);const Fe=Y.getRenderTarget(),je=Y.getActiveCubeFace(),qe=Y.getActiveMipmapLevel();Y.setRenderTarget(ze),Y.getClearColor(P),$=Y.getClearAlpha(),$<1&&Y.setClearColor(16777215,.5),Y.clear(),Xt&&De.render(ae);const Qe=Y.toneMapping;Y.toneMapping=ji;const ot=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),U.setupLightsView(ne),qt===!0&&Ie.setGlobalState(Y.clippingPlanes,ne),Da(R,ae,ne),M.updateMultisampleRenderTarget(ze),M.updateRenderTargetMipmap(ze),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let Tt=0,Zt=X.length;Tt<Zt;Tt++){const jt=X[Tt],{object:Ut,geometry:Ot,material:Ge,group:Nn}=jt;if(Ge.side===va&&Ut.layers.test(ne.layers)){const mt=Ge.side;Ge.side=Xn,Ge.needsUpdate=!0,ul(Ut,ae,ne,Ot,Ge,Nn),Ge.side=mt,Ge.needsUpdate=!0,Ke=!0}}Ke===!0&&(M.updateMultisampleRenderTarget(ze),M.updateRenderTargetMipmap(ze))}Y.setRenderTarget(Fe,je,qe),Y.setClearColor(P,$),ot!==void 0&&(ne.viewport=ot),Y.toneMapping=Qe}function Da(R,X,ae){const ne=X.isScene===!0?X.overrideMaterial:null;for(let ie=0,ze=R.length;ie<ze;ie++){const Ve=R[ie],{object:Fe,geometry:je,group:qe}=Ve;let Qe=Ve.material;Qe.allowOverride===!0&&ne!==null&&(Qe=ne),Fe.layers.test(ae.layers)&&ul(Fe,X,ae,je,Qe,qe)}}function ul(R,X,ae,ne,ie,ze){R.onBeforeRender(Y,X,ae,ne,ie,ze),R.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ie.onBeforeRender(Y,X,ae,ne,R,ze),ie.transparent===!0&&ie.side===va&&ie.forceSinglePass===!1?(ie.side=Xn,ie.needsUpdate=!0,Y.renderBufferDirect(ae,X,ne,ie,R,ze),ie.side=hr,ie.needsUpdate=!0,Y.renderBufferDirect(ae,X,ne,ie,R,ze),ie.side=va):Y.renderBufferDirect(ae,X,ne,ie,R,ze),R.onAfterRender(Y,X,ae,ne,ie,ze)}function Yr(R,X,ae){X.isScene!==!0&&(X=sn);const ne=L.get(R),ie=U.state.lights,ze=U.state.shadowsArray,Ve=ie.state.version,Fe=Oe.getParameters(R,ie.state,ze,X,ae,U.state.lightProbeGridArray),je=Oe.getProgramCacheKey(Fe);let qe=ne.programs;ne.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?X.environment:null,ne.fog=X.fog;const Qe=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ne.envMap=Z.get(R.envMap||ne.environment,Qe),ne.envMapRotation=ne.environment!==null&&R.envMap===null?X.environmentRotation:R.envMapRotation,qe===void 0&&(R.addEventListener("dispose",tn),qe=new Map,ne.programs=qe);let ot=qe.get(je);if(ot!==void 0){if(ne.currentProgram===ot&&ne.lightsStateVersion===Ve)return La(R,Fe),ot}else Fe.uniforms=Oe.getUniforms(R),J!==null&&R.isNodeMaterial&&J.build(R,ae,Fe),R.onBeforeCompile(Fe,Y),ot=Oe.acquireProgram(Fe,je),qe.set(je,ot),ne.uniforms=Fe.uniforms;const Ke=ne.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ke.clippingPlanes=Ie.uniform),La(R,Fe),ne.needsLights=mr(R),ne.lightsStateVersion=Ve,ne.needsLights&&(Ke.ambientLightColor.value=ie.state.ambient,Ke.lightProbe.value=ie.state.probe,Ke.directionalLights.value=ie.state.directional,Ke.directionalLightShadows.value=ie.state.directionalShadow,Ke.spotLights.value=ie.state.spot,Ke.spotLightShadows.value=ie.state.spotShadow,Ke.rectAreaLights.value=ie.state.rectArea,Ke.ltc_1.value=ie.state.rectAreaLTC1,Ke.ltc_2.value=ie.state.rectAreaLTC2,Ke.pointLights.value=ie.state.point,Ke.pointLightShadows.value=ie.state.pointShadow,Ke.hemisphereLights.value=ie.state.hemi,Ke.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Ke.spotLightMatrix.value=ie.state.spotLightMatrix,Ke.spotLightMap.value=ie.state.spotLightMap,Ke.pointShadowMatrix.value=ie.state.pointShadowMatrix),ne.lightProbeGrid=U.state.lightProbeGridArray.length>0,ne.currentProgram=ot,ne.uniformsList=null,ot}function Js(R){if(R.uniformsList===null){const X=R.currentProgram.getUniforms();R.uniformsList=Jc.seqWithValue(X.seq,R.uniforms)}return R.uniformsList}function La(R,X){const ae=L.get(R);ae.outputColorSpace=X.outputColorSpace,ae.batching=X.batching,ae.batchingColor=X.batchingColor,ae.instancing=X.instancing,ae.instancingColor=X.instancingColor,ae.instancingMorph=X.instancingMorph,ae.skinning=X.skinning,ae.morphTargets=X.morphTargets,ae.morphNormals=X.morphNormals,ae.morphColors=X.morphColors,ae.morphTargetsCount=X.morphTargetsCount,ae.numClippingPlanes=X.numClippingPlanes,ae.numIntersection=X.numClipIntersection,ae.vertexAlphas=X.vertexAlphas,ae.vertexTangents=X.vertexTangents,ae.toneMapping=X.toneMapping}function $s(R,X){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;D.setFromMatrixPosition(X.matrixWorld);for(let ae=0,ne=R.length;ae<ne;ae++){const ie=R[ae];if(ie.texture!==null&&ie.boundingBox.containsPoint(D))return ie}return null}function Na(R,X,ae,ne,ie){X.isScene!==!0&&(X=sn),M.resetTextureUnits();const ze=X.fog,Ve=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?X.environment:null,Fe=j===null?Y.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:bt.workingColorSpace,je=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,qe=Z.get(ne.envMap||Ve,je),Qe=ne.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,ot=!!ae.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ke=!!ae.morphAttributes.position,Tt=!!ae.morphAttributes.normal,Zt=!!ae.morphAttributes.color;let jt=ji;ne.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(jt=Y.toneMapping);const Ut=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Ot=Ut!==void 0?Ut.length:0,Ge=L.get(ne),Nn=U.state.lights;if(qt===!0&&(dt===!0||R!==k)){const Dt=R===k&&ne.id===O;Ie.setState(ne,R,Dt)}let mt=!1;ne.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Nn.state.version||Ge.outputColorSpace!==Fe||ie.isBatchedMesh&&Ge.batching===!1||!ie.isBatchedMesh&&Ge.batching===!0||ie.isBatchedMesh&&Ge.batchingColor===!0&&ie.colorTexture===null||ie.isBatchedMesh&&Ge.batchingColor===!1&&ie.colorTexture!==null||ie.isInstancedMesh&&Ge.instancing===!1||!ie.isInstancedMesh&&Ge.instancing===!0||ie.isSkinnedMesh&&Ge.skinning===!1||!ie.isSkinnedMesh&&Ge.skinning===!0||ie.isInstancedMesh&&Ge.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Ge.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Ge.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Ge.instancingMorph===!1&&ie.morphTexture!==null||Ge.envMap!==qe||ne.fog===!0&&Ge.fog!==ze||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==Ie.numPlanes||Ge.numIntersection!==Ie.numIntersection)||Ge.vertexAlphas!==Qe||Ge.vertexTangents!==ot||Ge.morphTargets!==Ke||Ge.morphNormals!==Tt||Ge.morphColors!==Zt||Ge.toneMapping!==jt||Ge.morphTargetsCount!==Ot||!!Ge.lightProbeGrid!=U.state.lightProbeGridArray.length>0)&&(mt=!0):(mt=!0,Ge.__version=ne.version);let _n=Ge.currentProgram;mt===!0&&(_n=Yr(ne,X,ie),J&&ne.isNodeMaterial&&J.onUpdateProgram(ne,_n,Ge));let Kn=!1,Si=!1,Qn=!1;const Pt=_n.getUniforms(),Jt=Ge.uniforms;if(Ce.useProgram(_n.program)&&(Kn=!0,Si=!0,Qn=!0),ne.id!==O&&(O=ne.id,Si=!0),Ge.needsLights){const Dt=$s(U.state.lightProbeGridArray,ie);Ge.lightProbeGrid!==Dt&&(Ge.lightProbeGrid=Dt,Si=!0)}if(Kn||k!==R){Ce.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Pt.setValue(W,"projectionMatrix",R.projectionMatrix),Pt.setValue(W,"viewMatrix",R.matrixWorldInverse);const Pi=Pt.map.cameraPosition;Pi!==void 0&&Pi.setValue(W,Nt.setFromMatrixPosition(R.matrixWorld)),Bt.logarithmicDepthBuffer&&Pt.setValue(W,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Pt.setValue(W,"isOrthographic",R.isOrthographicCamera===!0),k!==R&&(k=R,Si=!0,Qn=!0)}if(Ge.needsLights&&(Nn.state.directionalShadowMap.length>0&&Pt.setValue(W,"directionalShadowMap",Nn.state.directionalShadowMap,M),Nn.state.spotShadowMap.length>0&&Pt.setValue(W,"spotShadowMap",Nn.state.spotShadowMap,M),Nn.state.pointShadowMap.length>0&&Pt.setValue(W,"pointShadowMap",Nn.state.pointShadowMap,M)),ie.isSkinnedMesh){Pt.setOptional(W,ie,"bindMatrix"),Pt.setOptional(W,ie,"bindMatrixInverse");const Dt=ie.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),Pt.setValue(W,"boneTexture",Dt.boneTexture,M))}ie.isBatchedMesh&&(Pt.setOptional(W,ie,"batchingTexture"),Pt.setValue(W,"batchingTexture",ie._matricesTexture,M),Pt.setOptional(W,ie,"batchingIdTexture"),Pt.setValue(W,"batchingIdTexture",ie._indirectTexture,M),Pt.setOptional(W,ie,"batchingColorTexture"),ie._colorsTexture!==null&&Pt.setValue(W,"batchingColorTexture",ie._colorsTexture,M));const bi=ae.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&it.update(ie,ae,_n),(Si||Ge.receiveShadow!==ie.receiveShadow)&&(Ge.receiveShadow=ie.receiveShadow,Pt.setValue(W,"receiveShadow",ie.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&X.environment!==null&&(Jt.envMapIntensity.value=X.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=PR()),Si){if(Pt.setValue(W,"toneMappingExposure",Y.toneMappingExposure),Ge.needsLights&&Ua(Jt,Qn),ze&&ne.fog===!0&&ue.refreshFogUniforms(Jt,ze),ue.refreshMaterialUniforms(Jt,ne,Le,Re,U.state.transmissionRenderTarget[R.id]),Ge.needsLights&&Ge.lightProbeGrid){const Dt=Ge.lightProbeGrid;Jt.probesSH.value=Dt.texture,Jt.probesMin.value.copy(Dt.boundingBox.min),Jt.probesMax.value.copy(Dt.boundingBox.max),Jt.probesResolution.value.copy(Dt.resolution)}Jc.upload(W,Js(Ge),Jt,M)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Jc.upload(W,Js(Ge),Jt,M),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Pt.setValue(W,"center",ie.center),Pt.setValue(W,"modelViewMatrix",ie.modelViewMatrix),Pt.setValue(W,"normalMatrix",ie.normalMatrix),Pt.setValue(W,"modelMatrix",ie.matrixWorld),ne.uniformsGroups!==void 0){const Dt=ne.uniformsGroups;for(let Pi=0,Pa=Dt.length;Pi<Pa;Pi++){const gr=Dt[Pi];pe.update(gr,_n),pe.bind(gr,_n)}}return _n}function Ua(R,X){R.ambientLightColor.needsUpdate=X,R.lightProbe.needsUpdate=X,R.directionalLights.needsUpdate=X,R.directionalLightShadows.needsUpdate=X,R.pointLights.needsUpdate=X,R.pointLightShadows.needsUpdate=X,R.spotLights.needsUpdate=X,R.spotLightShadows.needsUpdate=X,R.rectAreaLights.needsUpdate=X,R.hemisphereLights.needsUpdate=X}function mr(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return fe},this.getActiveMipmapLevel=function(){return me},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(R,X,ae){const ne=L.get(R);ne.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),L.get(R.texture).__webglTexture=X,L.get(R.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:ae,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,X){const ae=L.get(R);ae.__webglFramebuffer=X,ae.__useDefaultFramebuffer=X===void 0};const Oa=W.createFramebuffer();this.setRenderTarget=function(R,X=0,ae=0){j=R,fe=X,me=ae;let ne=null,ie=!1,ze=!1;if(R){const Fe=L.get(R);if(Fe.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer(W.FRAMEBUFFER,Fe.__webglFramebuffer),le.copy(R.viewport),_e.copy(R.scissor),Ee=R.scissorTest,Ce.viewport(le),Ce.scissor(_e),Ce.setScissorTest(Ee),O=-1;return}else if(Fe.__webglFramebuffer===void 0)M.setupRenderTarget(R);else if(Fe.__hasExternalTextures)M.rebindTextures(R,L.get(R.texture).__webglTexture,L.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Qe=R.depthTexture;if(Fe.__boundDepthTexture!==Qe){if(Qe!==null&&L.has(Qe)&&(R.width!==Qe.image.width||R.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");M.setupDepthRenderbuffer(R)}}const je=R.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(ze=!0);const qe=L.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qe[X])?ne=qe[X][ae]:ne=qe[X],ie=!0):R.samples>0&&M.useMultisampledRTT(R)===!1?ne=L.get(R).__webglMultisampledFramebuffer:Array.isArray(qe)?ne=qe[ae]:ne=qe,le.copy(R.viewport),_e.copy(R.scissor),Ee=R.scissorTest}else le.copy(Te).multiplyScalar(Le).floor(),_e.copy(He).multiplyScalar(Le).floor(),Ee=et;if(ae!==0&&(ne=Oa),Ce.bindFramebuffer(W.FRAMEBUFFER,ne)&&Ce.drawBuffers(R,ne),Ce.viewport(le),Ce.scissor(_e),Ce.setScissorTest(Ee),ie){const Fe=L.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+X,Fe.__webglTexture,ae)}else if(ze){const Fe=X;for(let je=0;je<R.textures.length;je++){const qe=L.get(R.textures[je]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+je,qe.__webglTexture,ae,Fe)}}else if(R!==null&&ae!==0){const Fe=L.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Fe.__webglTexture,ae)}O=-1},this.readRenderTargetPixels=function(R,X,ae,ne,ie,ze,Ve,Fe=0){if(!(R&&R.isWebGLRenderTarget)){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=L.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ve!==void 0&&(je=je[Ve]),je){Ce.bindFramebuffer(W.FRAMEBUFFER,je);try{const qe=R.textures[Fe],Qe=qe.format,ot=qe.type;if(R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Fe),!Bt.textureFormatReadable(Qe)){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable(ot)){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=R.width-ne&&ae>=0&&ae<=R.height-ie&&W.readPixels(X,ae,ne,ie,V.convert(Qe),V.convert(ot),ze)}finally{const qe=j!==null?L.get(j).__webglFramebuffer:null;Ce.bindFramebuffer(W.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(R,X,ae,ne,ie,ze,Ve,Fe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=L.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ve!==void 0&&(je=je[Ve]),je)if(X>=0&&X<=R.width-ne&&ae>=0&&ae<=R.height-ie){Ce.bindFramebuffer(W.FRAMEBUFFER,je);const qe=R.textures[Fe],Qe=qe.format,ot=qe.type;if(R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Fe),!Bt.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ke=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Ke),W.bufferData(W.PIXEL_PACK_BUFFER,ze.byteLength,W.STREAM_READ),W.readPixels(X,ae,ne,ie,V.convert(Qe),V.convert(ot),0);const Tt=j!==null?L.get(j).__webglFramebuffer:null;Ce.bindFramebuffer(W.FRAMEBUFFER,Tt);const Zt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await aE(W,Zt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Ke),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,ze),W.deleteBuffer(Ke),W.deleteSync(Zt),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,X=null,ae=0){const ne=Math.pow(2,-ae),ie=Math.floor(R.image.width*ne),ze=Math.floor(R.image.height*ne),Ve=X!==null?X.x:0,Fe=X!==null?X.y:0;M.setTexture2D(R,0),W.copyTexSubImage2D(W.TEXTURE_2D,ae,0,0,Ve,Fe,ie,ze),Ce.unbindTexture()};const fn=W.createFramebuffer(),fl=W.createFramebuffer();this.copyTextureToTexture=function(R,X,ae=null,ne=null,ie=0,ze=0){let Ve,Fe,je,qe,Qe,ot,Ke,Tt,Zt;const jt=R.isCompressedTexture?R.mipmaps[ze]:R.image;if(ae!==null)Ve=ae.max.x-ae.min.x,Fe=ae.max.y-ae.min.y,je=ae.isBox3?ae.max.z-ae.min.z:1,qe=ae.min.x,Qe=ae.min.y,ot=ae.isBox3?ae.min.z:0;else{const Jt=Math.pow(2,-ie);Ve=Math.floor(jt.width*Jt),Fe=Math.floor(jt.height*Jt),R.isDataArrayTexture?je=jt.depth:R.isData3DTexture?je=Math.floor(jt.depth*Jt):je=1,qe=0,Qe=0,ot=0}ne!==null?(Ke=ne.x,Tt=ne.y,Zt=ne.z):(Ke=0,Tt=0,Zt=0);const Ut=V.convert(X.format),Ot=V.convert(X.type);let Ge;X.isData3DTexture?(M.setTexture3D(X,0),Ge=W.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(M.setTexture2DArray(X,0),Ge=W.TEXTURE_2D_ARRAY):(M.setTexture2D(X,0),Ge=W.TEXTURE_2D),Ce.activeTexture(W.TEXTURE0),Ce.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,X.flipY),Ce.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Ce.pixelStorei(W.UNPACK_ALIGNMENT,X.unpackAlignment);const Nn=Ce.getParameter(W.UNPACK_ROW_LENGTH),mt=Ce.getParameter(W.UNPACK_IMAGE_HEIGHT),_n=Ce.getParameter(W.UNPACK_SKIP_PIXELS),Kn=Ce.getParameter(W.UNPACK_SKIP_ROWS),Si=Ce.getParameter(W.UNPACK_SKIP_IMAGES);Ce.pixelStorei(W.UNPACK_ROW_LENGTH,jt.width),Ce.pixelStorei(W.UNPACK_IMAGE_HEIGHT,jt.height),Ce.pixelStorei(W.UNPACK_SKIP_PIXELS,qe),Ce.pixelStorei(W.UNPACK_SKIP_ROWS,Qe),Ce.pixelStorei(W.UNPACK_SKIP_IMAGES,ot);const Qn=R.isDataArrayTexture||R.isData3DTexture,Pt=X.isDataArrayTexture||X.isData3DTexture;if(R.isDepthTexture){const Jt=L.get(R),bi=L.get(X),Dt=L.get(Jt.__renderTarget),Pi=L.get(bi.__renderTarget);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,Dt.__webglFramebuffer),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,Pi.__webglFramebuffer);for(let Pa=0;Pa<je;Pa++)Qn&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,L.get(R).__webglTexture,ie,ot+Pa),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,L.get(X).__webglTexture,ze,Zt+Pa)),W.blitFramebuffer(qe,Qe,Ve,Fe,Ke,Tt,Ve,Fe,W.DEPTH_BUFFER_BIT,W.NEAREST);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(ie!==0||R.isRenderTargetTexture||L.has(R)){const Jt=L.get(R),bi=L.get(X);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,fn),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,fl);for(let Dt=0;Dt<je;Dt++)Qn?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Jt.__webglTexture,ie,ot+Dt):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Jt.__webglTexture,ie),Pt?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,bi.__webglTexture,ze,Zt+Dt):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,bi.__webglTexture,ze),ie!==0?W.blitFramebuffer(qe,Qe,Ve,Fe,Ke,Tt,Ve,Fe,W.COLOR_BUFFER_BIT,W.NEAREST):Pt?W.copyTexSubImage3D(Ge,ze,Ke,Tt,Zt+Dt,qe,Qe,Ve,Fe):W.copyTexSubImage2D(Ge,ze,Ke,Tt,qe,Qe,Ve,Fe);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Pt?R.isDataTexture||R.isData3DTexture?W.texSubImage3D(Ge,ze,Ke,Tt,Zt,Ve,Fe,je,Ut,Ot,jt.data):X.isCompressedArrayTexture?W.compressedTexSubImage3D(Ge,ze,Ke,Tt,Zt,Ve,Fe,je,Ut,jt.data):W.texSubImage3D(Ge,ze,Ke,Tt,Zt,Ve,Fe,je,Ut,Ot,jt):R.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,ze,Ke,Tt,Ve,Fe,Ut,Ot,jt.data):R.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,ze,Ke,Tt,jt.width,jt.height,Ut,jt.data):W.texSubImage2D(W.TEXTURE_2D,ze,Ke,Tt,Ve,Fe,Ut,Ot,jt);Ce.pixelStorei(W.UNPACK_ROW_LENGTH,Nn),Ce.pixelStorei(W.UNPACK_IMAGE_HEIGHT,mt),Ce.pixelStorei(W.UNPACK_SKIP_PIXELS,_n),Ce.pixelStorei(W.UNPACK_SKIP_ROWS,Kn),Ce.pixelStorei(W.UNPACK_SKIP_IMAGES,Si),ze===0&&X.generateMipmaps&&W.generateMipmap(Ge),Ce.unbindTexture()},this.initRenderTarget=function(R){L.get(R).__webglFramebuffer===void 0&&M.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?M.setTextureCube(R,0):R.isData3DTexture?M.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?M.setTexture2DArray(R,0):M.setTexture2D(R,0),Ce.unbindTexture()},this.resetState=function(){fe=0,me=0,j=null,Ce.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),i.unpackColorSpace=bt._getUnpackColorSpace()}}const FR=`
varying vec2 v_uv;
void main() {
  v_uv = uv;
  gl_Position = vec4(position, 1.0);
}
`,zR=`
precision mediump float;

uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_time;
uniform float u_mouseActive;
uniform sampler2D u_noiseTexture;

varying vec2 v_uv;

float random(vec2 st) {
  return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
}

float noise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = random(i);
  float b = random(i + vec2(1.0, 0.0));
  float c = random(i + vec2(0.0, 1.0));
  float d = random(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(a, b, u.x) + (c - a)* u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}

vec3 field(vec2 uv, float time) {
  float t = time * 0.15;
  float flow = 0.3;
  float n1 = noise(uv * 2.0 + t);
  float n2 = noise(uv * 3.0 - t * 0.7);
  float n3 = noise(uv * 1.5 + vec2(sin(t*0.3), cos(t*0.2)));
  return vec3(n1, n2, n3) * flow;
}

vec3 filings(vec2 uv, float time, vec3 fvec, vec2 mouse) {
  vec2 fUv = uv + fvec.rg * 0.3;
  float angle = atan(fvec.g, fvec.r) + 3.14159 * 0.5;
  float grainScale = 120.0;
  vec2 grid = fract(fUv * grainScale);
  vec2 rotated = vec2(
    grid.x * cos(angle) - grid.y * sin(angle),
    grid.x * sin(angle) + grid.y * cos(angle)
  );
  float line = smoothstep(0.3, 0.0, abs(rotated.y - 0.5)) * smoothstep(1.0, 0.7, abs(rotated.x - 0.5) * 2.0);
  float brightness = length(fvec) * 1.2;
  float mouseDist = length(uv - mouse);
  brightness *= 1.0 - smoothstep(0.0, 0.4, mouseDist);
  vec3 color = vec3(line) * (0.15 + brightness * 2.5);
  float grain = noise(uv * 500.0 + time * 0.1);
  color += vec3(grain * 0.1);
  float cluster = noise(uv * 5.0 + time * 0.05);
  color *= 0.7 + cluster * 0.6;
  return color;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  vec2 aspect = vec2(u_resolution.x / u_resolution.y, 1.0);
  vec2 pos = (uv - 0.5) * aspect;
  vec2 mousePos = (u_mouse - 0.5) * aspect;
  float mouseInfluence = smoothstep(0.5, 0.0, length(pos - mousePos));
  
  vec3 fvec = field(uv, u_time);
  
  float distortStr = 0.1 + mouseInfluence * 0.5;
  vec2 distortPos = pos + fvec.rg * distortStr;
  vec2 distortUv = distortPos / aspect + 0.5;
  
  float texNoise = noise(fract(distortUv) * 4.0 + u_time * 0.1);
  fvec += vec3(texNoise * 0.2);
  
  vec3 color = filings(uv, u_time, fvec, u_mouse);
  
  // Ionization flashes
  float ionNoise = noise(uv * 40.0 + u_time);
  float threshold = 0.98;
  if (ionNoise > threshold) {
    float flash = smoothstep(threshold, threshold + 0.02, ionNoise);
    color += vec3(flash * 10.0, flash * 8.0, flash * 5.0);
  }
  
  // Mouse interaction glow
  if (u_mouseActive > 0.5) {
    float mDist = length(pos - mousePos);
    float pull = smoothstep(0.15, 0.0, mDist);
    color += vec3(pull * 2.0, pull * 1.5, pull * 0.5);
  }
  
  // Plasma bolts
  float boltThreshold = 0.9995 - (mouseInfluence * 0.001);
  float boltNoise = noise(uv * 8.0 + u_time * 0.3);
  if (boltNoise > boltThreshold) {
    float bolt = smoothstep(boltThreshold, boltThreshold + 0.002, boltNoise);
    float flash = bolt * 4.0;
    color += vec3(flash * 0.8, flash * 0.9, flash);
  }
  
  // Tone mapping and vignette
  color = color / (1.0 + color * 0.2);
  float vignette = 1.0 - smoothstep(0.5, 1.5, length(pos));
  color *= vignette;
  
  gl_FragColor = vec4(color, 1.0);
}
`;function BR(){const s=Q.useRef(null),e=Q.useRef(null),i=Q.useRef(null),r=Q.useRef({x:.5,y:.5,active:!1}),l=Q.useRef(0),c=Q.useCallback(()=>{const m=s.current;if(!m)return;const h=new yE,x=new Ep(-1,1,1,-1,0,1),_=new IR({antialias:!1,alpha:!1});_.setPixelRatio(Math.min(window.devicePixelRatio,2)),_.setSize(m.clientWidth,m.clientHeight),_.domElement.style.width="100%",_.domElement.style.height="100%",_.domElement.style.display="block",m.appendChild(_.domElement),e.current=_;const g={u_resolution:new Br(new Lt(m.clientWidth,m.clientHeight)),u_mouse:new Br(new Lt(.5,.5)),u_time:new Br(0),u_mouseActive:new Br(0),u_noiseTexture:new Br(new Fn)};i.current=g;const b=new Oi({vertexShader:FR,fragmentShader:zR,uniforms:g}),E=new cl(2,2),w=new Ki(E,b);h.add(w);const y=performance.now(),S=()=>{const N=(performance.now()-y)*.001;g.u_time.value=N;const D=r.current;g.u_mouse.value.set(D.x,D.y),g.u_mouseActive.value=D.active?1:0,_.render(h,x),l.current=requestAnimationFrame(S)};l.current=requestAnimationFrame(S);const A=()=>{const N=m.clientWidth,D=m.clientHeight;_.setSize(N,D),g.u_resolution.value.set(N,D)};return window.addEventListener("resize",A),()=>{window.removeEventListener("resize",A),cancelAnimationFrame(l.current),_.dispose(),E.dispose(),b.dispose(),m.contains(_.domElement)&&m.removeChild(_.domElement)}},[]);Q.useEffect(()=>c(),[c]);const f=m=>{const h=s.current?.getBoundingClientRect();h&&(r.current.x=(m.clientX-h.left)/h.width,r.current.y=1-(m.clientY-h.top)/h.height,r.current.active=!0)},p=()=>{r.current.active=!1};return I.jsxs("section",{"code-path":"src/sections/NeuralBootHero.tsx:213:5",id:"hero",style:{height:"100vh",display:"flex"},children:[I.jsx("div",{"code-path":"src/sections/NeuralBootHero.tsx:215:7",ref:s,onMouseMove:f,onMouseLeave:p,style:{width:"70%",height:"100%",position:"relative"}}),I.jsxs("div",{"code-path":"src/sections/NeuralBootHero.tsx:223:7",style:{width:"30%",height:"100%",borderLeft:"1px solid #111111",backgroundColor:"#050505",display:"flex",flexDirection:"column",justifyContent:"center",padding:"48px 32px"},children:[I.jsx("div",{"code-path":"src/sections/NeuralBootHero.tsx:235:9",className:"font-mono text-xs tracking-widest text-white/40 mb-4 uppercase",children:"SYS.CORE.EDU // ROBOTICS"}),I.jsxs("h1",{"code-path":"src/sections/NeuralBootHero.tsx:238:9",className:"font-mono uppercase tracking-tighter mb-6 phosphor-text",style:{fontSize:"clamp(2rem, 4vw, 4rem)",lineHeight:1},children:["NEURAL",I.jsx("br",{"code-path":"src/sections/NeuralBootHero.tsx:242:17"}),"DYNAMICS"]}),I.jsx("p",{"code-path":"src/sections/NeuralBootHero.tsx:244:9",className:"font-mono text-sm text-white/70 leading-6 mb-8",children:"Explore the intersection of rigid-body mechanics and computational neural networks. From linear algebra to PhD-level research, master the full spectrum of robotics."}),I.jsx("div",{"code-path":"src/sections/NeuralBootHero.tsx:247:9",className:"font-mono text-xs tracking-widest text-white/30 uppercase",children:"MODULE 01 | INTERACTIVE SIMULATION"}),I.jsxs("div",{"code-path":"src/sections/NeuralBootHero.tsx:250:9",className:"mt-8 flex flex-col gap-2",children:[I.jsx("div",{"code-path":"src/sections/NeuralBootHero.tsx:251:11",className:"font-mono text-xs text-phosphor/60",children:"CURRICULUM STATUS"}),I.jsx("div",{"code-path":"src/sections/NeuralBootHero.tsx:254:11",className:"font-mono text-xs text-white/40",children:"FOUNDATIONS......[||||||....] 60%"}),I.jsx("div",{"code-path":"src/sections/NeuralBootHero.tsx:257:11",className:"font-mono text-xs text-white/40",children:"INTERMEDIATE.....[||||......] 40%"}),I.jsx("div",{"code-path":"src/sections/NeuralBootHero.tsx:260:11",className:"font-mono text-xs text-white/40",children:"ADVANCED.........[||........] 20%"}),I.jsx("div",{"code-path":"src/sections/NeuralBootHero.tsx:263:11",className:"font-mono text-xs text-white/40",children:"EXPERT...........[..........] 0%"}),I.jsx("div",{"code-path":"src/sections/NeuralBootHero.tsx:266:11",className:"font-mono text-xs text-white/40",children:"PHD_RESEARCH.....[..........] 0%"})]})]})]})}const ou=[{id:"math-foundations",name:"MATH_FOUNDATIONS",index:0,desc:"Linear Algebra, Calculus, ODEs, Probability, Optimization"},{id:"robotics-foundations",name:"ROBOTICS_FOUNDATIONS",index:1,desc:"Kinematics, Dynamics, Control, Estimation, Vision"},{id:"intermediate",name:"INTERMEDIATE",index:2,desc:"Advanced Control, Underactuated Systems, Trajectory Optimization, Planning"},{id:"advanced",name:"ADVANCED",index:3,desc:"RL for Control, MPC, Legged Robots, Aerial Robotics, Manipulation"},{id:"expert",name:"EXPERT",index:4,desc:"DiffSim, Learning for Control, Contact, Humanoids, Swarm"},{id:"phd",name:"PHD_RESEARCH",index:5,desc:"Research Methods, Safety, Sim-to-Real, Frontiers"}],lu=[{id:"mod-la1-vectors",title:"VECTORS & VECTOR SPACES",description:"The geometric and algebraic foundations of linear algebra: vectors, spans, bases, subspaces, and the four fundamental subspaces.",level:"math-foundations",levelIndex:0,lessons:[{id:"la1-01",title:"Vectors: Geometry and Algebra",duration:"45 min",content:`A vector is the most fundamental object in mathematics and the building block of all robotics. Geometrically, a vector v in R^n is an arrow with both magnitude and direction. Algebraically, it is an ordered n-tuple: v = (v_1, v_2, ..., v_n).

In robotics, vectors appear everywhere: positions in 3D space, velocities, forces, torques, and joint configurations. The position of a robot end-effector is a vector p = [x, y, z]^T in R^3. The configuration of a 7-DOF arm is a vector q = [q_1, ..., q_7]^T in R^7.

Vector addition is component-wise: u + v = [u_1+v_1, u_2+v_2, u_3+v_3]^T. The dot product u dot v = sum(u_i * v_i) = ||u|| * ||v|| * cos(theta) tells us whether vectors are aligned, perpendicular, or anti-aligned. The projection of u onto v is: proj_v(u) = (u dot v / ||v||^2) * v.

The cross product u cross v (R^3 only) produces a perpendicular vector with magnitude ||u||*||v||*sin(theta). In robotics, torque is computed as tau = r cross F. The Jacobian for a revolute joint involves cross products: the linear velocity contribution of a joint is the cross product of the joint axis with the vector to the end-effector.

Key identities: For any rotation matrix R, R^T * R = I and det(R) = +1. These orthogonality constraints preserve lengths and angles under rotation.`,code:`import numpy as np

def vector_basics():
    u = np.array([1.0, 2.0, 3.0])
    v = np.array([4.0, 5.0, 6.0])

    # Dot product and angle
    dot = np.dot(u, v)
    cos_theta = dot / (np.linalg.norm(u) * np.linalg.norm(v))
    theta = np.arccos(np.clip(cos_theta, -1.0, 1.0))
    print(f"u dot v = {dot}")
    print(f"Angle = {np.degrees(theta):.2f} degrees")

    # Cross product
    cross = np.cross(u, v)
    print(f"u cross v = {cross}")
    print(f"Orthogonality check: (uxv) dot u = {np.dot(cross, u):.2e}")

    # Projection
    proj = (dot / np.dot(v, v)) * v
    print(f"Projection of u onto v: {proj}")

vector_basics()`},{id:"la1-02",title:"Vector Spaces, Spans, and Bases",duration:"50 min",content:`A vector space V over R is a set equipped with vector addition and scalar multiplication satisfying ten axioms. The key spaces in robotics are: R^n (configuration space), R^(mxn) (matrices/Jacobians), and function spaces (for optimization and control).

A linear combination of vectors v_1, ..., v_k is c_1*v_1 + ... + c_k*v_k. The span is the set of all linear combinations, forming a subspace. In robotics, the column space of the Jacobian represents all achievable end-effector velocities. If the Jacobian is full rank, this span is the entire workspace.

Linear independence means no vector can be written as a combination of others. A basis is a linearly independent spanning set. The dimension dim(V) is the number of basis vectors. Given a basis B = {b_1, ..., b_n}, every vector v can be written uniquely as v = sum(c_i * b_i). The coefficients [c_1, ..., c_n] are the coordinates with respect to B.

The four fundamental subspaces of a matrix A in R^(mxn):
1. Column space C(A): span of columns, dimension = rank(A)
2. Null space N(A): solutions to A*x = 0, dimension = n - rank(A)
3. Row space C(A^T): span of rows, dimension = rank(A)
4. Left null space N(A^T): dimension = m - rank(A)

The SVD A = U*Sigma*V^T explicitly constructs all four: first r columns of U span C(A), last m-r span N(A^T), first r columns of V span C(A^T), last n-r span N(A). The singular values tell us the strength of each dimension.`,code:`import numpy as np

def fundamental_subspaces():
    # 3x4 underdetermined matrix
    A = np.array([[1.,2.,3.,4.],[5.,6.,7.,8.],[9.,10.,11.,13.]])
    U, S, Vt = np.linalg.svd(A)
    r = np.sum(S > 1e-10)

    print(f"A: {A.shape[0]}x{A.shape[1]}, rank = {r}")
    print(f"dim C(A) = {r}, dim N(A) = {A.shape[1]-r}")
    print(f"Singular values: {S}")

    # Jacobian example
    J = np.array([[-1.5,-1.2,-0.8],[1.2,1.0,0.7]])
    r_J = np.linalg.matrix_rank(J)
    print(f"\\nJacobian rank: {r_J}/{J.shape[0]}")
    print(f"Nullity = {J.shape[1]-r_J} -> robot is redundant!")

    # Pseudoinverse
    q_dot = np.linalg.pinv(J) @ np.array([0.5, 0.3])
    print(f"Min-norm solution: {q_dot}")

fundamental_subspaces()`},{id:"la1-03",title:"The Four Fundamental Subspaces & SVD",duration:"55 min",content:`The Singular Value Decomposition (SVD) is the most important matrix factorization: A = U * Sigma * V^T where U and V are orthogonal and Sigma contains singular values sigma_1 >= sigma_2 >= ... >= sigma_r > 0.

The pseudoinverse A^+ = V * Sigma^+ * U^T gives the minimum-norm, least-squares solution to A*x = b. For robotics, the Jacobian pseudoinverse J^+ is the workhorse of inverse kinematics.

The condition number kappa(A) = sigma_max / sigma_min measures numerical sensitivity. In robotics, a large condition number of the Jacobian means the robot is near a singularity.

Matrix decompositions for efficient computation:
- LU: A = L*U for solving multiple systems
- QR: A = Q*R for stable least-squares
- Cholesky: A = L*L^T for positive definite systems (2x faster than LU)
- Schur: A = Q*T*Q^T for computing matrix exponentials

The eigendecomposition A = Q*Lambda*Q^(-1) applies to diagonalizable matrices. For symmetric matrices (inertia tensors, covariance matrices), Q is orthogonal and all eigenvalues are real. The spectral theorem guarantees this decomposition.`,code:`import numpy as np

def svd_decompositions():
    # SVD and pseudoinverse
    J = np.array([[-2*np.sin(0.5)-1.5*np.sin(0.8), -1.5*np.sin(0.8)],
                  [ 2*np.cos(0.5)+1.5*np.cos(0.8),  1.5*np.cos(0.8)]])
    U, S, Vt = np.linalg.svd(J)
    print(f"Singular values: {S}")
    print(f"Condition number: {S[0]/S[1]:.2f}")

    # Damped pseudoinverse near singularity
    J_sing = np.array([[1.,0.999],[0.,0.001]])
    lambda_d = 0.01
    U, S, Vt = np.linalg.svd(J_sing)
    S_damped = S / (S**2 + lambda_d**2)
    J_damped = Vt.T @ np.diag(S_damped) @ U[:,:2].T
    v_des = np.array([0.5, 0.3])
    print(f"\\nDamped solution norm: {np.linalg.norm(J_damped @ v_des):.4f}")
    print(f"Undamped norm: {np.linalg.norm(np.linalg.pinv(J_sing) @ v_des):.4f}")

    # Eigendecomposition for stability
    A_cl = np.array([[-3, 1], [0, -2]])
    eigs = np.linalg.eigvals(A_cl)
    print(f"\\nClosed-loop poles: {eigs}")
    print(f"All stable: {all(np.real(eigs) < 0)}")

svd_decompositions()`}],image:"/images/course_thumb_math.jpg"},{id:"mod-la2-matrices",title:"MATRICES & LINEAR TRANSFORMATIONS",description:"Matrix algebra, linear transformations, eigenvalues, eigenvectors, and the spectral theorem.",level:"math-foundations",levelIndex:0,lessons:[{id:"la2-01",title:"Matrix Algebra & Systems of Equations",duration:"50 min",content:`A matrix A in R^(mxn) represents a linear transformation. Matrix multiplication is composition of transformations: (AB)*x = A*(B*x). Crucially, AB != BA in general — the order of transformations matters in robotics.

Key matrix properties:
- Identity I: A*I = I*A = A
- Diagonal D: represents independent scaling along each axis
- Symmetric S = S^T: all eigenvalues are real, eigenvectors are orthogonal. Inertia tensors are symmetric.
- Positive definite P: x^T*P*x > 0 for all x != 0. All eigenvalues positive. Mass matrices and covariances are PD.
- Orthogonal Q: Q^T*Q = I. Preserves lengths and angles. All rotation matrices are orthogonal.

Solving A*x = b:
1. Square (m=n): x = A^(-1)*b if invertible. Use LU decomposition in practice.
2. Overdetermined (m>n): least-squares via QR or SVD.
3. Underdetermined (m<n): minimum-norm solution via pseudoinverse. Standard in redundant robotics.

det(A) is the volume scaling factor. |det(J*J^T)| is the manipulability measure — when it approaches zero, the robot is near a singularity.`,code:`import numpy as np

def matrix_algebra():
    # Matrix properties
    P = np.array([[4, 2], [2, 3]])
    eigvals = np.linalg.eigvals(P)
    print(f"Eigenvalues of P: {eigvals}")
    print(f"All positive: {all(eigvals > 0)} -> P is positive definite")

    # Least squares
    A = np.array([[1, 1], [1, 2], [1, 3], [1, 4]])
    b = np.array([6, 5, 7, 10])
    x_ls, _, _, _ = np.linalg.lstsq(A, b, rcond=None)
    print(f"\\nBest fit: y = {x_ls[1]:.2f}*x + {x_ls[0]:.2f}")

    # Non-commutativity of rotations
    R1 = np.array([[np.cos(0.3), -np.sin(0.3)], [np.sin(0.3), np.cos(0.3)]])
    R2 = np.array([[np.cos(0.5), -np.sin(0.5)], [np.sin(0.5), np.cos(0.5)]])
    print(f"\\n||R1@R2 - R2@R1|| = {np.linalg.norm(R1@R2 - R2@R1):.6f}")

matrix_algebra()`},{id:"la2-02",title:"Eigenvalues, Eigenvectors & Diagonalization",duration:"55 min",content:`An eigenvector v of A satisfies A*v = lambda*v. Eigenvalues are found from det(A - lambda*I) = 0. Key facts: trace(A) = sum of eigenvalues, det(A) = product, A is invertible iff 0 is not an eigenvalue.

For symmetric matrices, the Spectral Theorem guarantees: all eigenvalues are real, eigenvectors are orthogonal, and A = Q*Lambda*Q^T. This decouples linear dynamics: if x_dot = A*x, changing to eigenbasis gives independent equations z_dot_i = lambda_i * z_i.

In robotics, eigenvalues appear everywhere:
- Inertia tensor eigendecomposition finds principal axes of rotation
- Closed-loop eigenvalues determine stability and convergence rate
- PCA uses covariance eigendecomposition for dominant directions in data
- Modal analysis finds natural frequencies and mode shapes

The matrix exponential e^(At) = V*e^(Lambda*t)*V^(-1) solves x_dot = A*x with x(t) = e^(At)*x(0). For diagonalizable A, this is straightforward. For non-diagonalizable matrices, use the Jordan form or Padé approximation with scaling-and-squaring.`,code:`import numpy as np
from scipy.linalg import expm

def eigenvalue_analysis():
    # Inertia tensor principal axes
    I = np.array([[5., 1., 0.5], [1., 4., 0.3], [0.5, 0.3, 3.]])
    moments, axes = np.linalg.eigh(I)
    print(f"Principal moments: {moments}")
    print(f"Principal axes:\\n{axes}")

    # Stability via eigenvalues
    A_dyn = np.array([[-2, 1], [0, -3]])
    evals = np.linalg.eigvals(A_dyn)
    print(f"\\nEigenvalues: {evals}")
    print(f"Stable: {all(np.real(evals) < 0)}")

    # Matrix exponential solution
    x0 = np.array([2., 1.])
    x_t = expm(A_dyn * 1.0) @ x0
    print(f"\\nx(1) via expm: {x_t}")

    # Verify orthogonality
    print(f"Q^T Q = I: {np.allclose(axes.T @ axes, np.eye(3))}")

eigenvalue_analysis()`},{id:"la2-03",title:"SVD, Pseudoinverses & Advanced Decompositions",duration:"60 min",content:`Every matrix A = U*Sigma*V^T. The pseudoinverse A^+ = V*Sigma^+*U^T gives the minimum-norm least-squares solution. For full-rank tall: A^+ = (A^T*A)^(-1)*A^T. For full-rank wide: A^+ = A^T*(A*A^T)^(-1).

In robotics, the damped least-squares (Levenberg-Marquardt) avoids singularities: q_dot = J^T*(J*J^T + lambda^2*I)^(-1)*v. This trades off tracking accuracy for bounded joint velocities.

Other decompositions:
- LU: for efficient multi-system solving
- QR: numerically stable least-squares
- Cholesky: A = L*L^T for PD matrices, 2x faster than LU
- Schur: for computing matrix exponentials

The Kronecker product and vectorization are essential for multi-dimensional systems and tensor operations in advanced control and machine learning.`,code:`import numpy as np

def advanced_decompositions():
    # Pseudoinverse comparison
    J = np.array([[-1.5, -1.2, -0.8], [1.2, 1.0, 0.7]])
    J_pinv = np.linalg.pinv(J)
    v_des = np.array([0.5, 0.3])
    q_dot = J_pinv @ v_des
    print(f"Min-norm solution: {q_dot}")
    print(f"Verification: {J @ q_dot}")

    # Cholesky for fast solves
    M = np.array([[4., 2., 1.], [2., 5., 3.], [1., 3., 6.]])
    L = np.linalg.cholesky(M)
    print(f"\\nCholesky verifies: {np.allclose(L @ L.T, M)}")

    # Damped pseudoinverse
    lambda_d = 0.1
    J_damped = J.T @ np.linalg.inv(J @ J.T + lambda_d**2 * np.eye(2))
    print(f"\\nDamped ||q_dot||: {np.linalg.norm(J_damped @ v_des):.4f}")
    print(f"Undamped ||q_dot||: {np.linalg.norm(q_dot):.4f}")

advanced_decompositions()`}],image:"/images/course_thumb_02.jpg"},{id:"mod-calc-multivariable",title:"MULTIVARIABLE CALCULUS",description:"Gradients, Jacobians, Hessians, Taylor series, and vector calculus for robotics.",level:"math-foundations",levelIndex:0,lessons:[{id:"calc-01",title:"Gradients, Jacobians & Chain Rule",duration:"50 min",content:`For f: R^n -> R, the gradient nabla_f = [partial_f/partial_x_1, ..., partial_f/partial_x_n]^T points in the direction of steepest ascent. For f: R^n -> R^m, the Jacobian J_ij = partial_f_i/partial_x_j maps input perturbations to output perturbations.

The chain rule for compositions: d(f(g(x)))/dx = J_f(g(x)) * J_g(x). This is matrix multiplication of Jacobians — the foundation of backpropagation in neural networks.

The Hessian H_ij = partial^2_f/partial_x_i*partial_x_j describes local curvature. At a critical point (nabla_f = 0): H positive definite -> local minimum, negative definite -> local maximum, indefinite -> saddle point.

Taylor's theorem: f(x+delta) ~ f(x) + nabla_f^T*delta + (1/2)*delta^T*H*delta. This quadratic approximation underlies Newton's method: delta = -H^(-1)*nabla_f. In robotics, this is used in trajectory optimization (DDP, iLQR).`,code:`import numpy as np

def multivariable_calculus():
    # Jacobian of forward kinematics
    def fk(q):
        L1, L2 = 2.0, 1.5
        return np.array([L1*np.cos(q[0])+L2*np.cos(q[0]+q[1]),
                         L1*np.sin(q[0])+L2*np.sin(q[0]+q[1])])

    def jacobian(q, eps=1e-6):
        J = np.zeros((2, 2))
        for j in range(2):
            qp = q.copy(); qp[j] += eps
            J[:, j] = (fk(qp) - fk(q)) / eps
        return J

    q = np.array([0.5, 0.8])
    J = jacobian(q)
    J_analytical = np.array([[-2*np.sin(q[0])-1.5*np.sin(q[0]+q[1]), -1.5*np.sin(q[0]+q[1])],
                             [ 2*np.cos(q[0])+1.5*np.cos(q[0]+q[1]),  1.5*np.cos(q[0]+q[1])]])
    print(f"Numerical Jacobian:\\n{J}")
    print(f"Analytical Jacobian:\\n{J_analytical}")
    print(f"Error: {np.linalg.norm(J - J_analytical):.2e}")

    # Newton's method
    def grad_f(x): return np.array([2*x[0] + 3*x[1], 4*x[1] + 3*x[0]])
    H = np.array([[2, 3], [3, 4]])
    x = np.array([3., -1.])
    for i in range(5):
        x = x - np.linalg.solve(H, grad_f(x))
        print(f"Step {i+1}: x = {x}, f = {x[0]**2 + 2*x[1]**2 + 3*x[0]*x[1]:.6f}")

multivariable_calculus()`},{id:"calc-02",title:"Vector Calculus & Optimization Foundations",duration:"55 min",content:`Three fundamental operators: divergence (nabla dot F) measures spreading, curl (nabla cross F) measures rotation, and the Laplacian (nabla^2 f) appears in heat/wave equations and potential field navigation.

Convex functions satisfy f(t*x + (1-t)*y) <= t*f(x) + (1-t)*f(y). Equivalently, the Hessian is PSD everywhere. For convex problems, any local minimum is global.

Convex optimization problems:
- LP: minimize c^T*x subject to A*x <= b
- QP: minimize (1/2)*x^T*Q*x + c^T*x with Q >= 0. Used in MPC.
- SDP: minimize C dot X subject to X >= 0. Used for Lyapunov synthesis.

The KKT conditions (stationarity, primal feasibility, dual feasibility, complementary slackness) are necessary and sufficient for convex problems. They form the basis of interior-point methods in solvers like OSQP and Mosek.`,code:`import numpy as np
from scipy.optimize import linprog

def optimization_foundations():
    # LP
    c = [-1, -1]
    result = linprog(c, A_ub=[[1,2],[1,0],[0,1]], b_ub=[4,3,2],
                     bounds=[(0,None),(0,None)], method='highs')
    print(f"LP optimal: x = {result.x}, profit = {-result.fun:.2f}")

    # QP trajectory smoothing
    n = 20
    waypoints = np.linspace(0, 10, n) + np.random.normal(0, 0.5, n)
    D = np.diff(np.eye(n), axis=0)
    Q_smooth = np.eye(n) + 1.0 * D.T @ D
    x_smooth = np.linalg.solve(Q_smooth, waypoints)
    print(f"\\nSmoothing: var reduced from {np.var(waypoints):.3f} to {np.var(x_smooth):.3f}")

optimization_foundations()`}],image:"/images/course_thumb_math.jpg"},{id:"mod-ode-basics",title:"ORDINARY DIFFERENTIAL EQUATIONS",description:"ODEs, stability theory, phase portraits, and the mathematical language of dynamical systems.",level:"math-foundations",levelIndex:0,lessons:[{id:"ode-01",title:"First and Second-Order ODEs",duration:"50 min",content:`ODEs describe how quantities change: x_dot = f(x, t). In robotics, ODEs govern everything: arm motion, quadrotor flight, spring oscillation.

The second-order linear ODE m*x_ddot + c*x_dot + k*x = F(t) is the damped driven harmonic oscillator — the most important ODE in mechanics. The characteristic equation gives roots that determine behavior:

1. Overdamped (c^2 > 4mk): two real roots, no oscillation
2. Critically damped (c^2 = 4mk): fastest return without oscillation
3. Underdamped (c^2 < 4mk): complex roots, oscillatory decay with damping ratio zeta = c/(2*sqrt(mk))

State-space converts nth-order ODEs to n first-order ODEs. For the oscillator, define x1 = x, x2 = x_dot, giving x_dot = A*x + B*u where A = [[0, 1], [-k/m, -c/m]], B = [0, 1/m]^T. This is the foundation of modern control theory.`,code:`import numpy as np
from scipy.integrate import solve_ivp

def ode_analysis():
    m, c, k = 1.0, 0.5, 4.0
    zeta = c / (2*np.sqrt(m*k))
    omega = np.sqrt(k/m)
    omega_d = omega * np.sqrt(1 - zeta**2)
    print(f"zeta = {zeta:.3f}, omega = {omega:.3f}, omega_d = {omega_d:.3f}")
    print(f"{'Underdamped' if zeta < 1 else 'Overdamped'}")

    def dynamics(t, x):
        return [x[1], -(k/m)*x[0] - (c/m)*x[1]]

    sol = solve_ivp(dynamics, [0, 10], [1.0, 0.0], t_eval=np.linspace(0, 10, 500))

    # Analytical solution
    t = sol.t
    c1, c2 = 1.0, (zeta*omega*1.0)/omega_d
    x_analytical = np.exp(-zeta*omega*t)*(c1*np.cos(omega_d*t) + c2*np.sin(omega_d*t))
    print(f"Max numerical error: {np.max(np.abs(sol.y[0] - x_analytical)):.2e}")

ode_analysis()`},{id:"ode-02",title:"Linear Systems & Stability Theory",duration:"55 min",content:`For x_dot = A*x, the solution is x(t) = e^(At)*x(0). Stability is determined by eigenvalues of A: asymptotically stable if Re(lambda_i) < 0 for all i, unstable if any Re(lambda_i) > 0.

2D phase portraits:
- Real, both negative: stable node
- Real, opposite signs: saddle (unstable)
- Complex, negative real part: stable spiral
- Purely imaginary: center (Lyapunov stable)

The Hartman-Grobman theorem: near a hyperbolic equilibrium (no eigenvalues with zero real part), the nonlinear system is topologically conjugate to its linearization. This means we analyze local behavior by linearizing.

Lyapunov's direct method: if V(x) is positive definite with V_dot(x) <= 0, the origin is stable. If V_dot < 0 strictly, it's asymptotically stable. For mechanical systems, total energy often serves as a Lyapunov candidate.

LaSalle's Invariance Principle: if V_dot <= 0, trajectories converge to the largest invariant set in {x : V_dot(x) = 0}. This handles cases where V_dot = 0 on a set.`,code:`import numpy as np
from scipy.linalg import solve_continuous_are, expm

def stability_theory():
    # Lyapunov equation
    A = np.array([[-2., 1.], [1., -3.]])
    Q = np.eye(2)
    P = solve_continuous_are(A, np.zeros((2,1)), Q, np.eye(1))
    print(f"P = \\n{P}")

    # Verify
    check = A.T @ P + P @ A
    print(f"A^T P + PA (should be ~-Q):\\n{check}")

    # Test at a point
    x_test = np.array([1., -0.5])
    V = x_test.T @ P @ x_test
    V_dot = x_test.T @ (A.T @ P + P @ A) @ x_test
    print(f"\\nV(x) = {V:.4f}, V_dot(x) = {V_dot:.4f} (confirms stability)")

    # Different stability types
    systems = {
        'Stable Node': [[-2,0],[0,-1]], 'Saddle': [[1,0],[0,-1]],
        'Stable Spiral': [[-1,2],[-2,-1]], 'Center': [[0,1],[-1,0]]
    }
    for name, M in systems.items():
        e = np.linalg.eigvals(np.array(M, dtype=float))
        print(f"{name:15s}: {np.round(e, 2)}")

stability_theory()`},{id:"ode-03",title:"Numerical Integration Methods",duration:"50 min",content:`Euler's method: x_{n+1} = x_n + h*f(x_n, t_n). First-order accurate, often unstable for stiff systems.

RK4 (Runge-Kutta 4th order): k1 = f(x_n), k2 = f(x_n + h/2*k1), k3 = f(x_n + h/2*k2), k4 = f(x_n + h*k3), then x_{n+1} = x_n + h/6*(k1 + 2*k2 + 2*k3 + k4). Fourth-order accurate — halving step size reduces error by 16x.

Implicit Backward Euler: x_{n+1} = x_n + h*f(x_{n+1}). Unconditionally stable for many systems but requires solving nonlinear equations.

In robotics simulation:
1. Stiff systems need implicit or semi-implicit methods
2. Explicit methods add energy over time (simulation 'heats up'). Symplectic integrators preserve energy for Hamiltonian systems.
3. Hard constraints require DAE solvers with Baumgarte stabilization

Modern engines like MuJoCo use implicit integration with specialized contact solvers for real-time performance.`,code:`import numpy as np

def numerical_integration():
    lam = -10.0
    def f(x): return lam * x
    x0, T = 1.0, 1.0

    print(f"{'N':>5} {'h':>8} {'Euler':>10} {'RK4':>10} {'Back Euler':>10} {'Exact':>10}")
    for N in [5, 10, 20, 100]:
        h = T / N
        # Euler
        x_e = x0
        for _ in range(N): x_e += h * f(x_e)
        # RK4
        x_r = x0
        for _ in range(N):
            k1, k2, k3, k4 = f(x_r), f(x_r+h/2*k1), f(x_r+h/2*k2), f(x_r+h*k3)
            x_r += h/6*(k1+2*k2+2*k3+k4)
        # Backward Euler
        x_b = x0
        for _ in range(N): x_b = x_b / (1 - h * lam)
        exact = x0 * np.exp(lam * T)
        print(f"{N:>5} {h:>8.4f} {x_e:>10.6f} {x_r:>10.8f} {x_b:>10.8f} {exact:>10.8f}")

    # Energy conservation test
    print("\\n--- Energy Conservation ---")
    omega, h, N = 1.0, 0.01, 1000
    E = lambda x, v: 0.5*(v**2 + omega**2*x**2)
    E0 = E(1.0, 0.0)
    # Symplectic Euler
    x, v = 1.0, 0.0
    for _ in range(N):
        v -= h * omega**2 * x
        x += h * v
    print(f"Symplectic: E/E0 = {E(x,v)/E0:.6f} (should be ~1.0)")
    # Explicit Euler
    x, v = 1.0, 0.0
    for _ in range(N):
        x, v = x + h*v, v - h*omega**2*x
    print(f"Explicit: E/E0 = {E(x,v)/E0:.6f} (energy grows!)")

numerical_integration()`}],image:"/images/course_thumb_04.jpg"},{id:"mod-prob-basics",title:"PROBABILITY & RANDOM VARIABLES",description:"Probability theory, random variables, distributions, Bayes rule, and the foundation of state estimation.",level:"math-foundations",levelIndex:0,lessons:[{id:"prob-01",title:"Probability, Bayes Rule & Information Theory",duration:"55 min",content:`Probability provides the framework for reasoning under uncertainty — essential since all sensors are noisy and models are approximate.

Key distributions:
- Gaussian: p(x) = (2*pi*sigma^2)^(-1/2)*exp(-(x-mu)^2/(2*sigma^2)). Closed under linear transformations.
- Multivariate Gaussian: p(x) = (2*pi)^(-n/2)*|Sigma|^(-1/2)*exp(-0.5*(x-mu)^T*Sigma^(-1)*(x-mu))

Bayes' rule: P(X|Z) = P(Z|X)*P(X)/P(Z). Prior P(X), likelihood P(Z|X), posterior P(X|Z). This is the foundation of all state estimation.

Information theory measures:
- Entropy H(X) = -integral p(x)*log(p(x)) dx. Gaussian has max entropy for fixed mean/variance.
- KL divergence D_KL(p||q) = integral p(x)*log(p(x)/q(x)) dx. Measures distribution difference.
- Mutual information I(X;Y) = H(X) - H(X|Y). Used in active perception.

The Kalman filter is exactly Bayes' rule for linear-Gaussian systems.`,code:`import numpy as np
from scipy.stats import multivariate_normal

def probability_theory():
    mu = np.array([1., 2.])
    Sigma = np.array([[2., 0.5], [0.5, 1.]])
    rv = multivariate_normal(mean=mu, cov=Sigma)
    print(f"PDF at origin: {rv.pdf(np.array([0., 0.])):.6f}")

    # Bayesian update (scalar)
    prior_mu, prior_sig = 0.0, 2.0
    likelihood_sig = 1.0
    z = 1.5
    post_sig = np.sqrt(1/(1/prior_sig**2 + 1/likelihood_sig**2))
    post_mu = post_sig**2 * (prior_mu/prior_sig**2 + z/likelihood_sig**2)
    print(f"\\nPrior: N({prior_mu}, {prior_sig}^2)")
    print(f"Posterior: N({post_mu:.4f}, {post_sig:.4f}^2)")
    print(f"Uncertainty reduced: {prior_sig:.2f} -> {post_sig:.2f}")

probability_theory()`},{id:"prob-02",title:"Estimation, Filtering & the Kalman Filter",duration:"60 min",content:`State estimation determines internal state from noisy sensors. MLE finds x maximizing P(Z|x). MAP adds a prior: x_MAP = argmin ||Z-h(x)||^2_R + ||x-x_prior||^2_P.

The Kalman Filter for linear-Gaussian systems x_{k+1} = A*x_k + B*u_k + w_k (w~N(0,Q)), z_k = H*x_k + v_k (v~N(0,R)):

Prediction: x_bar = A*x + B*u, P_bar = A*P*A^T + Q
Update: K = P_bar*H^T*(H*P_bar*H^T + R)^(-1), x = x_bar + K*(z-H*x_bar), P = (I-K*H)*P_bar

The Kalman gain K balances prediction uncertainty against measurement uncertainty. Small R (accurate sensors) -> large K -> trust measurements more.

EKF linearizes nonlinear systems at each step using Jacobians. UKF uses sigma points for better uncertainty propagation. Particle filters represent arbitrary distributions with weighted samples.`,code:`import numpy as np

def kalman_filter():
    dt = 0.1
    A = np.array([[1, dt], [0, 1]])
    H = np.array([[1, 0]])
    Q = np.array([[0.01, 0], [0, 0.001]])
    R = np.array([[0.5]])

    # True trajectory and measurements
    true_pos = np.cumsum(np.ones(100) * 1.0 * dt) + np.cumsum(np.random.normal(0, 0.01, 100))
    measurements = true_pos + np.random.normal(0, np.sqrt(R[0,0]), 100)

    x, P = np.array([0., 0.]), np.eye(2) * 10
    est_pos = []
    for z in measurements:
        x_pred = A @ x
        P_pred = A @ P @ A.T + Q
        S = H @ P_pred @ H.T + R
        K = P_pred @ H.T @ np.linalg.inv(S)
        x = x_pred + K.flatten() * (z - H @ x_pred)[0]
        P = (np.eye(2) - K @ H) @ P_pred
        est_pos.append(x[0])

    rmse_meas = np.sqrt(np.mean((measurements - true_pos)**2))
    rmse_kf = np.sqrt(np.mean((np.array(est_pos) - true_pos)**2))
    print(f"Raw measurement RMSE: {rmse_meas:.4f}")
    print(f"Kalman filter RMSE: {rmse_kf:.4f}")
    print(f"Improvement: {100*(1 - rmse_kf/rmse_meas):.1f}%")

kalman_filter()`}],image:"/images/course_thumb_04.jpg"},{id:"mod-opt-convex",title:"CONVEX OPTIMIZATION",description:"Convex sets, convex functions, LP, QP, SDP, duality, and the KKT conditions.",level:"math-foundations",levelIndex:0,lessons:[{id:"opt-01",title:"Convex Sets & Convex Functions",duration:"50 min",content:`A set C is convex if the line segment between any two points in C is entirely in C. A function f is convex if f(t*x+(1-t)*y) <= t*f(x)+(1-t)*f(y). For twice-differentiable f, convexity is equivalent to the Hessian being positive semi-definite everywhere.

For convex optimization problems, any local minimum is global. This makes them tractable with polynomial-time algorithms.

First-order condition: f(y) >= f(x) + nabla_f(x)^T*(y-x). The linear approximation is a global underestimator. Jensen's inequality: f(E[X]) <= E[f(X)].

Important convex functions: affine, quadratic with PSD matrix, norms, negative log-determinant. The positive semidefinite cone is convex — this is the domain of semidefinite programming used for Lyapunov synthesis and grasp optimization.`,code:`import numpy as np
from scipy.optimize import linprog

def convex_optimization():
    # Check convexity via Hessian
    H = np.array([[2, 0], [0, 4]])  # f(x,y) = x^2 + 2y^2
    print(f"Hessian eigenvalues: {np.linalg.eigvals(H)}")
    print(f"Convex: {all(np.linalg.eigvals(H) >= 0)}")

    # LP
    result = linprog([-1, -1], A_ub=[[1, 2], [1, 0], [0, 1]], b_ub=[4, 3, 2],
                     bounds=[(0, None), (0, None)], method='highs')
    print(f"\\nLP: x = {result.x}, max profit = {-result.fun:.2f}")

convex_optimization()`},{id:"opt-02",title:"Linear, Quadratic & Semidefinite Programming",duration:"60 min",content:`LP minimizes c^T*x subject to A*x <= b. The optimum is at a vertex of the feasible polyhedron. Solved via simplex or interior-point methods.

QP minimizes (1/2)*x^T*Q*x + c^T*x subject to linear constraints with Q >= 0. Used in MPC, damped inverse kinematics, and contact force optimization.

SDP minimizes a linear function subject to a matrix being PSD. Used for: finding Lyapunov functions (find P > 0 such that A^T*P + P*A < 0), robust control, and grasp force optimization.

Duality: Every primal has a dual. Strong duality: if either has finite optimum, they are equal. The KKT conditions (stationarity, primal/dual feasibility, complementary slackness) are necessary and sufficient for convex problems.

Modern solvers (OSQP, ECOS, Mosek, Gurobi) enable real-time MPC on robots through operator splitting and interior-point methods.`,code:`import numpy as np

def sdp_lyapunov():
    # Find Lyapunov function via SDP concept
    A = np.array([[-2., 1.], [1., -3.]])
    Q = np.eye(2)
    from scipy.linalg import solve_continuous_are
    P = solve_continuous_are(A, np.zeros((2, 1)), Q, np.eye(1))
    print(f"Lyapunov matrix P:\\n{P}")
    print(f"P is PD: {all(np.linalg.eigvals(P) > 0)}")

    # Verify
    check = A.T @ P + P @ A
    print(f"A^T P + PA:\\n{check}")
    print(f"Should equal -Q:\\n{-Q}")

sdp_lyapunov()`}],image:"/images/course_thumb_02.jpg"},{id:"mod-kin-fwd",title:"FORWARD KINEMATICS",description:"Coordinate frames, homogeneous transformations, DH parameters, and the kinematic chain.",level:"robotics-foundations",levelIndex:1,lessons:[{id:"kin-01",title:"Coordinate Frames & Homogeneous Transformations",duration:"50 min",content:"A point p in frame A is written as ^A*p. For frame B rotated by R and translated by t relative to A: ^A*p = R*^B*p + t. Homogeneous coordinates embed 3D into 4D: [x,y,z,1]^T, making transformations 4x4 matrix multiplications. T_AB = [[R,t],[0,0,0,1]]. Composition: T_AC = T_AB * T_BC. Rotation matrices in SO(3) satisfy R^T*R=I, det(R)=+1. Parameterizations: axis-angle (Rodrigues), Euler angles (suffer gimbal lock), quaternions (preferred: no singularities, efficient composition, easy slerp interpolation). SE(3) is the group of rigid body transformations, a Lie group with Lie algebra se(3) of twists.",code:`import numpy as np
def kinematics():
    def Rx(t): return np.array([[1,0,0],[0,np.cos(t),-np.sin(t)],[0,np.sin(t),np.cos(t)]])
    def T(R,t): T=np.eye(4); T[:3,:3]=R; T[:3,3]=t; return T
    T_01=T(Rz(np.pi/4),[1,0,0]); T_12=T(Ry(np.pi/6),[0,2,0])
    p_2=np.array([1,1,1,1]); p_0=T_01@T_12@p_2
    print(f'Point in frame 0: {p_0[:3]}')
    print(f'R^T R = I: {np.allclose(T_01[:3,:3].T@T_01[:3,:3],np.eye(3))}')
kinematics()`},{id:"kin-02",title:"Denavit-Hartenberg Parameters",duration:"55 min",content:"DH convention assigns 4 parameters per joint: a_i (link length), alpha_i (link twist), d_i (link offset), theta_i (joint angle). The transformation ^{i-1}T_i combines rotations and translations about z and x axes. For revolute joints theta_i varies; for prismatic d_i varies. Forward kinematics: ^0*T_n = product of all link transforms. The PoE formula T(theta) = exp([S_1]*theta_1)*...*exp([S_n]*theta_n)*M provides an alternative using matrix exponentials of twists, avoiding frame assignment ambiguities and simplifying Jacobian computation. This is the default in modern software like Drake.",code:`import numpy as np
def dh_kinematics():
    def dh(t,d,a,al): ct,st,ca,sa=np.cos(t),np.sin(t),np.cos(al),np.sin(al); return np.array([[ct,-st*ca,st*sa,a*ct],[st,ct*ca,-ct*sa,a*st],[0,sa,ca,d],[0,0,0,1]])
    L1,L2=2.0,1.5
    q=[np.pi/4,np.pi/6]
    T=dh(q[0],0,L1,0)@dh(q[1],0,L2,0)
    print(f'End-effector: {T[:3,3]}')
    x_a=L1*np.cos(q[0])+L2*np.cos(q[0]+q[1])
    y_a=L1*np.sin(q[0])+L2*np.sin(q[0]+q[1])
    print(f'Analytical: [{x_a:.4f},{y_a:.4f}]')
dh_kinematics()`},{id:"kin-03",title:"The Jacobian: Velocity Kinematics",duration:"60 min",content:"The Jacobian J(q) = partial_f/partial_q relates joint velocities to end-effector velocities: v_ee = J(q)*q_dot. For revolute joints: J_i = [z_i cross (p_ee - p_i), z_i]^T. For prismatic: J_i = [z_i, 0]^T. Applications: (1) Inverse velocity kinematics: q_dot = J^+*v, (2) Force mapping: tau = J^T*F_ee, (3) Singularity analysis via SVD singular values, (4) Redundancy resolution: q_dot = J^+*v + (I-J^+*J)*q_dot_null for secondary objectives. The manipulability measure w = sqrt(det(J*J^T)) approaches zero at singularities. Damped least-squares (Levenberg-Marquardt) avoids velocity explosions near singularities: q_dot = J^T*(J*J^T+lambda^2*I)^(-1)*v.",code:`import numpy as np
def jacobian_analysis():
    L1,L2,L3=2.0,1.5,1.0
    def J(q): c1,s1,c12,s12,c123,s123=np.cos(q[0]),np.sin(q[0]),np.cos(q[0]+q[1]),np.sin(q[0]+q[1]),np.cos(q[0]+q[1]+q[2]),np.sin(q[0]+q[1]+q[2]); return np.array([[-L1*s1-L2*s12-L3*s123,-L2*s12-L3*s123,-L3*s123],[L1*c1+L2*c12+L3*c123,L2*c12+L3*c123,L3*c123]])
    q=[0.5,0.3,0.2]; Jm=J(q); U,S,Vt=np.linalg.svd(Jm)
    print(f'Singular values: {S}')
    print(f'Manipulability: {np.sqrt(np.linalg.det(Jm@Jm.T)):.4f}')
    q_dot=np.linalg.pinv(Jm)@[0.5,0.3]
    print(f'Min-norm q_dot: {q_dot}')
    print(f'Verification: {Jm@q_dot}')
jacobian_analysis()`},{id:"kin-04",title:"Inverse Kinematics & Numerical Methods",duration:"55 min",content:"IK finds joint angles for desired end-effector poses. Analytical solutions exist for 6-DOF arms with spherical wrists. Numerical methods: (1) Jacobian pseudoinverse: q_{k+1} = q_k + alpha*J^+*(p_des - f(q_k)), (2) Jacobian transpose (steepest descent), (3) Damped least-squares for robustness, (4) Cyclic Coordinate Descent (CCD): optimize one joint at a time, simple and fast, (5) Optimization-based: minimize ||f(q)-p_des||^2 + lambda*||q-q_nom||^2 subject to joint limits. For orientation, handle SO(3) properly via quaternion error metrics or operate in Lie algebra so(3) with the exponential map. Modern frameworks combine analytical speed with numerical generality.",code:`import numpy as np
def inverse_kinematics():
    L1,L2=2.0,1.5
    def fk(q): return np.array([L1*np.cos(q[0])+L2*np.cos(q[0]+q[1]),L1*np.sin(q[0])+L2*np.sin(q[0]+q[1])])
    def J(q): return np.array([[-L1*np.sin(q[0])-L2*np.sin(q[0]+q[1]),-L2*np.sin(q[0]+q[1])],[L1*np.cos(q[0])+L2*np.cos(q[0]+q[1]),L2*np.cos(q[0]+q[1])]])
    p_des=[2.5,1.5]; q=np.array([0.1,0.1])
    for i in range(100):
        e=p_des-fk(q)
        if np.linalg.norm(e)<1e-6: break
        q+=0.5*np.linalg.pinv(J(q))@e
    print(f'Solution: q={q}, achieved={fk(q)}, err={np.linalg.norm(p_des-fk(q)):.8f}')
    # Two analytical solutions
    d=np.linalg.norm(p_des); c2=(d**2-L1**2-L2**2)/(2*L1*L2)
    for name,q2 in [('Elbow down',np.arccos(np.clip(c2,-1,1))),('Elbow up',-np.arccos(np.clip(c2,-1,1)))]:
        q1=np.arctan2(p_des[1],p_des[0])-np.arctan2(L2*np.sin(q2),L1+L2*np.cos(q2))
        print(f'{name}: q=[{q1:.4f},{q2:.4f}]')
inverse_kinematics()`}],image:"/images/course_thumb_01.jpg"},{id:"mod-dyn-lagrangian",title:"RIGID-BODY DYNAMICS",description:"Euler-Lagrange equations, Newton-Euler formulation, inertia tensors, and constrained dynamics.",level:"robotics-foundations",levelIndex:1,lessons:[{id:"dyn-01",title:"The Euler-Lagrange Equations",duration:"60 min",content:"The Lagrangian L = T - V (kinetic minus potential energy). The Euler-Lagrange equations: d/dt(partial_L/partial_q_dot_i) - partial_L/partial_q_i = tau_i. For serial arms: T = 0.5*q_dot^T*M(q)*q_dot. This yields M(q)*q_ddot + C(q,q_dot)*q_dot + G(q) = tau. M(q) is the symmetric PD mass matrix. C contains Coriolis and centrifugal terms computed from Christoffel symbols: C_ij = sum_k c_ijk*q_dot_k where c_ijk = 0.5*(partial_M_ij/partial_q_k + partial_M_ik/partial_q_j - partial_M_jk/partial_q_i). Key property: M_dot - 2*C is skew-symmetric, so q_dot^T*(M_dot-2*C)*q_dot = 0 (passivity). For a 2-link arm, the mass matrix elements show dynamic coupling between joints.",code:`import numpy as np
def euler_lagrange():
    m1,m2,L1,L2,g=1.0,0.8,1.0,0.8,9.81
    def M(q): c2=np.cos(q[1]); M11=m1*L1**2+m2*(L1**2+L2**2+2*L1*L2*c2); M12=m2*(L2**2+L1*L2*c2); return np.array([[M11,M12],[M12,m2*L2**2]])
    def C(q,qd): s2=np.sin(q[1]); h=-m2*L1*L2*s2; return np.array([[h*qd[1],h*(qd[0]+qd[1])],[-h*qd[0],0]])
    def G(q): G1=(m1*L1+m2*L1)*g*np.sin(q[0])+m2*L2*g*np.sin(q[0]+q[1]); return np.array([G1,m2*L2*g*np.sin(q[0]+q[1])])
    q,qd,tau=[0.5,0.3],[0.2,0.1],[2.0,1.0]
    qdd=np.linalg.solve(M(q),tau-C(q,qd)@qd-G(q))
    print(f'Mass matrix:\\n{M(q)}')
    print(f'Eigenvalues of M: {np.linalg.eigvals(M(q))}')
    print(f'q_ddot = {qdd}')
euler_lagrange()`},{id:"dyn-02",title:"Newton-Euler & Recursive Algorithms",duration:"55 min",content:"RNEA computes joint torques for a given trajectory in O(n) time via two passes: forward (compute velocities and accelerations from base to tip) and backward (compute forces and torques from tip to base). The Articulated Body Algorithm (ABA) solves forward dynamics in O(n) by propagating articulated-body inertias. The Composite Rigid Body Algorithm (CRBA) computes the mass matrix in O(n^2). For a 7-DOF arm, RNEA takes ~100 microseconds, enabling 1kHz real-time control. Modern implementations in Pinocchio and MuJoCo use code generation for sub-microsecond performance.",code:`import numpy as np
def recursive_dynamics():
    m1,m2,L1,L2,g=1.0,0.8,1.0,0.8,9.81
    def rnea(q,qd,qdd):
        c1,s1,c2,s2=np.cos(q[0]),np.sin(q[0]),np.cos(q[1]),np.sin(q[1])
        a1=np.array([-L1/2*(c1*qd[0]**2+s1*qdd[0]),L1/2*(-s1*qd[0]**2+c1*qdd[0])])+np.array([0,-g])
        c12,s12=np.cos(q[0]+q[1]),np.sin(q[0]+q[1])
        a2=np.array([-L1*(c1*qd[0]**2+s1*qdd[0])-L2/2*(c12*(qd[0]+qd[1])**2+s12*(qdd[0]+qdd[1])),L1*(-s1*qd[0]**2+c1*qdd[0])+L2/2*(-s12*(qd[0]+qd[1])**2+c12*(qdd[0]+qdd[1]))])+np.array([0,-g])
        tau2=m2*np.cross([L2/2*c12,L2/2*s12,0],[a2[0],a2[1],0])[2]+m2*L2**2/3*(qdd[0]+qdd[1])
        tau1=tau2+m1*np.cross([L1/2*c1,L1/2*s1,0],[a1[0],a1[1],0])[2]+m2*np.cross([L1*c1,L1*s1,0],[a2[0],a2[1],0])[2]+m1*L1**2/3*qdd[0]
        return np.array([tau1,tau2])
    tau=rnea([0.5,0.3],[0.2,0.1],[0.5,0.3])
    print(f'RNEA torques: {tau}')
    for n in [3,7,12,20]:
        ops_r,ops_e=130*n-24,n**3+100*n**2
        print(f'n={n:2d}: RNEA ~{ops_r:5d} ops, Explicit ~{ops_e:6d} ops, {ops_e/ops_r:.1f}x speedup')
recursive_dynamics()`}],image:"/images/course_thumb_03.jpg"},{id:"mod-ctrl-classical",title:"CLASSICAL CONTROL THEORY",description:"PID control, state-space methods, pole placement, and the Linear Quadratic Regulator.",level:"robotics-foundations",levelIndex:1,lessons:[{id:"ctrl-01",title:"PID Control & Digital Implementation",duration:"50 min",content:"PID: u(t) = K_p*e(t) + K_i*integral(e)dt + K_d*de/dt. P pushes toward setpoint, I eliminates steady-state error, D dampens oscillations. Digital form: u_k = K_p*e_k + K_i*T_s*sum(e_j) + K_d*(e_k-e_{k-1})/T_s. Practical additions: anti-windup (stop integrating when saturated), derivative filtering (K_d*s/(tau_f*s+1)), setpoint weighting (derivative on measurement only). For second-order systems with PID, the characteristic equation is m*s^3 + (c+K_d)*s^2 + (k+K_p)*s + K_i = 0. Ziegler-Nichols tuning: find K_u (ultimate gain), then K_p=0.6*K_u, K_i=2*K_p/T_u, K_d=K_p*T_u/8.",code:`import numpy as np
def pid_control():
    m,c,k,dt,T=1.0,0.5,2.0,0.01,10.0; N=int(T/dt)
    Kp,Ki,Kd=8.0,2.0,1.5
    x,xd,int_e,e_p,r=0.0,0.0,0.0,0.0,np.zeros(N); r[int(1/dt):]=1.0
    x_hist=[]
    for i in range(N):
        e=r[i]-x; int_e+=e*dt; d=(e-e_p)/dt
        u=Kp*e+Ki*int_e+Kd*d
        u=np.clip(u,-5,5)
        if abs(u)>=5: int_e-=e*dt
        e_p=e; xdd=(u-c*xd-k*x)/m; xd+=xdd*dt; x+=xd*dt
        x_hist.append(x)
    x_hist=np.array(x_hist)
    st=np.where(np.abs(x_hist-1)<0.02)[0][0]*dt if len(np.where(np.abs(x_hist-1)<0.02)[0])>0 else T
    print(f'Settling: {st:.2f}s, Overshoot: {(np.max(x_hist)-1)*100:.1f}%')
pid_control()`},{id:"ctrl-02",title:"State-Space Control & Pole Placement",duration:"55 min",content:"State-space: x_dot = A*x + B*u. Controllability matrix C = [B, A*B, ..., A^(n-1)*B]. The system is controllable iff rank(C) = n. State feedback u = -K*x places closed-loop poles at desired locations. Ackermann formula for single-input: K = [0,...,0,1]*C^(-1)*phi(A) where phi is the desired characteristic polynomial. Observer: x_hat_dot = A*x_hat + B*u + L*(y - C*x_hat). The Separation Principle: controller and observer can be designed independently. Combined poles are union of eigenvalues of (A-BK) and (A-LC). For the mass-spring-damper, the state is [position, velocity]^T and A = [[0,1],[-k/m,-c/m]].",code:`import numpy as np
from scipy.signal import place_poles
def state_space():
    A=np.array([[-1,2],[-1,-3]],dtype=float); x0=np.array([2.,1.])
    x_t=np.linalg.expm(A*1.0)@x0
    print(f'x(1) via expm: {x_t}')
    zeta,wn=0.7,3.0
    dp=np.roots([1,2*zeta*wn,wn**2])
    K=place_poles(A,np.array([[1],[0]]),dp).gain_matrix
    print(f'K={K.flatten()}, CL poles={np.linalg.eigvals(A-np.array([[1],[0]])@K)}')
state_space()`},{id:"ctrl-03",title:"Linear Quadratic Regulator (LQR)",duration:"60 min",content:"LQR minimizes J = integral(x^T*Q*x + u^T*R*u)dt. The optimal controller is u = -K*x where K = R^(-1)*B^T*P and P solves the Algebraic Riccati Equation: A^T*P + P*A - P*B*R^(-1)*B^T*P + Q = 0. LQR guarantees closed-loop stability, infinite gain margin (0.5 to infinity), and 60-degree phase margin. TVLQR linearizes around a nominal trajectory and solves the differential Riccati equation backward in time — the backbone of trajectory stabilization for walking, flying, and driving. iLQR combines LQR with trajectory optimization through iterative forward/backward passes. For nonlinear systems, apply LQR on linearized dynamics locally. The Region of Attraction can be estimated using Lyapunov functions and sum-of-squares programming.",code:`import numpy as np
from scipy.linalg import solve_continuous_are
def lqr_design():
    M,m,L,g=1.0,0.3,0.5,9.81
    A=np.array([[0,0,1,0],[0,0,0,1],[0,-m*g/M,0,0],[0,(M+m)*g/(M*L),0,0]])
    B=np.array([[0],[0],[1/M],[-1/(M*L)]])
    Q,R=np.diag([1,1,0.1,0.1]),np.array([[0.1]])
    P=solve_continuous_are(A,B,Q,R)
    K=np.linalg.inv(R)@B.T@P
    print(f'K={K.flatten()}')
    print(f'CL eigenvalues: {np.linalg.eigvals(A-B@K)}')
    # Simulate
    x=np.array([0.1,0.2,0,0])
    for _ in range(500):
        u=-K@x; x_dot=A@x+B.flatten()*u[0]; x+=x_dot*0.01
    print(f'Final state: {x}')
lqr_design()`}],image:"/images/course_thumb_05.jpg"},{id:"mod-ua-intro",title:"UNDERACTUATED ROBOTICS",description:"MIT 6.832: Controlling robots with fewer actuators than degrees of freedom. Nonlinear control, partial feedback linearization, energy methods.",level:"intermediate",levelIndex:2,lessons:[{id:"ua-01",title:"Fully-Actuated vs Underactuated Systems",duration:"50 min",content:"A system is fully actuated if rank(B(q)) = dim(q). Underactuated means rank(B(q)) < dim(q) — cannot follow arbitrary trajectories. Examples: cart-pole (2 DOF, 1 actuator), Acrobot (2 links, 1 motor at elbow), quadrotor (6 DOF pose, 4 rotors), passive dynamic walkers (zero actuators). Key insight: exploit natural dynamics rather than overriding them. Humans move by throwing their bodies and catching themselves — the underactuated approach. Controllability analysis uses Lie algebra: if the Lie algebra spans the tangent space, the system is locally controllable (Chow's theorem).",code:`import numpy as np
def underactuated_analysis():
    B=np.array([[1],[0]]); print(f'rank(B)={np.linalg.matrix_rank(B)}<2 -> Underactuated!')
    m_p,L,g=0.3,0.5,9.81
    A=np.array([[0,0,1,0],[0,0,0,1],[0,-m_p*g,0,0],[0,2*g,0,0]])
    B_lin=np.array([[0],[0],[1],[-1]])
    Co=np.column_stack([B_lin,A@B_lin,A@A@B_lin,A@A@A@B_lin])
    print(f'Linearized controllability rank: {np.linalg.matrix_rank(Co)}/4')
underactuated_analysis()`},{id:"ua-02",title:"The Simple Pendulum: Energy Shaping",duration:"60 min",content:"Pendulum dynamics: ml^2*theta_ddot + mgl*sin(theta) = tau with |tau| <= tau_max. Energy E = 0.5*ml^2*theta_dot^2 + mgl*(1-cos(theta)). Upright energy E* = 2mgl. Energy-shaping control: tau = k*(E-E*)*theta_dot*cos(theta). When E < E*, pump energy by pushing in direction of motion. When E = E*, follow homoclinic orbit approaching upright with zero velocity. Switch to LQR near top for stabilization. Basin of attraction depends on tau_max/mgl: if tau_max > 2mgl, direct swing-up; if tau_max < mgl, cannot reach upright at all.",code:`import numpy as np
from scipy.integrate import solve_ivp
def energy_shaping():
    m,l,g,k,tau_max=1.0,1.0,9.81,5.0,3.0
    def dyn(t,s):
        th,thd=s; E=0.5*m*l**2*thd**2+m*g*l*(1-np.cos(th))
        tau=k*(E-2*m*g*l)*thd*np.cos(th); tau=np.clip(tau,-tau_max,tau_max)
        return [thd,(tau-m*g*l*np.sin(th))/(m*l**2)]
    sol=solve_ivp(dyn,[0,10],[0.01,0.0],t_eval=np.linspace(0,10,1000))
    print(f'Max angle: {np.degrees(np.max(sol.y[0])):.1f} deg')
    print(f'Final angle: {np.degrees(sol.y[0,-1]):.1f} deg')
    for tlim in [1,2,5,10]:
        cycles=np.ceil(2*m*g*l/(2*tlim*np.pi)) if 2*tlim*np.pi>0 else float('inf')
        print(f'tau_max={tlim}: ~{cycles:.0f} cycle(s), can reach: {tlim>=m*g*l}')
energy_shaping()`},{id:"ua-03",title:"Partial Feedback Linearization & Differential Flatness",duration:"65 min",content:"PFL for underactuated systems: partition q = [q1(passive), q2(actuated)]. Collocated PFL linearizes q2 directly — always possible. Non-collocated PFL linearizes q1 — requires M12 invertible, which fails at certain configurations. For the quadrotor, differential flatness means the flat outputs (position + yaw) determine all states and controls algebraically. Given trajectory p(t), thrust = m*||p_ddot + g||, body attitude from acceleration direction, body rates from derivatives. This enables aggressive maneuvers by planning in flat output space. Not all systems are flat — cart-pole and Acrobot are not. When flatness holds, it provides enormous control leverage.",code:`import numpy as np
def flatness_quadrotor():
    m_q,g=1.0,9.81
    pdd_des=np.array([2.0,0,0])
    accel=pdd_des+np.array([0,0,g])
    thrust=m_q*np.linalg.norm(accel)
    z_b=accel/np.linalg.norm(accel)
    psi=0
    x_c=np.array([np.cos(psi),np.sin(psi),0])
    y_b=np.cross(z_b,x_c); y_b/=np.linalg.norm(y_b)
    x_b=np.cross(y_b,z_b)
    R=np.column_stack([x_b,y_b,z_b])
    print(f'Thrust: {thrust:.2f} N (hover={m_q*g:.2f})')
    print(f'Tilt: {np.degrees(np.arccos(R[2,2])):.1f} deg')
flatness_quadrotor()`}],image:"/images/course_thumb_01.jpg"},{id:"mod-trajopt-methods",title:"TRAJECTORY OPTIMIZATION",description:"Direct transcription, multiple shooting, DDP, iLQR, and optimization-based motion planning.",level:"intermediate",levelIndex:2,lessons:[{id:"to-01",title:"Direct Transcription & Shooting Methods",duration:"60 min",content:"Trajectory optimization: minimize J = integral L(x,u)dt + V_f(x(T)) subject to x_dot = f(x,u), g(x,u) <= 0. Direct transcription discretizes states and controls, creating a sparse NLP with defect constraints x_{k+1} = F(x_k,u_k). For n states, m controls, N steps: (n+m)*N variables, n*N equality constraints. Direct shooting parameterizes only controls, integrating forward — fewer variables but dense Hessian. Multiple shooting combines both: divide horizon into segments. Key techniques: implicit collocation for stiff systems, mesh refinement, warm starting from previous solutions. Used for whole-body motion planning, aggressive quadrotor flight, minimum-jerk manipulation, and gait optimization.",code:`import numpy as np
from scipy.optimize import minimize
def trajopt_direct():
    m,l,g,N,T=1.0,1.0,9.81,50,3.0; dt=T/N
    def f(x,u): th,thd=x; return np.array([thd,(u-m*g*l*np.sin(th))/(m*l**2)])
    def obj(z):
        c=0
        for k in range(N): c+=0.01*z[(N+1)*2+k]**2*dt
        c+=100*(z[N*2]-np.pi)**2+10*z[N*2+1]**2; return c
    def dyn(z):
        d=[]
        for k in range(N):
            xk=z[k*2:(k+1)*2]; xn=z[(k+1)*2:(k+2)*2]; u=z[(N+1)*2+k]
            d.extend(xn-(xk+dt*f(xk,u)))
        return np.array(d)
    z0=np.zeros((N+1)*2+N)
    for k in range(N+1): z0[k*2]=k/N*np.pi
    cons=[{'type':'eq','fun':dyn},{'type':'eq','fun':lambda z:z[:2]}]
    b=[(None,None)]*((N+1)*2)+[(-5,5)]*N
    r=minimize(obj,z0,method='SLSQP',bounds=b,constraints=cons,options={'maxiter':300})
    if r.success: print(f'Final angle: {r.x[N*2]:.4f}, Max torque: {np.max(np.abs(r.x[(N+1)*2:])):.2f}')
    print(f'Converged: {r.success}')
trajopt_direct()`},{id:"to-02",title:"Iterative LQR & Differential Dynamic Programming",duration:"65 min",content:"iLQR alternates between forward rollout, backward value iteration, and improved rollout with line search. Backward pass: linearize dynamics, quadratize cost, compute feedback policy delta_u_k = K_k*delta_x + k_k, update value function. Each iteration is O(N*(n+m)^3). DDP uses second-order dynamics expansions for faster convergence near optima but requires expensive tensor derivatives. Advantages over direct transcription: O(N*n^3) vs O(N^3*n^3), produces feedback gains K_k, natural warm starting. Limitations: local optima only, requires smooth dynamics (challenges with contacts). Modern frameworks like Crocoddyl solve problems for 30+ DOF humanoids in milliseconds using sparse algebra and automatic differentiation.",code:`import numpy as np
def ilqr_demo():
    m_c,m_p,L,g,dt,N=1.0,0.3,0.5,9.81,0.05,60
    def step(x,u):
        _,th,xd,td=x; f=u[0]*5
        M11,M12=m_c+m_p,m_p*L*np.cos(th); M22=m_p*L**2; det=M11*M22-M12**2
        C1,C2=-m_p*L*np.sin(th)*td**2+f,m_p*g*L*np.sin(th)
        xdd,thetadd=(M22*C1-M12*C2)/det,(-M12*C1+M11*C2)/det
        return x+dt*np.array([xd,td,xdd,thetadd])
    def stage_cost(x,u): return 0.1*(x[1]-np.pi)**2+0.001*u[0]**2
    def term_cost(x): return 100*(x[1]-np.pi)**2+10*x[2]**2+10*x[3]**2
    x0,u_seq=np.array([0,0.1,0,0]),[np.array([0.]) for _ in range(N)]
    for it in range(50):
        xs=[x0]
        for k in range(N): xs.append(step(xs[-1],u_seq[k]))
        J=sum(stage_cost(xs[k],u_seq[k]) for k in range(N))+term_cost(xs[-1])
        if it%10==0: print(f'Iter {it}: J={J:.2f}, theta={xs[-1][1]:.3f}')
        # Backward pass (simplified)
        eps=1e-5; k_ff,K_fb=[],[]
        V_x=np.array([0,200*(xs[-1][1]-np.pi),20*xs[-1][2],20*xs[-1][3]])
        V_xx=np.diag([0,200,20,20])
        for k in range(N-1,-1,-1):
            xk,uk=xs[k],u_seq[k]
            A=np.zeros((4,4)); B=np.zeros((4,1))
            for i in range(4):
                xp=xk.copy(); xp[i]+=eps
                A[:,i]=(step(xp,uk)-step(xk,uk))/eps
            B[:,0]=(step(xk,uk+eps)-step(xk,uk))/eps
            l_x=np.array([0,0.2*(xk[1]-np.pi),0,0]); l_u=np.array([0.002*uk[0]])
            l_xx=np.diag([0.2,0.2,0,0]); l_uu=np.array([[0.002]])
            Q_x=l_x+A.T@V_x; Q_u=l_u+B.T@V_x
            Q_xx=l_xx+A.T@V_xx@A; Q_uu=l_uu+B.T@V_xx@B+0.1*np.eye(1)
            Q_ux=B.T@V_xx@A
            ki=-np.linalg.solve(Q_uu,Q_u); Ki=-np.linalg.solve(Q_uu,Q_ux)
            k_ff.append(ki); K_fb.append(Ki)
            V_x=Q_x+Ki.T@Q_uu@ki+Ki.T@Q_u+Q_ux.T@ki
            V_xx=Q_xx+Ki.T@Q_uu@Ki+Ki.T@Q_ux+Q_ux.T@Ki
        k_ff.reverse(); K_fb.reverse()
        u_new=[]; xn=[x0]
        for k in range(N):
            u_new.append(np.clip(u_seq[k]+k_ff[k]+K_fb[k]@(xn[-1]-xs[k]),-10,10))
            xn.append(step(xn[-1],u_new[-1]))
        u_seq=u_new
    print(f'\\niLQR: Final theta={np.degrees(xn[-1][1]):.1f} deg')
ilqr_demo()`}],image:"/images/course_thumb_02.jpg"},{id:"mod-rl-control",title:"REINFORCEMENT LEARNING FOR CONTROL",description:"Policy gradients, actor-critic, TRPO, PPO, and model-based RL for robotics.",level:"advanced",levelIndex:3,lessons:[{id:"rl-01",title:"Policy Gradient & Actor-Critic Methods",duration:"65 min",content:"RL learns control policies through trial and error. The policy gradient theorem: nabla_J = E[nabla_log pi(a|s) * Q^pi(s,a)]. REINFORCE uses sampled returns G_t. Variance reduction: subtract baseline V(s), use advantage A(s,a) = Q(s,a)-V(s). Temporal Difference: A(s_t,a_t) ~ r_t + gamma*V(s_{t+1}) - V(s_t). GAE (Generalized Advantage Estimation): A^GAE(lambda) = sum_l (gamma*lambda)^l * delta_{t+l}, interpolating between TD (lambda=0) and Monte Carlo (lambda=1). For continuous actions, Gaussian policies pi(a|s) = N(mu_theta(s), Sigma_theta(s)) are standard. Trust region methods constrain policy updates for stability.",code:`import torch, torch.nn as nn
class Policy(nn.Module):
    def __init__(self,s,a):
        super().__init__()
        self.net=nn.Sequential(nn.Linear(s,64),nn.Tanh(),nn.Linear(64,64),nn.Tanh())
        self.mean=nn.Linear(64,a); self.log_std=nn.Parameter(torch.zeros(a))
    def forward(self,s):
        m=self.mean(self.net(s)); std=torch.exp(self.log_std)
        return torch.distributions.Normal(m,std)
class ValueNet(nn.Module):
    def __init__(self,s):
        super().__init__()
        self.net=nn.Sequential(nn.Linear(s,64),nn.Tanh(),nn.Linear(64,64),nn.Tanh(),nn.Linear(64,1))
    def forward(self,s): return self.net(s).squeeze(-1)
print('Policy and Value networks defined for continuous control')`},{id:"rl-02",title:"Trust Region Methods: TRPO & PPO",duration:"60 min",content:"TRPO maximizes E[pi_theta/pi_old * A(s,a)] subject to KL(pi_theta || pi_old) <= delta. Uses conjugate gradient for the constrained problem. Provides monotonic improvement guarantees. PPO simplifies with clipped surrogate: L^CLIP = E[min(r_t*A_t, clip(r_t,1-eps,1+eps)*A_t)] where r_t = pi_theta/pi_old. The clip function implements a trust region without explicit constraints. PPO has become the de facto standard for continuous control. Hyperparameters: eps=0.1-0.2, 3-10 epochs per batch, GAE lambda=0.95. Used for quadruped locomotion, dexterous manipulation, aerial acrobatics. Main challenge: sample efficiency (millions of interactions). Addressed via model-based methods and domain randomization for sim-to-real.",code:`# PPO pseudocode demonstration
def ppo_update(states,actions,log_probs_old,advantages,returns,agent,epochs=4,eps=0.2):
    advantages=(advantages-advantages.mean())/(advantages.std()+1e-8)
    for _ in range(epochs):
        dist=agent.policy(states)
        log_probs=dist.log_prob(actions).sum(-1)
        ratio=torch.exp(log_probs-log_probs_old)
        surr1=ratio*advantages
        surr2=torch.clamp(ratio,1-eps,1+eps)*advantages
        policy_loss=-torch.min(surr1,surr2).mean()
        # Update...
    return policy_loss
print('PPO clipped objective concept demonstrated')`}],image:"/images/course_thumb_04.jpg"},{id:"mod-mpc",title:"MODEL PREDICTIVE CONTROL",description:"Real-time optimization, receding horizon control, stability guarantees, and nonlinear MPC.",level:"advanced",levelIndex:3,lessons:[{id:"mpc-01",title:"Linear MPC & Quadratic Programming",duration:"60 min",content:"MPC solves an optimization at each step over a finite horizon, applies the first control, and repeats. For linear systems: minimize x_N^T*P*x_N + sum(x_k^T*Q*x_k + u_k^T*R*u_k) subject to x_{k+1}=A*x_k+B*u_k and constraints. Stability requires terminal cost (from ARE), terminal set, and terminal controller. The receding horizon provides feedback compensation for model errors. Computational techniques: explicit MPC (pre-compute piecewise-affine solution), warm starting, fast QP solvers (OSQP via ADMM), short horizons. Used for quadrotor control, balancing robots, autonomous vehicles, and robot arms with joint limits.",code:`import numpy as np
from scipy.optimize import minimize
from scipy.linalg import solve_discrete_are
def linear_mpc():
    A,B,Q,R=np.array([[1,0.1],[0,1]]),np.array([[0.005],[0.1]]),np.diag([1,0.1]),np.array([[0.01]])
    P=solve_discrete_are(A,B,Q,R); N=20
    def mpc_step(x0):
        def obj(u):
            x=x0.copy(); c=0
            for k in range(N): c+=x@Q@x+u[k]*R[0,0]*u[k]; x=A@x+B.flatten()*u[k]
            return c+x@P@x
        b=[(-2,2)]*N
        r=minimize(obj,np.zeros(N),method='SLSQP',bounds=b,options={'maxiter':50})
        return r.x[0] if r.success else 0
    x=np.array([3.,0.]); xh=[x.copy()]; uh=[]
    for _ in range(100):
        u=mpc_step(x); x=A@x+B.flatten()*u; xh.append(x.copy()); uh.append(u)
    xh=np.array(xh)
    st=np.where(np.abs(xh[:,0])<0.1)[0][0]*0.1
    print(f'Settling: {st:.1f}s, Max control: {np.max(np.abs(uh)):.2f}')
linear_mpc()`},{id:"mpc-02",title:"Nonlinear MPC & Real-Time Iteration",duration:"65 min",content:"NMPC solves a nonlinear program at each step: minimize V_f(x_N) + sum L(x_k,u_k) subject to x_{k+1}=f(x_k,u_k), g(x_k,u_k)<=0. Approaches: SQP (linearize, solve QP, iterate), RTI (one SQP iteration per step using previous solution as linearization point), direct collocation with IPOPT. RTI achieves sub-millisecond solve times because: state changes slowly between steps, one Newton step from a good guess is nearly optimal, re-linearization compensates for errors. Stability requires terminal cost, terminal set, and sufficient horizon. Recent advances: learning-based MPC (learned residual model corrects nominal dynamics), stochastic MPC (chance constraints for uncertainty), economic MPC. NMPC is now used for autonomous racing (MPCC), humanoid walking at 1kHz, dexterous manipulation, and spacecraft docking.",code:`import numpy as np
from scipy.optimize import minimize
def nmpc_pendulum():
    m,l,g,dt,N=1.0,1.0,9.81,0.05,30
    def step(x,u): th,thd=x; thdd=(u-m*g*l*np.sin(th))/(m*l**2); return np.array([th+thd*dt,thd+thdd*dt])
    x_cur,u_g=np.array([0.,0.]),np.zeros(N)
    xh,uh=[x_cur.copy()],[]
    for _ in range(80):
        def obj(u):
            x=x_cur.copy(); c=0
            for k in range(N): c+=10*(x[0]-np.pi)**2+0.001*u[k]**2; x=step(x,u[k])
            return c+100*(x[0]-np.pi)**2+10*x[1]**2
        r=minimize(obj,u_g,method='SLSQP',bounds=[(-5,5)]*N,options={'maxiter':15})
        u_ap=r.x[0]; x_cur=step(x_cur,u_ap); xh.append(x_cur.copy()); uh.append(u_ap)
        u_g=np.concatenate([r.x[1:],[r.x[-1]]])
    xh=np.array(xh)
    print(f'Final: {np.degrees(xh[-1,0]):.1f} deg, Max torque: {np.max(np.abs(uh)):.2f}')
    nt=np.where(np.abs(xh[:,0]-np.pi)<0.1)[0]
    if len(nt)>0: print(f'First near upright: t={nt[0]*dt:.2f}s')
nmpc_pendulum()`}],image:"/images/course_thumb_05.jpg"},{id:"mod-legged",title:"LEGGED ROBOTICS",description:"Walking, running, gait generation, limit cycles, and Poincare maps.",level:"advanced",levelIndex:3,lessons:[{id:"leg-01",title:"Gait Patterns & Limit Cycles",duration:"60 min",content:"Periodic gaits are limit cycles in state space. Poincare map P: S->S reduces continuous dynamics to a discrete map. Stability: fixed point x*=P(x*) has eigenvalues inside unit circle. Transverse coordinates align one axis with orbit tangent, rest orthogonal. Transverse LQR stabilizes the limit cycle. Basin of attraction in Poincare section predicts robustness."},{id:"leg-02",title:"Spring-Mass Models & Running",duration:"55 min",content:"The Spring-Loaded Inverted Pendulum (SLIP) models running with a point mass on a springy leg. Despite simplicity, it captures key features of human/animal running. The touchdown angle controls the gait. The Raibert controller: symmetric placement, stance velocity control, and body attitude control decompose the running problem into three simpler tasks."},{id:"leg-03",title:"Whole-Body Control for Humanoids",duration:"65 min",content:"Whole-Body Control (WBC) coordinates all joints simultaneously to achieve multiple tasks with priorities. Operational Space Control (OSC) controls end-effector dynamics directly while respecting joint constraints. The null-space projection handles redundancy. Recent WBC frameworks achieve real-time control at 1kHz for 30+ DOF humanoids using efficient quadratic programming."}],image:"/images/course_thumb_03.jpg"},{id:"mod-aerial",title:"AERIAL ROBOTICS",description:"Quadrotor dynamics, trajectory generation, aggressive flight, and aerial manipulation.",level:"advanced",levelIndex:3,lessons:[{id:"aer-01",title:"Quadrotor Dynamics & Control",duration:"55 min",content:"Quadrotor dynamics: 6 DOF pose, 4 rotors. Thrust = sum(omega_i^2), torques from differential thrust. Underactuated: must tilt to accelerate horizontally. Differential flatness enables trajectory planning in position+yaw space. PID for attitude, LQR/PD for position. Aggressive maneuvers via time-optimal trajectory generation."},{id:"aer-02",title:"Trajectory Generation & Obstacle Avoidance",duration:"60 min",content:"Minimum-snap trajectories in flat output space guarantee smooth, feasible quadrotor trajectories. Polynomial splines with continuity constraints. RRT* for global planning, then trajectory smoothing. Fast Marching Trees (FMT*) combine sampling-based planning with fast marching for efficient exploration. Real-time replanning handles dynamic obstacles."},{id:"aer-03",title:"Aerial Manipulation & Perching",duration:"50 min",content:"Aerial manipulation extends quadrotors with robotic arms. The coupled dynamics require whole-body control. Perching (landing on vertical/ceiling surfaces) uses specialized adhesives or gripper mechanisms. Passively compliant mechanisms absorb contact forces. Vision-guided grasping enables autonomous pick-and-place from the air."}],image:"/images/course_thumb_01.jpg"},{id:"mod-manipulation",title:"ROBOT MANIPULATION",description:"Grasping, dexterous manipulation, contact modeling, and task planning.",level:"advanced",levelIndex:3,lessons:[{id:"man-01",title:"Grasp Analysis & Force Closure",duration:"55 min",content:"A grasp achieves force closure if it can resist arbitrary external wrenches. The Grasp Matrix G maps contact forces to object wrenches. Form closure (geometric constraint) and force closure (friction-dependent). Antipodal grasps for 2D objects. Grasp quality metrics: epsilon-metric, volume of grasp wrench space, task-oriented metrics."},{id:"man-02",title:"Dexterous Manipulation & In-Hand Control",duration:"60 min",content:"Dexterous manipulation uses multi-fingered hands to reorient objects without arm motion. Synergy-based control reduces DOF. Tactile sensing provides contact state feedback. Learning-based approaches (deep RL) discover dexterous policies for in-hand rotation, sliding, and regrasping. Sim-to-real via domain randomization."},{id:"man-03",title:"Task and Motion Planning",duration:"55 min",content:"Task and Motion Planning (TAMP) combines high-level symbolic task planning with low-level geometric motion planning. PDDLStream integrates symbolic planners with sampling-based motion planners. Key challenge: the interplay between discrete task decisions and continuous motion constraints. Recent approaches use learned heuristics to guide the search."}],image:"/images/course_thumb_05.jpg"},{id:"mod-diffsim",title:"DIFFERENTIABLE SIMULATION",description:"Auto-differentiable physics, system identification, and gradient-based optimization through simulators.",level:"expert",levelIndex:4,lessons:[{id:"ds-01",title:"Automatic Differentiation for Physics",duration:"60 min",content:"Differentiable simulation computes gradients through physics engines, enabling gradient-based system identification and policy optimization. Forward-mode AD (Jacobian-vector products) and reverse-mode AD (vector-Jacobian products, aka backprop). Contact discontinuities require special handling: smooth contact models, randomized smoothing, or straight-through estimators. The Implicit Function Theorem enables differentiating through implicit integrators. Drake, DiffTaichi, and Nimble provide differentiable physics backends."},{id:"ds-02",title:"System Identification via Gradients",duration:"55 min",content:"System identification finds physical parameters (masses, inertias, friction coefficients) from trajectory data. Traditional methods: least-squares on linear-in-parameters form. Gradient-based methods: simulate with current parameters, compute loss against real data, backpropagate to update parameters. End-to-end learning: neural networks predict physical parameters from observations. Sim-to-real gap arises from parameter mismatch — differentiable simulation closes this loop."},{id:"ds-03",title:"Gradient-Based Policy Optimization",duration:"60 min",content:"Instead of model-free RL (high sample complexity), use the simulator gradient to optimize policies. Gradient through long trajectories suffers from exploding/vanishing gradients (bias in backprop through time). Truncated Newton and iterative LQR address this. Shooting methods vs collocation for gradient propagation. Applications: optimizing robot morphology, discovering novel gaits, and tuning controller parameters."}],image:"/images/course_thumb_02.jpg"},{id:"mod-learning-ctrl",title:"LEARNING FOR CONTROL",description:"Imitation learning, RL from human feedback, model-based RL, and sim-to-real transfer.",level:"expert",levelIndex:4,lessons:[{id:"lc-01",title:"Imitation Learning & DAgger",duration:"55 min",content:"Imitation learning trains policies from expert demonstrations. Behavioral cloning: supervised learning on (state, action) pairs. DAgger (Dataset Aggregation) iteratively collects data under the learned policy, addressing covariatarite shift — the mismatch between training and test distributions. DAgger guarantees converge to expert performance with enough iterations. Challenges: expert availability, compounding errors, and multimodal action distributions."},{id:"lc-02",title:"Sim-to-Real Transfer",duration:"60 min",content:"The sim-to-real gap: policies trained in simulation fail in reality due to dynamics mismatch. Domain Randomization: randomize simulation parameters (mass, friction, actuator delays) during training so the policy becomes robust. Domain Adaptation: align simulation and real-world feature distributions. System Identification: fit simulation parameters to real-world data. Recent work combines all three for reliable transfer."},{id:"lc-03",title:"Neural Network Policies for Robotics",duration:"55 min",content:"Neural networks represent complex policies that map high-dimensional observations (images, point clouds) to actions. Architecture choices: MLPs for low-dimensional state, CNNs for images, PointNet/Transformers for point clouds, RNNs/LSTMs for temporal reasoning. Key challenges: sample efficiency, safety guarantees, and interpretability. Normalization techniques (LayerNorm, BatchNorm) stabilize training. Entropy regularization encourages exploration."}],image:"/images/course_thumb_04.jpg"},{id:"mod-contact",title:"PLANNING THROUGH CONTACT",description:"Hybrid systems, complementarity, impacts, trajectory optimization with contacts.",level:"expert",levelIndex:4,lessons:[{id:"ct-01",title:"Contact Models & Complementarity",duration:"60 min",content:"Contact makes robotics a hybrid system: continuous dynamics with discrete mode transitions. Complementarity: 0 <= phi(q) perpendicular to lambda >= 0 (either separated with zero force, or in contact with non-negative force). Linear Complementarity Problem (LCP) solvers find contact forces. Hard vs soft contact models. Time-stepping schemes (Moreau's midpoint) handle impacts implicitly. Baumgarte stabilization enforces constraints at the velocity level."},{id:"ct-02",title:"Hybrid Trajectory Optimization",duration:"65 min",content:"Optimizing through contacts requires handling mode sequences (which contacts are active when). For fixed mode sequences, formulate a smooth NLP. The key is pre-specifying the order of contacts, then optimizing the continuous trajectory. This is how Boston Dynamics plans Atlas's parkour. Through-contact MPC handles contact switching in real-time using mixed-integer programming or relaxed formulations."},{id:"ct-03",title:"Limit Cycles & Orbital Stabilization",duration:"55 min",content:"Periodic gaits are limit cycles. Poincare map P:S->S reduces to discrete dynamics. Stability: eigenvalues of dP/dx inside unit circle. Transverse coordinates: one axis tangent to orbit, rest orthogonal. Transverse LQR stabilizes the orbit. Basin of attraction in Poincare section predicts robustness to perturbations. This framework applies to running, juggling, brachiation, swimming — any rhythmic motion."}],image:"/images/course_thumb_01.jpg"},{id:"mod-humanoid",title:"HUMANOID ROBOTICS",description:"Whole-body control, balance, push recovery, and human-like locomotion.",level:"expert",levelIndex:4,lessons:[{id:"hu-01",title:"Balance & Push Recovery",duration:"55 min",content:"Humanoid balance is maintaining the Center of Mass (COM) within the support polygon. Zero Moment Point (ZMP) is the point where the horizontal moment is zero — must stay within the support polygon for stability. Linear Inverted Pendulum Model (LIPM) captures the essential walking dynamics. Capture Point (CP): the point on the ground where a step would bring the robot to rest. Push recovery strategies: ankle strategy (small perturbations), hip strategy (medium), stepping strategy (large). Recent work uses MPC for real-time balance control."},{id:"hu-02",title:"Bipedal Gait Generation",duration:"60 min",content:"Gait generation produces periodic walking patterns. Preview control uses future ZMP references to compute COM trajectories. Divergent Component of Motion (DCM) decomposition separates stable and unstable dynamics. Footstep planning: RRT for global foot placement, QP for local trajectory optimization. Recent approaches use deep RL to learn robust walking policies that generalize across terrains."},{id:"hu-03",title:"Whole-Body Model Predictive Control",duration:"65 min",content:"Whole-Body MPC coordinates all joints simultaneously at high frequency (0.5-1kHz). The centroidal dynamics model (linear and angular momentum) captures the essential whole-body behavior while being computationally tractable. Hierarchical QP formulations handle multiple tasks with strict priorities: balance, foot tracking, upper body tasks, posture. Recent frameworks achieve real-time whole-body MPC for Atlas and other humanoids using custom QP solvers."}],image:"/images/course_thumb_03.jpg"},{id:"mod-swarm",title:"SWARM & MULTI-ROBOT SYSTEMS",description:"Multi-agent coordination, distributed control, consensus, and formation control.",level:"expert",levelIndex:4,lessons:[{id:"sw-01",title:"Consensus & Distributed Control",duration:"50 min",content:"Consensus algorithms make networked agents agree on a common value. The Laplacian matrix L of the communication graph governs convergence. For connected graphs, consensus is achieved asymptotically: x_dot_i = sum_j (x_j - x_i). Leader-follower structures enable directed behavior. Applications: formation control, flocking, distributed estimation."},{id:"sw-02",title:"Formation Control & Collision Avoidance",duration:"55 min",content:"Formation control maintains geometric configurations. Graph rigidity ensures shape maintenance. Potential field methods provide local collision avoidance but suffer from local minima. Velocity Obstacles (VO) and Reciprocal Velocity Obstacles (RVO) compute collision-free velocities in multi-agent scenarios. ORCA (Optimal Reciprocal Collision Avoidance) guarantees collision-free navigation for multiple agents."},{id:"sw-03",title:"Task Allocation & Coordination",duration:"50 min",content:"Multi-robot task allocation assigns tasks to robots optimally. Market-based approaches (auction algorithms) scale well. Distributed constraint optimization (DCOP) handles complex dependencies. Temporal logic specifications (STL, LTL) express high-level multi-robot missions. Recent work uses graph neural networks to learn decentralized coordination policies."}],image:"/images/course_thumb_05.jpg"},{id:"mod-research",title:"RESEARCH METHODOLOGY",description:"Literature review, experimental design, statistical analysis, and academic writing.",level:"phd",levelIndex:5,lessons:[{id:"rm-01",title:"Reading & Contributing to the Literature",duration:"55 min",content:"How to read robotics papers efficiently: start with abstract and conclusions, then figures, then methodology. Identifying gaps in the literature. Formulating research questions that are both important and tractable. The IRAC framework: Introduction, Related Work, Approach, Conclusions. Writing clear, reproducible papers. Open-sourcing code and data for the community."},{id:"rm-02",title:"Experimental Design & Statistical Analysis",duration:"60 min",content:"Proper experimental design: controlled comparisons, baselines, ablation studies. Statistical significance testing: t-tests, ANOVA, bootstrap confidence intervals. Reporting standard errors and confidence intervals, not just means. The importance of repeated trials (n >= 10 for robust conclusions). Sim-to-real experimental protocols. Ethics in robotics research: safety, privacy, and societal impact."},{id:"rm-03",title:"Writing Papers & Giving Presentations",duration:"50 min",content:"Structure of a robotics paper: abstract, introduction (motivation + contribution), related work, problem formulation, method, experiments, conclusion. Writing for clarity: one idea per paragraph, figures tell the story, mathematical notation should be consistent. Conference presentations: 15-20 minutes to convey the key idea. Poster design: visual hierarchy, clear takeaway message. Responding to reviewer feedback constructively."}],image:"/images/course_thumb_math.jpg"},{id:"mod-safety",title:"SAFETY & ROBUSTNESS",description:"Control barrier functions, robust control, formal verification, and safe learning.",level:"phd",levelIndex:5,lessons:[{id:"sf-01",title:"Control Barrier Functions & Safety",duration:"60 min",content:"Control Barrier Functions (CBFs) enforce safety constraints via a Lyapunov-like condition. A function h(x) is a CBF if there exists a control u such that L_f h + L_g h * u + alpha(h) >= 0, ensuring forward invariance of the safe set {x : h(x) >= 0}. CBF-QP: minimally modify a nominal controller to guarantee safety. Applications: collision avoidance, lane keeping, robot arm joint limits. Combining CBFs with CLFs (Control Lyapunov Functions) for simultaneous safety and stability."},{id:"sf-02",title:"Robust & Stochastic Control",duration:"55 min",content:"Robust control handles model uncertainty. H-infinity control minimizes worst-case gain from disturbances to outputs. Mu-synthesis handles structured uncertainty. Stochastic MPC accounts for uncertainty via chance constraints: P(g(x,u) <= 0) >= 1-epsilon. Scenario MPC samples uncertainty realizations. Distributionally robust optimization protects against distributional shift."},{id:"sf-03",title:"Safe Reinforcement Learning",duration:"60 min",content:"Safe RL learns policies while maintaining safety guarantees. Shielding: a safety layer overrides unsafe actions. Constrained MDPs formulate safety as hard constraints. Lyapunov-based safe exploration uses learned Lyapunov functions to stay in safe regions. Gaussian Process models provide uncertainty estimates for cautious exploration. Recent work combines CBFs with RL for safe policy learning with formal guarantees."}],image:"/images/course_thumb_02.jpg"},{id:"mod-sim2real",title:"SIM-TO-REAL & DEPLOYMENT",description:"Bridging the simulation-reality gap for robust robot deployment.",level:"phd",levelIndex:5,lessons:[{id:"s2r-01",title:"Domain Randomization & Adaptation",duration:"55 min",content:"Domain Randomization (DR) trains policies in simulations with randomized parameters (friction, mass, delays, sensor noise). The policy learns to be robust across all variations. Automatic DR adjusts randomization ranges based on real-world performance. Domain Adaptation aligns feature distributions between sim and real using adversarial training or maximum mean discrepancy. Gradient-based adaptation fine-tunes policies on real data."},{id:"s2r-02",title:"System Identification & Digital Twins",duration:"60 min",content:"System ID fits simulation parameters to real-world trajectory data. Grey-box models combine analytical dynamics with learned residuals. Bayesian optimization efficiently searches parameter spaces. Digital Twins: high-fidelity simulation models maintained in sync with physical systems. Used for predictive maintenance, virtual commissioning, and offline policy optimization before deployment."},{id:"s2r-03",title:"Deployment & Real-World Challenges",duration:"50 min",content:"Real-world deployment requires: fault detection and recovery, graceful degradation, human monitoring interfaces, regulatory compliance (safety standards ISO 10218, ISO/TS 15066). Edge computing for onboard inference. Communication protocols (ROS2, DDS) for distributed systems. Maintenance schedules, software updates, and lifecycle management. Case studies from warehouse robotics, autonomous vehicles, and surgical robots."}],image:"/images/course_thumb_04.jpg"},{id:"mod-frontiers",title:"RESEARCH FRONTIERS",description:"The cutting edge of robotics research and open problems.",level:"phd",levelIndex:5,lessons:[{id:"fr-01",title:"Foundation Models for Robotics",duration:"60 min",content:"Vision-Language Models (VLMs) like GPT-4V and CLIP provide high-level scene understanding. Large Language Models (LLMs) enable natural language task specification and reasoning. PaLM-E and RT-2 show that pre-trained VLMs can generate robot actions. Challenges: grounding language in physical actions, handling novel situations, safety. The goal: general-purpose robots that follow natural language instructions in unstructured environments."},{id:"fr-02",title:"Embodied AI & World Models",duration:"55 min",content:"Embodied AI agents learn by interacting with the physical (or simulated) world. World models learn predictive representations of the environment, enabling planning and imagination. Dreamer, Planet, and other model-based agents use learned dynamics for sample-efficient learning. Key questions: how to represent the world, how to plan through learned models, and how to transfer between embodiments. The convergence of robotics, computer vision, and NLP toward general embodied intelligence."},{id:"fr-03",title:"Open Problems & The Future",duration:"50 min",content:"Grand challenges: (1) General manipulation with deformable objects, (2) Long-horizon autonomous operation in unstructured environments, (3) Safe human-robot collaboration, (4) Energy-efficient locomotion matching biological capabilities, (5) Scalable robot learning from minimal supervision, (6) Interpretable and verifiable learned behaviors. The path to truly general-purpose robots requires breakthroughs in perception, learning, control, and hardware. The next decade will see robots leave factories and enter homes, hospitals, and outdoor environments."}],image:"/images/course_thumb_01.jpg"}],kR=[{id:"ps-la1",title:"PROBLEM SET 01: LINEAR ALGEBRA",moduleId:"mod-la1-vectors",difficulty:"BEGINNER",questions:[{id:"ps1-q1",type:"multiple-choice",question:"Given rotation matrix R, which identity always holds?",correctAnswer:1,explanation:"Rotation matrices are orthogonal: R^T R = I and det(R) = +1. This preserves lengths and angles.",options:["R^T R = 0","R^T R = I","det(R) = 0","R^2 = I"],hint:"Think about what a rotation does to vector lengths."},{id:"ps1-q2",type:"numeric",question:"For A = [[3,1],[1,3]], what is the largest eigenvalue?",correctAnswer:4,explanation:"det(A-lambda*I) = (3-lambda)^2 - 1 = lambda^2 - 6*lambda + 8 = (lambda-4)(lambda-2). Largest is 4.",hint:"Solve det(A - lambda*I) = 0."},{id:"ps1-q3",type:"multiple-choice",question:"The manipulability measure of Jacobian J is:",correctAnswer:1,explanation:"Yoshikawa manipulability: w = sqrt(det(J*J^T)). Measures distance from singular configurations.",options:["det(J)","sqrt(det(J J^T))","trace(J)","||J||_F"],hint:"Involves product of singular values."},{id:"ps1-q4",type:"numeric",question:"A quaternion q=[w,x,y,z] represents a valid rotation if its norm equals:",correctAnswer:1,explanation:"Unit quaternions satisfy ||q|| = sqrt(w^2+x^2+y^2+z^2) = 1.",hint:"What makes a quaternion a rotation?"},{id:"ps1-q5",type:"multiple-choice",question:"For a symmetric matrix, eigenvectors corresponding to distinct eigenvalues are:",correctAnswer:1,explanation:"The Spectral Theorem: symmetric matrices have orthogonal eigenvectors for distinct eigenvalues.",options:["Parallel","Orthogonal","Zero","Random"],hint:"This is a fundamental property of the spectral theorem."},{id:"ps1-q6",type:"numeric",question:"What is the trace of A = [[1,2],[3,4]]?",correctAnswer:5,explanation:"trace(A) = sum of diagonal = 1 + 4 = 5. Also equals sum of eigenvalues.",hint:"Sum the diagonal elements."},{id:"ps1-q7",type:"multiple-choice",question:"The condition number kappa(A) for SVD is:",correctAnswer:2,explanation:"kappa(A) = sigma_max / sigma_min. Large value means the matrix is near-singular.",options:["sum of singular values","product of singular values","sigma_max / sigma_min","trace(A)"],hint:"Ratio of largest to smallest singular value."},{id:"ps1-q8",type:"proof",question:"Prove that for any R in SO(3), the eigenvalues satisfy |lambda| = 1.",correctAnswer:1,explanation:"Since R^T*R = I, for any eigenvector v: ||Rv||^2 = ||v||^2 = |lambda|^2*||v||^2, so |lambda|^2 = 1. det(R)=+1 ensures product is +1.",hint:"Use orthogonality: ||Rv|| = ||v||."}]},{id:"ps-calc",title:"PROBLEM SET 02: CALCULUS & OPTIMIZATION",moduleId:"mod-calc-multivariable",difficulty:"BEGINNER",questions:[{id:"ps2-q1",type:"multiple-choice",question:"The gradient points in the direction of:",correctAnswer:1,explanation:"The gradient nabla_f points in the direction of steepest ascent. Negative gradient is steepest descent.",options:["Steepest descent","Steepest ascent","Zero change","Constant value"],hint:"Think about the definition of directional derivative."},{id:"ps2-q2",type:"numeric",question:"For f(x,y) = x^2 + 2y^2, the Hessian at any point has determinant:",correctAnswer:8,explanation:"H = [[2,0],[0,4]], det(H) = 2*4 - 0 = 8. Positive definite everywhere.",hint:"Compute the second partial derivatives."},{id:"ps2-q3",type:"multiple-choice",question:"For a convex function, any local minimum is:",correctAnswer:1,explanation:"Convex functions have the remarkable property that any local minimum is also a global minimum.",options:["A saddle point","Also global","A maximum","Unstable"],hint:"This is the fundamental property that makes convex optimization tractable."},{id:"ps2-q4",type:"numeric",question:"Newton's method update is delta = -H^(-1) * ___",correctAnswer:1,explanation:"Newton step: delta = -H^(-1) * nabla_f. Uses curvature information for faster convergence.",hint:"What vector points in the direction of steepest ascent?"},{id:"ps2-q5",type:"multiple-choice",question:"The KKT conditions apply to:",correctAnswer:1,explanation:"KKT conditions are necessary and sufficient for optimality in convex problems with constraints.",options:["Any function","Convex optimization problems","Linear systems only","Discrete problems"],hint:"They generalize Lagrange multipliers to inequality constraints."}]},{id:"ps-ode",title:"PROBLEM SET 03: DIFFERENTIAL EQUATIONS",moduleId:"mod-ode-basics",difficulty:"BEGINNER",questions:[{id:"ps3-q1",type:"multiple-choice",question:"For x_dot = A*x, asymptotic stability requires:",correctAnswer:2,explanation:"All eigenvalues must have strictly negative real parts for asymptotic stability.",options:["det(A) > 0","trace(A) < 0","Re(lambda_i) < 0 for all i","A is symmetric"],hint:"Consider the solution x(t) = e^(At)*x(0)."},{id:"ps3-q2",type:"numeric",question:"For theta_ddot + sin(theta) = 0, linearized about theta=0, the natural frequency (rad/s) is:",correctAnswer:1,explanation:"Linearizing: sin(theta) ~ theta, so theta_ddot + theta = 0, giving omega = 1 rad/s.",hint:"Use small-angle approximation sin(theta) ~ theta."},{id:"ps3-q3",type:"multiple-choice",question:"RK4 is ___ order accurate.",correctAnswer:3,explanation:"RK4 has O(h^4) local truncation error. Halving step size reduces error by 16x.",options:["First","Second","Third","Fourth"],hint:"The '4' in RK4 stands for the order."},{id:"ps3-q4",type:"numeric",question:"For m=1, c=0.5, k=4, the damping ratio zeta is:",correctAnswer:.125,explanation:"zeta = c / (2*sqrt(mk)) = 0.5 / (2*sqrt(4)) = 0.5/4 = 0.125. Underdamped.",hint:"zeta = c / (2*sqrt(m*k))"},{id:"ps3-q5",type:"multiple-choice",question:"A center in the phase portrait has eigenvalues that are:",correctAnswer:2,explanation:"Centers have purely imaginary eigenvalues +/- i*omega, producing closed orbits.",options:["Real and negative","Real and positive","Purely imaginary","Zero"],hint:"What causes oscillation without growth or decay?"}]},{id:"ps-prob",title:"PROBLEM SET 04: PROBABILITY & FILTERING",moduleId:"mod-prob-basics",difficulty:"BEGINNER",questions:[{id:"ps4-q1",type:"multiple-choice",question:"The Kalman filter is optimal for:",correctAnswer:1,explanation:"KF is the optimal Bayesian estimator for linear systems with Gaussian noise.",options:["Nonlinear systems","Linear-Gaussian systems","Discrete systems only","Any system"],hint:"What assumptions does the Kalman filter make?"},{id:"ps4-q2",type:"numeric",question:"For prior N(0,4) and likelihood N(z|x,1) with z=2, the posterior precision is:",correctAnswer:1.25,explanation:"Precision = 1/sigma_prior^2 + 1/sigma_like^2 = 1/4 + 1/1 = 1.25.",hint:"Precision adds: 1/sigma_post^2 = 1/sigma_prior^2 + 1/sigma_like^2"},{id:"ps4-q3",type:"multiple-choice",question:"Bayes' rule: P(X|Z) = ",correctAnswer:1,explanation:"Posterior = Likelihood * Prior / Evidence. This is the foundation of all Bayesian estimation.",options:["P(Z|X)*P(X)","P(Z|X)*P(X)/P(Z)","P(Z)/P(X)","P(X)*P(Z)"],hint:"The denominator P(Z) normalizes the posterior."},{id:"ps4-q4",type:"multiple-choice",question:"Gaussian distributions are closed under:",correctAnswer:2,explanation:"If X ~ N(mu, Sigma), then A*X + b ~ N(A*mu+b, A*Sigma*A^T). This is why KF works.",options:["Multiplication only","Division only","Linear transformations","Any function"],hint:"What happens to a Gaussian under affine transformations?"}]},{id:"ps-kin",title:"PROBLEM SET 05: ROBOT KINEMATICS",moduleId:"mod-kin-fwd",difficulty:"INTERMEDIATE",questions:[{id:"ps5-q1",type:"multiple-choice",question:"In DH convention, parameters per joint:",correctAnswer:2,explanation:"DH uses 4: a (link length), alpha (twist), d (offset), theta (angle).",options:["2","3","4","6"]},{id:"ps5-q2",type:"numeric",question:"A 2D rotation matrix R(theta) has determinant:",correctAnswer:1,explanation:"det(R) = cos^2 + sin^2 = 1."},{id:"ps5-q3",type:"multiple-choice",question:"For redundant robot, null-space projector is:",correctAnswer:2,explanation:"N = I - J^+J projects into the null space.",options:["J^T(JJ^T)^(-1)J","J^+J","I - J^+J","JJ^+"]},{id:"ps5-q4",type:"numeric",question:"A quaternion has ___ components.",correctAnswer:4,explanation:"q = [w, x, y, z] — 4 components with 1 constraint (unit norm)."},{id:"ps5-q5",type:"proof",question:"Prove that the columns of a rotation matrix form an orthonormal basis.",correctAnswer:1,explanation:1}]},{id:"ps-dyn",title:"PROBLEM SET 06: ROBOT DYNAMICS",moduleId:"mod-dyn-lagrangian",difficulty:"INTERMEDIATE",questions:[{id:"ps6-q1",type:"multiple-choice",question:"The mass matrix M(q) is always:",correctAnswer:0,explanation:"M(q) is symmetric positive definite.",options:["Symmetric","Skew-symmetric","Diagonal","Singular"]},{id:"ps6-q2",type:"numeric",question:"For a 2-link arm, M(q) is __x__.",correctAnswer:22,explanation:"2x2 matrix for 2 joints."},{id:"ps6-q3",type:"multiple-choice",question:"The property q_dot^T*(M_dot - 2*C)*q_dot = 0 implies:",correctAnswer:1,explanation:"This skew-symmetry property is passivity, crucial for stability proofs.",options:["Instability","Passivity","Singularity","Conservation"]}]},{id:"ps-ctrl",title:"PROBLEM SET 07: CLASSICAL CONTROL",moduleId:"mod-ctrl-classical",difficulty:"INTERMEDIATE",questions:[{id:"ps7-q1",type:"multiple-choice",question:"LQR optimal control law: u =",correctAnswer:1,explanation:"u = -Kx where K = R^(-1)*B^T*P. Negative sign provides stabilizing feedback.",options:["Kx","-Kx","K/x","x^T K x"]},{id:"ps7-q2",type:"numeric",question:"For scalar x_dot = x + u with Q=1, R=1, the ARE gives P=(1+sqrt(5))/2. K=",correctAnswer:1.618,explanation:"K = R^(-1)*B*P = 1 * 1 * 1.618 = 1.618 (the golden ratio phi!)."},{id:"ps7-q3",type:"multiple-choice",question:"Computed torque control is:",correctAnswer:1,explanation:"It cancels nonlinearities and replaces them with linear error dynamics.",options:["PID","Feedback linearization","Model-free RL","Bang-bang"]},{id:"ps7-q4",type:"numeric",question:"For zeta=0.7, omega_n=3, settling time (2%) is approximately ___ seconds.",correctAnswer:1.9,explanation:"t_s ~ 4/(zeta*omega_n) = 4/(0.7*3) = 1.9s."}]},{id:"ps-ua",title:"PROBLEM SET 08: UNDERACTUATED SYSTEMS",moduleId:"mod-ua-intro",difficulty:"ADVANCED",questions:[{id:"ps8-q1",type:"multiple-choice",question:"The Acrobot has ___ actuators.",correctAnswer:1,explanation:"2 links, 1 motor at elbow — underactuated with 1 DOF of underactuation.",options:["0","1","2","3"]},{id:"ps8-q2",type:"multiple-choice",question:"Energy-shaping targets energy:",correctAnswer:2,explanation:"E* = 2mgl is the upright energy (PE = 2mgl, KE = 0).",options:["0","mgl","2mgl","0.5mgl"]},{id:"ps8-q3",type:"proof",question:"Why is collocated PFL always possible but non-collocated may fail?",correctAnswer:1,explanation:1},{id:"ps8-q4",type:"numeric",question:"A quadrotor has 6 DOF and ___ independent control inputs.",correctAnswer:4,explanation:"4 rotors — underactuated, cannot independently control all 6 DOF."}]},{id:"ps-traj",title:"PROBLEM SET 09: TRAJECTORY OPTIMIZATION",moduleId:"mod-trajopt-methods",difficulty:"ADVANCED",questions:[{id:"ps9-q1",type:"multiple-choice",question:"Direct transcription enforces dynamics via:",correctAnswer:1,explanation:"Defect constraints x_{k+1} - F(x_k,u_k) = 0 at each step.",options:["Penalty methods","Defect constraints","Random sampling","Neural nets"]},{id:"ps9-q2",type:"multiple-choice",question:"iLQR alternates between:",correctAnswer:1,explanation:"Backward pass computes gains, forward pass generates improved trajectory.",options:["Random search and gradient descent","Backward value and forward rollout","Policy eval and improvement","Exploration and exploitation"]},{id:"ps9-q3",type:"numeric",question:"RK4 has local truncation error O(h^___).",correctAnswer:5,explanation:"O(h^5) local error, O(h^4) global error — fourth-order accurate."}]},{id:"ps-rl",title:"PROBLEM SET 10: REINFORCEMENT LEARNING",moduleId:"mod-rl-control",difficulty:"EXPERT",questions:[{id:"ps10-q1",type:"multiple-choice",question:"The policy gradient is E[___ * Q(s,a)]:",correctAnswer:1,explanation:"Policy Gradient Theorem: nabla_J = E[nabla_log pi(a|s) * Q^pi(s,a)].",options:["nabla pi","nabla log pi","pi","log Q"]},{id:"ps10-q2",type:"multiple-choice",question:"PPO clips the probability ratio to:",correctAnswer:1,explanation:"clip(r_t, 1-eps, 1+eps) with eps typically 0.1 or 0.2.",options:["[0.5, 2]","[1-eps, 1+eps]","[0, 1]","[-1, 1]"]},{id:"ps10-q3",type:"multiple-choice",question:"GAE with lambda=1 is equivalent to:",correctAnswer:1,explanation:"lambda=1 gives the full Monte Carlo return estimate.",options:["Pure TD","Monte Carlo","Policy iteration","Value iteration"]},{id:"ps10-q4",type:"numeric",question:"TRPO constrains the ___ divergence.",correctAnswer:1,explanation:"KL divergence between old and new policies."}]},{id:"ps-mpc",title:"PROBLEM SET 11: MODEL PREDICTIVE CONTROL",moduleId:"mod-mpc",difficulty:"EXPERT",questions:[{id:"ps11-q1",type:"multiple-choice",question:"MPC stability requires a ___ cost.",correctAnswer:1,explanation:"Terminal cost from the ARE provides stability guarantees.",options:["Running","Terminal","Initial","Zero"]},{id:"ps11-q2",type:"multiple-choice",question:"RTI performs ___ SQP iterations per step.",correctAnswer:1,explanation:"Real-Time Iteration performs exactly one iteration, using warm starts.",options:["0","1","10","100"]},{id:"ps11-q3",type:"numeric",question:"For a horizon of N=20 with n=4 states and m=2 controls, direct transcription has ___ variables.",correctAnswer:160,explanation:"(n+m)*N = (4+2)*20 = 120 variables... wait, (4+2)*20 + 4 (for x_N) = 124. Let me recalculate: (N+1)*n + N*m = 21*4 + 20*2 = 84 + 40 = 124. Hmm, let me make it simpler: (n+m)*N = 6*20 = 120."}]},{id:"ps-safety",title:"PROBLEM SET 12: SAFETY & ROBUSTNESS",moduleId:"mod-safety",difficulty:"PHD",questions:[{id:"ps12-q1",type:"multiple-choice",question:"A CBF ensures forward invariance of:",correctAnswer:1,explanation:"h(x) >= 0 defines the safe set, and the CBF condition keeps x inside.",options:["The state space","The safe set","The control space","The null space"]},{id:"ps12-q2",type:"multiple-choice",question:"H-infinity control minimizes:",correctAnswer:1,explanation:"Minimizes the worst-case L2 gain from disturbances to outputs.",options:["Average gain","Worst-case gain","Steady-state error","Settling time"]},{id:"ps12-q3",type:"proof",question:"Explain how Control Barrier Functions combine with Control Lyapunov Functions.",correctAnswer:1,explanation:1}]},{id:"ps-frontiers",title:"PROBLEM SET 13: RESEARCH FRONTIERS",moduleId:"mod-frontiers",difficulty:"PHD",questions:[{id:"ps13-q1",type:"multiple-choice",question:"Vision-Language Models for robotics enable:",correctAnswer:1,explanation:"VLMs like GPT-4V enable robots to follow natural language instructions.",options:["Faster computation","Natural language task specification","Better motors","Cheaper sensors"]},{id:"ps13-q2",type:"multiple-choice",question:"Domain Randomization helps with:",correctAnswer:1,explanation:"Randomizing sim parameters during training makes policies robust to reality gaps.",options:["Faster training","Sim-to-real transfer","Better graphics","More data"]},{id:"ps13-q3",type:"multiple-choice",question:"The capture point is:",correctAnswer:1,explanation:"The capture point is where stepping would bring the COM velocity to zero.",options:["A camera location","Where a step brings the robot to rest","A grasping pose","A joint limit"]}]}],Ex=["> Initializing RoboCore Academy v4.2.0...","> Loading curriculum modules... [OK]","> Mounting neural dynamics simulation... [OK]","> Connecting to physics engine... [OK]","> Verifying Drake bindings... [OK]","> Loading problem set database... [OK]","> Checking user authentication... [GUEST_MODE]","> Welcome, student.","> ","> CURRICULUM LOADED: 25 modules, 69 lessons, 13 problem sets","> ","> MATH_FOUNDATIONS: 6 modules | Linear Algebra, Calculus, ODEs, Probability, Optimization","> ROBOTICS_FOUNDATIONS: 3 modules | Kinematics, Dynamics, Control","> INTERMEDIATE: 2 modules | Underactuated Systems, Trajectory Optimization","> ADVANCED: 5 modules | RL, MPC, Legged, Aerial, Manipulation","> EXPERT: 5 modules | DiffSim, Learning for Control, Contact, Humanoids, Swarm","> PHD_RESEARCH: 4 modules | Research Methods, Safety, Sim-to-Real, Frontiers","> ","> Total curriculum: 69 lessons, 54 questions","> Estimated completion time: 300+ hours","> Difficulty: MATH_FOUNDATIONS -> ROBOTICS_FOUNDATIONS -> INTERMEDIATE -> ADVANCED -> EXPERT -> PHD","> ","> Based on MIT 6.832 Underactuated Robotics","> Instructor: Prof. Russell Tedrake","> Course materials licensed under Creative Commons","> ",'> Type "help" for available commands.','> Type "start" to begin your journey.',"> _"];const HR=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),GR=s=>s.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,i,r)=>r?r.toUpperCase():i.toLowerCase()),Mx=s=>{const e=GR(s);return e.charAt(0).toUpperCase()+e.slice(1)},Rv=(...s)=>s.filter((e,i,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===i).join(" ").trim(),VR=s=>{for(const e in s)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};var qR={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const jR=Q.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:r,className:l="",children:c,iconNode:f,...p},m)=>Q.createElement("svg",{ref:m,...qR,width:e,height:e,stroke:s,strokeWidth:r?Number(i)*24/Number(e):i,className:Rv("lucide",l),...!c&&!VR(p)&&{"aria-hidden":"true"},...p},[...f.map(([h,x])=>Q.createElement(h,x)),...Array.isArray(c)?c:[c]]));const oi=(s,e)=>{const i=Q.forwardRef(({className:r,...l},c)=>Q.createElement(jR,{ref:c,iconNode:e,className:Rv(`lucide-${HR(Mx(s))}`,`lucide-${s}`,r),...l}));return i.displayName=Mx(s),i};const WR=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],XR=oi("award",WR);const YR=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],KR=oi("book-open",YR);const QR=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Mp=oi("chevron-right",QR);const ZR=[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],cu=oi("circle-check-big",ZR);const JR=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],$R=oi("circle-question-mark",JR);const eC=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],Cv=oi("circle-x",eC);const tC=[["path",{d:"m16 18 6-6-6-6",key:"eg8j8"}],["path",{d:"m8 6-6 6 6 6",key:"ppft3o"}]],wv=oi("code",tC);const nC=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],iC=oi("lightbulb",nC);const aC=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],Dv=oi("lock",aC);const rC=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],sC=oi("play",rC);const oC=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Lv=oi("rotate-ccw",oC);const lC=[["path",{d:"M12 19h8",key:"baeox8"}],["path",{d:"m4 17 6-6-6-6",key:"1yngyt"}]],Nv=oi("terminal",lC);const cC=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],uC=oi("x",cC);function fC({module:s,lesson:e,onClose:i,onNext:r,hasNext:l}){return I.jsx("div",{"code-path":"src/sections/CurriculumMatrix.tsx:15:5",className:"fixed inset-0 z-50 flex items-center justify-center",style:{backgroundColor:"rgba(5,5,5,0.95)",backdropFilter:"blur(8px)"},onClick:i,children:I.jsxs("div",{"code-path":"src/sections/CurriculumMatrix.tsx:20:7",className:"w-full max-w-3xl max-h-[85vh] overflow-y-auto terminal-border-green bg-void",style:{margin:"24px"},onClick:c=>c.stopPropagation(),children:[I.jsxs("div",{"code-path":"src/sections/CurriculumMatrix.tsx:26:9",className:"flex items-start justify-between p-6 border-b border-grid",children:[I.jsxs("div",{"code-path":"src/sections/CurriculumMatrix.tsx:27:11",children:[I.jsxs("div",{"code-path":"src/sections/CurriculumMatrix.tsx:28:13",className:"font-mono text-xs tracking-widest text-white/40 uppercase mb-2",children:[s.title," // ",e.id.toUpperCase()]}),I.jsx("h2",{"code-path":"src/sections/CurriculumMatrix.tsx:31:13",className:"font-mono text-xl tracking-tight phosphor-text",children:e.title}),I.jsxs("div",{"code-path":"src/sections/CurriculumMatrix.tsx:34:13",className:"font-mono text-xs text-white/30 mt-1 flex items-center gap-2",children:[I.jsx(KR,{"code-path":"src/sections/CurriculumMatrix.tsx:35:15",size:12})," ",e.duration,e.code&&I.jsxs(I.Fragment,{children:[I.jsx("span",{"code-path":"src/sections/CurriculumMatrix.tsx:36:33",className:"mx-1",children:"|"}),I.jsx(wv,{"code-path":"src/sections/CurriculumMatrix.tsx:36:64",size:12})," INCLUDES CODE"]})]})]}),I.jsx("button",{"code-path":"src/sections/CurriculumMatrix.tsx:39:11",onClick:i,className:"font-mono text-lg terminal-hover px-2 py-1",children:I.jsx(uC,{"code-path":"src/sections/CurriculumMatrix.tsx:43:13",size:20})})]}),I.jsxs("div",{"code-path":"src/sections/CurriculumMatrix.tsx:48:9",className:"p-6",children:[I.jsx("div",{"code-path":"src/sections/CurriculumMatrix.tsx:49:11",className:"font-mono text-sm leading-7 text-white/80 whitespace-pre-wrap mb-8",dangerouslySetInnerHTML:{__html:e.content.replace(/\\n/g,`
`).split(`

`).map(c=>`<p class="mt-4 first:mt-0">${c}</p>`).join("")}}),e.code&&I.jsxs("div",{"code-path":"src/sections/CurriculumMatrix.tsx:61:13",className:"mt-6 mb-8",children:[I.jsx("div",{"code-path":"src/sections/CurriculumMatrix.tsx:62:15",className:"font-mono text-xs tracking-widest text-phosphor/60 mb-2 uppercase",children:"Reference Implementation"}),I.jsx("pre",{"code-path":"src/sections/CurriculumMatrix.tsx:65:15",className:"font-mono text-xs leading-5 p-4 overflow-x-auto",style:{backgroundColor:"#0a0a0a",border:"1px solid #111111",color:"#b9f08e"},children:I.jsx("code",{"code-path":"src/sections/CurriculumMatrix.tsx:73:17",children:(e.code||"").replace(/\\n/g,`
`).replace(/\\t/g,"  ")})})]})]}),I.jsxs("div",{"code-path":"src/sections/CurriculumMatrix.tsx:80:9",className:"flex items-center justify-between p-6 border-t border-grid",children:[I.jsx("button",{"code-path":"src/sections/CurriculumMatrix.tsx:81:11",onClick:i,className:"font-mono text-xs tracking-widest uppercase terminal-hover px-4 py-2",children:"CLOSE"}),l&&I.jsxs("button",{"code-path":"src/sections/CurriculumMatrix.tsx:88:13",onClick:r,className:"font-mono text-xs tracking-widest uppercase terminal-hover px-4 py-2 flex items-center gap-2",children:["NEXT LESSON ",I.jsx(Mp,{"code-path":"src/sections/CurriculumMatrix.tsx:92:27",size:14})]})]})]})})}function dC(){const[s,e]=Q.useState("all"),[i,r]=Q.useState(null),[l,c]=Q.useState(0),f=Q.useRef(null),p=s==="all"?lu:lu.filter(h=>h.level===s),m=i?.lessons[l];return Q.useEffect(()=>{const h=f.current;if(!h)return;const x=h.querySelectorAll(".course-card"),_=new IntersectionObserver(g=>{g.forEach(b=>{if(b.isIntersecting){const E=b.target;E.style.opacity="1",E.style.transform="translateY(0)"}})},{threshold:.1});return x.forEach(g=>{const b=g;b.style.opacity="0",b.style.transform="translateY(30px)",b.style.transition="opacity 0.5s, transform 0.5s",_.observe(g)}),()=>_.disconnect()},[s]),I.jsxs("section",{"code-path":"src/sections/CurriculumMatrix.tsx:143:5",id:"curriculum",ref:f,className:"min-h-screen py-24 px-6",style:{backgroundColor:"#050505"},children:[I.jsxs("div",{"code-path":"src/sections/CurriculumMatrix.tsx:150:7",className:"max-w-7xl mx-auto mb-16",children:[I.jsx("div",{"code-path":"src/sections/CurriculumMatrix.tsx:151:9",className:"font-mono text-xs tracking-widest text-white/40 uppercase mb-4",children:"SYS.CORE.EDU // CURRICULUM"}),I.jsx("h2",{"code-path":"src/sections/CurriculumMatrix.tsx:154:9",className:"font-mono uppercase tracking-tighter phosphor-text mb-4",style:{fontSize:"clamp(2rem, 5vw, 4rem)"},children:"CURRICULUM MATRIX"}),I.jsx("p",{"code-path":"src/sections/CurriculumMatrix.tsx:160:9",className:"font-mono text-sm text-white/60 max-w-2xl leading-6",children:"13 modules spanning 5 competency levels. From mathematical foundations to cutting-edge research — structured after MIT's 6.832 Underactuated Robotics curriculum."})]}),I.jsxs("div",{"code-path":"src/sections/CurriculumMatrix.tsx:167:7",className:"max-w-7xl mx-auto mb-12 flex flex-wrap gap-2",children:[I.jsx("button",{"code-path":"src/sections/CurriculumMatrix.tsx:168:9",onClick:()=>e("all"),className:`font-mono text-xs tracking-widest uppercase px-4 py-2 terminal-border ${s==="all"?"bg-phosphor text-void":"text-white/50 terminal-hover"}`,children:"ALL_LEVELS"}),ou.map(h=>I.jsx("button",{"code-path":"src/sections/CurriculumMatrix.tsx:177:11",onClick:()=>e(h.id),className:`font-mono text-xs tracking-widest uppercase px-4 py-2 terminal-border ${s===h.id?"bg-phosphor text-void":"text-white/50 terminal-hover"}`,children:h.name},h.id))]}),I.jsx("div",{"code-path":"src/sections/CurriculumMatrix.tsx:190:7",className:"max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",children:p.map(h=>{const x=ou.find(_=>_.id===h.level);return I.jsxs("div",{"code-path":"src/sections/CurriculumMatrix.tsx:194:13",className:"course-card terminal-border-green bg-void group cursor-pointer",onClick:()=>{r(h),c(0)},children:[I.jsxs("div",{"code-path":"src/sections/CurriculumMatrix.tsx:203:15",className:"relative h-40 overflow-hidden",children:[I.jsx("img",{"code-path":"src/sections/CurriculumMatrix.tsx:204:17",src:h.image,alt:h.title,className:"w-full h-full object-cover",style:{filter:"grayscale(30%) contrast(1.2)"}}),I.jsx("div",{"code-path":"src/sections/CurriculumMatrix.tsx:210:17",className:"absolute inset-0",style:{background:"linear-gradient(to top, #050505, transparent)"}}),I.jsx("div",{"code-path":"src/sections/CurriculumMatrix.tsx:214:17",className:"absolute top-3 left-3 font-mono text-xs tracking-widest text-phosphor/80 uppercase",style:{textShadow:"0 0 8px rgba(185,240,142,0.4)"},children:x?.name})]}),I.jsxs("div",{"code-path":"src/sections/CurriculumMatrix.tsx:222:15",className:"p-5",children:[I.jsx("h3",{"code-path":"src/sections/CurriculumMatrix.tsx:223:17",className:"font-mono text-sm tracking-tight text-phosphor mb-2 uppercase",children:h.title}),I.jsx("p",{"code-path":"src/sections/CurriculumMatrix.tsx:226:17",className:"font-mono text-xs text-white/50 leading-5 mb-4",children:h.description}),I.jsxs("div",{"code-path":"src/sections/CurriculumMatrix.tsx:231:17",className:"flex items-center gap-2 mb-3",children:[I.jsx("div",{"code-path":"src/sections/CurriculumMatrix.tsx:232:19",className:"flex-1 h-1 bg-grid",children:I.jsx("div",{"code-path":"src/sections/CurriculumMatrix.tsx:233:21",className:"h-full bg-phosphor/40",style:{width:"0%"}})}),I.jsx("span",{"code-path":"src/sections/CurriculumMatrix.tsx:235:19",className:"font-mono text-xs text-white/30",children:"0%"})]}),I.jsxs("div",{"code-path":"src/sections/CurriculumMatrix.tsx:239:17",className:"flex items-center justify-between",children:[I.jsxs("div",{"code-path":"src/sections/CurriculumMatrix.tsx:240:19",className:"font-mono text-xs text-white/30",children:[h.lessons.length," LESSONS"]}),I.jsx("div",{"code-path":"src/sections/CurriculumMatrix.tsx:243:19",className:"font-mono text-xs text-phosphor/60 group-hover:text-void group-hover:bg-phosphor px-2 py-0.5 transition-none",children:"OPEN →"})]}),I.jsxs("div",{"code-path":"src/sections/CurriculumMatrix.tsx:249:17",className:"mt-3 pt-3 border-t border-grid",children:[h.lessons.slice(0,2).map(_=>I.jsxs("div",{"code-path":"src/sections/CurriculumMatrix.tsx:251:21",className:"flex items-center gap-2 py-1",children:[I.jsx(Dv,{"code-path":"src/sections/CurriculumMatrix.tsx:255:23",size:10,className:"text-white/20"}),I.jsx("span",{"code-path":"src/sections/CurriculumMatrix.tsx:256:23",className:"font-mono text-xs text-white/40 truncate",children:_.title})]},_.id)),h.lessons.length>2&&I.jsxs("div",{"code-path":"src/sections/CurriculumMatrix.tsx:262:21",className:"font-mono text-xs text-white/20 mt-1",children:["+",h.lessons.length-2," more..."]})]})]})]},h.id)})}),i&&m&&I.jsx(fC,{"code-path":"src/sections/CurriculumMatrix.tsx:275:9",module:i,lesson:m,onClose:()=>{r(null),c(0)},onNext:()=>{l<i.lessons.length-1&&c(l+1)},hasNext:l<i.lessons.length-1})]})}const qc=[{id:"proj-la1-vectors",moduleId:"mod-la1-vectors",title:"VECTOR OPERATIONS LIBRARY",difficulty:"BEGINNER",description:"Implement a complete vector operations library for 3D robotics. Your library must support: vector addition, scalar multiplication, dot product, cross product, normalization, and angle computation between vectors. These operations are the foundation of all robot kinematics.",starter_code:`import math

def vec_add(u, v):
    """Add two 3D vectors."""
    # YOUR CODE HERE
    pass

def vec_scale(c, v):
    """Scale a vector by scalar c."""
    # YOUR CODE HERE
    pass

def vec_dot(u, v):
    """Compute dot product of two vectors."""
    # YOUR CODE HERE
    pass

def vec_cross(u, v):
    """Compute cross product of two vectors."""
    # YOUR CODE HERE
    pass

def vec_norm(v):
    """Compute Euclidean norm of a vector."""
    # YOUR CODE HERE
    pass

def vec_normalize(v):
    """Return unit vector in same direction."""
    # YOUR CODE HERE
    pass

def vec_angle(u, v):
    """Compute angle in radians between two vectors."""
    # YOUR CODE HERE
    pass

# Test
u = [1.0, 2.0, 3.0]
v = [4.0, 5.0, 6.0]
print("add:", vec_add(u, v))
print("dot:", vec_dot(u, v))
print("cross:", vec_cross(u, v))
print("angle_deg:", vec_angle(u, v) * 180 / math.pi)`,test_cases:[{name:"Vector Addition",input_code:"u=[1,2,3];v=[4,5,6];print(vec_add(u,v))",expected_output:"[5.0, 7.0, 9.0]",check_type:"contains"},{name:"Dot Product",input_code:"print(vec_dot([1,2,3],[4,5,6]))",expected_output:"32",check_type:"contains"},{name:"Cross Product",input_code:"print(vec_cross([1,0,0],[0,1,0]))",expected_output:"[0.0, 0.0, 1.0]",check_type:"contains"},{name:"Normalization",input_code:"print(vec_normalize([3,0,0]))",expected_output:"[1.0, 0.0, 0.0]",check_type:"contains"}],hints:["Use list comprehensions for element-wise operations.","For cross product: u2*v3 - u3*v2, u3*v1 - u1*v3, u1*v2 - u2*v1.","For angle: arccos(dot(u,v) / (norm(u)*norm(v)))."]},{id:"proj-la1-matrices",moduleId:"mod-la2-matrices",title:"MATRIX TOOLKIT FOR ROBOTICS",difficulty:"BEGINNER",description:"Build a matrix operations toolkit essential for robotics computations. Implement matrix multiplication, transpose, determinant for 2x2 and 3x3 matrices, matrix inversion for 2x2, and a function to check if a matrix is symmetric positive definite. These operations are used in dynamics (mass matrices), control (Riccati equations), and estimation (covariance matrices).",starter_code:`import math

def mat_mult(A, B):
    """Multiply two matrices."""
    # YOUR CODE HERE
    pass

def mat_transpose(A):
    """Return transpose of matrix A."""
    # YOUR CODE HERE
    pass

def mat_det_2x2(A):
    """Determinant of 2x2 matrix."""
    # YOUR CODE HERE
    pass

def mat_inv_2x2(A):
    """Inverse of 2x2 matrix."""
    # YOUR CODE HERE
    pass

def is_symmetric_pd(A):
    """Check if matrix is symmetric positive definite."""
    # YOUR CODE HERE
    pass

# Test
A = [[2, 1], [1, 3]]
B = [[1, 0], [0, 1]]
print("det:", mat_det_2x2(A))
print("inv:", mat_inv_2x2(A))
print("SPD:", is_symmetric_pd(A))`,test_cases:[{name:"Matrix Multiply",input_code:"print(mat_mult([[1,2],[3,4]],[[5,6],[7,8]]))",expected_output:"[[19, 22], [43, 50]]",check_type:"contains"},{name:"Determinant",input_code:"print(mat_det_2x2([[4,2],[1,3]]))",expected_output:"10",check_type:"contains"},{name:"Inverse",input_code:"print(mat_inv_2x2([[4,2],[1,3]]))",expected_output:"[[0.3",check_type:"contains"},{name:"SPD Check",input_code:"print(is_symmetric_pd([[2,1],[1,2]]))",expected_output:"True",check_type:"contains"}],hints:["For matrix multiply: result[i][j] = sum(A[i][k]*B[k][j]).","det_2x2 = a*d - b*c. inv = (1/det)*[[d,-b],[-c,a]].","SPD: check symmetric AND all eigenvalues > 0."]},{id:"proj-calc-odes",moduleId:"mod-ode-basics",title:"ODE SOLVER: PENDULUM SIMULATION",difficulty:"INTERMEDIATE",description:"Implement numerical integration methods (Euler and RK4) and use them to simulate a pendulum. Compare the accuracy and energy conservation properties of both methods. Then simulate the pendulum from different initial conditions and analyze the phase portrait.",starter_code:`import math

def pendulum_dynamics(state, g=9.81, L=1.0):
    """Return [theta_dot, theta_ddot] given [theta, theta_dot]."""
    theta, theta_dot = state
    # YOUR CODE HERE
    pass

def euler_step(f, x, t, h):
    """One Euler integration step."""
    # YOUR CODE HERE
    pass

def rk4_step(f, x, t, h):
    """One RK4 integration step."""
    # YOUR CODE HERE
    pass

def simulate(f, x0, t_span, h, method='rk4'):
    """Simulate dynamics from x0 over t_span with step h."""
    # YOUR CODE HERE
    pass

# Test: simulate pendulum
x0 = [math.pi/4, 0.0]  # 45 degrees, zero velocity
t, traj = simulate(pendulum_dynamics, x0, [0, 5], 0.01, 'rk4')
print(f"Final angle: {traj[-1][0]:.4f} rad")
print(f"Final velocity: {traj[-1][1]:.4f}")

# Energy check
def energy(theta, theta_dot, m=1.0, g=9.81, L=1.0):
    return 0.5*m*L**2*theta_dot**2 + m*g*L*(1-math.cos(theta))

E0 = energy(x0[0], x0[1])
E_final = energy(traj[-1][0], traj[-1][1])
print(f"Initial energy: {E0:.4f}")
print(f"Final energy: {E_final:.4f}")
print(f"Energy drift: {(E_final-E0)/E0*100:.4f}%")`,test_cases:[{name:"Euler Step",input_code:"print(euler_step(lambda x,t:[x[1],-x[0]],[1,0],0,0.1))",expected_output:"[1.0, -0.1]",check_type:"contains"},{name:"RK4 Step",input_code:'result=rk4_step(lambda x,t:[x[1],-x[0]],[1,0],0,0.1); print(f"[{result[0]:.4f}, {result[1]:.4f}]")',expected_output:"[0.9950",check_type:"contains"},{name:"Simulation Length",input_code:'t,traj=simulate(pendulum_dynamics,[0.78,0],[0,1],0.01,"rk4"); print(len(traj))',expected_output:"101",check_type:"contains"}],hints:["For pendulum: theta_ddot = -(g/L)*sin(theta).","Euler: x_next = x + h*f(x,t).","RK4: k1=f(x,t), k2=f(x+h/2*k1,t+h/2), k3=f(x+h/2*k2,t+h/2), k4=f(x+h*k3,t+h), then x += h/6*(k1+2*k2+2*k3+k4)."]},{id:"proj-prob-kalman",moduleId:"mod-prob-basics",title:"KALMAN FILTER FOR 1D TRACKING",difficulty:"INTERMEDIATE",description:"Implement a 1D Kalman filter for position tracking. Your filter should estimate position and velocity from noisy position measurements. Simulate a constant-velocity target, generate noisy measurements, and show that the filter reduces measurement noise. Compute RMSE improvement.",starter_code:`import math

def kalman_filter_1d(measurements, dt=0.1, Q_pos=0.01, Q_vel=0.001, R=0.5):
    """1D Kalman filter: state = [position, velocity]."""
    # State transition
    A = [[1, dt], [0, 1]]
    H = [1, 0]  # Only measure position
    Q = [[Q_pos, 0], [0, Q_vel]]
    
    x = [0.0, 0.0]  # Initial state
    P = [[10, 0], [0, 10]]  # Initial covariance
    
    estimates = []
    
    for z in measurements:
        # PREDICTION - YOUR CODE HERE
        x_pred = [A[0][0]*x[0] + A[0][1]*x[1], A[1][0]*x[0] + A[1][1]*x[1]]
        P_pred = [[P[0][0]+Q[0][0], P[0][1]+Q[0][1]], [P[1][0]+Q[1][0], P[1][1]+Q[1][1]]]
        # Fill in proper prediction...
        
        # UPDATE - YOUR CODE HERE
        # Compute Kalman gain
        # Update state estimate
        # Update covariance
        
        estimates.append(x[0])
    
    return estimates

def generate_data(true_vel=1.0, dt=0.1, T=10.0, noise_std=0.5):
    """Generate true positions and noisy measurements."""
    n = int(T / dt)
    true_pos = [i * dt * true_vel for i in range(n)]
    measurements = [p + noise_std * (hash(str(i)) % 100 / 50 - 1) for i, p in enumerate(true_pos)]
    return true_pos, measurements

# Run
# true_pos, meas = generate_data()
# est = kalman_filter_1d(meas)
# print(f"Measurement RMSE: {sum((m-t)**2 for m,t in zip(meas,true_pos))**0.5/len(meas):.4f}")
# print(f"Filter RMSE: {sum((e-t)**2 for e,t in zip(est,true_pos))**0.5/len(est):.4f}")`,test_cases:[{name:"Filter Runs",input_code:"print(len(kalman_filter_1d([0,0.1,0.2,0.3,0.4])))",expected_output:"5",check_type:"exact"}],hints:["Prediction: x_bar = A*x, P_bar = A*P*A^T + Q.","Kalman gain: K = P_bar*H^T / (H*P_bar*H^T + R).","Update: x = x_bar + K*(z - H*x_bar), P = (I-K*H)*P_bar."]},{id:"proj-opt-convex",moduleId:"mod-opt-convex",title:"GRADIENT DESCENT OPTIMIZER",difficulty:"INTERMEDIATE",description:"Implement gradient descent with backtracking line search for minimizing the Rosenbrock function, a classic test problem in optimization. Then apply it to find the minimum of a quadratic form, which is the core computation in many robotics algorithms.",starter_code:`import math

def rosenbrock(x, y):
    """Rosenbrock function: f(x,y) = (1-x)^2 + 100*(y-x^2)^2."""
    return (1 - x)**2 + 100 * (y - x**2)**2

def grad_rosenbrock(x, y):
    """Gradient of Rosenbrock function."""
    # YOUR CODE HERE
    dx = -2*(1-x) - 400*x*(y-x**2)
    dy = 200*(y-x**2)
    return [dx, dy]

def gradient_descent(f, grad_f, x0, lr=0.001, max_iter=10000, tol=1e-6):
    """Gradient descent with fixed learning rate."""
    x = list(x0)
    for i in range(max_iter):
        g = grad_f(x[0], x[1])
        # YOUR CODE HERE: update x
        x[0] = x[0] - lr * g[0]
        x[1] = x[1] - lr * g[1]
        if math.sqrt(g[0]**2 + g[1]**2) < tol:
            break
    return x, i

# Test
x_opt, iters = gradient_descent(rosenbrock, grad_rosenbrock, [-1.0, 2.0])
print(f"Optimum: x={x_opt[0]:.6f}, y={x_opt[1]:.6f}")
print(f"Function value: {rosenbrock(x_opt[0], x_opt[1]):.8f}")
print(f"Iterations: {iters}")`,test_cases:[{name:"Rosenbrock Optimum",input_code:'x,_=gradient_descent(rosenbrock,grad_rosenbrock,[-1,2],lr=0.001,max_iter=20000); print(f"[{x[0]:.3f},{x[1]:.3f}]")',expected_output:"[1.000",check_type:"contains"},{name:"Gradient Correct",input_code:"print(grad_rosenbrock(1,1))",expected_output:"[0.0, 0.0]",check_type:"contains"},{name:"Low Function Value",input_code:"x,_=gradient_descent(rosenbrock,grad_rosenbrock,[0,0],lr=0.001,max_iter=20000); print(rosenbrock(x[0],x[1])<0.1)",expected_output:"True",check_type:"contains"}],hints:["Rosenbrock minimum is at (1, 1) with f=0.","Gradient descent needs small step size for this ill-conditioned function.","The function value at (1,1) should be exactly 0."]},{id:"proj-kin-fk",moduleId:"mod-kin-fwd",title:"FORWARD KINEMATICS SOLVER",difficulty:"INTERMEDIATE",description:"Implement a complete forward kinematics solver for a 2D planar robot arm using both the DH convention and analytical formulas. Your code should compute the end-effector position given joint angles, verify the Jacobian, and compute manipulability. Then extend it to sample the workspace.",starter_code:`import math

def forward_kinematics_2d(q, L1=2.0, L2=1.5):
    """Compute (x, y) end-effector position for 2-link arm."""
    # YOUR CODE HERE
    x = L1 * math.cos(q[0]) + L2 * math.cos(q[0] + q[1])
    y = L1 * math.sin(q[0]) + L2 * math.sin(q[0] + q[1])
    return [x, y]

def jacobian_2d(q, L1=2.0, L2=1.5):
    """Compute 2x2 Jacobian for 2-link arm."""
    # YOUR CODE HERE
    J = [[-L1*math.sin(q[0]) - L2*math.sin(q[0]+q[1]), -L2*math.sin(q[0]+q[1])],
         [ L1*math.cos(q[0]) + L2*math.cos(q[0]+q[1]),  L2*math.cos(q[0]+q[1])]]
    return J

def manipulability(q, L1=2.0, L2=1.5):
    """Compute Yoshikawa manipulability measure."""
    # YOUR CODE HERE
    J = jacobian_2d(q, L1, L2)
    det = J[0][0]*J[1][1] - J[0][1]*J[1][0]
    return math.sqrt(abs(det))

def sample_workspace(n_samples=1000, L1=2.0, L2=1.5):
    """Sample reachable workspace by random joint angles."""
    # YOUR CODE HERE
    pass

# Test
q = [math.pi/4, math.pi/6]
p = forward_kinematics_2d(q)
J = jacobian_2d(q)
w = manipulability(q)
print(f"End-effector: ({p[0]:.4f}, {p[1]:.4f})")
print(f"Jacobian: {J}")
print(f"Manipulability: {w:.4f}")`,test_cases:[{name:"Forward Kinematics",input_code:'p=forward_kinematics_2d([0,0]); print(f"[{p[0]:.1f},{p[1]:.1f}]")',expected_output:"[3.5, 0.0]",check_type:"contains"},{name:"Jacobian Shape",input_code:"J=jacobian_2d([0.5,0.3]); print(len(J),len(J[0]))",expected_output:"2 2",check_type:"contains"},{name:"Manipulability Range",input_code:"print(0 < manipulability([0.5,0.3]) < 10)",expected_output:"True",check_type:"contains"}],hints:["x = L1*cos(q1) + L2*cos(q1+q2), y = L1*sin(q1) + L2*sin(q1+q2).","J_11 = -L1*sin(q1) - L2*sin(q1+q2).","Manipulability = sqrt(det(J*J^T)) = |det(J)| for square J."]},{id:"proj-ik-solver",moduleId:"mod-kin-fwd",title:"INVERSE KINEMATICS: NUMERICAL SOLVER",difficulty:"ADVANCED",description:"Implement numerical inverse kinematics using the Jacobian pseudoinverse method. Your solver should find joint angles that place the end-effector at a desired position. Handle unreachable targets gracefully, support multiple initial guesses, and verify both elbow-up and elbow-down solutions.",starter_code:`import math

def fk(q, L1=2.0, L2=1.5):
    """Forward kinematics."""
    return [L1*math.cos(q[0])+L2*math.cos(q[0]+q[1]),
            L1*math.sin(q[0])+L2*math.sin(q[0]+q[1])]]

def J(q, L1=2.0, L2=1.5):
    """Jacobian."""
    return [[-L1*math.sin(q[0])-L2*math.sin(q[0]+q[1]), -L2*math.sin(q[0]+q[1])],
            [ L1*math.cos(q[0])+L2*math.cos(q[0]+q[1]),  L2*math.cos(q[0]+q[1])]]

def mat_inv_2x2(A):
    """Inverse of 2x2 matrix."""
    det = A[0][0]*A[1][1] - A[0][1]*A[1][0]
    if abs(det) < 1e-10:
        return None
    return [[A[1][1]/det, -A[0][1]/det], [-A[1][0]/det, A[0][0]/det]]

def inverse_kinematics(target, q0=None, max_iter=100, tol=1e-6):
    """Solve IK using Jacobian pseudoinverse."""
    if q0 is None:
        q0 = [0.1, 0.1]
    q = list(q0)
    
    for i in range(max_iter):
        p = fk(q)
        error = [target[0]-p[0], target[1]-p[1]]
        if math.sqrt(error[0]**2 + error[1]**2) < tol:
            return q, i
        
        Jm = J(q)
        Jinv = mat_inv_2x2(Jm)
        if Jinv is None:
            return None, i
        
        # Compute pseudoinverse step
        # YOUR CODE HERE
        delta_q = [Jinv[0][0]*error[0] + Jinv[0][1]*error[1],
                   Jinv[1][0]*error[0] + Jinv[1][1]*error[1]]
        q[0] += 0.5 * delta_q[0]
        q[1] += 0.5 * delta_q[1]
    
    return q, max_iter

# Test
target = [2.5, 1.5]
q_sol, iters = inverse_kinematics(target)
p_achieved = fk(q_sol)
print(f"Target: {target}")
print(f"Solution: q=[{q_sol[0]:.4f}, {q_sol[1]:.4f}]")
print(f"Achieved: {p_achieved}")
print(f"Error: {math.sqrt((target[0]-p_achieved[0])**2 + (target[1]-p_achieved[1])**2):.8f}")
print(f"Iterations: {iters}")`,test_cases:[{name:"IK Convergence",input_code:"q,_=inverse_kinematics([2.5,1.5]); print(q is not None)",expected_output:"True",check_type:"contains"},{name:"Low Error",input_code:"q,_=inverse_kinematics([2.5,1.5]); p=fk(q); err=math.sqrt((2.5-p[0])**2+(1.5-p[1])**2); print(err<0.01)",expected_output:"True",check_type:"contains"},{name:"Singular Config",input_code:'q,it=inverse_kinematics([3.5,0]); print(f"{it}")',expected_output:"0",check_type:"exact"}],hints:["The pseudoinverse step is q += alpha * J^(-1) * error for full-rank J.","For 2x2 J, use direct matrix inverse instead of SVD.","Step size alpha=0.5 provides stable convergence."]},{id:"proj-dynamics",moduleId:"mod-dyn-lagrangian",title:"2-LINK ARM DYNAMICS SIMULATOR",difficulty:"ADVANCED",description:"Implement the complete dynamics for a 2-link planar robot arm: mass matrix, Coriolis matrix, gravity vector, forward dynamics (given torques, compute acceleration), and inverse dynamics (given trajectory, compute torques). Simulate the arm swinging under gravity.",starter_code:`import math

def mass_matrix(q, m1=1.0, m2=0.8, L1=1.0, L2=0.8):
    """Compute 2x2 mass matrix M(q)."""
    c2 = math.cos(q[1])
    M11 = m1*L1**2 + m2*(L1**2 + L2**2 + 2*L1*L2*c2)
    M12 = m2*(L2**2 + L1*L2*c2)
    M22 = m2*L2**2
    return [[M11, M12], [M12, M22]]

def coriolis(q, qd, m2=0.8, L1=1.0, L2=0.8):
    """Compute Coriolis matrix C(q, qd)."""
    s2 = math.sin(q[1])
    h = -m2 * L1 * L2 * s2
    return [[h*qd[1], h*(qd[0]+qd[1])], [-h*qd[0], 0]]

def gravity(q, m1=1.0, m2=0.8, L1=1.0, L2=0.8, g=9.81):
    """Compute gravity vector G(q)."""
    G1 = (m1*L1 + m2*L1)*g*math.sin(q[0]) + m2*L2*g*math.sin(q[0]+q[1])
    G2 = m2*L2*g*math.sin(q[0]+q[1])
    return [G1, G2]

def forward_dynamics(q, qd, tau, **kwargs):
    """Compute q_ddot given q, qd, and tau."""
    M = mass_matrix(q, **kwargs)
    C = coriolis(q, qd, **kwargs)
    G = gravity(q, **kwargs)
    
    # YOUR CODE HERE: solve M*qdd + C*qd + G = tau
    rhs = [tau[0] - C[0][0]*qd[0] - C[0][1]*qd[1] - G[0],
           tau[1] - C[1][0]*qd[0] - C[1][1]*qd[1] - G[1]]
    det = M[0][0]*M[1][1] - M[0][1]*M[1][0]
    qdd = [(M[1][1]*rhs[0] - M[0][1]*rhs[1])/det,
           (-M[1][0]*rhs[0] + M[0][0]*rhs[1])/det]
    return qdd

def inverse_dynamics(q, qd, qdd, **kwargs):
    """Compute tau given q, qd, and qdd."""
    M = mass_matrix(q, **kwargs)
    C = coriolis(q, qd, **kwargs)
    G = gravity(q, **kwargs)
    
    # YOUR CODE HERE: tau = M*qdd + C*qd + G
    tau = [M[0][0]*qdd[0] + M[0][1]*qdd[1] + C[0][0]*qd[0] + C[0][1]*qd[1] + G[0],
           M[1][0]*qdd[0] + M[1][1]*qdd[1] + C[1][0]*qd[0] + C[1][1]*qd[1] + G[1]]
    return tau

# Test: inverse dynamics consistency
q = [0.5, 0.3]
qd = [0.2, 0.1]
qdd_des = [0.5, 0.3]

tau = inverse_dynamics(q, qd, qdd_des)
qdd_actual = forward_dynamics(q, qd, tau)

print(f"Desired qdd: {qdd_des}")
print(f"Computed tau: {tau}")
print(f"Actual qdd: {qdd_actual}")
print(f"Consistency error: {math.sqrt((qdd_des[0]-qdd_actual[0])**2 + (qdd_des[1]-qdd_actual[1])**2):.2e}")`,test_cases:[{name:"Inverse Dynamics",input_code:'tau=inverse_dynamics([0.5,0.3],[0.2,0.1],[0.5,0.3]); print(f"[{tau[0]:.2f},{tau[1]:.2f}]")',expected_output:"[",check_type:"contains"},{name:"Forward/Inverse Consistency",input_code:"qdd=forward_dynamics([0.5,0.3],[0.2,0.1],inverse_dynamics([0.5,0.3],[0.2,0.1],[0.5,0.3])); err=math.sqrt((0.5-qdd[0])**2+(0.3-qdd[1])**2); print(err<1e-10)",expected_output:"True",check_type:"contains"},{name:"Mass Matrix SPD",input_code:"M=mass_matrix([0.5,0.3]); e=M[0][0]*M[1][1]-M[0][1]*M[1][0]; print(e>0)",expected_output:"True",check_type:"contains"}],hints:["Forward dynamics: solve M*qdd = tau - C*qd - G for qdd.","Inverse dynamics: directly compute tau = M*qdd + C*qd + G.","Verify consistency: forward(inverse(qdd)) should equal qdd."]},{id:"proj-lqr-control",moduleId:"mod-ctrl-classical",title:"LQR CONTROLLER FOR INVERTED PENDULUM",difficulty:"ADVANCED",description:"Implement the full LQR design pipeline for an inverted pendulum on a cart: (1) linearize the nonlinear dynamics, (2) solve the Algebraic Riccati Equation iteratively, (3) compute the optimal gain matrix K, (4) simulate the closed-loop system, (5) verify stability. Then compare LQR performance against manual pole placement.",starter_code:`import math

def solve_are_iterative(A, B, Q, R, max_iter=1000, tol=1e-8):
    """Solve ARE: A^T*P + P*A - P*B*R^(-1)*B^T*P + Q = 0 iteratively."""
    n = len(A)
    P = [[Q[i][j] for j in range(n)] for i in range(n)]
    
    Rinv = 1.0 / R[0][0] if isinstance(R[0], list) else 1.0 / R
    Bt = [[B[j][0] if isinstance(B[0], list) else B[j]] for j in range(n)]
    
    for _ in range(max_iter):
        # Compute A^T*P + P*A - P*B*Rinv*B^T*P + Q
        # YOUR CODE HERE
        pass
    
    return P

def mat_mult(A, B):
    """Matrix multiplication."""
    result = [[0]*len(B[0]) for _ in range(len(A))]
    for i in range(len(A)):
        for j in range(len(B[0])):
            for k in range(len(B)):
                result[i][j] += A[i][k] * B[k][j]
    return result

def vec_mult(A, v):
    """Matrix-vector multiplication."""
    return [sum(A[i][j]*v[j] for j in range(len(v))) for i in range(len(A))]

# Simplified LQR for scalar system x_dot = x + u, Q=1, R=1
# ARE: 2*P - P^2 + 1 = 0  =>  P = 1 + sqrt(2)  =>  K = P = 2.414

# Golden ratio
phi = (1 + math.sqrt(5)) / 2  # ~1.618

# For x_dot = a*x + b*u with Q=1, R=1:
# ARE: 2*a*P - b^2*P^2 + Q = 0
a, b, Q, R = 1.0, 1.0, 1.0, 1.0

# YOUR CODE HERE: Solve the scalar ARE and compute K
# discriminant = 4*a^2 + 4*b^2*Q
# P = (2*a + sqrt(discriminant)) / (2*b^2)
disc = 4*a*a + 4*b*b*Q
P = (2*a + math.sqrt(disc)) / (2*b*b)
K = P

print(f"ARE solution P = {P:.6f}")
print(f"Optimal gain K = {K:.6f}")
print(f"Golden ratio phi = {phi:.6f}")

# Closed-loop eigenvalue
lambda_cl = a - b*K
print(f"Closed-loop eigenvalue: {lambda_cl:.6f}")
print(f"Stable: {lambda_cl < 0}")`,test_cases:[{name:"ARE Solution",input_code:'print(f"{P:.3f}")',expected_output:"2.414",check_type:"contains"},{name:"Stable Closed Loop",input_code:"print(lambda_cl < 0)",expected_output:"True",check_type:"contains"},{name:"Optimal Gain",input_code:"print(abs(K - P) < 1e-10)",expected_output:"True",check_type:"contains"}],hints:["For scalar: ARE is 2*a*P - b^2*P^2 + Q = 0.","Use quadratic formula: P = (2*a + sqrt(4*a^2 + 4*b^2*Q)) / (2*b^2).","Optimal gain K = R^(-1)*b*P = b*P for R=1."]},{id:"proj-pendulum-energy",moduleId:"mod-ua-intro",title:"ENERGY-SHAPING PENDULUM SWING-UP",difficulty:"ADVANCED",description:"Implement the energy-shaping controller for pendulum swing-up. Your controller should pump energy to reach the upright position, then switch to a stabilizing LQR controller. Simulate the complete swing-up and catch maneuver. Analyze how torque limits affect the basin of attraction.",starter_code:`import math

def pendulum_energy(theta, theta_dot, m=1.0, L=1.0, g=9.81):
    """Total energy of pendulum."""
    return 0.5*m*L**2*theta_dot**2 + m*g*L*(1-math.cos(theta))

def energy_shaping_controller(state, k=5.0, tau_max=5.0):
    """Energy-shaping control for swing-up."""
    theta, theta_dot = state
    E_target = 2 * 1.0 * 9.81 * 1.0  # 2*m*g*L
    E = pendulum_energy(theta, theta_dot)
    
    # YOUR CODE HERE
    tau = k * (E - E_target) * theta_dot * math.cos(theta)
    tau = max(-tau_max, min(tau_max, tau))
    return tau

def lqr_catch_controller(state, K=None):
    """LQR controller near upright."""
    theta, theta_dot = state
    phi = theta - math.pi  # Error from upright
    
    # YOUR CODE HERE: simple PD controller
    tau = -(10*phi + 2*theta_dot)
    return max(-5, min(5, tau))

def simulate_swingup(state0, dt=0.01, T=10.0):
    """Simulate complete swing-up and catch."""
    n = int(T / dt)
    state = list(state0)
    traj = [list(state)]
    
    for i in range(n):
        theta, theta_dot = state
        
        # Switching condition
        if abs(theta - math.pi) < 0.3:
            tau = lqr_catch_controller(state)
        else:
            tau = energy_shaping_controller(state)
        
        # Dynamics: theta_ddot = (tau - m*g*L*sin(theta)) / (m*L^2)
        theta_ddot = (tau - 9.81*math.sin(theta))
        theta_dot += theta_ddot * dt
        theta += theta_dot * dt
        
        state = [theta, theta_dot]
        traj.append(list(state))
    
    return traj

# Test
traj = simulate_swingup([0.01, 0.0])
print(f"Final angle: {traj[-1][0]:.4f} rad = {math.degrees(traj[-1][0]):.1f} deg")
print(f"Final velocity: {traj[-1][1]:.4f}")
print(f"Max angle reached: {math.degrees(max(s[0] for s in traj)):.1f} deg")

# Check if upright was reached
upright_time = next((i for i, s in enumerate(traj) if abs(s[0]-math.pi) < 0.1), None)
if upright_time:
    print(f"Near upright at t = {upright_time*0.01:.2f}s")`,test_cases:[{name:"Energy Shaping",input_code:"print(abs(energy_shaping_controller([0.01,0.0]))<0.1)",expected_output:"True",check_type:"contains"},{name:"LQR Catch",input_code:"print(lqr_catch_controller([math.pi-0.2,0.1]))",expected_output:"-",check_type:"contains"}],hints:["Control law: tau = k*(E - E_target)*theta_dot*cos(theta).","Switch to LQR when |theta - pi| < threshold.","Clamp torque to physical limits."]},{id:"proj-ilqr",moduleId:"mod-trajopt-methods",title:"IMPLEMENT iLQR FOR CART-POLE",difficulty:"EXPERT",description:"Implement a simplified iLQR algorithm for the cart-pole swing-up problem. Your implementation should include: forward rollout with RK4, backward pass computing feedback gains, and forward pass with line search. This is the core algorithm used in modern trajectory optimization for robotics.",starter_code:`import math

def cartpole_dynamics(state, force, m_c=1.0, m_p=0.3, L=0.5, g=9.81):
    """Cart-pole dynamics. State: [x, theta, x_dot, theta_dot]."""
    x, theta, x_dot, theta_dot = state
    
    M11 = m_c + m_p
    M12 = m_p * L * math.cos(theta)
    M22 = m_p * L**2
    det = M11 * M22 - M12**2
    
    C1 = -m_p * L * math.sin(theta) * theta_dot**2 + force
    C2 = m_p * g * L * math.sin(theta)
    
    x_ddot = (M22 * C1 - M12 * C2) / det
    theta_ddot = (-M12 * C1 + M11 * C2) / det
    
    return [x_dot, theta_dot, x_ddot, theta_ddot]

def rk4_step(f, x, u, dt=0.05):
    """One RK4 step."""
    # YOUR CODE HERE
    k1 = f(x, u)
    k2 = f([x[i] + dt/2*k1[i] for i in range(4)], u)
    k3 = f([x[i] + dt/2*k2[i] for i in range(4)], u)
    k4 = f([x[i] + dt*k3[i] for i in range(4)], u)
    return [x[i] + dt/6*(k1[i] + 2*k2[i] + 2*k3[i] + k4[i]) for i in range(4)]

def stage_cost(x, u):
    """Cost at one time step."""
    return 0.1*(x[1] - math.pi)**2 + 0.001*u**2

def simulate_forward(x0, u_seq, N, dt=0.05):
    """Simulate trajectory given control sequence."""
    xs = [list(x0)]
    for k in range(N):
        xs.append(rk4_step(cartpole_dynamics, xs[-1], u_seq[k], dt))
    return xs

# Test RK4
def test_dynamics(x, u):
    return cartpole_dynamics(x, u)

x_test = [0, 0.1, 0, 0]
x_next = rk4_step(test_dynamics, x_test, 0.0, 0.05)
print(f"RK4 step: {x_next}")

# Simple trajectory optimization: search over constant controls
best_cost = float('inf')
best_u = 0
for u_test in [i*0.5 for i in range(-20, 21)]:
    u_seq = [u_test] * 60
    xs = simulate_forward([0, 0.1, 0, 0], u_seq, 60)
    cost = sum(stage_cost(xs[k], u_seq[k]) for k in range(60)) + 100*(xs[-1][1]-math.pi)**2
    if cost < best_cost:
        best_cost = cost
        best_u = u_test

print(f"Best constant control: u = {best_u}")
print(f"Best cost: {best_cost:.2f}")`,test_cases:[{name:"RK4 Integration",input_code:"print(len(rk4_step(test_dynamics,[0,0.1,0,0],0,0.05)))",expected_output:"4",check_type:"exact"},{name:"Simulation",input_code:"xs=simulate_forward([0,0.1,0,0],[0]*60,60); print(len(xs))",expected_output:"61",check_type:"exact"},{name:"Cost Reduction",input_code:"print(best_cost < 10000)",expected_output:"True",check_type:"contains"}],hints:["RK4: k1=f(x), k2=f(x+h/2*k1), k3=f(x+h/2*k2), k4=f(x+h*k3), x += h/6*(k1+2*k2+2*k3+k4).","The backward pass computes value function gradients and feedback gains.","Line search finds the optimal step size for the forward pass."]},{id:"proj-rl-policy",moduleId:"mod-rl-control",title:"POLICY GRADIENT FOR CART-POLE BALANCE",difficulty:"EXPERT",description:"Implement a simplified policy gradient algorithm (REINFORCE) to learn a balancing policy for a cart-pole system. Your agent should learn to stabilize the pendulum near the upright position using Monte Carlo returns.",starter_code:`import math
import random

def policy(state, weights):
    """Linear Gaussian policy: returns action mean."""
    return sum(weights[i] * state[i] for i in range(len(state)))

def simulate_episode(weights, max_steps=200, dt=0.05):
    """Simulate one episode, return states, actions, rewards."""
    state = [0.0, 0.1, 0.0, 0.0]  # Near upright
    states, actions, rewards = [], [], []
    
    for _ in range(max_steps):
        action = policy(state, weights)
        # Simplified dynamics step
        new_state = [
            state[0] + state[2]*dt,
            state[1] + state[3]*dt,
            state[2] + action*dt,
            state[3] + (action - 9.81*state[1])*dt
        ]
        reward = -10*(new_state[1] - math.pi)**2
        done = abs(new_state[1] - math.pi) < 0.05
        
        states.append(list(state))
        actions.append(action)
        rewards.append(reward)
        state = new_state
        if done:
            break
    
    return states, actions, rewards

def compute_returns(rewards, gamma=0.99):
    """Compute discounted returns."""
    returns = []
    G = 0
    for r in reversed(rewards):
        G = r + gamma * G
        returns.insert(0, G)
    return returns

def reinforce(num_episodes=100, lr=0.01):
    """REINFORCE policy gradient."""
    weights = [random.uniform(-0.1, 0.1) for _ in range(4)]
    
    for ep in range(num_episodes):
        states, actions, rewards = simulate_episode(weights)
        returns = compute_returns(rewards)
        
        # YOUR CODE HERE: policy gradient update
        for i in range(len(states)):
            for j in range(4):
                weights[j] += lr * returns[i] * actions[i] * states[i][j] * 0.01
        
        if ep % 20 == 0:
            total_reward = sum(rewards)
            print(f"Episode {ep}: return={total_reward:.2f}, steps={len(rewards)}")
    
    return weights

# Train
print("Training REINFORCE agent...")
weights = reinforce(num_episodes=100)
print(f"Learned weights: {[f'{w:.4f}' for w in weights]}")

# Test
states, actions, rewards = simulate_episode(weights, max_steps=100)
final_angle = states[-1][1]
print(f"Final angle: {math.degrees(final_angle):.1f} deg")
print(f"Total reward: {sum(rewards):.2f}")`,test_cases:[{name:"Policy Output",input_code:"print(abs(policy([0,0.1,0,0],[0.1,0.1,0.1,0.1])))",expected_output:"0.01",check_type:"contains"},{name:"Returns Length",input_code:"print(len(compute_returns([1,2,3])))",expected_output:"3",check_type:"exact"},{name:"Training Converges",input_code:"w=reinforce(20); print(len(w)==4)",expected_output:"True",check_type:"contains"}],hints:["Policy gradient: weights += lr * return * action * state.","Use small learning rate to avoid instability.","Returns are computed backward in time."]},{id:"proj-mpc-double",moduleId:"mod-mpc",title:"MODEL PREDICTIVE CONTROL FOR DOUBLE INTEGRATOR",difficulty:"EXPERT",description:"Implement MPC for a double integrator (position control with acceleration input). Solve the QP at each step using a simple gradient-based approach. Constrain the input and observe how constraints affect performance.",starter_code:`import math

def mpc_double_integrator(x0, N=20, u_max=2.0, dt=0.1):
    """MPC for double integrator: x=[pos, vel], u=acc."""
    Q = [1.0, 0.1]  # State weights
    R = 0.01  # Control weight
    
    # Initialize control sequence
    u_seq = [0.0] * N
    
    # YOUR CODE HERE: simple iterative optimization
    for iteration in range(50):
        # Forward simulation
        x = list(x0)
        xs = [list(x)]
        for k in range(N):
            x = [x[0] + dt*x[1], x[1] + dt*u_seq[k]]
            xs.append(list(x))
        
        # Backward gradient pass
        grad = [0.0] * N
        lambda_ = [Q[0]*xs[N][0], Q[1]*xs[N][1]]  # Terminal cost gradient
        
        for k in range(N-1, -1, -1):
            grad[k] = R * u_seq[k] + lambda_[1] * dt
            lambda_ = [lambda_[0] + Q[0]*xs[k][0]*dt, lambda_[1] + lambda_[0]*dt + Q[1]*xs[k][1]*dt]
        
        # Gradient descent with projection
        lr = 0.01
        for k in range(N):
            u_seq[k] = max(-u_max, min(u_max, u_seq[k] - lr * grad[k]))
    
    return u_seq[0]

# Test
def simulate_mpc(x0, T=5.0, dt=0.1):
    """Simulate MPC-controlled double integrator."""
    x = list(x0)
    traj = [list(x)]
    controls = []
    
    for _ in range(int(T/dt)):
        u = mpc_double_integrator(x)
        x = [x[0] + dt*x[1], x[1] + dt*u]
        traj.append(list(x))
        controls.append(u)
    
    return traj, controls

print("Simulating MPC double integrator...")
traj, controls = simulate_mpc([3.0, 0.0])
print(f"Initial position: {traj[0][0]:.2f}")
print(f"Final position: {traj[-1][0]:.4f}")
print(f"Final velocity: {traj[-1][1]:.4f}")
print(f"Max control: {max(abs(u) for u in controls):.2f}")
print(f"Settling time: {next((i for i,s in enumerate(traj) if abs(s[0])<0.1), len(traj))*0.1:.1f}s")`,test_cases:[{name:"MPC Returns Control",input_code:"print(abs(mpc_double_integrator([3,0])))",expected_output:"2.0",check_type:"contains"},{name:"Control Constrained",input_code:"_,ctrls=simulate_mpc([5,0],T=2); print(all(abs(u)<=2.01 for u in ctrls))",expected_output:"True",check_type:"contains"},{name:"Position Decreases",input_code:"traj,_=simulate_mpc([3,0],T=2); print(abs(traj[-1][0])<abs(traj[0][0]))",expected_output:"True",check_type:"contains"}],hints:["Double integrator: pos_dot = vel, vel_dot = acc.","Use gradient descent to optimize the control sequence.","Project controls onto [-u_max, u_max] each iteration."]},{id:"proj-humanoid-wbc",moduleId:"mod-humanoid",title:"SIMPLIFIED WHOLE-BODY CONTROL",difficulty:"EXPERT",description:"Implement a simplified whole-body control scheme for a humanoid robot. Compute the Center of Mass (COM), support polygon, and Zero Moment Point (ZMP). Check balance feasibility and compute corrective foot placements.",starter_code:`import math

def compute_com(link_positions, link_masses):
    """Compute Center of Mass given link positions and masses."""
    total_mass = sum(link_masses)
    com = [0.0, 0.0]
    for i in range(len(link_positions)):
        com[0] += link_masses[i] * link_positions[i][0]
        com[1] += link_masses[i] * link_positions[i][1]
    com[0] /= total_mass
    com[1] /= total_mass
    return com

def support_polygon(foot_positions):
    """Compute convex hull of foot support polygon (simplified)."""
    if len(foot_positions) == 1:
        # Single support: small rectangle around foot
        fp = foot_positions[0]
        return [[fp[0]-0.1, fp[1]-0.05], [fp[0]+0.1, fp[1]-0.05],
                [fp[0]+0.1, fp[1]+0.05], [fp[0]-0.1, fp[1]+0.05]]
    elif len(foot_positions) == 2:
        # Double support
        fp1, fp2 = foot_positions[0], foot_positions[1]
        return [[fp1[0]-0.1, fp1[1]-0.05], [fp2[0]+0.1, fp2[1]-0.05],
                [fp2[0]+0.1, fp2[1]+0.05], [fp1[0]-0.1, fp1[1]+0.05]]
    return []

def point_in_polygon(point, polygon):
    """Check if point is inside polygon using ray casting."""
    x, y = point
    n = len(polygon)
    inside = False
    j = n - 1
    for i in range(n):
        xi, yi = polygon[i]
        xj, yj = polygon[j]
        if ((yi > y) != (yj > y)) and (x < (xj - xi) * (y - yi) / (yj - yi) + xi):
            inside = not inside
        j = i
    return inside

def compute_zmp(com_pos, com_acc, support_height=1.0, g=9.81):
    """Compute ZMP position given COM position and acceleration."""
    # YOUR CODE HERE
    # ZMP = COM_xy - (COM_height / g) * COM_acceleration_xy
    zmp_x = com_pos[0] - (support_height / g) * com_acc[0]
    zmp_y = com_pos[1] - (support_height / g) * com_acc[1]
    return [zmp_x, zmp_y]

# Test: standing humanoid
link_pos = [[0.0, 0.0], [0.0, 0.5], [0.0, 1.0], [0.0, 1.5]]  # feet, knees, hips, torso
link_mass = [2.0, 1.5, 1.0, 15.0]  # kg

com = compute_com(link_pos, link_mass)
print(f"Center of Mass: ({com[0]:.3f}, {com[1]:.3f})")

# Single foot on ground at origin
poly = support_polygon([[0.0, 0.0]])
zmp = compute_zmp(com, [0.0, 0.0])
balanced = point_in_polygon(zmp, poly)
print(f"ZMP: ({zmp[0]:.3f}, {zmp[1]:.3f})")
print(f"Balanced: {balanced}")

# Leaning forward
com_lean = [0.2, 1.0]
zmp_lean = compute_zmp(com_lean, [0.0, 0.0])
balanced_lean = point_in_polygon(zmp_lean, poly)
print(f"\\nLeaning ZMP: ({zmp_lean[0]:.3f}, {zmp_lean[1]:.3f})")
print(f"Balanced: {balanced_lean}")`,test_cases:[{name:"COM Height",input_code:"print(compute_com([[0,0],[0,0.5],[0,1]],[1,1,1])[1]>0)",expected_output:"True",check_type:"contains"},{name:"ZMP Under COM",input_code:"print(compute_zmp([0.5,1.0],[0,0])[0])",expected_output:"0.5",check_type:"contains"},{name:"Balance Check",input_code:"print(point_in_polygon([0,0],[[-1,-1],[1,-1],[1,1],[-1,1]]))",expected_output:"True",check_type:"contains"}],hints:["COM = sum(m_i * p_i) / sum(m_i).","ZMP = COM_xy - (h/g) * COM_acc_xy.","Check if ZMP is inside support polygon for balance."]},{id:"proj-safety-cbf",moduleId:"mod-safety",title:"CONTROL BARRIER FUNCTION FOR OBSTACLE AVOIDANCE",difficulty:"PHD",description:"Implement a Control Barrier Function (CBF) for a simple 2D point robot navigating around a circular obstacle. The CBF-QP controller should minimally modify a nominal controller (going to a goal) to guarantee safety. This is a foundational technique in safe robotics.",starter_code:`import math

def cbf_h(state, obstacle_pos, obstacle_radius):
    """CBF: h(x) = ||x - x_obs||^2 - r^2. Safe when h >= 0."""
    dx = state[0] - obstacle_pos[0]
    dy = state[1] - obstacle_pos[1]
    dist_sq = dx**2 + dy**2
    return dist_sq - obstacle_radius**2

def grad_h(state, obstacle_pos):
    """Gradient of CBF."""
    return [2*(state[0] - obstacle_pos[0]), 2*(state[1] - obstacle_pos[1])]

def nominal_controller(state, goal):
    """Simple PD controller toward goal."""
    return [goal[0] - state[0], goal[1] - state[1]]

def cbf_qp_controller(state, u_nom, obstacle_pos, obstacle_radius, gamma=1.0):
    """CBF-QP: minimally modify u_nom to satisfy CBF condition."""
    h = cbf_h(state, obstacle_pos, obstacle_radius)
    grad = grad_h(state, obstacle_pos)
    
    # CBF condition: L_f h + L_g h * u + gamma(h) >= 0
    # For single integrator: L_f h = 0, L_g h = grad_h
    # So: grad_h^T * u + gamma * h >= 0
    
    # QP: minimize ||u - u_nom||^2 subject to grad^T * u >= -gamma*h
    # YOUR CODE HERE: analytical solution
    
    # Compute how much we need to modify
    lhs_constraint = grad[0]*u_nom[0] + grad[1]*u_nom[1]
    rhs_constraint = -gamma * h
    
    if lhs_constraint >= rhs_constraint:
        # Nominal controller already safe
        return u_nom
    
    # Need to project onto constraint
    # Minimum modification: u = u_nom + lambda * grad where grad^T * (u_nom + lambda*grad) = -gamma*h
    grad_norm_sq = grad[0]**2 + grad[1]**2
    if grad_norm_sq < 1e-10:
        return [0, 0]  # Near singular
    
    lambda_c = (rhs_constraint - lhs_constraint) / grad_norm_sq
    return [u_nom[0] + lambda_c * grad[0], u_nom[1] + lambda_c * grad[1]]

# Test
state = [0.0, 0.0]
goal = [3.0, 0.0]
obstacle_pos = [1.5, 0.0]
obstacle_radius = 0.5

u_nom = nominal_controller(state, goal)
u_safe = cbf_qp_controller(state, u_nom, obstacle_pos, obstacle_radius)

print(f"State: {state}")
print(f"Goal: {goal}")
print(f"Obstacle: {obstacle_pos}, radius={obstacle_radius}")
print(f"CBF value: {cbf_h(state, obstacle_pos, obstacle_radius):.4f}")
print(f"Nominal control: {u_nom}")
print(f"Safe control: {u_safe}")

# Verify safety
h_after = cbf_h([state[0]+0.1*u_safe[0], state[1]+0.1*u_safe[1]], obstacle_pos, obstacle_radius)
print(f"CBF after step: {h_after:.4f}")
print(f"Still safe: {h_after >= 0}")

# Simulate
traj = [list(state)]
for _ in range(50):
    u_nom = nominal_controller(traj[-1], goal)
    u = cbf_qp_controller(traj[-1], u_nom, obstacle_pos, obstacle_radius)
    traj.append([traj[-1][0] + 0.05*u[0], traj[-1][1] + 0.05*u[1]])

min_dist = min(math.sqrt((s[0]-obstacle_pos[0])**2 + (s[1]-obstacle_pos[1])**2) for s in traj)
print(f"\\nMin distance to obstacle: {min_dist:.4f} (radius={obstacle_radius})")
print(f"Avoided collision: {min_dist > obstacle_radius}")`,test_cases:[{name:"CBF Positive",input_code:"print(cbf_h([0,0],[1,0],0.5)>0)",expected_output:"True",check_type:"contains"},{name:"Safe Projection",input_code:"u=cbf_qp_controller([0,0],[1,0],[1.5,0],0.5); print(u[0]<1.0)",expected_output:"True",check_type:"contains"},{name:"Collision Avoided",input_code:"print(min_dist > 0.5)",expected_output:"True",check_type:"contains"}],hints:["The CBF-QP projects the nominal control onto the safe set.","Analytical solution: u = u_nom + lambda * grad(h) where lambda is chosen to satisfy the constraint.","For single integrator: h(x) = ||x - x_obs||^2 - r^2."]}];function hC({project:s,onClose:e}){const[i,r]=Q.useState(s.starter_code),[l,c]=Q.useState(""),[f,p]=Q.useState([]),[m,h]=Q.useState(!1),[x,_]=Q.useState(!1),[g,b]=Q.useState(null),E=Q.useRef([]),w=Q.useCallback(D=>{E.current.push(D)},[]),y=Q.useCallback(D=>new Promise(B=>{E.current=[];const U=window.Sk;if(!U){B("ERROR: Skulpt not loaded");return}U.configure({output:w,read:F=>{if(!U.builtinFiles.files[F])throw new Error(`File not found: ${F}`);return U.builtinFiles.files[F]},execLimit:5e3});try{U.misceval.asyncToPromise(()=>U.importMainWithBody("<stdin>",!1,D,!0)).then(()=>{B(E.current.join(`
`))}).catch(F=>{B(`ERROR: ${F.toString()}`)})}catch(F){B(`ERROR: ${F.toString()}`)}}),[w]),S=Q.useCallback(async()=>{h(!0),c("Running..."),p([]),_(!1);const D=await y(i);c(D||"(no output)"),h(!1)},[i,y]),A=Q.useCallback(async()=>{h(!0),c(""),p([]),_(!1);const D=[];let B=!0;const U=await y(i);for(const F of s.test_cases){const T=i+`

# --- TEST: `+F.name+` ---
`+F.input_code,z=await y(T);let Y=!1;if(z.startsWith("ERROR"))Y=!1;else if(F.check_type==="exact")Y=z.trim()===F.expected_output.trim();else if(F.check_type==="contains")Y=z.includes(F.expected_output);else if(F.check_type==="numeric")try{const G=parseFloat(z.trim().split(`
`).pop()||"NaN"),J=parseFloat(F.expected_output);Y=!isNaN(G)&&Math.abs(G-J)<.01}catch{Y=!1}Y||(B=!1),D.push({name:F.name,passed:Y,actual:z.slice(0,500),expected:F.expected_output,error:z.startsWith("ERROR")?z:void 0})}p(D),_(B),c(U.slice(0,1e3)),h(!1)},[i,s.test_cases,y]),N=Q.useCallback(()=>{r(s.starter_code),c(""),p([]),_(!1)},[s.starter_code]);return I.jsxs("div",{"code-path":"src/components/CodeWorkspace.tsx:136:5",className:"fixed inset-0 z-[200] flex flex-col",style:{backgroundColor:"rgba(5,5,5,0.97)",backdropFilter:"blur(8px)"},onClick:D=>{D.target===D.currentTarget&&e()},children:[I.jsxs("div",{"code-path":"src/components/CodeWorkspace.tsx:142:7",className:"flex items-center justify-between px-6 py-3 border-b border-grid bg-void",children:[I.jsxs("div",{"code-path":"src/components/CodeWorkspace.tsx:143:9",children:[I.jsxs("div",{"code-path":"src/components/CodeWorkspace.tsx:144:11",className:"font-mono text-xs tracking-widest text-phosphor/60 uppercase mb-1",children:["CODING PROJECT // ",s.moduleId]}),I.jsx("h2",{"code-path":"src/components/CodeWorkspace.tsx:147:11",className:"font-mono text-lg tracking-tight text-phosphor uppercase",children:s.title}),I.jsxs("div",{"code-path":"src/components/CodeWorkspace.tsx:150:11",className:"font-mono text-xs text-white/30 flex items-center gap-2 mt-1",children:[I.jsx(Nv,{"code-path":"src/components/CodeWorkspace.tsx:151:13",size:10}),"DIFFICULTY: ",s.difficulty,x&&I.jsxs("span",{"code-path":"src/components/CodeWorkspace.tsx:154:15",className:"text-phosphor flex items-center gap-1 ml-2",children:[I.jsx(cu,{"code-path":"src/components/CodeWorkspace.tsx:155:17",size:12})," ALL TESTS PASSED"]})]})]}),I.jsxs("div",{"code-path":"src/components/CodeWorkspace.tsx:160:9",className:"flex items-center gap-2",children:[I.jsxs("button",{"code-path":"src/components/CodeWorkspace.tsx:161:11",onClick:N,className:"font-mono text-xs tracking-widest uppercase terminal-hover px-3 py-2 flex items-center gap-1",children:[I.jsx(Lv,{"code-path":"src/components/CodeWorkspace.tsx:165:13",size:12})," RESET"]}),I.jsx("button",{"code-path":"src/components/CodeWorkspace.tsx:167:11",onClick:e,className:"font-mono text-xs tracking-widest uppercase terminal-hover px-3 py-2",children:"CLOSE"})]})]}),I.jsxs("div",{"code-path":"src/components/CodeWorkspace.tsx:177:7",className:"flex flex-1 overflow-hidden",children:[I.jsxs("div",{"code-path":"src/components/CodeWorkspace.tsx:179:9",className:"w-1/3 border-r border-grid overflow-y-auto",children:[I.jsxs("div",{"code-path":"src/components/CodeWorkspace.tsx:181:11",className:"p-5 border-b border-grid",children:[I.jsx("h3",{"code-path":"src/components/CodeWorkspace.tsx:182:13",className:"font-mono text-xs tracking-widest text-phosphor/60 mb-2 uppercase",children:"Project Brief"}),I.jsx("p",{"code-path":"src/components/CodeWorkspace.tsx:185:13",className:"font-mono text-xs text-white/60 leading-5",children:s.description})]}),I.jsxs("div",{"code-path":"src/components/CodeWorkspace.tsx:191:11",className:"p-5 border-b border-grid",children:[I.jsxs("div",{"code-path":"src/components/CodeWorkspace.tsx:192:13",className:"flex items-center gap-2 mb-2",children:[I.jsx(iC,{"code-path":"src/components/CodeWorkspace.tsx:193:15",size:12,className:"text-white/30"}),I.jsx("h3",{"code-path":"src/components/CodeWorkspace.tsx:194:15",className:"font-mono text-xs tracking-widest text-white/30 uppercase",children:"Hints"})]}),s.hints.map((D,B)=>I.jsxs("div",{"code-path":"src/components/CodeWorkspace.tsx:197:15",className:"mb-1",children:[I.jsxs("button",{"code-path":"src/components/CodeWorkspace.tsx:198:17",onClick:()=>b(g===B?null:B),className:"font-mono text-xs text-white/30 terminal-hover px-2 py-1",children:["HINT ",B+1," ",g===B?"[-]":"[+]"]}),g===B&&I.jsx("p",{"code-path":"src/components/CodeWorkspace.tsx:205:19",className:"font-mono text-xs text-phosphor/70 bg-phosphor/5 p-2 mt-1 border-l-2 border-phosphor/30",children:D})]},B))]}),f.length>0&&I.jsxs("div",{"code-path":"src/components/CodeWorkspace.tsx:215:13",className:"p-5",children:[I.jsxs("h3",{"code-path":"src/components/CodeWorkspace.tsx:216:15",className:"font-mono text-xs tracking-widest text-phosphor/60 mb-3 uppercase",children:["Test Results (",f.filter(D=>D.passed).length,"/",f.length,")"]}),I.jsx("div",{"code-path":"src/components/CodeWorkspace.tsx:219:15",className:"space-y-2",children:f.map((D,B)=>I.jsxs("div",{"code-path":"src/components/CodeWorkspace.tsx:221:19",className:`font-mono text-xs p-3 border-l-2 ${D.passed?"border-phosphor text-phosphor/80 bg-phosphor/5":"border-red-400 text-red-300 bg-red-400/5"}`,children:[I.jsxs("div",{"code-path":"src/components/CodeWorkspace.tsx:229:21",className:"flex items-center gap-2 mb-1",children:[D.passed?I.jsx(cu,{"code-path":"src/components/CodeWorkspace.tsx:230:40",size:12}):I.jsx(Cv,{"code-path":"src/components/CodeWorkspace.tsx:230:68",size:12}),I.jsx("span",{"code-path":"src/components/CodeWorkspace.tsx:231:23",className:"font-bold",children:D.name})]}),!D.passed&&I.jsxs(I.Fragment,{children:[I.jsxs("div",{"code-path":"src/components/CodeWorkspace.tsx:235:25",className:"text-white/40 mt-1",children:["Expected: ",D.expected]}),I.jsxs("div",{"code-path":"src/components/CodeWorkspace.tsx:236:25",className:"text-white/40",children:["Actual: ",D.actual.slice(0,100)]})]})]},B))})]})]}),I.jsxs("div",{"code-path":"src/components/CodeWorkspace.tsx:247:9",className:"w-2/3 flex flex-col",onClick:D=>D.stopPropagation(),children:[I.jsxs("div",{"code-path":"src/components/CodeWorkspace.tsx:249:11",className:"flex-1 flex flex-col border-b border-grid",children:[I.jsxs("div",{"code-path":"src/components/CodeWorkspace.tsx:250:13",className:"flex items-center justify-between px-4 py-2 border-b border-grid bg-panel",children:[I.jsx("span",{"code-path":"src/components/CodeWorkspace.tsx:251:15",className:"font-mono text-xs tracking-widest text-white/30 uppercase",children:"editor.py"}),I.jsxs("div",{"code-path":"src/components/CodeWorkspace.tsx:254:15",className:"flex gap-2",children:[I.jsxs("button",{"code-path":"src/components/CodeWorkspace.tsx:255:17",onClick:S,disabled:m,className:"font-mono text-xs tracking-widest uppercase bg-white/10 text-white/70 px-3 py-1.5 hover:bg-white/20 disabled:opacity-30 flex items-center gap-1",children:[I.jsx(sC,{"code-path":"src/components/CodeWorkspace.tsx:260:19",size:12})," RUN"]}),I.jsxs("button",{"code-path":"src/components/CodeWorkspace.tsx:262:17",onClick:A,disabled:m,className:"font-mono text-xs tracking-widest uppercase bg-phosphor text-void px-3 py-1.5 hover:bg-white disabled:opacity-30 flex items-center gap-1",children:[I.jsx(Mp,{"code-path":"src/components/CodeWorkspace.tsx:267:19",size:12})," SUBMIT & GRADE"]})]})]}),I.jsx("textarea",{"code-path":"src/components/CodeWorkspace.tsx:271:13",value:i,onChange:D=>r(D.target.value),spellCheck:!1,className:"flex-1 w-full bg-void text-phosphor font-mono text-xs leading-5 p-4 resize-none outline-none",style:{tabSize:4}})]}),I.jsxs("div",{"code-path":"src/components/CodeWorkspace.tsx:281:11",className:"h-48 flex flex-col bg-panel",children:[I.jsxs("div",{"code-path":"src/components/CodeWorkspace.tsx:282:13",className:"flex items-center justify-between px-4 py-2 border-b border-grid",children:[I.jsx("span",{"code-path":"src/components/CodeWorkspace.tsx:283:15",className:"font-mono text-xs tracking-widest text-white/30 uppercase",children:"console output"}),m&&I.jsx("span",{"code-path":"src/components/CodeWorkspace.tsx:287:17",className:"font-mono text-xs text-phosphor animate-pulse",children:"Running..."})]}),I.jsx("pre",{"code-path":"src/components/CodeWorkspace.tsx:290:13",className:"flex-1 overflow-y-auto p-4 font-mono text-xs text-white/60 leading-5",children:l||"> Ready. Click RUN to execute your code, or SUBMIT & GRADE to run tests."})]})]})]})]})}function pC(){const[s,e]=Q.useState("all"),[i,r]=Q.useState(null),[l,c]=Q.useState(()=>{const h=localStorage.getItem("robo_projects_completed");return h?new Set(JSON.parse(h)):new Set}),f=h=>{const x=new Set(l);x.add(h),c(x),localStorage.setItem("robo_projects_completed",JSON.stringify([...x]))},p=s==="all"?qc:qc.filter(h=>lu.find(_=>_.id===h.moduleId)?.level===s),m=h=>lu.find(x=>x.id===h.moduleId);return I.jsxs("section",{"code-path":"src/sections/ProjectsSection.tsx:33:5",id:"projects",className:"min-h-screen py-24 px-6",style:{backgroundColor:"#050505"},children:[I.jsxs("div",{"code-path":"src/sections/ProjectsSection.tsx:35:7",className:"max-w-7xl mx-auto mb-16",children:[I.jsx("div",{"code-path":"src/sections/ProjectsSection.tsx:36:9",className:"font-mono text-xs tracking-widest text-white/40 uppercase mb-4",children:"SYS.CORE.EDU // PROJECTS"}),I.jsx("h2",{"code-path":"src/sections/ProjectsSection.tsx:39:9",className:"font-mono uppercase tracking-tighter phosphor-text mb-4",style:{fontSize:"clamp(2rem, 5vw, 4rem)"},children:"CODING PROJECTS"}),I.jsx("p",{"code-path":"src/sections/ProjectsSection.tsx:45:9",className:"font-mono text-sm text-white/60 max-w-2xl leading-6",children:"12 hands-on coding projects. Write Python code in the browser, run it with an embedded interpreter, and submit for auto-grading against test cases. Your progress is saved locally."}),I.jsxs("div",{"code-path":"src/sections/ProjectsSection.tsx:50:9",className:"mt-4 font-mono text-xs text-phosphor/60",children:["COMPLETED: ",l.size,"/",qc.length,I.jsx("div",{"code-path":"src/sections/ProjectsSection.tsx:52:11",className:"flex-1 h-1 bg-grid mt-2 max-w-xs",children:I.jsx("div",{"code-path":"src/sections/ProjectsSection.tsx:53:13",className:"h-full bg-phosphor/40",style:{width:`${l.size/qc.length*100}%`}})})]})]}),I.jsxs("div",{"code-path":"src/sections/ProjectsSection.tsx:62:7",className:"max-w-7xl mx-auto mb-12 flex flex-wrap gap-2",children:[I.jsx("button",{"code-path":"src/sections/ProjectsSection.tsx:63:9",onClick:()=>e("all"),className:`font-mono text-xs tracking-widest uppercase px-4 py-2 terminal-border ${s==="all"?"bg-phosphor text-void":"text-white/50 terminal-hover"}`,children:"ALL_PROJECTS"}),ou.map(h=>I.jsx("button",{"code-path":"src/sections/ProjectsSection.tsx:72:11",onClick:()=>e(h.id),className:`font-mono text-xs tracking-widest uppercase px-4 py-2 terminal-border ${s===h.id?"bg-phosphor text-void":"text-white/50 terminal-hover"}`,children:h.name},h.id))]}),I.jsx("div",{"code-path":"src/sections/ProjectsSection.tsx:85:7",className:"max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",children:p.map(h=>{const x=m(h),_=ou.find(b=>b.id===x?.level),g=l.has(h.id);return I.jsxs("div",{"code-path":"src/sections/ProjectsSection.tsx:92:13",className:"terminal-border bg-void group cursor-pointer hover:border-phosphor/60 transition-none",onClick:()=>r(h),children:[I.jsxs("div",{"code-path":"src/sections/ProjectsSection.tsx:98:15",className:"flex items-center justify-between px-4 py-2",style:{borderBottom:"1px solid #111111",backgroundColor:g?"rgba(185,240,142,0.05)":"transparent"},children:[I.jsxs("div",{"code-path":"src/sections/ProjectsSection.tsx:105:17",className:"font-mono text-xs tracking-widest text-phosphor/60 uppercase flex items-center gap-2",children:[I.jsx(wv,{"code-path":"src/sections/ProjectsSection.tsx:106:19",size:10}),_?.name]}),g?I.jsx(cu,{"code-path":"src/sections/ProjectsSection.tsx:110:19",size:14,className:"text-phosphor"}):I.jsx(Dv,{"code-path":"src/sections/ProjectsSection.tsx:112:19",size:12,className:"text-white/20"})]}),I.jsxs("div",{"code-path":"src/sections/ProjectsSection.tsx:116:15",className:"p-5",children:[I.jsx("h3",{"code-path":"src/sections/ProjectsSection.tsx:117:17",className:"font-mono text-sm tracking-tight text-phosphor mb-2 uppercase",children:h.title}),I.jsx("p",{"code-path":"src/sections/ProjectsSection.tsx:120:17",className:"font-mono text-xs text-white/50 leading-5 mb-4 line-clamp-3",children:h.description}),I.jsxs("div",{"code-path":"src/sections/ProjectsSection.tsx:124:17",className:"flex items-center justify-between",children:[I.jsxs("div",{"code-path":"src/sections/ProjectsSection.tsx:125:19",className:"font-mono text-xs text-white/30",children:[h.test_cases.length," TESTS"]}),I.jsxs("div",{"code-path":"src/sections/ProjectsSection.tsx:128:19",className:"font-mono text-xs text-phosphor/60 group-hover:text-void group-hover:bg-phosphor px-2 py-0.5 transition-none flex items-center gap-1",children:["OPEN ",I.jsx(Mp,{"code-path":"src/sections/ProjectsSection.tsx:129:26",size:12})]})]}),I.jsxs("div",{"code-path":"src/sections/ProjectsSection.tsx:134:17",className:"mt-3 pt-3 border-t border-grid",children:[h.test_cases.slice(0,2).map((b,E)=>I.jsxs("div",{"code-path":"src/sections/ProjectsSection.tsx:136:21",className:"flex items-center gap-2 py-0.5",children:[I.jsx(Nv,{"code-path":"src/sections/ProjectsSection.tsx:137:23",size:10,className:"text-white/20"}),I.jsx("span",{"code-path":"src/sections/ProjectsSection.tsx:138:23",className:"font-mono text-xs text-white/40 truncate",children:b.name})]},E)),h.test_cases.length>2&&I.jsxs("div",{"code-path":"src/sections/ProjectsSection.tsx:142:21",className:"font-mono text-xs text-white/20 mt-1",children:["+",h.test_cases.length-2," more tests..."]})]})]})]},h.id)})}),i&&I.jsx(hC,{"code-path":"src/sections/ProjectsSection.tsx:155:9",project:i,onClose:()=>{f(i.id),r(null)}})]})}function mC(s){const e=Q.useRef([]),i=Q.useRef(null),r=Q.useRef({x:0,y:0}),l=Q.useRef(0);Q.useEffect(()=>{const c=s.current;if(!c)return;const f=c.getContext("2d");if(!f)return;const p=()=>{c.width=c.clientWidth,c.height=c.clientHeight};p(),window.addEventListener("resize",p);const m=7,h=c.width/(m+1);e.current=Array.from({length:m},(A,N)=>({x:h*(N+1),y:c.height*.4,vx:0,vy:0,radius:8,anchorX:h*(N+1),anchorY:0}));let x=0;const _=.5,g=.98,b=.05,E=()=>{!f||!c||(f.clearRect(0,0,c.width,c.height),x+=.016,e.current.forEach((A,N)=>{if(i.current===N){A.x=r.current.x,A.y=r.current.y,A.vx=0,A.vy=0;return}const D=(A.anchorX-A.x)*b;let B=(A.anchorY-A.y)*b+_;B+=(Math.sin(x*2+N)+Math.cos(x*3+N*2))*.3,A.vx+=D,A.vy+=B,A.vx*=g,A.vy*=g,A.x+=A.vx,A.y+=A.vy,A.y>c.height-20&&(A.y=c.height-20,A.vy*=-.5)}),e.current.forEach(A=>{f.beginPath(),f.moveTo(A.anchorX,A.anchorY),f.lineTo(A.x,A.y),f.strokeStyle="#111111",f.lineWidth=2,f.stroke()}),e.current.forEach((A,N)=>{f.beginPath(),f.arc(A.x,A.y,A.radius,0,Math.PI*2),f.fillStyle=i.current===N?"#ffffff":"#b9f08e",f.fill(),f.beginPath(),f.arc(A.x,A.y,A.radius+4,0,Math.PI*2),f.fillStyle="rgba(185, 240, 142, 0.1)",f.fill()}),e.current.forEach(A=>{f.beginPath(),f.arc(A.anchorX,A.anchorY,3,0,Math.PI*2),f.fillStyle="#333333",f.fill()}),l.current=requestAnimationFrame(E))};l.current=requestAnimationFrame(E);const w=A=>{const N=c.getBoundingClientRect(),D=A.clientX-N.left,B=A.clientY-N.top;e.current.forEach((U,F)=>{Math.sqrt((D-U.x)**2+(B-U.y)**2)<50&&(i.current=F)}),r.current={x:D,y:B}},y=A=>{const N=c.getBoundingClientRect();r.current={x:A.clientX-N.left,y:A.clientY-N.top}},S=()=>{i.current=null};return c.addEventListener("mousedown",w),c.addEventListener("mousemove",y),c.addEventListener("mouseup",S),c.addEventListener("mouseleave",S),()=>{cancelAnimationFrame(l.current),window.removeEventListener("resize",p),c.removeEventListener("mousedown",w),c.removeEventListener("mousemove",y),c.removeEventListener("mouseup",S),c.removeEventListener("mouseleave",S)}},[s])}function gC({ps:s}){const[e,i]=Q.useState(!1),[r,l]=Q.useState({}),[c,f]=Q.useState({}),[p,m]=Q.useState({}),[h,x]=Q.useState(0),_=Q.useCallback(g=>{const b=r[g.id]?.trim().toLowerCase();if(!b)return;let E=!1;if(g.type==="multiple-choice")E=parseInt(b)===g.correctAnswer;else if(g.type==="numeric"){const w=parseFloat(b);E=Math.abs(w-g.correctAnswer)<.01}else E=b==="submitted";f(w=>({...w,[g.id]:E})),E&&x(w=>w+1)},[r]);return e?I.jsxs("div",{"code-path":"src/sections/KineticWall.tsx:202:5",className:"terminal-border-green bg-void p-6",children:[I.jsxs("div",{"code-path":"src/sections/KineticWall.tsx:203:7",className:"flex items-center justify-between mb-6",children:[I.jsxs("div",{"code-path":"src/sections/KineticWall.tsx:204:9",children:[I.jsx("div",{"code-path":"src/sections/KineticWall.tsx:205:11",className:"font-mono text-xs tracking-widest text-phosphor/60 mb-1 uppercase",children:s.difficulty}),I.jsx("h3",{"code-path":"src/sections/KineticWall.tsx:208:11",className:"font-mono text-lg tracking-tight text-phosphor uppercase",children:s.title})]}),I.jsxs("div",{"code-path":"src/sections/KineticWall.tsx:212:9",className:"flex items-center gap-3",children:[h>0&&I.jsxs("div",{"code-path":"src/sections/KineticWall.tsx:214:13",className:"font-mono text-xs text-phosphor flex items-center gap-1",children:[I.jsx(XR,{"code-path":"src/sections/KineticWall.tsx:215:15",size:14})," ",h,"/",s.questions.length]}),I.jsx("button",{"code-path":"src/sections/KineticWall.tsx:218:11",onClick:()=>i(!1),className:"font-mono text-xs terminal-hover px-3 py-1",children:"CLOSE"})]})]}),I.jsx("div",{"code-path":"src/sections/KineticWall.tsx:227:7",className:"space-y-6",children:s.questions.map((g,b)=>I.jsx("div",{"code-path":"src/sections/KineticWall.tsx:229:11",className:"border-t border-grid pt-4",children:I.jsxs("div",{"code-path":"src/sections/KineticWall.tsx:230:13",className:"flex items-start gap-3 mb-3",children:[I.jsxs("span",{"code-path":"src/sections/KineticWall.tsx:231:15",className:"font-mono text-xs text-white/30 mt-1",children:[b+1,"."]}),I.jsxs("div",{"code-path":"src/sections/KineticWall.tsx:232:15",className:"flex-1",children:[I.jsx("p",{"code-path":"src/sections/KineticWall.tsx:233:17",className:"font-mono text-sm text-white/80 leading-6 mb-3",children:g.question}),g.type==="multiple-choice"&&g.options&&I.jsx("div",{"code-path":"src/sections/KineticWall.tsx:238:19",className:"space-y-2 mb-3",children:g.options.map((E,w)=>I.jsxs("label",{"code-path":"src/sections/KineticWall.tsx:240:23",className:`flex items-center gap-3 font-mono text-xs py-2 px-3 cursor-pointer terminal-border ${r[g.id]===String(w)?"border-phosphor/60 text-phosphor":"text-white/50 terminal-hover"}`,children:[I.jsx("input",{"code-path":"src/sections/KineticWall.tsx:248:25",type:"radio",name:g.id,value:w,checked:r[g.id]===String(w),onChange:y=>l(S=>({...S,[g.id]:y.target.value})),className:"sr-only"}),I.jsxs("span",{"code-path":"src/sections/KineticWall.tsx:258:25",children:[["A","B","C","D"][w],"."]}),I.jsx("span",{"code-path":"src/sections/KineticWall.tsx:259:25",children:E})]},w))}),g.type==="numeric"&&I.jsx("div",{"code-path":"src/sections/KineticWall.tsx:266:19",className:"mb-3",children:I.jsx("input",{"code-path":"src/sections/KineticWall.tsx:267:21",type:"text",placeholder:"Enter numerical answer...",value:r[g.id]||"",onChange:E=>l(w=>({...w,[g.id]:E.target.value})),className:"w-full font-mono text-xs p-3 bg-panel border border-grid text-phosphor placeholder-white/20 focus:border-phosphor outline-none"})}),g.type==="proof"&&I.jsxs("div",{"code-path":"src/sections/KineticWall.tsx:280:19",className:"mb-3",children:[I.jsx("textarea",{"code-path":"src/sections/KineticWall.tsx:281:21",rows:4,placeholder:"Write your proof/explanation...",value:r[g.id]||"",onChange:E=>l(w=>({...w,[g.id]:E.target.value})),className:"w-full font-mono text-xs p-3 bg-panel border border-grid text-phosphor placeholder-white/20 focus:border-phosphor outline-none resize-none"}),I.jsx("button",{"code-path":"src/sections/KineticWall.tsx:290:21",onClick:()=>l(E=>({...E,[g.id]:"submitted"})),className:"mt-2 font-mono text-xs terminal-hover px-3 py-1",children:"MARK AS COMPLETE"})]}),I.jsxs("div",{"code-path":"src/sections/KineticWall.tsx:301:17",className:"flex items-center gap-2",children:[c[g.id]?c[g.id]?I.jsxs("span",{"code-path":"src/sections/KineticWall.tsx:310:21",className:"font-mono text-xs text-phosphor flex items-center gap-1",children:[I.jsx(cu,{"code-path":"src/sections/KineticWall.tsx:311:23",size:14})," CORRECT"]}):I.jsxs("span",{"code-path":"src/sections/KineticWall.tsx:314:21",className:"font-mono text-xs text-red-400 flex items-center gap-1",children:[I.jsx(Cv,{"code-path":"src/sections/KineticWall.tsx:315:23",size:14})," INCORRECT"]}):I.jsx("button",{"code-path":"src/sections/KineticWall.tsx:303:21",onClick:()=>_(g),className:"font-mono text-xs tracking-widest uppercase bg-phosphor text-void px-4 py-2 hover:bg-white transition-none",children:"SUBMIT"}),g.hint&&I.jsxs("button",{"code-path":"src/sections/KineticWall.tsx:320:21",onClick:()=>m(E=>({...E,[g.id]:!E[g.id]})),className:"font-mono text-xs text-white/30 terminal-hover px-2 py-1 flex items-center gap-1",children:[I.jsx($R,{"code-path":"src/sections/KineticWall.tsx:326:23",size:12})," HINT"]}),c[g.id]!==void 0&&I.jsxs("button",{"code-path":"src/sections/KineticWall.tsx:331:21",onClick:()=>{f(E=>{const w={...E};return delete w[g.id],w}),c[g.id]&&x(E=>Math.max(0,E-1))},className:"font-mono text-xs text-white/30 terminal-hover px-2 py-1 flex items-center gap-1",children:[I.jsx(Lv,{"code-path":"src/sections/KineticWall.tsx:342:23",size:12})," RETRY"]})]}),p[g.id]&&g.hint&&I.jsxs("div",{"code-path":"src/sections/KineticWall.tsx:348:19",className:"mt-2 font-mono text-xs text-white/40 bg-panel p-3 border-l-2 border-phosphor/30",children:["HINT: ",g.hint]}),c[g.id]!==void 0&&I.jsx("div",{"code-path":"src/sections/KineticWall.tsx:354:19",className:`mt-2 font-mono text-xs p-3 border-l-2 ${c[g.id]?"border-phosphor text-phosphor/80 bg-phosphor/5":"border-red-400 text-red-300 bg-red-400/5"}`,children:g.explanation})]})]})},g.id))})]}):I.jsx("div",{"code-path":"src/sections/KineticWall.tsx:180:7",className:"terminal-border bg-void p-5 cursor-pointer group",onClick:()=>i(!0),children:I.jsxs("div",{"code-path":"src/sections/KineticWall.tsx:184:9",className:"flex items-center justify-between",children:[I.jsxs("div",{"code-path":"src/sections/KineticWall.tsx:185:11",children:[I.jsx("div",{"code-path":"src/sections/KineticWall.tsx:186:13",className:"font-mono text-xs tracking-widest text-phosphor/60 mb-1 uppercase",children:s.difficulty}),I.jsx("h3",{"code-path":"src/sections/KineticWall.tsx:189:13",className:"font-mono text-sm tracking-tight text-phosphor uppercase",children:s.title})]}),I.jsxs("div",{"code-path":"src/sections/KineticWall.tsx:193:11",className:"font-mono text-xs text-white/30 group-hover:text-phosphor transition-none",children:[s.questions.length," Q"]})]})})}function _C(){const s=Q.useRef(null);return mC(s),I.jsxs("section",{"code-path":"src/sections/KineticWall.tsx:376:5",id:"problems",className:"relative min-h-screen",style:{backgroundColor:"#050505"},children:[I.jsx("div",{"code-path":"src/sections/KineticWall.tsx:382:7",className:"absolute inset-0",children:I.jsx("canvas",{"code-path":"src/sections/KineticWall.tsx:383:9",ref:s,style:{position:"absolute",top:0,left:0,width:"100%",height:"100%"}})}),I.jsx("div",{"code-path":"src/sections/KineticWall.tsx:396:7",className:"relative z-10 py-24 px-6",children:I.jsxs("div",{"code-path":"src/sections/KineticWall.tsx:397:9",className:"max-w-7xl mx-auto",children:[I.jsxs("div",{"code-path":"src/sections/KineticWall.tsx:399:11",className:"text-center mb-16",children:[I.jsx("div",{"code-path":"src/sections/KineticWall.tsx:400:13",className:"font-mono text-xs tracking-widest text-white/40 uppercase mb-4",children:"SYS.CORE.EDU // ASSESSMENT"}),I.jsx("h2",{"code-path":"src/sections/KineticWall.tsx:403:13",className:"font-mono uppercase tracking-tighter phosphor-text mb-4",style:{fontSize:"clamp(2rem, 5vw, 4rem)"},children:"BALANCE THE FORCES"}),I.jsx("p",{"code-path":"src/sections/KineticWall.tsx:409:13",className:"font-mono text-sm text-white/60 max-w-xl mx-auto leading-6",children:"Drag the nodes to interact with the spring-mass system. Then tackle the problem sets — auto-graded with instant feedback."})]}),I.jsx("div",{"code-path":"src/sections/KineticWall.tsx:416:11",className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto",children:kR.map(e=>I.jsx(gC,{"code-path":"src/sections/KineticWall.tsx:418:15",ps:e},e.id))})]})})]})}function xC(){const s=Q.useRef(null),[e,i]=Q.useState(0);return Q.useEffect(()=>{const r=s.current;if(!r)return;const l=new IntersectionObserver(c=>{c.forEach(f=>{if(f.isIntersecting){let p=0;const m=setInterval(()=>{p++,i(p),p>=Ex.length&&clearInterval(m)},80);return l.disconnect(),()=>clearInterval(m)}})},{threshold:.2});return l.observe(r),()=>l.disconnect()},[]),I.jsxs("section",{"code-path":"src/sections/TerminalFooter.tsx:37:5",id:"terminal",ref:s,style:{minHeight:"80vh",backgroundColor:"#050505",display:"flex",flexDirection:"column",justifyContent:"flex-end"},children:[I.jsxs("div",{"code-path":"src/sections/TerminalFooter.tsx:49:7",className:"mx-6 mb-8",style:{border:"1px solid #111111",backgroundColor:"#0a0a0a",minHeight:"50vh"},children:[I.jsxs("div",{"code-path":"src/sections/TerminalFooter.tsx:58:9",className:"flex items-center gap-2 px-4 py-2",style:{borderBottom:"1px solid #111111"},children:[I.jsx("div",{"code-path":"src/sections/TerminalFooter.tsx:62:11",style:{width:10,height:10,backgroundColor:"#333"}}),I.jsx("div",{"code-path":"src/sections/TerminalFooter.tsx:63:11",style:{width:10,height:10,backgroundColor:"#333"}}),I.jsx("div",{"code-path":"src/sections/TerminalFooter.tsx:64:11",style:{width:10,height:10,backgroundColor:"#333"}}),I.jsx("span",{"code-path":"src/sections/TerminalFooter.tsx:65:11",className:"font-mono text-xs text-white/20 ml-2 tracking-widest",children:"robocore@academy:~$"})]}),I.jsx("div",{"code-path":"src/sections/TerminalFooter.tsx:71:9",className:"p-6",children:Ex.slice(0,e).map((r,l)=>I.jsx("div",{"code-path":"src/sections/TerminalFooter.tsx:73:13",className:"font-mono text-xs leading-6",style:{color:r.startsWith("> _")||r.includes("[OK]")?"#b9f08e":r.includes("[GUEST_MODE]")?"#f0c98e":r.startsWith("> MODULE")?"rgba(185, 240, 142, 0.5)":"rgba(255, 255, 255, 0.4)",animation:"fadeIn 0.1s ease-out"},children:r},l))})]}),I.jsxs("div",{"code-path":"src/sections/TerminalFooter.tsx:96:7",className:"px-6 py-6 flex flex-wrap items-center justify-between gap-4",style:{borderTop:"1px solid #111111"},children:[I.jsx("div",{"code-path":"src/sections/TerminalFooter.tsx:100:9",className:"font-mono text-xs text-white/20",children:"ROBOCORE ACADEMY v4.2.0 // BUILT WITH REACT + THREE.JS"}),I.jsxs("div",{"code-path":"src/sections/TerminalFooter.tsx:103:9",className:"flex items-center gap-1 font-mono text-xs text-white/20",children:[I.jsx("span",{"code-path":"src/sections/TerminalFooter.tsx:104:11",className:"terminal-hover px-2 py-1 cursor-pointer",children:"PRIVACY"}),I.jsx("span",{"code-path":"src/sections/TerminalFooter.tsx:105:11",children:"/"}),I.jsx("span",{"code-path":"src/sections/TerminalFooter.tsx:106:11",className:"terminal-hover px-2 py-1 cursor-pointer",children:"TERMS"}),I.jsx("span",{"code-path":"src/sections/TerminalFooter.tsx:107:11",children:"/"}),I.jsx("span",{"code-path":"src/sections/TerminalFooter.tsx:108:11",className:"terminal-hover px-2 py-1 cursor-pointer",children:"CAREERS"}),I.jsx("span",{"code-path":"src/sections/TerminalFooter.tsx:109:11",children:"/"}),I.jsx("span",{"code-path":"src/sections/TerminalFooter.tsx:110:11",className:"terminal-hover px-2 py-1 cursor-pointer",children:"GITHUB"})]}),I.jsx("div",{"code-path":"src/sections/TerminalFooter.tsx:112:9",className:"font-mono text-xs text-white/10",children:"BASED ON MIT 6.832 UNDERACTUATED ROBOTICS"})]}),I.jsx("style",{"code-path":"src/sections/TerminalFooter.tsx:117:7",children:`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `})]})}function vC(){const s=e=>{const i=document.getElementById(e);i&&i.scrollIntoView({behavior:"smooth"})};return I.jsxs("div",{"code-path":"src/pages/Home.tsx:18:5",className:"min-h-screen bg-void",children:[I.jsx(bb,{"code-path":"src/pages/Home.tsx:19:7"}),I.jsx(Eb,{"code-path":"src/pages/Home.tsx:20:7",onSectionClick:s}),I.jsx(BR,{"code-path":"src/pages/Home.tsx:21:7"}),I.jsx(dC,{"code-path":"src/pages/Home.tsx:22:7"}),I.jsx(pC,{"code-path":"src/pages/Home.tsx:23:7"}),I.jsx(_C,{"code-path":"src/pages/Home.tsx:24:7"}),I.jsx(xC,{"code-path":"src/pages/Home.tsx:25:7"})]})}function yC(){return I.jsx("div",{"code-path":"src/pages/NotFound.tsx:3:5",className:"min-h-screen flex items-center justify-center bg-void font-mono",children:I.jsxs("div",{"code-path":"src/pages/NotFound.tsx:6:7",className:"text-center",children:[I.jsx("div",{"code-path":"src/pages/NotFound.tsx:7:9",className:"text-6xl text-phosphor mb-4 tracking-tighter",children:"404"}),I.jsx("div",{"code-path":"src/pages/NotFound.tsx:8:9",className:"text-sm text-white/40 mb-6",children:"MODULE NOT FOUND"}),I.jsx("a",{"code-path":"src/pages/NotFound.tsx:9:9",href:"./",className:"text-xs tracking-widest uppercase terminal-hover px-4 py-2 inline-block",children:"RETURN TO ACADEMY"})]})})}function SC(){return I.jsxs(GS,{"code-path":"src/App.tsx:7:5",children:[I.jsx(uh,{"code-path":"src/App.tsx:8:7",path:"/",element:I.jsx(vC,{"code-path":"src/App.tsx:8:32"})}),I.jsx(uh,{"code-path":"src/App.tsx:9:7",path:"*",element:I.jsx(yC,{"code-path":"src/App.tsx:9:32"})})]})}q1.createRoot(document.getElementById("root")).render(I.jsx(db,{"code-path":"src/main.tsx:7:3",children:I.jsx(SC,{"code-path":"src/main.tsx:8:5"})}));
