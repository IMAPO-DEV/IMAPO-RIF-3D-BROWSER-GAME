var HC=Object.create;var{getPrototypeOf:XC,defineProperty:tX,getOwnPropertyNames:NC}=Object;var YC=Object.prototype.hasOwnProperty;var kQ=(Q,$,J)=>{J=Q!=null?HC(XC(Q)):{};let E=$||!Q||!Q.__esModule?tX(J,"default",{value:Q,enumerable:!0}):J;for(let Z of NC(Q))if(!YC.call(E,Z))tX(E,Z,{get:()=>Q[Z],enumerable:!0});return E};var zW=(Q,$)=>()=>($||Q(($={exports:{}}).exports,$),$.exports);var GC=(Q,$)=>{for(var J in $)tX(Q,J,{get:$[J],enumerable:!0,configurable:!0,set:(E)=>$[J]=()=>E})};var OC=(Q,$)=>()=>(Q&&($=Q(Q=0)),$);var r$=zW((PC)=>{var hZ=Symbol.for("react.element"),kC=Symbol.for("react.portal"),qC=Symbol.for("react.fragment"),DC=Symbol.for("react.strict_mode"),MC=Symbol.for("react.profiler"),FC=Symbol.for("react.provider"),VC=Symbol.for("react.context"),_C=Symbol.for("react.forward_ref"),BC=Symbol.for("react.suspense"),CC=Symbol.for("react.memo"),LC=Symbol.for("react.lazy"),Zq=Symbol.iterator;function RC(Q){if(Q===null||typeof Q!=="object")return null;return Q=Zq&&Q[Zq]||Q["@@iterator"],typeof Q==="function"?Q:null}var Wq={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Hq=Object.assign,Xq={};function eJ(Q,$,J){this.props=Q,this.context=$,this.refs=Xq,this.updater=J||Wq}eJ.prototype.isReactComponent={};eJ.prototype.setState=function(Q,$){if(typeof Q!=="object"&&typeof Q!=="function"&&Q!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,Q,$,"setState")};eJ.prototype.forceUpdate=function(Q){this.updater.enqueueForceUpdate(this,Q,"forceUpdate")};function Nq(){}Nq.prototype=eJ.prototype;function eX(Q,$,J){this.props=Q,this.context=$,this.refs=Xq,this.updater=J||Wq}var QN=eX.prototype=new Nq;QN.constructor=eX;Hq(QN,eJ.prototype);QN.isPureReactComponent=!0;var Kq=Array.isArray,Yq=Object.prototype.hasOwnProperty,$N={current:null},Gq={key:!0,ref:!0,__self:!0,__source:!0};function Oq(Q,$,J){var E,Z={},K=null,U=null;if($!=null)for(E in $.ref!==void 0&&(U=$.ref),$.key!==void 0&&(K=""+$.key),$)Yq.call($,E)&&!Gq.hasOwnProperty(E)&&(Z[E]=$[E]);var W=arguments.length-2;if(W===1)Z.children=J;else if(1<W){for(var H=Array(W),X=0;X<W;X++)H[X]=arguments[X+2];Z.children=H}if(Q&&Q.defaultProps)for(E in W=Q.defaultProps,W)Z[E]===void 0&&(Z[E]=W[E]);return{$$typeof:hZ,type:Q,key:K,ref:U,props:Z,_owner:$N.current}}function zC(Q,$){return{$$typeof:hZ,type:Q.type,key:$,ref:Q.ref,props:Q.props,_owner:Q._owner}}function JN(Q){return typeof Q==="object"&&Q!==null&&Q.$$typeof===hZ}function IC(Q){var $={"=":"=0",":":"=2"};return"$"+Q.replace(/[=:]/g,function(J){return $[J]})}var Uq=/\/+/g;function aX(Q,$){return typeof Q==="object"&&Q!==null&&Q.key!=null?IC(""+Q.key):$.toString(36)}function wW(Q,$,J,E,Z){var K=typeof Q;if(K==="undefined"||K==="boolean")Q=null;var U=!1;if(Q===null)U=!0;else switch(K){case"string":case"number":U=!0;break;case"object":switch(Q.$$typeof){case hZ:case kC:U=!0}}if(U)return U=Q,Z=Z(U),Q=E===""?"."+aX(U,0):E,Kq(Z)?(J="",Q!=null&&(J=Q.replace(Uq,"$&/")+"/"),wW(Z,$,J,"",function(X){return X})):Z!=null&&(JN(Z)&&(Z=zC(Z,J+(!Z.key||U&&U.key===Z.key?"":(""+Z.key).replace(Uq,"$&/")+"/")+Q)),$.push(Z)),1;if(U=0,E=E===""?".":E+":",Kq(Q))for(var W=0;W<Q.length;W++){K=Q[W];var H=E+aX(K,W);U+=wW(K,$,J,H,Z)}else if(H=RC(Q),typeof H==="function")for(Q=H.call(Q),W=0;!(K=Q.next()).done;)K=K.value,H=E+aX(K,W++),U+=wW(K,$,J,H,Z);else if(K==="object")throw $=String(Q),Error("Objects are not valid as a React child (found: "+($==="[object Object]"?"object with keys {"+Object.keys(Q).join(", ")+"}":$)+"). If you meant to render a collection of children, use an array instead.");return U}function IW(Q,$,J){if(Q==null)return Q;var E=[],Z=0;return wW(Q,E,"","",function(K){return $.call(J,K,Z++)}),E}function wC(Q){if(Q._status===-1){var $=Q._result;$=$(),$.then(function(J){if(Q._status===0||Q._status===-1)Q._status=1,Q._result=J},function(J){if(Q._status===0||Q._status===-1)Q._status=2,Q._result=J}),Q._status===-1&&(Q._status=0,Q._result=$)}if(Q._status===1)return Q._result.default;throw Q._result}var w9={current:null},AW={transition:null},AC={ReactCurrentDispatcher:w9,ReactCurrentBatchConfig:AW,ReactCurrentOwner:$N};function kq(){throw Error("act(...) is not supported in production builds of React.")}PC.Children={map:IW,forEach:function(Q,$,J){IW(Q,function(){$.apply(this,arguments)},J)},count:function(Q){var $=0;return IW(Q,function(){$++}),$},toArray:function(Q){return IW(Q,function($){return $})||[]},only:function(Q){if(!JN(Q))throw Error("React.Children.only expected to receive a single React element child.");return Q}};PC.Component=eJ;PC.Fragment=qC;PC.Profiler=MC;PC.PureComponent=eX;PC.StrictMode=DC;PC.Suspense=BC;PC.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=AC;PC.act=kq;PC.cloneElement=function(Q,$,J){if(Q===null||Q===void 0)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+Q+".");var E=Hq({},Q.props),Z=Q.key,K=Q.ref,U=Q._owner;if($!=null){if($.ref!==void 0&&(K=$.ref,U=$N.current),$.key!==void 0&&(Z=""+$.key),Q.type&&Q.type.defaultProps)var W=Q.type.defaultProps;for(H in $)Yq.call($,H)&&!Gq.hasOwnProperty(H)&&(E[H]=$[H]===void 0&&W!==void 0?W[H]:$[H])}var H=arguments.length-2;if(H===1)E.children=J;else if(1<H){W=Array(H);for(var X=0;X<H;X++)W[X]=arguments[X+2];E.children=W}return{$$typeof:hZ,type:Q.type,key:Z,ref:K,props:E,_owner:U}};PC.createContext=function(Q){return Q={$$typeof:VC,_currentValue:Q,_currentValue2:Q,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},Q.Provider={$$typeof:FC,_context:Q},Q.Consumer=Q};PC.createElement=Oq;PC.createFactory=function(Q){var $=Oq.bind(null,Q);return $.type=Q,$};PC.createRef=function(){return{current:null}};PC.forwardRef=function(Q){return{$$typeof:_C,render:Q}};PC.isValidElement=JN;PC.lazy=function(Q){return{$$typeof:LC,_payload:{_status:-1,_result:Q},_init:wC}};PC.memo=function(Q,$){return{$$typeof:CC,type:Q,compare:$===void 0?null:$}};PC.startTransition=function(Q){var $=AW.transition;AW.transition={};try{Q()}finally{AW.transition=$}};PC.unstable_act=kq;PC.useCallback=function(Q,$){return w9.current.useCallback(Q,$)};PC.useContext=function(Q){return w9.current.useContext(Q)};PC.useDebugValue=function(){};PC.useDeferredValue=function(Q){return w9.current.useDeferredValue(Q)};PC.useEffect=function(Q,$){return w9.current.useEffect(Q,$)};PC.useId=function(){return w9.current.useId()};PC.useImperativeHandle=function(Q,$,J){return w9.current.useImperativeHandle(Q,$,J)};PC.useInsertionEffect=function(Q,$){return w9.current.useInsertionEffect(Q,$)};PC.useLayoutEffect=function(Q,$){return w9.current.useLayoutEffect(Q,$)};PC.useMemo=function(Q,$){return w9.current.useMemo(Q,$)};PC.useReducer=function(Q,$,J){return w9.current.useReducer(Q,$,J)};PC.useRef=function(Q){return w9.current.useRef(Q)};PC.useState=function(Q){return w9.current.useState(Q)};PC.useSyncExternalStore=function(Q,$,J){return w9.current.useSyncExternalStore(Q,$,J)};PC.useTransition=function(){return w9.current.useTransition()};PC.version="18.3.1"});var Bq=zW((O4)=>{function ZN(Q,$){var J=Q.length;Q.push($);Q:for(;0<J;){var E=J-1>>>1,Z=Q[E];if(0<PW(Z,$))Q[E]=$,Q[J]=Z,J=E;else break Q}}function A7(Q){return Q.length===0?null:Q[0]}function vW(Q){if(Q.length===0)return null;var $=Q[0],J=Q.pop();if(J!==$){Q[0]=J;Q:for(var E=0,Z=Q.length,K=Z>>>1;E<K;){var U=2*(E+1)-1,W=Q[U],H=U+1,X=Q[H];if(0>PW(W,J))H<Z&&0>PW(X,W)?(Q[E]=X,Q[H]=J,E=H):(Q[E]=W,Q[U]=J,E=U);else if(H<Z&&0>PW(X,J))Q[E]=X,Q[H]=J,E=H;else break Q}}return $}function PW(Q,$){var J=Q.sortIndex-$.sortIndex;return J!==0?J:Q.id-$.id}if(typeof performance==="object"&&typeof performance.now==="function")KN=performance,O4.unstable_now=function(){return KN.now()};else SW=Date,UN=SW.now(),O4.unstable_now=function(){return SW.now()-UN};var KN,SW,UN,e7=[],Q$=[],G4=1,G7=null,G9=3,jW=!1,t$=!1,xZ=!1,Dq=typeof setTimeout==="function"?setTimeout:null,Mq=typeof clearTimeout==="function"?clearTimeout:null,qq=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function WN(Q){for(var $=A7(Q$);$!==null;){if($.callback===null)vW(Q$);else if($.startTime<=Q)vW(Q$),$.sortIndex=$.expirationTime,ZN(e7,$);else break;$=A7(Q$)}}function XN(Q){if(xZ=!1,WN(Q),!t$)if(A7(e7)!==null)t$=!0,YN(NN);else{var $=A7(Q$);$!==null&&GN(XN,$.startTime-Q)}}function NN(Q,$){t$=!1,xZ&&(xZ=!1,Mq(lZ),lZ=-1),jW=!0;var J=G9;try{WN($);for(G7=A7(e7);G7!==null&&(!(G7.expirationTime>$)||Q&&!_q());){var E=G7.callback;if(typeof E==="function"){G7.callback=null,G9=G7.priorityLevel;var Z=E(G7.expirationTime<=$);$=O4.unstable_now(),typeof Z==="function"?G7.callback=Z:G7===A7(e7)&&vW(e7),WN($)}else vW(e7);G7=A7(e7)}if(G7!==null)var K=!0;else{var U=A7(Q$);U!==null&&GN(XN,U.startTime-$),K=!1}return K}finally{G7=null,G9=J,jW=!1}}var yW=!1,TW=null,lZ=-1,Fq=5,Vq=-1;function _q(){return O4.unstable_now()-Vq<Fq?!1:!0}function EN(){if(TW!==null){var Q=O4.unstable_now();Vq=Q;var $=!0;try{$=TW(!0,Q)}finally{$?uZ():(yW=!1,TW=null)}}else yW=!1}var uZ;if(typeof qq==="function")uZ=function(){qq(EN)};else if(typeof MessageChannel<"u")fW=new MessageChannel,HN=fW.port2,fW.port1.onmessage=EN,uZ=function(){HN.postMessage(null)};else uZ=function(){Dq(EN,0)};var fW,HN;function YN(Q){TW=Q,yW||(yW=!0,uZ())}function GN(Q,$){lZ=Dq(function(){Q(O4.unstable_now())},$)}O4.unstable_IdlePriority=5;O4.unstable_ImmediatePriority=1;O4.unstable_LowPriority=4;O4.unstable_NormalPriority=3;O4.unstable_Profiling=null;O4.unstable_UserBlockingPriority=2;O4.unstable_cancelCallback=function(Q){Q.callback=null};O4.unstable_continueExecution=function(){t$||jW||(t$=!0,YN(NN))};O4.unstable_forceFrameRate=function(Q){0>Q||125<Q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Fq=0<Q?Math.floor(1000/Q):5};O4.unstable_getCurrentPriorityLevel=function(){return G9};O4.unstable_getFirstCallbackNode=function(){return A7(e7)};O4.unstable_next=function(Q){switch(G9){case 1:case 2:case 3:var $=3;break;default:$=G9}var J=G9;G9=$;try{return Q()}finally{G9=J}};O4.unstable_pauseExecution=function(){};O4.unstable_requestPaint=function(){};O4.unstable_runWithPriority=function(Q,$){switch(Q){case 1:case 2:case 3:case 4:case 5:break;default:Q=3}var J=G9;G9=Q;try{return $()}finally{G9=J}};O4.unstable_scheduleCallback=function(Q,$,J){var E=O4.unstable_now();switch(typeof J==="object"&&J!==null?(J=J.delay,J=typeof J==="number"&&0<J?E+J:E):J=E,Q){case 1:var Z=-1;break;case 2:Z=250;break;case 5:Z=1073741823;break;case 4:Z=1e4;break;default:Z=5000}return Z=J+Z,Q={id:G4++,callback:$,priorityLevel:Q,startTime:J,expirationTime:Z,sortIndex:-1},J>E?(Q.sortIndex=J,ZN(Q$,Q),A7(e7)===null&&Q===A7(Q$)&&(xZ?(Mq(lZ),lZ=-1):xZ=!0,GN(XN,J-E))):(Q.sortIndex=Z,ZN(e7,Q),t$||jW||(t$=!0,YN(NN))),Q};O4.unstable_shouldYield=_q;O4.unstable_wrapCallback=function(Q){var $=G9;return function(){var J=G9;G9=$;try{return Q.apply(this,arguments)}finally{G9=J}}}});var FG={};GC(FG,{version:()=>yF,unstable_renderSubtreeIntoContainer:()=>jF,unstable_batchedUpdates:()=>vF,unmountComponentAtNode:()=>fF,render:()=>TF,hydrateRoot:()=>SF,hydrate:()=>PF,flushSync:()=>AF,findDOMNode:()=>wF,createRoot:()=>IF,createPortal:()=>zF,__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED:()=>RF});function P0(Q){for(var $="https://reactjs.org/docs/error-decoder.html?invariant="+Q,J=1;J<arguments.length;J++)$+="&args[]="+encodeURIComponent(arguments[J]);return"Minified React error #"+Q+"; visit "+$+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function YJ(Q,$){BE(Q,$),BE(Q+"Capture",$)}function BE(Q,$){NK[Q]=$;for(Q=0;Q<$.length;Q++)wD.add($[Q])}function v4(Q){if(jN.call(Lq,Q))return!0;if(jN.call(Cq,Q))return!1;if(f4.test(Q))return Lq[Q]=!0;return Cq[Q]=!0,!1}function j4(Q,$,J,E){if(J!==null&&J.type===0)return!1;switch(typeof $){case"function":case"symbol":return!0;case"boolean":if(E)return!1;if(J!==null)return!J.acceptsBooleans;return Q=Q.toLowerCase().slice(0,5),Q!=="data-"&&Q!=="aria-";default:return!1}}function y4(Q,$,J,E){if($===null||typeof $>"u"||j4(Q,$,J,E))return!0;if(E)return!1;if(J!==null)switch(J.type){case 3:return!$;case 4:return $===!1;case 5:return isNaN($);case 6:return isNaN($)||1>$}return!1}function S9(Q,$,J,E,Z,K,U){this.acceptsBooleans=$===2||$===3||$===4,this.attributeName=E,this.attributeNamespace=Z,this.mustUseProperty=J,this.propertyName=Q,this.type=$,this.sanitizeURL=K,this.removeEmptyString=U}function PY(Q){return Q[1].toUpperCase()}function SY(Q,$,J,E){var Z=W9.hasOwnProperty($)?W9[$]:null;if(Z!==null?Z.type!==0:E||!(2<$.length)||$[0]!=="o"&&$[0]!=="O"||$[1]!=="n"&&$[1]!=="N")y4($,J,Z,E)&&(J=null),E||Z===null?v4($)&&(J===null?Q.removeAttribute($):Q.setAttribute($,""+J)):Z.mustUseProperty?Q[Z.propertyName]=J===null?Z.type===3?!1:"":J:($=Z.attributeName,E=Z.attributeNamespace,J===null?Q.removeAttribute($):(Z=Z.type,J=Z===3||Z===4&&J===!0?"":""+J,E?Q.setAttributeNS(E,$,J):Q.setAttribute($,J)))}function bZ(Q){if(Q===null||typeof Q!=="object")return null;return Q=Rq&&Q[Rq]||Q["@@iterator"],typeof Q==="function"?Q:null}function iZ(Q){if(ON===void 0)try{throw Error()}catch(J){var $=J.stack.trim().match(/\n( *(at )?)/);ON=$&&$[1]||""}return`
`+ON+Q}function qN(Q,$){if(!Q||kN)return"";kN=!0;var J=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if($)if($=function(){throw Error()},Object.defineProperty($.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==="object"&&Reflect.construct){try{Reflect.construct($,[])}catch(X){var E=X}Reflect.construct(Q,[],$)}else{try{$.call()}catch(X){E=X}Q.call($.prototype)}else{try{throw Error()}catch(X){E=X}Q()}}catch(X){if(X&&E&&typeof X.stack==="string"){for(var Z=X.stack.split(`
`),K=E.stack.split(`
`),U=Z.length-1,W=K.length-1;1<=U&&0<=W&&Z[U]!==K[W];)W--;for(;1<=U&&0<=W;U--,W--)if(Z[U]!==K[W]){if(U!==1||W!==1)do if(U--,W--,0>W||Z[U]!==K[W]){var H=`
`+Z[U].replace(" at new "," at ");return Q.displayName&&H.includes("<anonymous>")&&(H=H.replace("<anonymous>",Q.displayName)),H}while(1<=U&&0<=W);break}}}finally{kN=!1,Error.prepareStackTrace=J}return(Q=Q?Q.displayName||Q.name:"")?iZ(Q):""}function h4(Q){switch(Q.tag){case 5:return iZ(Q.type);case 16:return iZ("Lazy");case 13:return iZ("Suspense");case 19:return iZ("SuspenseList");case 0:case 2:case 15:return Q=qN(Q.type,!1),Q;case 11:return Q=qN(Q.type.render,!1),Q;case 1:return Q=qN(Q.type,!0),Q;default:return""}}function xN(Q){if(Q==null)return null;if(typeof Q==="function")return Q.displayName||Q.name||null;if(typeof Q==="string")return Q;switch(Q){case ZE:return"Fragment";case EE:return"Portal";case yN:return"Profiler";case TY:return"StrictMode";case hN:return"Suspense";case uN:return"SuspenseList"}if(typeof Q==="object")switch(Q.$$typeof){case PD:return(Q.displayName||"Context")+".Consumer";case AD:return(Q._context.displayName||"Context")+".Provider";case fY:var $=Q.render;return Q=Q.displayName,Q||(Q=$.displayName||$.name||"",Q=Q!==""?"ForwardRef("+Q+")":"ForwardRef"),Q;case vY:return $=Q.displayName||null,$!==null?$:xN(Q.type)||"Memo";case J$:$=Q._payload,Q=Q._init;try{return xN(Q($))}catch(J){}}return null}function u4(Q){var $=Q.type;switch(Q.tag){case 24:return"Cache";case 9:return($.displayName||"Context")+".Consumer";case 10:return($._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return Q=$.render,Q=Q.displayName||Q.name||"",$.displayName||(Q!==""?"ForwardRef("+Q+")":"ForwardRef");case 7:return"Fragment";case 5:return $;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return xN($);case 8:return $===TY?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof $==="function")return $.displayName||$.name||null;if(typeof $==="string")return $}return null}function D$(Q){switch(typeof Q){case"boolean":case"number":case"string":case"undefined":return Q;case"object":return Q;default:return""}}function TD(Q){var $=Q.type;return(Q=Q.nodeName)&&Q.toLowerCase()==="input"&&($==="checkbox"||$==="radio")}function x4(Q){var $=TD(Q)?"checked":"value",J=Object.getOwnPropertyDescriptor(Q.constructor.prototype,$),E=""+Q[$];if(!Q.hasOwnProperty($)&&typeof J<"u"&&typeof J.get==="function"&&typeof J.set==="function"){var{get:Z,set:K}=J;return Object.defineProperty(Q,$,{configurable:!0,get:function(){return Z.call(this)},set:function(U){E=""+U,K.call(this,U)}}),Object.defineProperty(Q,$,{enumerable:J.enumerable}),{getValue:function(){return E},setValue:function(U){E=""+U},stopTracking:function(){Q._valueTracker=null,delete Q[$]}}}}function uW(Q){Q._valueTracker||(Q._valueTracker=x4(Q))}function fD(Q){if(!Q)return!1;var $=Q._valueTracker;if(!$)return!0;var J=$.getValue(),E="";return Q&&(E=TD(Q)?Q.checked?"true":"false":Q.value),Q=E,Q!==J?($.setValue(Q),!0):!1}function HH(Q){if(Q=Q||(typeof document<"u"?document:void 0),typeof Q>"u")return null;try{return Q.activeElement||Q.body}catch($){return Q.body}}function lN(Q,$){var J=$.checked;return L6({},$,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:J!=null?J:Q._wrapperState.initialChecked})}function zq(Q,$){var J=$.defaultValue==null?"":$.defaultValue,E=$.checked!=null?$.checked:$.defaultChecked;J=D$($.value!=null?$.value:J),Q._wrapperState={initialChecked:E,initialValue:J,controlled:$.type==="checkbox"||$.type==="radio"?$.checked!=null:$.value!=null}}function vD(Q,$){$=$.checked,$!=null&&SY(Q,"checked",$,!1)}function bN(Q,$){vD(Q,$);var J=D$($.value),E=$.type;if(J!=null)if(E==="number"){if(J===0&&Q.value===""||Q.value!=J)Q.value=""+J}else Q.value!==""+J&&(Q.value=""+J);else if(E==="submit"||E==="reset"){Q.removeAttribute("value");return}$.hasOwnProperty("value")?gN(Q,$.type,J):$.hasOwnProperty("defaultValue")&&gN(Q,$.type,D$($.defaultValue)),$.checked==null&&$.defaultChecked!=null&&(Q.defaultChecked=!!$.defaultChecked)}function Iq(Q,$,J){if($.hasOwnProperty("value")||$.hasOwnProperty("defaultValue")){var E=$.type;if(!(E!=="submit"&&E!=="reset"||$.value!==void 0&&$.value!==null))return;$=""+Q._wrapperState.initialValue,J||$===Q.value||(Q.value=$),Q.defaultValue=$}J=Q.name,J!==""&&(Q.name=""),Q.defaultChecked=!!Q._wrapperState.initialChecked,J!==""&&(Q.name=J)}function gN(Q,$,J){if($!=="number"||HH(Q.ownerDocument)!==Q)J==null?Q.defaultValue=""+Q._wrapperState.initialValue:Q.defaultValue!==""+J&&(Q.defaultValue=""+J)}function qE(Q,$,J,E){if(Q=Q.options,$){$={};for(var Z=0;Z<J.length;Z++)$["$"+J[Z]]=!0;for(J=0;J<Q.length;J++)Z=$.hasOwnProperty("$"+Q[J].value),Q[J].selected!==Z&&(Q[J].selected=Z),Z&&E&&(Q[J].defaultSelected=!0)}else{J=""+D$(J),$=null;for(Z=0;Z<Q.length;Z++){if(Q[Z].value===J){Q[Z].selected=!0,E&&(Q[Z].defaultSelected=!0);return}$!==null||Q[Z].disabled||($=Q[Z])}$!==null&&($.selected=!0)}}function pN(Q,$){if($.dangerouslySetInnerHTML!=null)throw Error(P0(91));return L6({},$,{value:void 0,defaultValue:void 0,children:""+Q._wrapperState.initialValue})}function wq(Q,$){var J=$.value;if(J==null){if(J=$.children,$=$.defaultValue,J!=null){if($!=null)throw Error(P0(92));if(oZ(J)){if(1<J.length)throw Error(P0(93));J=J[0]}$=J}$==null&&($=""),J=$}Q._wrapperState={initialValue:D$(J)}}function jD(Q,$){var J=D$($.value),E=D$($.defaultValue);J!=null&&(J=""+J,J!==Q.value&&(Q.value=J),$.defaultValue==null&&Q.defaultValue!==J&&(Q.defaultValue=J)),E!=null&&(Q.defaultValue=""+E)}function Aq(Q){var $=Q.textContent;$===Q._wrapperState.initialValue&&$!==""&&$!==null&&(Q.value=$)}function yD(Q){switch(Q){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function mN(Q,$){return Q==null||Q==="http://www.w3.org/1999/xhtml"?yD($):Q==="http://www.w3.org/2000/svg"&&$==="foreignObject"?"http://www.w3.org/1999/xhtml":Q}function YK(Q,$){if($){var J=Q.firstChild;if(J&&J===Q.lastChild&&J.nodeType===3){J.nodeValue=$;return}}Q.textContent=$}function uD(Q,$,J){return $==null||typeof $==="boolean"||$===""?"":J||typeof $!=="number"||$===0||$K.hasOwnProperty(Q)&&$K[Q]?(""+$).trim():$+"px"}function xD(Q,$){Q=Q.style;for(var J in $)if($.hasOwnProperty(J)){var E=J.indexOf("--")===0,Z=uD(J,$[J],E);J==="float"&&(J="cssFloat"),E?Q.setProperty(J,Z):Q[J]=Z}}function dN(Q,$){if($){if(b4[Q]&&($.children!=null||$.dangerouslySetInnerHTML!=null))throw Error(P0(137,Q));if($.dangerouslySetInnerHTML!=null){if($.children!=null)throw Error(P0(60));if(typeof $.dangerouslySetInnerHTML!=="object"||!("__html"in $.dangerouslySetInnerHTML))throw Error(P0(61))}if($.style!=null&&typeof $.style!=="object")throw Error(P0(62))}}function nN(Q,$){if(Q.indexOf("-")===-1)return typeof $.is==="string";switch(Q){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}function jY(Q){return Q=Q.target||Q.srcElement||window,Q.correspondingUseElement&&(Q=Q.correspondingUseElement),Q.nodeType===3?Q.parentNode:Q}function Pq(Q){if(Q=PK(Q)){if(typeof iN!=="function")throw Error(P0(280));var $=Q.stateNode;$&&($=hH($),iN(Q.stateNode,Q.type,$))}}function lD(Q){DE?ME?ME.push(Q):ME=[Q]:DE=Q}function bD(){if(DE){var Q=DE,$=ME;if(ME=DE=null,Pq(Q),$)for(Q=0;Q<$.length;Q++)Pq($[Q])}}function gD(Q,$){return Q($)}function pD(){}function mD(Q,$,J){if(DN)return Q($,J);DN=!0;try{return gD(Q,$,J)}finally{if(DN=!1,DE!==null||ME!==null)pD(),bD()}}function GK(Q,$){var J=Q.stateNode;if(J===null)return null;var E=hH(J);if(E===null)return null;J=E[$];Q:switch($){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(E=!E.disabled)||(Q=Q.type,E=!(Q==="button"||Q==="input"||Q==="select"||Q==="textarea")),Q=!E;break Q;default:Q=!1}if(Q)return null;if(J&&typeof J!=="function")throw Error(P0(231,$,typeof J));return J}function g4(Q,$,J,E,Z,K,U,W,H){var X=Array.prototype.slice.call(arguments,3);try{$.apply(J,X)}catch(N){this.onError(N)}}function m4(Q,$,J,E,Z,K,U,W,H){JK=!1,XH=null,g4.apply(p4,arguments)}function d4(Q,$,J,E,Z,K,U,W,H){if(m4.apply(this,arguments),JK){if(JK){var X=XH;JK=!1,XH=null}else throw Error(P0(198));NH||(NH=!0,sN=X)}}function GJ(Q){var $=Q,J=Q;if(Q.alternate)for(;$.return;)$=$.return;else{Q=$;do $=Q,($.flags&4098)!==0&&(J=$.return),Q=$.return;while(Q)}return $.tag===3?J:null}function dD(Q){if(Q.tag===13){var $=Q.memoizedState;if($===null&&(Q=Q.alternate,Q!==null&&($=Q.memoizedState)),$!==null)return $.dehydrated}return null}function Sq(Q){if(GJ(Q)!==Q)throw Error(P0(188))}function n4(Q){var $=Q.alternate;if(!$){if($=GJ(Q),$===null)throw Error(P0(188));return $!==Q?null:Q}for(var J=Q,E=$;;){var Z=J.return;if(Z===null)break;var K=Z.alternate;if(K===null){if(E=Z.return,E!==null){J=E;continue}break}if(Z.child===K.child){for(K=Z.child;K;){if(K===J)return Sq(Z),Q;if(K===E)return Sq(Z),$;K=K.sibling}throw Error(P0(188))}if(J.return!==E.return)J=Z,E=K;else{for(var U=!1,W=Z.child;W;){if(W===J){U=!0,J=Z,E=K;break}if(W===E){U=!0,E=Z,J=K;break}W=W.sibling}if(!U){for(W=K.child;W;){if(W===J){U=!0,J=K,E=Z;break}if(W===E){U=!0,E=K,J=Z;break}W=W.sibling}if(!U)throw Error(P0(189))}}if(J.alternate!==E)throw Error(P0(190))}if(J.tag!==3)throw Error(P0(188));return J.stateNode.current===J?Q:$}function nD(Q){return Q=n4(Q),Q!==null?cD(Q):null}function cD(Q){if(Q.tag===5||Q.tag===6)return Q;for(Q=Q.child;Q!==null;){var $=cD(Q);if($!==null)return $;Q=Q.sibling}return null}function r4(Q){if(EQ&&typeof EQ.onCommitFiberRoot==="function")try{EQ.onCommitFiberRoot(fH,Q,void 0,(Q.current.flags&128)===128)}catch($){}}function e4(Q){return Q>>>=0,Q===0?32:31-(t4(Q)/a4|0)|0}function sZ(Q){switch(Q&-Q){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return Q&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return Q&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return Q}}function GH(Q,$){var J=Q.pendingLanes;if(J===0)return 0;var E=0,Z=Q.suspendedLanes,K=Q.pingedLanes,U=J&268435455;if(U!==0){var W=U&~Z;W!==0?E=sZ(W):(K&=U,K!==0&&(E=sZ(K)))}else U=J&~Z,U!==0?E=sZ(U):K!==0&&(E=sZ(K));if(E===0)return 0;if($!==0&&$!==E&&($&Z)===0&&(Z=E&-E,K=$&-$,Z>=K||Z===16&&(K&4194240)!==0))return $;if((E&4)!==0&&(E|=J&16),$=Q.entangledLanes,$!==0)for(Q=Q.entanglements,$&=E;0<$;)J=31-v7($),Z=1<<J,E|=Q[J],$&=~Z;return E}function QL(Q,$){switch(Q){case 1:case 2:case 4:return $+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return $+5000;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function $L(Q,$){for(var{suspendedLanes:J,pingedLanes:E,expirationTimes:Z,pendingLanes:K}=Q;0<K;){var U=31-v7(K),W=1<<U,H=Z[U];if(H===-1){if((W&J)===0||(W&E)!==0)Z[U]=QL(W,$)}else H<=$&&(Q.expiredLanes|=W);K&=~W}}function rN(Q){return Q=Q.pendingLanes&-1073741825,Q!==0?Q:Q&1073741824?1073741824:0}function rD(){var Q=lW;return lW<<=1,(lW&4194240)===0&&(lW=64),Q}function MN(Q){for(var $=[],J=0;31>J;J++)$.push(Q);return $}function wK(Q,$,J){Q.pendingLanes|=$,$!==536870912&&(Q.suspendedLanes=0,Q.pingedLanes=0),Q=Q.eventTimes,$=31-v7($),Q[$]=J}function JL(Q,$){var J=Q.pendingLanes&~$;Q.pendingLanes=$,Q.suspendedLanes=0,Q.pingedLanes=0,Q.expiredLanes&=$,Q.mutableReadLanes&=$,Q.entangledLanes&=$,$=Q.entanglements;var E=Q.eventTimes;for(Q=Q.expirationTimes;0<J;){var Z=31-v7(J),K=1<<Z;$[Z]=0,E[Z]=-1,Q[Z]=-1,J&=~K}}function hY(Q,$){var J=Q.entangledLanes|=$;for(Q=Q.entanglements;J;){var E=31-v7(J),Z=1<<E;Z&$|Q[E]&$&&(Q[E]|=$),J&=~Z}}function tD(Q){return Q&=-Q,1<Q?4<Q?(Q&268435455)!==0?16:536870912:4:1}function fq(Q,$){switch(Q){case"focusin":case"focusout":H$=null;break;case"dragenter":case"dragleave":X$=null;break;case"mouseover":case"mouseout":N$=null;break;case"pointerover":case"pointerout":OK.delete($.pointerId);break;case"gotpointercapture":case"lostpointercapture":kK.delete($.pointerId)}}function gZ(Q,$,J,E,Z,K){if(Q===null||Q.nativeEvent!==K)return Q={blockedOn:$,domEventName:J,eventSystemFlags:E,nativeEvent:K,targetContainers:[Z]},$!==null&&($=PK($),$!==null&&uY($)),Q;return Q.eventSystemFlags|=E,$=Q.targetContainers,Z!==null&&$.indexOf(Z)===-1&&$.push(Z),Q}function ZL(Q,$,J,E,Z){switch($){case"focusin":return H$=gZ(H$,Q,$,J,E,Z),!0;case"dragenter":return X$=gZ(X$,Q,$,J,E,Z),!0;case"mouseover":return N$=gZ(N$,Q,$,J,E,Z),!0;case"pointerover":var K=Z.pointerId;return OK.set(K,gZ(OK.get(K)||null,Q,$,J,E,Z)),!0;case"gotpointercapture":return K=Z.pointerId,kK.set(K,gZ(kK.get(K)||null,Q,$,J,E,Z)),!0}return!1}function JM(Q){var $=$J(Q.target);if($!==null){var J=GJ($);if(J!==null){if($=J.tag,$===13){if($=dD(J),$!==null){Q.blockedOn=$,$M(Q.priority,function(){eD(J)});return}}else if($===3&&J.stateNode.current.memoizedState.isDehydrated){Q.blockedOn=J.tag===3?J.stateNode.containerInfo:null;return}}}Q.blockedOn=null}function tW(Q){if(Q.blockedOn!==null)return!1;for(var $=Q.targetContainers;0<$.length;){var J=aN(Q.domEventName,Q.eventSystemFlags,$[0],Q.nativeEvent);if(J===null){J=Q.nativeEvent;var E=new J.constructor(J.type,J);cN=E,J.target.dispatchEvent(E),cN=null}else return $=PK(J),$!==null&&uY($),Q.blockedOn=J,!1;$.shift()}return!0}function vq(Q,$,J){tW(Q)&&J.delete($)}function KL(){tN=!1,H$!==null&&tW(H$)&&(H$=null),X$!==null&&tW(X$)&&(X$=null),N$!==null&&tW(N$)&&(N$=null),OK.forEach(vq),kK.forEach(vq)}function pZ(Q,$){Q.blockedOn===$&&(Q.blockedOn=null,tN||(tN=!0,G6.unstable_scheduleCallback(G6.unstable_NormalPriority,KL)))}function qK(Q){function $(Z){return pZ(Z,Q)}if(0<gW.length){pZ(gW[0],Q);for(var J=1;J<gW.length;J++){var E=gW[J];E.blockedOn===Q&&(E.blockedOn=null)}}H$!==null&&pZ(H$,Q),X$!==null&&pZ(X$,Q),N$!==null&&pZ(N$,Q),OK.forEach($),kK.forEach($);for(J=0;J<Z$.length;J++)E=Z$[J],E.blockedOn===Q&&(E.blockedOn=null);for(;0<Z$.length&&(J=Z$[0],J.blockedOn===null);)JM(J),J.blockedOn===null&&Z$.shift()}function UL(Q,$,J,E){var Z=l8,K=FE.transition;FE.transition=null;try{l8=1,xY(Q,$,J,E)}finally{l8=Z,FE.transition=K}}function WL(Q,$,J,E){var Z=l8,K=FE.transition;FE.transition=null;try{l8=4,xY(Q,$,J,E)}finally{l8=Z,FE.transition=K}}function xY(Q,$,J,E){if(OH){var Z=aN(Q,$,J,E);if(Z===null)LN(Q,$,E,kH,J),fq(Q,E);else if(ZL(Z,Q,$,J,E))E.stopPropagation();else if(fq(Q,E),$&4&&-1<EL.indexOf(Q)){for(;Z!==null;){var K=PK(Z);if(K!==null&&aD(K),K=aN(Q,$,J,E),K===null&&LN(Q,$,E,kH,J),K===Z)break;Z=K}Z!==null&&E.stopPropagation()}else LN(Q,$,E,null,J)}}function aN(Q,$,J,E){if(kH=null,Q=jY(E),Q=$J(Q),Q!==null)if($=GJ(Q),$===null)Q=null;else if(J=$.tag,J===13){if(Q=dD($),Q!==null)return Q;Q=null}else if(J===3){if($.stateNode.current.memoizedState.isDehydrated)return $.tag===3?$.stateNode.containerInfo:null;Q=null}else $!==Q&&(Q=null);return kH=Q,null}function EM(Q){switch(Q){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(o4()){case yY:return 1;case oD:return 4;case YH:case s4:return 16;case sD:return 536870912;default:return 16}default:return 16}}function ZM(){if(aW)return aW;var Q,$=lY,J=$.length,E,Z="value"in U$?U$.value:U$.textContent,K=Z.length;for(Q=0;Q<J&&$[Q]===Z[Q];Q++);var U=J-Q;for(E=1;E<=U&&$[J-E]===Z[K-E];E++);return aW=Z.slice(Q,1<E?1-E:void 0)}function eW(Q){var $=Q.keyCode;return"charCode"in Q?(Q=Q.charCode,Q===0&&$===13&&(Q=13)):Q=$,Q===10&&(Q=13),32<=Q||Q===13?Q:0}function pW(){return!0}function jq(){return!1}function J7(Q){function $(J,E,Z,K,U){this._reactName=J,this._targetInst=Z,this.type=E,this.nativeEvent=K,this.target=U,this.currentTarget=null;for(var W in Q)Q.hasOwnProperty(W)&&(J=Q[W],this[W]=J?J(K):K[W]);return this.isDefaultPrevented=(K.defaultPrevented!=null?K.defaultPrevented:K.returnValue===!1)?pW:jq,this.isPropagationStopped=jq,this}return L6($.prototype,{preventDefault:function(){this.defaultPrevented=!0;var J=this.nativeEvent;J&&(J.preventDefault?J.preventDefault():typeof J.returnValue!=="unknown"&&(J.returnValue=!1),this.isDefaultPrevented=pW)},stopPropagation:function(){var J=this.nativeEvent;J&&(J.stopPropagation?J.stopPropagation():typeof J.cancelBubble!=="unknown"&&(J.cancelBubble=!0),this.isPropagationStopped=pW)},persist:function(){},isPersistent:pW}),$}function _L(Q){var $=this.nativeEvent;return $.getModifierState?$.getModifierState(Q):(Q=VL[Q])?!!$[Q]:!1}function gY(){return _L}function UM(Q,$){switch(Q){case"keyup":return SL.indexOf($.keyCode)!==-1;case"keydown":return $.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function WM(Q){return Q=Q.detail,typeof Q==="object"&&"data"in Q?Q.data:null}function fL(Q,$){switch(Q){case"compositionend":return WM($);case"keypress":if($.which!==32)return null;return lq=!0,xq;case"textInput":return Q=$.data,Q===xq&&lq?null:Q;default:return null}}function vL(Q,$){if(KE)return Q==="compositionend"||!pY&&UM(Q,$)?(Q=ZM(),aW=lY=U$=null,KE=!1,Q):null;switch(Q){case"paste":return null;case"keypress":if(!($.ctrlKey||$.altKey||$.metaKey)||$.ctrlKey&&$.altKey){if($.char&&1<$.char.length)return $.char;if($.which)return String.fromCharCode($.which)}return null;case"compositionend":return KM&&$.locale!=="ko"?null:$.data;default:return null}}function bq(Q){var $=Q&&Q.nodeName&&Q.nodeName.toLowerCase();return $==="input"?!!jL[Q.type]:$==="textarea"?!0:!1}function HM(Q,$,J,E){lD(E),$=qH($,"onChange"),0<$.length&&(J=new bY("onChange","change",null,J,E),Q.push({event:J,listeners:$}))}function yL(Q){VM(Q,0)}function jH(Q){var $=HE(Q);if(fD($))return Q}function hL(Q,$){if(Q==="change")return $}function gq(){ZK&&(ZK.detachEvent("onpropertychange",NM),DK=ZK=null)}function NM(Q){if(Q.propertyName==="value"&&jH(DK)){var $=[];HM($,DK,Q,jY(Q)),mD(yL,$)}}function uL(Q,$,J){Q==="focusin"?(gq(),ZK=$,DK=J,ZK.attachEvent("onpropertychange",NM)):Q==="focusout"&&gq()}function xL(Q){if(Q==="selectionchange"||Q==="keyup"||Q==="keydown")return jH(DK)}function lL(Q,$){if(Q==="click")return jH($)}function bL(Q,$){if(Q==="input"||Q==="change")return jH($)}function gL(Q,$){return Q===$&&(Q!==0||1/Q===1/$)||Q!==Q&&$!==$}function MK(Q,$){if(y7(Q,$))return!0;if(typeof Q!=="object"||Q===null||typeof $!=="object"||$===null)return!1;var J=Object.keys(Q),E=Object.keys($);if(J.length!==E.length)return!1;for(E=0;E<J.length;E++){var Z=J[E];if(!jN.call($,Z)||!y7(Q[Z],$[Z]))return!1}return!0}function pq(Q){for(;Q&&Q.firstChild;)Q=Q.firstChild;return Q}function mq(Q,$){var J=pq(Q);Q=0;for(var E;J;){if(J.nodeType===3){if(E=Q+J.textContent.length,Q<=$&&E>=$)return{node:J,offset:$-Q};Q=E}Q:{for(;J;){if(J.nextSibling){J=J.nextSibling;break Q}J=J.parentNode}J=void 0}J=pq(J)}}function YM(Q,$){return Q&&$?Q===$?!0:Q&&Q.nodeType===3?!1:$&&$.nodeType===3?YM(Q,$.parentNode):("contains"in Q)?Q.contains($):Q.compareDocumentPosition?!!(Q.compareDocumentPosition($)&16):!1:!1}function GM(){for(var Q=window,$=HH();$ instanceof Q.HTMLIFrameElement;){try{var J=typeof $.contentWindow.location.href==="string"}catch(E){J=!1}if(J)Q=$.contentWindow;else break;$=HH(Q.document)}return $}function mY(Q){var $=Q&&Q.nodeName&&Q.nodeName.toLowerCase();return $&&($==="input"&&(Q.type==="text"||Q.type==="search"||Q.type==="tel"||Q.type==="url"||Q.type==="password")||$==="textarea"||Q.contentEditable==="true")}function pL(Q){var $=GM(),J=Q.focusedElem,E=Q.selectionRange;if($!==J&&J&&J.ownerDocument&&YM(J.ownerDocument.documentElement,J)){if(E!==null&&mY(J)){if($=E.start,Q=E.end,Q===void 0&&(Q=$),"selectionStart"in J)J.selectionStart=$,J.selectionEnd=Math.min(Q,J.value.length);else if(Q=($=J.ownerDocument||document)&&$.defaultView||window,Q.getSelection){Q=Q.getSelection();var Z=J.textContent.length,K=Math.min(E.start,Z);E=E.end===void 0?K:Math.min(E.end,Z),!Q.extend&&K>E&&(Z=E,E=K,K=Z),Z=mq(J,K);var U=mq(J,E);Z&&U&&(Q.rangeCount!==1||Q.anchorNode!==Z.node||Q.anchorOffset!==Z.offset||Q.focusNode!==U.node||Q.focusOffset!==U.offset)&&($=$.createRange(),$.setStart(Z.node,Z.offset),Q.removeAllRanges(),K>E?(Q.addRange($),Q.extend(U.node,U.offset)):($.setEnd(U.node,U.offset),Q.addRange($)))}}$=[];for(Q=J;Q=Q.parentNode;)Q.nodeType===1&&$.push({element:Q,left:Q.scrollLeft,top:Q.scrollTop});typeof J.focus==="function"&&J.focus();for(J=0;J<$.length;J++)Q=$[J],Q.element.scrollLeft=Q.left,Q.element.scrollTop=Q.top}}function dq(Q,$,J){var E=J.window===J?J.document:J.nodeType===9?J:J.ownerDocument;QY||UE==null||UE!==HH(E)||(E=UE,("selectionStart"in E)&&mY(E)?E={start:E.selectionStart,end:E.selectionEnd}:(E=(E.ownerDocument&&E.ownerDocument.defaultView||window).getSelection(),E={anchorNode:E.anchorNode,anchorOffset:E.anchorOffset,focusNode:E.focusNode,focusOffset:E.focusOffset}),KK&&MK(KK,E)||(KK=E,E=qH(eN,"onSelect"),0<E.length&&($=new bY("onSelect","select",null,$,J),Q.push({event:$,listeners:E}),$.target=UE)))}function mW(Q,$){var J={};return J[Q.toLowerCase()]=$.toLowerCase(),J["Webkit"+Q]="webkit"+$,J["Moz"+Q]="moz"+$,J}function yH(Q){if(BN[Q])return BN[Q];if(!WE[Q])return Q;var $=WE[Q],J;for(J in $)if($.hasOwnProperty(J)&&J in OM)return BN[Q]=$[J];return Q}function F$(Q,$){FM.set(Q,$),YJ($,[Q])}function cq(Q,$,J){var E=Q.type||"unknown-event";Q.currentTarget=J,d4(E,$,void 0,Q),Q.currentTarget=null}function VM(Q,$){$=($&4)!==0;for(var J=0;J<Q.length;J++){var E=Q[J],Z=E.event;E=E.listeners;Q:{var K=void 0;if($)for(var U=E.length-1;0<=U;U--){var W=E[U],H=W.instance,X=W.currentTarget;if(W=W.listener,H!==K&&Z.isPropagationStopped())break Q;cq(Z,W,X),K=H}else for(U=0;U<E.length;U++){if(W=E[U],H=W.instance,X=W.currentTarget,W=W.listener,H!==K&&Z.isPropagationStopped())break Q;cq(Z,W,X),K=H}}}if(NH)throw Q=sN,NH=!1,sN=null,Q}function H6(Q,$){var J=$[WY];J===void 0&&(J=$[WY]=new Set);var E=Q+"__bubble";J.has(E)||(_M($,Q,2,!1),J.add(E))}function CN(Q,$,J){var E=0;$&&(E|=4),_M(J,Q,E,$)}function FK(Q){if(!Q[dW]){Q[dW]=!0,wD.forEach(function(J){J!=="selectionchange"&&(dL.has(J)||CN(J,!1,Q),CN(J,!0,Q))});var $=Q.nodeType===9?Q:Q.ownerDocument;$===null||$[dW]||($[dW]=!0,CN("selectionchange",!1,$))}}function _M(Q,$,J,E){switch(EM($)){case 1:var Z=UL;break;case 4:Z=WL;break;default:Z=xY}J=Z.bind(null,$,J,Q),Z=void 0,!oN||$!=="touchstart"&&$!=="touchmove"&&$!=="wheel"||(Z=!0),E?Z!==void 0?Q.addEventListener($,J,{capture:!0,passive:Z}):Q.addEventListener($,J,!0):Z!==void 0?Q.addEventListener($,J,{passive:Z}):Q.addEventListener($,J,!1)}function LN(Q,$,J,E,Z){var K=E;if(($&1)===0&&($&2)===0&&E!==null)Q:for(;;){if(E===null)return;var U=E.tag;if(U===3||U===4){var W=E.stateNode.containerInfo;if(W===Z||W.nodeType===8&&W.parentNode===Z)break;if(U===4)for(U=E.return;U!==null;){var H=U.tag;if(H===3||H===4){if(H=U.stateNode.containerInfo,H===Z||H.nodeType===8&&H.parentNode===Z)return}U=U.return}for(;W!==null;){if(U=$J(W),U===null)return;if(H=U.tag,H===5||H===6){E=K=U;continue Q}W=W.parentNode}}E=E.return}mD(function(){var X=K,N=jY(J),O=[];Q:{var G=FM.get(Q);if(G!==void 0){var q=bY,V=Q;switch(Q){case"keypress":if(eW(J)===0)break Q;case"keydown":case"keyup":q=CL;break;case"focusin":V="focus",q=_N;break;case"focusout":V="blur",q=_N;break;case"beforeblur":case"afterblur":q=_N;break;case"click":if(J.button===2)break Q;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":q=yq;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":q=NL;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":q=zL;break;case kM:case qM:case DM:q=OL;break;case MM:q=wL;break;case"scroll":q=HL;break;case"wheel":q=PL;break;case"copy":case"cut":case"paste":q=qL;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":q=uq}var _=($&4)!==0,M=!_&&Q==="scroll",Y=_?G!==null?G+"Capture":null:G;_=[];for(var F=X,D;F!==null;){D=F;var z=D.stateNode;if(D.tag===5&&z!==null&&(D=z,Y!==null&&(z=GK(F,Y),z!=null&&_.push(VK(F,z,D)))),M)break;F=F.return}0<_.length&&(G=new q(G,V,null,J,N),O.push({event:G,listeners:_}))}}if(($&7)===0){Q:{if(G=Q==="mouseover"||Q==="pointerover",q=Q==="mouseout"||Q==="pointerout",G&&J!==cN&&(V=J.relatedTarget||J.fromElement)&&($J(V)||V[BQ]))break Q;if(q||G){if(G=N.window===N?N:(G=N.ownerDocument)?G.defaultView||G.parentWindow:window,q){if(V=J.relatedTarget||J.toElement,q=X,V=V?$J(V):null,V!==null&&(M=GJ(V),V!==M||V.tag!==5&&V.tag!==6))V=null}else q=null,V=X;if(q!==V){if(_=yq,z="onMouseLeave",Y="onMouseEnter",F="mouse",Q==="pointerout"||Q==="pointerover")_=uq,z="onPointerLeave",Y="onPointerEnter",F="pointer";if(M=q==null?G:HE(q),D=V==null?G:HE(V),G=new _(z,F+"leave",q,J,N),G.target=M,G.relatedTarget=D,z=null,$J(N)===X&&(_=new _(Y,F+"enter",V,J,N),_.target=D,_.relatedTarget=M,z=_),M=z,q&&V)$:{_=q,Y=V,F=0;for(D=_;D;D=$E(D))F++;D=0;for(z=Y;z;z=$E(z))D++;for(;0<F-D;)_=$E(_),F--;for(;0<D-F;)Y=$E(Y),D--;for(;F--;){if(_===Y||Y!==null&&_===Y.alternate)break $;_=$E(_),Y=$E(Y)}_=null}else _=null;q!==null&&iq(O,G,q,_,!1),V!==null&&M!==null&&iq(O,M,V,_,!0)}}}Q:{if(G=X?HE(X):window,q=G.nodeName&&G.nodeName.toLowerCase(),q==="select"||q==="input"&&G.type==="file")var h=hL;else if(bq(G))if(XM)h=bL;else{h=xL;var v=uL}else(q=G.nodeName)&&q.toLowerCase()==="input"&&(G.type==="checkbox"||G.type==="radio")&&(h=lL);if(h&&(h=h(Q,X))){HM(O,h,J,N);break Q}v&&v(Q,G,X),Q==="focusout"&&(v=G._wrapperState)&&v.controlled&&G.type==="number"&&gN(G,"number",G.value)}switch(v=X?HE(X):window,Q){case"focusin":if(bq(v)||v.contentEditable==="true")UE=v,eN=X,KK=null;break;case"focusout":KK=eN=UE=null;break;case"mousedown":QY=!0;break;case"contextmenu":case"mouseup":case"dragend":QY=!1,dq(O,J,N);break;case"selectionchange":if(mL)break;case"keydown":case"keyup":dq(O,J,N)}var j;if(pY)Q:{switch(Q){case"compositionstart":var p="onCompositionStart";break Q;case"compositionend":p="onCompositionEnd";break Q;case"compositionupdate":p="onCompositionUpdate";break Q}p=void 0}else KE?UM(Q,J)&&(p="onCompositionEnd"):Q==="keydown"&&J.keyCode===229&&(p="onCompositionStart");if(p&&(KM&&J.locale!=="ko"&&(KE||p!=="onCompositionStart"?p==="onCompositionEnd"&&KE&&(j=ZM()):(U$=N,lY=("value"in U$)?U$.value:U$.textContent,KE=!0)),v=qH(X,p),0<v.length&&(p=new hq(p,Q,null,J,N),O.push({event:p,listeners:v}),j?p.data=j:(j=WM(J),j!==null&&(p.data=j)))),j=TL?fL(Q,J):vL(Q,J))X=qH(X,"onBeforeInput"),0<X.length&&(N=new hq("onBeforeInput","beforeinput",null,J,N),O.push({event:N,listeners:X}),N.data=j)}VM(O,$)})}function VK(Q,$,J){return{instance:Q,listener:$,currentTarget:J}}function qH(Q,$){for(var J=$+"Capture",E=[];Q!==null;){var Z=Q,K=Z.stateNode;Z.tag===5&&K!==null&&(Z=K,K=GK(Q,J),K!=null&&E.unshift(VK(Q,K,Z)),K=GK(Q,$),K!=null&&E.push(VK(Q,K,Z))),Q=Q.return}return E}function $E(Q){if(Q===null)return null;do Q=Q.return;while(Q&&Q.tag!==5);return Q?Q:null}function iq(Q,$,J,E,Z){for(var K=$._reactName,U=[];J!==null&&J!==E;){var W=J,H=W.alternate,X=W.stateNode;if(H!==null&&H===E)break;W.tag===5&&X!==null&&(W=X,Z?(H=GK(J,K),H!=null&&U.unshift(VK(J,H,W))):Z||(H=GK(J,K),H!=null&&U.push(VK(J,H,W)))),J=J.return}U.length!==0&&Q.push({event:$,listeners:U})}function oq(Q){return(typeof Q==="string"?Q:""+Q).replace(nL,`
`).replace(cL,"")}function nW(Q,$,J){if($=oq($),oq(Q)!==$&&J)throw Error(P0(425))}function DH(){}function KY(Q,$){return Q==="textarea"||Q==="noscript"||typeof $.children==="string"||typeof $.children==="number"||typeof $.dangerouslySetInnerHTML==="object"&&$.dangerouslySetInnerHTML!==null&&$.dangerouslySetInnerHTML.__html!=null}function sL(Q){setTimeout(function(){throw Q})}function RN(Q,$){var J=$,E=0;do{var Z=J.nextSibling;if(Q.removeChild(J),Z&&Z.nodeType===8)if(J=Z.data,J==="/$"){if(E===0){Q.removeChild(Z),qK($);return}E--}else J!=="$"&&J!=="$?"&&J!=="$!"||E++;J=Z}while(J);qK($)}function Y$(Q){for(;Q!=null;Q=Q.nextSibling){var $=Q.nodeType;if($===1||$===3)break;if($===8){if($=Q.data,$==="$"||$==="$!"||$==="$?")break;if($==="/$")return null}}return Q}function rq(Q){Q=Q.previousSibling;for(var $=0;Q;){if(Q.nodeType===8){var J=Q.data;if(J==="$"||J==="$!"||J==="$?"){if($===0)return Q;$--}else J==="/$"&&$++}Q=Q.previousSibling}return null}function $J(Q){var $=Q[JQ];if($)return $;for(var J=Q.parentNode;J;){if($=J[BQ]||J[JQ]){if(J=$.alternate,$.child!==null||J!==null&&J.child!==null)for(Q=rq(Q);Q!==null;){if(J=Q[JQ])return J;Q=rq(Q)}return $}Q=J,J=Q.parentNode}return null}function PK(Q){return Q=Q[JQ]||Q[BQ],!Q||Q.tag!==5&&Q.tag!==6&&Q.tag!==13&&Q.tag!==3?null:Q}function HE(Q){if(Q.tag===5||Q.tag===6)return Q.stateNode;throw Error(P0(33))}function hH(Q){return Q[_K]||null}function V$(Q){return{current:Q}}function X6(Q){0>XE||(Q.current=HY[XE],HY[XE]=null,XE--)}function E6(Q,$){XE++,HY[XE]=Q.current,Q.current=$}function CE(Q,$){var J=Q.type.contextTypes;if(!J)return M$;var E=Q.stateNode;if(E&&E.__reactInternalMemoizedUnmaskedChildContext===$)return E.__reactInternalMemoizedMaskedChildContext;var Z={},K;for(K in J)Z[K]=$[K];return E&&(Q=Q.stateNode,Q.__reactInternalMemoizedUnmaskedChildContext=$,Q.__reactInternalMemoizedMaskedChildContext=Z),Z}function p9(Q){return Q=Q.childContextTypes,Q!==null&&Q!==void 0}function MH(){X6(g9),X6(D9)}function tq(Q,$,J){if(D9.current!==M$)throw Error(P0(168));E6(D9,$),E6(g9,J)}function BM(Q,$,J){var E=Q.stateNode;if($=$.childContextTypes,typeof E.getChildContext!=="function")return J;E=E.getChildContext();for(var Z in E)if(!(Z in $))throw Error(P0(108,u4(Q)||"Unknown",Z));return L6({},J,E)}function FH(Q){return Q=(Q=Q.stateNode)&&Q.__reactInternalMemoizedMergedChildContext||M$,UJ=D9.current,E6(D9,Q),E6(g9,g9.current),!0}function aq(Q,$,J){var E=Q.stateNode;if(!E)throw Error(P0(169));J?(Q=BM(Q,$,UJ),E.__reactInternalMemoizedMergedChildContext=Q,X6(g9),X6(D9),E6(D9,Q)):X6(g9),E6(g9,J)}function CM(Q){DQ===null?DQ=[Q]:DQ.push(Q)}function aL(Q){uH=!0,CM(Q)}function _$(){if(!zN&&DQ!==null){zN=!0;var Q=0,$=l8;try{var J=DQ;for(l8=1;Q<J.length;Q++){var E=J[Q];do E=E(!0);while(E!==null)}DQ=null,uH=!1}catch(Z){throw DQ!==null&&(DQ=DQ.slice(Q+1)),iD(yY,_$),Z}finally{l8=$,zN=!1}}return null}function e$(Q,$){NE[YE++]=_H,NE[YE++]=VH,VH=Q,_H=$}function LM(Q,$,J){O7[k7++]=MQ,O7[k7++]=FQ,O7[k7++]=WJ,WJ=Q;var E=MQ;Q=FQ;var Z=32-v7(E)-1;E&=~(1<<Z),J+=1;var K=32-v7($)+Z;if(30<K){var U=Z-Z%5;K=(E&(1<<U)-1).toString(32),E>>=U,Z-=U,MQ=1<<32-v7($)+Z|J<<Z|E,FQ=K+Q}else MQ=1<<K|J<<Z|E,FQ=Q}function dY(Q){Q.return!==null&&(e$(Q,1),LM(Q,1,0))}function nY(Q){for(;Q===VH;)VH=NE[--YE],NE[YE]=null,_H=NE[--YE],NE[YE]=null;for(;Q===WJ;)WJ=O7[--k7],O7[k7]=null,FQ=O7[--k7],O7[k7]=null,MQ=O7[--k7],O7[k7]=null}function RM(Q,$){var J=q7(5,null,null,0);J.elementType="DELETED",J.stateNode=$,J.return=Q,$=Q.deletions,$===null?(Q.deletions=[J],Q.flags|=16):$.push(J)}function eq(Q,$){switch(Q.tag){case 5:var J=Q.type;return $=$.nodeType!==1||J.toLowerCase()!==$.nodeName.toLowerCase()?null:$,$!==null?(Q.stateNode=$,$7=Q,Q7=Y$($.firstChild),!0):!1;case 6:return $=Q.pendingProps===""||$.nodeType!==3?null:$,$!==null?(Q.stateNode=$,$7=Q,Q7=null,!0):!1;case 13:return $=$.nodeType!==8?null:$,$!==null?(J=WJ!==null?{id:MQ,overflow:FQ}:null,Q.memoizedState={dehydrated:$,treeContext:J,retryLane:1073741824},J=q7(18,null,null,0),J.stateNode=$,J.return=Q,Q.child=J,$7=Q,Q7=null,!0):!1;default:return!1}}function XY(Q){return(Q.mode&1)!==0&&(Q.flags&128)===0}function NY(Q){if(Y6){var $=Q7;if($){var J=$;if(!eq(Q,$)){if(XY(Q))throw Error(P0(418));$=Y$(J.nextSibling);var E=$7;$&&eq(Q,$)?RM(E,J):(Q.flags=Q.flags&-4097|2,Y6=!1,$7=Q)}}else{if(XY(Q))throw Error(P0(418));Q.flags=Q.flags&-4097|2,Y6=!1,$7=Q}}}function QD(Q){for(Q=Q.return;Q!==null&&Q.tag!==5&&Q.tag!==3&&Q.tag!==13;)Q=Q.return;$7=Q}function cW(Q){if(Q!==$7)return!1;if(!Y6)return QD(Q),Y6=!0,!1;var $;if(($=Q.tag!==3)&&!($=Q.tag!==5)&&($=Q.type,$=$!=="head"&&$!=="body"&&!KY(Q.type,Q.memoizedProps)),$&&($=Q7)){if(XY(Q))throw zM(),Error(P0(418));for(;$;)RM(Q,$),$=Y$($.nextSibling)}if(QD(Q),Q.tag===13){if(Q=Q.memoizedState,Q=Q!==null?Q.dehydrated:null,!Q)throw Error(P0(317));Q:{Q=Q.nextSibling;for($=0;Q;){if(Q.nodeType===8){var J=Q.data;if(J==="/$"){if($===0){Q7=Y$(Q.nextSibling);break Q}$--}else J!=="$"&&J!=="$!"&&J!=="$?"||$++}Q=Q.nextSibling}Q7=null}}else Q7=$7?Y$(Q.stateNode.nextSibling):null;return!0}function zM(){for(var Q=Q7;Q;)Q=Y$(Q.nextSibling)}function LE(){Q7=$7=null,Y6=!1}function cY(Q){f7===null?f7=[Q]:f7.push(Q)}function dZ(Q,$,J){if(Q=J.ref,Q!==null&&typeof Q!=="function"&&typeof Q!=="object"){if(J._owner){if(J=J._owner,J){if(J.tag!==1)throw Error(P0(309));var E=J.stateNode}if(!E)throw Error(P0(147,Q));var Z=E,K=""+Q;if($!==null&&$.ref!==null&&typeof $.ref==="function"&&$.ref._stringRef===K)return $.ref;return $=function(U){var W=Z.refs;U===null?delete W[K]:W[K]=U},$._stringRef=K,$}if(typeof Q!=="string")throw Error(P0(284));if(!J._owner)throw Error(P0(290,Q))}return Q}function iW(Q,$){throw Q=Object.prototype.toString.call($),Error(P0(31,Q==="[object Object]"?"object with keys {"+Object.keys($).join(", ")+"}":Q))}function $D(Q){var $=Q._init;return $(Q._payload)}function IM(Q){function $(Y,F){if(Q){var D=Y.deletions;D===null?(Y.deletions=[F],Y.flags|=16):D.push(F)}}function J(Y,F){if(!Q)return null;for(;F!==null;)$(Y,F),F=F.sibling;return null}function E(Y,F){for(Y=new Map;F!==null;)F.key!==null?Y.set(F.key,F):Y.set(F.index,F),F=F.sibling;return Y}function Z(Y,F){return Y=q$(Y,F),Y.index=0,Y.sibling=null,Y}function K(Y,F,D){if(Y.index=D,!Q)return Y.flags|=1048576,F;if(D=Y.alternate,D!==null)return D=D.index,D<F?(Y.flags|=2,F):D;return Y.flags|=2,F}function U(Y){return Q&&Y.alternate===null&&(Y.flags|=2),Y}function W(Y,F,D,z){if(F===null||F.tag!==6)return F=fN(D,Y.mode,z),F.return=Y,F;return F=Z(F,D),F.return=Y,F}function H(Y,F,D,z){var h=D.type;if(h===ZE)return N(Y,F,D.props.children,z,D.key);if(F!==null&&(F.elementType===h||typeof h==="object"&&h!==null&&h.$$typeof===J$&&$D(h)===F.type))return z=Z(F,D.props),z.ref=dZ(Y,F,D),z.return=Y,z;return z=WH(D.type,D.key,D.props,null,Y.mode,z),z.ref=dZ(Y,F,D),z.return=Y,z}function X(Y,F,D,z){if(F===null||F.tag!==4||F.stateNode.containerInfo!==D.containerInfo||F.stateNode.implementation!==D.implementation)return F=vN(D,Y.mode,z),F.return=Y,F;return F=Z(F,D.children||[]),F.return=Y,F}function N(Y,F,D,z,h){if(F===null||F.tag!==7)return F=KJ(D,Y.mode,z,h),F.return=Y,F;return F=Z(F,D),F.return=Y,F}function O(Y,F,D){if(typeof F==="string"&&F!==""||typeof F==="number")return F=fN(""+F,Y.mode,D),F.return=Y,F;if(typeof F==="object"&&F!==null){switch(F.$$typeof){case hW:return D=WH(F.type,F.key,F.props,null,Y.mode,D),D.ref=dZ(Y,null,F),D.return=Y,D;case EE:return F=vN(F,Y.mode,D),F.return=Y,F;case J$:var z=F._init;return O(Y,z(F._payload),D)}if(oZ(F)||bZ(F))return F=KJ(F,Y.mode,D,null),F.return=Y,F;iW(Y,F)}return null}function G(Y,F,D,z){var h=F!==null?F.key:null;if(typeof D==="string"&&D!==""||typeof D==="number")return h!==null?null:W(Y,F,""+D,z);if(typeof D==="object"&&D!==null){switch(D.$$typeof){case hW:return D.key===h?H(Y,F,D,z):null;case EE:return D.key===h?X(Y,F,D,z):null;case J$:return h=D._init,G(Y,F,h(D._payload),z)}if(oZ(D)||bZ(D))return h!==null?null:N(Y,F,D,z,null);iW(Y,D)}return null}function q(Y,F,D,z,h){if(typeof z==="string"&&z!==""||typeof z==="number")return Y=Y.get(D)||null,W(F,Y,""+z,h);if(typeof z==="object"&&z!==null){switch(z.$$typeof){case hW:return Y=Y.get(z.key===null?D:z.key)||null,H(F,Y,z,h);case EE:return Y=Y.get(z.key===null?D:z.key)||null,X(F,Y,z,h);case J$:var v=z._init;return q(Y,F,D,v(z._payload),h)}if(oZ(z)||bZ(z))return Y=Y.get(D)||null,N(F,Y,z,h,null);iW(F,z)}return null}function V(Y,F,D,z){for(var h=null,v=null,j=F,p=F=0,A=null;j!==null&&p<D.length;p++){j.index>p?(A=j,j=null):A=j.sibling;var P=G(Y,j,D[p],z);if(P===null){j===null&&(j=A);break}Q&&j&&P.alternate===null&&$(Y,j),F=K(P,F,p),v===null?h=P:v.sibling=P,v=P,j=A}if(p===D.length)return J(Y,j),Y6&&e$(Y,p),h;if(j===null){for(;p<D.length;p++)j=O(Y,D[p],z),j!==null&&(F=K(j,F,p),v===null?h=j:v.sibling=j,v=j);return Y6&&e$(Y,p),h}for(j=E(Y,j);p<D.length;p++)A=q(j,Y,p,D[p],z),A!==null&&(Q&&A.alternate!==null&&j.delete(A.key===null?p:A.key),F=K(A,F,p),v===null?h=A:v.sibling=A,v=A);return Q&&j.forEach(function(b){return $(Y,b)}),Y6&&e$(Y,p),h}function _(Y,F,D,z){var h=bZ(D);if(typeof h!=="function")throw Error(P0(150));if(D=h.call(D),D==null)throw Error(P0(151));for(var v=h=null,j=F,p=F=0,A=null,P=D.next();j!==null&&!P.done;p++,P=D.next()){j.index>p?(A=j,j=null):A=j.sibling;var b=G(Y,j,P.value,z);if(b===null){j===null&&(j=A);break}Q&&j&&b.alternate===null&&$(Y,j),F=K(b,F,p),v===null?h=b:v.sibling=b,v=b,j=A}if(P.done)return J(Y,j),Y6&&e$(Y,p),h;if(j===null){for(;!P.done;p++,P=D.next())P=O(Y,P.value,z),P!==null&&(F=K(P,F,p),v===null?h=P:v.sibling=P,v=P);return Y6&&e$(Y,p),h}for(j=E(Y,j);!P.done;p++,P=D.next())P=q(j,Y,p,P.value,z),P!==null&&(Q&&P.alternate!==null&&j.delete(P.key===null?p:P.key),F=K(P,F,p),v===null?h=P:v.sibling=P,v=P);return Q&&j.forEach(function(Z0){return $(Y,Z0)}),Y6&&e$(Y,p),h}function M(Y,F,D,z){if(typeof D==="object"&&D!==null&&D.type===ZE&&D.key===null&&(D=D.props.children),typeof D==="object"&&D!==null){switch(D.$$typeof){case hW:Q:{for(var h=D.key,v=F;v!==null;){if(v.key===h){if(h=D.type,h===ZE){if(v.tag===7){J(Y,v.sibling),F=Z(v,D.props.children),F.return=Y,Y=F;break Q}}else if(v.elementType===h||typeof h==="object"&&h!==null&&h.$$typeof===J$&&$D(h)===v.type){J(Y,v.sibling),F=Z(v,D.props),F.ref=dZ(Y,v,D),F.return=Y,Y=F;break Q}J(Y,v);break}else $(Y,v);v=v.sibling}D.type===ZE?(F=KJ(D.props.children,Y.mode,z,D.key),F.return=Y,Y=F):(z=WH(D.type,D.key,D.props,null,Y.mode,z),z.ref=dZ(Y,F,D),z.return=Y,Y=z)}return U(Y);case EE:Q:{for(v=D.key;F!==null;){if(F.key===v)if(F.tag===4&&F.stateNode.containerInfo===D.containerInfo&&F.stateNode.implementation===D.implementation){J(Y,F.sibling),F=Z(F,D.children||[]),F.return=Y,Y=F;break Q}else{J(Y,F);break}else $(Y,F);F=F.sibling}F=vN(D,Y.mode,z),F.return=Y,Y=F}return U(Y);case J$:return v=D._init,M(Y,F,v(D._payload),z)}if(oZ(D))return V(Y,F,D,z);if(bZ(D))return _(Y,F,D,z);iW(Y,D)}return typeof D==="string"&&D!==""||typeof D==="number"?(D=""+D,F!==null&&F.tag===6?(J(Y,F.sibling),F=Z(F,D),F.return=Y,Y=F):(J(Y,F),F=fN(D,Y.mode,z),F.return=Y,Y=F),U(Y)):J(Y,F)}return M}function oY(){iY=GE=CH=null}function sY(Q){var $=BH.current;X6(BH),Q._currentValue=$}function YY(Q,$,J){for(;Q!==null;){var E=Q.alternate;if((Q.childLanes&$)!==$?(Q.childLanes|=$,E!==null&&(E.childLanes|=$)):E!==null&&(E.childLanes&$)!==$&&(E.childLanes|=$),Q===J)break;Q=Q.return}}function VE(Q,$){CH=Q,iY=GE=null,Q=Q.dependencies,Q!==null&&Q.firstContext!==null&&((Q.lanes&$)!==0&&(b9=!0),Q.firstContext=null)}function M7(Q){var $=Q._currentValue;if(iY!==Q)if(Q={context:Q,memoizedValue:$,next:null},GE===null){if(CH===null)throw Error(P0(308));GE=Q,CH.dependencies={lanes:0,firstContext:Q}}else GE=GE.next=Q;return $}function rY(Q){JJ===null?JJ=[Q]:JJ.push(Q)}function AM(Q,$,J,E){var Z=$.interleaved;return Z===null?(J.next=J,rY($)):(J.next=Z.next,Z.next=J),$.interleaved=J,CQ(Q,E)}function CQ(Q,$){Q.lanes|=$;var J=Q.alternate;J!==null&&(J.lanes|=$),J=Q;for(Q=Q.return;Q!==null;)Q.childLanes|=$,J=Q.alternate,J!==null&&(J.childLanes|=$),J=Q,Q=Q.return;return J.tag===3?J.stateNode:null}function tY(Q){Q.updateQueue={baseState:Q.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function PM(Q,$){Q=Q.updateQueue,$.updateQueue===Q&&($.updateQueue={baseState:Q.baseState,firstBaseUpdate:Q.firstBaseUpdate,lastBaseUpdate:Q.lastBaseUpdate,shared:Q.shared,effects:Q.effects})}function VQ(Q,$){return{eventTime:Q,lane:$,tag:0,payload:null,callback:null,next:null}}function G$(Q,$,J){var E=Q.updateQueue;if(E===null)return null;if(E=E.shared,(T8&2)!==0){var Z=E.pending;return Z===null?$.next=$:($.next=Z.next,Z.next=$),E.pending=$,CQ(Q,J)}return Z=E.interleaved,Z===null?($.next=$,rY(E)):($.next=Z.next,Z.next=$),E.interleaved=$,CQ(Q,J)}function $H(Q,$,J){if($=$.updateQueue,$!==null&&($=$.shared,(J&4194240)!==0)){var E=$.lanes;E&=Q.pendingLanes,J|=E,$.lanes=J,hY(Q,J)}}function JD(Q,$){var{updateQueue:J,alternate:E}=Q;if(E!==null&&(E=E.updateQueue,J===E)){var Z=null,K=null;if(J=J.firstBaseUpdate,J!==null){do{var U={eventTime:J.eventTime,lane:J.lane,tag:J.tag,payload:J.payload,callback:J.callback,next:null};K===null?Z=K=U:K=K.next=U,J=J.next}while(J!==null);K===null?Z=K=$:K=K.next=$}else Z=K=$;J={baseState:E.baseState,firstBaseUpdate:Z,lastBaseUpdate:K,shared:E.shared,effects:E.effects},Q.updateQueue=J;return}Q=J.lastBaseUpdate,Q===null?J.firstBaseUpdate=$:Q.next=$,J.lastBaseUpdate=$}function LH(Q,$,J,E){var Z=Q.updateQueue;E$=!1;var{firstBaseUpdate:K,lastBaseUpdate:U}=Z,W=Z.shared.pending;if(W!==null){Z.shared.pending=null;var H=W,X=H.next;H.next=null,U===null?K=X:U.next=X,U=H;var N=Q.alternate;N!==null&&(N=N.updateQueue,W=N.lastBaseUpdate,W!==U&&(W===null?N.firstBaseUpdate=X:W.next=X,N.lastBaseUpdate=H))}if(K!==null){var O=Z.baseState;U=0,N=X=H=null,W=K;do{var{lane:G,eventTime:q}=W;if((E&G)===G){N!==null&&(N=N.next={eventTime:q,lane:0,tag:W.tag,payload:W.payload,callback:W.callback,next:null});Q:{var V=Q,_=W;switch(G=$,q=J,_.tag){case 1:if(V=_.payload,typeof V==="function"){O=V.call(q,O,G);break Q}O=V;break Q;case 3:V.flags=V.flags&-65537|128;case 0:if(V=_.payload,G=typeof V==="function"?V.call(q,O,G):V,G===null||G===void 0)break Q;O=L6({},O,G);break Q;case 2:E$=!0}}W.callback!==null&&W.lane!==0&&(Q.flags|=64,G=Z.effects,G===null?Z.effects=[W]:G.push(W))}else q={eventTime:q,lane:G,tag:W.tag,payload:W.payload,callback:W.callback,next:null},N===null?(X=N=q,H=O):N=N.next=q,U|=G;if(W=W.next,W===null)if(W=Z.shared.pending,W===null)break;else G=W,W=G.next,G.next=null,Z.lastBaseUpdate=G,Z.shared.pending=null}while(1);if(N===null&&(H=O),Z.baseState=H,Z.firstBaseUpdate=X,Z.lastBaseUpdate=N,$=Z.shared.interleaved,$!==null){Z=$;do U|=Z.lane,Z=Z.next;while(Z!==$)}else K===null&&(Z.shared.lanes=0);XJ|=U,Q.lanes=U,Q.memoizedState=O}}function ED(Q,$,J){if(Q=$.effects,$.effects=null,Q!==null)for($=0;$<Q.length;$++){var E=Q[$],Z=E.callback;if(Z!==null){if(E.callback=null,E=J,typeof Z!=="function")throw Error(P0(191,Z));Z.call(E)}}}function EJ(Q){if(Q===SK)throw Error(P0(174));return Q}function aY(Q,$){switch(E6(CK,$),E6(BK,Q),E6(ZQ,SK),Q=$.nodeType,Q){case 9:case 11:$=($=$.documentElement)?$.namespaceURI:mN(null,"");break;default:Q=Q===8?$.parentNode:$,$=Q.namespaceURI||null,Q=Q.tagName,$=mN($,Q)}X6(ZQ),E6(ZQ,$)}function zE(){X6(ZQ),X6(BK),X6(CK)}function SM(Q){EJ(CK.current);var $=EJ(ZQ.current),J=mN($,Q.type);$!==J&&(E6(BK,Q),E6(ZQ,J))}function eY(Q){BK.current===Q&&(X6(ZQ),X6(BK))}function RH(Q){for(var $=Q;$!==null;){if($.tag===13){var J=$.memoizedState;if(J!==null&&(J=J.dehydrated,J===null||J.data==="$?"||J.data==="$!"))return $}else if($.tag===19&&$.memoizedProps.revealOrder!==void 0){if(($.flags&128)!==0)return $}else if($.child!==null){$.child.return=$,$=$.child;continue}if($===Q)break;for(;$.sibling===null;){if($.return===null||$.return===Q)return null;$=$.return}$.sibling.return=$.return,$=$.sibling}return null}function QG(){for(var Q=0;Q<IN.length;Q++)IN[Q]._workInProgressVersionPrimary=null;IN.length=0}function O9(){throw Error(P0(321))}function $G(Q,$){if($===null)return!1;for(var J=0;J<$.length&&J<Q.length;J++)if(!y7(Q[J],$[J]))return!1;return!0}function JG(Q,$,J,E,Z,K){if(HJ=K,C6=$,$.memoizedState=null,$.updateQueue=null,$.lanes=0,JH.current=Q===null||Q.memoizedState===null?Z3:K3,Q=J(E,Z),UK){K=0;do{if(UK=!1,LK=0,25<=K)throw Error(P0(301));K+=1,s6=p6=null,$.updateQueue=null,JH.current=U3,Q=J(E,Z)}while(UK)}if(JH.current=IH,$=p6!==null&&p6.next!==null,HJ=0,s6=p6=C6=null,zH=!1,$)throw Error(P0(300));return Q}function EG(){var Q=LK!==0;return LK=0,Q}function $Q(){var Q={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return s6===null?C6.memoizedState=s6=Q:s6=s6.next=Q,s6}function F7(){if(p6===null){var Q=C6.alternate;Q=Q!==null?Q.memoizedState:null}else Q=p6.next;var $=s6===null?C6.memoizedState:s6.next;if($!==null)s6=$,p6=Q;else{if(Q===null)throw Error(P0(310));p6=Q,Q={memoizedState:p6.memoizedState,baseState:p6.baseState,baseQueue:p6.baseQueue,queue:p6.queue,next:null},s6===null?C6.memoizedState=s6=Q:s6=s6.next=Q}return s6}function RK(Q,$){return typeof $==="function"?$(Q):$}function AN(Q){var $=F7(),J=$.queue;if(J===null)throw Error(P0(311));J.lastRenderedReducer=Q;var E=p6,Z=E.baseQueue,K=J.pending;if(K!==null){if(Z!==null){var U=Z.next;Z.next=K.next,K.next=U}E.baseQueue=Z=K,J.pending=null}if(Z!==null){K=Z.next,E=E.baseState;var W=U=null,H=null,X=K;do{var N=X.lane;if((HJ&N)===N)H!==null&&(H=H.next={lane:0,action:X.action,hasEagerState:X.hasEagerState,eagerState:X.eagerState,next:null}),E=X.hasEagerState?X.eagerState:Q(E,X.action);else{var O={lane:N,action:X.action,hasEagerState:X.hasEagerState,eagerState:X.eagerState,next:null};H===null?(W=H=O,U=E):H=H.next=O,C6.lanes|=N,XJ|=N}X=X.next}while(X!==null&&X!==K);H===null?U=E:H.next=W,y7(E,$.memoizedState)||(b9=!0),$.memoizedState=E,$.baseState=U,$.baseQueue=H,J.lastRenderedState=E}if(Q=J.interleaved,Q!==null){Z=Q;do K=Z.lane,C6.lanes|=K,XJ|=K,Z=Z.next;while(Z!==Q)}else Z===null&&(J.lanes=0);return[$.memoizedState,J.dispatch]}function PN(Q){var $=F7(),J=$.queue;if(J===null)throw Error(P0(311));J.lastRenderedReducer=Q;var{dispatch:E,pending:Z}=J,K=$.memoizedState;if(Z!==null){J.pending=null;var U=Z=Z.next;do K=Q(K,U.action),U=U.next;while(U!==Z);y7(K,$.memoizedState)||(b9=!0),$.memoizedState=K,$.baseQueue===null&&($.baseState=K),J.lastRenderedState=K}return[K,E]}function TM(){}function fM(Q,$){var J=C6,E=F7(),Z=$(),K=!y7(E.memoizedState,Z);if(K&&(E.memoizedState=Z,b9=!0),E=E.queue,ZG(yM.bind(null,J,E,Q),[Q]),E.getSnapshot!==$||K||s6!==null&&s6.memoizedState.tag&1){if(J.flags|=2048,zK(9,jM.bind(null,J,E,Z,$),void 0,null),r6===null)throw Error(P0(349));(HJ&30)!==0||vM(J,$,Z)}return Z}function vM(Q,$,J){Q.flags|=16384,Q={getSnapshot:$,value:J},$=C6.updateQueue,$===null?($={lastEffect:null,stores:null},C6.updateQueue=$,$.stores=[Q]):(J=$.stores,J===null?$.stores=[Q]:J.push(Q))}function jM(Q,$,J,E){$.value=J,$.getSnapshot=E,hM($)&&uM(Q)}function yM(Q,$,J){return J(function(){hM($)&&uM(Q)})}function hM(Q){var $=Q.getSnapshot;Q=Q.value;try{var J=$();return!y7(Q,J)}catch(E){return!0}}function uM(Q){var $=CQ(Q,1);$!==null&&j7($,Q,1,-1)}function ZD(Q){var $=$Q();return typeof Q==="function"&&(Q=Q()),$.memoizedState=$.baseState=Q,Q={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:RK,lastRenderedState:Q},$.queue=Q,Q=Q.dispatch=E3.bind(null,C6,Q),[$.memoizedState,Q]}function zK(Q,$,J,E){return Q={tag:Q,create:$,destroy:J,deps:E,next:null},$=C6.updateQueue,$===null?($={lastEffect:null,stores:null},C6.updateQueue=$,$.lastEffect=Q.next=Q):(J=$.lastEffect,J===null?$.lastEffect=Q.next=Q:(E=J.next,J.next=Q,Q.next=E,$.lastEffect=Q)),Q}function xM(){return F7().memoizedState}function EH(Q,$,J,E){var Z=$Q();C6.flags|=Q,Z.memoizedState=zK(1|$,J,void 0,E===void 0?null:E)}function xH(Q,$,J,E){var Z=F7();E=E===void 0?null:E;var K=void 0;if(p6!==null){var U=p6.memoizedState;if(K=U.destroy,E!==null&&$G(E,U.deps)){Z.memoizedState=zK($,J,K,E);return}}C6.flags|=Q,Z.memoizedState=zK(1|$,J,K,E)}function KD(Q,$){return EH(8390656,8,Q,$)}function ZG(Q,$){return xH(2048,8,Q,$)}function lM(Q,$){return xH(4,2,Q,$)}function bM(Q,$){return xH(4,4,Q,$)}function gM(Q,$){if(typeof $==="function")return Q=Q(),$(Q),function(){$(null)};if($!==null&&$!==void 0)return Q=Q(),$.current=Q,function(){$.current=null}}function pM(Q,$,J){return J=J!==null&&J!==void 0?J.concat([Q]):null,xH(4,4,gM.bind(null,$,Q),J)}function KG(){}function mM(Q,$){var J=F7();$=$===void 0?null:$;var E=J.memoizedState;if(E!==null&&$!==null&&$G($,E[1]))return E[0];return J.memoizedState=[Q,$],Q}function dM(Q,$){var J=F7();$=$===void 0?null:$;var E=J.memoizedState;if(E!==null&&$!==null&&$G($,E[1]))return E[0];return Q=Q(),J.memoizedState=[Q,$],Q}function nM(Q,$,J){if((HJ&21)===0)return Q.baseState&&(Q.baseState=!1,b9=!0),Q.memoizedState=J;return y7(J,$)||(J=rD(),C6.lanes|=J,XJ|=J,Q.baseState=!0),$}function $3(Q,$){var J=l8;l8=J!==0&&4>J?J:4,Q(!0);var E=wN.transition;wN.transition={};try{Q(!1),$()}finally{l8=J,wN.transition=E}}function cM(){return F7().memoizedState}function J3(Q,$,J){var E=k$(Q);if(J={lane:E,action:J,hasEagerState:!1,eagerState:null,next:null},iM(Q))oM($,J);else if(J=AM(Q,$,J,E),J!==null){var Z=P9();j7(J,Q,E,Z),sM(J,$,E)}}function E3(Q,$,J){var E=k$(Q),Z={lane:E,action:J,hasEagerState:!1,eagerState:null,next:null};if(iM(Q))oM($,Z);else{var K=Q.alternate;if(Q.lanes===0&&(K===null||K.lanes===0)&&(K=$.lastRenderedReducer,K!==null))try{var U=$.lastRenderedState,W=K(U,J);if(Z.hasEagerState=!0,Z.eagerState=W,y7(W,U)){var H=$.interleaved;H===null?(Z.next=Z,rY($)):(Z.next=H.next,H.next=Z),$.interleaved=Z;return}}catch(X){}finally{}J=AM(Q,$,Z,E),J!==null&&(Z=P9(),j7(J,Q,E,Z),sM(J,$,E))}}function iM(Q){var $=Q.alternate;return Q===C6||$!==null&&$===C6}function oM(Q,$){UK=zH=!0;var J=Q.pending;J===null?$.next=$:($.next=J.next,J.next=$),Q.pending=$}function sM(Q,$,J){if((J&4194240)!==0){var E=$.lanes;E&=Q.pendingLanes,J|=E,$.lanes=J,hY(Q,J)}}function S7(Q,$){if(Q&&Q.defaultProps){$=L6({},$),Q=Q.defaultProps;for(var J in Q)$[J]===void 0&&($[J]=Q[J]);return $}return $}function GY(Q,$,J,E){$=Q.memoizedState,J=J(E,$),J=J===null||J===void 0?$:L6({},$,J),Q.memoizedState=J,Q.lanes===0&&(Q.updateQueue.baseState=J)}function UD(Q,$,J,E,Z,K,U){return Q=Q.stateNode,typeof Q.shouldComponentUpdate==="function"?Q.shouldComponentUpdate(E,K,U):$.prototype&&$.prototype.isPureReactComponent?!MK(J,E)||!MK(Z,K):!0}function rM(Q,$,J){var E=!1,Z=M$,K=$.contextType;return typeof K==="object"&&K!==null?K=M7(K):(Z=p9($)?UJ:D9.current,E=$.contextTypes,K=(E=E!==null&&E!==void 0)?CE(Q,Z):M$),$=new $(J,K),Q.memoizedState=$.state!==null&&$.state!==void 0?$.state:null,$.updater=lH,Q.stateNode=$,$._reactInternals=Q,E&&(Q=Q.stateNode,Q.__reactInternalMemoizedUnmaskedChildContext=Z,Q.__reactInternalMemoizedMaskedChildContext=K),$}function WD(Q,$,J,E){Q=$.state,typeof $.componentWillReceiveProps==="function"&&$.componentWillReceiveProps(J,E),typeof $.UNSAFE_componentWillReceiveProps==="function"&&$.UNSAFE_componentWillReceiveProps(J,E),$.state!==Q&&lH.enqueueReplaceState($,$.state,null)}function OY(Q,$,J,E){var Z=Q.stateNode;Z.props=J,Z.state=Q.memoizedState,Z.refs={},tY(Q);var K=$.contextType;typeof K==="object"&&K!==null?Z.context=M7(K):(K=p9($)?UJ:D9.current,Z.context=CE(Q,K)),Z.state=Q.memoizedState,K=$.getDerivedStateFromProps,typeof K==="function"&&(GY(Q,$,K,J),Z.state=Q.memoizedState),typeof $.getDerivedStateFromProps==="function"||typeof Z.getSnapshotBeforeUpdate==="function"||typeof Z.UNSAFE_componentWillMount!=="function"&&typeof Z.componentWillMount!=="function"||($=Z.state,typeof Z.componentWillMount==="function"&&Z.componentWillMount(),typeof Z.UNSAFE_componentWillMount==="function"&&Z.UNSAFE_componentWillMount(),$!==Z.state&&lH.enqueueReplaceState(Z,Z.state,null),LH(Q,J,Z,E),Z.state=Q.memoizedState),typeof Z.componentDidMount==="function"&&(Q.flags|=4194308)}function IE(Q,$){try{var J="",E=$;do J+=h4(E),E=E.return;while(E);var Z=J}catch(K){Z=`
Error generating stack: `+K.message+`
`+K.stack}return{value:Q,source:$,stack:Z,digest:null}}function SN(Q,$,J){return{value:Q,source:null,stack:J!=null?J:null,digest:$!=null?$:null}}function kY(Q,$){try{console.error($.value)}catch(J){setTimeout(function(){throw J})}}function tM(Q,$,J){J=VQ(-1,J),J.tag=3,J.payload={element:null};var E=$.value;return J.callback=function(){AH||(AH=!0,RY=E),kY(Q,$)},J}function aM(Q,$,J){J=VQ(-1,J),J.tag=3;var E=Q.type.getDerivedStateFromError;if(typeof E==="function"){var Z=$.value;J.payload=function(){return E(Z)},J.callback=function(){kY(Q,$)}}var K=Q.stateNode;return K!==null&&typeof K.componentDidCatch==="function"&&(J.callback=function(){kY(Q,$),typeof E!=="function"&&(O$===null?O$=new Set([this]):O$.add(this));var U=$.stack;this.componentDidCatch($.value,{componentStack:U!==null?U:""})}),J}function HD(Q,$,J){var E=Q.pingCache;if(E===null){E=Q.pingCache=new W3;var Z=new Set;E.set($,Z)}else Z=E.get($),Z===void 0&&(Z=new Set,E.set($,Z));Z.has(J)||(Z.add(J),Q=B3.bind(null,Q,$,J),$.then(Q,Q))}function XD(Q){do{var $;if($=Q.tag===13)$=Q.memoizedState,$=$!==null?$.dehydrated!==null?!0:!1:!0;if($)return Q;Q=Q.return}while(Q!==null);return null}function ND(Q,$,J,E,Z){if((Q.mode&1)===0)return Q===$?Q.flags|=65536:(Q.flags|=128,J.flags|=131072,J.flags&=-52805,J.tag===1&&(J.alternate===null?J.tag=17:($=VQ(-1,1),$.tag=2,G$(J,$,1))),J.lanes|=1),Q;return Q.flags|=65536,Q.lanes=Z,Q}function A9(Q,$,J,E){$.child=Q===null?wM($,null,J,E):RE($,Q.child,J,E)}function YD(Q,$,J,E,Z){J=J.render;var K=$.ref;if(VE($,Z),E=JG(Q,$,J,E,K,Z),J=EG(),Q!==null&&!b9)return $.updateQueue=Q.updateQueue,$.flags&=-2053,Q.lanes&=~Z,LQ(Q,$,Z);return Y6&&J&&dY($),$.flags|=1,A9(Q,$,E,Z),$.child}function GD(Q,$,J,E,Z){if(Q===null){var K=J.type;if(typeof K==="function"&&!OG(K)&&K.defaultProps===void 0&&J.compare===null&&J.defaultProps===void 0)return $.tag=15,$.type=K,eM(Q,$,K,E,Z);return Q=WH(J.type,null,E,$,$.mode,Z),Q.ref=$.ref,Q.return=$,$.child=Q}if(K=Q.child,(Q.lanes&Z)===0){var U=K.memoizedProps;if(J=J.compare,J=J!==null?J:MK,J(U,E)&&Q.ref===$.ref)return LQ(Q,$,Z)}return $.flags|=1,Q=q$(K,E),Q.ref=$.ref,Q.return=$,$.child=Q}function eM(Q,$,J,E,Z){if(Q!==null){var K=Q.memoizedProps;if(MK(K,E)&&Q.ref===$.ref)if(b9=!1,$.pendingProps=E=K,(Q.lanes&Z)!==0)(Q.flags&131072)!==0&&(b9=!0);else return $.lanes=Q.lanes,LQ(Q,$,Z)}return qY(Q,$,J,E,Z)}function QF(Q,$,J){var E=$.pendingProps,Z=E.children,K=Q!==null?Q.memoizedState:null;if(E.mode==="hidden")if(($.mode&1)===0)$.memoizedState={baseLanes:0,cachePool:null,transitions:null},E6(kE,e9),e9|=J;else{if((J&1073741824)===0)return Q=K!==null?K.baseLanes|J:J,$.lanes=$.childLanes=1073741824,$.memoizedState={baseLanes:Q,cachePool:null,transitions:null},$.updateQueue=null,E6(kE,e9),e9|=Q,null;$.memoizedState={baseLanes:0,cachePool:null,transitions:null},E=K!==null?K.baseLanes:J,E6(kE,e9),e9|=E}else K!==null?(E=K.baseLanes|J,$.memoizedState=null):E=J,E6(kE,e9),e9|=E;return A9(Q,$,Z,J),$.child}function $F(Q,$){var J=$.ref;if(Q===null&&J!==null||Q!==null&&Q.ref!==J)$.flags|=512,$.flags|=2097152}function qY(Q,$,J,E,Z){var K=p9(J)?UJ:D9.current;if(K=CE($,K),VE($,Z),J=JG(Q,$,J,E,K,Z),E=EG(),Q!==null&&!b9)return $.updateQueue=Q.updateQueue,$.flags&=-2053,Q.lanes&=~Z,LQ(Q,$,Z);return Y6&&E&&dY($),$.flags|=1,A9(Q,$,J,Z),$.child}function OD(Q,$,J,E,Z){if(p9(J)){var K=!0;FH($)}else K=!1;if(VE($,Z),$.stateNode===null)ZH(Q,$),rM($,J,E),OY($,J,E,Z),E=!0;else if(Q===null){var{stateNode:U,memoizedProps:W}=$;U.props=W;var H=U.context,X=J.contextType;typeof X==="object"&&X!==null?X=M7(X):(X=p9(J)?UJ:D9.current,X=CE($,X));var N=J.getDerivedStateFromProps,O=typeof N==="function"||typeof U.getSnapshotBeforeUpdate==="function";O||typeof U.UNSAFE_componentWillReceiveProps!=="function"&&typeof U.componentWillReceiveProps!=="function"||(W!==E||H!==X)&&WD($,U,E,X),E$=!1;var G=$.memoizedState;U.state=G,LH($,E,U,Z),H=$.memoizedState,W!==E||G!==H||g9.current||E$?(typeof N==="function"&&(GY($,J,N,E),H=$.memoizedState),(W=E$||UD($,J,W,E,G,H,X))?(O||typeof U.UNSAFE_componentWillMount!=="function"&&typeof U.componentWillMount!=="function"||(typeof U.componentWillMount==="function"&&U.componentWillMount(),typeof U.UNSAFE_componentWillMount==="function"&&U.UNSAFE_componentWillMount()),typeof U.componentDidMount==="function"&&($.flags|=4194308)):(typeof U.componentDidMount==="function"&&($.flags|=4194308),$.memoizedProps=E,$.memoizedState=H),U.props=E,U.state=H,U.context=X,E=W):(typeof U.componentDidMount==="function"&&($.flags|=4194308),E=!1)}else{U=$.stateNode,PM(Q,$),W=$.memoizedProps,X=$.type===$.elementType?W:S7($.type,W),U.props=X,O=$.pendingProps,G=U.context,H=J.contextType,typeof H==="object"&&H!==null?H=M7(H):(H=p9(J)?UJ:D9.current,H=CE($,H));var q=J.getDerivedStateFromProps;(N=typeof q==="function"||typeof U.getSnapshotBeforeUpdate==="function")||typeof U.UNSAFE_componentWillReceiveProps!=="function"&&typeof U.componentWillReceiveProps!=="function"||(W!==O||G!==H)&&WD($,U,E,H),E$=!1,G=$.memoizedState,U.state=G,LH($,E,U,Z);var V=$.memoizedState;W!==O||G!==V||g9.current||E$?(typeof q==="function"&&(GY($,J,q,E),V=$.memoizedState),(X=E$||UD($,J,X,E,G,V,H)||!1)?(N||typeof U.UNSAFE_componentWillUpdate!=="function"&&typeof U.componentWillUpdate!=="function"||(typeof U.componentWillUpdate==="function"&&U.componentWillUpdate(E,V,H),typeof U.UNSAFE_componentWillUpdate==="function"&&U.UNSAFE_componentWillUpdate(E,V,H)),typeof U.componentDidUpdate==="function"&&($.flags|=4),typeof U.getSnapshotBeforeUpdate==="function"&&($.flags|=1024)):(typeof U.componentDidUpdate!=="function"||W===Q.memoizedProps&&G===Q.memoizedState||($.flags|=4),typeof U.getSnapshotBeforeUpdate!=="function"||W===Q.memoizedProps&&G===Q.memoizedState||($.flags|=1024),$.memoizedProps=E,$.memoizedState=V),U.props=E,U.state=V,U.context=H,E=X):(typeof U.componentDidUpdate!=="function"||W===Q.memoizedProps&&G===Q.memoizedState||($.flags|=4),typeof U.getSnapshotBeforeUpdate!=="function"||W===Q.memoizedProps&&G===Q.memoizedState||($.flags|=1024),E=!1)}return DY(Q,$,J,E,K,Z)}function DY(Q,$,J,E,Z,K){$F(Q,$);var U=($.flags&128)!==0;if(!E&&!U)return Z&&aq($,J,!1),LQ(Q,$,K);E=$.stateNode,H3.current=$;var W=U&&typeof J.getDerivedStateFromError!=="function"?null:E.render();return $.flags|=1,Q!==null&&U?($.child=RE($,Q.child,null,K),$.child=RE($,null,W,K)):A9(Q,$,W,K),$.memoizedState=E.state,Z&&aq($,J,!0),$.child}function JF(Q){var $=Q.stateNode;$.pendingContext?tq(Q,$.pendingContext,$.pendingContext!==$.context):$.context&&tq(Q,$.context,!1),aY(Q,$.containerInfo)}function kD(Q,$,J,E,Z){return LE(),cY(Z),$.flags|=256,A9(Q,$,J,E),$.child}function FY(Q){return{baseLanes:Q,cachePool:null,transitions:null}}function EF(Q,$,J){var E=$.pendingProps,Z=B6.current,K=!1,U=($.flags&128)!==0,W;if((W=U)||(W=Q!==null&&Q.memoizedState===null?!1:(Z&2)!==0),W)K=!0,$.flags&=-129;else if(Q===null||Q.memoizedState!==null)Z|=1;if(E6(B6,Z&1),Q===null){if(NY($),Q=$.memoizedState,Q!==null&&(Q=Q.dehydrated,Q!==null))return($.mode&1)===0?$.lanes=1:Q.data==="$!"?$.lanes=8:$.lanes=1073741824,null;return U=E.children,Q=E.fallback,K?(E=$.mode,K=$.child,U={mode:"hidden",children:U},(E&1)===0&&K!==null?(K.childLanes=0,K.pendingProps=U):K=pH(U,E,0,null),Q=KJ(Q,E,J,null),K.return=$,Q.return=$,K.sibling=Q,$.child=K,$.child.memoizedState=FY(J),$.memoizedState=MY,Q):UG($,U)}if(Z=Q.memoizedState,Z!==null&&(W=Z.dehydrated,W!==null))return X3(Q,$,U,E,W,Z,J);if(K){K=E.fallback,U=$.mode,Z=Q.child,W=Z.sibling;var H={mode:"hidden",children:E.children};return(U&1)===0&&$.child!==Z?(E=$.child,E.childLanes=0,E.pendingProps=H,$.deletions=null):(E=q$(Z,H),E.subtreeFlags=Z.subtreeFlags&14680064),W!==null?K=q$(W,K):(K=KJ(K,U,J,null),K.flags|=2),K.return=$,E.return=$,E.sibling=K,$.child=E,E=K,K=$.child,U=Q.child.memoizedState,U=U===null?FY(J):{baseLanes:U.baseLanes|J,cachePool:null,transitions:U.transitions},K.memoizedState=U,K.childLanes=Q.childLanes&~J,$.memoizedState=MY,E}return K=Q.child,Q=K.sibling,E=q$(K,{mode:"visible",children:E.children}),($.mode&1)===0&&(E.lanes=J),E.return=$,E.sibling=null,Q!==null&&(J=$.deletions,J===null?($.deletions=[Q],$.flags|=16):J.push(Q)),$.child=E,$.memoizedState=null,E}function UG(Q,$){return $=pH({mode:"visible",children:$},Q.mode,0,null),$.return=Q,Q.child=$}function oW(Q,$,J,E){return E!==null&&cY(E),RE($,Q.child,null,J),Q=UG($,$.pendingProps.children),Q.flags|=2,$.memoizedState=null,Q}function X3(Q,$,J,E,Z,K,U){if(J){if($.flags&256)return $.flags&=-257,E=SN(Error(P0(422))),oW(Q,$,U,E);if($.memoizedState!==null)return $.child=Q.child,$.flags|=128,null;return K=E.fallback,Z=$.mode,E=pH({mode:"visible",children:E.children},Z,0,null),K=KJ(K,Z,U,null),K.flags|=2,E.return=$,K.return=$,E.sibling=K,$.child=E,($.mode&1)!==0&&RE($,Q.child,null,U),$.child.memoizedState=FY(U),$.memoizedState=MY,K}if(($.mode&1)===0)return oW(Q,$,U,null);if(Z.data==="$!"){if(E=Z.nextSibling&&Z.nextSibling.dataset,E)var W=E.dgst;return E=W,K=Error(P0(419)),E=SN(K,E,void 0),oW(Q,$,U,E)}if(W=(U&Q.childLanes)!==0,b9||W){if(E=r6,E!==null){switch(U&-U){case 4:Z=2;break;case 16:Z=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:Z=32;break;case 536870912:Z=268435456;break;default:Z=0}Z=(Z&(E.suspendedLanes|U))!==0?0:Z,Z!==0&&Z!==K.retryLane&&(K.retryLane=Z,CQ(Q,Z),j7(E,Q,Z,-1))}return GG(),E=SN(Error(P0(421))),oW(Q,$,U,E)}if(Z.data==="$?")return $.flags|=128,$.child=Q.child,$=C3.bind(null,Q),Z._reactRetry=$,null;return Q=K.treeContext,Q7=Y$(Z.nextSibling),$7=$,Y6=!0,f7=null,Q!==null&&(O7[k7++]=MQ,O7[k7++]=FQ,O7[k7++]=WJ,MQ=Q.id,FQ=Q.overflow,WJ=$),$=UG($,E.children),$.flags|=4096,$}function qD(Q,$,J){Q.lanes|=$;var E=Q.alternate;E!==null&&(E.lanes|=$),YY(Q.return,$,J)}function TN(Q,$,J,E,Z){var K=Q.memoizedState;K===null?Q.memoizedState={isBackwards:$,rendering:null,renderingStartTime:0,last:E,tail:J,tailMode:Z}:(K.isBackwards=$,K.rendering=null,K.renderingStartTime=0,K.last=E,K.tail=J,K.tailMode=Z)}function ZF(Q,$,J){var E=$.pendingProps,Z=E.revealOrder,K=E.tail;if(A9(Q,$,E.children,J),E=B6.current,(E&2)!==0)E=E&1|2,$.flags|=128;else{if(Q!==null&&(Q.flags&128)!==0)Q:for(Q=$.child;Q!==null;){if(Q.tag===13)Q.memoizedState!==null&&qD(Q,J,$);else if(Q.tag===19)qD(Q,J,$);else if(Q.child!==null){Q.child.return=Q,Q=Q.child;continue}if(Q===$)break Q;for(;Q.sibling===null;){if(Q.return===null||Q.return===$)break Q;Q=Q.return}Q.sibling.return=Q.return,Q=Q.sibling}E&=1}if(E6(B6,E),($.mode&1)===0)$.memoizedState=null;else switch(Z){case"forwards":J=$.child;for(Z=null;J!==null;)Q=J.alternate,Q!==null&&RH(Q)===null&&(Z=J),J=J.sibling;J=Z,J===null?(Z=$.child,$.child=null):(Z=J.sibling,J.sibling=null),TN($,!1,Z,J,K);break;case"backwards":J=null,Z=$.child;for($.child=null;Z!==null;){if(Q=Z.alternate,Q!==null&&RH(Q)===null){$.child=Z;break}Q=Z.sibling,Z.sibling=J,J=Z,Z=Q}TN($,!0,J,null,K);break;case"together":TN($,!1,null,null,void 0);break;default:$.memoizedState=null}return $.child}function ZH(Q,$){($.mode&1)===0&&Q!==null&&(Q.alternate=null,$.alternate=null,$.flags|=2)}function LQ(Q,$,J){if(Q!==null&&($.dependencies=Q.dependencies),XJ|=$.lanes,(J&$.childLanes)===0)return null;if(Q!==null&&$.child!==Q.child)throw Error(P0(153));if($.child!==null){Q=$.child,J=q$(Q,Q.pendingProps),$.child=J;for(J.return=$;Q.sibling!==null;)Q=Q.sibling,J=J.sibling=q$(Q,Q.pendingProps),J.return=$;J.sibling=null}return $.child}function N3(Q,$,J){switch($.tag){case 3:JF($),LE();break;case 5:SM($);break;case 1:p9($.type)&&FH($);break;case 4:aY($,$.stateNode.containerInfo);break;case 10:var E=$.type._context,Z=$.memoizedProps.value;E6(BH,E._currentValue),E._currentValue=Z;break;case 13:if(E=$.memoizedState,E!==null){if(E.dehydrated!==null)return E6(B6,B6.current&1),$.flags|=128,null;if((J&$.child.childLanes)!==0)return EF(Q,$,J);return E6(B6,B6.current&1),Q=LQ(Q,$,J),Q!==null?Q.sibling:null}E6(B6,B6.current&1);break;case 19:if(E=(J&$.childLanes)!==0,(Q.flags&128)!==0){if(E)return ZF(Q,$,J);$.flags|=128}if(Z=$.memoizedState,Z!==null&&(Z.rendering=null,Z.tail=null,Z.lastEffect=null),E6(B6,B6.current),E)break;else return null;case 22:case 23:return $.lanes=0,QF(Q,$,J)}return LQ(Q,$,J)}function nZ(Q,$){if(!Y6)switch(Q.tailMode){case"hidden":$=Q.tail;for(var J=null;$!==null;)$.alternate!==null&&(J=$),$=$.sibling;J===null?Q.tail=null:J.sibling=null;break;case"collapsed":J=Q.tail;for(var E=null;J!==null;)J.alternate!==null&&(E=J),J=J.sibling;E===null?$||Q.tail===null?Q.tail=null:Q.tail.sibling=null:E.sibling=null}}function k9(Q){var $=Q.alternate!==null&&Q.alternate.child===Q.child,J=0,E=0;if($)for(var Z=Q.child;Z!==null;)J|=Z.lanes|Z.childLanes,E|=Z.subtreeFlags&14680064,E|=Z.flags&14680064,Z.return=Q,Z=Z.sibling;else for(Z=Q.child;Z!==null;)J|=Z.lanes|Z.childLanes,E|=Z.subtreeFlags,E|=Z.flags,Z.return=Q,Z=Z.sibling;return Q.subtreeFlags|=E,Q.childLanes=J,$}function Y3(Q,$,J){var E=$.pendingProps;switch(nY($),$.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return k9($),null;case 1:return p9($.type)&&MH(),k9($),null;case 3:if(E=$.stateNode,zE(),X6(g9),X6(D9),QG(),E.pendingContext&&(E.context=E.pendingContext,E.pendingContext=null),Q===null||Q.child===null)cW($)?$.flags|=4:Q===null||Q.memoizedState.isDehydrated&&($.flags&256)===0||($.flags|=1024,f7!==null&&(wY(f7),f7=null));return VY(Q,$),k9($),null;case 5:eY($);var Z=EJ(CK.current);if(J=$.type,Q!==null&&$.stateNode!=null)UF(Q,$,J,E,Z),Q.ref!==$.ref&&($.flags|=512,$.flags|=2097152);else{if(!E){if($.stateNode===null)throw Error(P0(166));return k9($),null}if(Q=EJ(ZQ.current),cW($)){E=$.stateNode,J=$.type;var K=$.memoizedProps;switch(E[JQ]=$,E[_K]=K,Q=($.mode&1)!==0,J){case"dialog":H6("cancel",E),H6("close",E);break;case"iframe":case"object":case"embed":H6("load",E);break;case"video":case"audio":for(Z=0;Z<QK.length;Z++)H6(QK[Z],E);break;case"source":H6("error",E);break;case"img":case"image":case"link":H6("error",E),H6("load",E);break;case"details":H6("toggle",E);break;case"input":zq(E,K),H6("invalid",E);break;case"select":E._wrapperState={wasMultiple:!!K.multiple},H6("invalid",E);break;case"textarea":wq(E,K),H6("invalid",E)}dN(J,K),Z=null;for(var U in K)if(K.hasOwnProperty(U)){var W=K[U];U==="children"?typeof W==="string"?E.textContent!==W&&(K.suppressHydrationWarning!==!0&&nW(E.textContent,W,Q),Z=["children",W]):typeof W==="number"&&E.textContent!==""+W&&(K.suppressHydrationWarning!==!0&&nW(E.textContent,W,Q),Z=["children",""+W]):NK.hasOwnProperty(U)&&W!=null&&U==="onScroll"&&H6("scroll",E)}switch(J){case"input":uW(E),Iq(E,K,!0);break;case"textarea":uW(E),Aq(E);break;case"select":case"option":break;default:typeof K.onClick==="function"&&(E.onclick=DH)}E=Z,$.updateQueue=E,E!==null&&($.flags|=4)}else{U=Z.nodeType===9?Z:Z.ownerDocument,Q==="http://www.w3.org/1999/xhtml"&&(Q=yD(J)),Q==="http://www.w3.org/1999/xhtml"?J==="script"?(Q=U.createElement("div"),Q.innerHTML="<script><\/script>",Q=Q.removeChild(Q.firstChild)):typeof E.is==="string"?Q=U.createElement(J,{is:E.is}):(Q=U.createElement(J),J==="select"&&(U=Q,E.multiple?U.multiple=!0:E.size&&(U.size=E.size))):Q=U.createElementNS(Q,J),Q[JQ]=$,Q[_K]=E,KF(Q,$,!1,!1),$.stateNode=Q;Q:{switch(U=nN(J,E),J){case"dialog":H6("cancel",Q),H6("close",Q),Z=E;break;case"iframe":case"object":case"embed":H6("load",Q),Z=E;break;case"video":case"audio":for(Z=0;Z<QK.length;Z++)H6(QK[Z],Q);Z=E;break;case"source":H6("error",Q),Z=E;break;case"img":case"image":case"link":H6("error",Q),H6("load",Q),Z=E;break;case"details":H6("toggle",Q),Z=E;break;case"input":zq(Q,E),Z=lN(Q,E),H6("invalid",Q);break;case"option":Z=E;break;case"select":Q._wrapperState={wasMultiple:!!E.multiple},Z=L6({},E,{value:void 0}),H6("invalid",Q);break;case"textarea":wq(Q,E),Z=pN(Q,E),H6("invalid",Q);break;default:Z=E}dN(J,Z),W=Z;for(K in W)if(W.hasOwnProperty(K)){var H=W[K];K==="style"?xD(Q,H):K==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,H!=null&&hD(Q,H)):K==="children"?typeof H==="string"?(J!=="textarea"||H!=="")&&YK(Q,H):typeof H==="number"&&YK(Q,""+H):K!=="suppressContentEditableWarning"&&K!=="suppressHydrationWarning"&&K!=="autoFocus"&&(NK.hasOwnProperty(K)?H!=null&&K==="onScroll"&&H6("scroll",Q):H!=null&&SY(Q,K,H,U))}switch(J){case"input":uW(Q),Iq(Q,E,!1);break;case"textarea":uW(Q),Aq(Q);break;case"option":E.value!=null&&Q.setAttribute("value",""+D$(E.value));break;case"select":Q.multiple=!!E.multiple,K=E.value,K!=null?qE(Q,!!E.multiple,K,!1):E.defaultValue!=null&&qE(Q,!!E.multiple,E.defaultValue,!0);break;default:typeof Z.onClick==="function"&&(Q.onclick=DH)}switch(J){case"button":case"input":case"select":case"textarea":E=!!E.autoFocus;break Q;case"img":E=!0;break Q;default:E=!1}}E&&($.flags|=4)}$.ref!==null&&($.flags|=512,$.flags|=2097152)}return k9($),null;case 6:if(Q&&$.stateNode!=null)WF(Q,$,Q.memoizedProps,E);else{if(typeof E!=="string"&&$.stateNode===null)throw Error(P0(166));if(J=EJ(CK.current),EJ(ZQ.current),cW($)){if(E=$.stateNode,J=$.memoizedProps,E[JQ]=$,K=E.nodeValue!==J){if(Q=$7,Q!==null)switch(Q.tag){case 3:nW(E.nodeValue,J,(Q.mode&1)!==0);break;case 5:Q.memoizedProps.suppressHydrationWarning!==!0&&nW(E.nodeValue,J,(Q.mode&1)!==0)}}K&&($.flags|=4)}else E=(J.nodeType===9?J:J.ownerDocument).createTextNode(E),E[JQ]=$,$.stateNode=E}return k9($),null;case 13:if(X6(B6),E=$.memoizedState,Q===null||Q.memoizedState!==null&&Q.memoizedState.dehydrated!==null){if(Y6&&Q7!==null&&($.mode&1)!==0&&($.flags&128)===0)zM(),LE(),$.flags|=98560,K=!1;else if(K=cW($),E!==null&&E.dehydrated!==null){if(Q===null){if(!K)throw Error(P0(318));if(K=$.memoizedState,K=K!==null?K.dehydrated:null,!K)throw Error(P0(317));K[JQ]=$}else LE(),($.flags&128)===0&&($.memoizedState=null),$.flags|=4;k9($),K=!1}else f7!==null&&(wY(f7),f7=null),K=!0;if(!K)return $.flags&65536?$:null}if(($.flags&128)!==0)return $.lanes=J,$;return E=E!==null,E!==(Q!==null&&Q.memoizedState!==null)&&E&&($.child.flags|=8192,($.mode&1)!==0&&(Q===null||(B6.current&1)!==0?m6===0&&(m6=3):GG())),$.updateQueue!==null&&($.flags|=4),k9($),null;case 4:return zE(),VY(Q,$),Q===null&&FK($.stateNode.containerInfo),k9($),null;case 10:return sY($.type._context),k9($),null;case 17:return p9($.type)&&MH(),k9($),null;case 19:if(X6(B6),K=$.memoizedState,K===null)return k9($),null;if(E=($.flags&128)!==0,U=K.rendering,U===null)if(E)nZ(K,!1);else{if(m6!==0||Q!==null&&(Q.flags&128)!==0)for(Q=$.child;Q!==null;){if(U=RH(Q),U!==null){$.flags|=128,nZ(K,!1),E=U.updateQueue,E!==null&&($.updateQueue=E,$.flags|=4),$.subtreeFlags=0,E=J;for(J=$.child;J!==null;)K=J,Q=E,K.flags&=14680066,U=K.alternate,U===null?(K.childLanes=0,K.lanes=Q,K.child=null,K.subtreeFlags=0,K.memoizedProps=null,K.memoizedState=null,K.updateQueue=null,K.dependencies=null,K.stateNode=null):(K.childLanes=U.childLanes,K.lanes=U.lanes,K.child=U.child,K.subtreeFlags=0,K.deletions=null,K.memoizedProps=U.memoizedProps,K.memoizedState=U.memoizedState,K.updateQueue=U.updateQueue,K.type=U.type,Q=U.dependencies,K.dependencies=Q===null?null:{lanes:Q.lanes,firstContext:Q.firstContext}),J=J.sibling;return E6(B6,B6.current&1|2),$.child}Q=Q.sibling}K.tail!==null&&T6()>wE&&($.flags|=128,E=!0,nZ(K,!1),$.lanes=4194304)}else{if(!E)if(Q=RH(U),Q!==null){if($.flags|=128,E=!0,J=Q.updateQueue,J!==null&&($.updateQueue=J,$.flags|=4),nZ(K,!0),K.tail===null&&K.tailMode==="hidden"&&!U.alternate&&!Y6)return k9($),null}else 2*T6()-K.renderingStartTime>wE&&J!==1073741824&&($.flags|=128,E=!0,nZ(K,!1),$.lanes=4194304);K.isBackwards?(U.sibling=$.child,$.child=U):(J=K.last,J!==null?J.sibling=U:$.child=U,K.last=U)}if(K.tail!==null)return $=K.tail,K.rendering=$,K.tail=$.sibling,K.renderingStartTime=T6(),$.sibling=null,J=B6.current,E6(B6,E?J&1|2:J&1),$;return k9($),null;case 22:case 23:return YG(),E=$.memoizedState!==null,Q!==null&&Q.memoizedState!==null!==E&&($.flags|=8192),E&&($.mode&1)!==0?(e9&1073741824)!==0&&(k9($),$.subtreeFlags&6&&($.flags|=8192)):k9($),null;case 24:return null;case 25:return null}throw Error(P0(156,$.tag))}function G3(Q,$){switch(nY($),$.tag){case 1:return p9($.type)&&MH(),Q=$.flags,Q&65536?($.flags=Q&-65537|128,$):null;case 3:return zE(),X6(g9),X6(D9),QG(),Q=$.flags,(Q&65536)!==0&&(Q&128)===0?($.flags=Q&-65537|128,$):null;case 5:return eY($),null;case 13:if(X6(B6),Q=$.memoizedState,Q!==null&&Q.dehydrated!==null){if($.alternate===null)throw Error(P0(340));LE()}return Q=$.flags,Q&65536?($.flags=Q&-65537|128,$):null;case 19:return X6(B6),null;case 4:return zE(),null;case 10:return sY($.type._context),null;case 22:case 23:return YG(),null;case 24:return null;default:return null}}function OE(Q,$){var J=Q.ref;if(J!==null)if(typeof J==="function")try{J(null)}catch(E){I6(Q,$,E)}else J.current=null}function _Y(Q,$,J){try{J()}catch(E){I6(Q,$,E)}}function k3(Q,$){if(EY=OH,Q=GM(),mY(Q)){if("selectionStart"in Q)var J={start:Q.selectionStart,end:Q.selectionEnd};else Q:{J=(J=Q.ownerDocument)&&J.defaultView||window;var E=J.getSelection&&J.getSelection();if(E&&E.rangeCount!==0){J=E.anchorNode;var{anchorOffset:Z,focusNode:K}=E;E=E.focusOffset;try{J.nodeType,K.nodeType}catch(z){J=null;break Q}var U=0,W=-1,H=-1,X=0,N=0,O=Q,G=null;$:for(;;){for(var q;;){if(O!==J||Z!==0&&O.nodeType!==3||(W=U+Z),O!==K||E!==0&&O.nodeType!==3||(H=U+E),O.nodeType===3&&(U+=O.nodeValue.length),(q=O.firstChild)===null)break;G=O,O=q}for(;;){if(O===Q)break $;if(G===J&&++X===Z&&(W=U),G===K&&++N===E&&(H=U),(q=O.nextSibling)!==null)break;O=G,G=O.parentNode}O=q}J=W===-1||H===-1?null:{start:W,end:H}}else J=null}J=J||{start:0,end:0}}else J=null;ZY={focusedElem:Q,selectionRange:J},OH=!1;for(X1=$;X1!==null;)if($=X1,Q=$.child,($.subtreeFlags&1028)!==0&&Q!==null)Q.return=$,X1=Q;else for(;X1!==null;){$=X1;try{var V=$.alternate;if(($.flags&1024)!==0)switch($.tag){case 0:case 11:case 15:break;case 1:if(V!==null){var{memoizedProps:_,memoizedState:M}=V,Y=$.stateNode,F=Y.getSnapshotBeforeUpdate($.elementType===$.type?_:S7($.type,_),M);Y.__reactInternalSnapshotBeforeUpdate=F}break;case 3:var D=$.stateNode.containerInfo;D.nodeType===1?D.textContent="":D.nodeType===9&&D.documentElement&&D.removeChild(D.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(P0(163))}}catch(z){I6($,$.return,z)}if(Q=$.sibling,Q!==null){Q.return=$.return,X1=Q;break}X1=$.return}return V=DD,DD=!1,V}function WK(Q,$,J){var E=$.updateQueue;if(E=E!==null?E.lastEffect:null,E!==null){var Z=E=E.next;do{if((Z.tag&Q)===Q){var K=Z.destroy;Z.destroy=void 0,K!==void 0&&_Y($,J,K)}Z=Z.next}while(Z!==E)}}function bH(Q,$){if($=$.updateQueue,$=$!==null?$.lastEffect:null,$!==null){var J=$=$.next;do{if((J.tag&Q)===Q){var E=J.create;J.destroy=E()}J=J.next}while(J!==$)}}function BY(Q){var $=Q.ref;if($!==null){var J=Q.stateNode;switch(Q.tag){case 5:Q=J;break;default:Q=J}typeof $==="function"?$(Q):$.current=Q}}function HF(Q){var $=Q.alternate;$!==null&&(Q.alternate=null,HF($)),Q.child=null,Q.deletions=null,Q.sibling=null,Q.tag===5&&($=Q.stateNode,$!==null&&(delete $[JQ],delete $[_K],delete $[WY],delete $[rL],delete $[tL])),Q.stateNode=null,Q.return=null,Q.dependencies=null,Q.memoizedProps=null,Q.memoizedState=null,Q.pendingProps=null,Q.stateNode=null,Q.updateQueue=null}function XF(Q){return Q.tag===5||Q.tag===3||Q.tag===4}function MD(Q){Q:for(;;){for(;Q.sibling===null;){if(Q.return===null||XF(Q.return))return null;Q=Q.return}Q.sibling.return=Q.return;for(Q=Q.sibling;Q.tag!==5&&Q.tag!==6&&Q.tag!==18;){if(Q.flags&2)continue Q;if(Q.child===null||Q.tag===4)continue Q;else Q.child.return=Q,Q=Q.child}if(!(Q.flags&2))return Q.stateNode}}function CY(Q,$,J){var E=Q.tag;if(E===5||E===6)Q=Q.stateNode,$?J.nodeType===8?J.parentNode.insertBefore(Q,$):J.insertBefore(Q,$):(J.nodeType===8?($=J.parentNode,$.insertBefore(Q,J)):($=J,$.appendChild(Q)),J=J._reactRootContainer,J!==null&&J!==void 0||$.onclick!==null||($.onclick=DH));else if(E!==4&&(Q=Q.child,Q!==null))for(CY(Q,$,J),Q=Q.sibling;Q!==null;)CY(Q,$,J),Q=Q.sibling}function LY(Q,$,J){var E=Q.tag;if(E===5||E===6)Q=Q.stateNode,$?J.insertBefore(Q,$):J.appendChild(Q);else if(E!==4&&(Q=Q.child,Q!==null))for(LY(Q,$,J),Q=Q.sibling;Q!==null;)LY(Q,$,J),Q=Q.sibling}function $$(Q,$,J){for(J=J.child;J!==null;)NF(Q,$,J),J=J.sibling}function NF(Q,$,J){if(EQ&&typeof EQ.onCommitFiberUnmount==="function")try{EQ.onCommitFiberUnmount(fH,J)}catch(W){}switch(J.tag){case 5:q9||OE(J,$);case 6:var E=K9,Z=T7;K9=null,$$(Q,$,J),K9=E,T7=Z,K9!==null&&(T7?(Q=K9,J=J.stateNode,Q.nodeType===8?Q.parentNode.removeChild(J):Q.removeChild(J)):K9.removeChild(J.stateNode));break;case 18:K9!==null&&(T7?(Q=K9,J=J.stateNode,Q.nodeType===8?RN(Q.parentNode,J):Q.nodeType===1&&RN(Q,J),qK(Q)):RN(K9,J.stateNode));break;case 4:E=K9,Z=T7,K9=J.stateNode.containerInfo,T7=!0,$$(Q,$,J),K9=E,T7=Z;break;case 0:case 11:case 14:case 15:if(!q9&&(E=J.updateQueue,E!==null&&(E=E.lastEffect,E!==null))){Z=E=E.next;do{var K=Z,U=K.destroy;K=K.tag,U!==void 0&&((K&2)!==0?_Y(J,$,U):(K&4)!==0&&_Y(J,$,U)),Z=Z.next}while(Z!==E)}$$(Q,$,J);break;case 1:if(!q9&&(OE(J,$),E=J.stateNode,typeof E.componentWillUnmount==="function"))try{E.props=J.memoizedProps,E.state=J.memoizedState,E.componentWillUnmount()}catch(W){I6(J,$,W)}$$(Q,$,J);break;case 21:$$(Q,$,J);break;case 22:J.mode&1?(q9=(E=q9)||J.memoizedState!==null,$$(Q,$,J),q9=E):$$(Q,$,J);break;default:$$(Q,$,J)}}function FD(Q){var $=Q.updateQueue;if($!==null){Q.updateQueue=null;var J=Q.stateNode;J===null&&(J=Q.stateNode=new O3),$.forEach(function(E){var Z=L3.bind(null,Q,E);J.has(E)||(J.add(E),E.then(Z,Z))})}}function P7(Q,$){var J=$.deletions;if(J!==null)for(var E=0;E<J.length;E++){var Z=J[E];try{var K=Q,U=$,W=U;Q:for(;W!==null;){switch(W.tag){case 5:K9=W.stateNode,T7=!1;break Q;case 3:K9=W.stateNode.containerInfo,T7=!0;break Q;case 4:K9=W.stateNode.containerInfo,T7=!0;break Q}W=W.return}if(K9===null)throw Error(P0(160));NF(K,U,Z),K9=null,T7=!1;var H=Z.alternate;H!==null&&(H.return=null),Z.return=null}catch(X){I6(Z,$,X)}}if($.subtreeFlags&12854)for($=$.child;$!==null;)YF($,Q),$=$.sibling}function YF(Q,$){var{alternate:J,flags:E}=Q;switch(Q.tag){case 0:case 11:case 14:case 15:if(P7($,Q),QQ(Q),E&4){try{WK(3,Q,Q.return),bH(3,Q)}catch(_){I6(Q,Q.return,_)}try{WK(5,Q,Q.return)}catch(_){I6(Q,Q.return,_)}}break;case 1:P7($,Q),QQ(Q),E&512&&J!==null&&OE(J,J.return);break;case 5:if(P7($,Q),QQ(Q),E&512&&J!==null&&OE(J,J.return),Q.flags&32){var Z=Q.stateNode;try{YK(Z,"")}catch(_){I6(Q,Q.return,_)}}if(E&4&&(Z=Q.stateNode,Z!=null)){var K=Q.memoizedProps,U=J!==null?J.memoizedProps:K,W=Q.type,H=Q.updateQueue;if(Q.updateQueue=null,H!==null)try{W==="input"&&K.type==="radio"&&K.name!=null&&vD(Z,K),nN(W,U);var X=nN(W,K);for(U=0;U<H.length;U+=2){var N=H[U],O=H[U+1];N==="style"?xD(Z,O):N==="dangerouslySetInnerHTML"?hD(Z,O):N==="children"?YK(Z,O):SY(Z,N,O,X)}switch(W){case"input":bN(Z,K);break;case"textarea":jD(Z,K);break;case"select":var G=Z._wrapperState.wasMultiple;Z._wrapperState.wasMultiple=!!K.multiple;var q=K.value;q!=null?qE(Z,!!K.multiple,q,!1):G!==!!K.multiple&&(K.defaultValue!=null?qE(Z,!!K.multiple,K.defaultValue,!0):qE(Z,!!K.multiple,K.multiple?[]:"",!1))}Z[_K]=K}catch(_){I6(Q,Q.return,_)}}break;case 6:if(P7($,Q),QQ(Q),E&4){if(Q.stateNode===null)throw Error(P0(162));Z=Q.stateNode,K=Q.memoizedProps;try{Z.nodeValue=K}catch(_){I6(Q,Q.return,_)}}break;case 3:if(P7($,Q),QQ(Q),E&4&&J!==null&&J.memoizedState.isDehydrated)try{qK($.containerInfo)}catch(_){I6(Q,Q.return,_)}break;case 4:P7($,Q),QQ(Q);break;case 13:P7($,Q),QQ(Q),Z=Q.child,Z.flags&8192&&(K=Z.memoizedState!==null,Z.stateNode.isHidden=K,!K||Z.alternate!==null&&Z.alternate.memoizedState!==null||(XG=T6())),E&4&&FD(Q);break;case 22:if(N=J!==null&&J.memoizedState!==null,Q.mode&1?(q9=(X=q9)||N,P7($,Q),q9=X):P7($,Q),QQ(Q),E&8192){if(X=Q.memoizedState!==null,(Q.stateNode.isHidden=X)&&!N&&(Q.mode&1)!==0)for(X1=Q,N=Q.child;N!==null;){for(O=X1=N;X1!==null;){switch(G=X1,q=G.child,G.tag){case 0:case 11:case 14:case 15:WK(4,G,G.return);break;case 1:OE(G,G.return);var V=G.stateNode;if(typeof V.componentWillUnmount==="function"){E=G,J=G.return;try{$=E,V.props=$.memoizedProps,V.state=$.memoizedState,V.componentWillUnmount()}catch(_){I6(E,J,_)}}break;case 5:OE(G,G.return);break;case 22:if(G.memoizedState!==null){_D(O);continue}}q!==null?(q.return=G,X1=q):_D(O)}N=N.sibling}Q:for(N=null,O=Q;;){if(O.tag===5){if(N===null){N=O;try{Z=O.stateNode,X?(K=Z.style,typeof K.setProperty==="function"?K.setProperty("display","none","important"):K.display="none"):(W=O.stateNode,H=O.memoizedProps.style,U=H!==void 0&&H!==null&&H.hasOwnProperty("display")?H.display:null,W.style.display=uD("display",U))}catch(_){I6(Q,Q.return,_)}}}else if(O.tag===6){if(N===null)try{O.stateNode.nodeValue=X?"":O.memoizedProps}catch(_){I6(Q,Q.return,_)}}else if((O.tag!==22&&O.tag!==23||O.memoizedState===null||O===Q)&&O.child!==null){O.child.return=O,O=O.child;continue}if(O===Q)break Q;for(;O.sibling===null;){if(O.return===null||O.return===Q)break Q;N===O&&(N=null),O=O.return}N===O&&(N=null),O.sibling.return=O.return,O=O.sibling}}break;case 19:P7($,Q),QQ(Q),E&4&&FD(Q);break;case 21:break;default:P7($,Q),QQ(Q)}}function QQ(Q){var $=Q.flags;if($&2){try{Q:{for(var J=Q.return;J!==null;){if(XF(J)){var E=J;break Q}J=J.return}throw Error(P0(160))}switch(E.tag){case 5:var Z=E.stateNode;E.flags&32&&(YK(Z,""),E.flags&=-33);var K=MD(Q);LY(Q,K,Z);break;case 3:case 4:var U=E.stateNode.containerInfo,W=MD(Q);CY(Q,W,U);break;default:throw Error(P0(161))}}catch(H){I6(Q,Q.return,H)}Q.flags&=-3}$&4096&&(Q.flags&=-4097)}function q3(Q,$,J){X1=Q,GF(Q,$,J)}function GF(Q,$,J){for(var E=(Q.mode&1)!==0;X1!==null;){var Z=X1,K=Z.child;if(Z.tag===22&&E){var U=Z.memoizedState!==null||sW;if(!U){var W=Z.alternate,H=W!==null&&W.memoizedState!==null||q9;W=sW;var X=q9;if(sW=U,(q9=H)&&!X)for(X1=Z;X1!==null;)U=X1,H=U.child,U.tag===22&&U.memoizedState!==null?BD(Z):H!==null?(H.return=U,X1=H):BD(Z);for(;K!==null;)X1=K,GF(K,$,J),K=K.sibling;X1=Z,sW=W,q9=X}VD(Q,$,J)}else(Z.subtreeFlags&8772)!==0&&K!==null?(K.return=Z,X1=K):VD(Q,$,J)}}function VD(Q){for(;X1!==null;){var $=X1;if(($.flags&8772)!==0){var J=$.alternate;try{if(($.flags&8772)!==0)switch($.tag){case 0:case 11:case 15:q9||bH(5,$);break;case 1:var E=$.stateNode;if($.flags&4&&!q9)if(J===null)E.componentDidMount();else{var Z=$.elementType===$.type?J.memoizedProps:S7($.type,J.memoizedProps);E.componentDidUpdate(Z,J.memoizedState,E.__reactInternalSnapshotBeforeUpdate)}var K=$.updateQueue;K!==null&&ED($,K,E);break;case 3:var U=$.updateQueue;if(U!==null){if(J=null,$.child!==null)switch($.child.tag){case 5:J=$.child.stateNode;break;case 1:J=$.child.stateNode}ED($,U,J)}break;case 5:var W=$.stateNode;if(J===null&&$.flags&4){J=W;var H=$.memoizedProps;switch($.type){case"button":case"input":case"select":case"textarea":H.autoFocus&&J.focus();break;case"img":H.src&&(J.src=H.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if($.memoizedState===null){var X=$.alternate;if(X!==null){var N=X.memoizedState;if(N!==null){var O=N.dehydrated;O!==null&&qK(O)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(P0(163))}q9||$.flags&512&&BY($)}catch(G){I6($,$.return,G)}}if($===Q){X1=null;break}if(J=$.sibling,J!==null){J.return=$.return,X1=J;break}X1=$.return}}function _D(Q){for(;X1!==null;){var $=X1;if($===Q){X1=null;break}var J=$.sibling;if(J!==null){J.return=$.return,X1=J;break}X1=$.return}}function BD(Q){for(;X1!==null;){var $=X1;try{switch($.tag){case 0:case 11:case 15:var J=$.return;try{bH(4,$)}catch(H){I6($,J,H)}break;case 1:var E=$.stateNode;if(typeof E.componentDidMount==="function"){var Z=$.return;try{E.componentDidMount()}catch(H){I6($,Z,H)}}var K=$.return;try{BY($)}catch(H){I6($,K,H)}break;case 5:var U=$.return;try{BY($)}catch(H){I6($,U,H)}}}catch(H){I6($,$.return,H)}if($===Q){X1=null;break}var W=$.sibling;if(W!==null){W.return=$.return,X1=W;break}X1=$.return}}function P9(){return(T8&6)!==0?T6():KH!==-1?KH:KH=T6()}function k$(Q){if((Q.mode&1)===0)return 1;if((T8&2)!==0&&U9!==0)return U9&-U9;if(eL.transition!==null)return UH===0&&(UH=rD()),UH;if(Q=l8,Q!==0)return Q;return Q=window.event,Q=Q===void 0?16:EM(Q.type),Q}function j7(Q,$,J,E){if(50<XK)throw XK=0,zY=null,Error(P0(185));if(wK(Q,J,E),(T8&2)===0||Q!==r6)Q===r6&&((T8&2)===0&&(gH|=J),m6===4&&K$(Q,U9)),m9(Q,E),J===1&&T8===0&&($.mode&1)===0&&(wE=T6()+500,uH&&_$())}function m9(Q,$){var J=Q.callbackNode;$L(Q,$);var E=GH(Q,Q===r6?U9:0);if(E===0)J!==null&&Tq(J),Q.callbackNode=null,Q.callbackPriority=0;else if($=E&-E,Q.callbackPriority!==$){if(J!=null&&Tq(J),$===1)Q.tag===0?aL(CD.bind(null,Q)):CM(CD.bind(null,Q)),oL(function(){(T8&6)===0&&_$()}),J=null;else{switch(tD(E)){case 1:J=yY;break;case 4:J=oD;break;case 16:J=YH;break;case 536870912:J=sD;break;default:J=YH}J=_F(J,OF.bind(null,Q))}Q.callbackPriority=$,Q.callbackNode=J}}function OF(Q,$){if(KH=-1,UH=0,(T8&6)!==0)throw Error(P0(327));var J=Q.callbackNode;if(_E()&&Q.callbackNode!==J)return null;var E=GH(Q,Q===r6?U9:0);if(E===0)return null;if((E&30)!==0||(E&Q.expiredLanes)!==0||$)$=SH(Q,E);else{$=E;var Z=T8;T8|=2;var K=qF();if(r6!==Q||U9!==$)qQ=null,wE=T6()+500,ZJ(Q,$);do try{V3();break}catch(W){kF(Q,W)}while(1);oY(),wH.current=K,T8=Z,v6!==null?$=0:(r6=null,U9=0,$=m6)}if($!==0){if($===2&&(Z=rN(Q),Z!==0&&(E=Z,$=IY(Q,Z))),$===1)throw J=IK,ZJ(Q,0),K$(Q,E),m9(Q,T6()),J;if($===6)K$(Q,E);else{if(Z=Q.current.alternate,(E&30)===0&&!M3(Z)&&($=SH(Q,E),$===2&&(K=rN(Q),K!==0&&(E=K,$=IY(Q,K))),$===1))throw J=IK,ZJ(Q,0),K$(Q,E),m9(Q,T6()),J;switch(Q.finishedWork=Z,Q.finishedLanes=E,$){case 0:case 1:throw Error(P0(345));case 2:QJ(Q,l9,qQ);break;case 3:if(K$(Q,E),(E&130023424)===E&&($=XG+500-T6(),10<$)){if(GH(Q,0)!==0)break;if(Z=Q.suspendedLanes,(Z&E)!==E){P9(),Q.pingedLanes|=Q.suspendedLanes&Z;break}Q.timeoutHandle=UY(QJ.bind(null,Q,l9,qQ),$);break}QJ(Q,l9,qQ);break;case 4:if(K$(Q,E),(E&4194240)===E)break;$=Q.eventTimes;for(Z=-1;0<E;){var U=31-v7(E);K=1<<U,U=$[U],U>Z&&(Z=U),E&=~K}if(E=Z,E=T6()-E,E=(120>E?120:480>E?480:1080>E?1080:1920>E?1920:3000>E?3000:4320>E?4320:1960*D3(E/1960))-E,10<E){Q.timeoutHandle=UY(QJ.bind(null,Q,l9,qQ),E);break}QJ(Q,l9,qQ);break;case 5:QJ(Q,l9,qQ);break;default:throw Error(P0(329))}}}return m9(Q,T6()),Q.callbackNode===J?OF.bind(null,Q):null}function IY(Q,$){var J=HK;return Q.current.memoizedState.isDehydrated&&(ZJ(Q,$).flags|=256),Q=SH(Q,$),Q!==2&&($=l9,l9=J,$!==null&&wY($)),Q}function wY(Q){l9===null?l9=Q:l9.push.apply(l9,Q)}function M3(Q){for(var $=Q;;){if($.flags&16384){var J=$.updateQueue;if(J!==null&&(J=J.stores,J!==null))for(var E=0;E<J.length;E++){var Z=J[E],K=Z.getSnapshot;Z=Z.value;try{if(!y7(K(),Z))return!1}catch(U){return!1}}}if(J=$.child,$.subtreeFlags&16384&&J!==null)J.return=$,$=J;else{if($===Q)break;for(;$.sibling===null;){if($.return===null||$.return===Q)return!0;$=$.return}$.sibling.return=$.return,$=$.sibling}}return!0}function K$(Q,$){$&=~HG,$&=~gH,Q.suspendedLanes|=$,Q.pingedLanes&=~$;for(Q=Q.expirationTimes;0<$;){var J=31-v7($),E=1<<J;Q[J]=-1,$&=~E}}function CD(Q){if((T8&6)!==0)throw Error(P0(327));_E();var $=GH(Q,0);if(($&1)===0)return m9(Q,T6()),null;var J=SH(Q,$);if(Q.tag!==0&&J===2){var E=rN(Q);E!==0&&($=E,J=IY(Q,E))}if(J===1)throw J=IK,ZJ(Q,0),K$(Q,$),m9(Q,T6()),J;if(J===6)throw Error(P0(345));return Q.finishedWork=Q.current.alternate,Q.finishedLanes=$,QJ(Q,l9,qQ),m9(Q,T6()),null}function NG(Q,$){var J=T8;T8|=1;try{return Q($)}finally{T8=J,T8===0&&(wE=T6()+500,uH&&_$())}}function NJ(Q){W$!==null&&W$.tag===0&&(T8&6)===0&&_E();var $=T8;T8|=1;var J=D7.transition,E=l8;try{if(D7.transition=null,l8=1,Q)return Q()}finally{l8=E,D7.transition=J,T8=$,(T8&6)===0&&_$()}}function YG(){e9=kE.current,X6(kE)}function ZJ(Q,$){Q.finishedWork=null,Q.finishedLanes=0;var J=Q.timeoutHandle;if(J!==-1&&(Q.timeoutHandle=-1,iL(J)),v6!==null)for(J=v6.return;J!==null;){var E=J;switch(nY(E),E.tag){case 1:E=E.type.childContextTypes,E!==null&&E!==void 0&&MH();break;case 3:zE(),X6(g9),X6(D9),QG();break;case 5:eY(E);break;case 4:zE();break;case 13:X6(B6);break;case 19:X6(B6);break;case 10:sY(E.type._context);break;case 22:case 23:YG()}J=J.return}if(r6=Q,v6=Q=q$(Q.current,null),U9=e9=$,m6=0,IK=null,HG=gH=XJ=0,l9=HK=null,JJ!==null){for($=0;$<JJ.length;$++)if(J=JJ[$],E=J.interleaved,E!==null){J.interleaved=null;var Z=E.next,K=J.pending;if(K!==null){var U=K.next;K.next=Z,E.next=U}J.pending=E}JJ=null}return Q}function kF(Q,$){do{var J=v6;try{if(oY(),JH.current=IH,zH){for(var E=C6.memoizedState;E!==null;){var Z=E.queue;Z!==null&&(Z.pending=null),E=E.next}zH=!1}if(HJ=0,s6=p6=C6=null,UK=!1,LK=0,WG.current=null,J===null||J.return===null){m6=1,IK=$,v6=null;break}Q:{var K=Q,U=J.return,W=J,H=$;if($=U9,W.flags|=32768,H!==null&&typeof H==="object"&&typeof H.then==="function"){var X=H,N=W,O=N.tag;if((N.mode&1)===0&&(O===0||O===11||O===15)){var G=N.alternate;G?(N.updateQueue=G.updateQueue,N.memoizedState=G.memoizedState,N.lanes=G.lanes):(N.updateQueue=null,N.memoizedState=null)}var q=XD(U);if(q!==null){q.flags&=-257,ND(q,U,W,K,$),q.mode&1&&HD(K,X,$),$=q,H=X;var V=$.updateQueue;if(V===null){var _=new Set;_.add(H),$.updateQueue=_}else V.add(H);break Q}else{if(($&1)===0){HD(K,X,$),GG();break Q}H=Error(P0(426))}}else if(Y6&&W.mode&1){var M=XD(U);if(M!==null){(M.flags&65536)===0&&(M.flags|=256),ND(M,U,W,K,$),cY(IE(H,W));break Q}}K=H=IE(H,W),m6!==4&&(m6=2),HK===null?HK=[K]:HK.push(K),K=U;do{switch(K.tag){case 3:K.flags|=65536,$&=-$,K.lanes|=$;var Y=tM(K,H,$);JD(K,Y);break Q;case 1:W=H;var{type:F,stateNode:D}=K;if((K.flags&128)===0&&(typeof F.getDerivedStateFromError==="function"||D!==null&&typeof D.componentDidCatch==="function"&&(O$===null||!O$.has(D)))){K.flags|=65536,$&=-$,K.lanes|=$;var z=aM(K,W,$);JD(K,z);break Q}}K=K.return}while(K!==null)}MF(J)}catch(h){$=h,v6===J&&J!==null&&(v6=J=J.return);continue}break}while(1)}function qF(){var Q=wH.current;return wH.current=IH,Q===null?IH:Q}function GG(){if(m6===0||m6===3||m6===2)m6=4;r6===null||(XJ&268435455)===0&&(gH&268435455)===0||K$(r6,U9)}function SH(Q,$){var J=T8;T8|=2;var E=qF();if(r6!==Q||U9!==$)qQ=null,ZJ(Q,$);do try{F3();break}catch(Z){kF(Q,Z)}while(1);if(oY(),T8=J,wH.current=E,v6!==null)throw Error(P0(261));return r6=null,U9=0,m6}function F3(){for(;v6!==null;)DF(v6)}function V3(){for(;v6!==null&&!c4();)DF(v6)}function DF(Q){var $=VF(Q.alternate,Q,e9);Q.memoizedProps=Q.pendingProps,$===null?MF(Q):v6=$,WG.current=null}function MF(Q){var $=Q;do{var J=$.alternate;if(Q=$.return,($.flags&32768)===0){if(J=Y3(J,$,e9),J!==null){v6=J;return}}else{if(J=G3(J,$),J!==null){J.flags&=32767,v6=J;return}if(Q!==null)Q.flags|=32768,Q.subtreeFlags=0,Q.deletions=null;else{m6=6,v6=null;return}}if($=$.sibling,$!==null){v6=$;return}v6=$=Q}while($!==null);m6===0&&(m6=5)}function QJ(Q,$,J){var E=l8,Z=D7.transition;try{D7.transition=null,l8=1,_3(Q,$,J,E)}finally{D7.transition=Z,l8=E}return null}function _3(Q,$,J,E){do _E();while(W$!==null);if((T8&6)!==0)throw Error(P0(327));J=Q.finishedWork;var Z=Q.finishedLanes;if(J===null)return null;if(Q.finishedWork=null,Q.finishedLanes=0,J===Q.current)throw Error(P0(177));Q.callbackNode=null,Q.callbackPriority=0;var K=J.lanes|J.childLanes;if(JL(Q,K),Q===r6&&(v6=r6=null,U9=0),(J.subtreeFlags&2064)===0&&(J.flags&2064)===0||rW||(rW=!0,_F(YH,function(){return _E(),null})),K=(J.flags&15990)!==0,(J.subtreeFlags&15990)!==0||K){K=D7.transition,D7.transition=null;var U=l8;l8=1;var W=T8;T8|=4,WG.current=null,k3(Q,J),YF(J,Q),pL(ZY),OH=!!EY,ZY=EY=null,Q.current=J,q3(J,Q,Z),i4(),T8=W,l8=U,D7.transition=K}else Q.current=J;if(rW&&(rW=!1,W$=Q,PH=Z),K=Q.pendingLanes,K===0&&(O$=null),r4(J.stateNode,E),m9(Q,T6()),$!==null)for(E=Q.onRecoverableError,J=0;J<$.length;J++)Z=$[J],E(Z.value,{componentStack:Z.stack,digest:Z.digest});if(AH)throw AH=!1,Q=RY,RY=null,Q;return(PH&1)!==0&&Q.tag!==0&&_E(),K=Q.pendingLanes,(K&1)!==0?Q===zY?XK++:(XK=0,zY=Q):XK=0,_$(),null}function _E(){if(W$!==null){var Q=tD(PH),$=D7.transition,J=l8;try{if(D7.transition=null,l8=16>Q?16:Q,W$===null)var E=!1;else{if(Q=W$,W$=null,PH=0,(T8&6)!==0)throw Error(P0(331));var Z=T8;T8|=4;for(X1=Q.current;X1!==null;){var K=X1,U=K.child;if((X1.flags&16)!==0){var W=K.deletions;if(W!==null){for(var H=0;H<W.length;H++){var X=W[H];for(X1=X;X1!==null;){var N=X1;switch(N.tag){case 0:case 11:case 15:WK(8,N,K)}var O=N.child;if(O!==null)O.return=N,X1=O;else for(;X1!==null;){N=X1;var{sibling:G,return:q}=N;if(HF(N),N===X){X1=null;break}if(G!==null){G.return=q,X1=G;break}X1=q}}}var V=K.alternate;if(V!==null){var _=V.child;if(_!==null){V.child=null;do{var M=_.sibling;_.sibling=null,_=M}while(_!==null)}}X1=K}}if((K.subtreeFlags&2064)!==0&&U!==null)U.return=K,X1=U;else Q:for(;X1!==null;){if(K=X1,(K.flags&2048)!==0)switch(K.tag){case 0:case 11:case 15:WK(9,K,K.return)}var Y=K.sibling;if(Y!==null){Y.return=K.return,X1=Y;break Q}X1=K.return}}var F=Q.current;for(X1=F;X1!==null;){U=X1;var D=U.child;if((U.subtreeFlags&2064)!==0&&D!==null)D.return=U,X1=D;else Q:for(U=F;X1!==null;){if(W=X1,(W.flags&2048)!==0)try{switch(W.tag){case 0:case 11:case 15:bH(9,W)}}catch(h){I6(W,W.return,h)}if(W===U){X1=null;break Q}var z=W.sibling;if(z!==null){z.return=W.return,X1=z;break Q}X1=W.return}}if(T8=Z,_$(),EQ&&typeof EQ.onPostCommitFiberRoot==="function")try{EQ.onPostCommitFiberRoot(fH,Q)}catch(h){}E=!0}return E}finally{l8=J,D7.transition=$}}return!1}function LD(Q,$,J){$=IE(J,$),$=tM(Q,$,1),Q=G$(Q,$,1),$=P9(),Q!==null&&(wK(Q,1,$),m9(Q,$))}function I6(Q,$,J){if(Q.tag===3)LD(Q,Q,J);else for(;$!==null;){if($.tag===3){LD($,Q,J);break}else if($.tag===1){var E=$.stateNode;if(typeof $.type.getDerivedStateFromError==="function"||typeof E.componentDidCatch==="function"&&(O$===null||!O$.has(E))){Q=IE(J,Q),Q=aM($,Q,1),$=G$($,Q,1),Q=P9(),$!==null&&(wK($,1,Q),m9($,Q));break}}$=$.return}}function B3(Q,$,J){var E=Q.pingCache;E!==null&&E.delete($),$=P9(),Q.pingedLanes|=Q.suspendedLanes&J,r6===Q&&(U9&J)===J&&(m6===4||m6===3&&(U9&130023424)===U9&&500>T6()-XG?ZJ(Q,0):HG|=J),m9(Q,$)}function FF(Q,$){$===0&&((Q.mode&1)===0?$=1:($=bW,bW<<=1,(bW&130023424)===0&&(bW=4194304)));var J=P9();Q=CQ(Q,$),Q!==null&&(wK(Q,$,J),m9(Q,J))}function C3(Q){var $=Q.memoizedState,J=0;$!==null&&(J=$.retryLane),FF(Q,J)}function L3(Q,$){var J=0;switch(Q.tag){case 13:var{stateNode:E,memoizedState:Z}=Q;Z!==null&&(J=Z.retryLane);break;case 19:E=Q.stateNode;break;default:throw Error(P0(314))}E!==null&&E.delete($),FF(Q,J)}function _F(Q,$){return iD(Q,$)}function R3(Q,$,J,E){this.tag=Q,this.key=J,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=$,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=E,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function q7(Q,$,J,E){return new R3(Q,$,J,E)}function OG(Q){return Q=Q.prototype,!(!Q||!Q.isReactComponent)}function z3(Q){if(typeof Q==="function")return OG(Q)?1:0;if(Q!==void 0&&Q!==null){if(Q=Q.$$typeof,Q===fY)return 11;if(Q===vY)return 14}return 2}function q$(Q,$){var J=Q.alternate;return J===null?(J=q7(Q.tag,$,Q.key,Q.mode),J.elementType=Q.elementType,J.type=Q.type,J.stateNode=Q.stateNode,J.alternate=Q,Q.alternate=J):(J.pendingProps=$,J.type=Q.type,J.flags=0,J.subtreeFlags=0,J.deletions=null),J.flags=Q.flags&14680064,J.childLanes=Q.childLanes,J.lanes=Q.lanes,J.child=Q.child,J.memoizedProps=Q.memoizedProps,J.memoizedState=Q.memoizedState,J.updateQueue=Q.updateQueue,$=Q.dependencies,J.dependencies=$===null?null:{lanes:$.lanes,firstContext:$.firstContext},J.sibling=Q.sibling,J.index=Q.index,J.ref=Q.ref,J}function WH(Q,$,J,E,Z,K){var U=2;if(E=Q,typeof Q==="function")OG(Q)&&(U=1);else if(typeof Q==="string")U=5;else Q:switch(Q){case ZE:return KJ(J.children,Z,K,$);case TY:U=8,Z|=8;break;case yN:return Q=q7(12,J,$,Z|2),Q.elementType=yN,Q.lanes=K,Q;case hN:return Q=q7(13,J,$,Z),Q.elementType=hN,Q.lanes=K,Q;case uN:return Q=q7(19,J,$,Z),Q.elementType=uN,Q.lanes=K,Q;case SD:return pH(J,Z,K,$);default:if(typeof Q==="object"&&Q!==null)switch(Q.$$typeof){case AD:U=10;break Q;case PD:U=9;break Q;case fY:U=11;break Q;case vY:U=14;break Q;case J$:U=16,E=null;break Q}throw Error(P0(130,Q==null?Q:typeof Q,""))}return $=q7(U,J,$,Z),$.elementType=Q,$.type=E,$.lanes=K,$}function KJ(Q,$,J,E){return Q=q7(7,Q,E,$),Q.lanes=J,Q}function pH(Q,$,J,E){return Q=q7(22,Q,E,$),Q.elementType=SD,Q.lanes=J,Q.stateNode={isHidden:!1},Q}function fN(Q,$,J){return Q=q7(6,Q,null,$),Q.lanes=J,Q}function vN(Q,$,J){return $=q7(4,Q.children!==null?Q.children:[],Q.key,$),$.lanes=J,$.stateNode={containerInfo:Q.containerInfo,pendingChildren:null,implementation:Q.implementation},$}function I3(Q,$,J,E,Z){this.tag=$,this.containerInfo=Q,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=MN(0),this.expirationTimes=MN(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=MN(0),this.identifierPrefix=E,this.onRecoverableError=Z,this.mutableSourceEagerHydrationData=null}function kG(Q,$,J,E,Z,K,U,W,H){return Q=new I3(Q,$,J,W,H),$===1?($=1,K===!0&&($|=8)):$=0,K=q7(3,null,null,$),Q.current=K,K.stateNode=Q,K.memoizedState={element:E,isDehydrated:J,cache:null,transitions:null,pendingSuspenseBoundaries:null},tY(K),Q}function w3(Q,$,J){var E=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:EE,key:E==null?null:""+E,children:Q,containerInfo:$,implementation:J}}function BF(Q){if(!Q)return M$;Q=Q._reactInternals;Q:{if(GJ(Q)!==Q||Q.tag!==1)throw Error(P0(170));var $=Q;do{switch($.tag){case 3:$=$.stateNode.context;break Q;case 1:if(p9($.type)){$=$.stateNode.__reactInternalMemoizedMergedChildContext;break Q}}$=$.return}while($!==null);throw Error(P0(171))}if(Q.tag===1){var J=Q.type;if(p9(J))return BM(Q,J,$)}return $}function CF(Q,$,J,E,Z,K,U,W,H){return Q=kG(J,E,!0,Q,Z,K,U,W,H),Q.context=BF(null),J=Q.current,E=P9(),Z=k$(J),K=VQ(E,Z),K.callback=$!==void 0&&$!==null?$:null,G$(J,K,Z),Q.current.lanes=Z,wK(Q,Z,E),m9(Q,E),Q}function mH(Q,$,J,E){var Z=$.current,K=P9(),U=k$(Z);return J=BF(J),$.context===null?$.context=J:$.pendingContext=J,$=VQ(K,U),$.payload={element:Q},E=E===void 0?null:E,E!==null&&($.callback=E),Q=G$(Z,$,U),Q!==null&&(j7(Q,Z,U,K),$H(Q,Z,U)),U}function TH(Q){if(Q=Q.current,!Q.child)return null;switch(Q.child.tag){case 5:return Q.child.stateNode;default:return Q.child.stateNode}}function RD(Q,$){if(Q=Q.memoizedState,Q!==null&&Q.dehydrated!==null){var J=Q.retryLane;Q.retryLane=J!==0&&J<$?J:$}}function qG(Q,$){RD(Q,$),(Q=Q.alternate)&&RD(Q,$)}function A3(){return null}function DG(Q){this._internalRoot=Q}function dH(Q){this._internalRoot=Q}function MG(Q){return!(!Q||Q.nodeType!==1&&Q.nodeType!==9&&Q.nodeType!==11)}function nH(Q){return!(!Q||Q.nodeType!==1&&Q.nodeType!==9&&Q.nodeType!==11&&(Q.nodeType!==8||Q.nodeValue!==" react-mount-point-unstable "))}function zD(){}function P3(Q,$,J,E,Z){if(Z){if(typeof E==="function"){var K=E;E=function(){var X=TH(U);K.call(X)}}var U=CF($,E,Q,0,null,!1,!1,"",zD);return Q._reactRootContainer=U,Q[BQ]=U.current,FK(Q.nodeType===8?Q.parentNode:Q),NJ(),U}for(;Z=Q.lastChild;)Q.removeChild(Z);if(typeof E==="function"){var W=E;E=function(){var X=TH(H);W.call(X)}}var H=kG(Q,0,!1,null,null,!1,!1,"",zD);return Q._reactRootContainer=H,Q[BQ]=H.current,FK(Q.nodeType===8?Q.parentNode:Q),NJ(function(){mH($,H,J,E)}),H}function cH(Q,$,J,E,Z){var K=J._reactRootContainer;if(K){var U=K;if(typeof Z==="function"){var W=Z;Z=function(){var H=TH(U);W.call(H)}}mH($,U,Q,Z)}else U=P3(J,$,Q,Z,E);return TH(U)}var ID,G6,wD,NK,_Q,jN,f4,Cq,Lq,W9,AY,RQ,hW,EE,ZE,TY,yN,AD,PD,fY,hN,uN,vY,J$,SD,Rq,L6,ON,kN=!1,oZ,xW,hD,$K,l4,b4,cN=null,iN=null,DE=null,ME=null,DN=!1,oN=!1,a$,JK=!1,XH=null,NH=!1,sN=null,p4,iD,Tq,c4,i4,T6,o4,yY,oD,YH,s4,sD,fH=null,EQ=null,v7,t4,a4,lW=64,bW=4194304,l8=0,aD,uY,eD,QM,$M,tN=!1,gW,H$=null,X$=null,N$=null,OK,kK,Z$,EL,FE,OH=!0,kH=null,U$=null,lY=null,aW=null,AE,bY,AK,HL,FN,VN,mZ,vH,yq,XL,NL,YL,_N,GL,OL,kL,qL,DL,hq,ML,FL,VL,BL,CL,LL,uq,RL,zL,IL,wL,AL,PL,SL,pY,EK=null,TL,KM,xq,lq=!1,KE=!1,jL,ZK=null,DK=null,XM=!1,rZ,tZ,QH,y7,mL,UE=null,eN=null,KK=null,QY=!1,WE,BN,OM,kM,qM,DM,MM,FM,nq,eZ,$Y,JY,aZ,QK,dL,dW,nL,cL,EY=null,ZY=null,UY,iL,sq,oL,PE,JQ,_K,BQ,WY,rL,tL,HY,XE=-1,M$,D9,g9,UJ,DQ=null,uH=!1,zN=!1,NE,YE=0,VH=null,_H=0,O7,k7=0,WJ=null,MQ=1,FQ="",$7=null,Q7=null,Y6=!1,f7=null,eL,RE,wM,BH,CH=null,GE=null,iY=null,JJ=null,E$=!1,SK,ZQ,BK,CK,B6,IN,JH,wN,HJ=0,C6=null,p6=null,s6=null,zH=!1,UK=!1,LK=0,Q3=0,IH,Z3,K3,U3,lH,W3,H3,b9=!1,MY,KF,VY,UF,WF,sW=!1,q9=!1,O3,X1=null,DD=!1,K9=null,T7=!1,D3,wH,WG,D7,T8=0,r6=null,v6=null,U9=0,e9=0,kE,m6=0,IK=null,XJ=0,gH=0,HG=0,HK=null,l9=null,XG=0,wE=1/0,qQ=null,AH=!1,RY=null,O$=null,rW=!1,W$=null,PH=0,XK=0,zY=null,KH=-1,UH=0,VF,LF,S3,cZ,T3,JE,RF,zF=function(Q,$){var J=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!MG($))throw Error(P0(200));return w3(Q,$,null,J)},IF=function(Q,$){if(!MG(Q))throw Error(P0(299));var J=!1,E="",Z=LF;return $!==null&&$!==void 0&&($.unstable_strictMode===!0&&(J=!0),$.identifierPrefix!==void 0&&(E=$.identifierPrefix),$.onRecoverableError!==void 0&&(Z=$.onRecoverableError)),$=kG(Q,1,!1,null,null,J,!1,E,Z),Q[BQ]=$.current,FK(Q.nodeType===8?Q.parentNode:Q),new DG($)},wF=function(Q){if(Q==null)return null;if(Q.nodeType===1)return Q;var $=Q._reactInternals;if($===void 0){if(typeof Q.render==="function")throw Error(P0(188));throw Q=Object.keys(Q).join(","),Error(P0(268,Q))}return Q=nD($),Q=Q===null?null:Q.stateNode,Q},AF=function(Q){return NJ(Q)},PF=function(Q,$,J){if(!nH($))throw Error(P0(200));return cH(null,Q,$,!0,J)},SF=function(Q,$,J){if(!MG(Q))throw Error(P0(405));var E=J!=null&&J.hydratedSources||null,Z=!1,K="",U=LF;if(J!==null&&J!==void 0&&(J.unstable_strictMode===!0&&(Z=!0),J.identifierPrefix!==void 0&&(K=J.identifierPrefix),J.onRecoverableError!==void 0&&(U=J.onRecoverableError)),$=CF($,null,Q,1,J!=null?J:null,Z,!1,K,U),Q[BQ]=$.current,FK(Q),E)for(Q=0;Q<E.length;Q++)J=E[Q],Z=J._getVersion,Z=Z(J._source),$.mutableSourceEagerHydrationData==null?$.mutableSourceEagerHydrationData=[J,Z]:$.mutableSourceEagerHydrationData.push(J,Z);return new dH($)},TF=function(Q,$,J){if(!nH($))throw Error(P0(200));return cH(null,Q,$,!1,J)},fF=function(Q){if(!nH(Q))throw Error(P0(40));return Q._reactRootContainer?(NJ(function(){cH(null,null,Q,!1,function(){Q._reactRootContainer=null,Q[BQ]=null})}),!0):!1},vF,jF=function(Q,$,J,E){if(!nH(J))throw Error(P0(200));if(Q==null||Q._reactInternals===void 0)throw Error(P0(38));return cH(Q,$,J,!1,E)},yF="18.3.1-next-f1338f8080-20240426";var hF=OC(()=>{ID=kQ(r$(),1),G6=kQ(Bq(),1);wD=new Set,NK={};_Q=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),jN=Object.prototype.hasOwnProperty,f4=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Cq={},Lq={};W9={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(Q){W9[Q]=new S9(Q,0,!1,Q,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(Q){var $=Q[0];W9[$]=new S9($,1,!1,Q[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(Q){W9[Q]=new S9(Q,2,!1,Q.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(Q){W9[Q]=new S9(Q,2,!1,Q,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(Q){W9[Q]=new S9(Q,3,!1,Q.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(Q){W9[Q]=new S9(Q,3,!0,Q,null,!1,!1)});["capture","download"].forEach(function(Q){W9[Q]=new S9(Q,4,!1,Q,null,!1,!1)});["cols","rows","size","span"].forEach(function(Q){W9[Q]=new S9(Q,6,!1,Q,null,!1,!1)});["rowSpan","start"].forEach(function(Q){W9[Q]=new S9(Q,5,!1,Q.toLowerCase(),null,!1,!1)});AY=/[\-:]([a-z])/g;"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(Q){var $=Q.replace(AY,PY);W9[$]=new S9($,1,!1,Q,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(Q){var $=Q.replace(AY,PY);W9[$]=new S9($,1,!1,Q,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(Q){var $=Q.replace(AY,PY);W9[$]=new S9($,1,!1,Q,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(Q){W9[Q]=new S9(Q,1,!1,Q.toLowerCase(),null,!1,!1)});W9.xlinkHref=new S9("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(Q){W9[Q]=new S9(Q,1,!1,Q.toLowerCase(),null,!0,!0)});RQ=ID.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,hW=Symbol.for("react.element"),EE=Symbol.for("react.portal"),ZE=Symbol.for("react.fragment"),TY=Symbol.for("react.strict_mode"),yN=Symbol.for("react.profiler"),AD=Symbol.for("react.provider"),PD=Symbol.for("react.context"),fY=Symbol.for("react.forward_ref"),hN=Symbol.for("react.suspense"),uN=Symbol.for("react.suspense_list"),vY=Symbol.for("react.memo"),J$=Symbol.for("react.lazy"),SD=Symbol.for("react.offscreen"),Rq=Symbol.iterator;L6=Object.assign;oZ=Array.isArray;hD=function(Q){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function($,J,E,Z){MSApp.execUnsafeLocalFunction(function(){return Q($,J,E,Z)})}:Q}(function(Q,$){if(Q.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in Q)Q.innerHTML=$;else{xW=xW||document.createElement("div"),xW.innerHTML="<svg>"+$.valueOf().toString()+"</svg>";for($=xW.firstChild;Q.firstChild;)Q.removeChild(Q.firstChild);for(;$.firstChild;)Q.appendChild($.firstChild)}});$K={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},l4=["Webkit","ms","Moz","O"];Object.keys($K).forEach(function(Q){l4.forEach(function($){$=$+Q.charAt(0).toUpperCase()+Q.substring(1),$K[$]=$K[Q]})});b4=L6({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});if(_Q)try{a$={},Object.defineProperty(a$,"passive",{get:function(){oN=!0}}),window.addEventListener("test",a$,a$),window.removeEventListener("test",a$,a$)}catch(Q){oN=!1}p4={onError:function(Q){JK=!0,XH=Q}};iD=G6.unstable_scheduleCallback,Tq=G6.unstable_cancelCallback,c4=G6.unstable_shouldYield,i4=G6.unstable_requestPaint,T6=G6.unstable_now,o4=G6.unstable_getCurrentPriorityLevel,yY=G6.unstable_ImmediatePriority,oD=G6.unstable_UserBlockingPriority,YH=G6.unstable_NormalPriority,s4=G6.unstable_LowPriority,sD=G6.unstable_IdlePriority;v7=Math.clz32?Math.clz32:e4,t4=Math.log,a4=Math.LN2;gW=[],OK=new Map,kK=new Map,Z$=[],EL="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");FE=RQ.ReactCurrentBatchConfig;AE={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(Q){return Q.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},bY=J7(AE),AK=L6({},AE,{view:0,detail:0}),HL=J7(AK),vH=L6({},AK,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:gY,button:0,buttons:0,relatedTarget:function(Q){return Q.relatedTarget===void 0?Q.fromElement===Q.srcElement?Q.toElement:Q.fromElement:Q.relatedTarget},movementX:function(Q){if("movementX"in Q)return Q.movementX;return Q!==mZ&&(mZ&&Q.type==="mousemove"?(FN=Q.screenX-mZ.screenX,VN=Q.screenY-mZ.screenY):VN=FN=0,mZ=Q),FN},movementY:function(Q){return"movementY"in Q?Q.movementY:VN}}),yq=J7(vH),XL=L6({},vH,{dataTransfer:0}),NL=J7(XL),YL=L6({},AK,{relatedTarget:0}),_N=J7(YL),GL=L6({},AE,{animationName:0,elapsedTime:0,pseudoElement:0}),OL=J7(GL),kL=L6({},AE,{clipboardData:function(Q){return"clipboardData"in Q?Q.clipboardData:window.clipboardData}}),qL=J7(kL),DL=L6({},AE,{data:0}),hq=J7(DL),ML={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},FL={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},VL={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};BL=L6({},AK,{key:function(Q){if(Q.key){var $=ML[Q.key]||Q.key;if($!=="Unidentified")return $}return Q.type==="keypress"?(Q=eW(Q),Q===13?"Enter":String.fromCharCode(Q)):Q.type==="keydown"||Q.type==="keyup"?FL[Q.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:gY,charCode:function(Q){return Q.type==="keypress"?eW(Q):0},keyCode:function(Q){return Q.type==="keydown"||Q.type==="keyup"?Q.keyCode:0},which:function(Q){return Q.type==="keypress"?eW(Q):Q.type==="keydown"||Q.type==="keyup"?Q.keyCode:0}}),CL=J7(BL),LL=L6({},vH,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),uq=J7(LL),RL=L6({},AK,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:gY}),zL=J7(RL),IL=L6({},AE,{propertyName:0,elapsedTime:0,pseudoElement:0}),wL=J7(IL),AL=L6({},vH,{deltaX:function(Q){return"deltaX"in Q?Q.deltaX:("wheelDeltaX"in Q)?-Q.wheelDeltaX:0},deltaY:function(Q){return"deltaY"in Q?Q.deltaY:("wheelDeltaY"in Q)?-Q.wheelDeltaY:("wheelDelta"in Q)?-Q.wheelDelta:0},deltaZ:0,deltaMode:0}),PL=J7(AL),SL=[9,13,27,32],pY=_Q&&"CompositionEvent"in window;_Q&&"documentMode"in document&&(EK=document.documentMode);TL=_Q&&"TextEvent"in window&&!EK,KM=_Q&&(!pY||EK&&8<EK&&11>=EK),xq=String.fromCharCode(32);jL={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};if(_Q){if(_Q){if(tZ="oninput"in document,!tZ)QH=document.createElement("div"),QH.setAttribute("oninput","return;"),tZ=typeof QH.oninput==="function";rZ=tZ}else rZ=!1;XM=rZ&&(!document.documentMode||9<document.documentMode)}y7=typeof Object.is==="function"?Object.is:gL;mL=_Q&&"documentMode"in document&&11>=document.documentMode;WE={animationend:mW("Animation","AnimationEnd"),animationiteration:mW("Animation","AnimationIteration"),animationstart:mW("Animation","AnimationStart"),transitionend:mW("Transition","TransitionEnd")},BN={},OM={};_Q&&(OM=document.createElement("div").style,("AnimationEvent"in window)||(delete WE.animationend.animation,delete WE.animationiteration.animation,delete WE.animationstart.animation),("TransitionEvent"in window)||delete WE.transitionend.transition);kM=yH("animationend"),qM=yH("animationiteration"),DM=yH("animationstart"),MM=yH("transitionend"),FM=new Map,nq="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");for(aZ=0;aZ<nq.length;aZ++)eZ=nq[aZ],$Y=eZ.toLowerCase(),JY=eZ[0].toUpperCase()+eZ.slice(1),F$($Y,"on"+JY);F$(kM,"onAnimationEnd");F$(qM,"onAnimationIteration");F$(DM,"onAnimationStart");F$("dblclick","onDoubleClick");F$("focusin","onFocus");F$("focusout","onBlur");F$(MM,"onTransitionEnd");BE("onMouseEnter",["mouseout","mouseover"]);BE("onMouseLeave",["mouseout","mouseover"]);BE("onPointerEnter",["pointerout","pointerover"]);BE("onPointerLeave",["pointerout","pointerover"]);YJ("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));YJ("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));YJ("onBeforeInput",["compositionend","keypress","textInput","paste"]);YJ("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));YJ("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));YJ("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));QK="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),dL=new Set("cancel close invalid load scroll toggle".split(" ").concat(QK));dW="_reactListening"+Math.random().toString(36).slice(2);nL=/\r\n?/g,cL=/\u0000|\uFFFD/g;UY=typeof setTimeout==="function"?setTimeout:void 0,iL=typeof clearTimeout==="function"?clearTimeout:void 0,sq=typeof Promise==="function"?Promise:void 0,oL=typeof queueMicrotask==="function"?queueMicrotask:typeof sq<"u"?function(Q){return sq.resolve(null).then(Q).catch(sL)}:UY;PE=Math.random().toString(36).slice(2),JQ="__reactFiber$"+PE,_K="__reactProps$"+PE,BQ="__reactContainer$"+PE,WY="__reactEvents$"+PE,rL="__reactListeners$"+PE,tL="__reactHandles$"+PE;HY=[];M$={},D9=V$(M$),g9=V$(!1),UJ=M$;NE=[],O7=[];eL=RQ.ReactCurrentBatchConfig;RE=IM(!0),wM=IM(!1),BH=V$(null);SK={},ZQ=V$(SK),BK=V$(SK),CK=V$(SK);B6=V$(0);IN=[];JH=RQ.ReactCurrentDispatcher,wN=RQ.ReactCurrentBatchConfig;IH={readContext:M7,useCallback:O9,useContext:O9,useEffect:O9,useImperativeHandle:O9,useInsertionEffect:O9,useLayoutEffect:O9,useMemo:O9,useReducer:O9,useRef:O9,useState:O9,useDebugValue:O9,useDeferredValue:O9,useTransition:O9,useMutableSource:O9,useSyncExternalStore:O9,useId:O9,unstable_isNewReconciler:!1},Z3={readContext:M7,useCallback:function(Q,$){return $Q().memoizedState=[Q,$===void 0?null:$],Q},useContext:M7,useEffect:KD,useImperativeHandle:function(Q,$,J){return J=J!==null&&J!==void 0?J.concat([Q]):null,EH(4194308,4,gM.bind(null,$,Q),J)},useLayoutEffect:function(Q,$){return EH(4194308,4,Q,$)},useInsertionEffect:function(Q,$){return EH(4,2,Q,$)},useMemo:function(Q,$){var J=$Q();return $=$===void 0?null:$,Q=Q(),J.memoizedState=[Q,$],Q},useReducer:function(Q,$,J){var E=$Q();return $=J!==void 0?J($):$,E.memoizedState=E.baseState=$,Q={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Q,lastRenderedState:$},E.queue=Q,Q=Q.dispatch=J3.bind(null,C6,Q),[E.memoizedState,Q]},useRef:function(Q){var $=$Q();return Q={current:Q},$.memoizedState=Q},useState:ZD,useDebugValue:KG,useDeferredValue:function(Q){return $Q().memoizedState=Q},useTransition:function(){var Q=ZD(!1),$=Q[0];return Q=$3.bind(null,Q[1]),$Q().memoizedState=Q,[$,Q]},useMutableSource:function(){},useSyncExternalStore:function(Q,$,J){var E=C6,Z=$Q();if(Y6){if(J===void 0)throw Error(P0(407));J=J()}else{if(J=$(),r6===null)throw Error(P0(349));(HJ&30)!==0||vM(E,$,J)}Z.memoizedState=J;var K={value:J,getSnapshot:$};return Z.queue=K,KD(yM.bind(null,E,K,Q),[Q]),E.flags|=2048,zK(9,jM.bind(null,E,K,J,$),void 0,null),J},useId:function(){var Q=$Q(),$=r6.identifierPrefix;if(Y6){var J=FQ,E=MQ;J=(E&~(1<<32-v7(E)-1)).toString(32)+J,$=":"+$+"R"+J,J=LK++,0<J&&($+="H"+J.toString(32)),$+=":"}else J=Q3++,$=":"+$+"r"+J.toString(32)+":";return Q.memoizedState=$},unstable_isNewReconciler:!1},K3={readContext:M7,useCallback:mM,useContext:M7,useEffect:ZG,useImperativeHandle:pM,useInsertionEffect:lM,useLayoutEffect:bM,useMemo:dM,useReducer:AN,useRef:xM,useState:function(){return AN(RK)},useDebugValue:KG,useDeferredValue:function(Q){var $=F7();return nM($,p6.memoizedState,Q)},useTransition:function(){var Q=AN(RK)[0],$=F7().memoizedState;return[Q,$]},useMutableSource:TM,useSyncExternalStore:fM,useId:cM,unstable_isNewReconciler:!1},U3={readContext:M7,useCallback:mM,useContext:M7,useEffect:ZG,useImperativeHandle:pM,useInsertionEffect:lM,useLayoutEffect:bM,useMemo:dM,useReducer:PN,useRef:xM,useState:function(){return PN(RK)},useDebugValue:KG,useDeferredValue:function(Q){var $=F7();return p6===null?$.memoizedState=Q:nM($,p6.memoizedState,Q)},useTransition:function(){var Q=PN(RK)[0],$=F7().memoizedState;return[Q,$]},useMutableSource:TM,useSyncExternalStore:fM,useId:cM,unstable_isNewReconciler:!1};lH={isMounted:function(Q){return(Q=Q._reactInternals)?GJ(Q)===Q:!1},enqueueSetState:function(Q,$,J){Q=Q._reactInternals;var E=P9(),Z=k$(Q),K=VQ(E,Z);K.payload=$,J!==void 0&&J!==null&&(K.callback=J),$=G$(Q,K,Z),$!==null&&(j7($,Q,Z,E),$H($,Q,Z))},enqueueReplaceState:function(Q,$,J){Q=Q._reactInternals;var E=P9(),Z=k$(Q),K=VQ(E,Z);K.tag=1,K.payload=$,J!==void 0&&J!==null&&(K.callback=J),$=G$(Q,K,Z),$!==null&&(j7($,Q,Z,E),$H($,Q,Z))},enqueueForceUpdate:function(Q,$){Q=Q._reactInternals;var J=P9(),E=k$(Q),Z=VQ(J,E);Z.tag=2,$!==void 0&&$!==null&&(Z.callback=$),$=G$(Q,Z,E),$!==null&&(j7($,Q,E,J),$H($,Q,E))}};W3=typeof WeakMap==="function"?WeakMap:Map;H3=RQ.ReactCurrentOwner;MY={dehydrated:null,treeContext:null,retryLane:0};KF=function(Q,$){for(var J=$.child;J!==null;){if(J.tag===5||J.tag===6)Q.appendChild(J.stateNode);else if(J.tag!==4&&J.child!==null){J.child.return=J,J=J.child;continue}if(J===$)break;for(;J.sibling===null;){if(J.return===null||J.return===$)return;J=J.return}J.sibling.return=J.return,J=J.sibling}};VY=function(){};UF=function(Q,$,J,E){var Z=Q.memoizedProps;if(Z!==E){Q=$.stateNode,EJ(ZQ.current);var K=null;switch(J){case"input":Z=lN(Q,Z),E=lN(Q,E),K=[];break;case"select":Z=L6({},Z,{value:void 0}),E=L6({},E,{value:void 0}),K=[];break;case"textarea":Z=pN(Q,Z),E=pN(Q,E),K=[];break;default:typeof Z.onClick!=="function"&&typeof E.onClick==="function"&&(Q.onclick=DH)}dN(J,E);var U;J=null;for(X in Z)if(!E.hasOwnProperty(X)&&Z.hasOwnProperty(X)&&Z[X]!=null)if(X==="style"){var W=Z[X];for(U in W)W.hasOwnProperty(U)&&(J||(J={}),J[U]="")}else X!=="dangerouslySetInnerHTML"&&X!=="children"&&X!=="suppressContentEditableWarning"&&X!=="suppressHydrationWarning"&&X!=="autoFocus"&&(NK.hasOwnProperty(X)?K||(K=[]):(K=K||[]).push(X,null));for(X in E){var H=E[X];if(W=Z!=null?Z[X]:void 0,E.hasOwnProperty(X)&&H!==W&&(H!=null||W!=null))if(X==="style")if(W){for(U in W)!W.hasOwnProperty(U)||H&&H.hasOwnProperty(U)||(J||(J={}),J[U]="");for(U in H)H.hasOwnProperty(U)&&W[U]!==H[U]&&(J||(J={}),J[U]=H[U])}else J||(K||(K=[]),K.push(X,J)),J=H;else X==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,W=W?W.__html:void 0,H!=null&&W!==H&&(K=K||[]).push(X,H)):X==="children"?typeof H!=="string"&&typeof H!=="number"||(K=K||[]).push(X,""+H):X!=="suppressContentEditableWarning"&&X!=="suppressHydrationWarning"&&(NK.hasOwnProperty(X)?(H!=null&&X==="onScroll"&&H6("scroll",Q),K||W===H||(K=[])):(K=K||[]).push(X,H))}J&&(K=K||[]).push("style",J);var X=K;if($.updateQueue=X)$.flags|=4}};WF=function(Q,$,J,E){J!==E&&($.flags|=4)};O3=typeof WeakSet==="function"?WeakSet:Set;D3=Math.ceil,wH=RQ.ReactCurrentDispatcher,WG=RQ.ReactCurrentOwner,D7=RQ.ReactCurrentBatchConfig,kE=V$(0);VF=function(Q,$,J){if(Q!==null)if(Q.memoizedProps!==$.pendingProps||g9.current)b9=!0;else{if((Q.lanes&J)===0&&($.flags&128)===0)return b9=!1,N3(Q,$,J);b9=(Q.flags&131072)!==0?!0:!1}else b9=!1,Y6&&($.flags&1048576)!==0&&LM($,_H,$.index);switch($.lanes=0,$.tag){case 2:var E=$.type;ZH(Q,$),Q=$.pendingProps;var Z=CE($,D9.current);VE($,J),Z=JG(null,$,E,Q,Z,J);var K=EG();return $.flags|=1,typeof Z==="object"&&Z!==null&&typeof Z.render==="function"&&Z.$$typeof===void 0?($.tag=1,$.memoizedState=null,$.updateQueue=null,p9(E)?(K=!0,FH($)):K=!1,$.memoizedState=Z.state!==null&&Z.state!==void 0?Z.state:null,tY($),Z.updater=lH,$.stateNode=Z,Z._reactInternals=$,OY($,E,Q,J),$=DY(null,$,E,!0,K,J)):($.tag=0,Y6&&K&&dY($),A9(null,$,Z,J),$=$.child),$;case 16:E=$.elementType;Q:{switch(ZH(Q,$),Q=$.pendingProps,Z=E._init,E=Z(E._payload),$.type=E,Z=$.tag=z3(E),Q=S7(E,Q),Z){case 0:$=qY(null,$,E,Q,J);break Q;case 1:$=OD(null,$,E,Q,J);break Q;case 11:$=YD(null,$,E,Q,J);break Q;case 14:$=GD(null,$,E,S7(E.type,Q),J);break Q}throw Error(P0(306,E,""))}return $;case 0:return E=$.type,Z=$.pendingProps,Z=$.elementType===E?Z:S7(E,Z),qY(Q,$,E,Z,J);case 1:return E=$.type,Z=$.pendingProps,Z=$.elementType===E?Z:S7(E,Z),OD(Q,$,E,Z,J);case 3:Q:{if(JF($),Q===null)throw Error(P0(387));E=$.pendingProps,K=$.memoizedState,Z=K.element,PM(Q,$),LH($,E,null,J);var U=$.memoizedState;if(E=U.element,K.isDehydrated)if(K={element:E,isDehydrated:!1,cache:U.cache,pendingSuspenseBoundaries:U.pendingSuspenseBoundaries,transitions:U.transitions},$.updateQueue.baseState=K,$.memoizedState=K,$.flags&256){Z=IE(Error(P0(423)),$),$=kD(Q,$,E,J,Z);break Q}else if(E!==Z){Z=IE(Error(P0(424)),$),$=kD(Q,$,E,J,Z);break Q}else for(Q7=Y$($.stateNode.containerInfo.firstChild),$7=$,Y6=!0,f7=null,J=wM($,null,E,J),$.child=J;J;)J.flags=J.flags&-3|4096,J=J.sibling;else{if(LE(),E===Z){$=LQ(Q,$,J);break Q}A9(Q,$,E,J)}$=$.child}return $;case 5:return SM($),Q===null&&NY($),E=$.type,Z=$.pendingProps,K=Q!==null?Q.memoizedProps:null,U=Z.children,KY(E,Z)?U=null:K!==null&&KY(E,K)&&($.flags|=32),$F(Q,$),A9(Q,$,U,J),$.child;case 6:return Q===null&&NY($),null;case 13:return EF(Q,$,J);case 4:return aY($,$.stateNode.containerInfo),E=$.pendingProps,Q===null?$.child=RE($,null,E,J):A9(Q,$,E,J),$.child;case 11:return E=$.type,Z=$.pendingProps,Z=$.elementType===E?Z:S7(E,Z),YD(Q,$,E,Z,J);case 7:return A9(Q,$,$.pendingProps,J),$.child;case 8:return A9(Q,$,$.pendingProps.children,J),$.child;case 12:return A9(Q,$,$.pendingProps.children,J),$.child;case 10:Q:{if(E=$.type._context,Z=$.pendingProps,K=$.memoizedProps,U=Z.value,E6(BH,E._currentValue),E._currentValue=U,K!==null)if(y7(K.value,U)){if(K.children===Z.children&&!g9.current){$=LQ(Q,$,J);break Q}}else for(K=$.child,K!==null&&(K.return=$);K!==null;){var W=K.dependencies;if(W!==null){U=K.child;for(var H=W.firstContext;H!==null;){if(H.context===E){if(K.tag===1){H=VQ(-1,J&-J),H.tag=2;var X=K.updateQueue;if(X!==null){X=X.shared;var N=X.pending;N===null?H.next=H:(H.next=N.next,N.next=H),X.pending=H}}K.lanes|=J,H=K.alternate,H!==null&&(H.lanes|=J),YY(K.return,J,$),W.lanes|=J;break}H=H.next}}else if(K.tag===10)U=K.type===$.type?null:K.child;else if(K.tag===18){if(U=K.return,U===null)throw Error(P0(341));U.lanes|=J,W=U.alternate,W!==null&&(W.lanes|=J),YY(U,J,$),U=K.sibling}else U=K.child;if(U!==null)U.return=K;else for(U=K;U!==null;){if(U===$){U=null;break}if(K=U.sibling,K!==null){K.return=U.return,U=K;break}U=U.return}K=U}A9(Q,$,Z.children,J),$=$.child}return $;case 9:return Z=$.type,E=$.pendingProps.children,VE($,J),Z=M7(Z),E=E(Z),$.flags|=1,A9(Q,$,E,J),$.child;case 14:return E=$.type,Z=S7(E,$.pendingProps),Z=S7(E.type,Z),GD(Q,$,E,Z,J);case 15:return eM(Q,$,$.type,$.pendingProps,J);case 17:return E=$.type,Z=$.pendingProps,Z=$.elementType===E?Z:S7(E,Z),ZH(Q,$),$.tag=1,p9(E)?(Q=!0,FH($)):Q=!1,VE($,J),rM($,E,Z),OY($,E,Z,J),DY(null,$,E,!0,Q,J);case 19:return ZF(Q,$,J);case 22:return QF(Q,$,J)}throw Error(P0(156,$.tag))};LF=typeof reportError==="function"?reportError:function(Q){console.error(Q)};dH.prototype.render=DG.prototype.render=function(Q){var $=this._internalRoot;if($===null)throw Error(P0(409));mH(Q,$,null,null)};dH.prototype.unmount=DG.prototype.unmount=function(){var Q=this._internalRoot;if(Q!==null){this._internalRoot=null;var $=Q.containerInfo;NJ(function(){mH(null,Q,null,null)}),$[BQ]=null}};dH.prototype.unstable_scheduleHydration=function(Q){if(Q){var $=QM();Q={blockedOn:null,target:Q,priority:$};for(var J=0;J<Z$.length&&$!==0&&$<Z$[J].priority;J++);Z$.splice(J,0,Q),J===0&&JM(Q)}};aD=function(Q){switch(Q.tag){case 3:var $=Q.stateNode;if($.current.memoizedState.isDehydrated){var J=sZ($.pendingLanes);J!==0&&(hY($,J|1),m9($,T6()),(T8&6)===0&&(wE=T6()+500,_$()))}break;case 13:NJ(function(){var E=CQ(Q,1);if(E!==null){var Z=P9();j7(E,Q,1,Z)}}),qG(Q,1)}};uY=function(Q){if(Q.tag===13){var $=CQ(Q,134217728);if($!==null){var J=P9();j7($,Q,134217728,J)}qG(Q,134217728)}};eD=function(Q){if(Q.tag===13){var $=k$(Q),J=CQ(Q,$);if(J!==null){var E=P9();j7(J,Q,$,E)}qG(Q,$)}};QM=function(){return l8};$M=function(Q,$){var J=l8;try{return l8=Q,$()}finally{l8=J}};iN=function(Q,$,J){switch($){case"input":if(bN(Q,J),$=J.name,J.type==="radio"&&$!=null){for(J=Q;J.parentNode;)J=J.parentNode;J=J.querySelectorAll("input[name="+JSON.stringify(""+$)+'][type="radio"]');for($=0;$<J.length;$++){var E=J[$];if(E!==Q&&E.form===Q.form){var Z=hH(E);if(!Z)throw Error(P0(90));fD(E),bN(E,Z)}}}break;case"textarea":jD(Q,J);break;case"select":$=J.value,$!=null&&qE(Q,!!J.multiple,$,!1)}};gD=NG;pD=NJ;S3={usingClientEntryPoint:!1,Events:[PK,HE,hH,lD,bD,NG]},cZ={findFiberByHostInstance:$J,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},T3={bundleType:cZ.bundleType,version:cZ.version,rendererPackageName:cZ.rendererPackageName,rendererConfig:cZ.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:RQ.ReactCurrentDispatcher,findHostInstanceByFiber:function(Q){return Q=nD(Q),Q===null?null:Q.stateNode},findFiberByHostInstance:cZ.findFiberByHostInstance||A3,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){if(JE=__REACT_DEVTOOLS_GLOBAL_HOOK__,!JE.isDisabled&&JE.supportsFiber)try{fH=JE.inject(T3),EQ=JE}catch(Q){}}RF=S3,vF=NG});var lF=zW((IA,xF)=>{hF();function uF(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function")return;try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(uF)}catch(Q){console.error(Q)}}uF(),xF.exports=FG});var bF=zW((v3)=>{var TK=kQ(lF(),1);v3.createRoot=TK.createRoot,v3.hydrateRoot=TK.hydrateRoot;var f3});var IB=kQ(r$(),1),wB=kQ(bF(),1);var f1=kQ(r$(),1);var VV="171";var _V=0,rG=1,BV=2;var rK=1,tK=2,UQ=3,rE=0,v9=1,y6=2,w$=0,aK=1,tG=2,aG=3,eG=4,CV=5,tE=100,LV=101,RV=102,zV=103,IV=104,wV=200,AV=201,PV=202,SV=203,TV=204,fV=205,vV=206,jV=207,yV=208,hV=209,uV=210,xV=211,lV=212,bV=213,gV=214,C5=0,L5=1,R5=2,eK=3,z5=4,I5=5,w5=6,A5=7,pV=0,mV=1,dV=2,vQ=0,nV=1,cV=2,iV=3,P5=4,oV=5,sV=6,rV=7;var aE=301,FJ=302,S5=303,T5=304,QU=306,f5=1000,tV=1001,aV=1002,eE=1003,eV=1004;var $U=1005;var VJ=1006,v5=1007;var QZ=1008;var A$=1009,Q_=1010,$_=1011,JU=1012,QO=1013,$Z=1014,P$=1015,_J=1016,$O=1017,JO=1018,JZ=1020,J_=35902,E_=1021,Z_=1022,WQ=1023,K_=1024,U_=1025,j5=1026,EU=1027,W_=1028,EO=1029,H_=1030,ZO=1031;var KO=1033,y5=33776,h5=33777,u5=33778,x5=33779,UO=35840,WO=35841,HO=35842,XO=35843,NO=36196,YO=37492,GO=37496,OO=37808,kO=37809,qO=37810,DO=37811,MO=37812,FO=37813,VO=37814,_O=37815,BO=37816,CO=37817,LO=37818,RO=37819,zO=37820,IO=37821,l5=36492,wO=36494,AO=36495,X_=36283,PO=36284,SO=36285,TO=36286;var ZU=3201;var N_=0,Y_=1,BJ="",EZ="srgb",KU="srgb-linear",fO="linear",Z6="srgb";var G_=512,O_=513,k_=514,vO=515,q_=516,D_=517,M_=518,F_=519;var jO="300 es",V_=2000;class S${addEventListener(Q,$){if(this._listeners===void 0)this._listeners={};let J=this._listeners;if(J[Q]===void 0)J[Q]=[];if(J[Q].indexOf($)===-1)J[Q].push($)}hasEventListener(Q,$){if(this._listeners===void 0)return!1;let J=this._listeners;return J[Q]!==void 0&&J[Q].indexOf($)!==-1}removeEventListener(Q,$){if(this._listeners===void 0)return;let E=this._listeners[Q];if(E!==void 0){let Z=E.indexOf($);if(Z!==-1)E.splice(Z,1)}}dispatchEvent(Q){if(this._listeners===void 0)return;let J=this._listeners[Q.type];if(J!==void 0){Q.target=this;let E=J.slice(0);for(let Z=0,K=E.length;Z<K;Z++)E[Z].call(this,Q);Q.target=null}}}var M9=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var VG=Math.PI/180,_5=180/Math.PI;function TQ(){let Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,J=Math.random()*4294967295|0,E=Math.random()*4294967295|0;return(M9[Q&255]+M9[Q>>8&255]+M9[Q>>16&255]+M9[Q>>24&255]+"-"+M9[$&255]+M9[$>>8&255]+"-"+M9[$>>16&15|64]+M9[$>>24&255]+"-"+M9[J&63|128]+M9[J>>8&255]+"-"+M9[J>>16&255]+M9[J>>24&255]+M9[E&255]+M9[E>>8&255]+M9[E>>16&255]+M9[E>>24&255]).toLowerCase()}function D8(Q,$,J){return Math.max($,Math.min(J,Q))}function j3(Q,$){return(Q%$+$)%$}function _G(Q,$,J){return(1-J)*Q+J*$}function KQ(Q,$){switch($.constructor){case Float32Array:return Q;case Uint32Array:return Q/4294967295;case Uint16Array:return Q/65535;case Uint8Array:return Q/255;case Int32Array:return Math.max(Q/2147483647,-1);case Int16Array:return Math.max(Q/32767,-1);case Int8Array:return Math.max(Q/127,-1);default:throw Error("Invalid component type.")}}function n8(Q,$){switch($.constructor){case Float32Array:return Q;case Uint32Array:return Math.round(Q*4294967295);case Uint16Array:return Math.round(Q*65535);case Uint8Array:return Math.round(Q*255);case Int32Array:return Math.round(Q*2147483647);case Int16Array:return Math.round(Q*32767);case Int8Array:return Math.round(Q*127);default:throw Error("Invalid component type.")}}class d0{constructor(Q=0,$=0){d0.prototype.isVector2=!0,this.x=Q,this.y=$}get width(){return this.x}set width(Q){this.x=Q}get height(){return this.y}set height(Q){this.y=Q}set(Q,$){return this.x=Q,this.y=$,this}setScalar(Q){return this.x=Q,this.y=Q,this}setX(Q){return this.x=Q,this}setY(Q){return this.y=Q,this}setComponent(Q,$){switch(Q){case 0:this.x=$;break;case 1:this.y=$;break;default:throw Error("index is out of range: "+Q)}return this}getComponent(Q){switch(Q){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+Q)}}clone(){return new this.constructor(this.x,this.y)}copy(Q){return this.x=Q.x,this.y=Q.y,this}add(Q){return this.x+=Q.x,this.y+=Q.y,this}addScalar(Q){return this.x+=Q,this.y+=Q,this}addVectors(Q,$){return this.x=Q.x+$.x,this.y=Q.y+$.y,this}addScaledVector(Q,$){return this.x+=Q.x*$,this.y+=Q.y*$,this}sub(Q){return this.x-=Q.x,this.y-=Q.y,this}subScalar(Q){return this.x-=Q,this.y-=Q,this}subVectors(Q,$){return this.x=Q.x-$.x,this.y=Q.y-$.y,this}multiply(Q){return this.x*=Q.x,this.y*=Q.y,this}multiplyScalar(Q){return this.x*=Q,this.y*=Q,this}divide(Q){return this.x/=Q.x,this.y/=Q.y,this}divideScalar(Q){return this.multiplyScalar(1/Q)}applyMatrix3(Q){let $=this.x,J=this.y,E=Q.elements;return this.x=E[0]*$+E[3]*J+E[6],this.y=E[1]*$+E[4]*J+E[7],this}min(Q){return this.x=Math.min(this.x,Q.x),this.y=Math.min(this.y,Q.y),this}max(Q){return this.x=Math.max(this.x,Q.x),this.y=Math.max(this.y,Q.y),this}clamp(Q,$){return this.x=D8(this.x,Q.x,$.x),this.y=D8(this.y,Q.y,$.y),this}clampScalar(Q,$){return this.x=D8(this.x,Q,$),this.y=D8(this.y,Q,$),this}clampLength(Q,$){let J=this.length();return this.divideScalar(J||1).multiplyScalar(D8(J,Q,$))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(Q){return this.x*Q.x+this.y*Q.y}cross(Q){return this.x*Q.y-this.y*Q.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(Q){let $=Math.sqrt(this.lengthSq()*Q.lengthSq());if($===0)return Math.PI/2;let J=this.dot(Q)/$;return Math.acos(D8(J,-1,1))}distanceTo(Q){return Math.sqrt(this.distanceToSquared(Q))}distanceToSquared(Q){let $=this.x-Q.x,J=this.y-Q.y;return $*$+J*J}manhattanDistanceTo(Q){return Math.abs(this.x-Q.x)+Math.abs(this.y-Q.y)}setLength(Q){return this.normalize().multiplyScalar(Q)}lerp(Q,$){return this.x+=(Q.x-this.x)*$,this.y+=(Q.y-this.y)*$,this}lerpVectors(Q,$,J){return this.x=Q.x+($.x-Q.x)*J,this.y=Q.y+($.y-Q.y)*J,this}equals(Q){return Q.x===this.x&&Q.y===this.y}fromArray(Q,$=0){return this.x=Q[$],this.y=Q[$+1],this}toArray(Q=[],$=0){return Q[$]=this.x,Q[$+1]=this.y,Q}fromBufferAttribute(Q,$){return this.x=Q.getX($),this.y=Q.getY($),this}rotateAround(Q,$){let J=Math.cos($),E=Math.sin($),Z=this.x-Q.x,K=this.y-Q.y;return this.x=Z*J-K*E+Q.x,this.y=Z*E+K*J+Q.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Q8{constructor(Q,$,J,E,Z,K,U,W,H){if(Q8.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],Q!==void 0)this.set(Q,$,J,E,Z,K,U,W,H)}set(Q,$,J,E,Z,K,U,W,H){let X=this.elements;return X[0]=Q,X[1]=E,X[2]=U,X[3]=$,X[4]=Z,X[5]=W,X[6]=J,X[7]=K,X[8]=H,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(Q){let $=this.elements,J=Q.elements;return $[0]=J[0],$[1]=J[1],$[2]=J[2],$[3]=J[3],$[4]=J[4],$[5]=J[5],$[6]=J[6],$[7]=J[7],$[8]=J[8],this}extractBasis(Q,$,J){return Q.setFromMatrix3Column(this,0),$.setFromMatrix3Column(this,1),J.setFromMatrix3Column(this,2),this}setFromMatrix4(Q){let $=Q.elements;return this.set($[0],$[4],$[8],$[1],$[5],$[9],$[2],$[6],$[10]),this}multiply(Q){return this.multiplyMatrices(this,Q)}premultiply(Q){return this.multiplyMatrices(Q,this)}multiplyMatrices(Q,$){let J=Q.elements,E=$.elements,Z=this.elements,K=J[0],U=J[3],W=J[6],H=J[1],X=J[4],N=J[7],O=J[2],G=J[5],q=J[8],V=E[0],_=E[3],M=E[6],Y=E[1],F=E[4],D=E[7],z=E[2],h=E[5],v=E[8];return Z[0]=K*V+U*Y+W*z,Z[3]=K*_+U*F+W*h,Z[6]=K*M+U*D+W*v,Z[1]=H*V+X*Y+N*z,Z[4]=H*_+X*F+N*h,Z[7]=H*M+X*D+N*v,Z[2]=O*V+G*Y+q*z,Z[5]=O*_+G*F+q*h,Z[8]=O*M+G*D+q*v,this}multiplyScalar(Q){let $=this.elements;return $[0]*=Q,$[3]*=Q,$[6]*=Q,$[1]*=Q,$[4]*=Q,$[7]*=Q,$[2]*=Q,$[5]*=Q,$[8]*=Q,this}determinant(){let Q=this.elements,$=Q[0],J=Q[1],E=Q[2],Z=Q[3],K=Q[4],U=Q[5],W=Q[6],H=Q[7],X=Q[8];return $*K*X-$*U*H-J*Z*X+J*U*W+E*Z*H-E*K*W}invert(){let Q=this.elements,$=Q[0],J=Q[1],E=Q[2],Z=Q[3],K=Q[4],U=Q[5],W=Q[6],H=Q[7],X=Q[8],N=X*K-U*H,O=U*W-X*Z,G=H*Z-K*W,q=$*N+J*O+E*G;if(q===0)return this.set(0,0,0,0,0,0,0,0,0);let V=1/q;return Q[0]=N*V,Q[1]=(E*H-X*J)*V,Q[2]=(U*J-E*K)*V,Q[3]=O*V,Q[4]=(X*$-E*W)*V,Q[5]=(E*Z-U*$)*V,Q[6]=G*V,Q[7]=(J*W-H*$)*V,Q[8]=(K*$-J*Z)*V,this}transpose(){let Q,$=this.elements;return Q=$[1],$[1]=$[3],$[3]=Q,Q=$[2],$[2]=$[6],$[6]=Q,Q=$[5],$[5]=$[7],$[7]=Q,this}getNormalMatrix(Q){return this.setFromMatrix4(Q).invert().transpose()}transposeIntoArray(Q){let $=this.elements;return Q[0]=$[0],Q[1]=$[3],Q[2]=$[6],Q[3]=$[1],Q[4]=$[4],Q[5]=$[7],Q[6]=$[2],Q[7]=$[5],Q[8]=$[8],this}setUvTransform(Q,$,J,E,Z,K,U){let W=Math.cos(Z),H=Math.sin(Z);return this.set(J*W,J*H,-J*(W*K+H*U)+K+Q,-E*H,E*W,-E*(-H*K+W*U)+U+$,0,0,1),this}scale(Q,$){return this.premultiply(BG.makeScale(Q,$)),this}rotate(Q){return this.premultiply(BG.makeRotation(-Q)),this}translate(Q,$){return this.premultiply(BG.makeTranslation(Q,$)),this}makeTranslation(Q,$){if(Q.isVector2)this.set(1,0,Q.x,0,1,Q.y,0,0,1);else this.set(1,0,Q,0,1,$,0,0,1);return this}makeRotation(Q){let $=Math.cos(Q),J=Math.sin(Q);return this.set($,-J,0,J,$,0,0,0,1),this}makeScale(Q,$){return this.set(Q,0,0,0,$,0,0,0,1),this}equals(Q){let $=this.elements,J=Q.elements;for(let E=0;E<9;E++)if($[E]!==J[E])return!1;return!0}fromArray(Q,$=0){for(let J=0;J<9;J++)this.elements[J]=Q[J+$];return this}toArray(Q=[],$=0){let J=this.elements;return Q[$]=J[0],Q[$+1]=J[1],Q[$+2]=J[2],Q[$+3]=J[3],Q[$+4]=J[4],Q[$+5]=J[5],Q[$+6]=J[6],Q[$+7]=J[7],Q[$+8]=J[8],Q}clone(){return new this.constructor().fromArray(this.elements)}}var BG=new Q8;function yO(Q){for(let $=Q.length-1;$>=0;--$)if(Q[$]>=65535)return!0;return!1}function dK(Q){return document.createElementNS("http://www.w3.org/1999/xhtml",Q)}function __(){let Q=dK("canvas");return Q.style.display="block",Q}var gF={};function CJ(Q){if(Q in gF)return;gF[Q]=!0,console.warn(Q)}function B_(Q,$,J){return new Promise(function(E,Z){function K(){switch(Q.clientWaitSync($,Q.SYNC_FLUSH_COMMANDS_BIT,0)){case Q.WAIT_FAILED:Z();break;case Q.TIMEOUT_EXPIRED:setTimeout(K,J);break;default:E()}}setTimeout(K,J)})}function C_(Q){let $=Q.elements;$[2]=0.5*$[2]+0.5*$[3],$[6]=0.5*$[6]+0.5*$[7],$[10]=0.5*$[10]+0.5*$[11],$[14]=0.5*$[14]+0.5*$[15]}function L_(Q){let $=Q.elements;if($[11]===-1)$[10]=-$[10]-1,$[14]=-$[14];else $[10]=-$[10],$[14]=-$[14]+1}var pF=new Q8().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),mF=new Q8().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function y3(){let Q={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Z,K,U){if(this.enabled===!1||K===U||!K||!U)return Z;if(this.spaces[K].transfer==="srgb")Z.r=fQ(Z.r),Z.g=fQ(Z.g),Z.b=fQ(Z.b);if(this.spaces[K].primaries!==this.spaces[U].primaries)Z.applyMatrix3(this.spaces[K].toXYZ),Z.applyMatrix3(this.spaces[U].fromXYZ);if(this.spaces[U].transfer==="srgb")Z.r=oE(Z.r),Z.g=oE(Z.g),Z.b=oE(Z.b);return Z},fromWorkingColorSpace:function(Z,K){return this.convert(Z,this.workingColorSpace,K)},toWorkingColorSpace:function(Z,K){return this.convert(Z,K,this.workingColorSpace)},getPrimaries:function(Z){return this.spaces[Z].primaries},getTransfer:function(Z){if(Z==="")return"linear";return this.spaces[Z].transfer},getLuminanceCoefficients:function(Z,K=this.workingColorSpace){return Z.fromArray(this.spaces[K].luminanceCoefficients)},define:function(Z){Object.assign(this.spaces,Z)},_getMatrix:function(Z,K,U){return Z.copy(this.spaces[K].toXYZ).multiply(this.spaces[U].fromXYZ)},_getDrawingBufferColorSpace:function(Z){return this.spaces[Z].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Z=this.workingColorSpace){return this.spaces[Z].workingColorSpaceConfig.unpackColorSpace}},$=[0.64,0.33,0.3,0.6,0.15,0.06],J=[0.2126,0.7152,0.0722],E=[0.3127,0.329];return Q.define({["srgb-linear"]:{primaries:$,whitePoint:E,transfer:"linear",toXYZ:pF,fromXYZ:mF,luminanceCoefficients:J,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:$,whitePoint:E,transfer:"srgb",toXYZ:pF,fromXYZ:mF,luminanceCoefficients:J,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),Q}var f8=y3();function fQ(Q){return Q<0.04045?Q*0.0773993808:Math.pow(Q*0.9478672986+0.0521327014,2.4)}function oE(Q){return Q<0.0031308?Q*12.92:1.055*Math.pow(Q,0.41666)-0.055}var SE;class hO{static getDataURL(Q){if(/^data:/i.test(Q.src))return Q.src;if(typeof HTMLCanvasElement>"u")return Q.src;let $;if(Q instanceof HTMLCanvasElement)$=Q;else{if(SE===void 0)SE=dK("canvas");SE.width=Q.width,SE.height=Q.height;let J=SE.getContext("2d");if(Q instanceof ImageData)J.putImageData(Q,0,0);else J.drawImage(Q,0,0,Q.width,Q.height);$=SE}if($.width>2048||$.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",Q),$.toDataURL("image/jpeg",0.6);else return $.toDataURL("image/png")}static sRGBToLinear(Q){if(typeof HTMLImageElement<"u"&&Q instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Q instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Q instanceof ImageBitmap){let $=dK("canvas");$.width=Q.width,$.height=Q.height;let J=$.getContext("2d");J.drawImage(Q,0,0,Q.width,Q.height);let E=J.getImageData(0,0,Q.width,Q.height),Z=E.data;for(let K=0;K<Z.length;K++)Z[K]=fQ(Z[K]/255)*255;return J.putImageData(E,0,0),$}else if(Q.data){let $=Q.data.slice(0);for(let J=0;J<$.length;J++)if($ instanceof Uint8Array||$ instanceof Uint8ClampedArray)$[J]=Math.floor(fQ($[J]/255)*255);else $[J]=fQ($[J]);return{data:$,width:Q.width,height:Q.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),Q}}var h3=0;class b5{constructor(Q=null){this.isSource=!0,Object.defineProperty(this,"id",{value:h3++}),this.uuid=TQ(),this.data=Q,this.dataReady=!0,this.version=0}set needsUpdate(Q){if(Q===!0)this.version++}toJSON(Q){let $=Q===void 0||typeof Q==="string";if(!$&&Q.images[this.uuid]!==void 0)return Q.images[this.uuid];let J={uuid:this.uuid,url:""},E=this.data;if(E!==null){let Z;if(Array.isArray(E)){Z=[];for(let K=0,U=E.length;K<U;K++)if(E[K].isDataTexture)Z.push(CG(E[K].image));else Z.push(CG(E[K]))}else Z=CG(E);J.url=Z}if(!$)Q.images[this.uuid]=J;return J}}function CG(Q){if(typeof HTMLImageElement<"u"&&Q instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Q instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Q instanceof ImageBitmap)return hO.getDataURL(Q);else if(Q.data)return{data:Array.from(Q.data),width:Q.width,height:Q.height,type:Q.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var u3=0;class H9 extends S${constructor(Q=H9.DEFAULT_IMAGE,$=H9.DEFAULT_MAPPING,J=1001,E=1001,Z=1006,K=1008,U=1023,W=1009,H=H9.DEFAULT_ANISOTROPY,X=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:u3++}),this.uuid=TQ(),this.name="",this.source=new b5(Q),this.mipmaps=[],this.mapping=$,this.channel=0,this.wrapS=J,this.wrapT=E,this.magFilter=Z,this.minFilter=K,this.anisotropy=H,this.format=U,this.internalFormat=null,this.type=W,this.offset=new d0(0,0),this.repeat=new d0(1,1),this.center=new d0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Q8,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=X,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(Q=null){this.source.data=Q}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(Q){return this.name=Q.name,this.source=Q.source,this.mipmaps=Q.mipmaps.slice(0),this.mapping=Q.mapping,this.channel=Q.channel,this.wrapS=Q.wrapS,this.wrapT=Q.wrapT,this.magFilter=Q.magFilter,this.minFilter=Q.minFilter,this.anisotropy=Q.anisotropy,this.format=Q.format,this.internalFormat=Q.internalFormat,this.type=Q.type,this.offset.copy(Q.offset),this.repeat.copy(Q.repeat),this.center.copy(Q.center),this.rotation=Q.rotation,this.matrixAutoUpdate=Q.matrixAutoUpdate,this.matrix.copy(Q.matrix),this.generateMipmaps=Q.generateMipmaps,this.premultiplyAlpha=Q.premultiplyAlpha,this.flipY=Q.flipY,this.unpackAlignment=Q.unpackAlignment,this.colorSpace=Q.colorSpace,this.userData=JSON.parse(JSON.stringify(Q.userData)),this.needsUpdate=!0,this}toJSON(Q){let $=Q===void 0||typeof Q==="string";if(!$&&Q.textures[this.uuid]!==void 0)return Q.textures[this.uuid];let J={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(Q).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)J.userData=this.userData;if(!$)Q.textures[this.uuid]=J;return J}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(Q){if(this.mapping!==300)return Q;if(Q.applyMatrix3(this.matrix),Q.x<0||Q.x>1)switch(this.wrapS){case 1000:Q.x=Q.x-Math.floor(Q.x);break;case 1001:Q.x=Q.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(Q.x)%2)===1)Q.x=Math.ceil(Q.x)-Q.x;else Q.x=Q.x-Math.floor(Q.x);break}if(Q.y<0||Q.y>1)switch(this.wrapT){case 1000:Q.y=Q.y-Math.floor(Q.y);break;case 1001:Q.y=Q.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(Q.y)%2)===1)Q.y=Math.ceil(Q.y)-Q.y;else Q.y=Q.y-Math.floor(Q.y);break}if(this.flipY)Q.y=1-Q.y;return Q}set needsUpdate(Q){if(Q===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(Q){if(Q===!0)this.pmremVersion++}}H9.DEFAULT_IMAGE=null;H9.DEFAULT_MAPPING=300;H9.DEFAULT_ANISOTROPY=1;class g8{constructor(Q=0,$=0,J=0,E=1){g8.prototype.isVector4=!0,this.x=Q,this.y=$,this.z=J,this.w=E}get width(){return this.z}set width(Q){this.z=Q}get height(){return this.w}set height(Q){this.w=Q}set(Q,$,J,E){return this.x=Q,this.y=$,this.z=J,this.w=E,this}setScalar(Q){return this.x=Q,this.y=Q,this.z=Q,this.w=Q,this}setX(Q){return this.x=Q,this}setY(Q){return this.y=Q,this}setZ(Q){return this.z=Q,this}setW(Q){return this.w=Q,this}setComponent(Q,$){switch(Q){case 0:this.x=$;break;case 1:this.y=$;break;case 2:this.z=$;break;case 3:this.w=$;break;default:throw Error("index is out of range: "+Q)}return this}getComponent(Q){switch(Q){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+Q)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(Q){return this.x=Q.x,this.y=Q.y,this.z=Q.z,this.w=Q.w!==void 0?Q.w:1,this}add(Q){return this.x+=Q.x,this.y+=Q.y,this.z+=Q.z,this.w+=Q.w,this}addScalar(Q){return this.x+=Q,this.y+=Q,this.z+=Q,this.w+=Q,this}addVectors(Q,$){return this.x=Q.x+$.x,this.y=Q.y+$.y,this.z=Q.z+$.z,this.w=Q.w+$.w,this}addScaledVector(Q,$){return this.x+=Q.x*$,this.y+=Q.y*$,this.z+=Q.z*$,this.w+=Q.w*$,this}sub(Q){return this.x-=Q.x,this.y-=Q.y,this.z-=Q.z,this.w-=Q.w,this}subScalar(Q){return this.x-=Q,this.y-=Q,this.z-=Q,this.w-=Q,this}subVectors(Q,$){return this.x=Q.x-$.x,this.y=Q.y-$.y,this.z=Q.z-$.z,this.w=Q.w-$.w,this}multiply(Q){return this.x*=Q.x,this.y*=Q.y,this.z*=Q.z,this.w*=Q.w,this}multiplyScalar(Q){return this.x*=Q,this.y*=Q,this.z*=Q,this.w*=Q,this}applyMatrix4(Q){let $=this.x,J=this.y,E=this.z,Z=this.w,K=Q.elements;return this.x=K[0]*$+K[4]*J+K[8]*E+K[12]*Z,this.y=K[1]*$+K[5]*J+K[9]*E+K[13]*Z,this.z=K[2]*$+K[6]*J+K[10]*E+K[14]*Z,this.w=K[3]*$+K[7]*J+K[11]*E+K[15]*Z,this}divide(Q){return this.x/=Q.x,this.y/=Q.y,this.z/=Q.z,this.w/=Q.w,this}divideScalar(Q){return this.multiplyScalar(1/Q)}setAxisAngleFromQuaternion(Q){this.w=2*Math.acos(Q.w);let $=Math.sqrt(1-Q.w*Q.w);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=Q.x/$,this.y=Q.y/$,this.z=Q.z/$;return this}setAxisAngleFromRotationMatrix(Q){let $,J,E,Z,K=0.01,U=0.1,W=Q.elements,H=W[0],X=W[4],N=W[8],O=W[1],G=W[5],q=W[9],V=W[2],_=W[6],M=W[10];if(Math.abs(X-O)<0.01&&Math.abs(N-V)<0.01&&Math.abs(q-_)<0.01){if(Math.abs(X+O)<0.1&&Math.abs(N+V)<0.1&&Math.abs(q+_)<0.1&&Math.abs(H+G+M-3)<0.1)return this.set(1,0,0,0),this;$=Math.PI;let F=(H+1)/2,D=(G+1)/2,z=(M+1)/2,h=(X+O)/4,v=(N+V)/4,j=(q+_)/4;if(F>D&&F>z)if(F<0.01)J=0,E=0.707106781,Z=0.707106781;else J=Math.sqrt(F),E=h/J,Z=v/J;else if(D>z)if(D<0.01)J=0.707106781,E=0,Z=0.707106781;else E=Math.sqrt(D),J=h/E,Z=j/E;else if(z<0.01)J=0.707106781,E=0.707106781,Z=0;else Z=Math.sqrt(z),J=v/Z,E=j/Z;return this.set(J,E,Z,$),this}let Y=Math.sqrt((_-q)*(_-q)+(N-V)*(N-V)+(O-X)*(O-X));if(Math.abs(Y)<0.001)Y=1;return this.x=(_-q)/Y,this.y=(N-V)/Y,this.z=(O-X)/Y,this.w=Math.acos((H+G+M-1)/2),this}setFromMatrixPosition(Q){let $=Q.elements;return this.x=$[12],this.y=$[13],this.z=$[14],this.w=$[15],this}min(Q){return this.x=Math.min(this.x,Q.x),this.y=Math.min(this.y,Q.y),this.z=Math.min(this.z,Q.z),this.w=Math.min(this.w,Q.w),this}max(Q){return this.x=Math.max(this.x,Q.x),this.y=Math.max(this.y,Q.y),this.z=Math.max(this.z,Q.z),this.w=Math.max(this.w,Q.w),this}clamp(Q,$){return this.x=D8(this.x,Q.x,$.x),this.y=D8(this.y,Q.y,$.y),this.z=D8(this.z,Q.z,$.z),this.w=D8(this.w,Q.w,$.w),this}clampScalar(Q,$){return this.x=D8(this.x,Q,$),this.y=D8(this.y,Q,$),this.z=D8(this.z,Q,$),this.w=D8(this.w,Q,$),this}clampLength(Q,$){let J=this.length();return this.divideScalar(J||1).multiplyScalar(D8(J,Q,$))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(Q){return this.x*Q.x+this.y*Q.y+this.z*Q.z+this.w*Q.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(Q){return this.normalize().multiplyScalar(Q)}lerp(Q,$){return this.x+=(Q.x-this.x)*$,this.y+=(Q.y-this.y)*$,this.z+=(Q.z-this.z)*$,this.w+=(Q.w-this.w)*$,this}lerpVectors(Q,$,J){return this.x=Q.x+($.x-Q.x)*J,this.y=Q.y+($.y-Q.y)*J,this.z=Q.z+($.z-Q.z)*J,this.w=Q.w+($.w-Q.w)*J,this}equals(Q){return Q.x===this.x&&Q.y===this.y&&Q.z===this.z&&Q.w===this.w}fromArray(Q,$=0){return this.x=Q[$],this.y=Q[$+1],this.z=Q[$+2],this.w=Q[$+3],this}toArray(Q=[],$=0){return Q[$]=this.x,Q[$+1]=this.y,Q[$+2]=this.z,Q[$+3]=this.w,Q}fromBufferAttribute(Q,$){return this.x=Q.getX($),this.y=Q.getY($),this.z=Q.getZ($),this.w=Q.getW($),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class uO extends S${constructor(Q=1,$=1,J={}){super();this.isRenderTarget=!0,this.width=Q,this.height=$,this.depth=1,this.scissor=new g8(0,0,Q,$),this.scissorTest=!1,this.viewport=new g8(0,0,Q,$);let E={width:Q,height:$,depth:1};J=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},J);let Z=new H9(E,J.mapping,J.wrapS,J.wrapT,J.magFilter,J.minFilter,J.format,J.type,J.anisotropy,J.colorSpace);Z.flipY=!1,Z.generateMipmaps=J.generateMipmaps,Z.internalFormat=J.internalFormat,this.textures=[];let K=J.count;for(let U=0;U<K;U++)this.textures[U]=Z.clone(),this.textures[U].isRenderTargetTexture=!0;this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.depthTexture=J.depthTexture,this.samples=J.samples}get texture(){return this.textures[0]}set texture(Q){this.textures[0]=Q}setSize(Q,$,J=1){if(this.width!==Q||this.height!==$||this.depth!==J){this.width=Q,this.height=$,this.depth=J;for(let E=0,Z=this.textures.length;E<Z;E++)this.textures[E].image.width=Q,this.textures[E].image.height=$,this.textures[E].image.depth=J;this.dispose()}this.viewport.set(0,0,Q,$),this.scissor.set(0,0,Q,$)}clone(){return new this.constructor().copy(this)}copy(Q){this.width=Q.width,this.height=Q.height,this.depth=Q.depth,this.scissor.copy(Q.scissor),this.scissorTest=Q.scissorTest,this.viewport.copy(Q.viewport),this.textures.length=0;for(let J=0,E=Q.textures.length;J<E;J++)this.textures[J]=Q.textures[J].clone(),this.textures[J].isRenderTargetTexture=!0;let $=Object.assign({},Q.texture.image);if(this.texture.source=new b5($),this.depthBuffer=Q.depthBuffer,this.stencilBuffer=Q.stencilBuffer,this.resolveDepthBuffer=Q.resolveDepthBuffer,this.resolveStencilBuffer=Q.resolveStencilBuffer,Q.depthTexture!==null)this.depthTexture=Q.depthTexture.clone();return this.samples=Q.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class l7 extends uO{constructor(Q=1,$=1,J={}){super(Q,$,J);this.isWebGLRenderTarget=!0}}class g5 extends H9{constructor(Q=null,$=1,J=1,E=1){super(null);this.isDataArrayTexture=!0,this.image={data:Q,width:$,height:J,depth:E},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(Q){this.layerUpdates.add(Q)}clearLayerUpdates(){this.layerUpdates.clear()}}class xO extends H9{constructor(Q=null,$=1,J=1,E=1){super(null);this.isData3DTexture=!0,this.image={data:Q,width:$,height:J,depth:E},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class b7{constructor(Q=0,$=0,J=0,E=1){this.isQuaternion=!0,this._x=Q,this._y=$,this._z=J,this._w=E}static slerpFlat(Q,$,J,E,Z,K,U){let W=J[E+0],H=J[E+1],X=J[E+2],N=J[E+3],O=Z[K+0],G=Z[K+1],q=Z[K+2],V=Z[K+3];if(U===0){Q[$+0]=W,Q[$+1]=H,Q[$+2]=X,Q[$+3]=N;return}if(U===1){Q[$+0]=O,Q[$+1]=G,Q[$+2]=q,Q[$+3]=V;return}if(N!==V||W!==O||H!==G||X!==q){let _=1-U,M=W*O+H*G+X*q+N*V,Y=M>=0?1:-1,F=1-M*M;if(F>Number.EPSILON){let z=Math.sqrt(F),h=Math.atan2(z,M*Y);_=Math.sin(_*h)/z,U=Math.sin(U*h)/z}let D=U*Y;if(W=W*_+O*D,H=H*_+G*D,X=X*_+q*D,N=N*_+V*D,_===1-U){let z=1/Math.sqrt(W*W+H*H+X*X+N*N);W*=z,H*=z,X*=z,N*=z}}Q[$]=W,Q[$+1]=H,Q[$+2]=X,Q[$+3]=N}static multiplyQuaternionsFlat(Q,$,J,E,Z,K){let U=J[E],W=J[E+1],H=J[E+2],X=J[E+3],N=Z[K],O=Z[K+1],G=Z[K+2],q=Z[K+3];return Q[$]=U*q+X*N+W*G-H*O,Q[$+1]=W*q+X*O+H*N-U*G,Q[$+2]=H*q+X*G+U*O-W*N,Q[$+3]=X*q-U*N-W*O-H*G,Q}get x(){return this._x}set x(Q){this._x=Q,this._onChangeCallback()}get y(){return this._y}set y(Q){this._y=Q,this._onChangeCallback()}get z(){return this._z}set z(Q){this._z=Q,this._onChangeCallback()}get w(){return this._w}set w(Q){this._w=Q,this._onChangeCallback()}set(Q,$,J,E){return this._x=Q,this._y=$,this._z=J,this._w=E,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(Q){return this._x=Q.x,this._y=Q.y,this._z=Q.z,this._w=Q.w,this._onChangeCallback(),this}setFromEuler(Q,$=!0){let{_x:J,_y:E,_z:Z,_order:K}=Q,U=Math.cos,W=Math.sin,H=U(J/2),X=U(E/2),N=U(Z/2),O=W(J/2),G=W(E/2),q=W(Z/2);switch(K){case"XYZ":this._x=O*X*N+H*G*q,this._y=H*G*N-O*X*q,this._z=H*X*q+O*G*N,this._w=H*X*N-O*G*q;break;case"YXZ":this._x=O*X*N+H*G*q,this._y=H*G*N-O*X*q,this._z=H*X*q-O*G*N,this._w=H*X*N+O*G*q;break;case"ZXY":this._x=O*X*N-H*G*q,this._y=H*G*N+O*X*q,this._z=H*X*q+O*G*N,this._w=H*X*N-O*G*q;break;case"ZYX":this._x=O*X*N-H*G*q,this._y=H*G*N+O*X*q,this._z=H*X*q-O*G*N,this._w=H*X*N+O*G*q;break;case"YZX":this._x=O*X*N+H*G*q,this._y=H*G*N+O*X*q,this._z=H*X*q-O*G*N,this._w=H*X*N-O*G*q;break;case"XZY":this._x=O*X*N-H*G*q,this._y=H*G*N-O*X*q,this._z=H*X*q+O*G*N,this._w=H*X*N+O*G*q;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+K)}if($===!0)this._onChangeCallback();return this}setFromAxisAngle(Q,$){let J=$/2,E=Math.sin(J);return this._x=Q.x*E,this._y=Q.y*E,this._z=Q.z*E,this._w=Math.cos(J),this._onChangeCallback(),this}setFromRotationMatrix(Q){let $=Q.elements,J=$[0],E=$[4],Z=$[8],K=$[1],U=$[5],W=$[9],H=$[2],X=$[6],N=$[10],O=J+U+N;if(O>0){let G=0.5/Math.sqrt(O+1);this._w=0.25/G,this._x=(X-W)*G,this._y=(Z-H)*G,this._z=(K-E)*G}else if(J>U&&J>N){let G=2*Math.sqrt(1+J-U-N);this._w=(X-W)/G,this._x=0.25*G,this._y=(E+K)/G,this._z=(Z+H)/G}else if(U>N){let G=2*Math.sqrt(1+U-J-N);this._w=(Z-H)/G,this._x=(E+K)/G,this._y=0.25*G,this._z=(W+X)/G}else{let G=2*Math.sqrt(1+N-J-U);this._w=(K-E)/G,this._x=(Z+H)/G,this._y=(W+X)/G,this._z=0.25*G}return this._onChangeCallback(),this}setFromUnitVectors(Q,$){let J=Q.dot($)+1;if(J<Number.EPSILON)if(J=0,Math.abs(Q.x)>Math.abs(Q.z))this._x=-Q.y,this._y=Q.x,this._z=0,this._w=J;else this._x=0,this._y=-Q.z,this._z=Q.y,this._w=J;else this._x=Q.y*$.z-Q.z*$.y,this._y=Q.z*$.x-Q.x*$.z,this._z=Q.x*$.y-Q.y*$.x,this._w=J;return this.normalize()}angleTo(Q){return 2*Math.acos(Math.abs(D8(this.dot(Q),-1,1)))}rotateTowards(Q,$){let J=this.angleTo(Q);if(J===0)return this;let E=Math.min(1,$/J);return this.slerp(Q,E),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(Q){return this._x*Q._x+this._y*Q._y+this._z*Q._z+this._w*Q._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let Q=this.length();if(Q===0)this._x=0,this._y=0,this._z=0,this._w=1;else Q=1/Q,this._x=this._x*Q,this._y=this._y*Q,this._z=this._z*Q,this._w=this._w*Q;return this._onChangeCallback(),this}multiply(Q){return this.multiplyQuaternions(this,Q)}premultiply(Q){return this.multiplyQuaternions(Q,this)}multiplyQuaternions(Q,$){let{_x:J,_y:E,_z:Z,_w:K}=Q,U=$._x,W=$._y,H=$._z,X=$._w;return this._x=J*X+K*U+E*H-Z*W,this._y=E*X+K*W+Z*U-J*H,this._z=Z*X+K*H+J*W-E*U,this._w=K*X-J*U-E*W-Z*H,this._onChangeCallback(),this}slerp(Q,$){if($===0)return this;if($===1)return this.copy(Q);let J=this._x,E=this._y,Z=this._z,K=this._w,U=K*Q._w+J*Q._x+E*Q._y+Z*Q._z;if(U<0)this._w=-Q._w,this._x=-Q._x,this._y=-Q._y,this._z=-Q._z,U=-U;else this.copy(Q);if(U>=1)return this._w=K,this._x=J,this._y=E,this._z=Z,this;let W=1-U*U;if(W<=Number.EPSILON){let G=1-$;return this._w=G*K+$*this._w,this._x=G*J+$*this._x,this._y=G*E+$*this._y,this._z=G*Z+$*this._z,this.normalize(),this}let H=Math.sqrt(W),X=Math.atan2(H,U),N=Math.sin((1-$)*X)/H,O=Math.sin($*X)/H;return this._w=K*N+this._w*O,this._x=J*N+this._x*O,this._y=E*N+this._y*O,this._z=Z*N+this._z*O,this._onChangeCallback(),this}slerpQuaternions(Q,$,J){return this.copy(Q).slerp($,J)}random(){let Q=2*Math.PI*Math.random(),$=2*Math.PI*Math.random(),J=Math.random(),E=Math.sqrt(1-J),Z=Math.sqrt(J);return this.set(E*Math.sin(Q),E*Math.cos(Q),Z*Math.sin($),Z*Math.cos($))}equals(Q){return Q._x===this._x&&Q._y===this._y&&Q._z===this._z&&Q._w===this._w}fromArray(Q,$=0){return this._x=Q[$],this._y=Q[$+1],this._z=Q[$+2],this._w=Q[$+3],this._onChangeCallback(),this}toArray(Q=[],$=0){return Q[$]=this._x,Q[$+1]=this._y,Q[$+2]=this._z,Q[$+3]=this._w,Q}fromBufferAttribute(Q,$){return this._x=Q.getX($),this._y=Q.getY($),this._z=Q.getZ($),this._w=Q.getW($),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(Q){return this._onChangeCallback=Q,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class T{constructor(Q=0,$=0,J=0){T.prototype.isVector3=!0,this.x=Q,this.y=$,this.z=J}set(Q,$,J){if(J===void 0)J=this.z;return this.x=Q,this.y=$,this.z=J,this}setScalar(Q){return this.x=Q,this.y=Q,this.z=Q,this}setX(Q){return this.x=Q,this}setY(Q){return this.y=Q,this}setZ(Q){return this.z=Q,this}setComponent(Q,$){switch(Q){case 0:this.x=$;break;case 1:this.y=$;break;case 2:this.z=$;break;default:throw Error("index is out of range: "+Q)}return this}getComponent(Q){switch(Q){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+Q)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(Q){return this.x=Q.x,this.y=Q.y,this.z=Q.z,this}add(Q){return this.x+=Q.x,this.y+=Q.y,this.z+=Q.z,this}addScalar(Q){return this.x+=Q,this.y+=Q,this.z+=Q,this}addVectors(Q,$){return this.x=Q.x+$.x,this.y=Q.y+$.y,this.z=Q.z+$.z,this}addScaledVector(Q,$){return this.x+=Q.x*$,this.y+=Q.y*$,this.z+=Q.z*$,this}sub(Q){return this.x-=Q.x,this.y-=Q.y,this.z-=Q.z,this}subScalar(Q){return this.x-=Q,this.y-=Q,this.z-=Q,this}subVectors(Q,$){return this.x=Q.x-$.x,this.y=Q.y-$.y,this.z=Q.z-$.z,this}multiply(Q){return this.x*=Q.x,this.y*=Q.y,this.z*=Q.z,this}multiplyScalar(Q){return this.x*=Q,this.y*=Q,this.z*=Q,this}multiplyVectors(Q,$){return this.x=Q.x*$.x,this.y=Q.y*$.y,this.z=Q.z*$.z,this}applyEuler(Q){return this.applyQuaternion(dF.setFromEuler(Q))}applyAxisAngle(Q,$){return this.applyQuaternion(dF.setFromAxisAngle(Q,$))}applyMatrix3(Q){let $=this.x,J=this.y,E=this.z,Z=Q.elements;return this.x=Z[0]*$+Z[3]*J+Z[6]*E,this.y=Z[1]*$+Z[4]*J+Z[7]*E,this.z=Z[2]*$+Z[5]*J+Z[8]*E,this}applyNormalMatrix(Q){return this.applyMatrix3(Q).normalize()}applyMatrix4(Q){let $=this.x,J=this.y,E=this.z,Z=Q.elements,K=1/(Z[3]*$+Z[7]*J+Z[11]*E+Z[15]);return this.x=(Z[0]*$+Z[4]*J+Z[8]*E+Z[12])*K,this.y=(Z[1]*$+Z[5]*J+Z[9]*E+Z[13])*K,this.z=(Z[2]*$+Z[6]*J+Z[10]*E+Z[14])*K,this}applyQuaternion(Q){let $=this.x,J=this.y,E=this.z,Z=Q.x,K=Q.y,U=Q.z,W=Q.w,H=2*(K*E-U*J),X=2*(U*$-Z*E),N=2*(Z*J-K*$);return this.x=$+W*H+K*N-U*X,this.y=J+W*X+U*H-Z*N,this.z=E+W*N+Z*X-K*H,this}project(Q){return this.applyMatrix4(Q.matrixWorldInverse).applyMatrix4(Q.projectionMatrix)}unproject(Q){return this.applyMatrix4(Q.projectionMatrixInverse).applyMatrix4(Q.matrixWorld)}transformDirection(Q){let $=this.x,J=this.y,E=this.z,Z=Q.elements;return this.x=Z[0]*$+Z[4]*J+Z[8]*E,this.y=Z[1]*$+Z[5]*J+Z[9]*E,this.z=Z[2]*$+Z[6]*J+Z[10]*E,this.normalize()}divide(Q){return this.x/=Q.x,this.y/=Q.y,this.z/=Q.z,this}divideScalar(Q){return this.multiplyScalar(1/Q)}min(Q){return this.x=Math.min(this.x,Q.x),this.y=Math.min(this.y,Q.y),this.z=Math.min(this.z,Q.z),this}max(Q){return this.x=Math.max(this.x,Q.x),this.y=Math.max(this.y,Q.y),this.z=Math.max(this.z,Q.z),this}clamp(Q,$){return this.x=D8(this.x,Q.x,$.x),this.y=D8(this.y,Q.y,$.y),this.z=D8(this.z,Q.z,$.z),this}clampScalar(Q,$){return this.x=D8(this.x,Q,$),this.y=D8(this.y,Q,$),this.z=D8(this.z,Q,$),this}clampLength(Q,$){let J=this.length();return this.divideScalar(J||1).multiplyScalar(D8(J,Q,$))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(Q){return this.x*Q.x+this.y*Q.y+this.z*Q.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(Q){return this.normalize().multiplyScalar(Q)}lerp(Q,$){return this.x+=(Q.x-this.x)*$,this.y+=(Q.y-this.y)*$,this.z+=(Q.z-this.z)*$,this}lerpVectors(Q,$,J){return this.x=Q.x+($.x-Q.x)*J,this.y=Q.y+($.y-Q.y)*J,this.z=Q.z+($.z-Q.z)*J,this}cross(Q){return this.crossVectors(this,Q)}crossVectors(Q,$){let{x:J,y:E,z:Z}=Q,K=$.x,U=$.y,W=$.z;return this.x=E*W-Z*U,this.y=Z*K-J*W,this.z=J*U-E*K,this}projectOnVector(Q){let $=Q.lengthSq();if($===0)return this.set(0,0,0);let J=Q.dot(this)/$;return this.copy(Q).multiplyScalar(J)}projectOnPlane(Q){return LG.copy(this).projectOnVector(Q),this.sub(LG)}reflect(Q){return this.sub(LG.copy(Q).multiplyScalar(2*this.dot(Q)))}angleTo(Q){let $=Math.sqrt(this.lengthSq()*Q.lengthSq());if($===0)return Math.PI/2;let J=this.dot(Q)/$;return Math.acos(D8(J,-1,1))}distanceTo(Q){return Math.sqrt(this.distanceToSquared(Q))}distanceToSquared(Q){let $=this.x-Q.x,J=this.y-Q.y,E=this.z-Q.z;return $*$+J*J+E*E}manhattanDistanceTo(Q){return Math.abs(this.x-Q.x)+Math.abs(this.y-Q.y)+Math.abs(this.z-Q.z)}setFromSpherical(Q){return this.setFromSphericalCoords(Q.radius,Q.phi,Q.theta)}setFromSphericalCoords(Q,$,J){let E=Math.sin($)*Q;return this.x=E*Math.sin(J),this.y=Math.cos($)*Q,this.z=E*Math.cos(J),this}setFromCylindrical(Q){return this.setFromCylindricalCoords(Q.radius,Q.theta,Q.y)}setFromCylindricalCoords(Q,$,J){return this.x=Q*Math.sin($),this.y=J,this.z=Q*Math.cos($),this}setFromMatrixPosition(Q){let $=Q.elements;return this.x=$[12],this.y=$[13],this.z=$[14],this}setFromMatrixScale(Q){let $=this.setFromMatrixColumn(Q,0).length(),J=this.setFromMatrixColumn(Q,1).length(),E=this.setFromMatrixColumn(Q,2).length();return this.x=$,this.y=J,this.z=E,this}setFromMatrixColumn(Q,$){return this.fromArray(Q.elements,$*4)}setFromMatrix3Column(Q,$){return this.fromArray(Q.elements,$*3)}setFromEuler(Q){return this.x=Q._x,this.y=Q._y,this.z=Q._z,this}setFromColor(Q){return this.x=Q.r,this.y=Q.g,this.z=Q.b,this}equals(Q){return Q.x===this.x&&Q.y===this.y&&Q.z===this.z}fromArray(Q,$=0){return this.x=Q[$],this.y=Q[$+1],this.z=Q[$+2],this}toArray(Q=[],$=0){return Q[$]=this.x,Q[$+1]=this.y,Q[$+2]=this.z,Q}fromBufferAttribute(Q,$){return this.x=Q.getX($),this.y=Q.getY($),this.z=Q.getZ($),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let Q=Math.random()*Math.PI*2,$=Math.random()*2-1,J=Math.sqrt(1-$*$);return this.x=J*Math.cos(Q),this.y=$,this.z=J*Math.sin(Q),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var LG=new T,dF=new b7;class jQ{constructor(Q=new T(1/0,1/0,1/0),$=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=Q,this.max=$}set(Q,$){return this.min.copy(Q),this.max.copy($),this}setFromArray(Q){this.makeEmpty();for(let $=0,J=Q.length;$<J;$+=3)this.expandByPoint(h7.fromArray(Q,$));return this}setFromBufferAttribute(Q){this.makeEmpty();for(let $=0,J=Q.count;$<J;$++)this.expandByPoint(h7.fromBufferAttribute(Q,$));return this}setFromPoints(Q){this.makeEmpty();for(let $=0,J=Q.length;$<J;$++)this.expandByPoint(Q[$]);return this}setFromCenterAndSize(Q,$){let J=h7.copy($).multiplyScalar(0.5);return this.min.copy(Q).sub(J),this.max.copy(Q).add(J),this}setFromObject(Q,$=!1){return this.makeEmpty(),this.expandByObject(Q,$)}clone(){return new this.constructor().copy(this)}copy(Q){return this.min.copy(Q.min),this.max.copy(Q.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(Q){return this.isEmpty()?Q.set(0,0,0):Q.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(Q){return this.isEmpty()?Q.set(0,0,0):Q.subVectors(this.max,this.min)}expandByPoint(Q){return this.min.min(Q),this.max.max(Q),this}expandByVector(Q){return this.min.sub(Q),this.max.add(Q),this}expandByScalar(Q){return this.min.addScalar(-Q),this.max.addScalar(Q),this}expandByObject(Q,$=!1){Q.updateWorldMatrix(!1,!1);let J=Q.geometry;if(J!==void 0){let Z=J.getAttribute("position");if($===!0&&Z!==void 0&&Q.isInstancedMesh!==!0)for(let K=0,U=Z.count;K<U;K++){if(Q.isMesh===!0)Q.getVertexPosition(K,h7);else h7.fromBufferAttribute(Z,K);h7.applyMatrix4(Q.matrixWorld),this.expandByPoint(h7)}else{if(Q.boundingBox!==void 0){if(Q.boundingBox===null)Q.computeBoundingBox();iH.copy(Q.boundingBox)}else{if(J.boundingBox===null)J.computeBoundingBox();iH.copy(J.boundingBox)}iH.applyMatrix4(Q.matrixWorld),this.union(iH)}}let E=Q.children;for(let Z=0,K=E.length;Z<K;Z++)this.expandByObject(E[Z],$);return this}containsPoint(Q){return Q.x>=this.min.x&&Q.x<=this.max.x&&Q.y>=this.min.y&&Q.y<=this.max.y&&Q.z>=this.min.z&&Q.z<=this.max.z}containsBox(Q){return this.min.x<=Q.min.x&&Q.max.x<=this.max.x&&this.min.y<=Q.min.y&&Q.max.y<=this.max.y&&this.min.z<=Q.min.z&&Q.max.z<=this.max.z}getParameter(Q,$){return $.set((Q.x-this.min.x)/(this.max.x-this.min.x),(Q.y-this.min.y)/(this.max.y-this.min.y),(Q.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(Q){return Q.max.x>=this.min.x&&Q.min.x<=this.max.x&&Q.max.y>=this.min.y&&Q.min.y<=this.max.y&&Q.max.z>=this.min.z&&Q.min.z<=this.max.z}intersectsSphere(Q){return this.clampPoint(Q.center,h7),h7.distanceToSquared(Q.center)<=Q.radius*Q.radius}intersectsPlane(Q){let $,J;if(Q.normal.x>0)$=Q.normal.x*this.min.x,J=Q.normal.x*this.max.x;else $=Q.normal.x*this.max.x,J=Q.normal.x*this.min.x;if(Q.normal.y>0)$+=Q.normal.y*this.min.y,J+=Q.normal.y*this.max.y;else $+=Q.normal.y*this.max.y,J+=Q.normal.y*this.min.y;if(Q.normal.z>0)$+=Q.normal.z*this.min.z,J+=Q.normal.z*this.max.z;else $+=Q.normal.z*this.max.z,J+=Q.normal.z*this.min.z;return $<=-Q.constant&&J>=-Q.constant}intersectsTriangle(Q){if(this.isEmpty())return!1;this.getCenter(fK),oH.subVectors(this.max,fK),TE.subVectors(Q.a,fK),fE.subVectors(Q.b,fK),vE.subVectors(Q.c,fK),B$.subVectors(fE,TE),C$.subVectors(vE,fE),OJ.subVectors(TE,vE);let $=[0,-B$.z,B$.y,0,-C$.z,C$.y,0,-OJ.z,OJ.y,B$.z,0,-B$.x,C$.z,0,-C$.x,OJ.z,0,-OJ.x,-B$.y,B$.x,0,-C$.y,C$.x,0,-OJ.y,OJ.x,0];if(!RG($,TE,fE,vE,oH))return!1;if($=[1,0,0,0,1,0,0,0,1],!RG($,TE,fE,vE,oH))return!1;return sH.crossVectors(B$,C$),$=[sH.x,sH.y,sH.z],RG($,TE,fE,vE,oH)}clampPoint(Q,$){return $.copy(Q).clamp(this.min,this.max)}distanceToPoint(Q){return this.clampPoint(Q,h7).distanceTo(Q)}getBoundingSphere(Q){if(this.isEmpty())Q.makeEmpty();else this.getCenter(Q.center),Q.radius=this.getSize(h7).length()*0.5;return Q}intersect(Q){if(this.min.max(Q.min),this.max.min(Q.max),this.isEmpty())this.makeEmpty();return this}union(Q){return this.min.min(Q.min),this.max.max(Q.max),this}applyMatrix4(Q){if(this.isEmpty())return this;return zQ[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(Q),zQ[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(Q),zQ[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(Q),zQ[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(Q),zQ[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(Q),zQ[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(Q),zQ[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(Q),zQ[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(Q),this.setFromPoints(zQ),this}translate(Q){return this.min.add(Q),this.max.add(Q),this}equals(Q){return Q.min.equals(this.min)&&Q.max.equals(this.max)}}var zQ=[new T,new T,new T,new T,new T,new T,new T,new T],h7=new T,iH=new jQ,TE=new T,fE=new T,vE=new T,B$=new T,C$=new T,OJ=new T,fK=new T,oH=new T,sH=new T,kJ=new T;function RG(Q,$,J,E,Z){for(let K=0,U=Q.length-3;K<=U;K+=3){kJ.fromArray(Q,K);let W=Z.x*Math.abs(kJ.x)+Z.y*Math.abs(kJ.y)+Z.z*Math.abs(kJ.z),H=$.dot(kJ),X=J.dot(kJ),N=E.dot(kJ);if(Math.max(-Math.max(H,X,N),Math.min(H,X,N))>W)return!1}return!0}var x3=new jQ,vK=new T,zG=new T;class T${constructor(Q=new T,$=-1){this.isSphere=!0,this.center=Q,this.radius=$}set(Q,$){return this.center.copy(Q),this.radius=$,this}setFromPoints(Q,$){let J=this.center;if($!==void 0)J.copy($);else x3.setFromPoints(Q).getCenter(J);let E=0;for(let Z=0,K=Q.length;Z<K;Z++)E=Math.max(E,J.distanceToSquared(Q[Z]));return this.radius=Math.sqrt(E),this}copy(Q){return this.center.copy(Q.center),this.radius=Q.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(Q){return Q.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(Q){return Q.distanceTo(this.center)-this.radius}intersectsSphere(Q){let $=this.radius+Q.radius;return Q.center.distanceToSquared(this.center)<=$*$}intersectsBox(Q){return Q.intersectsSphere(this)}intersectsPlane(Q){return Math.abs(Q.distanceToPoint(this.center))<=this.radius}clampPoint(Q,$){let J=this.center.distanceToSquared(Q);if($.copy(Q),J>this.radius*this.radius)$.sub(this.center).normalize(),$.multiplyScalar(this.radius).add(this.center);return $}getBoundingBox(Q){if(this.isEmpty())return Q.makeEmpty(),Q;return Q.set(this.center,this.center),Q.expandByScalar(this.radius),Q}applyMatrix4(Q){return this.center.applyMatrix4(Q),this.radius=this.radius*Q.getMaxScaleOnAxis(),this}translate(Q){return this.center.add(Q),this}expandByPoint(Q){if(this.isEmpty())return this.center.copy(Q),this.radius=0,this;vK.subVectors(Q,this.center);let $=vK.lengthSq();if($>this.radius*this.radius){let J=Math.sqrt($),E=(J-this.radius)*0.5;this.center.addScaledVector(vK,E/J),this.radius+=E}return this}union(Q){if(Q.isEmpty())return this;if(this.isEmpty())return this.copy(Q),this;if(this.center.equals(Q.center)===!0)this.radius=Math.max(this.radius,Q.radius);else zG.subVectors(Q.center,this.center).setLength(Q.radius),this.expandByPoint(vK.copy(Q.center).add(zG)),this.expandByPoint(vK.copy(Q.center).sub(zG));return this}equals(Q){return Q.center.equals(this.center)&&Q.radius===this.radius}clone(){return new this.constructor().copy(this)}}var IQ=new T,IG=new T,rH=new T,L$=new T,wG=new T,tH=new T,AG=new T;class p5{constructor(Q=new T,$=new T(0,0,-1)){this.origin=Q,this.direction=$}set(Q,$){return this.origin.copy(Q),this.direction.copy($),this}copy(Q){return this.origin.copy(Q.origin),this.direction.copy(Q.direction),this}at(Q,$){return $.copy(this.origin).addScaledVector(this.direction,Q)}lookAt(Q){return this.direction.copy(Q).sub(this.origin).normalize(),this}recast(Q){return this.origin.copy(this.at(Q,IQ)),this}closestPointToPoint(Q,$){$.subVectors(Q,this.origin);let J=$.dot(this.direction);if(J<0)return $.copy(this.origin);return $.copy(this.origin).addScaledVector(this.direction,J)}distanceToPoint(Q){return Math.sqrt(this.distanceSqToPoint(Q))}distanceSqToPoint(Q){let $=IQ.subVectors(Q,this.origin).dot(this.direction);if($<0)return this.origin.distanceToSquared(Q);return IQ.copy(this.origin).addScaledVector(this.direction,$),IQ.distanceToSquared(Q)}distanceSqToSegment(Q,$,J,E){IG.copy(Q).add($).multiplyScalar(0.5),rH.copy($).sub(Q).normalize(),L$.copy(this.origin).sub(IG);let Z=Q.distanceTo($)*0.5,K=-this.direction.dot(rH),U=L$.dot(this.direction),W=-L$.dot(rH),H=L$.lengthSq(),X=Math.abs(1-K*K),N,O,G,q;if(X>0)if(N=K*W-U,O=K*U-W,q=Z*X,N>=0)if(O>=-q)if(O<=q){let V=1/X;N*=V,O*=V,G=N*(N+K*O+2*U)+O*(K*N+O+2*W)+H}else O=Z,N=Math.max(0,-(K*O+U)),G=-N*N+O*(O+2*W)+H;else O=-Z,N=Math.max(0,-(K*O+U)),G=-N*N+O*(O+2*W)+H;else if(O<=-q)N=Math.max(0,-(-K*Z+U)),O=N>0?-Z:Math.min(Math.max(-Z,-W),Z),G=-N*N+O*(O+2*W)+H;else if(O<=q)N=0,O=Math.min(Math.max(-Z,-W),Z),G=O*(O+2*W)+H;else N=Math.max(0,-(K*Z+U)),O=N>0?Z:Math.min(Math.max(-Z,-W),Z),G=-N*N+O*(O+2*W)+H;else O=K>0?-Z:Z,N=Math.max(0,-(K*O+U)),G=-N*N+O*(O+2*W)+H;if(J)J.copy(this.origin).addScaledVector(this.direction,N);if(E)E.copy(IG).addScaledVector(rH,O);return G}intersectSphere(Q,$){IQ.subVectors(Q.center,this.origin);let J=IQ.dot(this.direction),E=IQ.dot(IQ)-J*J,Z=Q.radius*Q.radius;if(E>Z)return null;let K=Math.sqrt(Z-E),U=J-K,W=J+K;if(W<0)return null;if(U<0)return this.at(W,$);return this.at(U,$)}intersectsSphere(Q){return this.distanceSqToPoint(Q.center)<=Q.radius*Q.radius}distanceToPlane(Q){let $=Q.normal.dot(this.direction);if($===0){if(Q.distanceToPoint(this.origin)===0)return 0;return null}let J=-(this.origin.dot(Q.normal)+Q.constant)/$;return J>=0?J:null}intersectPlane(Q,$){let J=this.distanceToPlane(Q);if(J===null)return null;return this.at(J,$)}intersectsPlane(Q){let $=Q.distanceToPoint(this.origin);if($===0)return!0;if(Q.normal.dot(this.direction)*$<0)return!0;return!1}intersectBox(Q,$){let J,E,Z,K,U,W,H=1/this.direction.x,X=1/this.direction.y,N=1/this.direction.z,O=this.origin;if(H>=0)J=(Q.min.x-O.x)*H,E=(Q.max.x-O.x)*H;else J=(Q.max.x-O.x)*H,E=(Q.min.x-O.x)*H;if(X>=0)Z=(Q.min.y-O.y)*X,K=(Q.max.y-O.y)*X;else Z=(Q.max.y-O.y)*X,K=(Q.min.y-O.y)*X;if(J>K||Z>E)return null;if(Z>J||isNaN(J))J=Z;if(K<E||isNaN(E))E=K;if(N>=0)U=(Q.min.z-O.z)*N,W=(Q.max.z-O.z)*N;else U=(Q.max.z-O.z)*N,W=(Q.min.z-O.z)*N;if(J>W||U>E)return null;if(U>J||J!==J)J=U;if(W<E||E!==E)E=W;if(E<0)return null;return this.at(J>=0?J:E,$)}intersectsBox(Q){return this.intersectBox(Q,IQ)!==null}intersectTriangle(Q,$,J,E,Z){wG.subVectors($,Q),tH.subVectors(J,Q),AG.crossVectors(wG,tH);let K=this.direction.dot(AG),U;if(K>0){if(E)return null;U=1}else if(K<0)U=-1,K=-K;else return null;L$.subVectors(this.origin,Q);let W=U*this.direction.dot(tH.crossVectors(L$,tH));if(W<0)return null;let H=U*this.direction.dot(wG.cross(L$));if(H<0)return null;if(W+H>K)return null;let X=-U*L$.dot(AG);if(X<0)return null;return this.at(X/K,Z)}applyMatrix4(Q){return this.origin.applyMatrix4(Q),this.direction.transformDirection(Q),this}equals(Q){return Q.origin.equals(this.origin)&&Q.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class I8{constructor(Q,$,J,E,Z,K,U,W,H,X,N,O,G,q,V,_){if(I8.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],Q!==void 0)this.set(Q,$,J,E,Z,K,U,W,H,X,N,O,G,q,V,_)}set(Q,$,J,E,Z,K,U,W,H,X,N,O,G,q,V,_){let M=this.elements;return M[0]=Q,M[4]=$,M[8]=J,M[12]=E,M[1]=Z,M[5]=K,M[9]=U,M[13]=W,M[2]=H,M[6]=X,M[10]=N,M[14]=O,M[3]=G,M[7]=q,M[11]=V,M[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new I8().fromArray(this.elements)}copy(Q){let $=this.elements,J=Q.elements;return $[0]=J[0],$[1]=J[1],$[2]=J[2],$[3]=J[3],$[4]=J[4],$[5]=J[5],$[6]=J[6],$[7]=J[7],$[8]=J[8],$[9]=J[9],$[10]=J[10],$[11]=J[11],$[12]=J[12],$[13]=J[13],$[14]=J[14],$[15]=J[15],this}copyPosition(Q){let $=this.elements,J=Q.elements;return $[12]=J[12],$[13]=J[13],$[14]=J[14],this}setFromMatrix3(Q){let $=Q.elements;return this.set($[0],$[3],$[6],0,$[1],$[4],$[7],0,$[2],$[5],$[8],0,0,0,0,1),this}extractBasis(Q,$,J){return Q.setFromMatrixColumn(this,0),$.setFromMatrixColumn(this,1),J.setFromMatrixColumn(this,2),this}makeBasis(Q,$,J){return this.set(Q.x,$.x,J.x,0,Q.y,$.y,J.y,0,Q.z,$.z,J.z,0,0,0,0,1),this}extractRotation(Q){let $=this.elements,J=Q.elements,E=1/jE.setFromMatrixColumn(Q,0).length(),Z=1/jE.setFromMatrixColumn(Q,1).length(),K=1/jE.setFromMatrixColumn(Q,2).length();return $[0]=J[0]*E,$[1]=J[1]*E,$[2]=J[2]*E,$[3]=0,$[4]=J[4]*Z,$[5]=J[5]*Z,$[6]=J[6]*Z,$[7]=0,$[8]=J[8]*K,$[9]=J[9]*K,$[10]=J[10]*K,$[11]=0,$[12]=0,$[13]=0,$[14]=0,$[15]=1,this}makeRotationFromEuler(Q){let $=this.elements,J=Q.x,E=Q.y,Z=Q.z,K=Math.cos(J),U=Math.sin(J),W=Math.cos(E),H=Math.sin(E),X=Math.cos(Z),N=Math.sin(Z);if(Q.order==="XYZ"){let O=K*X,G=K*N,q=U*X,V=U*N;$[0]=W*X,$[4]=-W*N,$[8]=H,$[1]=G+q*H,$[5]=O-V*H,$[9]=-U*W,$[2]=V-O*H,$[6]=q+G*H,$[10]=K*W}else if(Q.order==="YXZ"){let O=W*X,G=W*N,q=H*X,V=H*N;$[0]=O+V*U,$[4]=q*U-G,$[8]=K*H,$[1]=K*N,$[5]=K*X,$[9]=-U,$[2]=G*U-q,$[6]=V+O*U,$[10]=K*W}else if(Q.order==="ZXY"){let O=W*X,G=W*N,q=H*X,V=H*N;$[0]=O-V*U,$[4]=-K*N,$[8]=q+G*U,$[1]=G+q*U,$[5]=K*X,$[9]=V-O*U,$[2]=-K*H,$[6]=U,$[10]=K*W}else if(Q.order==="ZYX"){let O=K*X,G=K*N,q=U*X,V=U*N;$[0]=W*X,$[4]=q*H-G,$[8]=O*H+V,$[1]=W*N,$[5]=V*H+O,$[9]=G*H-q,$[2]=-H,$[6]=U*W,$[10]=K*W}else if(Q.order==="YZX"){let O=K*W,G=K*H,q=U*W,V=U*H;$[0]=W*X,$[4]=V-O*N,$[8]=q*N+G,$[1]=N,$[5]=K*X,$[9]=-U*X,$[2]=-H*X,$[6]=G*N+q,$[10]=O-V*N}else if(Q.order==="XZY"){let O=K*W,G=K*H,q=U*W,V=U*H;$[0]=W*X,$[4]=-N,$[8]=H*X,$[1]=O*N+V,$[5]=K*X,$[9]=G*N-q,$[2]=q*N-G,$[6]=U*X,$[10]=V*N+O}return $[3]=0,$[7]=0,$[11]=0,$[12]=0,$[13]=0,$[14]=0,$[15]=1,this}makeRotationFromQuaternion(Q){return this.compose(l3,Q,b3)}lookAt(Q,$,J){let E=this.elements;if(E7.subVectors(Q,$),E7.lengthSq()===0)E7.z=1;if(E7.normalize(),R$.crossVectors(J,E7),R$.lengthSq()===0){if(Math.abs(J.z)===1)E7.x+=0.0001;else E7.z+=0.0001;E7.normalize(),R$.crossVectors(J,E7)}return R$.normalize(),aH.crossVectors(E7,R$),E[0]=R$.x,E[4]=aH.x,E[8]=E7.x,E[1]=R$.y,E[5]=aH.y,E[9]=E7.y,E[2]=R$.z,E[6]=aH.z,E[10]=E7.z,this}multiply(Q){return this.multiplyMatrices(this,Q)}premultiply(Q){return this.multiplyMatrices(Q,this)}multiplyMatrices(Q,$){let J=Q.elements,E=$.elements,Z=this.elements,K=J[0],U=J[4],W=J[8],H=J[12],X=J[1],N=J[5],O=J[9],G=J[13],q=J[2],V=J[6],_=J[10],M=J[14],Y=J[3],F=J[7],D=J[11],z=J[15],h=E[0],v=E[4],j=E[8],p=E[12],A=E[1],P=E[5],b=E[9],Z0=E[13],K0=E[2],J0=E[6],_0=E[10],Y0=E[14],S0=E[3],H0=E[7],e0=E[11],J1=E[15];return Z[0]=K*h+U*A+W*K0+H*S0,Z[4]=K*v+U*P+W*J0+H*H0,Z[8]=K*j+U*b+W*_0+H*e0,Z[12]=K*p+U*Z0+W*Y0+H*J1,Z[1]=X*h+N*A+O*K0+G*S0,Z[5]=X*v+N*P+O*J0+G*H0,Z[9]=X*j+N*b+O*_0+G*e0,Z[13]=X*p+N*Z0+O*Y0+G*J1,Z[2]=q*h+V*A+_*K0+M*S0,Z[6]=q*v+V*P+_*J0+M*H0,Z[10]=q*j+V*b+_*_0+M*e0,Z[14]=q*p+V*Z0+_*Y0+M*J1,Z[3]=Y*h+F*A+D*K0+z*S0,Z[7]=Y*v+F*P+D*J0+z*H0,Z[11]=Y*j+F*b+D*_0+z*e0,Z[15]=Y*p+F*Z0+D*Y0+z*J1,this}multiplyScalar(Q){let $=this.elements;return $[0]*=Q,$[4]*=Q,$[8]*=Q,$[12]*=Q,$[1]*=Q,$[5]*=Q,$[9]*=Q,$[13]*=Q,$[2]*=Q,$[6]*=Q,$[10]*=Q,$[14]*=Q,$[3]*=Q,$[7]*=Q,$[11]*=Q,$[15]*=Q,this}determinant(){let Q=this.elements,$=Q[0],J=Q[4],E=Q[8],Z=Q[12],K=Q[1],U=Q[5],W=Q[9],H=Q[13],X=Q[2],N=Q[6],O=Q[10],G=Q[14],q=Q[3],V=Q[7],_=Q[11],M=Q[15];return q*(+Z*W*N-E*H*N-Z*U*O+J*H*O+E*U*G-J*W*G)+V*(+$*W*G-$*H*O+Z*K*O-E*K*G+E*H*X-Z*W*X)+_*(+$*H*N-$*U*G-Z*K*N+J*K*G+Z*U*X-J*H*X)+M*(-E*U*X-$*W*N+$*U*O+E*K*N-J*K*O+J*W*X)}transpose(){let Q=this.elements,$;return $=Q[1],Q[1]=Q[4],Q[4]=$,$=Q[2],Q[2]=Q[8],Q[8]=$,$=Q[6],Q[6]=Q[9],Q[9]=$,$=Q[3],Q[3]=Q[12],Q[12]=$,$=Q[7],Q[7]=Q[13],Q[13]=$,$=Q[11],Q[11]=Q[14],Q[14]=$,this}setPosition(Q,$,J){let E=this.elements;if(Q.isVector3)E[12]=Q.x,E[13]=Q.y,E[14]=Q.z;else E[12]=Q,E[13]=$,E[14]=J;return this}invert(){let Q=this.elements,$=Q[0],J=Q[1],E=Q[2],Z=Q[3],K=Q[4],U=Q[5],W=Q[6],H=Q[7],X=Q[8],N=Q[9],O=Q[10],G=Q[11],q=Q[12],V=Q[13],_=Q[14],M=Q[15],Y=N*_*H-V*O*H+V*W*G-U*_*G-N*W*M+U*O*M,F=q*O*H-X*_*H-q*W*G+K*_*G+X*W*M-K*O*M,D=X*V*H-q*N*H+q*U*G-K*V*G-X*U*M+K*N*M,z=q*N*W-X*V*W-q*U*O+K*V*O+X*U*_-K*N*_,h=$*Y+J*F+E*D+Z*z;if(h===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/h;return Q[0]=Y*v,Q[1]=(V*O*Z-N*_*Z-V*E*G+J*_*G+N*E*M-J*O*M)*v,Q[2]=(U*_*Z-V*W*Z+V*E*H-J*_*H-U*E*M+J*W*M)*v,Q[3]=(N*W*Z-U*O*Z-N*E*H+J*O*H+U*E*G-J*W*G)*v,Q[4]=F*v,Q[5]=(X*_*Z-q*O*Z+q*E*G-$*_*G-X*E*M+$*O*M)*v,Q[6]=(q*W*Z-K*_*Z-q*E*H+$*_*H+K*E*M-$*W*M)*v,Q[7]=(K*O*Z-X*W*Z+X*E*H-$*O*H-K*E*G+$*W*G)*v,Q[8]=D*v,Q[9]=(q*N*Z-X*V*Z-q*J*G+$*V*G+X*J*M-$*N*M)*v,Q[10]=(K*V*Z-q*U*Z+q*J*H-$*V*H-K*J*M+$*U*M)*v,Q[11]=(X*U*Z-K*N*Z-X*J*H+$*N*H+K*J*G-$*U*G)*v,Q[12]=z*v,Q[13]=(X*V*E-q*N*E+q*J*O-$*V*O-X*J*_+$*N*_)*v,Q[14]=(q*U*E-K*V*E-q*J*W+$*V*W+K*J*_-$*U*_)*v,Q[15]=(K*N*E-X*U*E+X*J*W-$*N*W-K*J*O+$*U*O)*v,this}scale(Q){let $=this.elements,J=Q.x,E=Q.y,Z=Q.z;return $[0]*=J,$[4]*=E,$[8]*=Z,$[1]*=J,$[5]*=E,$[9]*=Z,$[2]*=J,$[6]*=E,$[10]*=Z,$[3]*=J,$[7]*=E,$[11]*=Z,this}getMaxScaleOnAxis(){let Q=this.elements,$=Q[0]*Q[0]+Q[1]*Q[1]+Q[2]*Q[2],J=Q[4]*Q[4]+Q[5]*Q[5]+Q[6]*Q[6],E=Q[8]*Q[8]+Q[9]*Q[9]+Q[10]*Q[10];return Math.sqrt(Math.max($,J,E))}makeTranslation(Q,$,J){if(Q.isVector3)this.set(1,0,0,Q.x,0,1,0,Q.y,0,0,1,Q.z,0,0,0,1);else this.set(1,0,0,Q,0,1,0,$,0,0,1,J,0,0,0,1);return this}makeRotationX(Q){let $=Math.cos(Q),J=Math.sin(Q);return this.set(1,0,0,0,0,$,-J,0,0,J,$,0,0,0,0,1),this}makeRotationY(Q){let $=Math.cos(Q),J=Math.sin(Q);return this.set($,0,J,0,0,1,0,0,-J,0,$,0,0,0,0,1),this}makeRotationZ(Q){let $=Math.cos(Q),J=Math.sin(Q);return this.set($,-J,0,0,J,$,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(Q,$){let J=Math.cos($),E=Math.sin($),Z=1-J,K=Q.x,U=Q.y,W=Q.z,H=Z*K,X=Z*U;return this.set(H*K+J,H*U-E*W,H*W+E*U,0,H*U+E*W,X*U+J,X*W-E*K,0,H*W-E*U,X*W+E*K,Z*W*W+J,0,0,0,0,1),this}makeScale(Q,$,J){return this.set(Q,0,0,0,0,$,0,0,0,0,J,0,0,0,0,1),this}makeShear(Q,$,J,E,Z,K){return this.set(1,J,Z,0,Q,1,K,0,$,E,1,0,0,0,0,1),this}compose(Q,$,J){let E=this.elements,Z=$._x,K=$._y,U=$._z,W=$._w,H=Z+Z,X=K+K,N=U+U,O=Z*H,G=Z*X,q=Z*N,V=K*X,_=K*N,M=U*N,Y=W*H,F=W*X,D=W*N,z=J.x,h=J.y,v=J.z;return E[0]=(1-(V+M))*z,E[1]=(G+D)*z,E[2]=(q-F)*z,E[3]=0,E[4]=(G-D)*h,E[5]=(1-(O+M))*h,E[6]=(_+Y)*h,E[7]=0,E[8]=(q+F)*v,E[9]=(_-Y)*v,E[10]=(1-(O+V))*v,E[11]=0,E[12]=Q.x,E[13]=Q.y,E[14]=Q.z,E[15]=1,this}decompose(Q,$,J){let E=this.elements,Z=jE.set(E[0],E[1],E[2]).length(),K=jE.set(E[4],E[5],E[6]).length(),U=jE.set(E[8],E[9],E[10]).length();if(this.determinant()<0)Z=-Z;Q.x=E[12],Q.y=E[13],Q.z=E[14],u7.copy(this);let H=1/Z,X=1/K,N=1/U;return u7.elements[0]*=H,u7.elements[1]*=H,u7.elements[2]*=H,u7.elements[4]*=X,u7.elements[5]*=X,u7.elements[6]*=X,u7.elements[8]*=N,u7.elements[9]*=N,u7.elements[10]*=N,$.setFromRotationMatrix(u7),J.x=Z,J.y=K,J.z=U,this}makePerspective(Q,$,J,E,Z,K,U=2000){let W=this.elements,H=2*Z/($-Q),X=2*Z/(J-E),N=($+Q)/($-Q),O=(J+E)/(J-E),G,q;if(U===2000)G=-(K+Z)/(K-Z),q=-2*K*Z/(K-Z);else if(U===2001)G=-K/(K-Z),q=-K*Z/(K-Z);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+U);return W[0]=H,W[4]=0,W[8]=N,W[12]=0,W[1]=0,W[5]=X,W[9]=O,W[13]=0,W[2]=0,W[6]=0,W[10]=G,W[14]=q,W[3]=0,W[7]=0,W[11]=-1,W[15]=0,this}makeOrthographic(Q,$,J,E,Z,K,U=2000){let W=this.elements,H=1/($-Q),X=1/(J-E),N=1/(K-Z),O=($+Q)*H,G=(J+E)*X,q,V;if(U===2000)q=(K+Z)*N,V=-2*N;else if(U===2001)q=Z*N,V=-1*N;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+U);return W[0]=2*H,W[4]=0,W[8]=0,W[12]=-O,W[1]=0,W[5]=2*X,W[9]=0,W[13]=-G,W[2]=0,W[6]=0,W[10]=V,W[14]=-q,W[3]=0,W[7]=0,W[11]=0,W[15]=1,this}equals(Q){let $=this.elements,J=Q.elements;for(let E=0;E<16;E++)if($[E]!==J[E])return!1;return!0}fromArray(Q,$=0){for(let J=0;J<16;J++)this.elements[J]=Q[J+$];return this}toArray(Q=[],$=0){let J=this.elements;return Q[$]=J[0],Q[$+1]=J[1],Q[$+2]=J[2],Q[$+3]=J[3],Q[$+4]=J[4],Q[$+5]=J[5],Q[$+6]=J[6],Q[$+7]=J[7],Q[$+8]=J[8],Q[$+9]=J[9],Q[$+10]=J[10],Q[$+11]=J[11],Q[$+12]=J[12],Q[$+13]=J[13],Q[$+14]=J[14],Q[$+15]=J[15],Q}}var jE=new T,u7=new I8,l3=new T(0,0,0),b3=new T(1,1,1),R$=new T,aH=new T,E7=new T,nF=new I8,cF=new b7;class f9{constructor(Q=0,$=0,J=0,E=f9.DEFAULT_ORDER){this.isEuler=!0,this._x=Q,this._y=$,this._z=J,this._order=E}get x(){return this._x}set x(Q){this._x=Q,this._onChangeCallback()}get y(){return this._y}set y(Q){this._y=Q,this._onChangeCallback()}get z(){return this._z}set z(Q){this._z=Q,this._onChangeCallback()}get order(){return this._order}set order(Q){this._order=Q,this._onChangeCallback()}set(Q,$,J,E=this._order){return this._x=Q,this._y=$,this._z=J,this._order=E,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(Q){return this._x=Q._x,this._y=Q._y,this._z=Q._z,this._order=Q._order,this._onChangeCallback(),this}setFromRotationMatrix(Q,$=this._order,J=!0){let E=Q.elements,Z=E[0],K=E[4],U=E[8],W=E[1],H=E[5],X=E[9],N=E[2],O=E[6],G=E[10];switch($){case"XYZ":if(this._y=Math.asin(D8(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(-X,G),this._z=Math.atan2(-K,Z);else this._x=Math.atan2(O,H),this._z=0;break;case"YXZ":if(this._x=Math.asin(-D8(X,-1,1)),Math.abs(X)<0.9999999)this._y=Math.atan2(U,G),this._z=Math.atan2(W,H);else this._y=Math.atan2(-N,Z),this._z=0;break;case"ZXY":if(this._x=Math.asin(D8(O,-1,1)),Math.abs(O)<0.9999999)this._y=Math.atan2(-N,G),this._z=Math.atan2(-K,H);else this._y=0,this._z=Math.atan2(W,Z);break;case"ZYX":if(this._y=Math.asin(-D8(N,-1,1)),Math.abs(N)<0.9999999)this._x=Math.atan2(O,G),this._z=Math.atan2(W,Z);else this._x=0,this._z=Math.atan2(-K,H);break;case"YZX":if(this._z=Math.asin(D8(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(-X,H),this._y=Math.atan2(-N,Z);else this._x=0,this._y=Math.atan2(U,G);break;case"XZY":if(this._z=Math.asin(-D8(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(O,H),this._y=Math.atan2(U,Z);else this._x=Math.atan2(-X,G),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+$)}if(this._order=$,J===!0)this._onChangeCallback();return this}setFromQuaternion(Q,$,J){return nF.makeRotationFromQuaternion(Q),this.setFromRotationMatrix(nF,$,J)}setFromVector3(Q,$=this._order){return this.set(Q.x,Q.y,Q.z,$)}reorder(Q){return cF.setFromEuler(this),this.setFromQuaternion(cF,Q)}equals(Q){return Q._x===this._x&&Q._y===this._y&&Q._z===this._z&&Q._order===this._order}fromArray(Q){if(this._x=Q[0],this._y=Q[1],this._z=Q[2],Q[3]!==void 0)this._order=Q[3];return this._onChangeCallback(),this}toArray(Q=[],$=0){return Q[$]=this._x,Q[$+1]=this._y,Q[$+2]=this._z,Q[$+3]=this._order,Q}_onChange(Q){return this._onChangeCallback=Q,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}f9.DEFAULT_ORDER="XYZ";class m5{constructor(){this.mask=1}set(Q){this.mask=(1<<Q|0)>>>0}enable(Q){this.mask|=1<<Q|0}enableAll(){this.mask=-1}toggle(Q){this.mask^=1<<Q|0}disable(Q){this.mask&=~(1<<Q|0)}disableAll(){this.mask=0}test(Q){return(this.mask&Q.mask)!==0}isEnabled(Q){return(this.mask&(1<<Q|0))!==0}}var g3=0,iF=new T,yE=new b7,wQ=new I8,eH=new T,jK=new T,p3=new T,m3=new b7,oF=new T(1,0,0),sF=new T(0,1,0),rF=new T(0,0,1),tF={type:"added"},d3={type:"removed"},hE={type:"childadded",child:null},PG={type:"childremoved",child:null};class z6 extends S${constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:g3++}),this.uuid=TQ(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=z6.DEFAULT_UP.clone();let Q=new T,$=new f9,J=new b7,E=new T(1,1,1);function Z(){J.setFromEuler($,!1)}function K(){$.setFromQuaternion(J,void 0,!1)}$._onChange(Z),J._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:Q},rotation:{configurable:!0,enumerable:!0,value:$},quaternion:{configurable:!0,enumerable:!0,value:J},scale:{configurable:!0,enumerable:!0,value:E},modelViewMatrix:{value:new I8},normalMatrix:{value:new Q8}}),this.matrix=new I8,this.matrixWorld=new I8,this.matrixAutoUpdate=z6.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=z6.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new m5,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(Q){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(Q),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(Q){return this.quaternion.premultiply(Q),this}setRotationFromAxisAngle(Q,$){this.quaternion.setFromAxisAngle(Q,$)}setRotationFromEuler(Q){this.quaternion.setFromEuler(Q,!0)}setRotationFromMatrix(Q){this.quaternion.setFromRotationMatrix(Q)}setRotationFromQuaternion(Q){this.quaternion.copy(Q)}rotateOnAxis(Q,$){return yE.setFromAxisAngle(Q,$),this.quaternion.multiply(yE),this}rotateOnWorldAxis(Q,$){return yE.setFromAxisAngle(Q,$),this.quaternion.premultiply(yE),this}rotateX(Q){return this.rotateOnAxis(oF,Q)}rotateY(Q){return this.rotateOnAxis(sF,Q)}rotateZ(Q){return this.rotateOnAxis(rF,Q)}translateOnAxis(Q,$){return iF.copy(Q).applyQuaternion(this.quaternion),this.position.add(iF.multiplyScalar($)),this}translateX(Q){return this.translateOnAxis(oF,Q)}translateY(Q){return this.translateOnAxis(sF,Q)}translateZ(Q){return this.translateOnAxis(rF,Q)}localToWorld(Q){return this.updateWorldMatrix(!0,!1),Q.applyMatrix4(this.matrixWorld)}worldToLocal(Q){return this.updateWorldMatrix(!0,!1),Q.applyMatrix4(wQ.copy(this.matrixWorld).invert())}lookAt(Q,$,J){if(Q.isVector3)eH.copy(Q);else eH.set(Q,$,J);let E=this.parent;if(this.updateWorldMatrix(!0,!1),jK.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)wQ.lookAt(jK,eH,this.up);else wQ.lookAt(eH,jK,this.up);if(this.quaternion.setFromRotationMatrix(wQ),E)wQ.extractRotation(E.matrixWorld),yE.setFromRotationMatrix(wQ),this.quaternion.premultiply(yE.invert())}add(Q){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.add(arguments[$]);return this}if(Q===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",Q),this;if(Q&&Q.isObject3D)Q.removeFromParent(),Q.parent=this,this.children.push(Q),Q.dispatchEvent(tF),hE.child=Q,this.dispatchEvent(hE),hE.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",Q);return this}remove(Q){if(arguments.length>1){for(let J=0;J<arguments.length;J++)this.remove(arguments[J]);return this}let $=this.children.indexOf(Q);if($!==-1)Q.parent=null,this.children.splice($,1),Q.dispatchEvent(d3),PG.child=Q,this.dispatchEvent(PG),PG.child=null;return this}removeFromParent(){let Q=this.parent;if(Q!==null)Q.remove(this);return this}clear(){return this.remove(...this.children)}attach(Q){if(this.updateWorldMatrix(!0,!1),wQ.copy(this.matrixWorld).invert(),Q.parent!==null)Q.parent.updateWorldMatrix(!0,!1),wQ.multiply(Q.parent.matrixWorld);return Q.applyMatrix4(wQ),Q.removeFromParent(),Q.parent=this,this.children.push(Q),Q.updateWorldMatrix(!1,!0),Q.dispatchEvent(tF),hE.child=Q,this.dispatchEvent(hE),hE.child=null,this}getObjectById(Q){return this.getObjectByProperty("id",Q)}getObjectByName(Q){return this.getObjectByProperty("name",Q)}getObjectByProperty(Q,$){if(this[Q]===$)return this;for(let J=0,E=this.children.length;J<E;J++){let K=this.children[J].getObjectByProperty(Q,$);if(K!==void 0)return K}return}getObjectsByProperty(Q,$,J=[]){if(this[Q]===$)J.push(this);let E=this.children;for(let Z=0,K=E.length;Z<K;Z++)E[Z].getObjectsByProperty(Q,$,J);return J}getWorldPosition(Q){return this.updateWorldMatrix(!0,!1),Q.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(Q){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jK,Q,p3),Q}getWorldScale(Q){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jK,m3,Q),Q}getWorldDirection(Q){this.updateWorldMatrix(!0,!1);let $=this.matrixWorld.elements;return Q.set($[8],$[9],$[10]).normalize()}raycast(){}traverse(Q){Q(this);let $=this.children;for(let J=0,E=$.length;J<E;J++)$[J].traverse(Q)}traverseVisible(Q){if(this.visible===!1)return;Q(this);let $=this.children;for(let J=0,E=$.length;J<E;J++)$[J].traverseVisible(Q)}traverseAncestors(Q){let $=this.parent;if($!==null)Q($),$.traverseAncestors(Q)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(Q){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||Q){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,Q=!0}let $=this.children;for(let J=0,E=$.length;J<E;J++)$[J].updateMatrixWorld(Q)}updateWorldMatrix(Q,$){let J=this.parent;if(Q===!0&&J!==null)J.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if($===!0){let E=this.children;for(let Z=0,K=E.length;Z<K;Z++)E[Z].updateWorldMatrix(!1,!0)}}toJSON(Q){let $=Q===void 0||typeof Q==="string",J={};if($)Q={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},J.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let E={};if(E.uuid=this.uuid,E.type=this.type,this.name!=="")E.name=this.name;if(this.castShadow===!0)E.castShadow=!0;if(this.receiveShadow===!0)E.receiveShadow=!0;if(this.visible===!1)E.visible=!1;if(this.frustumCulled===!1)E.frustumCulled=!1;if(this.renderOrder!==0)E.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)E.userData=this.userData;if(E.layers=this.layers.mask,E.matrix=this.matrix.toArray(),E.up=this.up.toArray(),this.matrixAutoUpdate===!1)E.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(E.type="InstancedMesh",E.count=this.count,E.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)E.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(E.type="BatchedMesh",E.perObjectFrustumCulled=this.perObjectFrustumCulled,E.sortObjects=this.sortObjects,E.drawRanges=this._drawRanges,E.reservedRanges=this._reservedRanges,E.visibility=this._visibility,E.active=this._active,E.bounds=this._bounds.map((U)=>({boxInitialized:U.boxInitialized,boxMin:U.box.min.toArray(),boxMax:U.box.max.toArray(),sphereInitialized:U.sphereInitialized,sphereRadius:U.sphere.radius,sphereCenter:U.sphere.center.toArray()})),E.maxInstanceCount=this._maxInstanceCount,E.maxVertexCount=this._maxVertexCount,E.maxIndexCount=this._maxIndexCount,E.geometryInitialized=this._geometryInitialized,E.geometryCount=this._geometryCount,E.matricesTexture=this._matricesTexture.toJSON(Q),this._colorsTexture!==null)E.colorsTexture=this._colorsTexture.toJSON(Q);if(this.boundingSphere!==null)E.boundingSphere={center:E.boundingSphere.center.toArray(),radius:E.boundingSphere.radius};if(this.boundingBox!==null)E.boundingBox={min:E.boundingBox.min.toArray(),max:E.boundingBox.max.toArray()}}function Z(U,W){if(U[W.uuid]===void 0)U[W.uuid]=W.toJSON(Q);return W.uuid}if(this.isScene){if(this.background){if(this.background.isColor)E.background=this.background.toJSON();else if(this.background.isTexture)E.background=this.background.toJSON(Q).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)E.environment=this.environment.toJSON(Q).uuid}else if(this.isMesh||this.isLine||this.isPoints){E.geometry=Z(Q.geometries,this.geometry);let U=this.geometry.parameters;if(U!==void 0&&U.shapes!==void 0){let W=U.shapes;if(Array.isArray(W))for(let H=0,X=W.length;H<X;H++){let N=W[H];Z(Q.shapes,N)}else Z(Q.shapes,W)}}if(this.isSkinnedMesh){if(E.bindMode=this.bindMode,E.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Z(Q.skeletons,this.skeleton),E.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let U=[];for(let W=0,H=this.material.length;W<H;W++)U.push(Z(Q.materials,this.material[W]));E.material=U}else E.material=Z(Q.materials,this.material);if(this.children.length>0){E.children=[];for(let U=0;U<this.children.length;U++)E.children.push(this.children[U].toJSON(Q).object)}if(this.animations.length>0){E.animations=[];for(let U=0;U<this.animations.length;U++){let W=this.animations[U];E.animations.push(Z(Q.animations,W))}}if($){let U=K(Q.geometries),W=K(Q.materials),H=K(Q.textures),X=K(Q.images),N=K(Q.shapes),O=K(Q.skeletons),G=K(Q.animations),q=K(Q.nodes);if(U.length>0)J.geometries=U;if(W.length>0)J.materials=W;if(H.length>0)J.textures=H;if(X.length>0)J.images=X;if(N.length>0)J.shapes=N;if(O.length>0)J.skeletons=O;if(G.length>0)J.animations=G;if(q.length>0)J.nodes=q}return J.object=E,J;function K(U){let W=[];for(let H in U){let X=U[H];delete X.metadata,W.push(X)}return W}}clone(Q){return new this.constructor().copy(this,Q)}copy(Q,$=!0){if(this.name=Q.name,this.up.copy(Q.up),this.position.copy(Q.position),this.rotation.order=Q.rotation.order,this.quaternion.copy(Q.quaternion),this.scale.copy(Q.scale),this.matrix.copy(Q.matrix),this.matrixWorld.copy(Q.matrixWorld),this.matrixAutoUpdate=Q.matrixAutoUpdate,this.matrixWorldAutoUpdate=Q.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=Q.matrixWorldNeedsUpdate,this.layers.mask=Q.layers.mask,this.visible=Q.visible,this.castShadow=Q.castShadow,this.receiveShadow=Q.receiveShadow,this.frustumCulled=Q.frustumCulled,this.renderOrder=Q.renderOrder,this.animations=Q.animations.slice(),this.userData=JSON.parse(JSON.stringify(Q.userData)),$===!0)for(let J=0;J<Q.children.length;J++){let E=Q.children[J];this.add(E.clone())}return this}}z6.DEFAULT_UP=new T(0,1,0);z6.DEFAULT_MATRIX_AUTO_UPDATE=!0;z6.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var x7=new T,AQ=new T,SG=new T,PQ=new T,uE=new T,xE=new T,aF=new T,TG=new T,fG=new T,vG=new T,jG=new g8,yG=new g8,hG=new g8;class K7{constructor(Q=new T,$=new T,J=new T){this.a=Q,this.b=$,this.c=J}static getNormal(Q,$,J,E){E.subVectors(J,$),x7.subVectors(Q,$),E.cross(x7);let Z=E.lengthSq();if(Z>0)return E.multiplyScalar(1/Math.sqrt(Z));return E.set(0,0,0)}static getBarycoord(Q,$,J,E,Z){x7.subVectors(E,$),AQ.subVectors(J,$),SG.subVectors(Q,$);let K=x7.dot(x7),U=x7.dot(AQ),W=x7.dot(SG),H=AQ.dot(AQ),X=AQ.dot(SG),N=K*H-U*U;if(N===0)return Z.set(0,0,0),null;let O=1/N,G=(H*W-U*X)*O,q=(K*X-U*W)*O;return Z.set(1-G-q,q,G)}static containsPoint(Q,$,J,E){if(this.getBarycoord(Q,$,J,E,PQ)===null)return!1;return PQ.x>=0&&PQ.y>=0&&PQ.x+PQ.y<=1}static getInterpolation(Q,$,J,E,Z,K,U,W){if(this.getBarycoord(Q,$,J,E,PQ)===null){if(W.x=0,W.y=0,"z"in W)W.z=0;if("w"in W)W.w=0;return null}return W.setScalar(0),W.addScaledVector(Z,PQ.x),W.addScaledVector(K,PQ.y),W.addScaledVector(U,PQ.z),W}static getInterpolatedAttribute(Q,$,J,E,Z,K){return jG.setScalar(0),yG.setScalar(0),hG.setScalar(0),jG.fromBufferAttribute(Q,$),yG.fromBufferAttribute(Q,J),hG.fromBufferAttribute(Q,E),K.setScalar(0),K.addScaledVector(jG,Z.x),K.addScaledVector(yG,Z.y),K.addScaledVector(hG,Z.z),K}static isFrontFacing(Q,$,J,E){return x7.subVectors(J,$),AQ.subVectors(Q,$),x7.cross(AQ).dot(E)<0?!0:!1}set(Q,$,J){return this.a.copy(Q),this.b.copy($),this.c.copy(J),this}setFromPointsAndIndices(Q,$,J,E){return this.a.copy(Q[$]),this.b.copy(Q[J]),this.c.copy(Q[E]),this}setFromAttributeAndIndices(Q,$,J,E){return this.a.fromBufferAttribute(Q,$),this.b.fromBufferAttribute(Q,J),this.c.fromBufferAttribute(Q,E),this}clone(){return new this.constructor().copy(this)}copy(Q){return this.a.copy(Q.a),this.b.copy(Q.b),this.c.copy(Q.c),this}getArea(){return x7.subVectors(this.c,this.b),AQ.subVectors(this.a,this.b),x7.cross(AQ).length()*0.5}getMidpoint(Q){return Q.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(Q){return K7.getNormal(this.a,this.b,this.c,Q)}getPlane(Q){return Q.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(Q,$){return K7.getBarycoord(Q,this.a,this.b,this.c,$)}getInterpolation(Q,$,J,E,Z){return K7.getInterpolation(Q,this.a,this.b,this.c,$,J,E,Z)}containsPoint(Q){return K7.containsPoint(Q,this.a,this.b,this.c)}isFrontFacing(Q){return K7.isFrontFacing(this.a,this.b,this.c,Q)}intersectsBox(Q){return Q.intersectsTriangle(this)}closestPointToPoint(Q,$){let J=this.a,E=this.b,Z=this.c,K,U;uE.subVectors(E,J),xE.subVectors(Z,J),TG.subVectors(Q,J);let W=uE.dot(TG),H=xE.dot(TG);if(W<=0&&H<=0)return $.copy(J);fG.subVectors(Q,E);let X=uE.dot(fG),N=xE.dot(fG);if(X>=0&&N<=X)return $.copy(E);let O=W*N-X*H;if(O<=0&&W>=0&&X<=0)return K=W/(W-X),$.copy(J).addScaledVector(uE,K);vG.subVectors(Q,Z);let G=uE.dot(vG),q=xE.dot(vG);if(q>=0&&G<=q)return $.copy(Z);let V=G*H-W*q;if(V<=0&&H>=0&&q<=0)return U=H/(H-q),$.copy(J).addScaledVector(xE,U);let _=X*q-G*N;if(_<=0&&N-X>=0&&G-q>=0)return aF.subVectors(Z,E),U=(N-X)/(N-X+(G-q)),$.copy(E).addScaledVector(aF,U);let M=1/(_+V+O);return K=V*M,U=O*M,$.copy(J).addScaledVector(uE,K).addScaledVector(xE,U)}equals(Q){return Q.a.equals(this.a)&&Q.b.equals(this.b)&&Q.c.equals(this.c)}}var R_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},z$={h:0,s:0,l:0},Q5={h:0,s:0,l:0};function uG(Q,$,J){if(J<0)J+=1;if(J>1)J-=1;if(J<0.16666666666666666)return Q+($-Q)*6*J;if(J<0.5)return $;if(J<0.6666666666666666)return Q+($-Q)*6*(0.6666666666666666-J);return Q}class g0{constructor(Q,$,J){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(Q,$,J)}set(Q,$,J){if($===void 0&&J===void 0){let E=Q;if(E&&E.isColor)this.copy(E);else if(typeof E==="number")this.setHex(E);else if(typeof E==="string")this.setStyle(E)}else this.setRGB(Q,$,J);return this}setScalar(Q){return this.r=Q,this.g=Q,this.b=Q,this}setHex(Q,$="srgb"){return Q=Math.floor(Q),this.r=(Q>>16&255)/255,this.g=(Q>>8&255)/255,this.b=(Q&255)/255,f8.toWorkingColorSpace(this,$),this}setRGB(Q,$,J,E=f8.workingColorSpace){return this.r=Q,this.g=$,this.b=J,f8.toWorkingColorSpace(this,E),this}setHSL(Q,$,J,E=f8.workingColorSpace){if(Q=j3(Q,1),$=D8($,0,1),J=D8(J,0,1),$===0)this.r=this.g=this.b=J;else{let Z=J<=0.5?J*(1+$):J+$-J*$,K=2*J-Z;this.r=uG(K,Z,Q+0.3333333333333333),this.g=uG(K,Z,Q),this.b=uG(K,Z,Q-0.3333333333333333)}return f8.toWorkingColorSpace(this,E),this}setStyle(Q,$="srgb"){function J(Z){if(Z===void 0)return;if(parseFloat(Z)<1)console.warn("THREE.Color: Alpha component of "+Q+" will be ignored.")}let E;if(E=/^(\w+)\(([^\)]*)\)/.exec(Q)){let Z,K=E[1],U=E[2];switch(K){case"rgb":case"rgba":if(Z=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(U))return J(Z[4]),this.setRGB(Math.min(255,parseInt(Z[1],10))/255,Math.min(255,parseInt(Z[2],10))/255,Math.min(255,parseInt(Z[3],10))/255,$);if(Z=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(U))return J(Z[4]),this.setRGB(Math.min(100,parseInt(Z[1],10))/100,Math.min(100,parseInt(Z[2],10))/100,Math.min(100,parseInt(Z[3],10))/100,$);break;case"hsl":case"hsla":if(Z=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(U))return J(Z[4]),this.setHSL(parseFloat(Z[1])/360,parseFloat(Z[2])/100,parseFloat(Z[3])/100,$);break;default:console.warn("THREE.Color: Unknown color model "+Q)}}else if(E=/^\#([A-Fa-f\d]+)$/.exec(Q)){let Z=E[1],K=Z.length;if(K===3)return this.setRGB(parseInt(Z.charAt(0),16)/15,parseInt(Z.charAt(1),16)/15,parseInt(Z.charAt(2),16)/15,$);else if(K===6)return this.setHex(parseInt(Z,16),$);else console.warn("THREE.Color: Invalid hex color "+Q)}else if(Q&&Q.length>0)return this.setColorName(Q,$);return this}setColorName(Q,$="srgb"){let J=R_[Q.toLowerCase()];if(J!==void 0)this.setHex(J,$);else console.warn("THREE.Color: Unknown color "+Q);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(Q){return this.r=Q.r,this.g=Q.g,this.b=Q.b,this}copySRGBToLinear(Q){return this.r=fQ(Q.r),this.g=fQ(Q.g),this.b=fQ(Q.b),this}copyLinearToSRGB(Q){return this.r=oE(Q.r),this.g=oE(Q.g),this.b=oE(Q.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(Q="srgb"){return f8.fromWorkingColorSpace(F9.copy(this),Q),Math.round(D8(F9.r*255,0,255))*65536+Math.round(D8(F9.g*255,0,255))*256+Math.round(D8(F9.b*255,0,255))}getHexString(Q="srgb"){return("000000"+this.getHex(Q).toString(16)).slice(-6)}getHSL(Q,$=f8.workingColorSpace){f8.fromWorkingColorSpace(F9.copy(this),$);let{r:J,g:E,b:Z}=F9,K=Math.max(J,E,Z),U=Math.min(J,E,Z),W,H,X=(U+K)/2;if(U===K)W=0,H=0;else{let N=K-U;switch(H=X<=0.5?N/(K+U):N/(2-K-U),K){case J:W=(E-Z)/N+(E<Z?6:0);break;case E:W=(Z-J)/N+2;break;case Z:W=(J-E)/N+4;break}W/=6}return Q.h=W,Q.s=H,Q.l=X,Q}getRGB(Q,$=f8.workingColorSpace){return f8.fromWorkingColorSpace(F9.copy(this),$),Q.r=F9.r,Q.g=F9.g,Q.b=F9.b,Q}getStyle(Q="srgb"){f8.fromWorkingColorSpace(F9.copy(this),Q);let{r:$,g:J,b:E}=F9;if(Q!=="srgb")return`color(${Q} ${$.toFixed(3)} ${J.toFixed(3)} ${E.toFixed(3)})`;return`rgb(${Math.round($*255)},${Math.round(J*255)},${Math.round(E*255)})`}offsetHSL(Q,$,J){return this.getHSL(z$),this.setHSL(z$.h+Q,z$.s+$,z$.l+J)}add(Q){return this.r+=Q.r,this.g+=Q.g,this.b+=Q.b,this}addColors(Q,$){return this.r=Q.r+$.r,this.g=Q.g+$.g,this.b=Q.b+$.b,this}addScalar(Q){return this.r+=Q,this.g+=Q,this.b+=Q,this}sub(Q){return this.r=Math.max(0,this.r-Q.r),this.g=Math.max(0,this.g-Q.g),this.b=Math.max(0,this.b-Q.b),this}multiply(Q){return this.r*=Q.r,this.g*=Q.g,this.b*=Q.b,this}multiplyScalar(Q){return this.r*=Q,this.g*=Q,this.b*=Q,this}lerp(Q,$){return this.r+=(Q.r-this.r)*$,this.g+=(Q.g-this.g)*$,this.b+=(Q.b-this.b)*$,this}lerpColors(Q,$,J){return this.r=Q.r+($.r-Q.r)*J,this.g=Q.g+($.g-Q.g)*J,this.b=Q.b+($.b-Q.b)*J,this}lerpHSL(Q,$){this.getHSL(z$),Q.getHSL(Q5);let J=_G(z$.h,Q5.h,$),E=_G(z$.s,Q5.s,$),Z=_G(z$.l,Q5.l,$);return this.setHSL(J,E,Z),this}setFromVector3(Q){return this.r=Q.x,this.g=Q.y,this.b=Q.z,this}applyMatrix3(Q){let $=this.r,J=this.g,E=this.b,Z=Q.elements;return this.r=Z[0]*$+Z[3]*J+Z[6]*E,this.g=Z[1]*$+Z[4]*J+Z[7]*E,this.b=Z[2]*$+Z[5]*J+Z[8]*E,this}equals(Q){return Q.r===this.r&&Q.g===this.g&&Q.b===this.b}fromArray(Q,$=0){return this.r=Q[$],this.g=Q[$+1],this.b=Q[$+2],this}toArray(Q=[],$=0){return Q[$]=this.r,Q[$+1]=this.g,Q[$+2]=this.b,Q}fromBufferAttribute(Q,$){return this.r=Q.getX($),this.g=Q.getY($),this.b=Q.getZ($),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var F9=new g0;g0.NAMES=R_;var n3=0;class yQ extends S${constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:n3++}),this.uuid=TQ(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new g0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(Q){if(this._alphaTest>0!==Q>0)this.version++;this._alphaTest=Q}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(Q){if(Q===void 0)return;for(let $ in Q){let J=Q[$];if(J===void 0){console.warn(`THREE.Material: parameter '${$}' has value of undefined.`);continue}let E=this[$];if(E===void 0){console.warn(`THREE.Material: '${$}' is not a property of THREE.${this.type}.`);continue}if(E&&E.isColor)E.set(J);else if(E&&E.isVector3&&(J&&J.isVector3))E.copy(J);else this[$]=J}}toJSON(Q){let $=Q===void 0||typeof Q==="string";if($)Q={textures:{},images:{}};let J={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(this.color&&this.color.isColor)J.color=this.color.getHex();if(this.roughness!==void 0)J.roughness=this.roughness;if(this.metalness!==void 0)J.metalness=this.metalness;if(this.sheen!==void 0)J.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)J.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)J.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)J.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)J.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)J.specular=this.specular.getHex();if(this.specularIntensity!==void 0)J.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)J.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)J.shininess=this.shininess;if(this.clearcoat!==void 0)J.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)J.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)J.clearcoatMap=this.clearcoatMap.toJSON(Q).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)J.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(Q).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)J.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(Q).uuid,J.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)J.dispersion=this.dispersion;if(this.iridescence!==void 0)J.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)J.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)J.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)J.iridescenceMap=this.iridescenceMap.toJSON(Q).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)J.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(Q).uuid;if(this.anisotropy!==void 0)J.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)J.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)J.anisotropyMap=this.anisotropyMap.toJSON(Q).uuid;if(this.map&&this.map.isTexture)J.map=this.map.toJSON(Q).uuid;if(this.matcap&&this.matcap.isTexture)J.matcap=this.matcap.toJSON(Q).uuid;if(this.alphaMap&&this.alphaMap.isTexture)J.alphaMap=this.alphaMap.toJSON(Q).uuid;if(this.lightMap&&this.lightMap.isTexture)J.lightMap=this.lightMap.toJSON(Q).uuid,J.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)J.aoMap=this.aoMap.toJSON(Q).uuid,J.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)J.bumpMap=this.bumpMap.toJSON(Q).uuid,J.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)J.normalMap=this.normalMap.toJSON(Q).uuid,J.normalMapType=this.normalMapType,J.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)J.displacementMap=this.displacementMap.toJSON(Q).uuid,J.displacementScale=this.displacementScale,J.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)J.roughnessMap=this.roughnessMap.toJSON(Q).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)J.metalnessMap=this.metalnessMap.toJSON(Q).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)J.emissiveMap=this.emissiveMap.toJSON(Q).uuid;if(this.specularMap&&this.specularMap.isTexture)J.specularMap=this.specularMap.toJSON(Q).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)J.specularIntensityMap=this.specularIntensityMap.toJSON(Q).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)J.specularColorMap=this.specularColorMap.toJSON(Q).uuid;if(this.envMap&&this.envMap.isTexture){if(J.envMap=this.envMap.toJSON(Q).uuid,this.combine!==void 0)J.combine=this.combine}if(this.envMapRotation!==void 0)J.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)J.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)J.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)J.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)J.gradientMap=this.gradientMap.toJSON(Q).uuid;if(this.transmission!==void 0)J.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)J.transmissionMap=this.transmissionMap.toJSON(Q).uuid;if(this.thickness!==void 0)J.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)J.thicknessMap=this.thicknessMap.toJSON(Q).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)J.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)J.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)J.size=this.size;if(this.shadowSide!==null)J.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)J.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)J.blending=this.blending;if(this.side!==0)J.side=this.side;if(this.vertexColors===!0)J.vertexColors=!0;if(this.opacity<1)J.opacity=this.opacity;if(this.transparent===!0)J.transparent=!0;if(this.blendSrc!==204)J.blendSrc=this.blendSrc;if(this.blendDst!==205)J.blendDst=this.blendDst;if(this.blendEquation!==100)J.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)J.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)J.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)J.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)J.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)J.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)J.depthFunc=this.depthFunc;if(this.depthTest===!1)J.depthTest=this.depthTest;if(this.depthWrite===!1)J.depthWrite=this.depthWrite;if(this.colorWrite===!1)J.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)J.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)J.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)J.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)J.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)J.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)J.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)J.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)J.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)J.rotation=this.rotation;if(this.polygonOffset===!0)J.polygonOffset=!0;if(this.polygonOffsetFactor!==0)J.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)J.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)J.linewidth=this.linewidth;if(this.dashSize!==void 0)J.dashSize=this.dashSize;if(this.gapSize!==void 0)J.gapSize=this.gapSize;if(this.scale!==void 0)J.scale=this.scale;if(this.dithering===!0)J.dithering=!0;if(this.alphaTest>0)J.alphaTest=this.alphaTest;if(this.alphaHash===!0)J.alphaHash=!0;if(this.alphaToCoverage===!0)J.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)J.premultipliedAlpha=!0;if(this.forceSinglePass===!0)J.forceSinglePass=!0;if(this.wireframe===!0)J.wireframe=!0;if(this.wireframeLinewidth>1)J.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")J.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")J.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)J.flatShading=!0;if(this.visible===!1)J.visible=!1;if(this.toneMapped===!1)J.toneMapped=!1;if(this.fog===!1)J.fog=!1;if(Object.keys(this.userData).length>0)J.userData=this.userData;function E(Z){let K=[];for(let U in Z){let W=Z[U];delete W.metadata,K.push(W)}return K}if($){let Z=E(Q.textures),K=E(Q.images);if(Z.length>0)J.textures=Z;if(K.length>0)J.images=K}return J}clone(){return new this.constructor().copy(this)}copy(Q){this.name=Q.name,this.blending=Q.blending,this.side=Q.side,this.vertexColors=Q.vertexColors,this.opacity=Q.opacity,this.transparent=Q.transparent,this.blendSrc=Q.blendSrc,this.blendDst=Q.blendDst,this.blendEquation=Q.blendEquation,this.blendSrcAlpha=Q.blendSrcAlpha,this.blendDstAlpha=Q.blendDstAlpha,this.blendEquationAlpha=Q.blendEquationAlpha,this.blendColor.copy(Q.blendColor),this.blendAlpha=Q.blendAlpha,this.depthFunc=Q.depthFunc,this.depthTest=Q.depthTest,this.depthWrite=Q.depthWrite,this.stencilWriteMask=Q.stencilWriteMask,this.stencilFunc=Q.stencilFunc,this.stencilRef=Q.stencilRef,this.stencilFuncMask=Q.stencilFuncMask,this.stencilFail=Q.stencilFail,this.stencilZFail=Q.stencilZFail,this.stencilZPass=Q.stencilZPass,this.stencilWrite=Q.stencilWrite;let $=Q.clippingPlanes,J=null;if($!==null){let E=$.length;J=Array(E);for(let Z=0;Z!==E;++Z)J[Z]=$[Z].clone()}return this.clippingPlanes=J,this.clipIntersection=Q.clipIntersection,this.clipShadows=Q.clipShadows,this.shadowSide=Q.shadowSide,this.colorWrite=Q.colorWrite,this.precision=Q.precision,this.polygonOffset=Q.polygonOffset,this.polygonOffsetFactor=Q.polygonOffsetFactor,this.polygonOffsetUnits=Q.polygonOffsetUnits,this.dithering=Q.dithering,this.alphaTest=Q.alphaTest,this.alphaHash=Q.alphaHash,this.alphaToCoverage=Q.alphaToCoverage,this.premultipliedAlpha=Q.premultipliedAlpha,this.forceSinglePass=Q.forceSinglePass,this.visible=Q.visible,this.toneMapped=Q.toneMapped,this.userData=JSON.parse(JSON.stringify(Q.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(Q){if(Q===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class HQ extends yQ{constructor(Q){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new g0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new f9,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(Q)}copy(Q){return super.copy(Q),this.color.copy(Q.color),this.map=Q.map,this.lightMap=Q.lightMap,this.lightMapIntensity=Q.lightMapIntensity,this.aoMap=Q.aoMap,this.aoMapIntensity=Q.aoMapIntensity,this.specularMap=Q.specularMap,this.alphaMap=Q.alphaMap,this.envMap=Q.envMap,this.envMapRotation.copy(Q.envMapRotation),this.combine=Q.combine,this.reflectivity=Q.reflectivity,this.refractionRatio=Q.refractionRatio,this.wireframe=Q.wireframe,this.wireframeLinewidth=Q.wireframeLinewidth,this.wireframeLinecap=Q.wireframeLinecap,this.wireframeLinejoin=Q.wireframeLinejoin,this.fog=Q.fog,this}}var j6=new T,$5=new d0;class r8{constructor(Q,$,J=!1){if(Array.isArray(Q))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=Q,this.itemSize=$,this.count=Q!==void 0?Q.length/$:0,this.normalized=J,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(Q){if(Q===!0)this.version++}setUsage(Q){return this.usage=Q,this}addUpdateRange(Q,$){this.updateRanges.push({start:Q,count:$})}clearUpdateRanges(){this.updateRanges.length=0}copy(Q){return this.name=Q.name,this.array=new Q.array.constructor(Q.array),this.itemSize=Q.itemSize,this.count=Q.count,this.normalized=Q.normalized,this.usage=Q.usage,this.gpuType=Q.gpuType,this}copyAt(Q,$,J){Q*=this.itemSize,J*=$.itemSize;for(let E=0,Z=this.itemSize;E<Z;E++)this.array[Q+E]=$.array[J+E];return this}copyArray(Q){return this.array.set(Q),this}applyMatrix3(Q){if(this.itemSize===2)for(let $=0,J=this.count;$<J;$++)$5.fromBufferAttribute(this,$),$5.applyMatrix3(Q),this.setXY($,$5.x,$5.y);else if(this.itemSize===3)for(let $=0,J=this.count;$<J;$++)j6.fromBufferAttribute(this,$),j6.applyMatrix3(Q),this.setXYZ($,j6.x,j6.y,j6.z);return this}applyMatrix4(Q){for(let $=0,J=this.count;$<J;$++)j6.fromBufferAttribute(this,$),j6.applyMatrix4(Q),this.setXYZ($,j6.x,j6.y,j6.z);return this}applyNormalMatrix(Q){for(let $=0,J=this.count;$<J;$++)j6.fromBufferAttribute(this,$),j6.applyNormalMatrix(Q),this.setXYZ($,j6.x,j6.y,j6.z);return this}transformDirection(Q){for(let $=0,J=this.count;$<J;$++)j6.fromBufferAttribute(this,$),j6.transformDirection(Q),this.setXYZ($,j6.x,j6.y,j6.z);return this}set(Q,$=0){return this.array.set(Q,$),this}getComponent(Q,$){let J=this.array[Q*this.itemSize+$];if(this.normalized)J=KQ(J,this.array);return J}setComponent(Q,$,J){if(this.normalized)J=n8(J,this.array);return this.array[Q*this.itemSize+$]=J,this}getX(Q){let $=this.array[Q*this.itemSize];if(this.normalized)$=KQ($,this.array);return $}setX(Q,$){if(this.normalized)$=n8($,this.array);return this.array[Q*this.itemSize]=$,this}getY(Q){let $=this.array[Q*this.itemSize+1];if(this.normalized)$=KQ($,this.array);return $}setY(Q,$){if(this.normalized)$=n8($,this.array);return this.array[Q*this.itemSize+1]=$,this}getZ(Q){let $=this.array[Q*this.itemSize+2];if(this.normalized)$=KQ($,this.array);return $}setZ(Q,$){if(this.normalized)$=n8($,this.array);return this.array[Q*this.itemSize+2]=$,this}getW(Q){let $=this.array[Q*this.itemSize+3];if(this.normalized)$=KQ($,this.array);return $}setW(Q,$){if(this.normalized)$=n8($,this.array);return this.array[Q*this.itemSize+3]=$,this}setXY(Q,$,J){if(Q*=this.itemSize,this.normalized)$=n8($,this.array),J=n8(J,this.array);return this.array[Q+0]=$,this.array[Q+1]=J,this}setXYZ(Q,$,J,E){if(Q*=this.itemSize,this.normalized)$=n8($,this.array),J=n8(J,this.array),E=n8(E,this.array);return this.array[Q+0]=$,this.array[Q+1]=J,this.array[Q+2]=E,this}setXYZW(Q,$,J,E,Z){if(Q*=this.itemSize,this.normalized)$=n8($,this.array),J=n8(J,this.array),E=n8(E,this.array),Z=n8(Z,this.array);return this.array[Q+0]=$,this.array[Q+1]=J,this.array[Q+2]=E,this.array[Q+3]=Z,this}onUpload(Q){return this.onUploadCallback=Q,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let Q={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")Q.name=this.name;if(this.usage!==35044)Q.usage=this.usage;return Q}}class d5 extends r8{constructor(Q,$,J){super(new Uint16Array(Q),$,J)}}class n5 extends r8{constructor(Q,$,J){super(new Uint32Array(Q),$,J)}}class K8 extends r8{constructor(Q,$,J){super(new Float32Array(Q),$,J)}}var c3=0,V7=new I8,xG=new z6,lE=new T,Z7=new jQ,yK=new jQ,t6=new T;class t8 extends S${constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c3++}),this.uuid=TQ(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(Q){if(Array.isArray(Q))this.index=new((yO(Q))?n5:d5)(Q,1);else this.index=Q;return this}setIndirect(Q){return this.indirect=Q,this}getIndirect(){return this.indirect}getAttribute(Q){return this.attributes[Q]}setAttribute(Q,$){return this.attributes[Q]=$,this}deleteAttribute(Q){return delete this.attributes[Q],this}hasAttribute(Q){return this.attributes[Q]!==void 0}addGroup(Q,$,J=0){this.groups.push({start:Q,count:$,materialIndex:J})}clearGroups(){this.groups=[]}setDrawRange(Q,$){this.drawRange.start=Q,this.drawRange.count=$}applyMatrix4(Q){let $=this.attributes.position;if($!==void 0)$.applyMatrix4(Q),$.needsUpdate=!0;let J=this.attributes.normal;if(J!==void 0){let Z=new Q8().getNormalMatrix(Q);J.applyNormalMatrix(Z),J.needsUpdate=!0}let E=this.attributes.tangent;if(E!==void 0)E.transformDirection(Q),E.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(Q){return V7.makeRotationFromQuaternion(Q),this.applyMatrix4(V7),this}rotateX(Q){return V7.makeRotationX(Q),this.applyMatrix4(V7),this}rotateY(Q){return V7.makeRotationY(Q),this.applyMatrix4(V7),this}rotateZ(Q){return V7.makeRotationZ(Q),this.applyMatrix4(V7),this}translate(Q,$,J){return V7.makeTranslation(Q,$,J),this.applyMatrix4(V7),this}scale(Q,$,J){return V7.makeScale(Q,$,J),this.applyMatrix4(V7),this}lookAt(Q){return xG.lookAt(Q),xG.updateMatrix(),this.applyMatrix4(xG.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lE).negate(),this.translate(lE.x,lE.y,lE.z),this}setFromPoints(Q){let $=this.getAttribute("position");if($===void 0){let J=[];for(let E=0,Z=Q.length;E<Z;E++){let K=Q[E];J.push(K.x,K.y,K.z||0)}this.setAttribute("position",new K8(J,3))}else{let J=Math.min(Q.length,$.count);for(let E=0;E<J;E++){let Z=Q[E];$.setXYZ(E,Z.x,Z.y,Z.z||0)}if(Q.length>$.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");$.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new jQ;let Q=this.attributes.position,$=this.morphAttributes.position;if(Q&&Q.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(Q!==void 0){if(this.boundingBox.setFromBufferAttribute(Q),$)for(let J=0,E=$.length;J<E;J++){let Z=$[J];if(Z7.setFromBufferAttribute(Z),this.morphTargetsRelative)t6.addVectors(this.boundingBox.min,Z7.min),this.boundingBox.expandByPoint(t6),t6.addVectors(this.boundingBox.max,Z7.max),this.boundingBox.expandByPoint(t6);else this.boundingBox.expandByPoint(Z7.min),this.boundingBox.expandByPoint(Z7.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new T$;let Q=this.attributes.position,$=this.morphAttributes.position;if(Q&&Q.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(Q){let J=this.boundingSphere.center;if(Z7.setFromBufferAttribute(Q),$)for(let Z=0,K=$.length;Z<K;Z++){let U=$[Z];if(yK.setFromBufferAttribute(U),this.morphTargetsRelative)t6.addVectors(Z7.min,yK.min),Z7.expandByPoint(t6),t6.addVectors(Z7.max,yK.max),Z7.expandByPoint(t6);else Z7.expandByPoint(yK.min),Z7.expandByPoint(yK.max)}Z7.getCenter(J);let E=0;for(let Z=0,K=Q.count;Z<K;Z++)t6.fromBufferAttribute(Q,Z),E=Math.max(E,J.distanceToSquared(t6));if($)for(let Z=0,K=$.length;Z<K;Z++){let U=$[Z],W=this.morphTargetsRelative;for(let H=0,X=U.count;H<X;H++){if(t6.fromBufferAttribute(U,H),W)lE.fromBufferAttribute(Q,H),t6.add(lE);E=Math.max(E,J.distanceToSquared(t6))}}if(this.boundingSphere.radius=Math.sqrt(E),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let Q=this.index,$=this.attributes;if(Q===null||$.position===void 0||$.normal===void 0||$.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:J,normal:E,uv:Z}=$;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new r8(new Float32Array(4*J.count),4));let K=this.getAttribute("tangent"),U=[],W=[];for(let j=0;j<J.count;j++)U[j]=new T,W[j]=new T;let H=new T,X=new T,N=new T,O=new d0,G=new d0,q=new d0,V=new T,_=new T;function M(j,p,A){H.fromBufferAttribute(J,j),X.fromBufferAttribute(J,p),N.fromBufferAttribute(J,A),O.fromBufferAttribute(Z,j),G.fromBufferAttribute(Z,p),q.fromBufferAttribute(Z,A),X.sub(H),N.sub(H),G.sub(O),q.sub(O);let P=1/(G.x*q.y-q.x*G.y);if(!isFinite(P))return;V.copy(X).multiplyScalar(q.y).addScaledVector(N,-G.y).multiplyScalar(P),_.copy(N).multiplyScalar(G.x).addScaledVector(X,-q.x).multiplyScalar(P),U[j].add(V),U[p].add(V),U[A].add(V),W[j].add(_),W[p].add(_),W[A].add(_)}let Y=this.groups;if(Y.length===0)Y=[{start:0,count:Q.count}];for(let j=0,p=Y.length;j<p;++j){let A=Y[j],P=A.start,b=A.count;for(let Z0=P,K0=P+b;Z0<K0;Z0+=3)M(Q.getX(Z0+0),Q.getX(Z0+1),Q.getX(Z0+2))}let F=new T,D=new T,z=new T,h=new T;function v(j){z.fromBufferAttribute(E,j),h.copy(z);let p=U[j];F.copy(p),F.sub(z.multiplyScalar(z.dot(p))).normalize(),D.crossVectors(h,p);let P=D.dot(W[j])<0?-1:1;K.setXYZW(j,F.x,F.y,F.z,P)}for(let j=0,p=Y.length;j<p;++j){let A=Y[j],P=A.start,b=A.count;for(let Z0=P,K0=P+b;Z0<K0;Z0+=3)v(Q.getX(Z0+0)),v(Q.getX(Z0+1)),v(Q.getX(Z0+2))}}computeVertexNormals(){let Q=this.index,$=this.getAttribute("position");if($!==void 0){let J=this.getAttribute("normal");if(J===void 0)J=new r8(new Float32Array($.count*3),3),this.setAttribute("normal",J);else for(let O=0,G=J.count;O<G;O++)J.setXYZ(O,0,0,0);let E=new T,Z=new T,K=new T,U=new T,W=new T,H=new T,X=new T,N=new T;if(Q)for(let O=0,G=Q.count;O<G;O+=3){let q=Q.getX(O+0),V=Q.getX(O+1),_=Q.getX(O+2);E.fromBufferAttribute($,q),Z.fromBufferAttribute($,V),K.fromBufferAttribute($,_),X.subVectors(K,Z),N.subVectors(E,Z),X.cross(N),U.fromBufferAttribute(J,q),W.fromBufferAttribute(J,V),H.fromBufferAttribute(J,_),U.add(X),W.add(X),H.add(X),J.setXYZ(q,U.x,U.y,U.z),J.setXYZ(V,W.x,W.y,W.z),J.setXYZ(_,H.x,H.y,H.z)}else for(let O=0,G=$.count;O<G;O+=3)E.fromBufferAttribute($,O+0),Z.fromBufferAttribute($,O+1),K.fromBufferAttribute($,O+2),X.subVectors(K,Z),N.subVectors(E,Z),X.cross(N),J.setXYZ(O+0,X.x,X.y,X.z),J.setXYZ(O+1,X.x,X.y,X.z),J.setXYZ(O+2,X.x,X.y,X.z);this.normalizeNormals(),J.needsUpdate=!0}}normalizeNormals(){let Q=this.attributes.normal;for(let $=0,J=Q.count;$<J;$++)t6.fromBufferAttribute(Q,$),t6.normalize(),Q.setXYZ($,t6.x,t6.y,t6.z)}toNonIndexed(){function Q(U,W){let{array:H,itemSize:X,normalized:N}=U,O=new H.constructor(W.length*X),G=0,q=0;for(let V=0,_=W.length;V<_;V++){if(U.isInterleavedBufferAttribute)G=W[V]*U.data.stride+U.offset;else G=W[V]*X;for(let M=0;M<X;M++)O[q++]=H[G++]}return new r8(O,X,N)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let $=new t8,J=this.index.array,E=this.attributes;for(let U in E){let W=E[U],H=Q(W,J);$.setAttribute(U,H)}let Z=this.morphAttributes;for(let U in Z){let W=[],H=Z[U];for(let X=0,N=H.length;X<N;X++){let O=H[X],G=Q(O,J);W.push(G)}$.morphAttributes[U]=W}$.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let U=0,W=K.length;U<W;U++){let H=K[U];$.addGroup(H.start,H.count,H.materialIndex)}return $}toJSON(){let Q={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(Q.uuid=this.uuid,Q.type=this.type,this.name!=="")Q.name=this.name;if(Object.keys(this.userData).length>0)Q.userData=this.userData;if(this.parameters!==void 0){let W=this.parameters;for(let H in W)if(W[H]!==void 0)Q[H]=W[H];return Q}Q.data={attributes:{}};let $=this.index;if($!==null)Q.data.index={type:$.array.constructor.name,array:Array.prototype.slice.call($.array)};let J=this.attributes;for(let W in J){let H=J[W];Q.data.attributes[W]=H.toJSON(Q.data)}let E={},Z=!1;for(let W in this.morphAttributes){let H=this.morphAttributes[W],X=[];for(let N=0,O=H.length;N<O;N++){let G=H[N];X.push(G.toJSON(Q.data))}if(X.length>0)E[W]=X,Z=!0}if(Z)Q.data.morphAttributes=E,Q.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)Q.data.groups=JSON.parse(JSON.stringify(K));let U=this.boundingSphere;if(U!==null)Q.data.boundingSphere={center:U.center.toArray(),radius:U.radius};return Q}clone(){return new this.constructor().copy(this)}copy(Q){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let $={};this.name=Q.name;let J=Q.index;if(J!==null)this.setIndex(J.clone($));let E=Q.attributes;for(let H in E){let X=E[H];this.setAttribute(H,X.clone($))}let Z=Q.morphAttributes;for(let H in Z){let X=[],N=Z[H];for(let O=0,G=N.length;O<G;O++)X.push(N[O].clone($));this.morphAttributes[H]=X}this.morphTargetsRelative=Q.morphTargetsRelative;let K=Q.groups;for(let H=0,X=K.length;H<X;H++){let N=K[H];this.addGroup(N.start,N.count,N.materialIndex)}let U=Q.boundingBox;if(U!==null)this.boundingBox=U.clone();let W=Q.boundingSphere;if(W!==null)this.boundingSphere=W.clone();return this.drawRange.start=Q.drawRange.start,this.drawRange.count=Q.drawRange.count,this.userData=Q.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var eF=new I8,qJ=new p5,J5=new T$,QV=new T,E5=new T,Z5=new T,K5=new T,lG=new T,U5=new T,$V=new T,W5=new T;class V1 extends z6{constructor(Q=new t8,$=new HQ){super();this.isMesh=!0,this.type="Mesh",this.geometry=Q,this.material=$,this.updateMorphTargets()}copy(Q,$){if(super.copy(Q,$),Q.morphTargetInfluences!==void 0)this.morphTargetInfluences=Q.morphTargetInfluences.slice();if(Q.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},Q.morphTargetDictionary);return this.material=Array.isArray(Q.material)?Q.material.slice():Q.material,this.geometry=Q.geometry,this}updateMorphTargets(){let $=this.geometry.morphAttributes,J=Object.keys($);if(J.length>0){let E=$[J[0]];if(E!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,K=E.length;Z<K;Z++){let U=E[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[U]=Z}}}}getVertexPosition(Q,$){let J=this.geometry,E=J.attributes.position,Z=J.morphAttributes.position,K=J.morphTargetsRelative;$.fromBufferAttribute(E,Q);let U=this.morphTargetInfluences;if(Z&&U){U5.set(0,0,0);for(let W=0,H=Z.length;W<H;W++){let X=U[W],N=Z[W];if(X===0)continue;if(lG.fromBufferAttribute(N,Q),K)U5.addScaledVector(lG,X);else U5.addScaledVector(lG.sub($),X)}$.add(U5)}return $}raycast(Q,$){let J=this.geometry,E=this.material,Z=this.matrixWorld;if(E===void 0)return;if(J.boundingSphere===null)J.computeBoundingSphere();if(J5.copy(J.boundingSphere),J5.applyMatrix4(Z),qJ.copy(Q.ray).recast(Q.near),J5.containsPoint(qJ.origin)===!1){if(qJ.intersectSphere(J5,QV)===null)return;if(qJ.origin.distanceToSquared(QV)>(Q.far-Q.near)**2)return}if(eF.copy(Z).invert(),qJ.copy(Q.ray).applyMatrix4(eF),J.boundingBox!==null){if(qJ.intersectsBox(J.boundingBox)===!1)return}this._computeIntersections(Q,$,qJ)}_computeIntersections(Q,$,J){let E,Z=this.geometry,K=this.material,U=Z.index,W=Z.attributes.position,H=Z.attributes.uv,X=Z.attributes.uv1,N=Z.attributes.normal,O=Z.groups,G=Z.drawRange;if(U!==null)if(Array.isArray(K))for(let q=0,V=O.length;q<V;q++){let _=O[q],M=K[_.materialIndex],Y=Math.max(_.start,G.start),F=Math.min(U.count,Math.min(_.start+_.count,G.start+G.count));for(let D=Y,z=F;D<z;D+=3){let h=U.getX(D),v=U.getX(D+1),j=U.getX(D+2);if(E=H5(this,M,Q,J,H,X,N,h,v,j),E)E.faceIndex=Math.floor(D/3),E.face.materialIndex=_.materialIndex,$.push(E)}}else{let q=Math.max(0,G.start),V=Math.min(U.count,G.start+G.count);for(let _=q,M=V;_<M;_+=3){let Y=U.getX(_),F=U.getX(_+1),D=U.getX(_+2);if(E=H5(this,K,Q,J,H,X,N,Y,F,D),E)E.faceIndex=Math.floor(_/3),$.push(E)}}else if(W!==void 0)if(Array.isArray(K))for(let q=0,V=O.length;q<V;q++){let _=O[q],M=K[_.materialIndex],Y=Math.max(_.start,G.start),F=Math.min(W.count,Math.min(_.start+_.count,G.start+G.count));for(let D=Y,z=F;D<z;D+=3){let h=D,v=D+1,j=D+2;if(E=H5(this,M,Q,J,H,X,N,h,v,j),E)E.faceIndex=Math.floor(D/3),E.face.materialIndex=_.materialIndex,$.push(E)}}else{let q=Math.max(0,G.start),V=Math.min(W.count,G.start+G.count);for(let _=q,M=V;_<M;_+=3){let Y=_,F=_+1,D=_+2;if(E=H5(this,K,Q,J,H,X,N,Y,F,D),E)E.faceIndex=Math.floor(_/3),$.push(E)}}}}function i3(Q,$,J,E,Z,K,U,W){let H;if($.side===1)H=E.intersectTriangle(U,K,Z,!0,W);else H=E.intersectTriangle(Z,K,U,$.side===0,W);if(H===null)return null;W5.copy(W),W5.applyMatrix4(Q.matrixWorld);let X=J.ray.origin.distanceTo(W5);if(X<J.near||X>J.far)return null;return{distance:X,point:W5.clone(),object:Q}}function H5(Q,$,J,E,Z,K,U,W,H,X){Q.getVertexPosition(W,E5),Q.getVertexPosition(H,Z5),Q.getVertexPosition(X,K5);let N=i3(Q,$,J,E,E5,Z5,K5,$V);if(N){let O=new T;if(K7.getBarycoord($V,E5,Z5,K5,O),Z)N.uv=K7.getInterpolatedAttribute(Z,W,H,X,O,new d0);if(K)N.uv1=K7.getInterpolatedAttribute(K,W,H,X,O,new d0);if(U){if(N.normal=K7.getInterpolatedAttribute(U,W,H,X,O,new T),N.normal.dot(E.direction)>0)N.normal.multiplyScalar(-1)}let G={a:W,b:H,c:X,normal:new T,materialIndex:0};K7.getNormal(E5,Z5,K5,G.normal),N.face=G,N.barycoord=O}return N}class j9 extends t8{constructor(Q=1,$=1,J=1,E=1,Z=1,K=1){super();this.type="BoxGeometry",this.parameters={width:Q,height:$,depth:J,widthSegments:E,heightSegments:Z,depthSegments:K};let U=this;E=Math.floor(E),Z=Math.floor(Z),K=Math.floor(K);let W=[],H=[],X=[],N=[],O=0,G=0;q("z","y","x",-1,-1,J,$,Q,K,Z,0),q("z","y","x",1,-1,J,$,-Q,K,Z,1),q("x","z","y",1,1,Q,J,$,E,K,2),q("x","z","y",1,-1,Q,J,-$,E,K,3),q("x","y","z",1,-1,Q,$,J,E,Z,4),q("x","y","z",-1,-1,Q,$,-J,E,Z,5),this.setIndex(W),this.setAttribute("position",new K8(H,3)),this.setAttribute("normal",new K8(X,3)),this.setAttribute("uv",new K8(N,2));function q(V,_,M,Y,F,D,z,h,v,j,p){let A=D/v,P=z/j,b=D/2,Z0=z/2,K0=h/2,J0=v+1,_0=j+1,Y0=0,S0=0,H0=new T;for(let e0=0;e0<_0;e0++){let J1=e0*P-Z0;for(let d1=0;d1<J0;d1++){let s1=d1*A-b;H0[V]=s1*Y,H0[_]=J1*F,H0[M]=K0,H.push(H0.x,H0.y,H0.z),H0[V]=0,H0[_]=0,H0[M]=h>0?1:-1,X.push(H0.x,H0.y,H0.z),N.push(d1/v),N.push(1-e0/j),Y0+=1}}for(let e0=0;e0<j;e0++)for(let J1=0;J1<v;J1++){let d1=O+J1+J0*e0,s1=O+J1+J0*(e0+1),q0=O+(J1+1)+J0*(e0+1),T0=O+(J1+1)+J0*e0;W.push(d1,s1,T0),W.push(s1,q0,T0),S0+=6}U.addGroup(G,S0,p),G+=S0,O+=Y0}}copy(Q){return super.copy(Q),this.parameters=Object.assign({},Q.parameters),this}static fromJSON(Q){return new j9(Q.width,Q.height,Q.depth,Q.widthSegments,Q.heightSegments,Q.depthSegments)}}function LJ(Q){let $={};for(let J in Q){$[J]={};for(let E in Q[J]){let Z=Q[J][E];if(Z&&(Z.isColor||Z.isMatrix3||Z.isMatrix4||Z.isVector2||Z.isVector3||Z.isVector4||Z.isTexture||Z.isQuaternion))if(Z.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),$[J][E]=null;else $[J][E]=Z.clone();else if(Array.isArray(Z))$[J][E]=Z.slice();else $[J][E]=Z}}return $}function _9(Q){let $={};for(let J=0;J<Q.length;J++){let E=LJ(Q[J]);for(let Z in E)$[Z]=E[Z]}return $}function o3(Q){let $=[];for(let J=0;J<Q.length;J++)$.push(Q[J].clone());return $}function lO(Q){let $=Q.getRenderTarget();if($===null)return Q.outputColorSpace;if($.isXRRenderTarget===!0)return $.texture.colorSpace;return f8.workingColorSpace}var z_={clone:LJ,merge:_9},s3=`void main() {
      gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,r3=`void main() {
      gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class d9 extends yQ{constructor(Q){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=s3,this.fragmentShader=r3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,Q!==void 0)this.setValues(Q)}copy(Q){return super.copy(Q),this.fragmentShader=Q.fragmentShader,this.vertexShader=Q.vertexShader,this.uniforms=LJ(Q.uniforms),this.uniformsGroups=o3(Q.uniformsGroups),this.defines=Object.assign({},Q.defines),this.wireframe=Q.wireframe,this.wireframeLinewidth=Q.wireframeLinewidth,this.fog=Q.fog,this.lights=Q.lights,this.clipping=Q.clipping,this.extensions=Object.assign({},Q.extensions),this.glslVersion=Q.glslVersion,this}toJSON(Q){let $=super.toJSON(Q);$.glslVersion=this.glslVersion,$.uniforms={};for(let E in this.uniforms){let K=this.uniforms[E].value;if(K&&K.isTexture)$.uniforms[E]={type:"t",value:K.toJSON(Q).uuid};else if(K&&K.isColor)$.uniforms[E]={type:"c",value:K.getHex()};else if(K&&K.isVector2)$.uniforms[E]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)$.uniforms[E]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)$.uniforms[E]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)$.uniforms[E]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)$.uniforms[E]={type:"m4",value:K.toArray()};else $.uniforms[E]={value:K}}if(Object.keys(this.defines).length>0)$.defines=this.defines;$.vertexShader=this.vertexShader,$.fragmentShader=this.fragmentShader,$.lights=this.lights,$.clipping=this.clipping;let J={};for(let E in this.extensions)if(this.extensions[E]===!0)J[E]=!0;if(Object.keys(J).length>0)$.extensions=J;return $}}class c5 extends z6{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new I8,this.projectionMatrix=new I8,this.projectionMatrixInverse=new I8,this.coordinateSystem=2000}copy(Q,$){return super.copy(Q,$),this.matrixWorldInverse.copy(Q.matrixWorldInverse),this.projectionMatrix.copy(Q.projectionMatrix),this.projectionMatrixInverse.copy(Q.projectionMatrixInverse),this.coordinateSystem=Q.coordinateSystem,this}getWorldDirection(Q){return super.getWorldDirection(Q).negate()}updateMatrixWorld(Q){super.updateMatrixWorld(Q),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(Q,$){super.updateWorldMatrix(Q,$),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var I$=new T,JV=new d0,EV=new d0;class V9 extends c5{constructor(Q=50,$=1,J=0.1,E=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=Q,this.zoom=1,this.near=J,this.far=E,this.focus=10,this.aspect=$,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(Q,$){return super.copy(Q,$),this.fov=Q.fov,this.zoom=Q.zoom,this.near=Q.near,this.far=Q.far,this.focus=Q.focus,this.aspect=Q.aspect,this.view=Q.view===null?null:Object.assign({},Q.view),this.filmGauge=Q.filmGauge,this.filmOffset=Q.filmOffset,this}setFocalLength(Q){let $=0.5*this.getFilmHeight()/Q;this.fov=_5*2*Math.atan($),this.updateProjectionMatrix()}getFocalLength(){let Q=Math.tan(VG*0.5*this.fov);return 0.5*this.getFilmHeight()/Q}getEffectiveFOV(){return _5*2*Math.atan(Math.tan(VG*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(Q,$,J){I$.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(I$.x,I$.y).multiplyScalar(-Q/I$.z),I$.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),J.set(I$.x,I$.y).multiplyScalar(-Q/I$.z)}getViewSize(Q,$){return this.getViewBounds(Q,JV,EV),$.subVectors(EV,JV)}setViewOffset(Q,$,J,E,Z,K){if(this.aspect=Q/$,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=Q,this.view.fullHeight=$,this.view.offsetX=J,this.view.offsetY=E,this.view.width=Z,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let Q=this.near,$=Q*Math.tan(VG*0.5*this.fov)/this.zoom,J=2*$,E=this.aspect*J,Z=-0.5*E,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:W,fullHeight:H}=K;Z+=K.offsetX*E/W,$-=K.offsetY*J/H,E*=K.width/W,J*=K.height/H}let U=this.filmOffset;if(U!==0)Z+=Q*U/this.getFilmWidth();this.projectionMatrix.makePerspective(Z,Z+E,$,$-J,Q,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(Q){let $=super.toJSON(Q);if($.object.fov=this.fov,$.object.zoom=this.zoom,$.object.near=this.near,$.object.far=this.far,$.object.focus=this.focus,$.object.aspect=this.aspect,this.view!==null)$.object.view=Object.assign({},this.view);return $.object.filmGauge=this.filmGauge,$.object.filmOffset=this.filmOffset,$}}var bE=-90,gE=1;class bO extends z6{constructor(Q,$,J){super();this.type="CubeCamera",this.renderTarget=J,this.coordinateSystem=null,this.activeMipmapLevel=0;let E=new V9(bE,gE,Q,$);E.layers=this.layers,this.add(E);let Z=new V9(bE,gE,Q,$);Z.layers=this.layers,this.add(Z);let K=new V9(bE,gE,Q,$);K.layers=this.layers,this.add(K);let U=new V9(bE,gE,Q,$);U.layers=this.layers,this.add(U);let W=new V9(bE,gE,Q,$);W.layers=this.layers,this.add(W);let H=new V9(bE,gE,Q,$);H.layers=this.layers,this.add(H)}updateCoordinateSystem(){let Q=this.coordinateSystem,$=this.children.concat(),[J,E,Z,K,U,W]=$;for(let H of $)this.remove(H);if(Q===2000)J.up.set(0,1,0),J.lookAt(1,0,0),E.up.set(0,1,0),E.lookAt(-1,0,0),Z.up.set(0,0,-1),Z.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),U.up.set(0,1,0),U.lookAt(0,0,1),W.up.set(0,1,0),W.lookAt(0,0,-1);else if(Q===2001)J.up.set(0,-1,0),J.lookAt(-1,0,0),E.up.set(0,-1,0),E.lookAt(1,0,0),Z.up.set(0,0,1),Z.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),U.up.set(0,-1,0),U.lookAt(0,0,1),W.up.set(0,-1,0),W.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+Q);for(let H of $)this.add(H),H.updateMatrixWorld()}update(Q,$){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:J,activeMipmapLevel:E}=this;if(this.coordinateSystem!==Q.coordinateSystem)this.coordinateSystem=Q.coordinateSystem,this.updateCoordinateSystem();let[Z,K,U,W,H,X]=this.children,N=Q.getRenderTarget(),O=Q.getActiveCubeFace(),G=Q.getActiveMipmapLevel(),q=Q.xr.enabled;Q.xr.enabled=!1;let V=J.texture.generateMipmaps;J.texture.generateMipmaps=!1,Q.setRenderTarget(J,0,E),Q.render($,Z),Q.setRenderTarget(J,1,E),Q.render($,K),Q.setRenderTarget(J,2,E),Q.render($,U),Q.setRenderTarget(J,3,E),Q.render($,W),Q.setRenderTarget(J,4,E),Q.render($,H),J.texture.generateMipmaps=V,Q.setRenderTarget(J,5,E),Q.render($,X),Q.setRenderTarget(N,O,G),Q.xr.enabled=q,J.texture.needsPMREMUpdate=!0}}class i5 extends H9{constructor(Q,$,J,E,Z,K,U,W,H,X){Q=Q!==void 0?Q:[],$=$!==void 0?$:301;super(Q,$,J,E,Z,K,U,W,H,X);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(Q){this.image=Q}}class gO extends l7{constructor(Q=1,$={}){super(Q,Q,$);this.isWebGLCubeRenderTarget=!0;let J={width:Q,height:Q,depth:1},E=[J,J,J,J,J,J];this.texture=new i5(E,$.mapping,$.wrapS,$.wrapT,$.magFilter,$.minFilter,$.format,$.type,$.anisotropy,$.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=$.generateMipmaps!==void 0?$.generateMipmaps:!1,this.texture.minFilter=$.minFilter!==void 0?$.minFilter:1006}fromEquirectangularTexture(Q,$){this.texture.type=$.type,this.texture.colorSpace=$.colorSpace,this.texture.generateMipmaps=$.generateMipmaps,this.texture.minFilter=$.minFilter,this.texture.magFilter=$.magFilter;let J={uniforms:{tEquirect:{value:null}},vertexShader:`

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
                  `},E=new j9(5,5,5),Z=new d9({name:"CubemapFromEquirect",uniforms:LJ(J.uniforms),vertexShader:J.vertexShader,fragmentShader:J.fragmentShader,side:1,blending:0});Z.uniforms.tEquirect.value=$;let K=new V1(E,Z),U=$.minFilter;if($.minFilter===1008)$.minFilter=1006;return new bO(1,10,this).update(Q,K),$.minFilter=U,K.geometry.dispose(),K.material.dispose(),this}clear(Q,$,J,E){let Z=Q.getRenderTarget();for(let K=0;K<6;K++)Q.setRenderTarget(this,K),Q.clear($,J,E);Q.setRenderTarget(Z)}}class UU{constructor(Q,$=1,J=1000){this.isFog=!0,this.name="",this.color=new g0(Q),this.near=$,this.far=J}clone(){return new UU(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class WU extends z6{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new f9,this.environmentIntensity=1,this.environmentRotation=new f9,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(Q,$){if(super.copy(Q,$),Q.background!==null)this.background=Q.background.clone();if(Q.environment!==null)this.environment=Q.environment.clone();if(Q.fog!==null)this.fog=Q.fog.clone();if(this.backgroundBlurriness=Q.backgroundBlurriness,this.backgroundIntensity=Q.backgroundIntensity,this.backgroundRotation.copy(Q.backgroundRotation),this.environmentIntensity=Q.environmentIntensity,this.environmentRotation.copy(Q.environmentRotation),Q.overrideMaterial!==null)this.overrideMaterial=Q.overrideMaterial.clone();return this.matrixAutoUpdate=Q.matrixAutoUpdate,this}toJSON(Q){let $=super.toJSON(Q);if(this.fog!==null)$.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)$.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)$.object.backgroundIntensity=this.backgroundIntensity;if($.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)$.object.environmentIntensity=this.environmentIntensity;return $.object.environmentRotation=this.environmentRotation.toArray(),$}}class pO{constructor(Q,$){this.isInterleavedBuffer=!0,this.array=Q,this.stride=$,this.count=Q!==void 0?Q.length/$:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=TQ()}onUploadCallback(){}set needsUpdate(Q){if(Q===!0)this.version++}setUsage(Q){return this.usage=Q,this}addUpdateRange(Q,$){this.updateRanges.push({start:Q,count:$})}clearUpdateRanges(){this.updateRanges.length=0}copy(Q){return this.array=new Q.array.constructor(Q.array),this.count=Q.count,this.stride=Q.stride,this.usage=Q.usage,this}copyAt(Q,$,J){Q*=this.stride,J*=$.stride;for(let E=0,Z=this.stride;E<Z;E++)this.array[Q+E]=$.array[J+E];return this}set(Q,$=0){return this.array.set(Q,$),this}clone(Q){if(Q.arrayBuffers===void 0)Q.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=TQ();if(Q.arrayBuffers[this.array.buffer._uuid]===void 0)Q.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let $=new this.array.constructor(Q.arrayBuffers[this.array.buffer._uuid]),J=new this.constructor($,this.stride);return J.setUsage(this.usage),J}onUpload(Q){return this.onUploadCallback=Q,this}toJSON(Q){if(Q.arrayBuffers===void 0)Q.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=TQ();if(Q.arrayBuffers[this.array.buffer._uuid]===void 0)Q.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var T9=new T;class nK{constructor(Q,$,J,E=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=Q,this.itemSize=$,this.offset=J,this.normalized=E}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(Q){this.data.needsUpdate=Q}applyMatrix4(Q){for(let $=0,J=this.data.count;$<J;$++)T9.fromBufferAttribute(this,$),T9.applyMatrix4(Q),this.setXYZ($,T9.x,T9.y,T9.z);return this}applyNormalMatrix(Q){for(let $=0,J=this.count;$<J;$++)T9.fromBufferAttribute(this,$),T9.applyNormalMatrix(Q),this.setXYZ($,T9.x,T9.y,T9.z);return this}transformDirection(Q){for(let $=0,J=this.count;$<J;$++)T9.fromBufferAttribute(this,$),T9.transformDirection(Q),this.setXYZ($,T9.x,T9.y,T9.z);return this}getComponent(Q,$){let J=this.array[Q*this.data.stride+this.offset+$];if(this.normalized)J=KQ(J,this.array);return J}setComponent(Q,$,J){if(this.normalized)J=n8(J,this.array);return this.data.array[Q*this.data.stride+this.offset+$]=J,this}setX(Q,$){if(this.normalized)$=n8($,this.array);return this.data.array[Q*this.data.stride+this.offset]=$,this}setY(Q,$){if(this.normalized)$=n8($,this.array);return this.data.array[Q*this.data.stride+this.offset+1]=$,this}setZ(Q,$){if(this.normalized)$=n8($,this.array);return this.data.array[Q*this.data.stride+this.offset+2]=$,this}setW(Q,$){if(this.normalized)$=n8($,this.array);return this.data.array[Q*this.data.stride+this.offset+3]=$,this}getX(Q){let $=this.data.array[Q*this.data.stride+this.offset];if(this.normalized)$=KQ($,this.array);return $}getY(Q){let $=this.data.array[Q*this.data.stride+this.offset+1];if(this.normalized)$=KQ($,this.array);return $}getZ(Q){let $=this.data.array[Q*this.data.stride+this.offset+2];if(this.normalized)$=KQ($,this.array);return $}getW(Q){let $=this.data.array[Q*this.data.stride+this.offset+3];if(this.normalized)$=KQ($,this.array);return $}setXY(Q,$,J){if(Q=Q*this.data.stride+this.offset,this.normalized)$=n8($,this.array),J=n8(J,this.array);return this.data.array[Q+0]=$,this.data.array[Q+1]=J,this}setXYZ(Q,$,J,E){if(Q=Q*this.data.stride+this.offset,this.normalized)$=n8($,this.array),J=n8(J,this.array),E=n8(E,this.array);return this.data.array[Q+0]=$,this.data.array[Q+1]=J,this.data.array[Q+2]=E,this}setXYZW(Q,$,J,E,Z){if(Q=Q*this.data.stride+this.offset,this.normalized)$=n8($,this.array),J=n8(J,this.array),E=n8(E,this.array),Z=n8(Z,this.array);return this.data.array[Q+0]=$,this.data.array[Q+1]=J,this.data.array[Q+2]=E,this.data.array[Q+3]=Z,this}clone(Q){if(Q===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let $=[];for(let J=0;J<this.count;J++){let E=J*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)$.push(this.data.array[E+Z])}return new r8(new this.array.constructor($),this.itemSize,this.normalized)}else{if(Q.interleavedBuffers===void 0)Q.interleavedBuffers={};if(Q.interleavedBuffers[this.data.uuid]===void 0)Q.interleavedBuffers[this.data.uuid]=this.data.clone(Q);return new nK(Q.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(Q){if(Q===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let $=[];for(let J=0;J<this.count;J++){let E=J*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)$.push(this.data.array[E+Z])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:$,normalized:this.normalized}}else{if(Q.interleavedBuffers===void 0)Q.interleavedBuffers={};if(Q.interleavedBuffers[this.data.uuid]===void 0)Q.interleavedBuffers[this.data.uuid]=this.data.toJSON(Q);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class HU extends yQ{constructor(Q){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new g0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(Q)}copy(Q){return super.copy(Q),this.color.copy(Q.color),this.map=Q.map,this.alphaMap=Q.alphaMap,this.rotation=Q.rotation,this.sizeAttenuation=Q.sizeAttenuation,this.fog=Q.fog,this}}var pE,hK=new T,mE=new T,dE=new T,nE=new d0,uK=new d0,I_=new I8,X5=new T,xK=new T,N5=new T,ZV=new d0,bG=new d0,KV=new d0;class o5 extends z6{constructor(Q=new HU){super();if(this.isSprite=!0,this.type="Sprite",pE===void 0){pE=new t8;let $=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),J=new pO($,5);pE.setIndex([0,1,2,0,2,3]),pE.setAttribute("position",new nK(J,3,0,!1)),pE.setAttribute("uv",new nK(J,2,3,!1))}this.geometry=pE,this.material=Q,this.center=new d0(0.5,0.5)}raycast(Q,$){if(Q.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(mE.setFromMatrixScale(this.matrixWorld),I_.copy(Q.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(Q.camera.matrixWorldInverse,this.matrixWorld),dE.setFromMatrixPosition(this.modelViewMatrix),Q.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)mE.multiplyScalar(-dE.z);let J=this.material.rotation,E,Z;if(J!==0)Z=Math.cos(J),E=Math.sin(J);let K=this.center;Y5(X5.set(-0.5,-0.5,0),dE,K,mE,E,Z),Y5(xK.set(0.5,-0.5,0),dE,K,mE,E,Z),Y5(N5.set(0.5,0.5,0),dE,K,mE,E,Z),ZV.set(0,0),bG.set(1,0),KV.set(1,1);let U=Q.ray.intersectTriangle(X5,xK,N5,!1,hK);if(U===null){if(Y5(xK.set(-0.5,0.5,0),dE,K,mE,E,Z),bG.set(0,1),U=Q.ray.intersectTriangle(X5,N5,xK,!1,hK),U===null)return}let W=Q.ray.origin.distanceTo(hK);if(W<Q.near||W>Q.far)return;$.push({distance:W,point:hK.clone(),uv:K7.getInterpolation(hK,X5,xK,N5,ZV,bG,KV,new d0),face:null,object:this})}copy(Q,$){if(super.copy(Q,$),Q.center!==void 0)this.center.copy(Q.center);return this.material=Q.material,this}}function Y5(Q,$,J,E,Z,K){if(nE.subVectors(Q,J).addScalar(0.5).multiply(E),Z!==void 0)uK.x=K*nE.x-Z*nE.y,uK.y=Z*nE.x+K*nE.y;else uK.copy(nE);Q.copy($),Q.x+=uK.x,Q.y+=uK.y,Q.applyMatrix4(I_)}class mO extends H9{constructor(Q=null,$=1,J=1,E,Z,K,U,W,H=1003,X=1003,N,O){super(null,K,U,W,H,X,E,Z,N,O);this.isDataTexture=!0,this.image={data:Q,width:$,height:J},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class B5 extends r8{constructor(Q,$,J,E=1){super(Q,$,J);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=E}copy(Q){return super.copy(Q),this.meshPerAttribute=Q.meshPerAttribute,this}toJSON(){let Q=super.toJSON();return Q.meshPerAttribute=this.meshPerAttribute,Q.isInstancedBufferAttribute=!0,Q}}var cE=new I8,UV=new I8,G5=[],WV=new jQ,t3=new I8,lK=new V1,bK=new T$;class f$ extends V1{constructor(Q,$,J){super(Q,$);this.isInstancedMesh=!0,this.instanceMatrix=new B5(new Float32Array(J*16),16),this.instanceColor=null,this.morphTexture=null,this.count=J,this.boundingBox=null,this.boundingSphere=null;for(let E=0;E<J;E++)this.setMatrixAt(E,t3)}computeBoundingBox(){let Q=this.geometry,$=this.count;if(this.boundingBox===null)this.boundingBox=new jQ;if(Q.boundingBox===null)Q.computeBoundingBox();this.boundingBox.makeEmpty();for(let J=0;J<$;J++)this.getMatrixAt(J,cE),WV.copy(Q.boundingBox).applyMatrix4(cE),this.boundingBox.union(WV)}computeBoundingSphere(){let Q=this.geometry,$=this.count;if(this.boundingSphere===null)this.boundingSphere=new T$;if(Q.boundingSphere===null)Q.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let J=0;J<$;J++)this.getMatrixAt(J,cE),bK.copy(Q.boundingSphere).applyMatrix4(cE),this.boundingSphere.union(bK)}copy(Q,$){if(super.copy(Q,$),this.instanceMatrix.copy(Q.instanceMatrix),Q.morphTexture!==null)this.morphTexture=Q.morphTexture.clone();if(Q.instanceColor!==null)this.instanceColor=Q.instanceColor.clone();if(this.count=Q.count,Q.boundingBox!==null)this.boundingBox=Q.boundingBox.clone();if(Q.boundingSphere!==null)this.boundingSphere=Q.boundingSphere.clone();return this}getColorAt(Q,$){$.fromArray(this.instanceColor.array,Q*3)}getMatrixAt(Q,$){$.fromArray(this.instanceMatrix.array,Q*16)}getMorphAt(Q,$){let J=$.morphTargetInfluences,E=this.morphTexture.source.data.data,Z=J.length+1,K=Q*Z+1;for(let U=0;U<J.length;U++)J[U]=E[K+U]}raycast(Q,$){let J=this.matrixWorld,E=this.count;if(lK.geometry=this.geometry,lK.material=this.material,lK.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(bK.copy(this.boundingSphere),bK.applyMatrix4(J),Q.ray.intersectsSphere(bK)===!1)return;for(let Z=0;Z<E;Z++){this.getMatrixAt(Z,cE),UV.multiplyMatrices(J,cE),lK.matrixWorld=UV,lK.raycast(Q,G5);for(let K=0,U=G5.length;K<U;K++){let W=G5[K];W.instanceId=Z,W.object=this,$.push(W)}G5.length=0}}setColorAt(Q,$){if(this.instanceColor===null)this.instanceColor=new B5(new Float32Array(this.instanceMatrix.count*3).fill(1),3);$.toArray(this.instanceColor.array,Q*3)}setMatrixAt(Q,$){$.toArray(this.instanceMatrix.array,Q*16)}setMorphAt(Q,$){let J=$.morphTargetInfluences,E=J.length+1;if(this.morphTexture===null)this.morphTexture=new mO(new Float32Array(E*this.count),E,this.count,1028,1015);let Z=this.morphTexture.source.data.data,K=0;for(let H=0;H<J.length;H++)K+=J[H];let U=this.geometry.morphTargetsRelative?1:1-K,W=E*Q;Z[W]=U,Z.set(J,W+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;return this}}var gG=new T,a3=new T,e3=new Q8;class SQ{constructor(Q=new T(1,0,0),$=0){this.isPlane=!0,this.normal=Q,this.constant=$}set(Q,$){return this.normal.copy(Q),this.constant=$,this}setComponents(Q,$,J,E){return this.normal.set(Q,$,J),this.constant=E,this}setFromNormalAndCoplanarPoint(Q,$){return this.normal.copy(Q),this.constant=-$.dot(this.normal),this}setFromCoplanarPoints(Q,$,J){let E=gG.subVectors(J,$).cross(a3.subVectors(Q,$)).normalize();return this.setFromNormalAndCoplanarPoint(E,Q),this}copy(Q){return this.normal.copy(Q.normal),this.constant=Q.constant,this}normalize(){let Q=1/this.normal.length();return this.normal.multiplyScalar(Q),this.constant*=Q,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(Q){return this.normal.dot(Q)+this.constant}distanceToSphere(Q){return this.distanceToPoint(Q.center)-Q.radius}projectPoint(Q,$){return $.copy(Q).addScaledVector(this.normal,-this.distanceToPoint(Q))}intersectLine(Q,$){let J=Q.delta(gG),E=this.normal.dot(J);if(E===0){if(this.distanceToPoint(Q.start)===0)return $.copy(Q.start);return null}let Z=-(Q.start.dot(this.normal)+this.constant)/E;if(Z<0||Z>1)return null;return $.copy(Q.start).addScaledVector(J,Z)}intersectsLine(Q){let $=this.distanceToPoint(Q.start),J=this.distanceToPoint(Q.end);return $<0&&J>0||J<0&&$>0}intersectsBox(Q){return Q.intersectsPlane(this)}intersectsSphere(Q){return Q.intersectsPlane(this)}coplanarPoint(Q){return Q.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(Q,$){let J=$||e3.getNormalMatrix(Q),E=this.coplanarPoint(gG).applyMatrix4(Q),Z=this.normal.applyMatrix3(J).normalize();return this.constant=-E.dot(Z),this}translate(Q){return this.constant-=Q.dot(this.normal),this}equals(Q){return Q.normal.equals(this.normal)&&Q.constant===this.constant}clone(){return new this.constructor().copy(this)}}var DJ=new T$,O5=new T;class XU{constructor(Q=new SQ,$=new SQ,J=new SQ,E=new SQ,Z=new SQ,K=new SQ){this.planes=[Q,$,J,E,Z,K]}set(Q,$,J,E,Z,K){let U=this.planes;return U[0].copy(Q),U[1].copy($),U[2].copy(J),U[3].copy(E),U[4].copy(Z),U[5].copy(K),this}copy(Q){let $=this.planes;for(let J=0;J<6;J++)$[J].copy(Q.planes[J]);return this}setFromProjectionMatrix(Q,$=2000){let J=this.planes,E=Q.elements,Z=E[0],K=E[1],U=E[2],W=E[3],H=E[4],X=E[5],N=E[6],O=E[7],G=E[8],q=E[9],V=E[10],_=E[11],M=E[12],Y=E[13],F=E[14],D=E[15];if(J[0].setComponents(W-Z,O-H,_-G,D-M).normalize(),J[1].setComponents(W+Z,O+H,_+G,D+M).normalize(),J[2].setComponents(W+K,O+X,_+q,D+Y).normalize(),J[3].setComponents(W-K,O-X,_-q,D-Y).normalize(),J[4].setComponents(W-U,O-N,_-V,D-F).normalize(),$===2000)J[5].setComponents(W+U,O+N,_+V,D+F).normalize();else if($===2001)J[5].setComponents(U,N,V,F).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+$);return this}intersectsObject(Q){if(Q.boundingSphere!==void 0){if(Q.boundingSphere===null)Q.computeBoundingSphere();DJ.copy(Q.boundingSphere).applyMatrix4(Q.matrixWorld)}else{let $=Q.geometry;if($.boundingSphere===null)$.computeBoundingSphere();DJ.copy($.boundingSphere).applyMatrix4(Q.matrixWorld)}return this.intersectsSphere(DJ)}intersectsSprite(Q){return DJ.center.set(0,0,0),DJ.radius=0.7071067811865476,DJ.applyMatrix4(Q.matrixWorld),this.intersectsSphere(DJ)}intersectsSphere(Q){let $=this.planes,J=Q.center,E=-Q.radius;for(let Z=0;Z<6;Z++)if($[Z].distanceToPoint(J)<E)return!1;return!0}intersectsBox(Q){let $=this.planes;for(let J=0;J<6;J++){let E=$[J];if(O5.x=E.normal.x>0?Q.max.x:Q.min.x,O5.y=E.normal.y>0?Q.max.y:Q.min.y,O5.z=E.normal.z>0?Q.max.z:Q.min.z,E.distanceToPoint(O5)<0)return!1}return!0}containsPoint(Q){let $=this.planes;for(let J=0;J<6;J++)if($[J].distanceToPoint(Q)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ZZ extends yQ{constructor(Q){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new g0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(Q)}copy(Q){return super.copy(Q),this.color.copy(Q.color),this.map=Q.map,this.alphaMap=Q.alphaMap,this.size=Q.size,this.sizeAttenuation=Q.sizeAttenuation,this.fog=Q.fog,this}}var HV=new I8,iG=new p5,k5=new T$,q5=new T;class KZ extends z6{constructor(Q=new t8,$=new ZZ){super();this.isPoints=!0,this.type="Points",this.geometry=Q,this.material=$,this.updateMorphTargets()}copy(Q,$){return super.copy(Q,$),this.material=Array.isArray(Q.material)?Q.material.slice():Q.material,this.geometry=Q.geometry,this}raycast(Q,$){let J=this.geometry,E=this.matrixWorld,Z=Q.params.Points.threshold,K=J.drawRange;if(J.boundingSphere===null)J.computeBoundingSphere();if(k5.copy(J.boundingSphere),k5.applyMatrix4(E),k5.radius+=Z,Q.ray.intersectsSphere(k5)===!1)return;HV.copy(E).invert(),iG.copy(Q.ray).applyMatrix4(HV);let U=Z/((this.scale.x+this.scale.y+this.scale.z)/3),W=U*U,H=J.index,N=J.attributes.position;if(H!==null){let O=Math.max(0,K.start),G=Math.min(H.count,K.start+K.count);for(let q=O,V=G;q<V;q++){let _=H.getX(q);q5.fromBufferAttribute(N,_),XV(q5,_,W,E,Q,$,this)}}else{let O=Math.max(0,K.start),G=Math.min(N.count,K.start+K.count);for(let q=O,V=G;q<V;q++)q5.fromBufferAttribute(N,q),XV(q5,q,W,E,Q,$,this)}}updateMorphTargets(){let $=this.geometry.morphAttributes,J=Object.keys($);if(J.length>0){let E=$[J[0]];if(E!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,K=E.length;Z<K;Z++){let U=E[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[U]=Z}}}}}function XV(Q,$,J,E,Z,K,U){let W=iG.distanceSqToPoint(Q);if(W<J){let H=new T;iG.closestPointToPoint(Q,H),H.applyMatrix4(E);let X=Z.ray.origin.distanceTo(H);if(X<Z.near||X>Z.far)return;K.push({distance:X,distanceToRay:Math.sqrt(W),point:H,index:$,face:null,faceIndex:null,barycoord:null,object:U})}}class O6 extends z6{constructor(){super();this.isGroup=!0,this.type="Group"}}class NU extends H9{constructor(Q,$,J,E,Z,K,U,W,H){super(Q,$,J,E,Z,K,U,W,H);this.isCanvasTexture=!0,this.needsUpdate=!0}}class s5 extends H9{constructor(Q,$,J,E,Z,K,U,W,H,X=1026){if(X!==1026&&X!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(J===void 0&&X===1026)J=1014;if(J===void 0&&X===1027)J=1020;super(null,E,Z,K,U,W,X,J,H);this.isDepthTexture=!0,this.image={width:Q,height:$},this.magFilter=U!==void 0?U:1003,this.minFilter=W!==void 0?W:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(Q){return super.copy(Q),this.compareFunction=Q.compareFunction,this}toJSON(Q){let $=super.toJSON(Q);if(this.compareFunction!==null)$.compareFunction=this.compareFunction;return $}}class _7{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(Q,$){let J=this.getUtoTmapping(Q);return this.getPoint(J,$)}getPoints(Q=5){let $=[];for(let J=0;J<=Q;J++)$.push(this.getPoint(J/Q));return $}getSpacedPoints(Q=5){let $=[];for(let J=0;J<=Q;J++)$.push(this.getPointAt(J/Q));return $}getLength(){let Q=this.getLengths();return Q[Q.length-1]}getLengths(Q=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===Q+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let $=[],J,E=this.getPoint(0),Z=0;$.push(0);for(let K=1;K<=Q;K++)J=this.getPoint(K/Q),Z+=J.distanceTo(E),$.push(Z),E=J;return this.cacheArcLengths=$,$}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(Q,$){let J=this.getLengths(),E=0,Z=J.length,K;if($)K=$;else K=Q*J[Z-1];let U=0,W=Z-1,H;while(U<=W)if(E=Math.floor(U+(W-U)/2),H=J[E]-K,H<0)U=E+1;else if(H>0)W=E-1;else{W=E;break}if(E=W,J[E]===K)return E/(Z-1);let X=J[E],O=J[E+1]-X,G=(K-X)/O;return(E+G)/(Z-1)}getTangent(Q,$){let E=Q-0.0001,Z=Q+0.0001;if(E<0)E=0;if(Z>1)Z=1;let K=this.getPoint(E),U=this.getPoint(Z),W=$||(K.isVector2?new d0:new T);return W.copy(U).sub(K).normalize(),W}getTangentAt(Q,$){let J=this.getUtoTmapping(Q);return this.getTangent(J,$)}computeFrenetFrames(Q,$){let J=new T,E=[],Z=[],K=[],U=new T,W=new I8;for(let G=0;G<=Q;G++){let q=G/Q;E[G]=this.getTangentAt(q,new T)}Z[0]=new T,K[0]=new T;let H=Number.MAX_VALUE,X=Math.abs(E[0].x),N=Math.abs(E[0].y),O=Math.abs(E[0].z);if(X<=H)H=X,J.set(1,0,0);if(N<=H)H=N,J.set(0,1,0);if(O<=H)J.set(0,0,1);U.crossVectors(E[0],J).normalize(),Z[0].crossVectors(E[0],U),K[0].crossVectors(E[0],Z[0]);for(let G=1;G<=Q;G++){if(Z[G]=Z[G-1].clone(),K[G]=K[G-1].clone(),U.crossVectors(E[G-1],E[G]),U.length()>Number.EPSILON){U.normalize();let q=Math.acos(D8(E[G-1].dot(E[G]),-1,1));Z[G].applyMatrix4(W.makeRotationAxis(U,q))}K[G].crossVectors(E[G],Z[G])}if($===!0){let G=Math.acos(D8(Z[0].dot(Z[Q]),-1,1));if(G/=Q,E[0].dot(U.crossVectors(Z[0],Z[Q]))>0)G=-G;for(let q=1;q<=Q;q++)Z[q].applyMatrix4(W.makeRotationAxis(E[q],G*q)),K[q].crossVectors(E[q],Z[q])}return{tangents:E,normals:Z,binormals:K}}clone(){return new this.constructor().copy(this)}copy(Q){return this.arcLengthDivisions=Q.arcLengthDivisions,this}toJSON(){let Q={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return Q.arcLengthDivisions=this.arcLengthDivisions,Q.type=this.type,Q}fromJSON(Q){return this.arcLengthDivisions=Q.arcLengthDivisions,this}}class YU extends _7{constructor(Q=0,$=0,J=1,E=1,Z=0,K=Math.PI*2,U=!1,W=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=Q,this.aY=$,this.xRadius=J,this.yRadius=E,this.aStartAngle=Z,this.aEndAngle=K,this.aClockwise=U,this.aRotation=W}getPoint(Q,$=new d0){let J=$,E=Math.PI*2,Z=this.aEndAngle-this.aStartAngle,K=Math.abs(Z)<Number.EPSILON;while(Z<0)Z+=E;while(Z>E)Z-=E;if(Z<Number.EPSILON)if(K)Z=0;else Z=E;if(this.aClockwise===!0&&!K)if(Z===E)Z=-E;else Z=Z-E;let U=this.aStartAngle+Q*Z,W=this.aX+this.xRadius*Math.cos(U),H=this.aY+this.yRadius*Math.sin(U);if(this.aRotation!==0){let X=Math.cos(this.aRotation),N=Math.sin(this.aRotation),O=W-this.aX,G=H-this.aY;W=O*X-G*N+this.aX,H=O*N+G*X+this.aY}return J.set(W,H)}copy(Q){return super.copy(Q),this.aX=Q.aX,this.aY=Q.aY,this.xRadius=Q.xRadius,this.yRadius=Q.yRadius,this.aStartAngle=Q.aStartAngle,this.aEndAngle=Q.aEndAngle,this.aClockwise=Q.aClockwise,this.aRotation=Q.aRotation,this}toJSON(){let Q=super.toJSON();return Q.aX=this.aX,Q.aY=this.aY,Q.xRadius=this.xRadius,Q.yRadius=this.yRadius,Q.aStartAngle=this.aStartAngle,Q.aEndAngle=this.aEndAngle,Q.aClockwise=this.aClockwise,Q.aRotation=this.aRotation,Q}fromJSON(Q){return super.fromJSON(Q),this.aX=Q.aX,this.aY=Q.aY,this.xRadius=Q.xRadius,this.yRadius=Q.yRadius,this.aStartAngle=Q.aStartAngle,this.aEndAngle=Q.aEndAngle,this.aClockwise=Q.aClockwise,this.aRotation=Q.aRotation,this}}class dO extends YU{constructor(Q,$,J,E,Z,K){super(Q,$,J,J,E,Z,K);this.isArcCurve=!0,this.type="ArcCurve"}}function nO(){let Q=0,$=0,J=0,E=0;function Z(K,U,W,H){Q=K,$=W,J=-3*K+3*U-2*W-H,E=2*K-2*U+W+H}return{initCatmullRom:function(K,U,W,H,X){Z(U,W,X*(W-K),X*(H-U))},initNonuniformCatmullRom:function(K,U,W,H,X,N,O){let G=(U-K)/X-(W-K)/(X+N)+(W-U)/N,q=(W-U)/N-(H-U)/(N+O)+(H-W)/O;G*=N,q*=N,Z(U,W,G,q)},calc:function(K){let U=K*K,W=U*K;return Q+$*K+J*U+E*W}}}var D5=new T,pG=new nO,mG=new nO,dG=new nO;class cO extends _7{constructor(Q=[],$=!1,J="centripetal",E=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=Q,this.closed=$,this.curveType=J,this.tension=E}getPoint(Q,$=new T){let J=$,E=this.points,Z=E.length,K=(Z-(this.closed?0:1))*Q,U=Math.floor(K),W=K-U;if(this.closed)U+=U>0?0:(Math.floor(Math.abs(U)/Z)+1)*Z;else if(W===0&&U===Z-1)U=Z-2,W=1;let H,X;if(this.closed||U>0)H=E[(U-1)%Z];else D5.subVectors(E[0],E[1]).add(E[0]),H=D5;let N=E[U%Z],O=E[(U+1)%Z];if(this.closed||U+2<Z)X=E[(U+2)%Z];else D5.subVectors(E[Z-1],E[Z-2]).add(E[Z-1]),X=D5;if(this.curveType==="centripetal"||this.curveType==="chordal"){let G=this.curveType==="chordal"?0.5:0.25,q=Math.pow(H.distanceToSquared(N),G),V=Math.pow(N.distanceToSquared(O),G),_=Math.pow(O.distanceToSquared(X),G);if(V<0.0001)V=1;if(q<0.0001)q=V;if(_<0.0001)_=V;pG.initNonuniformCatmullRom(H.x,N.x,O.x,X.x,q,V,_),mG.initNonuniformCatmullRom(H.y,N.y,O.y,X.y,q,V,_),dG.initNonuniformCatmullRom(H.z,N.z,O.z,X.z,q,V,_)}else if(this.curveType==="catmullrom")pG.initCatmullRom(H.x,N.x,O.x,X.x,this.tension),mG.initCatmullRom(H.y,N.y,O.y,X.y,this.tension),dG.initCatmullRom(H.z,N.z,O.z,X.z,this.tension);return J.set(pG.calc(W),mG.calc(W),dG.calc(W)),J}copy(Q){super.copy(Q),this.points=[];for(let $=0,J=Q.points.length;$<J;$++){let E=Q.points[$];this.points.push(E.clone())}return this.closed=Q.closed,this.curveType=Q.curveType,this.tension=Q.tension,this}toJSON(){let Q=super.toJSON();Q.points=[];for(let $=0,J=this.points.length;$<J;$++){let E=this.points[$];Q.points.push(E.toArray())}return Q.closed=this.closed,Q.curveType=this.curveType,Q.tension=this.tension,Q}fromJSON(Q){super.fromJSON(Q),this.points=[];for(let $=0,J=Q.points.length;$<J;$++){let E=Q.points[$];this.points.push(new T().fromArray(E))}return this.closed=Q.closed,this.curveType=Q.curveType,this.tension=Q.tension,this}}function NV(Q,$,J,E,Z){let K=(E-$)*0.5,U=(Z-J)*0.5,W=Q*Q,H=Q*W;return(2*J-2*E+K+U)*H+(-3*J+3*E-2*K-U)*W+K*Q+J}function QR(Q,$){let J=1-Q;return J*J*$}function $R(Q,$){return 2*(1-Q)*Q*$}function JR(Q,$){return Q*Q*$}function pK(Q,$,J,E){return QR(Q,$)+$R(Q,J)+JR(Q,E)}function ER(Q,$){let J=1-Q;return J*J*J*$}function ZR(Q,$){let J=1-Q;return 3*J*J*Q*$}function KR(Q,$){return 3*(1-Q)*Q*Q*$}function UR(Q,$){return Q*Q*Q*$}function mK(Q,$,J,E,Z){return ER(Q,$)+ZR(Q,J)+KR(Q,E)+UR(Q,Z)}class r5 extends _7{constructor(Q=new d0,$=new d0,J=new d0,E=new d0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=Q,this.v1=$,this.v2=J,this.v3=E}getPoint(Q,$=new d0){let J=$,E=this.v0,Z=this.v1,K=this.v2,U=this.v3;return J.set(mK(Q,E.x,Z.x,K.x,U.x),mK(Q,E.y,Z.y,K.y,U.y)),J}copy(Q){return super.copy(Q),this.v0.copy(Q.v0),this.v1.copy(Q.v1),this.v2.copy(Q.v2),this.v3.copy(Q.v3),this}toJSON(){let Q=super.toJSON();return Q.v0=this.v0.toArray(),Q.v1=this.v1.toArray(),Q.v2=this.v2.toArray(),Q.v3=this.v3.toArray(),Q}fromJSON(Q){return super.fromJSON(Q),this.v0.fromArray(Q.v0),this.v1.fromArray(Q.v1),this.v2.fromArray(Q.v2),this.v3.fromArray(Q.v3),this}}class iO extends _7{constructor(Q=new T,$=new T,J=new T,E=new T){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=Q,this.v1=$,this.v2=J,this.v3=E}getPoint(Q,$=new T){let J=$,E=this.v0,Z=this.v1,K=this.v2,U=this.v3;return J.set(mK(Q,E.x,Z.x,K.x,U.x),mK(Q,E.y,Z.y,K.y,U.y),mK(Q,E.z,Z.z,K.z,U.z)),J}copy(Q){return super.copy(Q),this.v0.copy(Q.v0),this.v1.copy(Q.v1),this.v2.copy(Q.v2),this.v3.copy(Q.v3),this}toJSON(){let Q=super.toJSON();return Q.v0=this.v0.toArray(),Q.v1=this.v1.toArray(),Q.v2=this.v2.toArray(),Q.v3=this.v3.toArray(),Q}fromJSON(Q){return super.fromJSON(Q),this.v0.fromArray(Q.v0),this.v1.fromArray(Q.v1),this.v2.fromArray(Q.v2),this.v3.fromArray(Q.v3),this}}class t5 extends _7{constructor(Q=new d0,$=new d0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=Q,this.v2=$}getPoint(Q,$=new d0){let J=$;if(Q===1)J.copy(this.v2);else J.copy(this.v2).sub(this.v1),J.multiplyScalar(Q).add(this.v1);return J}getPointAt(Q,$){return this.getPoint(Q,$)}getTangent(Q,$=new d0){return $.subVectors(this.v2,this.v1).normalize()}getTangentAt(Q,$){return this.getTangent(Q,$)}copy(Q){return super.copy(Q),this.v1.copy(Q.v1),this.v2.copy(Q.v2),this}toJSON(){let Q=super.toJSON();return Q.v1=this.v1.toArray(),Q.v2=this.v2.toArray(),Q}fromJSON(Q){return super.fromJSON(Q),this.v1.fromArray(Q.v1),this.v2.fromArray(Q.v2),this}}class oO extends _7{constructor(Q=new T,$=new T){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=Q,this.v2=$}getPoint(Q,$=new T){let J=$;if(Q===1)J.copy(this.v2);else J.copy(this.v2).sub(this.v1),J.multiplyScalar(Q).add(this.v1);return J}getPointAt(Q,$){return this.getPoint(Q,$)}getTangent(Q,$=new T){return $.subVectors(this.v2,this.v1).normalize()}getTangentAt(Q,$){return this.getTangent(Q,$)}copy(Q){return super.copy(Q),this.v1.copy(Q.v1),this.v2.copy(Q.v2),this}toJSON(){let Q=super.toJSON();return Q.v1=this.v1.toArray(),Q.v2=this.v2.toArray(),Q}fromJSON(Q){return super.fromJSON(Q),this.v1.fromArray(Q.v1),this.v2.fromArray(Q.v2),this}}class a5 extends _7{constructor(Q=new d0,$=new d0,J=new d0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=Q,this.v1=$,this.v2=J}getPoint(Q,$=new d0){let J=$,E=this.v0,Z=this.v1,K=this.v2;return J.set(pK(Q,E.x,Z.x,K.x),pK(Q,E.y,Z.y,K.y)),J}copy(Q){return super.copy(Q),this.v0.copy(Q.v0),this.v1.copy(Q.v1),this.v2.copy(Q.v2),this}toJSON(){let Q=super.toJSON();return Q.v0=this.v0.toArray(),Q.v1=this.v1.toArray(),Q.v2=this.v2.toArray(),Q}fromJSON(Q){return super.fromJSON(Q),this.v0.fromArray(Q.v0),this.v1.fromArray(Q.v1),this.v2.fromArray(Q.v2),this}}class sO extends _7{constructor(Q=new T,$=new T,J=new T){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=Q,this.v1=$,this.v2=J}getPoint(Q,$=new T){let J=$,E=this.v0,Z=this.v1,K=this.v2;return J.set(pK(Q,E.x,Z.x,K.x),pK(Q,E.y,Z.y,K.y),pK(Q,E.z,Z.z,K.z)),J}copy(Q){return super.copy(Q),this.v0.copy(Q.v0),this.v1.copy(Q.v1),this.v2.copy(Q.v2),this}toJSON(){let Q=super.toJSON();return Q.v0=this.v0.toArray(),Q.v1=this.v1.toArray(),Q.v2=this.v2.toArray(),Q}fromJSON(Q){return super.fromJSON(Q),this.v0.fromArray(Q.v0),this.v1.fromArray(Q.v1),this.v2.fromArray(Q.v2),this}}class e5 extends _7{constructor(Q=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=Q}getPoint(Q,$=new d0){let J=$,E=this.points,Z=(E.length-1)*Q,K=Math.floor(Z),U=Z-K,W=E[K===0?K:K-1],H=E[K],X=E[K>E.length-2?E.length-1:K+1],N=E[K>E.length-3?E.length-1:K+2];return J.set(NV(U,W.x,H.x,X.x,N.x),NV(U,W.y,H.y,X.y,N.y)),J}copy(Q){super.copy(Q),this.points=[];for(let $=0,J=Q.points.length;$<J;$++){let E=Q.points[$];this.points.push(E.clone())}return this}toJSON(){let Q=super.toJSON();Q.points=[];for(let $=0,J=this.points.length;$<J;$++){let E=this.points[$];Q.points.push(E.toArray())}return Q}fromJSON(Q){super.fromJSON(Q),this.points=[];for(let $=0,J=Q.points.length;$<J;$++){let E=Q.points[$];this.points.push(new d0().fromArray(E))}return this}}var YV=Object.freeze({__proto__:null,ArcCurve:dO,CatmullRomCurve3:cO,CubicBezierCurve:r5,CubicBezierCurve3:iO,EllipseCurve:YU,LineCurve:t5,LineCurve3:oO,QuadraticBezierCurve:a5,QuadraticBezierCurve3:sO,SplineCurve:e5});class rO extends _7{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(Q){this.curves.push(Q)}closePath(){let Q=this.curves[0].getPoint(0),$=this.curves[this.curves.length-1].getPoint(1);if(!Q.equals($)){let J=Q.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new YV[J]($,Q))}return this}getPoint(Q,$){let J=Q*this.getLength(),E=this.getCurveLengths(),Z=0;while(Z<E.length){if(E[Z]>=J){let K=E[Z]-J,U=this.curves[Z],W=U.getLength(),H=W===0?0:1-K/W;return U.getPointAt(H,$)}Z++}return null}getLength(){let Q=this.getCurveLengths();return Q[Q.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let Q=[],$=0;for(let J=0,E=this.curves.length;J<E;J++)$+=this.curves[J].getLength(),Q.push($);return this.cacheLengths=Q,Q}getSpacedPoints(Q=40){let $=[];for(let J=0;J<=Q;J++)$.push(this.getPoint(J/Q));if(this.autoClose)$.push($[0]);return $}getPoints(Q=12){let $=[],J;for(let E=0,Z=this.curves;E<Z.length;E++){let K=Z[E],U=K.isEllipseCurve?Q*2:K.isLineCurve||K.isLineCurve3?1:K.isSplineCurve?Q*K.points.length:Q,W=K.getPoints(U);for(let H=0;H<W.length;H++){let X=W[H];if(J&&J.equals(X))continue;$.push(X),J=X}}if(this.autoClose&&$.length>1&&!$[$.length-1].equals($[0]))$.push($[0]);return $}copy(Q){super.copy(Q),this.curves=[];for(let $=0,J=Q.curves.length;$<J;$++){let E=Q.curves[$];this.curves.push(E.clone())}return this.autoClose=Q.autoClose,this}toJSON(){let Q=super.toJSON();Q.autoClose=this.autoClose,Q.curves=[];for(let $=0,J=this.curves.length;$<J;$++){let E=this.curves[$];Q.curves.push(E.toJSON())}return Q}fromJSON(Q){super.fromJSON(Q),this.autoClose=Q.autoClose,this.curves=[];for(let $=0,J=Q.curves.length;$<J;$++){let E=Q.curves[$];this.curves.push(new YV[E.type]().fromJSON(E))}return this}}class cK extends rO{constructor(Q){super();if(this.type="Path",this.currentPoint=new d0,Q)this.setFromPoints(Q)}setFromPoints(Q){this.moveTo(Q[0].x,Q[0].y);for(let $=1,J=Q.length;$<J;$++)this.lineTo(Q[$].x,Q[$].y);return this}moveTo(Q,$){return this.currentPoint.set(Q,$),this}lineTo(Q,$){let J=new t5(this.currentPoint.clone(),new d0(Q,$));return this.curves.push(J),this.currentPoint.set(Q,$),this}quadraticCurveTo(Q,$,J,E){let Z=new a5(this.currentPoint.clone(),new d0(Q,$),new d0(J,E));return this.curves.push(Z),this.currentPoint.set(J,E),this}bezierCurveTo(Q,$,J,E,Z,K){let U=new r5(this.currentPoint.clone(),new d0(Q,$),new d0(J,E),new d0(Z,K));return this.curves.push(U),this.currentPoint.set(Z,K),this}splineThru(Q){let $=[this.currentPoint.clone()].concat(Q),J=new e5($);return this.curves.push(J),this.currentPoint.copy(Q[Q.length-1]),this}arc(Q,$,J,E,Z,K){let U=this.currentPoint.x,W=this.currentPoint.y;return this.absarc(Q+U,$+W,J,E,Z,K),this}absarc(Q,$,J,E,Z,K){return this.absellipse(Q,$,J,J,E,Z,K),this}ellipse(Q,$,J,E,Z,K,U,W){let H=this.currentPoint.x,X=this.currentPoint.y;return this.absellipse(Q+H,$+X,J,E,Z,K,U,W),this}absellipse(Q,$,J,E,Z,K,U,W){let H=new YU(Q,$,J,E,Z,K,U,W);if(this.curves.length>0){let N=H.getPoint(0);if(!N.equals(this.currentPoint))this.lineTo(N.x,N.y)}this.curves.push(H);let X=H.getPoint(1);return this.currentPoint.copy(X),this}copy(Q){return super.copy(Q),this.currentPoint.copy(Q.currentPoint),this}toJSON(){let Q=super.toJSON();return Q.currentPoint=this.currentPoint.toArray(),Q}fromJSON(Q){return super.fromJSON(Q),this.currentPoint.fromArray(Q.currentPoint),this}}class QX extends t8{constructor(Q=[new d0(0,-0.5),new d0(0.5,0),new d0(0,0.5)],$=12,J=0,E=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:Q,segments:$,phiStart:J,phiLength:E},$=Math.floor($),E=D8(E,0,Math.PI*2);let Z=[],K=[],U=[],W=[],H=[],X=1/$,N=new T,O=new d0,G=new T,q=new T,V=new T,_=0,M=0;for(let Y=0;Y<=Q.length-1;Y++)switch(Y){case 0:_=Q[Y+1].x-Q[Y].x,M=Q[Y+1].y-Q[Y].y,G.x=M*1,G.y=-_,G.z=M*0,V.copy(G),G.normalize(),W.push(G.x,G.y,G.z);break;case Q.length-1:W.push(V.x,V.y,V.z);break;default:_=Q[Y+1].x-Q[Y].x,M=Q[Y+1].y-Q[Y].y,G.x=M*1,G.y=-_,G.z=M*0,q.copy(G),G.x+=V.x,G.y+=V.y,G.z+=V.z,G.normalize(),W.push(G.x,G.y,G.z),V.copy(q)}for(let Y=0;Y<=$;Y++){let F=J+Y*X*E,D=Math.sin(F),z=Math.cos(F);for(let h=0;h<=Q.length-1;h++){N.x=Q[h].x*D,N.y=Q[h].y,N.z=Q[h].x*z,K.push(N.x,N.y,N.z),O.x=Y/$,O.y=h/(Q.length-1),U.push(O.x,O.y);let v=W[3*h+0]*D,j=W[3*h+1],p=W[3*h+0]*z;H.push(v,j,p)}}for(let Y=0;Y<$;Y++)for(let F=0;F<Q.length-1;F++){let D=F+Y*Q.length,z=D,h=D+Q.length,v=D+Q.length+1,j=D+1;Z.push(z,h,j),Z.push(v,j,h)}this.setIndex(Z),this.setAttribute("position",new K8(K,3)),this.setAttribute("uv",new K8(U,2)),this.setAttribute("normal",new K8(H,3))}copy(Q){return super.copy(Q),this.parameters=Object.assign({},Q.parameters),this}static fromJSON(Q){return new QX(Q.points,Q.segments,Q.phiStart,Q.phiLength)}}class UZ extends QX{constructor(Q=1,$=1,J=4,E=8){let Z=new cK;Z.absarc(0,-$/2,Q,Math.PI*1.5,0),Z.absarc(0,$/2,Q,0,Math.PI*0.5);super(Z.getPoints(J),E);this.type="CapsuleGeometry",this.parameters={radius:Q,length:$,capSegments:J,radialSegments:E}}static fromJSON(Q){return new UZ(Q.radius,Q.length,Q.capSegments,Q.radialSegments)}}class WZ extends t8{constructor(Q=1,$=32,J=0,E=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:Q,segments:$,thetaStart:J,thetaLength:E},$=Math.max(3,$);let Z=[],K=[],U=[],W=[],H=new T,X=new d0;K.push(0,0,0),U.push(0,0,1),W.push(0.5,0.5);for(let N=0,O=3;N<=$;N++,O+=3){let G=J+N/$*E;H.x=Q*Math.cos(G),H.y=Q*Math.sin(G),K.push(H.x,H.y,H.z),U.push(0,0,1),X.x=(K[O]/Q+1)/2,X.y=(K[O+1]/Q+1)/2,W.push(X.x,X.y)}for(let N=1;N<=$;N++)Z.push(N,N+1,0);this.setIndex(Z),this.setAttribute("position",new K8(K,3)),this.setAttribute("normal",new K8(U,3)),this.setAttribute("uv",new K8(W,2))}copy(Q){return super.copy(Q),this.parameters=Object.assign({},Q.parameters),this}static fromJSON(Q){return new WZ(Q.radius,Q.segments,Q.thetaStart,Q.thetaLength)}}class X9 extends t8{constructor(Q=1,$=1,J=1,E=32,Z=1,K=!1,U=0,W=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:Q,radiusBottom:$,height:J,radialSegments:E,heightSegments:Z,openEnded:K,thetaStart:U,thetaLength:W};let H=this;E=Math.floor(E),Z=Math.floor(Z);let X=[],N=[],O=[],G=[],q=0,V=[],_=J/2,M=0;if(Y(),K===!1){if(Q>0)F(!0);if($>0)F(!1)}this.setIndex(X),this.setAttribute("position",new K8(N,3)),this.setAttribute("normal",new K8(O,3)),this.setAttribute("uv",new K8(G,2));function Y(){let D=new T,z=new T,h=0,v=($-Q)/J;for(let j=0;j<=Z;j++){let p=[],A=j/Z,P=A*($-Q)+Q;for(let b=0;b<=E;b++){let Z0=b/E,K0=Z0*W+U,J0=Math.sin(K0),_0=Math.cos(K0);z.x=P*J0,z.y=-A*J+_,z.z=P*_0,N.push(z.x,z.y,z.z),D.set(J0,v,_0).normalize(),O.push(D.x,D.y,D.z),G.push(Z0,1-A),p.push(q++)}V.push(p)}for(let j=0;j<E;j++)for(let p=0;p<Z;p++){let A=V[p][j],P=V[p+1][j],b=V[p+1][j+1],Z0=V[p][j+1];if(Q>0||p!==0)X.push(A,P,Z0),h+=3;if($>0||p!==Z-1)X.push(P,b,Z0),h+=3}H.addGroup(M,h,0),M+=h}function F(D){let z=q,h=new d0,v=new T,j=0,p=D===!0?Q:$,A=D===!0?1:-1;for(let b=1;b<=E;b++)N.push(0,_*A,0),O.push(0,A,0),G.push(0.5,0.5),q++;let P=q;for(let b=0;b<=E;b++){let K0=b/E*W+U,J0=Math.cos(K0),_0=Math.sin(K0);v.x=p*_0,v.y=_*A,v.z=p*J0,N.push(v.x,v.y,v.z),O.push(0,A,0),h.x=J0*0.5+0.5,h.y=_0*0.5*A+0.5,G.push(h.x,h.y),q++}for(let b=0;b<E;b++){let Z0=z+b,K0=P+b;if(D===!0)X.push(K0,K0+1,Z0);else X.push(K0+1,K0,Z0);j+=3}H.addGroup(M,j,D===!0?1:2),M+=j}}copy(Q){return super.copy(Q),this.parameters=Object.assign({},Q.parameters),this}static fromJSON(Q){return new X9(Q.radiusTop,Q.radiusBottom,Q.height,Q.radialSegments,Q.heightSegments,Q.openEnded,Q.thetaStart,Q.thetaLength)}}class v$ extends X9{constructor(Q=1,$=1,J=32,E=1,Z=!1,K=0,U=Math.PI*2){super(0,Q,$,J,E,Z,K,U);this.type="ConeGeometry",this.parameters={radius:Q,height:$,radialSegments:J,heightSegments:E,openEnded:Z,thetaStart:K,thetaLength:U}}static fromJSON(Q){return new v$(Q.radius,Q.height,Q.radialSegments,Q.heightSegments,Q.openEnded,Q.thetaStart,Q.thetaLength)}}class $X extends t8{constructor(Q=[],$=[],J=1,E=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:Q,indices:$,radius:J,detail:E};let Z=[],K=[];if(U(E),H(J),X(),this.setAttribute("position",new K8(Z,3)),this.setAttribute("normal",new K8(Z.slice(),3)),this.setAttribute("uv",new K8(K,2)),E===0)this.computeVertexNormals();else this.normalizeNormals();function U(Y){let F=new T,D=new T,z=new T;for(let h=0;h<$.length;h+=3)G($[h+0],F),G($[h+1],D),G($[h+2],z),W(F,D,z,Y)}function W(Y,F,D,z){let h=z+1,v=[];for(let j=0;j<=h;j++){v[j]=[];let p=Y.clone().lerp(D,j/h),A=F.clone().lerp(D,j/h),P=h-j;for(let b=0;b<=P;b++)if(b===0&&j===h)v[j][b]=p;else v[j][b]=p.clone().lerp(A,b/P)}for(let j=0;j<h;j++)for(let p=0;p<2*(h-j)-1;p++){let A=Math.floor(p/2);if(p%2===0)O(v[j][A+1]),O(v[j+1][A]),O(v[j][A]);else O(v[j][A+1]),O(v[j+1][A+1]),O(v[j+1][A])}}function H(Y){let F=new T;for(let D=0;D<Z.length;D+=3)F.x=Z[D+0],F.y=Z[D+1],F.z=Z[D+2],F.normalize().multiplyScalar(Y),Z[D+0]=F.x,Z[D+1]=F.y,Z[D+2]=F.z}function X(){let Y=new T;for(let F=0;F<Z.length;F+=3){Y.x=Z[F+0],Y.y=Z[F+1],Y.z=Z[F+2];let D=_(Y)/2/Math.PI+0.5,z=M(Y)/Math.PI+0.5;K.push(D,1-z)}q(),N()}function N(){for(let Y=0;Y<K.length;Y+=6){let F=K[Y+0],D=K[Y+2],z=K[Y+4],h=Math.max(F,D,z),v=Math.min(F,D,z);if(h>0.9&&v<0.1){if(F<0.2)K[Y+0]+=1;if(D<0.2)K[Y+2]+=1;if(z<0.2)K[Y+4]+=1}}}function O(Y){Z.push(Y.x,Y.y,Y.z)}function G(Y,F){let D=Y*3;F.x=Q[D+0],F.y=Q[D+1],F.z=Q[D+2]}function q(){let Y=new T,F=new T,D=new T,z=new T,h=new d0,v=new d0,j=new d0;for(let p=0,A=0;p<Z.length;p+=9,A+=6){Y.set(Z[p+0],Z[p+1],Z[p+2]),F.set(Z[p+3],Z[p+4],Z[p+5]),D.set(Z[p+6],Z[p+7],Z[p+8]),h.set(K[A+0],K[A+1]),v.set(K[A+2],K[A+3]),j.set(K[A+4],K[A+5]),z.copy(Y).add(F).add(D).divideScalar(3);let P=_(z);V(h,A+0,Y,P),V(v,A+2,F,P),V(j,A+4,D,P)}}function V(Y,F,D,z){if(z<0&&Y.x===1)K[F]=Y.x-1;if(D.x===0&&D.z===0)K[F]=z/2/Math.PI+0.5}function _(Y){return Math.atan2(Y.z,-Y.x)}function M(Y){return Math.atan2(-Y.y,Math.sqrt(Y.x*Y.x+Y.z*Y.z))}}copy(Q){return super.copy(Q),this.parameters=Object.assign({},Q.parameters),this}static fromJSON(Q){return new $X(Q.vertices,Q.indices,Q.radius,Q.details)}}class GU extends cK{constructor(Q){super(Q);this.uuid=TQ(),this.type="Shape",this.holes=[]}getPointsHoles(Q){let $=[];for(let J=0,E=this.holes.length;J<E;J++)$[J]=this.holes[J].getPoints(Q);return $}extractPoints(Q){return{shape:this.getPoints(Q),holes:this.getPointsHoles(Q)}}copy(Q){super.copy(Q),this.holes=[];for(let $=0,J=Q.holes.length;$<J;$++){let E=Q.holes[$];this.holes.push(E.clone())}return this}toJSON(){let Q=super.toJSON();Q.uuid=this.uuid,Q.holes=[];for(let $=0,J=this.holes.length;$<J;$++){let E=this.holes[$];Q.holes.push(E.toJSON())}return Q}fromJSON(Q){super.fromJSON(Q),this.uuid=Q.uuid,this.holes=[];for(let $=0,J=Q.holes.length;$<J;$++){let E=Q.holes[$];this.holes.push(new cK().fromJSON(E))}return this}}var WR={triangulate:function(Q,$,J=2){let E=$&&$.length,Z=E?$[0]*J:Q.length,K=w_(Q,0,Z,J,!0),U=[];if(!K||K.next===K.prev)return U;let W,H,X,N,O,G,q;if(E)K=GR(Q,$,K,J);if(Q.length>80*J){W=X=Q[0],H=N=Q[1];for(let V=J;V<Z;V+=J){if(O=Q[V],G=Q[V+1],O<W)W=O;if(G<H)H=G;if(O>X)X=O;if(G>N)N=G}q=Math.max(X-W,N-H),q=q!==0?32767/q:0}return iK(K,U,J,W,H,q,0),U}};function w_(Q,$,J,E,Z){let K,U;if(Z===LR(Q,$,J,E)>0)for(K=$;K<J;K+=E)U=GV(K,Q[K],Q[K+1],U);else for(K=J-E;K>=$;K-=E)U=GV(K,Q[K],Q[K+1],U);if(U&&JX(U,U.next))sK(U),U=U.next;return U}function MJ(Q,$){if(!Q)return Q;if(!$)$=Q;let J=Q,E;do if(E=!1,!J.steiner&&(JX(J,J.next)||R6(J.prev,J,J.next)===0)){if(sK(J),J=$=J.prev,J===J.next)break;E=!0}else J=J.next;while(E||J!==$);return $}function iK(Q,$,J,E,Z,K,U){if(!Q)return;if(!U&&K)MR(Q,E,Z,K);let W=Q,H,X;while(Q.prev!==Q.next){if(H=Q.prev,X=Q.next,K?XR(Q,E,Z,K):HR(Q)){$.push(H.i/J|0),$.push(Q.i/J|0),$.push(X.i/J|0),sK(Q),Q=X.next,W=X.next;continue}if(Q=X,Q===W){if(!U)iK(MJ(Q),$,J,E,Z,K,1);else if(U===1)Q=NR(MJ(Q),$,J),iK(Q,$,J,E,Z,K,2);else if(U===2)YR(Q,$,J,E,Z,K);break}}}function HR(Q){let $=Q.prev,J=Q,E=Q.next;if(R6($,J,E)>=0)return!1;let Z=$.x,K=J.x,U=E.x,W=$.y,H=J.y,X=E.y,N=Z<K?Z<U?Z:U:K<U?K:U,O=W<H?W<X?W:X:H<X?H:X,G=Z>K?Z>U?Z:U:K>U?K:U,q=W>H?W>X?W:X:H>X?H:X,V=E.next;while(V!==$){if(V.x>=N&&V.x<=G&&V.y>=O&&V.y<=q&&iE(Z,W,K,H,U,X,V.x,V.y)&&R6(V.prev,V,V.next)>=0)return!1;V=V.next}return!0}function XR(Q,$,J,E){let Z=Q.prev,K=Q,U=Q.next;if(R6(Z,K,U)>=0)return!1;let W=Z.x,H=K.x,X=U.x,N=Z.y,O=K.y,G=U.y,q=W<H?W<X?W:X:H<X?H:X,V=N<O?N<G?N:G:O<G?O:G,_=W>H?W>X?W:X:H>X?H:X,M=N>O?N>G?N:G:O>G?O:G,Y=oG(q,V,$,J,E),F=oG(_,M,$,J,E),D=Q.prevZ,z=Q.nextZ;while(D&&D.z>=Y&&z&&z.z<=F){if(D.x>=q&&D.x<=_&&D.y>=V&&D.y<=M&&D!==Z&&D!==U&&iE(W,N,H,O,X,G,D.x,D.y)&&R6(D.prev,D,D.next)>=0)return!1;if(D=D.prevZ,z.x>=q&&z.x<=_&&z.y>=V&&z.y<=M&&z!==Z&&z!==U&&iE(W,N,H,O,X,G,z.x,z.y)&&R6(z.prev,z,z.next)>=0)return!1;z=z.nextZ}while(D&&D.z>=Y){if(D.x>=q&&D.x<=_&&D.y>=V&&D.y<=M&&D!==Z&&D!==U&&iE(W,N,H,O,X,G,D.x,D.y)&&R6(D.prev,D,D.next)>=0)return!1;D=D.prevZ}while(z&&z.z<=F){if(z.x>=q&&z.x<=_&&z.y>=V&&z.y<=M&&z!==Z&&z!==U&&iE(W,N,H,O,X,G,z.x,z.y)&&R6(z.prev,z,z.next)>=0)return!1;z=z.nextZ}return!0}function NR(Q,$,J){let E=Q;do{let Z=E.prev,K=E.next.next;if(!JX(Z,K)&&A_(Z,E,E.next,K)&&oK(Z,K)&&oK(K,Z))$.push(Z.i/J|0),$.push(E.i/J|0),$.push(K.i/J|0),sK(E),sK(E.next),E=Q=K;E=E.next}while(E!==Q);return MJ(E)}function YR(Q,$,J,E,Z,K){let U=Q;do{let W=U.next.next;while(W!==U.prev){if(U.i!==W.i&&_R(U,W)){let H=P_(U,W);U=MJ(U,U.next),H=MJ(H,H.next),iK(U,$,J,E,Z,K,0),iK(H,$,J,E,Z,K,0);return}W=W.next}U=U.next}while(U!==Q)}function GR(Q,$,J,E){let Z=[],K,U,W,H,X;for(K=0,U=$.length;K<U;K++){if(W=$[K]*E,H=K<U-1?$[K+1]*E:Q.length,X=w_(Q,W,H,E,!1),X===X.next)X.steiner=!0;Z.push(VR(X))}Z.sort(OR);for(K=0;K<Z.length;K++)J=kR(Z[K],J);return J}function OR(Q,$){return Q.x-$.x}function kR(Q,$){let J=qR(Q,$);if(!J)return $;let E=P_(J,Q);return MJ(E,E.next),MJ(J,J.next)}function qR(Q,$){let J=$,E=-1/0,Z,K=Q.x,U=Q.y;do{if(U<=J.y&&U>=J.next.y&&J.next.y!==J.y){let G=J.x+(U-J.y)*(J.next.x-J.x)/(J.next.y-J.y);if(G<=K&&G>E){if(E=G,Z=J.x<J.next.x?J:J.next,G===K)return Z}}J=J.next}while(J!==$);if(!Z)return null;let W=Z,H=Z.x,X=Z.y,N=1/0,O;J=Z;do{if(K>=J.x&&J.x>=H&&K!==J.x&&iE(U<X?K:E,U,H,X,U<X?E:K,U,J.x,J.y)){if(O=Math.abs(U-J.y)/(K-J.x),oK(J,Q)&&(O<N||O===N&&(J.x>Z.x||J.x===Z.x&&DR(Z,J))))Z=J,N=O}J=J.next}while(J!==W);return Z}function DR(Q,$){return R6(Q.prev,Q,$.prev)<0&&R6($.next,Q,Q.next)<0}function MR(Q,$,J,E){let Z=Q;do{if(Z.z===0)Z.z=oG(Z.x,Z.y,$,J,E);Z.prevZ=Z.prev,Z.nextZ=Z.next,Z=Z.next}while(Z!==Q);Z.prevZ.nextZ=null,Z.prevZ=null,FR(Z)}function FR(Q){let $,J,E,Z,K,U,W,H,X=1;do{J=Q,Q=null,K=null,U=0;while(J){U++,E=J,W=0;for($=0;$<X;$++)if(W++,E=E.nextZ,!E)break;H=X;while(W>0||H>0&&E){if(W!==0&&(H===0||!E||J.z<=E.z))Z=J,J=J.nextZ,W--;else Z=E,E=E.nextZ,H--;if(K)K.nextZ=Z;else Q=Z;Z.prevZ=K,K=Z}J=E}K.nextZ=null,X*=2}while(U>1);return Q}function oG(Q,$,J,E,Z){return Q=(Q-J)*Z|0,$=($-E)*Z|0,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,$=($|$<<8)&16711935,$=($|$<<4)&252645135,$=($|$<<2)&858993459,$=($|$<<1)&1431655765,Q|$<<1}function VR(Q){let $=Q,J=Q;do{if($.x<J.x||$.x===J.x&&$.y<J.y)J=$;$=$.next}while($!==Q);return J}function iE(Q,$,J,E,Z,K,U,W){return(Z-U)*($-W)>=(Q-U)*(K-W)&&(Q-U)*(E-W)>=(J-U)*($-W)&&(J-U)*(K-W)>=(Z-U)*(E-W)}function _R(Q,$){return Q.next.i!==$.i&&Q.prev.i!==$.i&&!BR(Q,$)&&(oK(Q,$)&&oK($,Q)&&CR(Q,$)&&(R6(Q.prev,Q,$.prev)||R6(Q,$.prev,$))||JX(Q,$)&&R6(Q.prev,Q,Q.next)>0&&R6($.prev,$,$.next)>0)}function R6(Q,$,J){return($.y-Q.y)*(J.x-$.x)-($.x-Q.x)*(J.y-$.y)}function JX(Q,$){return Q.x===$.x&&Q.y===$.y}function A_(Q,$,J,E){let Z=F5(R6(Q,$,J)),K=F5(R6(Q,$,E)),U=F5(R6(J,E,Q)),W=F5(R6(J,E,$));if(Z!==K&&U!==W)return!0;if(Z===0&&M5(Q,J,$))return!0;if(K===0&&M5(Q,E,$))return!0;if(U===0&&M5(J,Q,E))return!0;if(W===0&&M5(J,$,E))return!0;return!1}function M5(Q,$,J){return $.x<=Math.max(Q.x,J.x)&&$.x>=Math.min(Q.x,J.x)&&$.y<=Math.max(Q.y,J.y)&&$.y>=Math.min(Q.y,J.y)}function F5(Q){return Q>0?1:Q<0?-1:0}function BR(Q,$){let J=Q;do{if(J.i!==Q.i&&J.next.i!==Q.i&&J.i!==$.i&&J.next.i!==$.i&&A_(J,J.next,Q,$))return!0;J=J.next}while(J!==Q);return!1}function oK(Q,$){return R6(Q.prev,Q,Q.next)<0?R6(Q,$,Q.next)>=0&&R6(Q,Q.prev,$)>=0:R6(Q,$,Q.prev)<0||R6(Q,Q.next,$)<0}function CR(Q,$){let J=Q,E=!1,Z=(Q.x+$.x)/2,K=(Q.y+$.y)/2;do{if(J.y>K!==J.next.y>K&&J.next.y!==J.y&&Z<(J.next.x-J.x)*(K-J.y)/(J.next.y-J.y)+J.x)E=!E;J=J.next}while(J!==Q);return E}function P_(Q,$){let J=new sG(Q.i,Q.x,Q.y),E=new sG($.i,$.x,$.y),Z=Q.next,K=$.prev;return Q.next=$,$.prev=Q,J.next=Z,Z.prev=J,E.next=J,J.prev=E,K.next=E,E.prev=K,E}function GV(Q,$,J,E){let Z=new sG(Q,$,J);if(!E)Z.prev=Z,Z.next=Z;else Z.next=E.next,Z.prev=E,E.next.prev=Z,E.next=Z;return Z}function sK(Q){if(Q.next.prev=Q.prev,Q.prev.next=Q.next,Q.prevZ)Q.prevZ.nextZ=Q.nextZ;if(Q.nextZ)Q.nextZ.prevZ=Q.prevZ}function sG(Q,$,J){this.i=Q,this.x=$,this.y=J,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function LR(Q,$,J,E){let Z=0;for(let K=$,U=J-E;K<J;K+=E)Z+=(Q[U]-Q[K])*(Q[K+1]+Q[U+1]),U=K;return Z}class sE{static area(Q){let $=Q.length,J=0;for(let E=$-1,Z=0;Z<$;E=Z++)J+=Q[E].x*Q[Z].y-Q[Z].x*Q[E].y;return J*0.5}static isClockWise(Q){return sE.area(Q)<0}static triangulateShape(Q,$){let J=[],E=[],Z=[];OV(Q),kV(J,Q);let K=Q.length;$.forEach(OV);for(let W=0;W<$.length;W++)E.push(K),K+=$[W].length,kV(J,$[W]);let U=WR.triangulate(J,E);for(let W=0;W<U.length;W+=3)Z.push(U.slice(W,W+3));return Z}}function OV(Q){let $=Q.length;if($>2&&Q[$-1].equals(Q[0]))Q.pop()}function kV(Q,$){for(let J=0;J<$.length;J++)Q.push($[J].x),Q.push($[J].y)}class j$ extends $X{constructor(Q=1,$=0){let J=(1+Math.sqrt(5))/2,E=[-1,J,0,1,J,0,-1,-J,0,1,-J,0,0,-1,J,0,1,J,0,-1,-J,0,1,-J,J,0,-1,J,0,1,-J,0,-1,-J,0,1],Z=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(E,Z,Q,$);this.type="IcosahedronGeometry",this.parameters={radius:Q,detail:$}}static fromJSON(Q){return new j$(Q.radius,Q.detail)}}class g7 extends t8{constructor(Q=1,$=1,J=1,E=1){super();this.type="PlaneGeometry",this.parameters={width:Q,height:$,widthSegments:J,heightSegments:E};let Z=Q/2,K=$/2,U=Math.floor(J),W=Math.floor(E),H=U+1,X=W+1,N=Q/U,O=$/W,G=[],q=[],V=[],_=[];for(let M=0;M<X;M++){let Y=M*O-K;for(let F=0;F<H;F++){let D=F*N-Z;q.push(D,-Y,0),V.push(0,0,1),_.push(F/U),_.push(1-M/W)}}for(let M=0;M<W;M++)for(let Y=0;Y<U;Y++){let F=Y+H*M,D=Y+H*(M+1),z=Y+1+H*(M+1),h=Y+1+H*M;G.push(F,D,h),G.push(D,z,h)}this.setIndex(G),this.setAttribute("position",new K8(q,3)),this.setAttribute("normal",new K8(V,3)),this.setAttribute("uv",new K8(_,2))}copy(Q){return super.copy(Q),this.parameters=Object.assign({},Q.parameters),this}static fromJSON(Q){return new g7(Q.width,Q.height,Q.widthSegments,Q.heightSegments)}}class HZ extends t8{constructor(Q=0.5,$=1,J=32,E=1,Z=0,K=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:Q,outerRadius:$,thetaSegments:J,phiSegments:E,thetaStart:Z,thetaLength:K},J=Math.max(3,J),E=Math.max(1,E);let U=[],W=[],H=[],X=[],N=Q,O=($-Q)/E,G=new T,q=new d0;for(let V=0;V<=E;V++){for(let _=0;_<=J;_++){let M=Z+_/J*K;G.x=N*Math.cos(M),G.y=N*Math.sin(M),W.push(G.x,G.y,G.z),H.push(0,0,1),q.x=(G.x/$+1)/2,q.y=(G.y/$+1)/2,X.push(q.x,q.y)}N+=O}for(let V=0;V<E;V++){let _=V*(J+1);for(let M=0;M<J;M++){let Y=M+_,F=Y,D=Y+J+1,z=Y+J+2,h=Y+1;U.push(F,D,h),U.push(D,z,h)}}this.setIndex(U),this.setAttribute("position",new K8(W,3)),this.setAttribute("normal",new K8(H,3)),this.setAttribute("uv",new K8(X,2))}copy(Q){return super.copy(Q),this.parameters=Object.assign({},Q.parameters),this}static fromJSON(Q){return new HZ(Q.innerRadius,Q.outerRadius,Q.thetaSegments,Q.phiSegments,Q.thetaStart,Q.thetaLength)}}class OU extends t8{constructor(Q=new GU([new d0(0,0.5),new d0(-0.5,-0.5),new d0(0.5,-0.5)]),$=12){super();this.type="ShapeGeometry",this.parameters={shapes:Q,curveSegments:$};let J=[],E=[],Z=[],K=[],U=0,W=0;if(Array.isArray(Q)===!1)H(Q);else for(let X=0;X<Q.length;X++)H(Q[X]),this.addGroup(U,W,X),U+=W,W=0;this.setIndex(J),this.setAttribute("position",new K8(E,3)),this.setAttribute("normal",new K8(Z,3)),this.setAttribute("uv",new K8(K,2));function H(X){let N=E.length/3,O=X.extractPoints($),G=O.shape,q=O.holes;if(sE.isClockWise(G)===!1)G=G.reverse();for(let _=0,M=q.length;_<M;_++){let Y=q[_];if(sE.isClockWise(Y)===!0)q[_]=Y.reverse()}let V=sE.triangulateShape(G,q);for(let _=0,M=q.length;_<M;_++){let Y=q[_];G=G.concat(Y)}for(let _=0,M=G.length;_<M;_++){let Y=G[_];E.push(Y.x,Y.y,0),Z.push(0,0,1),K.push(Y.x,Y.y)}for(let _=0,M=V.length;_<M;_++){let Y=V[_],F=Y[0]+N,D=Y[1]+N,z=Y[2]+N;J.push(F,D,z),W+=3}}}copy(Q){return super.copy(Q),this.parameters=Object.assign({},Q.parameters),this}toJSON(){let Q=super.toJSON(),$=this.parameters.shapes;return RR($,Q)}static fromJSON(Q,$){let J=[];for(let E=0,Z=Q.shapes.length;E<Z;E++){let K=$[Q.shapes[E]];J.push(K)}return new OU(J,Q.curveSegments)}}function RR(Q,$){if($.shapes=[],Array.isArray(Q))for(let J=0,E=Q.length;J<E;J++){let Z=Q[J];$.shapes.push(Z.uuid)}else $.shapes.push(Q.uuid);return $}class K6 extends t8{constructor(Q=1,$=32,J=16,E=0,Z=Math.PI*2,K=0,U=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:Q,widthSegments:$,heightSegments:J,phiStart:E,phiLength:Z,thetaStart:K,thetaLength:U},$=Math.max(3,Math.floor($)),J=Math.max(2,Math.floor(J));let W=Math.min(K+U,Math.PI),H=0,X=[],N=new T,O=new T,G=[],q=[],V=[],_=[];for(let M=0;M<=J;M++){let Y=[],F=M/J,D=0;if(M===0&&K===0)D=0.5/$;else if(M===J&&W===Math.PI)D=-0.5/$;for(let z=0;z<=$;z++){let h=z/$;N.x=-Q*Math.cos(E+h*Z)*Math.sin(K+F*U),N.y=Q*Math.cos(K+F*U),N.z=Q*Math.sin(E+h*Z)*Math.sin(K+F*U),q.push(N.x,N.y,N.z),O.copy(N).normalize(),V.push(O.x,O.y,O.z),_.push(h+D,1-F),Y.push(H++)}X.push(Y)}for(let M=0;M<J;M++)for(let Y=0;Y<$;Y++){let F=X[M][Y+1],D=X[M][Y],z=X[M+1][Y],h=X[M+1][Y+1];if(M!==0||K>0)G.push(F,D,h);if(M!==J-1||W<Math.PI)G.push(D,z,h)}this.setIndex(G),this.setAttribute("position",new K8(q,3)),this.setAttribute("normal",new K8(V,3)),this.setAttribute("uv",new K8(_,2))}copy(Q){return super.copy(Q),this.parameters=Object.assign({},Q.parameters),this}static fromJSON(Q){return new K6(Q.radius,Q.widthSegments,Q.heightSegments,Q.phiStart,Q.phiLength,Q.thetaStart,Q.thetaLength)}}class XZ extends t8{constructor(Q=1,$=0.4,J=12,E=48,Z=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:Q,tube:$,radialSegments:J,tubularSegments:E,arc:Z},J=Math.floor(J),E=Math.floor(E);let K=[],U=[],W=[],H=[],X=new T,N=new T,O=new T;for(let G=0;G<=J;G++)for(let q=0;q<=E;q++){let V=q/E*Z,_=G/J*Math.PI*2;N.x=(Q+$*Math.cos(_))*Math.cos(V),N.y=(Q+$*Math.cos(_))*Math.sin(V),N.z=$*Math.sin(_),U.push(N.x,N.y,N.z),X.x=Q*Math.cos(V),X.y=Q*Math.sin(V),O.subVectors(N,X).normalize(),W.push(O.x,O.y,O.z),H.push(q/E),H.push(G/J)}for(let G=1;G<=J;G++)for(let q=1;q<=E;q++){let V=(E+1)*G+q-1,_=(E+1)*(G-1)+q-1,M=(E+1)*(G-1)+q,Y=(E+1)*G+q;K.push(V,_,Y),K.push(_,M,Y)}this.setIndex(K),this.setAttribute("position",new K8(U,3)),this.setAttribute("normal",new K8(W,3)),this.setAttribute("uv",new K8(H,2))}copy(Q){return super.copy(Q),this.parameters=Object.assign({},Q.parameters),this}static fromJSON(Q){return new XZ(Q.radius,Q.tube,Q.radialSegments,Q.tubularSegments,Q.arc)}}class w6 extends yQ{constructor(Q){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new g0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new g0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new d0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new f9,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(Q)}copy(Q){return super.copy(Q),this.defines={STANDARD:""},this.color.copy(Q.color),this.roughness=Q.roughness,this.metalness=Q.metalness,this.map=Q.map,this.lightMap=Q.lightMap,this.lightMapIntensity=Q.lightMapIntensity,this.aoMap=Q.aoMap,this.aoMapIntensity=Q.aoMapIntensity,this.emissive.copy(Q.emissive),this.emissiveMap=Q.emissiveMap,this.emissiveIntensity=Q.emissiveIntensity,this.bumpMap=Q.bumpMap,this.bumpScale=Q.bumpScale,this.normalMap=Q.normalMap,this.normalMapType=Q.normalMapType,this.normalScale.copy(Q.normalScale),this.displacementMap=Q.displacementMap,this.displacementScale=Q.displacementScale,this.displacementBias=Q.displacementBias,this.roughnessMap=Q.roughnessMap,this.metalnessMap=Q.metalnessMap,this.alphaMap=Q.alphaMap,this.envMap=Q.envMap,this.envMapRotation.copy(Q.envMapRotation),this.envMapIntensity=Q.envMapIntensity,this.wireframe=Q.wireframe,this.wireframeLinewidth=Q.wireframeLinewidth,this.wireframeLinecap=Q.wireframeLinecap,this.wireframeLinejoin=Q.wireframeLinejoin,this.flatShading=Q.flatShading,this.fog=Q.fog,this}}class NZ extends yQ{constructor(Q){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(Q)}copy(Q){return super.copy(Q),this.depthPacking=Q.depthPacking,this.map=Q.map,this.alphaMap=Q.alphaMap,this.displacementMap=Q.displacementMap,this.displacementScale=Q.displacementScale,this.displacementBias=Q.displacementBias,this.wireframe=Q.wireframe,this.wireframeLinewidth=Q.wireframeLinewidth,this}}class tO extends yQ{constructor(Q){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(Q)}copy(Q){return super.copy(Q),this.map=Q.map,this.alphaMap=Q.alphaMap,this.displacementMap=Q.displacementMap,this.displacementScale=Q.displacementScale,this.displacementBias=Q.displacementBias,this}}function V5(Q,$,J){if(!Q||!J&&Q.constructor===$)return Q;if(typeof $.BYTES_PER_ELEMENT==="number")return new $(Q);return Array.prototype.slice.call(Q)}function zR(Q){return ArrayBuffer.isView(Q)&&!(Q instanceof DataView)}class YZ{constructor(Q,$,J,E){this.parameterPositions=Q,this._cachedIndex=0,this.resultBuffer=E!==void 0?E:new $.constructor(J),this.sampleValues=$,this.valueSize=J,this.settings=null,this.DefaultSettings_={}}evaluate(Q){let $=this.parameterPositions,J=this._cachedIndex,E=$[J],Z=$[J-1];Q:{$:{let K;J:{E:if(!(Q<E)){for(let U=J+2;;){if(E===void 0){if(Q<Z)break E;return J=$.length,this._cachedIndex=J,this.copySampleValue_(J-1)}if(J===U)break;if(Z=E,E=$[++J],Q<E)break $}K=$.length;break J}if(!(Q>=Z)){let U=$[1];if(Q<U)J=2,Z=U;for(let W=J-2;;){if(Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(J===W)break;if(E=Z,Z=$[--J-1],Q>=Z)break $}K=J,J=0;break J}break Q}while(J<K){let U=J+K>>>1;if(Q<$[U])K=U;else J=U+1}if(E=$[J],Z=$[J-1],Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(E===void 0)return J=$.length,this._cachedIndex=J,this.copySampleValue_(J-1)}this._cachedIndex=J,this.intervalChanged_(J,Z,E)}return this.interpolate_(J,Z,Q,E)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(Q){let $=this.resultBuffer,J=this.sampleValues,E=this.valueSize,Z=Q*E;for(let K=0;K!==E;++K)$[K]=J[Z+K];return $}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class aO extends YZ{constructor(Q,$,J,E){super(Q,$,J,E);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(Q,$,J){let E=this.parameterPositions,Z=Q-2,K=Q+1,U=E[Z],W=E[K];if(U===void 0)switch(this.getSettings_().endingStart){case 2401:Z=Q,U=2*$-J;break;case 2402:Z=E.length-2,U=$+E[Z]-E[Z+1];break;default:Z=Q,U=J}if(W===void 0)switch(this.getSettings_().endingEnd){case 2401:K=Q,W=2*J-$;break;case 2402:K=1,W=J+E[1]-E[0];break;default:K=Q-1,W=$}let H=(J-$)*0.5,X=this.valueSize;this._weightPrev=H/($-U),this._weightNext=H/(W-J),this._offsetPrev=Z*X,this._offsetNext=K*X}interpolate_(Q,$,J,E){let Z=this.resultBuffer,K=this.sampleValues,U=this.valueSize,W=Q*U,H=W-U,X=this._offsetPrev,N=this._offsetNext,O=this._weightPrev,G=this._weightNext,q=(J-$)/(E-$),V=q*q,_=V*q,M=-O*_+2*O*V-O*q,Y=(1+O)*_+(-1.5-2*O)*V+(-0.5+O)*q+1,F=(-1-G)*_+(1.5+G)*V+0.5*q,D=G*_-G*V;for(let z=0;z!==U;++z)Z[z]=M*K[X+z]+Y*K[H+z]+F*K[W+z]+D*K[N+z];return Z}}class eO extends YZ{constructor(Q,$,J,E){super(Q,$,J,E)}interpolate_(Q,$,J,E){let Z=this.resultBuffer,K=this.sampleValues,U=this.valueSize,W=Q*U,H=W-U,X=(J-$)/(E-$),N=1-X;for(let O=0;O!==U;++O)Z[O]=K[H+O]*N+K[W+O]*X;return Z}}class Qk extends YZ{constructor(Q,$,J,E){super(Q,$,J,E)}interpolate_(Q){return this.copySampleValue_(Q-1)}}class p7{constructor(Q,$,J,E){if(Q===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if($===void 0||$.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+Q);this.name=Q,this.times=V5($,this.TimeBufferType),this.values=V5(J,this.ValueBufferType),this.setInterpolation(E||this.DefaultInterpolation)}static toJSON(Q){let $=Q.constructor,J;if($.toJSON!==this.toJSON)J=$.toJSON(Q);else{J={name:Q.name,times:V5(Q.times,Array),values:V5(Q.values,Array)};let E=Q.getInterpolation();if(E!==Q.DefaultInterpolation)J.interpolation=E}return J.type=Q.ValueTypeName,J}InterpolantFactoryMethodDiscrete(Q){return new Qk(this.times,this.values,this.getValueSize(),Q)}InterpolantFactoryMethodLinear(Q){return new eO(this.times,this.values,this.getValueSize(),Q)}InterpolantFactoryMethodSmooth(Q){return new aO(this.times,this.values,this.getValueSize(),Q)}setInterpolation(Q){let $;switch(Q){case 2300:$=this.InterpolantFactoryMethodDiscrete;break;case 2301:$=this.InterpolantFactoryMethodLinear;break;case 2302:$=this.InterpolantFactoryMethodSmooth;break}if($===void 0){let J="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(Q!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(J);return console.warn("THREE.KeyframeTrack:",J),this}return this.createInterpolant=$,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(Q){if(Q!==0){let $=this.times;for(let J=0,E=$.length;J!==E;++J)$[J]+=Q}return this}scale(Q){if(Q!==1){let $=this.times;for(let J=0,E=$.length;J!==E;++J)$[J]*=Q}return this}trim(Q,$){let J=this.times,E=J.length,Z=0,K=E-1;while(Z!==E&&J[Z]<Q)++Z;while(K!==-1&&J[K]>$)--K;if(++K,Z!==0||K!==E){if(Z>=K)K=Math.max(K,1),Z=K-1;let U=this.getValueSize();this.times=J.slice(Z,K),this.values=this.values.slice(Z*U,K*U)}return this}validate(){let Q=!0,$=this.getValueSize();if($-Math.floor($)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),Q=!1;let J=this.times,E=this.values,Z=J.length;if(Z===0)console.error("THREE.KeyframeTrack: Track is empty.",this),Q=!1;let K=null;for(let U=0;U!==Z;U++){let W=J[U];if(typeof W==="number"&&isNaN(W)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,U,W),Q=!1;break}if(K!==null&&K>W){console.error("THREE.KeyframeTrack: Out of order keys.",this,U,W,K),Q=!1;break}K=W}if(E!==void 0){if(zR(E))for(let U=0,W=E.length;U!==W;++U){let H=E[U];if(isNaN(H)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,U,H),Q=!1;break}}}return Q}optimize(){let Q=this.times.slice(),$=this.values.slice(),J=this.getValueSize(),E=this.getInterpolation()===2302,Z=Q.length-1,K=1;for(let U=1;U<Z;++U){let W=!1,H=Q[U],X=Q[U+1];if(H!==X&&(U!==1||H!==Q[0]))if(!E){let N=U*J,O=N-J,G=N+J;for(let q=0;q!==J;++q){let V=$[N+q];if(V!==$[O+q]||V!==$[G+q]){W=!0;break}}}else W=!0;if(W){if(U!==K){Q[K]=Q[U];let N=U*J,O=K*J;for(let G=0;G!==J;++G)$[O+G]=$[N+G]}++K}}if(Z>0){Q[K]=Q[Z];for(let U=Z*J,W=K*J,H=0;H!==J;++H)$[W+H]=$[U+H];++K}if(K!==Q.length)this.times=Q.slice(0,K),this.values=$.slice(0,K*J);else this.times=Q,this.values=$;return this}clone(){let Q=this.times.slice(),$=this.values.slice(),E=new this.constructor(this.name,Q,$);return E.createInterpolant=this.createInterpolant,E}}p7.prototype.TimeBufferType=Float32Array;p7.prototype.ValueBufferType=Float32Array;p7.prototype.DefaultInterpolation=2301;class RJ extends p7{constructor(Q,$,J){super(Q,$,J)}}RJ.prototype.ValueTypeName="bool";RJ.prototype.ValueBufferType=Array;RJ.prototype.DefaultInterpolation=2300;RJ.prototype.InterpolantFactoryMethodLinear=void 0;RJ.prototype.InterpolantFactoryMethodSmooth=void 0;class $k extends p7{}$k.prototype.ValueTypeName="color";class Jk extends p7{}Jk.prototype.ValueTypeName="number";class Ek extends YZ{constructor(Q,$,J,E){super(Q,$,J,E)}interpolate_(Q,$,J,E){let Z=this.resultBuffer,K=this.sampleValues,U=this.valueSize,W=(J-$)/(E-$),H=Q*U;for(let X=H+U;H!==X;H+=4)b7.slerpFlat(Z,0,K,H-U,K,H,W);return Z}}class EX extends p7{InterpolantFactoryMethodLinear(Q){return new Ek(this.times,this.values,this.getValueSize(),Q)}}EX.prototype.ValueTypeName="quaternion";EX.prototype.InterpolantFactoryMethodSmooth=void 0;class zJ extends p7{constructor(Q,$,J){super(Q,$,J)}}zJ.prototype.ValueTypeName="string";zJ.prototype.ValueBufferType=Array;zJ.prototype.DefaultInterpolation=2300;zJ.prototype.InterpolantFactoryMethodLinear=void 0;zJ.prototype.InterpolantFactoryMethodSmooth=void 0;class Zk extends p7{}Zk.prototype.ValueTypeName="vector";class Kk{constructor(Q,$,J){let E=this,Z=!1,K=0,U=0,W=void 0,H=[];this.onStart=void 0,this.onLoad=Q,this.onProgress=$,this.onError=J,this.itemStart=function(X){if(U++,Z===!1){if(E.onStart!==void 0)E.onStart(X,K,U)}Z=!0},this.itemEnd=function(X){if(K++,E.onProgress!==void 0)E.onProgress(X,K,U);if(K===U){if(Z=!1,E.onLoad!==void 0)E.onLoad()}},this.itemError=function(X){if(E.onError!==void 0)E.onError(X)},this.resolveURL=function(X){if(W)return W(X);return X},this.setURLModifier=function(X){return W=X,this},this.addHandler=function(X,N){return H.push(X,N),this},this.removeHandler=function(X){let N=H.indexOf(X);if(N!==-1)H.splice(N,2);return this},this.getHandler=function(X){for(let N=0,O=H.length;N<O;N+=2){let G=H[N],q=H[N+1];if(G.global)G.lastIndex=0;if(G.test(X))return q}return null}}}var S_=new Kk;class Uk{constructor(Q){this.manager=Q!==void 0?Q:S_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(Q,$){let J=this;return new Promise(function(E,Z){J.load(Q,E,$,Z)})}parse(){}setCrossOrigin(Q){return this.crossOrigin=Q,this}setWithCredentials(Q){return this.withCredentials=Q,this}setPath(Q){return this.path=Q,this}setResourcePath(Q){return this.resourcePath=Q,this}setRequestHeader(Q){return this.requestHeader=Q,this}}Uk.DEFAULT_MATERIAL_NAME="__DEFAULT";class kU extends z6{constructor(Q,$=1){super();this.isLight=!0,this.type="Light",this.color=new g0(Q),this.intensity=$}dispose(){}copy(Q,$){return super.copy(Q,$),this.color.copy(Q.color),this.intensity=Q.intensity,this}toJSON(Q){let $=super.toJSON(Q);if($.object.color=this.color.getHex(),$.object.intensity=this.intensity,this.groundColor!==void 0)$.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)$.object.distance=this.distance;if(this.angle!==void 0)$.object.angle=this.angle;if(this.decay!==void 0)$.object.decay=this.decay;if(this.penumbra!==void 0)$.object.penumbra=this.penumbra;if(this.shadow!==void 0)$.object.shadow=this.shadow.toJSON();if(this.target!==void 0)$.object.target=this.target.uuid;return $}}class ZX extends kU{constructor(Q,$,J){super(Q,J);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(z6.DEFAULT_UP),this.updateMatrix(),this.groundColor=new g0($)}copy(Q,$){return super.copy(Q,$),this.groundColor.copy(Q.groundColor),this}}var nG=new I8,qV=new T,DV=new T;class Wk{constructor(Q){this.camera=Q,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new d0(512,512),this.map=null,this.mapPass=null,this.matrix=new I8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new XU,this._frameExtents=new d0(1,1),this._viewportCount=1,this._viewports=[new g8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(Q){let $=this.camera,J=this.matrix;qV.setFromMatrixPosition(Q.matrixWorld),$.position.copy(qV),DV.setFromMatrixPosition(Q.target.matrixWorld),$.lookAt(DV),$.updateMatrixWorld(),nG.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nG),J.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),J.multiply(nG)}getViewport(Q){return this._viewports[Q]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(Q){return this.camera=Q.camera.clone(),this.intensity=Q.intensity,this.bias=Q.bias,this.radius=Q.radius,this.mapSize.copy(Q.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let Q={};if(this.intensity!==1)Q.intensity=this.intensity;if(this.bias!==0)Q.bias=this.bias;if(this.normalBias!==0)Q.normalBias=this.normalBias;if(this.radius!==1)Q.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)Q.mapSize=this.mapSize.toArray();return Q.camera=this.camera.toJSON(!1).object,delete Q.camera.matrix,Q}}var MV=new I8,gK=new T,cG=new T;class T_ extends Wk{constructor(){super(new V9(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new d0(4,2),this._viewportCount=6,this._viewports=[new g8(2,1,1,1),new g8(0,1,1,1),new g8(3,1,1,1),new g8(1,1,1,1),new g8(3,0,1,1),new g8(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(Q,$=0){let J=this.camera,E=this.matrix,Z=Q.distance||J.far;if(Z!==J.far)J.far=Z,J.updateProjectionMatrix();gK.setFromMatrixPosition(Q.matrixWorld),J.position.copy(gK),cG.copy(J.position),cG.add(this._cubeDirections[$]),J.up.copy(this._cubeUps[$]),J.lookAt(cG),J.updateMatrixWorld(),E.makeTranslation(-gK.x,-gK.y,-gK.z),MV.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),this._frustum.setFromProjectionMatrix(MV)}}class KX extends kU{constructor(Q,$,J=0,E=2){super(Q,$);this.isPointLight=!0,this.type="PointLight",this.distance=J,this.decay=E,this.shadow=new T_}get power(){return this.intensity*4*Math.PI}set power(Q){this.intensity=Q/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(Q,$){return super.copy(Q,$),this.distance=Q.distance,this.decay=Q.decay,this.shadow=Q.shadow.clone(),this}}class GZ extends c5{constructor(Q=-1,$=1,J=1,E=-1,Z=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=Q,this.right=$,this.top=J,this.bottom=E,this.near=Z,this.far=K,this.updateProjectionMatrix()}copy(Q,$){return super.copy(Q,$),this.left=Q.left,this.right=Q.right,this.top=Q.top,this.bottom=Q.bottom,this.near=Q.near,this.far=Q.far,this.zoom=Q.zoom,this.view=Q.view===null?null:Object.assign({},Q.view),this}setViewOffset(Q,$,J,E,Z,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=Q,this.view.fullHeight=$,this.view.offsetX=J,this.view.offsetY=E,this.view.width=Z,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let Q=(this.right-this.left)/(2*this.zoom),$=(this.top-this.bottom)/(2*this.zoom),J=(this.right+this.left)/2,E=(this.top+this.bottom)/2,Z=J-Q,K=J+Q,U=E+$,W=E-$;if(this.view!==null&&this.view.enabled){let H=(this.right-this.left)/this.view.fullWidth/this.zoom,X=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Z+=H*this.view.offsetX,K=Z+H*this.view.width,U-=X*this.view.offsetY,W=U-X*this.view.height}this.projectionMatrix.makeOrthographic(Z,K,U,W,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(Q){let $=super.toJSON(Q);if($.object.zoom=this.zoom,$.object.left=this.left,$.object.right=this.right,$.object.top=this.top,$.object.bottom=this.bottom,$.object.near=this.near,$.object.far=this.far,this.view!==null)$.object.view=Object.assign({},this.view);return $}}class f_ extends Wk{constructor(){super(new GZ(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class UX extends kU{constructor(Q,$){super(Q,$);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(z6.DEFAULT_UP),this.updateMatrix(),this.target=new z6,this.shadow=new f_}dispose(){this.shadow.dispose()}copy(Q){return super.copy(Q),this.target=Q.target.clone(),this.shadow=Q.shadow.clone(),this}}class Hk extends V9{constructor(Q=[]){super();this.isArrayCamera=!0,this.cameras=Q}}class WX{constructor(Q=!0){this.autoStart=Q,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=FV(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let Q=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let $=FV();Q=($-this.oldTime)/1000,this.oldTime=$,this.elapsedTime+=Q}return Q}}function FV(){return performance.now()}var Xk="\\[\\]\\.:\\/",IR=new RegExp("["+Xk+"]","g"),Nk="[^"+Xk+"]",wR="[^"+Xk.replace("\\.","")+"]",AR=/((?:WC+[\/:])*)/.source.replace("WC",Nk),PR=/(WCOD+)?/.source.replace("WCOD",wR),SR=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nk),TR=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nk),fR=new RegExp("^"+AR+PR+SR+TR+"$"),vR=["material","materials","bones","map"];class v_{constructor(Q,$,J){let E=J||b8.parseTrackName($);this._targetGroup=Q,this._bindings=Q.subscribe_($,E)}getValue(Q,$){this.bind();let J=this._targetGroup.nCachedObjects_,E=this._bindings[J];if(E!==void 0)E.getValue(Q,$)}setValue(Q,$){let J=this._bindings;for(let E=this._targetGroup.nCachedObjects_,Z=J.length;E!==Z;++E)J[E].setValue(Q,$)}bind(){let Q=this._bindings;for(let $=this._targetGroup.nCachedObjects_,J=Q.length;$!==J;++$)Q[$].bind()}unbind(){let Q=this._bindings;for(let $=this._targetGroup.nCachedObjects_,J=Q.length;$!==J;++$)Q[$].unbind()}}class b8{constructor(Q,$,J){this.path=$,this.parsedPath=J||b8.parseTrackName($),this.node=b8.findNode(Q,this.parsedPath.nodeName),this.rootNode=Q,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(Q,$,J){if(!(Q&&Q.isAnimationObjectGroup))return new b8(Q,$,J);else return new b8.Composite(Q,$,J)}static sanitizeNodeName(Q){return Q.replace(/\s/g,"_").replace(IR,"")}static parseTrackName(Q){let $=fR.exec(Q);if($===null)throw Error("PropertyBinding: Cannot parse trackName: "+Q);let J={nodeName:$[2],objectName:$[3],objectIndex:$[4],propertyName:$[5],propertyIndex:$[6]},E=J.nodeName&&J.nodeName.lastIndexOf(".");if(E!==void 0&&E!==-1){let Z=J.nodeName.substring(E+1);if(vR.indexOf(Z)!==-1)J.nodeName=J.nodeName.substring(0,E),J.objectName=Z}if(J.propertyName===null||J.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+Q);return J}static findNode(Q,$){if($===void 0||$===""||$==="."||$===-1||$===Q.name||$===Q.uuid)return Q;if(Q.skeleton){let J=Q.skeleton.getBoneByName($);if(J!==void 0)return J}if(Q.children){let J=function(Z){for(let K=0;K<Z.length;K++){let U=Z[K];if(U.name===$||U.uuid===$)return U;let W=J(U.children);if(W)return W}return null},E=J(Q.children);if(E)return E}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(Q,$){Q[$]=this.targetObject[this.propertyName]}_getValue_array(Q,$){let J=this.resolvedProperty;for(let E=0,Z=J.length;E!==Z;++E)Q[$++]=J[E]}_getValue_arrayElement(Q,$){Q[$]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(Q,$){this.resolvedProperty.toArray(Q,$)}_setValue_direct(Q,$){this.targetObject[this.propertyName]=Q[$]}_setValue_direct_setNeedsUpdate(Q,$){this.targetObject[this.propertyName]=Q[$],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(Q,$){this.targetObject[this.propertyName]=Q[$],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(Q,$){let J=this.resolvedProperty;for(let E=0,Z=J.length;E!==Z;++E)J[E]=Q[$++]}_setValue_array_setNeedsUpdate(Q,$){let J=this.resolvedProperty;for(let E=0,Z=J.length;E!==Z;++E)J[E]=Q[$++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(Q,$){let J=this.resolvedProperty;for(let E=0,Z=J.length;E!==Z;++E)J[E]=Q[$++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(Q,$){this.resolvedProperty[this.propertyIndex]=Q[$]}_setValue_arrayElement_setNeedsUpdate(Q,$){this.resolvedProperty[this.propertyIndex]=Q[$],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(Q,$){this.resolvedProperty[this.propertyIndex]=Q[$],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(Q,$){this.resolvedProperty.fromArray(Q,$)}_setValue_fromArray_setNeedsUpdate(Q,$){this.resolvedProperty.fromArray(Q,$),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(Q,$){this.resolvedProperty.fromArray(Q,$),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(Q,$){this.bind(),this.getValue(Q,$)}_setValue_unbound(Q,$){this.bind(),this.setValue(Q,$)}bind(){let Q=this.node,$=this.parsedPath,J=$.objectName,E=$.propertyName,Z=$.propertyIndex;if(!Q)Q=b8.findNode(this.rootNode,$.nodeName),this.node=Q;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!Q){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(J){let H=$.objectIndex;switch(J){case"materials":if(!Q.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!Q.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}Q=Q.material.materials;break;case"bones":if(!Q.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}Q=Q.skeleton.bones;for(let X=0;X<Q.length;X++)if(Q[X].name===H){H=X;break}break;case"map":if("map"in Q){Q=Q.map;break}if(!Q.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!Q.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}Q=Q.material.map;break;default:if(Q[J]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}Q=Q[J]}if(H!==void 0){if(Q[H]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,Q);return}Q=Q[H]}}let K=Q[E];if(K===void 0){let H=$.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+H+"."+E+" but it wasn't found.",Q);return}let U=this.Versioning.None;if(this.targetObject=Q,Q.needsUpdate!==void 0)U=this.Versioning.NeedsUpdate;else if(Q.matrixWorldNeedsUpdate!==void 0)U=this.Versioning.MatrixWorldNeedsUpdate;let W=this.BindingType.Direct;if(Z!==void 0){if(E==="morphTargetInfluences"){if(!Q.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!Q.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(Q.morphTargetDictionary[Z]!==void 0)Z=Q.morphTargetDictionary[Z]}W=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=Z}else if(K.fromArray!==void 0&&K.toArray!==void 0)W=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))W=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=E;this.getValue=this.GetterByBindingType[W],this.setValue=this.SetterByBindingTypeAndVersioning[W][U]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}b8.Composite=v_;b8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};b8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};b8.prototype.GetterByBindingType=[b8.prototype._getValue_direct,b8.prototype._getValue_array,b8.prototype._getValue_arrayElement,b8.prototype._getValue_toArray];b8.prototype.SetterByBindingTypeAndVersioning=[[b8.prototype._setValue_direct,b8.prototype._setValue_direct_setNeedsUpdate,b8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[b8.prototype._setValue_array,b8.prototype._setValue_array_setNeedsUpdate,b8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[b8.prototype._setValue_arrayElement,b8.prototype._setValue_arrayElement_setNeedsUpdate,b8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[b8.prototype._setValue_fromArray,b8.prototype._setValue_fromArray_setNeedsUpdate,b8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var SA=new Float32Array(1);function Yk(Q,$,J,E){let Z=jR(E);switch(J){case 1021:return Q*$;case 1024:return Q*$;case 1025:return Q*$*2;case 1028:return Q*$/Z.components*Z.byteLength;case 1029:return Q*$/Z.components*Z.byteLength;case 1030:return Q*$*2/Z.components*Z.byteLength;case 1031:return Q*$*2/Z.components*Z.byteLength;case 1022:return Q*$*3/Z.components*Z.byteLength;case 1023:return Q*$*4/Z.components*Z.byteLength;case 1033:return Q*$*4/Z.components*Z.byteLength;case 33776:case 33777:return Math.floor((Q+3)/4)*Math.floor(($+3)/4)*8;case 33778:case 33779:return Math.floor((Q+3)/4)*Math.floor(($+3)/4)*16;case 35841:case 35843:return Math.max(Q,16)*Math.max($,8)/4;case 35840:case 35842:return Math.max(Q,8)*Math.max($,8)/2;case 36196:case 37492:return Math.floor((Q+3)/4)*Math.floor(($+3)/4)*8;case 37496:return Math.floor((Q+3)/4)*Math.floor(($+3)/4)*16;case 37808:return Math.floor((Q+3)/4)*Math.floor(($+3)/4)*16;case 37809:return Math.floor((Q+4)/5)*Math.floor(($+3)/4)*16;case 37810:return Math.floor((Q+4)/5)*Math.floor(($+4)/5)*16;case 37811:return Math.floor((Q+5)/6)*Math.floor(($+4)/5)*16;case 37812:return Math.floor((Q+5)/6)*Math.floor(($+5)/6)*16;case 37813:return Math.floor((Q+7)/8)*Math.floor(($+4)/5)*16;case 37814:return Math.floor((Q+7)/8)*Math.floor(($+5)/6)*16;case 37815:return Math.floor((Q+7)/8)*Math.floor(($+7)/8)*16;case 37816:return Math.floor((Q+9)/10)*Math.floor(($+4)/5)*16;case 37817:return Math.floor((Q+9)/10)*Math.floor(($+5)/6)*16;case 37818:return Math.floor((Q+9)/10)*Math.floor(($+7)/8)*16;case 37819:return Math.floor((Q+9)/10)*Math.floor(($+9)/10)*16;case 37820:return Math.floor((Q+11)/12)*Math.floor(($+9)/10)*16;case 37821:return Math.floor((Q+11)/12)*Math.floor(($+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(Q/4)*Math.ceil($/4)*16;case 36283:case 36284:return Math.ceil(Q/4)*Math.ceil($/4)*8;case 36285:case 36286:return Math.ceil(Q/4)*Math.ceil($/4)*16}throw Error(`Unable to determine texture byte length for ${J} format.`)}function jR(Q){switch(Q){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${Q}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="171";function EB(){let Q=null,$=!1,J=null,E=null;function Z(K,U){J(K,U),E=Q.requestAnimationFrame(Z)}return{start:function(){if($===!0)return;if(J===null)return;E=Q.requestAnimationFrame(Z),$=!0},stop:function(){Q.cancelAnimationFrame(E),$=!1},setAnimationLoop:function(K){J=K},setContext:function(K){Q=K}}}function yR(Q){let $=new WeakMap;function J(W,H){let{array:X,usage:N}=W,O=X.byteLength,G=Q.createBuffer();Q.bindBuffer(H,G),Q.bufferData(H,X,N),W.onUploadCallback();let q;if(X instanceof Float32Array)q=Q.FLOAT;else if(X instanceof Uint16Array)if(W.isFloat16BufferAttribute)q=Q.HALF_FLOAT;else q=Q.UNSIGNED_SHORT;else if(X instanceof Int16Array)q=Q.SHORT;else if(X instanceof Uint32Array)q=Q.UNSIGNED_INT;else if(X instanceof Int32Array)q=Q.INT;else if(X instanceof Int8Array)q=Q.BYTE;else if(X instanceof Uint8Array)q=Q.UNSIGNED_BYTE;else if(X instanceof Uint8ClampedArray)q=Q.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+X);return{buffer:G,type:q,bytesPerElement:X.BYTES_PER_ELEMENT,version:W.version,size:O}}function E(W,H,X){let{array:N,updateRanges:O}=H;if(Q.bindBuffer(X,W),O.length===0)Q.bufferSubData(X,0,N);else{O.sort((q,V)=>q.start-V.start);let G=0;for(let q=1;q<O.length;q++){let V=O[G],_=O[q];if(_.start<=V.start+V.count+1)V.count=Math.max(V.count,_.start+_.count-V.start);else++G,O[G]=_}O.length=G+1;for(let q=0,V=O.length;q<V;q++){let _=O[q];Q.bufferSubData(X,_.start*N.BYTES_PER_ELEMENT,N,_.start,_.count)}H.clearUpdateRanges()}H.onUploadCallback()}function Z(W){if(W.isInterleavedBufferAttribute)W=W.data;return $.get(W)}function K(W){if(W.isInterleavedBufferAttribute)W=W.data;let H=$.get(W);if(H)Q.deleteBuffer(H.buffer),$.delete(W)}function U(W,H){if(W.isInterleavedBufferAttribute)W=W.data;if(W.isGLBufferAttribute){let N=$.get(W);if(!N||N.version<W.version)$.set(W,{buffer:W.buffer,type:W.type,bytesPerElement:W.elementSize,version:W.version});return}let X=$.get(W);if(X===void 0)$.set(W,J(W,H));else if(X.version<W.version){if(X.size!==W.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");E(X.buffer,W,H),X.version=W.version}}return{get:Z,remove:K,update:U}}var hR=`#ifdef USE_ALPHAHASH
      if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uR=`#ifdef USE_ALPHAHASH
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
#endif`,xR=`#ifdef USE_ALPHAMAP
      diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lR=`#ifdef USE_ALPHAMAP
      uniform sampler2D alphaMap;
#endif`,bR=`#ifdef USE_ALPHATEST
      #ifdef ALPHA_TO_COVERAGE
      diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
      if ( diffuseColor.a == 0.0 ) discard;
      #else
      if ( diffuseColor.a < alphaTest ) discard;
      #endif
#endif`,gR=`#ifdef USE_ALPHATEST
      uniform float alphaTest;
#endif`,pR=`#ifdef USE_AOMAP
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
#endif`,mR=`#ifdef USE_AOMAP
      uniform sampler2D aoMap;
      uniform float aoMapIntensity;
#endif`,dR=`#ifdef USE_BATCHING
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
      vec3 getBatchingColor( const in float i ) {
            int size = textureSize( batchingColorTexture, 0 ).x;
            int j = int( i );
            int x = j % size;
            int y = j / size;
            return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
      }
#endif`,nR=`#ifdef USE_BATCHING
      mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cR=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
      vPosition = vec3( position );
#endif`,iR=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
      vec3 objectTangent = vec3( tangent.xyz );
#endif`,oR=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sR=`#ifdef USE_IRIDESCENCE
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
            vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );           vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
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
#endif`,rR=`#ifdef USE_BUMPMAP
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
#endif`,tR=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,aR=`#if NUM_CLIPPING_PLANES > 0
      varying vec3 vClipPosition;
      uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eR=`#if NUM_CLIPPING_PLANES > 0
      varying vec3 vClipPosition;
#endif`,Qz=`#if NUM_CLIPPING_PLANES > 0
      vClipPosition = - mvPosition.xyz;
#endif`,$z=`#if defined( USE_COLOR_ALPHA )
      diffuseColor *= vColor;
#elif defined( USE_COLOR )
      diffuseColor.rgb *= vColor;
#endif`,Jz=`#if defined( USE_COLOR_ALPHA )
      varying vec4 vColor;
#elif defined( USE_COLOR )
      varying vec3 vColor;
#endif`,Ez=`#if defined( USE_COLOR_ALPHA )
      varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
      varying vec3 vColor;
#endif`,Zz=`#if defined( USE_COLOR_ALPHA )
      vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
      vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
      vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
      vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
      vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
      vColor.xyz *= batchingColor.xyz;
#endif`,Kz=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
      mat3 tmp;
      tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
      tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
      tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
      return tmp;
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
} // validated`,Uz=`#ifdef ENVMAP_TYPE_CUBE_UV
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
                  mip = - 2.0 * log2( 1.16 * roughness );         }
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
#endif`,Wz=`vec3 transformedNormal = objectNormal;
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
#endif`,Hz=`#ifdef USE_DISPLACEMENTMAP
      uniform sampler2D displacementMap;
      uniform float displacementScale;
      uniform float displacementBias;
#endif`,Xz=`#ifdef USE_DISPLACEMENTMAP
      transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nz=`#ifdef USE_EMISSIVEMAP
      vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
      #ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
            emissiveColor = sRGBTransferEOTF( emissiveColor );
      #endif
      totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yz=`#ifdef USE_EMISSIVEMAP
      uniform sampler2D emissiveMap;
#endif`,Gz="gl_FragColor = linearToOutputTexel( gl_FragColor );",Oz=`vec4 LinearTransferOETF( in vec4 value ) {
      return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
      return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
      return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kz=`#ifdef USE_ENVMAP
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
            vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
      #else
            vec4 envColor = vec4( 0.0 );
      #endif
      #ifdef ENVMAP_BLENDING_MULTIPLY
            outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
      #elif defined( ENVMAP_BLENDING_MIX )
            outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
      #elif defined( ENVMAP_BLENDING_ADD )
            outgoingLight += envColor.xyz * specularStrength * reflectivity;
      #endif
#endif`,qz=`#ifdef USE_ENVMAP
      uniform float envMapIntensity;
      uniform float flipEnvMap;
      uniform mat3 envMapRotation;
      #ifdef ENVMAP_TYPE_CUBE
            uniform samplerCube envMap;
      #else
            uniform sampler2D envMap;
      #endif
      
#endif`,Dz=`#ifdef USE_ENVMAP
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
#endif`,Mz=`#ifdef USE_ENVMAP
      #if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
            #define ENV_WORLDPOS
      #endif
      #ifdef ENV_WORLDPOS
            
            varying vec3 vWorldPosition;
      #else
            varying vec3 vReflect;
            uniform float refractionRatio;
      #endif
#endif`,Fz=`#ifdef USE_ENVMAP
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
#endif`,Vz=`#ifdef USE_FOG
      vFogDepth = - mvPosition.z;
#endif`,_z=`#ifdef USE_FOG
      varying float vFogDepth;
#endif`,Bz=`#ifdef USE_FOG
      #ifdef FOG_EXP2
            float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
      #else
            float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
      #endif
      gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cz=`#ifdef USE_FOG
      uniform vec3 fogColor;
      varying float vFogDepth;
      #ifdef FOG_EXP2
            uniform float fogDensity;
      #else
            uniform float fogNear;
            uniform float fogFar;
      #endif
#endif`,Lz=`#ifdef USE_GRADIENTMAP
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
}`,Rz=`#ifdef USE_LIGHTMAP
      uniform sampler2D lightMap;
      uniform float lightMapIntensity;
#endif`,zz=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Iz=`varying vec3 vViewPosition;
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
#define RE_Direct                   RE_Direct_Lambert
#define RE_IndirectDiffuse          RE_IndirectDiffuse_Lambert`,wz=`uniform bool receiveShadow;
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
      uniform sampler2D ltc_1;      uniform sampler2D ltc_2;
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
#endif`,Az=`#ifdef USE_ENVMAP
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
                  reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,Pz=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sz=`varying vec3 vViewPosition;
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
#define RE_Direct                   RE_Direct_Toon
#define RE_IndirectDiffuse          RE_IndirectDiffuse_Toon`,Tz=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fz=`varying vec3 vViewPosition;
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
#define RE_Direct                   RE_Direct_BlinnPhong
#define RE_IndirectDiffuse          RE_IndirectDiffuse_BlinnPhong`,vz=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
      material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
      material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
      material.clearcoat = saturate( material.clearcoat );  material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
      material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,jz=`struct PhysicalMaterial {
      vec3 diffuseColor;
      float roughness;
      vec3 specularColor;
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
            float v = 0.5 / ( gv + gl );
            return saturate(v);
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
      vec3 f0 = material.specularColor;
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
      mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
      float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
      float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
      float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
      return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
      float dotNV = saturate( dot( normal, viewDir ) );
      const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
      const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
      vec4 r = roughness * c0 + c1;
      float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
      vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
      return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
      vec2 fab = DFGApprox( normal, viewDir, roughness );
      return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
      vec2 fab = DFGApprox( normal, viewDir, roughness );
      #ifdef USE_IRIDESCENCE
            vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
      #else
            vec3 Fr = specularColor;
      #endif
      vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
      float Ess = fab.x + fab.y;
      float Ems = 1.0 - Ess;
      vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619; vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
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
            rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;        rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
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
            vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
            reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
            reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
      #endif
      reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
      reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
      reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
      #ifdef USE_CLEARCOAT
            clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
      #endif
      #ifdef USE_SHEEN
            sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
      #endif
      vec3 singleScattering = vec3( 0.0 );
      vec3 multiScattering = vec3( 0.0 );
      vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
      #ifdef USE_IRIDESCENCE
            computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
      #else
            computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
      #endif
      vec3 totalScattering = singleScattering + multiScattering;
      vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
      reflectedLight.indirectSpecular += radiance * singleScattering;
      reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
      reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct                   RE_Direct_Physical
#define RE_Direct_RectArea          RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse          RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular         RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
      return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,yz=`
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
            material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
            #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
      vec3 radiance = vec3( 0.0 );
      vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,hz=`#if defined( RE_IndirectDiffuse )
      #ifdef USE_LIGHTMAP
            vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
            vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
            irradiance += lightMapIrradiance;
      #endif
      #if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
            iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,uz=`#if defined( RE_IndirectDiffuse )
      RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
      RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xz=`#if defined( USE_LOGDEPTHBUF )
      gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lz=`#if defined( USE_LOGDEPTHBUF )
      uniform float logDepthBufFC;
      varying float vFragDepth;
      varying float vIsPerspective;
#endif`,bz=`#ifdef USE_LOGDEPTHBUF
      varying float vFragDepth;
      varying float vIsPerspective;
#endif`,gz=`#ifdef USE_LOGDEPTHBUF
      vFragDepth = 1.0 + gl_Position.w;
      vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pz=`#ifdef USE_MAP
      vec4 sampledDiffuseColor = texture2D( map, vMapUv );
      #ifdef DECODE_VIDEO_TEXTURE
            sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
      #endif
      diffuseColor *= sampledDiffuseColor;
#endif`,mz=`#ifdef USE_MAP
      uniform sampler2D map;
#endif`,dz=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nz=`#if defined( USE_POINTS_UV )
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
#endif`,cz=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
      vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
      metalnessFactor *= texelMetalness.b;
#endif`,iz=`#ifdef USE_METALNESSMAP
      uniform sampler2D metalnessMap;
#endif`,oz=`#ifdef USE_INSTANCING_MORPH
      float morphTargetInfluences[ MORPHTARGETS_COUNT ];
      float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
      for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
            morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
      }
#endif`,sz=`#if defined( USE_MORPHCOLORS )
      vColor *= morphTargetBaseInfluence;
      for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
            #if defined( USE_COLOR_ALPHA )
                  if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
            #elif defined( USE_COLOR )
                  if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
            #endif
      }
#endif`,rz=`#ifdef USE_MORPHNORMALS
      objectNormal *= morphTargetBaseInfluence;
      for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
            if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
      }
#endif`,tz=`#ifdef USE_MORPHTARGETS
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
#endif`,az=`#ifdef USE_MORPHTARGETS
      transformed *= morphTargetBaseInfluence;
      for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
            if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
      }
#endif`,ez=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,QI=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
      mapN.xy *= normalScale;
      normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
      normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,$I=`#ifndef FLAT_SHADED
      varying vec3 vNormal;
      #ifdef USE_TANGENT
            varying vec3 vTangent;
            varying vec3 vBitangent;
      #endif
#endif`,JI=`#ifndef FLAT_SHADED
      varying vec3 vNormal;
      #ifdef USE_TANGENT
            varying vec3 vTangent;
            varying vec3 vBitangent;
      #endif
#endif`,EI=`#ifndef FLAT_SHADED
      vNormal = normalize( transformedNormal );
      #ifdef USE_TANGENT
            vTangent = normalize( transformedTangent );
            vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
      #endif
#endif`,ZI=`#ifdef USE_NORMALMAP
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
#endif`,KI=`#ifdef USE_CLEARCOAT
      vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,UI=`#ifdef USE_CLEARCOAT_NORMALMAP
      vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
      clearcoatMapN.xy *= clearcoatNormalScale;
      clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,WI=`#ifdef USE_CLEARCOATMAP
      uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
      uniform sampler2D clearcoatNormalMap;
      uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
      uniform sampler2D clearcoatRoughnessMap;
#endif`,HI=`#ifdef USE_IRIDESCENCEMAP
      uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
      uniform sampler2D iridescenceThicknessMap;
#endif`,XI=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,NI=`vec3 packNormalToRGB( const in vec3 normal ) {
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
      return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
      return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
      return ( near * far ) / ( ( far - near ) * depth - far );
}`,YI=`#ifdef PREMULTIPLIED_ALPHA
      gl_FragColor.rgb *= gl_FragColor.a;
#endif`,GI=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
      mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
      mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,OI=`#ifdef DITHERING
      gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kI=`#ifdef DITHERING
      vec3 dithering( vec3 color ) {
            float grid_position = rand( gl_FragCoord.xy );
            vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
            dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
            return color + dither_shift_RGB;
      }
#endif`,qI=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
      vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
      roughnessFactor *= texelRoughness.g;
#endif`,DI=`#ifdef USE_ROUGHNESSMAP
      uniform sampler2D roughnessMap;
#endif`,MI=`#if NUM_SPOT_LIGHT_COORDS > 0
      varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
      uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
      #if NUM_DIR_LIGHT_SHADOWS > 0
            uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
            uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
            uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
      float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
            return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
      }
      vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
            return unpackRGBATo2Half( texture2D( shadow, uv ) );
      }
      float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
            float occlusion = 1.0;
            vec2 distribution = texture2DDistribution( shadow, uv );
            float hard_shadow = step( compare , distribution.x );
            if (hard_shadow != 1.0 ) {
                  float distance = compare - distribution.x ;
                  float variance = max( 0.00000, distribution.y * distribution.y );
                  float softness_probability = variance / (variance + distance * distance );                softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );                  occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
            }
            return occlusion;
      }
      float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
            float shadow = 1.0;
            shadowCoord.xyz /= shadowCoord.w;
            shadowCoord.z += shadowBias;
            bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
            bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
            if ( frustumTest ) {
            #if defined( SHADOWMAP_TYPE_PCF )
                  vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
                  float dx0 = - texelSize.x * shadowRadius;
                  float dy0 = - texelSize.y * shadowRadius;
                  float dx1 = + texelSize.x * shadowRadius;
                  float dy1 = + texelSize.y * shadowRadius;
                  float dx2 = dx0 / 2.0;
                  float dy2 = dy0 / 2.0;
                  float dx3 = dx1 / 2.0;
                  float dy3 = dy1 / 2.0;
                  shadow = (
                        texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
                        texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
                        texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
                        texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
                        texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
                        texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
                        texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
                        texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
                        texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
                        texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
                        texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
                        texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
                        texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
                        texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
                        texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
                        texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
                        texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
                  ) * ( 1.0 / 17.0 );
            #elif defined( SHADOWMAP_TYPE_PCF_SOFT )
                  vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
                  float dx = texelSize.x;
                  float dy = texelSize.y;
                  vec2 uv = shadowCoord.xy;
                  vec2 f = fract( uv * shadowMapSize + 0.5 );
                  uv -= f * texelSize;
                  shadow = (
                        texture2DCompare( shadowMap, uv, shadowCoord.z ) +
                        texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
                        texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
                        texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
                        mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
                               texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
                               f.x ) +
                        mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
                               texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
                               f.x ) +
                        mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
                               texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
                               f.y ) +
                        mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
                               texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
                               f.y ) +
                        mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
                                      texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
                                      f.x ),
                               mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
                                      texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
                                      f.x ),
                               f.y )
                  ) * ( 1.0 / 9.0 );
            #elif defined( SHADOWMAP_TYPE_VSM )
                  shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
            #else
                  shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
            #endif
            }
            return mix( 1.0, shadow, shadowIntensity );
      }
      vec2 cubeToUV( vec3 v, float texelSizeY ) {
            vec3 absV = abs( v );
            float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
            absV *= scaleToCube;
            v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
            vec2 planar = v.xy;
            float almostATexel = 1.5 * texelSizeY;
            float almostOne = 1.0 - almostATexel;
            if ( absV.z >= almostOne ) {
                  if ( v.z > 0.0 )
                        planar.x = 4.0 - v.x;
            } else if ( absV.x >= almostOne ) {
                  float signX = sign( v.x );
                  planar.x = v.z * signX + 2.0 * signX;
            } else if ( absV.y >= almostOne ) {
                  float signY = sign( v.y );
                  planar.x = v.x + 2.0 * signY + 2.0;
                  planar.y = v.z * signY - 2.0;
            }
            return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
      }
      float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
            float shadow = 1.0;
            vec3 lightToPosition = shadowCoord.xyz;
            
            float lightToPositionLength = length( lightToPosition );
            if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
                  float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );                 dp += shadowBias;
                  vec3 bd3D = normalize( lightToPosition );
                  vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
                  #if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
                        vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
                        shadow = (
                              texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
                              texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
                              texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
                              texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
                              texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
                              texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
                              texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
                              texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
                              texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
                        ) * ( 1.0 / 9.0 );
                  #else
                        shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
                  #endif
            }
            return mix( 1.0, shadow, shadowIntensity );
      }
#endif`,FI=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,VI=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
      vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,_I=`float getShadowMask() {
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
      #if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,BI=`#ifdef USE_SKINNING
      mat4 boneMatX = getBoneMatrix( skinIndex.x );
      mat4 boneMatY = getBoneMatrix( skinIndex.y );
      mat4 boneMatZ = getBoneMatrix( skinIndex.z );
      mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,CI=`#ifdef USE_SKINNING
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
#endif`,LI=`#ifdef USE_SKINNING
      vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
      vec4 skinned = vec4( 0.0 );
      skinned += boneMatX * skinVertex * skinWeight.x;
      skinned += boneMatY * skinVertex * skinWeight.y;
      skinned += boneMatZ * skinVertex * skinWeight.z;
      skinned += boneMatW * skinVertex * skinWeight.w;
      transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,RI=`#ifdef USE_SKINNING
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
#endif`,zI=`float specularStrength;
#ifdef USE_SPECULARMAP
      vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
      specularStrength = texelSpecular.r;
#else
      specularStrength = 1.0;
#endif`,II=`#ifdef USE_SPECULARMAP
      uniform sampler2D specularMap;
#endif`,wI=`#if defined( TONE_MAPPING )
      gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,AI=`#ifndef saturate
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
            vec3( 0.59719, 0.07600, 0.02840 ),        vec3( 0.35458, 0.90834, 0.13383 ),
            vec3( 0.04823, 0.01566, 0.83777 )
      );
      const mat3 ACESOutputMat = mat3(
            vec3(  1.60475, -0.10208, -0.00327 ),           vec3( -0.53108,  1.10813, -0.07276 ),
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
      const float AgxMinEv = - 12.47393;  const float AgxMaxEv = 4.026069;
      color *= toneMappingExposure;
      color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
      color = AgXInsetMatrix * color;
      color = max( color, 1e-10 );  color = log2( color );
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,PI=`#ifdef USE_TRANSMISSION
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
            n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
            pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
            material.attenuationColor, material.attenuationDistance );
      material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
      totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,SI=`#ifdef USE_TRANSMISSION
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
                  vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );              return transmittance;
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
#endif`,TI=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fI=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vI=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jI=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
      vec4 worldPosition = vec4( transformed, 1.0 );
      #ifdef USE_BATCHING
            worldPosition = batchingMatrix * worldPosition;
      #endif
      #ifdef USE_INSTANCING
            worldPosition = instanceMatrix * worldPosition;
      #endif
      worldPosition = modelMatrix * worldPosition;
#endif`,yI=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
      vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
      gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hI=`uniform sampler2D t2D;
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
}`,uI=`varying vec3 vWorldDirection;
#include <common>
void main() {
      vWorldDirection = transformDirection( position, modelMatrix );
      #include <begin_vertex>
      #include <project_vertex>
      gl_Position.z = gl_Position.w;
}`,xI=`#ifdef ENVMAP_TYPE_CUBE
      uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
      uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
      #ifdef ENVMAP_TYPE_CUBE
            vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
      #elif defined( ENVMAP_TYPE_CUBE_UV )
            vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
      #else
            vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
      #endif
      texColor.rgb *= backgroundIntensity;
      gl_FragColor = texColor;
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
}`,lI=`varying vec3 vWorldDirection;
#include <common>
void main() {
      vWorldDirection = transformDirection( position, modelMatrix );
      #include <begin_vertex>
      #include <project_vertex>
      gl_Position.z = gl_Position.w;
}`,bI=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
      vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
      gl_FragColor = texColor;
      gl_FragColor.a *= opacity;
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
}`,gI=`#include <common>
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
}`,pI=`#if DEPTH_PACKING == 3200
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
      float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
      #if DEPTH_PACKING == 3200
            gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
      #elif DEPTH_PACKING == 3201
            gl_FragColor = packDepthToRGBA( fragCoordZ );
      #elif DEPTH_PACKING == 3202
            gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
      #elif DEPTH_PACKING == 3203
            gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
      #endif
}`,mI=`#define DISTANCE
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
}`,dI=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
      gl_FragColor = packDepthToRGBA( dist );
}`,nI=`varying vec3 vWorldDirection;
#include <common>
void main() {
      vWorldDirection = transformDirection( position, modelMatrix );
      #include <begin_vertex>
      #include <project_vertex>
}`,cI=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
      vec3 direction = normalize( vWorldDirection );
      vec2 sampleUV = equirectUv( direction );
      gl_FragColor = texture2D( tEquirect, sampleUV );
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
}`,iI=`uniform float scale;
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
}`,oI=`uniform vec3 diffuse;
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
}`,sI=`#include <common>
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
}`,rI=`uniform vec3 diffuse;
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
}`,tI=`#define LAMBERT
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
}`,aI=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,eI=`#define MATCAP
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
}`,Q2=`#define MATCAP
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
}`,$2=`#define NORMAL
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
}`,J2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
      varying vec3 vViewPosition;
#endif
#include <packing>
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
      gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
      #ifdef OPAQUE
            gl_FragColor.a = 1.0;
      #endif
}`,E2=`#define PHONG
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
}`,Z2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,K2=`#define STANDARD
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
}`,U2=`#define STANDARD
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
#include <packing>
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
            float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
            outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,W2=`#define TOON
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
}`,H2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,X2=`uniform float size;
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
}`,N2=`uniform vec3 diffuse;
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
}`,Y2=`#include <common>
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
}`,G2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,O2=`uniform float rotation;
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
}`,k2=`uniform vec3 diffuse;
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
}`,H8={alphahash_fragment:hR,alphahash_pars_fragment:uR,alphamap_fragment:xR,alphamap_pars_fragment:lR,alphatest_fragment:bR,alphatest_pars_fragment:gR,aomap_fragment:pR,aomap_pars_fragment:mR,batching_pars_vertex:dR,batching_vertex:nR,begin_vertex:cR,beginnormal_vertex:iR,bsdfs:oR,iridescence_fragment:sR,bumpmap_pars_fragment:rR,clipping_planes_fragment:tR,clipping_planes_pars_fragment:aR,clipping_planes_pars_vertex:eR,clipping_planes_vertex:Qz,color_fragment:$z,color_pars_fragment:Jz,color_pars_vertex:Ez,color_vertex:Zz,common:Kz,cube_uv_reflection_fragment:Uz,defaultnormal_vertex:Wz,displacementmap_pars_vertex:Hz,displacementmap_vertex:Xz,emissivemap_fragment:Nz,emissivemap_pars_fragment:Yz,colorspace_fragment:Gz,colorspace_pars_fragment:Oz,envmap_fragment:kz,envmap_common_pars_fragment:qz,envmap_pars_fragment:Dz,envmap_pars_vertex:Mz,envmap_physical_pars_fragment:Az,envmap_vertex:Fz,fog_vertex:Vz,fog_pars_vertex:_z,fog_fragment:Bz,fog_pars_fragment:Cz,gradientmap_pars_fragment:Lz,lightmap_pars_fragment:Rz,lights_lambert_fragment:zz,lights_lambert_pars_fragment:Iz,lights_pars_begin:wz,lights_toon_fragment:Pz,lights_toon_pars_fragment:Sz,lights_phong_fragment:Tz,lights_phong_pars_fragment:fz,lights_physical_fragment:vz,lights_physical_pars_fragment:jz,lights_fragment_begin:yz,lights_fragment_maps:hz,lights_fragment_end:uz,logdepthbuf_fragment:xz,logdepthbuf_pars_fragment:lz,logdepthbuf_pars_vertex:bz,logdepthbuf_vertex:gz,map_fragment:pz,map_pars_fragment:mz,map_particle_fragment:dz,map_particle_pars_fragment:nz,metalnessmap_fragment:cz,metalnessmap_pars_fragment:iz,morphinstance_vertex:oz,morphcolor_vertex:sz,morphnormal_vertex:rz,morphtarget_pars_vertex:tz,morphtarget_vertex:az,normal_fragment_begin:ez,normal_fragment_maps:QI,normal_pars_fragment:$I,normal_pars_vertex:JI,normal_vertex:EI,normalmap_pars_fragment:ZI,clearcoat_normal_fragment_begin:KI,clearcoat_normal_fragment_maps:UI,clearcoat_pars_fragment:WI,iridescence_pars_fragment:HI,opaque_fragment:XI,packing:NI,premultiplied_alpha_fragment:YI,project_vertex:GI,dithering_fragment:OI,dithering_pars_fragment:kI,roughnessmap_fragment:qI,roughnessmap_pars_fragment:DI,shadowmap_pars_fragment:MI,shadowmap_pars_vertex:FI,shadowmap_vertex:VI,shadowmask_pars_fragment:_I,skinbase_vertex:BI,skinning_pars_vertex:CI,skinning_vertex:LI,skinnormal_vertex:RI,specularmap_fragment:zI,specularmap_pars_fragment:II,tonemapping_fragment:wI,tonemapping_pars_fragment:AI,transmission_fragment:PI,transmission_pars_fragment:SI,uv_pars_fragment:TI,uv_pars_vertex:fI,uv_vertex:vI,worldpos_vertex:jI,background_vert:yI,background_frag:hI,backgroundCube_vert:uI,backgroundCube_frag:xI,cube_vert:lI,cube_frag:bI,depth_vert:gI,depth_frag:pI,distanceRGBA_vert:mI,distanceRGBA_frag:dI,equirect_vert:nI,equirect_frag:cI,linedashed_vert:iI,linedashed_frag:oI,meshbasic_vert:sI,meshbasic_frag:rI,meshlambert_vert:tI,meshlambert_frag:aI,meshmatcap_vert:eI,meshmatcap_frag:Q2,meshnormal_vert:$2,meshnormal_frag:J2,meshphong_vert:E2,meshphong_frag:Z2,meshphysical_vert:K2,meshphysical_frag:U2,meshtoon_vert:W2,meshtoon_frag:H2,points_vert:X2,points_frag:N2,shadow_vert:Y2,shadow_frag:G2,sprite_vert:O2,sprite_frag:k2},r0={common:{diffuse:{value:new g0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Q8},alphaMap:{value:null},alphaMapTransform:{value:new Q8},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Q8}},envmap:{envMap:{value:null},envMapRotation:{value:new Q8},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Q8}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Q8}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Q8},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Q8},normalScale:{value:new d0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Q8},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Q8}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Q8}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Q8}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new g0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new g0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Q8},alphaTest:{value:0},uvTransform:{value:new Q8}},sprite:{diffuse:{value:new g0(16777215)},opacity:{value:1},center:{value:new d0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Q8},alphaMap:{value:null},alphaMapTransform:{value:new Q8},alphaTest:{value:0}}},XQ={basic:{uniforms:_9([r0.common,r0.specularmap,r0.envmap,r0.aomap,r0.lightmap,r0.fog]),vertexShader:H8.meshbasic_vert,fragmentShader:H8.meshbasic_frag},lambert:{uniforms:_9([r0.common,r0.specularmap,r0.envmap,r0.aomap,r0.lightmap,r0.emissivemap,r0.bumpmap,r0.normalmap,r0.displacementmap,r0.fog,r0.lights,{emissive:{value:new g0(0)}}]),vertexShader:H8.meshlambert_vert,fragmentShader:H8.meshlambert_frag},phong:{uniforms:_9([r0.common,r0.specularmap,r0.envmap,r0.aomap,r0.lightmap,r0.emissivemap,r0.bumpmap,r0.normalmap,r0.displacementmap,r0.fog,r0.lights,{emissive:{value:new g0(0)},specular:{value:new g0(1118481)},shininess:{value:30}}]),vertexShader:H8.meshphong_vert,fragmentShader:H8.meshphong_frag},standard:{uniforms:_9([r0.common,r0.envmap,r0.aomap,r0.lightmap,r0.emissivemap,r0.bumpmap,r0.normalmap,r0.displacementmap,r0.roughnessmap,r0.metalnessmap,r0.fog,r0.lights,{emissive:{value:new g0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:H8.meshphysical_vert,fragmentShader:H8.meshphysical_frag},toon:{uniforms:_9([r0.common,r0.aomap,r0.lightmap,r0.emissivemap,r0.bumpmap,r0.normalmap,r0.displacementmap,r0.gradientmap,r0.fog,r0.lights,{emissive:{value:new g0(0)}}]),vertexShader:H8.meshtoon_vert,fragmentShader:H8.meshtoon_frag},matcap:{uniforms:_9([r0.common,r0.bumpmap,r0.normalmap,r0.displacementmap,r0.fog,{matcap:{value:null}}]),vertexShader:H8.meshmatcap_vert,fragmentShader:H8.meshmatcap_frag},points:{uniforms:_9([r0.points,r0.fog]),vertexShader:H8.points_vert,fragmentShader:H8.points_frag},dashed:{uniforms:_9([r0.common,r0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:H8.linedashed_vert,fragmentShader:H8.linedashed_frag},depth:{uniforms:_9([r0.common,r0.displacementmap]),vertexShader:H8.depth_vert,fragmentShader:H8.depth_frag},normal:{uniforms:_9([r0.common,r0.bumpmap,r0.normalmap,r0.displacementmap,{opacity:{value:1}}]),vertexShader:H8.meshnormal_vert,fragmentShader:H8.meshnormal_frag},sprite:{uniforms:_9([r0.sprite,r0.fog]),vertexShader:H8.sprite_vert,fragmentShader:H8.sprite_frag},background:{uniforms:{uvTransform:{value:new Q8},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:H8.background_vert,fragmentShader:H8.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Q8}},vertexShader:H8.backgroundCube_vert,fragmentShader:H8.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:H8.cube_vert,fragmentShader:H8.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:H8.equirect_vert,fragmentShader:H8.equirect_frag},distanceRGBA:{uniforms:_9([r0.common,r0.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:H8.distanceRGBA_vert,fragmentShader:H8.distanceRGBA_frag},shadow:{uniforms:_9([r0.lights,r0.fog,{color:{value:new g0(0)},opacity:{value:1}}]),vertexShader:H8.shadow_vert,fragmentShader:H8.shadow_frag}};XQ.physical={uniforms:_9([XQ.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Q8},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Q8},clearcoatNormalScale:{value:new d0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Q8},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Q8},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Q8},sheen:{value:0},sheenColor:{value:new g0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Q8},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Q8},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Q8},transmissionSamplerSize:{value:new d0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Q8},attenuationDistance:{value:0},attenuationColor:{value:new g0(0)},specularColor:{value:new g0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Q8},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Q8},anisotropyVector:{value:new d0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Q8}}]),vertexShader:H8.meshphysical_vert,fragmentShader:H8.meshphysical_frag};var HX={r:0,b:0,g:0},IJ=new f9,q2=new I8;function D2(Q,$,J,E,Z,K,U){let W=new g0(0),H=K===!0?0:1,X,N,O=null,G=0,q=null;function V(D){let z=D.isScene===!0?D.background:null;if(z&&z.isTexture)z=(D.backgroundBlurriness>0?J:$).get(z);return z}function _(D){let z=!1,h=V(D);if(h===null)Y(W,H);else if(h&&h.isColor)Y(h,1),z=!0;let v=Q.xr.getEnvironmentBlendMode();if(v==="additive")E.buffers.color.setClear(0,0,0,1,U);else if(v==="alpha-blend")E.buffers.color.setClear(0,0,0,0,U);if(Q.autoClear||z)E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),Q.clear(Q.autoClearColor,Q.autoClearDepth,Q.autoClearStencil)}function M(D,z){let h=V(z);if(h&&(h.isCubeTexture||h.mapping===QU)){if(N===void 0)N=new V1(new j9(1,1,1),new d9({name:"BackgroundCubeMaterial",uniforms:LJ(XQ.backgroundCube.uniforms),vertexShader:XQ.backgroundCube.vertexShader,fragmentShader:XQ.backgroundCube.fragmentShader,side:v9,depthTest:!1,depthWrite:!1,fog:!1})),N.geometry.deleteAttribute("normal"),N.geometry.deleteAttribute("uv"),N.onBeforeRender=function(v,j,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(N.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Z.update(N);if(IJ.copy(z.backgroundRotation),IJ.x*=-1,IJ.y*=-1,IJ.z*=-1,h.isCubeTexture&&h.isRenderTargetTexture===!1)IJ.y*=-1,IJ.z*=-1;if(N.material.uniforms.envMap.value=h,N.material.uniforms.flipEnvMap.value=h.isCubeTexture&&h.isRenderTargetTexture===!1?-1:1,N.material.uniforms.backgroundBlurriness.value=z.backgroundBlurriness,N.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,N.material.uniforms.backgroundRotation.value.setFromMatrix4(q2.makeRotationFromEuler(IJ)),N.material.toneMapped=f8.getTransfer(h.colorSpace)!==Z6,O!==h||G!==h.version||q!==Q.toneMapping)N.material.needsUpdate=!0,O=h,G=h.version,q=Q.toneMapping;N.layers.enableAll(),D.unshift(N,N.geometry,N.material,0,0,null)}else if(h&&h.isTexture){if(X===void 0)X=new V1(new g7(2,2),new d9({name:"BackgroundMaterial",uniforms:LJ(XQ.background.uniforms),vertexShader:XQ.background.vertexShader,fragmentShader:XQ.background.fragmentShader,side:rE,depthTest:!1,depthWrite:!1,fog:!1})),X.geometry.deleteAttribute("normal"),Object.defineProperty(X.material,"map",{get:function(){return this.uniforms.t2D.value}}),Z.update(X);if(X.material.uniforms.t2D.value=h,X.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,X.material.toneMapped=f8.getTransfer(h.colorSpace)!==Z6,h.matrixAutoUpdate===!0)h.updateMatrix();if(X.material.uniforms.uvTransform.value.copy(h.matrix),O!==h||G!==h.version||q!==Q.toneMapping)X.material.needsUpdate=!0,O=h,G=h.version,q=Q.toneMapping;X.layers.enableAll(),D.unshift(X,X.geometry,X.material,0,0,null)}}function Y(D,z){D.getRGB(HX,lO(Q)),E.buffers.color.setClear(HX.r,HX.g,HX.b,z,U)}function F(){if(N!==void 0)N.geometry.dispose(),N.material.dispose();if(X!==void 0)X.geometry.dispose(),X.material.dispose()}return{getClearColor:function(){return W},setClearColor:function(D,z=1){W.set(D),H=z,Y(W,H)},getClearAlpha:function(){return H},setClearAlpha:function(D){H=D,Y(W,H)},render:_,addToRenderList:M,dispose:F}}function M2(Q,$){let J=Q.getParameter(Q.MAX_VERTEX_ATTRIBS),E={},Z=G(null),K=Z,U=!1;function W(P,b,Z0,K0,J0){let _0=!1,Y0=O(K0,Z0,b);if(K!==Y0)K=Y0,X(K.object);if(_0=q(P,K0,Z0,J0),_0)V(P,K0,Z0,J0);if(J0!==null)$.update(J0,Q.ELEMENT_ARRAY_BUFFER);if(_0||U){if(U=!1,z(P,b,Z0,K0),J0!==null)Q.bindBuffer(Q.ELEMENT_ARRAY_BUFFER,$.get(J0).buffer)}}function H(){return Q.createVertexArray()}function X(P){return Q.bindVertexArray(P)}function N(P){return Q.deleteVertexArray(P)}function O(P,b,Z0){let K0=Z0.wireframe===!0,J0=E[P.id];if(J0===void 0)J0={},E[P.id]=J0;let _0=J0[b.id];if(_0===void 0)_0={},J0[b.id]=_0;let Y0=_0[K0];if(Y0===void 0)Y0=G(H()),_0[K0]=Y0;return Y0}function G(P){let b=[],Z0=[],K0=[];for(let J0=0;J0<J;J0++)b[J0]=0,Z0[J0]=0,K0[J0]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:Z0,attributeDivisors:K0,object:P,attributes:{},index:null}}function q(P,b,Z0,K0){let J0=K.attributes,_0=b.attributes,Y0=0,S0=Z0.getAttributes();for(let H0 in S0)if(S0[H0].location>=0){let J1=J0[H0],d1=_0[H0];if(d1===void 0){if(H0==="instanceMatrix"&&P.instanceMatrix)d1=P.instanceMatrix;if(H0==="instanceColor"&&P.instanceColor)d1=P.instanceColor}if(J1===void 0)return!0;if(J1.attribute!==d1)return!0;if(d1&&J1.data!==d1.data)return!0;Y0++}if(K.attributesNum!==Y0)return!0;if(K.index!==K0)return!0;return!1}function V(P,b,Z0,K0){let J0={},_0=b.attributes,Y0=0,S0=Z0.getAttributes();for(let H0 in S0)if(S0[H0].location>=0){let J1=_0[H0];if(J1===void 0){if(H0==="instanceMatrix"&&P.instanceMatrix)J1=P.instanceMatrix;if(H0==="instanceColor"&&P.instanceColor)J1=P.instanceColor}let d1={};if(d1.attribute=J1,J1&&J1.data)d1.data=J1.data;J0[H0]=d1,Y0++}K.attributes=J0,K.attributesNum=Y0,K.index=K0}function _(){let P=K.newAttributes;for(let b=0,Z0=P.length;b<Z0;b++)P[b]=0}function M(P){Y(P,0)}function Y(P,b){let{newAttributes:Z0,enabledAttributes:K0,attributeDivisors:J0}=K;if(Z0[P]=1,K0[P]===0)Q.enableVertexAttribArray(P),K0[P]=1;if(J0[P]!==b)Q.vertexAttribDivisor(P,b),J0[P]=b}function F(){let{newAttributes:P,enabledAttributes:b}=K;for(let Z0=0,K0=b.length;Z0<K0;Z0++)if(b[Z0]!==P[Z0])Q.disableVertexAttribArray(Z0),b[Z0]=0}function D(P,b,Z0,K0,J0,_0,Y0){if(Y0===!0)Q.vertexAttribIPointer(P,b,Z0,J0,_0);else Q.vertexAttribPointer(P,b,Z0,K0,J0,_0)}function z(P,b,Z0,K0){_();let J0=K0.attributes,_0=Z0.getAttributes(),Y0=b.defaultAttributeValues;for(let S0 in _0){let H0=_0[S0];if(H0.location>=0){let e0=J0[S0];if(e0===void 0){if(S0==="instanceMatrix"&&P.instanceMatrix)e0=P.instanceMatrix;if(S0==="instanceColor"&&P.instanceColor)e0=P.instanceColor}if(e0!==void 0){let{normalized:J1,itemSize:d1}=e0,s1=$.get(e0);if(s1===void 0)continue;let{buffer:q0,type:T0,bytesPerElement:C1}=s1,I1=T0===Q.INT||T0===Q.UNSIGNED_INT||e0.gpuType===QO;if(e0.isInterleavedBufferAttribute){let t0=e0.data,L1=t0.stride,v8=e0.offset;if(t0.isInstancedInterleavedBuffer){for(let $8=0;$8<H0.locationSize;$8++)Y(H0.location+$8,t0.meshPerAttribute);if(P.isInstancedMesh!==!0&&K0._maxInstanceCount===void 0)K0._maxInstanceCount=t0.meshPerAttribute*t0.count}else for(let $8=0;$8<H0.locationSize;$8++)M(H0.location+$8);Q.bindBuffer(Q.ARRAY_BUFFER,q0);for(let $8=0;$8<H0.locationSize;$8++)D(H0.location+$8,d1/H0.locationSize,T0,J1,L1*C1,(v8+d1/H0.locationSize*$8)*C1,I1)}else{if(e0.isInstancedBufferAttribute){for(let t0=0;t0<H0.locationSize;t0++)Y(H0.location+t0,e0.meshPerAttribute);if(P.isInstancedMesh!==!0&&K0._maxInstanceCount===void 0)K0._maxInstanceCount=e0.meshPerAttribute*e0.count}else for(let t0=0;t0<H0.locationSize;t0++)M(H0.location+t0);Q.bindBuffer(Q.ARRAY_BUFFER,q0);for(let t0=0;t0<H0.locationSize;t0++)D(H0.location+t0,d1/H0.locationSize,T0,J1,d1*C1,d1/H0.locationSize*t0*C1,I1)}}else if(Y0!==void 0){let J1=Y0[S0];if(J1!==void 0)switch(J1.length){case 2:Q.vertexAttrib2fv(H0.location,J1);break;case 3:Q.vertexAttrib3fv(H0.location,J1);break;case 4:Q.vertexAttrib4fv(H0.location,J1);break;default:Q.vertexAttrib1fv(H0.location,J1)}}}}F()}function h(){p();for(let P in E){let b=E[P];for(let Z0 in b){let K0=b[Z0];for(let J0 in K0)N(K0[J0].object),delete K0[J0];delete b[Z0]}delete E[P]}}function v(P){if(E[P.id]===void 0)return;let b=E[P.id];for(let Z0 in b){let K0=b[Z0];for(let J0 in K0)N(K0[J0].object),delete K0[J0];delete b[Z0]}delete E[P.id]}function j(P){for(let b in E){let Z0=E[b];if(Z0[P.id]===void 0)continue;let K0=Z0[P.id];for(let J0 in K0)N(K0[J0].object),delete K0[J0];delete Z0[P.id]}}function p(){if(A(),U=!0,K===Z)return;K=Z,X(K.object)}function A(){Z.geometry=null,Z.program=null,Z.wireframe=!1}return{setup:W,reset:p,resetDefaultState:A,dispose:h,releaseStatesOfGeometry:v,releaseStatesOfProgram:j,initAttributes:_,enableAttribute:M,disableUnusedAttributes:F}}function F2(Q,$,J){let E;function Z(X){E=X}function K(X,N){Q.drawArrays(E,X,N),J.update(N,E,1)}function U(X,N,O){if(O===0)return;Q.drawArraysInstanced(E,X,N,O),J.update(N,E,O)}function W(X,N,O){if(O===0)return;$.get("WEBGL_multi_draw").multiDrawArraysWEBGL(E,X,0,N,0,O);let q=0;for(let V=0;V<O;V++)q+=N[V];J.update(q,E,1)}function H(X,N,O,G){if(O===0)return;let q=$.get("WEBGL_multi_draw");if(q===null)for(let V=0;V<X.length;V++)U(X[V],N[V],G[V]);else{q.multiDrawArraysInstancedWEBGL(E,X,0,N,0,G,0,O);let V=0;for(let _=0;_<O;_++)V+=N[_]*G[_];J.update(V,E,1)}}this.setMode=Z,this.render=K,this.renderInstances=U,this.renderMultiDraw=W,this.renderMultiDrawInstances=H}function V2(Q,$,J,E){let Z;function K(){if(Z!==void 0)return Z;if($.has("EXT_texture_filter_anisotropic")===!0){let j=$.get("EXT_texture_filter_anisotropic");Z=Q.getParameter(j.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Z=0;return Z}function U(j){if(j!==WQ&&E.convert(j)!==Q.getParameter(Q.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function W(j){let p=j===_J&&($.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float"));if(j!==A$&&E.convert(j)!==Q.getParameter(Q.IMPLEMENTATION_COLOR_READ_TYPE)&&j!==P$&&!p)return!1;return!0}function H(j){if(j==="highp"){if(Q.getShaderPrecisionFormat(Q.VERTEX_SHADER,Q.HIGH_FLOAT).precision>0&&Q.getShaderPrecisionFormat(Q.FRAGMENT_SHADER,Q.HIGH_FLOAT).precision>0)return"highp";j="mediump"}if(j==="mediump"){if(Q.getShaderPrecisionFormat(Q.VERTEX_SHADER,Q.MEDIUM_FLOAT).precision>0&&Q.getShaderPrecisionFormat(Q.FRAGMENT_SHADER,Q.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let X=J.precision!==void 0?J.precision:"highp",N=H(X);if(N!==X)console.warn("THREE.WebGLRenderer:",X,"not supported, using",N,"instead."),X=N;let O=J.logarithmicDepthBuffer===!0,G=J.reverseDepthBuffer===!0&&$.has("EXT_clip_control"),q=Q.getParameter(Q.MAX_TEXTURE_IMAGE_UNITS),V=Q.getParameter(Q.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=Q.getParameter(Q.MAX_TEXTURE_SIZE),M=Q.getParameter(Q.MAX_CUBE_MAP_TEXTURE_SIZE),Y=Q.getParameter(Q.MAX_VERTEX_ATTRIBS),F=Q.getParameter(Q.MAX_VERTEX_UNIFORM_VECTORS),D=Q.getParameter(Q.MAX_VARYING_VECTORS),z=Q.getParameter(Q.MAX_FRAGMENT_UNIFORM_VECTORS),h=V>0,v=Q.getParameter(Q.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:H,textureFormatReadable:U,textureTypeReadable:W,precision:X,logarithmicDepthBuffer:O,reverseDepthBuffer:G,maxTextures:q,maxVertexTextures:V,maxTextureSize:_,maxCubemapSize:M,maxAttributes:Y,maxVertexUniforms:F,maxVaryings:D,maxFragmentUniforms:z,vertexTextures:h,maxSamples:v}}function _2(Q){let $=this,J=null,E=0,Z=!1,K=!1,U=new SQ,W=new Q8,H={value:null,needsUpdate:!1};this.uniform=H,this.numPlanes=0,this.numIntersection=0,this.init=function(O,G){let q=O.length!==0||G||E!==0||Z;return Z=G,E=O.length,q},this.beginShadows=function(){K=!0,N(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(O,G){J=N(O,G,0)},this.setState=function(O,G,q){let{clippingPlanes:V,clipIntersection:_,clipShadows:M}=O,Y=Q.get(O);if(!Z||V===null||V.length===0||K&&!M)if(K)N(null);else X();else{let F=K?0:E,D=F*4,z=Y.clippingState||null;H.value=z,z=N(V,G,D,q);for(let h=0;h!==D;++h)z[h]=J[h];Y.clippingState=z,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=F}};function X(){if(H.value!==J)H.value=J,H.needsUpdate=E>0;$.numPlanes=E,$.numIntersection=0}function N(O,G,q,V){let _=O!==null?O.length:0,M=null;if(_!==0){if(M=H.value,V!==!0||M===null){let Y=q+_*4,F=G.matrixWorldInverse;if(W.getNormalMatrix(F),M===null||M.length<Y)M=new Float32Array(Y);for(let D=0,z=q;D!==_;++D,z+=4)U.copy(O[D]).applyMatrix4(F,W),U.normal.toArray(M,z),M[z+3]=U.constant}H.value=M,H.needsUpdate=!0}return $.numPlanes=_,$.numIntersection=0,M}}function B2(Q){let $=new WeakMap;function J(U,W){if(W===S5)U.mapping=aE;else if(W===T5)U.mapping=FJ;return U}function E(U){if(U&&U.isTexture){let W=U.mapping;if(W===S5||W===T5)if($.has(U)){let H=$.get(U).texture;return J(H,U.mapping)}else{let H=U.image;if(H&&H.height>0){let X=new gO(H.height);return X.fromEquirectangularTexture(Q,U),$.set(U,X),U.addEventListener("dispose",Z),J(X.texture,U.mapping)}else return null}}return U}function Z(U){let W=U.target;W.removeEventListener("dispose",Z);let H=$.get(W);if(H!==void 0)$.delete(W),H.dispose()}function K(){$=new WeakMap}return{get:E,dispose:K}}var kZ=4,j_=[0.125,0.215,0.35,0.446,0.526,0.582],PJ=20,Gk=new GZ,y_=new g0,Ok=null,kk=0,qk=0,Dk=!1,AJ=(1+Math.sqrt(5))/2,OZ=1/AJ,h_=[new T(-AJ,OZ,0),new T(AJ,OZ,0),new T(-OZ,0,AJ),new T(OZ,0,AJ),new T(0,AJ,-OZ),new T(0,AJ,OZ),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)];class Fk{constructor(Q){this._renderer=Q,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(Q,$=0,J=0.1,E=100){Ok=this._renderer.getRenderTarget(),kk=this._renderer.getActiveCubeFace(),qk=this._renderer.getActiveMipmapLevel(),Dk=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let Z=this._allocateTargets();if(Z.depthBuffer=!0,this._sceneToCubeUV(Q,J,E,Z),$>0)this._blur(Z,0,0,$);return this._applyPMREM(Z),this._cleanup(Z),Z}fromEquirectangular(Q,$=null){return this._fromTexture(Q,$)}fromCubemap(Q,$=null){return this._fromTexture(Q,$)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=l_(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=x_(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(Q){this._lodMax=Math.floor(Math.log2(Q)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let Q=0;Q<this._lodPlanes.length;Q++)this._lodPlanes[Q].dispose()}_cleanup(Q){this._renderer.setRenderTarget(Ok,kk,qk),this._renderer.xr.enabled=Dk,Q.scissorTest=!1,XX(Q,0,0,Q.width,Q.height)}_fromTexture(Q,$){if(Q.mapping===aE||Q.mapping===FJ)this._setSize(Q.image.length===0?16:Q.image[0].width||Q.image[0].image.width);else this._setSize(Q.image.width/4);Ok=this._renderer.getRenderTarget(),kk=this._renderer.getActiveCubeFace(),qk=this._renderer.getActiveMipmapLevel(),Dk=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let J=$||this._allocateTargets();return this._textureToCubeUV(Q,J),this._applyPMREM(J),this._cleanup(J),J}_allocateTargets(){let Q=3*Math.max(this._cubeSize,112),$=4*this._cubeSize,J={magFilter:VJ,minFilter:VJ,generateMipmaps:!1,type:_J,format:WQ,colorSpace:KU,depthBuffer:!1},E=u_(Q,$,J);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==Q||this._pingPongRenderTarget.height!==$){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=u_(Q,$,J);let{_lodMax:Z}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=C2(Z)),this._blurMaterial=L2(Z,Q,$)}return E}_compileMaterial(Q){let $=new V1(this._lodPlanes[0],Q);this._renderer.compile($,Gk)}_sceneToCubeUV(Q,$,J,E){let U=new V9(90,1,$,J),W=[1,-1,1,1,1,1],H=[1,1,1,-1,-1,-1],X=this._renderer,N=X.autoClear,O=X.toneMapping;X.getClearColor(y_),X.toneMapping=vQ,X.autoClear=!1;let G=new HQ({name:"PMREM.Background",side:v9,depthWrite:!1,depthTest:!1}),q=new V1(new j9,G),V=!1,_=Q.background;if(_){if(_.isColor)G.color.copy(_),Q.background=null,V=!0}else G.color.copy(y_),V=!0;for(let M=0;M<6;M++){let Y=M%3;if(Y===0)U.up.set(0,W[M],0),U.lookAt(H[M],0,0);else if(Y===1)U.up.set(0,0,W[M]),U.lookAt(0,H[M],0);else U.up.set(0,W[M],0),U.lookAt(0,0,H[M]);let F=this._cubeSize;if(XX(E,Y*F,M>2?F:0,F,F),X.setRenderTarget(E),V)X.render(q,U);X.render(Q,U)}q.geometry.dispose(),q.material.dispose(),X.toneMapping=O,X.autoClear=N,Q.background=_}_textureToCubeUV(Q,$){let J=this._renderer,E=Q.mapping===aE||Q.mapping===FJ;if(E){if(this._cubemapMaterial===null)this._cubemapMaterial=l_();this._cubemapMaterial.uniforms.flipEnvMap.value=Q.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=x_();let Z=E?this._cubemapMaterial:this._equirectMaterial,K=new V1(this._lodPlanes[0],Z),U=Z.uniforms;U.envMap.value=Q;let W=this._cubeSize;XX($,0,0,3*W,2*W),J.setRenderTarget($),J.render(K,Gk)}_applyPMREM(Q){let $=this._renderer,J=$.autoClear;$.autoClear=!1;let E=this._lodPlanes.length;for(let Z=1;Z<E;Z++){let K=Math.sqrt(this._sigmas[Z]*this._sigmas[Z]-this._sigmas[Z-1]*this._sigmas[Z-1]),U=h_[(E-Z-1)%h_.length];this._blur(Q,Z-1,Z,K,U)}$.autoClear=J}_blur(Q,$,J,E,Z){let K=this._pingPongRenderTarget;this._halfBlur(Q,K,$,J,E,"latitudinal",Z),this._halfBlur(K,Q,J,J,E,"longitudinal",Z)}_halfBlur(Q,$,J,E,Z,K,U){let W=this._renderer,H=this._blurMaterial;if(K!=="latitudinal"&&K!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let X=3,N=new V1(this._lodPlanes[E],H),O=H.uniforms,G=this._sizeLods[J]-1,q=isFinite(Z)?Math.PI/(2*G):2*Math.PI/(2*PJ-1),V=Z/q,_=isFinite(Z)?1+Math.floor(X*V):PJ;if(_>PJ)console.warn(`sigmaRadians, ${Z}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${PJ}`);let M=[],Y=0;for(let v=0;v<PJ;++v){let j=v/V,p=Math.exp(-j*j/2);if(M.push(p),v===0)Y+=p;else if(v<_)Y+=2*p}for(let v=0;v<M.length;v++)M[v]=M[v]/Y;if(O.envMap.value=Q.texture,O.samples.value=_,O.weights.value=M,O.latitudinal.value=K==="latitudinal",U)O.poleAxis.value=U;let{_lodMax:F}=this;O.dTheta.value=q,O.mipInt.value=F-J;let D=this._sizeLods[E],z=3*D*(E>F-kZ?E-F+kZ:0),h=4*(this._cubeSize-D);XX($,z,h,3*D,2*D),W.setRenderTarget($),W.render(N,Gk)}}function C2(Q){let $=[],J=[],E=[],Z=Q,K=Q-kZ+1+j_.length;for(let U=0;U<K;U++){let W=Math.pow(2,Z);J.push(W);let H=1/W;if(U>Q-kZ)H=j_[U-Q+kZ-1];else if(U===0)H=0;E.push(H);let X=1/(W-2),N=-X,O=1+X,G=[N,N,O,N,O,O,N,N,O,O,N,O],q=6,V=6,_=3,M=2,Y=1,F=new Float32Array(_*V*q),D=new Float32Array(M*V*q),z=new Float32Array(Y*V*q);for(let v=0;v<q;v++){let j=v%3*2/3-1,p=v>2?0:-1,A=[j,p,0,j+0.6666666666666666,p,0,j+0.6666666666666666,p+1,0,j,p,0,j+0.6666666666666666,p+1,0,j,p+1,0];F.set(A,_*V*v),D.set(G,M*V*v);let P=[v,v,v,v,v,v];z.set(P,Y*V*v)}let h=new t8;if(h.setAttribute("position",new r8(F,_)),h.setAttribute("uv",new r8(D,M)),h.setAttribute("faceIndex",new r8(z,Y)),$.push(h),Z>kZ)Z--}return{lodPlanes:$,sizeLods:J,sigmas:E}}function u_(Q,$,J){let E=new l7(Q,$,J);return E.texture.mapping=QU,E.texture.name="PMREM.cubeUv",E.scissorTest=!0,E}function XX(Q,$,J,E,Z){Q.viewport.set($,J,E,Z),Q.scissor.set($,J,E,Z)}function L2(Q,$,J){let E=new Float32Array(PJ),Z=new T(0,1,0);return new d9({name:"SphericalGaussianBlur",defines:{n:PJ,CUBEUV_TEXEL_WIDTH:1/$,CUBEUV_TEXEL_HEIGHT:1/J,CUBEUV_MAX_MIP:`${Q}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:E},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:Z}},vertexShader:_k(),fragmentShader:`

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
            `,blending:w$,depthTest:!1,depthWrite:!1})}function x_(){return new d9({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_k(),fragmentShader:`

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
            `,blending:w$,depthTest:!1,depthWrite:!1})}function l_(){return new d9({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_k(),fragmentShader:`

                  precision mediump float;
                  precision mediump int;

                  uniform float flipEnvMap;

                  varying vec3 vOutputDirection;

                  uniform samplerCube envMap;

                  void main() {

                        gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

                  }
            `,blending:w$,depthTest:!1,depthWrite:!1})}function _k(){return`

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
      `}function R2(Q){let $=new WeakMap,J=null;function E(W){if(W&&W.isTexture){let H=W.mapping,X=H===S5||H===T5,N=H===aE||H===FJ;if(X||N){let O=$.get(W),G=O!==void 0?O.texture.pmremVersion:0;if(W.isRenderTargetTexture&&W.pmremVersion!==G){if(J===null)J=new Fk(Q);return O=X?J.fromEquirectangular(W,O):J.fromCubemap(W,O),O.texture.pmremVersion=W.pmremVersion,$.set(W,O),O.texture}else if(O!==void 0)return O.texture;else{let q=W.image;if(X&&q&&q.height>0||N&&q&&Z(q)){if(J===null)J=new Fk(Q);return O=X?J.fromEquirectangular(W):J.fromCubemap(W),O.texture.pmremVersion=W.pmremVersion,$.set(W,O),W.addEventListener("dispose",K),O.texture}else return null}}}return W}function Z(W){let H=0,X=6;for(let N=0;N<X;N++)if(W[N]!==void 0)H++;return H===X}function K(W){let H=W.target;H.removeEventListener("dispose",K);let X=$.get(H);if(X!==void 0)$.delete(H),X.dispose()}function U(){if($=new WeakMap,J!==null)J.dispose(),J=null}return{get:E,dispose:U}}function z2(Q){let $={};function J(E){if($[E]!==void 0)return $[E];let Z;switch(E){case"WEBGL_depth_texture":Z=Q.getExtension("WEBGL_depth_texture")||Q.getExtension("MOZ_WEBGL_depth_texture")||Q.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":Z=Q.getExtension("EXT_texture_filter_anisotropic")||Q.getExtension("MOZ_EXT_texture_filter_anisotropic")||Q.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":Z=Q.getExtension("WEBGL_compressed_texture_s3tc")||Q.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||Q.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":Z=Q.getExtension("WEBGL_compressed_texture_pvrtc")||Q.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:Z=Q.getExtension(E)}return $[E]=Z,Z}return{has:function(E){return J(E)!==null},init:function(){J("EXT_color_buffer_float"),J("WEBGL_clip_cull_distance"),J("OES_texture_float_linear"),J("EXT_color_buffer_half_float"),J("WEBGL_multisampled_render_to_texture"),J("WEBGL_render_shared_exponent")},get:function(E){let Z=J(E);if(Z===null)CJ("THREE.WebGLRenderer: "+E+" extension not supported.");return Z}}}function I2(Q,$,J,E){let Z={},K=new WeakMap;function U(O){let G=O.target;if(G.index!==null)$.remove(G.index);for(let V in G.attributes)$.remove(G.attributes[V]);G.removeEventListener("dispose",U),delete Z[G.id];let q=K.get(G);if(q)$.remove(q),K.delete(G);if(E.releaseStatesOfGeometry(G),G.isInstancedBufferGeometry===!0)delete G._maxInstanceCount;J.memory.geometries--}function W(O,G){if(Z[G.id]===!0)return G;return G.addEventListener("dispose",U),Z[G.id]=!0,J.memory.geometries++,G}function H(O){let G=O.attributes;for(let q in G)$.update(G[q],Q.ARRAY_BUFFER)}function X(O){let G=[],q=O.index,V=O.attributes.position,_=0;if(q!==null){let F=q.array;_=q.version;for(let D=0,z=F.length;D<z;D+=3){let h=F[D+0],v=F[D+1],j=F[D+2];G.push(h,v,v,j,j,h)}}else if(V!==void 0){let F=V.array;_=V.version;for(let D=0,z=F.length/3-1;D<z;D+=3){let h=D+0,v=D+1,j=D+2;G.push(h,v,v,j,j,h)}}else return;let M=new((yO(G))?n5:d5)(G,1);M.version=_;let Y=K.get(O);if(Y)$.remove(Y);K.set(O,M)}function N(O){let G=K.get(O);if(G){let q=O.index;if(q!==null){if(G.version<q.version)X(O)}}else X(O);return K.get(O)}return{get:W,update:H,getWireframeAttribute:N}}function w2(Q,$,J){let E;function Z(G){E=G}let K,U;function W(G){K=G.type,U=G.bytesPerElement}function H(G,q){Q.drawElements(E,q,K,G*U),J.update(q,E,1)}function X(G,q,V){if(V===0)return;Q.drawElementsInstanced(E,q,K,G*U,V),J.update(q,E,V)}function N(G,q,V){if(V===0)return;$.get("WEBGL_multi_draw").multiDrawElementsWEBGL(E,q,0,K,G,0,V);let M=0;for(let Y=0;Y<V;Y++)M+=q[Y];J.update(M,E,1)}function O(G,q,V,_){if(V===0)return;let M=$.get("WEBGL_multi_draw");if(M===null)for(let Y=0;Y<G.length;Y++)X(G[Y]/U,q[Y],_[Y]);else{M.multiDrawElementsInstancedWEBGL(E,q,0,K,G,0,_,0,V);let Y=0;for(let F=0;F<V;F++)Y+=q[F]*_[F];J.update(Y,E,1)}}this.setMode=Z,this.setIndex=W,this.render=H,this.renderInstances=X,this.renderMultiDraw=N,this.renderMultiDrawInstances=O}function A2(Q){let $={geometries:0,textures:0},J={frame:0,calls:0,triangles:0,points:0,lines:0};function E(K,U,W){switch(J.calls++,U){case Q.TRIANGLES:J.triangles+=W*(K/3);break;case Q.LINES:J.lines+=W*(K/2);break;case Q.LINE_STRIP:J.lines+=W*(K-1);break;case Q.LINE_LOOP:J.lines+=W*K;break;case Q.POINTS:J.points+=W*K;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",U);break}}function Z(){J.calls=0,J.triangles=0,J.points=0,J.lines=0}return{memory:$,render:J,programs:null,autoReset:!0,reset:Z,update:E}}function P2(Q,$,J){let E=new WeakMap,Z=new g8;function K(U,W,H){let X=U.morphTargetInfluences,N=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,O=N!==void 0?N.length:0,G=E.get(W);if(G===void 0||G.count!==O){let A=function(){j.dispose(),E.delete(W),W.removeEventListener("dispose",A)};if(G!==void 0)G.texture.dispose();let q=W.morphAttributes.position!==void 0,V=W.morphAttributes.normal!==void 0,_=W.morphAttributes.color!==void 0,M=W.morphAttributes.position||[],Y=W.morphAttributes.normal||[],F=W.morphAttributes.color||[],D=0;if(q===!0)D=1;if(V===!0)D=2;if(_===!0)D=3;let z=W.attributes.position.count*D,h=1;if(z>$.maxTextureSize)h=Math.ceil(z/$.maxTextureSize),z=$.maxTextureSize;let v=new Float32Array(z*h*4*O),j=new g5(v,z,h,O);j.type=P$,j.needsUpdate=!0;let p=D*4;for(let P=0;P<O;P++){let b=M[P],Z0=Y[P],K0=F[P],J0=z*h*4*P;for(let _0=0;_0<b.count;_0++){let Y0=_0*p;if(q===!0)Z.fromBufferAttribute(b,_0),v[J0+Y0+0]=Z.x,v[J0+Y0+1]=Z.y,v[J0+Y0+2]=Z.z,v[J0+Y0+3]=0;if(V===!0)Z.fromBufferAttribute(Z0,_0),v[J0+Y0+4]=Z.x,v[J0+Y0+5]=Z.y,v[J0+Y0+6]=Z.z,v[J0+Y0+7]=0;if(_===!0)Z.fromBufferAttribute(K0,_0),v[J0+Y0+8]=Z.x,v[J0+Y0+9]=Z.y,v[J0+Y0+10]=Z.z,v[J0+Y0+11]=K0.itemSize===4?Z.w:1}}G={count:O,texture:j,size:new d0(z,h)},E.set(W,G),W.addEventListener("dispose",A)}if(U.isInstancedMesh===!0&&U.morphTexture!==null)H.getUniforms().setValue(Q,"morphTexture",U.morphTexture,J);else{let q=0;for(let _=0;_<X.length;_++)q+=X[_];let V=W.morphTargetsRelative?1:1-q;H.getUniforms().setValue(Q,"morphTargetBaseInfluence",V),H.getUniforms().setValue(Q,"morphTargetInfluences",X)}H.getUniforms().setValue(Q,"morphTargetsTexture",G.texture,J),H.getUniforms().setValue(Q,"morphTargetsTextureSize",G.size)}return{update:K}}function S2(Q,$,J,E){let Z=new WeakMap;function K(H){let X=E.render.frame,N=H.geometry,O=$.get(H,N);if(Z.get(O)!==X)$.update(O),Z.set(O,X);if(H.isInstancedMesh){if(H.hasEventListener("dispose",W)===!1)H.addEventListener("dispose",W);if(Z.get(H)!==X){if(J.update(H.instanceMatrix,Q.ARRAY_BUFFER),H.instanceColor!==null)J.update(H.instanceColor,Q.ARRAY_BUFFER);Z.set(H,X)}}if(H.isSkinnedMesh){let G=H.skeleton;if(Z.get(G)!==X)G.update(),Z.set(G,X)}return O}function U(){Z=new WeakMap}function W(H){let X=H.target;if(X.removeEventListener("dispose",W),J.remove(X.instanceMatrix),X.instanceColor!==null)J.remove(X.instanceColor)}return{update:K,dispose:U}}var ZB=new H9,b_=new s5(1,1),KB=new g5,UB=new xO,WB=new i5,g_=[],p_=[],m_=new Float32Array(16),d_=new Float32Array(9),n_=new Float32Array(4);function qZ(Q,$,J){let E=Q[0];if(E<=0||E>0)return Q;let Z=$*J,K=g_[Z];if(K===void 0)K=new Float32Array(Z),g_[Z]=K;if($!==0){E.toArray(K,0);for(let U=1,W=0;U!==$;++U)W+=J,Q[U].toArray(K,W)}return K}function d6(Q,$){if(Q.length!==$.length)return!1;for(let J=0,E=Q.length;J<E;J++)if(Q[J]!==$[J])return!1;return!0}function n6(Q,$){for(let J=0,E=$.length;J<E;J++)Q[J]=$[J]}function GX(Q,$){let J=p_[$];if(J===void 0)J=new Int32Array($),p_[$]=J;for(let E=0;E!==$;++E)J[E]=Q.allocateTextureUnit();return J}function T2(Q,$){let J=this.cache;if(J[0]===$)return;Q.uniform1f(this.addr,$),J[0]=$}function f2(Q,$){let J=this.cache;if($.x!==void 0){if(J[0]!==$.x||J[1]!==$.y)Q.uniform2f(this.addr,$.x,$.y),J[0]=$.x,J[1]=$.y}else{if(d6(J,$))return;Q.uniform2fv(this.addr,$),n6(J,$)}}function v2(Q,$){let J=this.cache;if($.x!==void 0){if(J[0]!==$.x||J[1]!==$.y||J[2]!==$.z)Q.uniform3f(this.addr,$.x,$.y,$.z),J[0]=$.x,J[1]=$.y,J[2]=$.z}else if($.r!==void 0){if(J[0]!==$.r||J[1]!==$.g||J[2]!==$.b)Q.uniform3f(this.addr,$.r,$.g,$.b),J[0]=$.r,J[1]=$.g,J[2]=$.b}else{if(d6(J,$))return;Q.uniform3fv(this.addr,$),n6(J,$)}}function j2(Q,$){let J=this.cache;if($.x!==void 0){if(J[0]!==$.x||J[1]!==$.y||J[2]!==$.z||J[3]!==$.w)Q.uniform4f(this.addr,$.x,$.y,$.z,$.w),J[0]=$.x,J[1]=$.y,J[2]=$.z,J[3]=$.w}else{if(d6(J,$))return;Q.uniform4fv(this.addr,$),n6(J,$)}}function y2(Q,$){let J=this.cache,E=$.elements;if(E===void 0){if(d6(J,$))return;Q.uniformMatrix2fv(this.addr,!1,$),n6(J,$)}else{if(d6(J,E))return;n_.set(E),Q.uniformMatrix2fv(this.addr,!1,n_),n6(J,E)}}function h2(Q,$){let J=this.cache,E=$.elements;if(E===void 0){if(d6(J,$))return;Q.uniformMatrix3fv(this.addr,!1,$),n6(J,$)}else{if(d6(J,E))return;d_.set(E),Q.uniformMatrix3fv(this.addr,!1,d_),n6(J,E)}}function u2(Q,$){let J=this.cache,E=$.elements;if(E===void 0){if(d6(J,$))return;Q.uniformMatrix4fv(this.addr,!1,$),n6(J,$)}else{if(d6(J,E))return;m_.set(E),Q.uniformMatrix4fv(this.addr,!1,m_),n6(J,E)}}function x2(Q,$){let J=this.cache;if(J[0]===$)return;Q.uniform1i(this.addr,$),J[0]=$}function l2(Q,$){let J=this.cache;if($.x!==void 0){if(J[0]!==$.x||J[1]!==$.y)Q.uniform2i(this.addr,$.x,$.y),J[0]=$.x,J[1]=$.y}else{if(d6(J,$))return;Q.uniform2iv(this.addr,$),n6(J,$)}}function b2(Q,$){let J=this.cache;if($.x!==void 0){if(J[0]!==$.x||J[1]!==$.y||J[2]!==$.z)Q.uniform3i(this.addr,$.x,$.y,$.z),J[0]=$.x,J[1]=$.y,J[2]=$.z}else{if(d6(J,$))return;Q.uniform3iv(this.addr,$),n6(J,$)}}function g2(Q,$){let J=this.cache;if($.x!==void 0){if(J[0]!==$.x||J[1]!==$.y||J[2]!==$.z||J[3]!==$.w)Q.uniform4i(this.addr,$.x,$.y,$.z,$.w),J[0]=$.x,J[1]=$.y,J[2]=$.z,J[3]=$.w}else{if(d6(J,$))return;Q.uniform4iv(this.addr,$),n6(J,$)}}function p2(Q,$){let J=this.cache;if(J[0]===$)return;Q.uniform1ui(this.addr,$),J[0]=$}function m2(Q,$){let J=this.cache;if($.x!==void 0){if(J[0]!==$.x||J[1]!==$.y)Q.uniform2ui(this.addr,$.x,$.y),J[0]=$.x,J[1]=$.y}else{if(d6(J,$))return;Q.uniform2uiv(this.addr,$),n6(J,$)}}function d2(Q,$){let J=this.cache;if($.x!==void 0){if(J[0]!==$.x||J[1]!==$.y||J[2]!==$.z)Q.uniform3ui(this.addr,$.x,$.y,$.z),J[0]=$.x,J[1]=$.y,J[2]=$.z}else{if(d6(J,$))return;Q.uniform3uiv(this.addr,$),n6(J,$)}}function n2(Q,$){let J=this.cache;if($.x!==void 0){if(J[0]!==$.x||J[1]!==$.y||J[2]!==$.z||J[3]!==$.w)Q.uniform4ui(this.addr,$.x,$.y,$.z,$.w),J[0]=$.x,J[1]=$.y,J[2]=$.z,J[3]=$.w}else{if(d6(J,$))return;Q.uniform4uiv(this.addr,$),n6(J,$)}}function c2(Q,$,J){let E=this.cache,Z=J.allocateTextureUnit();if(E[0]!==Z)Q.uniform1i(this.addr,Z),E[0]=Z;let K;if(this.type===Q.SAMPLER_2D_SHADOW)b_.compareFunction=vO,K=b_;else K=ZB;J.setTexture2D($||K,Z)}function i2(Q,$,J){let E=this.cache,Z=J.allocateTextureUnit();if(E[0]!==Z)Q.uniform1i(this.addr,Z),E[0]=Z;J.setTexture3D($||UB,Z)}function o2(Q,$,J){let E=this.cache,Z=J.allocateTextureUnit();if(E[0]!==Z)Q.uniform1i(this.addr,Z),E[0]=Z;J.setTextureCube($||WB,Z)}function s2(Q,$,J){let E=this.cache,Z=J.allocateTextureUnit();if(E[0]!==Z)Q.uniform1i(this.addr,Z),E[0]=Z;J.setTexture2DArray($||KB,Z)}function r2(Q){switch(Q){case 5126:return T2;case 35664:return f2;case 35665:return v2;case 35666:return j2;case 35674:return y2;case 35675:return h2;case 35676:return u2;case 5124:case 35670:return x2;case 35667:case 35671:return l2;case 35668:case 35672:return b2;case 35669:case 35673:return g2;case 5125:return p2;case 36294:return m2;case 36295:return d2;case 36296:return n2;case 35678:case 36198:case 36298:case 36306:case 35682:return c2;case 35679:case 36299:case 36307:return i2;case 35680:case 36300:case 36308:case 36293:return o2;case 36289:case 36303:case 36311:case 36292:return s2}}function t2(Q,$){Q.uniform1fv(this.addr,$)}function a2(Q,$){let J=qZ($,this.size,2);Q.uniform2fv(this.addr,J)}function e2(Q,$){let J=qZ($,this.size,3);Q.uniform3fv(this.addr,J)}function Qw(Q,$){let J=qZ($,this.size,4);Q.uniform4fv(this.addr,J)}function $w(Q,$){let J=qZ($,this.size,4);Q.uniformMatrix2fv(this.addr,!1,J)}function Jw(Q,$){let J=qZ($,this.size,9);Q.uniformMatrix3fv(this.addr,!1,J)}function Ew(Q,$){let J=qZ($,this.size,16);Q.uniformMatrix4fv(this.addr,!1,J)}function Zw(Q,$){Q.uniform1iv(this.addr,$)}function Kw(Q,$){Q.uniform2iv(this.addr,$)}function Uw(Q,$){Q.uniform3iv(this.addr,$)}function Ww(Q,$){Q.uniform4iv(this.addr,$)}function Hw(Q,$){Q.uniform1uiv(this.addr,$)}function Xw(Q,$){Q.uniform2uiv(this.addr,$)}function Nw(Q,$){Q.uniform3uiv(this.addr,$)}function Yw(Q,$){Q.uniform4uiv(this.addr,$)}function Gw(Q,$,J){let E=this.cache,Z=$.length,K=GX(J,Z);if(!d6(E,K))Q.uniform1iv(this.addr,K),n6(E,K);for(let U=0;U!==Z;++U)J.setTexture2D($[U]||ZB,K[U])}function Ow(Q,$,J){let E=this.cache,Z=$.length,K=GX(J,Z);if(!d6(E,K))Q.uniform1iv(this.addr,K),n6(E,K);for(let U=0;U!==Z;++U)J.setTexture3D($[U]||UB,K[U])}function kw(Q,$,J){let E=this.cache,Z=$.length,K=GX(J,Z);if(!d6(E,K))Q.uniform1iv(this.addr,K),n6(E,K);for(let U=0;U!==Z;++U)J.setTextureCube($[U]||WB,K[U])}function qw(Q,$,J){let E=this.cache,Z=$.length,K=GX(J,Z);if(!d6(E,K))Q.uniform1iv(this.addr,K),n6(E,K);for(let U=0;U!==Z;++U)J.setTexture2DArray($[U]||KB,K[U])}function Dw(Q){switch(Q){case 5126:return t2;case 35664:return a2;case 35665:return e2;case 35666:return Qw;case 35674:return $w;case 35675:return Jw;case 35676:return Ew;case 5124:case 35670:return Zw;case 35667:case 35671:return Kw;case 35668:case 35672:return Uw;case 35669:case 35673:return Ww;case 5125:return Hw;case 36294:return Xw;case 36295:return Nw;case 36296:return Yw;case 35678:case 36198:case 36298:case 36306:case 35682:return Gw;case 35679:case 36299:case 36307:return Ow;case 35680:case 36300:case 36308:case 36293:return kw;case 36289:case 36303:case 36311:case 36292:return qw}}class HB{constructor(Q,$,J){this.id=Q,this.addr=J,this.cache=[],this.type=$.type,this.setValue=r2($.type)}}class XB{constructor(Q,$,J){this.id=Q,this.addr=J,this.cache=[],this.type=$.type,this.size=$.size,this.setValue=Dw($.type)}}class NB{constructor(Q){this.id=Q,this.seq=[],this.map={}}setValue(Q,$,J){let E=this.seq;for(let Z=0,K=E.length;Z!==K;++Z){let U=E[Z];U.setValue(Q,$[U.id],J)}}}var Mk=/(\w+)(\])?(\[|\.)?/g;function c_(Q,$){Q.seq.push($),Q.map[$.id]=$}function Mw(Q,$,J){let E=Q.name,Z=E.length;Mk.lastIndex=0;while(!0){let K=Mk.exec(E),U=Mk.lastIndex,W=K[1],H=K[2]==="]",X=K[3];if(H)W=W|0;if(X===void 0||X==="["&&U+2===Z){c_(J,X===void 0?new HB(W,Q,$):new XB(W,Q,$));break}else{let O=J.map[W];if(O===void 0)O=new NB(W),c_(J,O);J=O}}}class DU{constructor(Q,$){this.seq=[],this.map={};let J=Q.getProgramParameter($,Q.ACTIVE_UNIFORMS);for(let E=0;E<J;++E){let Z=Q.getActiveUniform($,E),K=Q.getUniformLocation($,Z.name);Mw(Z,K,this)}}setValue(Q,$,J,E){let Z=this.map[$];if(Z!==void 0)Z.setValue(Q,J,E)}setOptional(Q,$,J){let E=$[J];if(E!==void 0)this.setValue(Q,J,E)}static upload(Q,$,J,E){for(let Z=0,K=$.length;Z!==K;++Z){let U=$[Z],W=J[U.id];if(W.needsUpdate!==!1)U.setValue(Q,W.value,E)}}static seqWithValue(Q,$){let J=[];for(let E=0,Z=Q.length;E!==Z;++E){let K=Q[E];if(K.id in $)J.push(K)}return J}}function i_(Q,$,J){let E=Q.createShader($);return Q.shaderSource(E,J),Q.compileShader(E),E}var Fw=37297,Vw=0;function _w(Q,$){let J=Q.split(`
`),E=[],Z=Math.max($-6,0),K=Math.min($+6,J.length);for(let U=Z;U<K;U++){let W=U+1;E.push(`${W===$?">":" "} ${W}: ${J[U]}`)}return E.join(`
`)}var o_=new Q8;function Bw(Q){f8._getMatrix(o_,f8.workingColorSpace,Q);let $=`mat3( ${o_.elements.map((J)=>J.toFixed(4))} )`;switch(f8.getTransfer(Q)){case fO:return[$,"LinearTransferOETF"];case Z6:return[$,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",Q),[$,"LinearTransferOETF"]}}function s_(Q,$,J){let E=Q.getShaderParameter($,Q.COMPILE_STATUS),Z=Q.getShaderInfoLog($).trim();if(E&&Z==="")return"";let K=/ERROR: 0:(\d+)/.exec(Z);if(K){let U=parseInt(K[1]);return J.toUpperCase()+`

`+Z+`

`+_w(Q.getShaderSource($),U)}else return Z}function Cw(Q,$){let J=Bw($);return[`vec4 ${Q}( vec4 value ) {`,`      return ${J[1]}( vec4( value.rgb * ${J[0]}, value.a ) );`,"}"].join(`
`)}function Lw(Q,$){let J;switch($){case nV:J="Linear";break;case cV:J="Reinhard";break;case iV:J="Cineon";break;case P5:J="ACESFilmic";break;case sV:J="AgX";break;case rV:J="Neutral";break;case oV:J="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",$),J="Linear"}return"vec3 "+Q+"( vec3 color ) { return "+J+"ToneMapping( color ); }"}var NX=new T;function Rw(){f8.getLuminanceCoefficients(NX);let Q=NX.x.toFixed(4),$=NX.y.toFixed(4),J=NX.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`      const vec3 weights = vec3( ${Q}, ${$}, ${J} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function zw(Q){return[Q.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",Q.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qU).join(`
`)}function Iw(Q){let $=[];for(let J in Q){let E=Q[J];if(E===!1)continue;$.push("#define "+J+" "+E)}return $.join(`
`)}function ww(Q,$){let J={},E=Q.getProgramParameter($,Q.ACTIVE_ATTRIBUTES);for(let Z=0;Z<E;Z++){let K=Q.getActiveAttrib($,Z),U=K.name,W=1;if(K.type===Q.FLOAT_MAT2)W=2;if(K.type===Q.FLOAT_MAT3)W=3;if(K.type===Q.FLOAT_MAT4)W=4;J[U]={type:K.type,location:Q.getAttribLocation($,U),locationSize:W}}return J}function qU(Q){return Q!==""}function r_(Q,$){let J=$.numSpotLightShadows+$.numSpotLightMaps-$.numSpotLightShadowsWithMaps;return Q.replace(/NUM_DIR_LIGHTS/g,$.numDirLights).replace(/NUM_SPOT_LIGHTS/g,$.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,$.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,J).replace(/NUM_RECT_AREA_LIGHTS/g,$.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,$.numPointLights).replace(/NUM_HEMI_LIGHTS/g,$.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,$.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,$.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,$.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,$.numPointLightShadows)}function t_(Q,$){return Q.replace(/NUM_CLIPPING_PLANES/g,$.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,$.numClippingPlanes-$.numClipIntersection)}var Aw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vk(Q){return Q.replace(Aw,Sw)}var Pw=new Map;function Sw(Q,$){let J=H8[$];if(J===void 0){let E=Pw.get($);if(E!==void 0)J=H8[E],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',$,E);else throw Error("Can not resolve #include <"+$+">")}return Vk(J)}var Tw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function a_(Q){return Q.replace(Tw,fw)}function fw(Q,$,J,E){let Z="";for(let K=parseInt($);K<parseInt(J);K++)Z+=E.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return Z}function e_(Q){let $=`precision ${Q.precision} float;
      precision ${Q.precision} int;
      precision ${Q.precision} sampler2D;
      precision ${Q.precision} samplerCube;
      precision ${Q.precision} sampler3D;
      precision ${Q.precision} sampler2DArray;
      precision ${Q.precision} sampler2DShadow;
      precision ${Q.precision} samplerCubeShadow;
      precision ${Q.precision} sampler2DArrayShadow;
      precision ${Q.precision} isampler2D;
      precision ${Q.precision} isampler3D;
      precision ${Q.precision} isamplerCube;
      precision ${Q.precision} isampler2DArray;
      precision ${Q.precision} usampler2D;
      precision ${Q.precision} usampler3D;
      precision ${Q.precision} usamplerCube;
      precision ${Q.precision} usampler2DArray;
      `;if(Q.precision==="highp")$+=`
#define HIGH_PRECISION`;else if(Q.precision==="mediump")$+=`
#define MEDIUM_PRECISION`;else if(Q.precision==="lowp")$+=`
#define LOW_PRECISION`;return $}function vw(Q){let $="SHADOWMAP_TYPE_BASIC";if(Q.shadowMapType===rK)$="SHADOWMAP_TYPE_PCF";else if(Q.shadowMapType===tK)$="SHADOWMAP_TYPE_PCF_SOFT";else if(Q.shadowMapType===UQ)$="SHADOWMAP_TYPE_VSM";return $}function jw(Q){let $="ENVMAP_TYPE_CUBE";if(Q.envMap)switch(Q.envMapMode){case aE:case FJ:$="ENVMAP_TYPE_CUBE";break;case QU:$="ENVMAP_TYPE_CUBE_UV";break}return $}function yw(Q){let $="ENVMAP_MODE_REFLECTION";if(Q.envMap)switch(Q.envMapMode){case FJ:$="ENVMAP_MODE_REFRACTION";break}return $}function hw(Q){let $="ENVMAP_BLENDING_NONE";if(Q.envMap)switch(Q.combine){case pV:$="ENVMAP_BLENDING_MULTIPLY";break;case mV:$="ENVMAP_BLENDING_MIX";break;case dV:$="ENVMAP_BLENDING_ADD";break}return $}function uw(Q){let $=Q.envMapCubeUVHeight;if($===null)return null;let J=Math.log2($)-2,E=1/$;return{texelWidth:1/(3*Math.max(Math.pow(2,J),112)),texelHeight:E,maxMip:J}}function xw(Q,$,J,E){let Z=Q.getContext(),K=J.defines,U=J.vertexShader,W=J.fragmentShader,H=vw(J),X=jw(J),N=yw(J),O=hw(J),G=uw(J),q=zw(J),V=Iw(K),_=Z.createProgram(),M,Y,F=J.glslVersion?"#version "+J.glslVersion+`
`:"";if(J.isRawShaderMaterial){if(M=["#define SHADER_TYPE "+J.shaderType,"#define SHADER_NAME "+J.shaderName,V].filter(qU).join(`
`),M.length>0)M+=`
`;if(Y=["#define SHADER_TYPE "+J.shaderType,"#define SHADER_NAME "+J.shaderName,V].filter(qU).join(`
`),Y.length>0)Y+=`
`}else M=[e_(J),"#define SHADER_TYPE "+J.shaderType,"#define SHADER_NAME "+J.shaderName,V,J.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",J.batching?"#define USE_BATCHING":"",J.batchingColor?"#define USE_BATCHING_COLOR":"",J.instancing?"#define USE_INSTANCING":"",J.instancingColor?"#define USE_INSTANCING_COLOR":"",J.instancingMorph?"#define USE_INSTANCING_MORPH":"",J.useFog&&J.fog?"#define USE_FOG":"",J.useFog&&J.fogExp2?"#define FOG_EXP2":"",J.map?"#define USE_MAP":"",J.envMap?"#define USE_ENVMAP":"",J.envMap?"#define "+N:"",J.lightMap?"#define USE_LIGHTMAP":"",J.aoMap?"#define USE_AOMAP":"",J.bumpMap?"#define USE_BUMPMAP":"",J.normalMap?"#define USE_NORMALMAP":"",J.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",J.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",J.displacementMap?"#define USE_DISPLACEMENTMAP":"",J.emissiveMap?"#define USE_EMISSIVEMAP":"",J.anisotropy?"#define USE_ANISOTROPY":"",J.anisotropyMap?"#define USE_ANISOTROPYMAP":"",J.clearcoatMap?"#define USE_CLEARCOATMAP":"",J.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",J.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",J.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",J.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",J.specularMap?"#define USE_SPECULARMAP":"",J.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",J.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",J.roughnessMap?"#define USE_ROUGHNESSMAP":"",J.metalnessMap?"#define USE_METALNESSMAP":"",J.alphaMap?"#define USE_ALPHAMAP":"",J.alphaHash?"#define USE_ALPHAHASH":"",J.transmission?"#define USE_TRANSMISSION":"",J.transmissionMap?"#define USE_TRANSMISSIONMAP":"",J.thicknessMap?"#define USE_THICKNESSMAP":"",J.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",J.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",J.mapUv?"#define MAP_UV "+J.mapUv:"",J.alphaMapUv?"#define ALPHAMAP_UV "+J.alphaMapUv:"",J.lightMapUv?"#define LIGHTMAP_UV "+J.lightMapUv:"",J.aoMapUv?"#define AOMAP_UV "+J.aoMapUv:"",J.emissiveMapUv?"#define EMISSIVEMAP_UV "+J.emissiveMapUv:"",J.bumpMapUv?"#define BUMPMAP_UV "+J.bumpMapUv:"",J.normalMapUv?"#define NORMALMAP_UV "+J.normalMapUv:"",J.displacementMapUv?"#define DISPLACEMENTMAP_UV "+J.displacementMapUv:"",J.metalnessMapUv?"#define METALNESSMAP_UV "+J.metalnessMapUv:"",J.roughnessMapUv?"#define ROUGHNESSMAP_UV "+J.roughnessMapUv:"",J.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+J.anisotropyMapUv:"",J.clearcoatMapUv?"#define CLEARCOATMAP_UV "+J.clearcoatMapUv:"",J.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+J.clearcoatNormalMapUv:"",J.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+J.clearcoatRoughnessMapUv:"",J.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+J.iridescenceMapUv:"",J.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+J.iridescenceThicknessMapUv:"",J.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+J.sheenColorMapUv:"",J.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+J.sheenRoughnessMapUv:"",J.specularMapUv?"#define SPECULARMAP_UV "+J.specularMapUv:"",J.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+J.specularColorMapUv:"",J.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+J.specularIntensityMapUv:"",J.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+J.transmissionMapUv:"",J.thicknessMapUv?"#define THICKNESSMAP_UV "+J.thicknessMapUv:"",J.vertexTangents&&J.flatShading===!1?"#define USE_TANGENT":"",J.vertexColors?"#define USE_COLOR":"",J.vertexAlphas?"#define USE_COLOR_ALPHA":"",J.vertexUv1s?"#define USE_UV1":"",J.vertexUv2s?"#define USE_UV2":"",J.vertexUv3s?"#define USE_UV3":"",J.pointsUvs?"#define USE_POINTS_UV":"",J.flatShading?"#define FLAT_SHADED":"",J.skinning?"#define USE_SKINNING":"",J.morphTargets?"#define USE_MORPHTARGETS":"",J.morphNormals&&J.flatShading===!1?"#define USE_MORPHNORMALS":"",J.morphColors?"#define USE_MORPHCOLORS":"",J.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+J.morphTextureStride:"",J.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+J.morphTargetsCount:"",J.doubleSided?"#define DOUBLE_SIDED":"",J.flipSided?"#define FLIP_SIDED":"",J.shadowMapEnabled?"#define USE_SHADOWMAP":"",J.shadowMapEnabled?"#define "+H:"",J.sizeAttenuation?"#define USE_SIZEATTENUATION":"",J.numLightProbes>0?"#define USE_LIGHT_PROBES":"",J.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",J.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(qU).join(`
`),Y=[e_(J),"#define SHADER_TYPE "+J.shaderType,"#define SHADER_NAME "+J.shaderName,V,J.useFog&&J.fog?"#define USE_FOG":"",J.useFog&&J.fogExp2?"#define FOG_EXP2":"",J.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",J.map?"#define USE_MAP":"",J.matcap?"#define USE_MATCAP":"",J.envMap?"#define USE_ENVMAP":"",J.envMap?"#define "+X:"",J.envMap?"#define "+N:"",J.envMap?"#define "+O:"",G?"#define CUBEUV_TEXEL_WIDTH "+G.texelWidth:"",G?"#define CUBEUV_TEXEL_HEIGHT "+G.texelHeight:"",G?"#define CUBEUV_MAX_MIP "+G.maxMip+".0":"",J.lightMap?"#define USE_LIGHTMAP":"",J.aoMap?"#define USE_AOMAP":"",J.bumpMap?"#define USE_BUMPMAP":"",J.normalMap?"#define USE_NORMALMAP":"",J.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",J.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",J.emissiveMap?"#define USE_EMISSIVEMAP":"",J.anisotropy?"#define USE_ANISOTROPY":"",J.anisotropyMap?"#define USE_ANISOTROPYMAP":"",J.clearcoat?"#define USE_CLEARCOAT":"",J.clearcoatMap?"#define USE_CLEARCOATMAP":"",J.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",J.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",J.dispersion?"#define USE_DISPERSION":"",J.iridescence?"#define USE_IRIDESCENCE":"",J.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",J.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",J.specularMap?"#define USE_SPECULARMAP":"",J.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",J.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",J.roughnessMap?"#define USE_ROUGHNESSMAP":"",J.metalnessMap?"#define USE_METALNESSMAP":"",J.alphaMap?"#define USE_ALPHAMAP":"",J.alphaTest?"#define USE_ALPHATEST":"",J.alphaHash?"#define USE_ALPHAHASH":"",J.sheen?"#define USE_SHEEN":"",J.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",J.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",J.transmission?"#define USE_TRANSMISSION":"",J.transmissionMap?"#define USE_TRANSMISSIONMAP":"",J.thicknessMap?"#define USE_THICKNESSMAP":"",J.vertexTangents&&J.flatShading===!1?"#define USE_TANGENT":"",J.vertexColors||J.instancingColor||J.batchingColor?"#define USE_COLOR":"",J.vertexAlphas?"#define USE_COLOR_ALPHA":"",J.vertexUv1s?"#define USE_UV1":"",J.vertexUv2s?"#define USE_UV2":"",J.vertexUv3s?"#define USE_UV3":"",J.pointsUvs?"#define USE_POINTS_UV":"",J.gradientMap?"#define USE_GRADIENTMAP":"",J.flatShading?"#define FLAT_SHADED":"",J.doubleSided?"#define DOUBLE_SIDED":"",J.flipSided?"#define FLIP_SIDED":"",J.shadowMapEnabled?"#define USE_SHADOWMAP":"",J.shadowMapEnabled?"#define "+H:"",J.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",J.numLightProbes>0?"#define USE_LIGHT_PROBES":"",J.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",J.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",J.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",J.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",J.toneMapping!==vQ?"#define TONE_MAPPING":"",J.toneMapping!==vQ?H8.tonemapping_pars_fragment:"",J.toneMapping!==vQ?Lw("toneMapping",J.toneMapping):"",J.dithering?"#define DITHERING":"",J.opaque?"#define OPAQUE":"",H8.colorspace_pars_fragment,Cw("linearToOutputTexel",J.outputColorSpace),Rw(),J.useDepthPacking?"#define DEPTH_PACKING "+J.depthPacking:"",`
`].filter(qU).join(`
`);if(U=Vk(U),U=r_(U,J),U=t_(U,J),W=Vk(W),W=r_(W,J),W=t_(W,J),U=a_(U),W=a_(W),J.isRawShaderMaterial!==!0)F=`#version 300 es
`,M=[q,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,Y=["#define varying in",J.glslVersion===jO?"":"layout(location = 0) out highp vec4 pc_fragColor;",J.glslVersion===jO?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+Y;let D=F+M+U,z=F+Y+W,h=i_(Z,Z.VERTEX_SHADER,D),v=i_(Z,Z.FRAGMENT_SHADER,z);if(Z.attachShader(_,h),Z.attachShader(_,v),J.index0AttributeName!==void 0)Z.bindAttribLocation(_,0,J.index0AttributeName);else if(J.morphTargets===!0)Z.bindAttribLocation(_,0,"position");Z.linkProgram(_);function j(b){if(Q.debug.checkShaderErrors){let Z0=Z.getProgramInfoLog(_).trim(),K0=Z.getShaderInfoLog(h).trim(),J0=Z.getShaderInfoLog(v).trim(),_0=!0,Y0=!0;if(Z.getProgramParameter(_,Z.LINK_STATUS)===!1)if(_0=!1,typeof Q.debug.onShaderError==="function")Q.debug.onShaderError(Z,_,h,v);else{let S0=s_(Z,h,"vertex"),H0=s_(Z,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+Z.getError()+" - VALIDATE_STATUS "+Z.getProgramParameter(_,Z.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+Z0+`
`+S0+`
`+H0)}else if(Z0!=="")console.warn("THREE.WebGLProgram: Program Info Log:",Z0);else if(K0===""||J0==="")Y0=!1;if(Y0)b.diagnostics={runnable:_0,programLog:Z0,vertexShader:{log:K0,prefix:M},fragmentShader:{log:J0,prefix:Y}}}Z.deleteShader(h),Z.deleteShader(v),p=new DU(Z,_),A=ww(Z,_)}let p;this.getUniforms=function(){if(p===void 0)j(this);return p};let A;this.getAttributes=function(){if(A===void 0)j(this);return A};let P=J.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(P===!1)P=Z.getProgramParameter(_,Fw);return P},this.destroy=function(){E.releaseStatesOfProgram(this),Z.deleteProgram(_),this.program=void 0},this.type=J.shaderType,this.name=J.shaderName,this.id=Vw++,this.cacheKey=$,this.usedTimes=1,this.program=_,this.vertexShader=h,this.fragmentShader=v,this}var lw=0;class YB{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(Q){let{vertexShader:$,fragmentShader:J}=Q,E=this._getShaderStage($),Z=this._getShaderStage(J),K=this._getShaderCacheForMaterial(Q);if(K.has(E)===!1)K.add(E),E.usedTimes++;if(K.has(Z)===!1)K.add(Z),Z.usedTimes++;return this}remove(Q){let $=this.materialCache.get(Q);for(let J of $)if(J.usedTimes--,J.usedTimes===0)this.shaderCache.delete(J.code);return this.materialCache.delete(Q),this}getVertexShaderID(Q){return this._getShaderStage(Q.vertexShader).id}getFragmentShaderID(Q){return this._getShaderStage(Q.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(Q){let $=this.materialCache,J=$.get(Q);if(J===void 0)J=new Set,$.set(Q,J);return J}_getShaderStage(Q){let $=this.shaderCache,J=$.get(Q);if(J===void 0)J=new GB(Q),$.set(Q,J);return J}}class GB{constructor(Q){this.id=lw++,this.code=Q,this.usedTimes=0}}function bw(Q,$,J,E,Z,K,U){let W=new m5,H=new YB,X=new Set,N=[],O=Z.logarithmicDepthBuffer,G=Z.vertexTextures,q=Z.precision,V={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(A){if(X.add(A),A===0)return"uv";return`uv${A}`}function M(A,P,b,Z0,K0){let J0=Z0.fog,_0=K0.geometry,Y0=A.isMeshStandardMaterial?Z0.environment:null,S0=(A.isMeshStandardMaterial?J:$).get(A.envMap||Y0),H0=!!S0&&S0.mapping===QU?S0.image.height:null,e0=V[A.type];if(A.precision!==null){if(q=Z.getMaxPrecision(A.precision),q!==A.precision)console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",q,"instead.")}let J1=_0.morphAttributes.position||_0.morphAttributes.normal||_0.morphAttributes.color,d1=J1!==void 0?J1.length:0,s1=0;if(_0.morphAttributes.position!==void 0)s1=1;if(_0.morphAttributes.normal!==void 0)s1=2;if(_0.morphAttributes.color!==void 0)s1=3;let q0,T0,C1,I1;if(e0){let v0=XQ[e0];q0=v0.vertexShader,T0=v0.fragmentShader}else q0=A.vertexShader,T0=A.fragmentShader,H.update(A),C1=H.getVertexShaderID(A),I1=H.getFragmentShaderID(A);let t0=Q.getRenderTarget(),L1=Q.state.buffers.depth.getReversed(),v8=K0.isInstancedMesh===!0,$8=K0.isBatchedMesh===!0,_8=!!A.map,h6=!!A.matcap,d=!!S0,u6=!!A.aoMap,w8=!!A.lightMap,U8=!!A.bumpMap,Q1=!!A.normalMap,A8=!!A.displacementMap,D1=!!A.emissiveMap,x1=!!A.metalnessMap,u=!!A.roughnessMap,w=A.anisotropy>0,e=A.clearcoat>0,B0=A.dispersion>0,C0=A.iridescence>0,O0=A.sheen>0,v1=A.transmission>0,i0=w&&!!A.anisotropyMap,K1=e&&!!A.clearcoatMap,r1=e&&!!A.clearcoatNormalMap,I0=e&&!!A.clearcoatRoughnessMap,E1=C0&&!!A.iridescenceMap,J8=C0&&!!A.iridescenceThicknessMap,p1=O0&&!!A.sheenColorMap,N1=O0&&!!A.sheenRoughnessMap,b1=!!A.specularMap,E8=!!A.specularColorMap,i8=!!A.specularIntensityMap,n=v1&&!!A.transmissionMap,j0=v1&&!!A.thicknessMap,F0=!!A.gradientMap,V0=!!A.alphaMap,$1=A.alphaTest>0,o0=!!A.alphaHash,n1=!!A.extensions,N0=vQ;if(A.toneMapped){if(t0===null||t0.isXRRenderTarget===!0)N0=Q.toneMapping}let F1={shaderID:e0,shaderType:A.type,shaderName:A.name,vertexShader:q0,fragmentShader:T0,defines:A.defines,customVertexShaderID:C1,customFragmentShaderID:I1,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:q,batching:$8,batchingColor:$8&&K0._colorsTexture!==null,instancing:v8,instancingColor:v8&&K0.instanceColor!==null,instancingMorph:v8&&K0.morphTexture!==null,supportsVertexTextures:G,outputColorSpace:t0===null?Q.outputColorSpace:t0.isXRRenderTarget===!0?t0.texture.colorSpace:KU,alphaToCoverage:!!A.alphaToCoverage,map:_8,matcap:h6,envMap:d,envMapMode:d&&S0.mapping,envMapCubeUVHeight:H0,aoMap:u6,lightMap:w8,bumpMap:U8,normalMap:Q1,displacementMap:G&&A8,emissiveMap:D1,normalMapObjectSpace:Q1&&A.normalMapType===Y_,normalMapTangentSpace:Q1&&A.normalMapType===N_,metalnessMap:x1,roughnessMap:u,anisotropy:w,anisotropyMap:i0,clearcoat:e,clearcoatMap:K1,clearcoatNormalMap:r1,clearcoatRoughnessMap:I0,dispersion:B0,iridescence:C0,iridescenceMap:E1,iridescenceThicknessMap:J8,sheen:O0,sheenColorMap:p1,sheenRoughnessMap:N1,specularMap:b1,specularColorMap:E8,specularIntensityMap:i8,transmission:v1,transmissionMap:n,thicknessMap:j0,gradientMap:F0,opaque:A.transparent===!1&&A.blending===aK&&A.alphaToCoverage===!1,alphaMap:V0,alphaTest:$1,alphaHash:o0,combine:A.combine,mapUv:_8&&_(A.map.channel),aoMapUv:u6&&_(A.aoMap.channel),lightMapUv:w8&&_(A.lightMap.channel),bumpMapUv:U8&&_(A.bumpMap.channel),normalMapUv:Q1&&_(A.normalMap.channel),displacementMapUv:A8&&_(A.displacementMap.channel),emissiveMapUv:D1&&_(A.emissiveMap.channel),metalnessMapUv:x1&&_(A.metalnessMap.channel),roughnessMapUv:u&&_(A.roughnessMap.channel),anisotropyMapUv:i0&&_(A.anisotropyMap.channel),clearcoatMapUv:K1&&_(A.clearcoatMap.channel),clearcoatNormalMapUv:r1&&_(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I0&&_(A.clearcoatRoughnessMap.channel),iridescenceMapUv:E1&&_(A.iridescenceMap.channel),iridescenceThicknessMapUv:J8&&_(A.iridescenceThicknessMap.channel),sheenColorMapUv:p1&&_(A.sheenColorMap.channel),sheenRoughnessMapUv:N1&&_(A.sheenRoughnessMap.channel),specularMapUv:b1&&_(A.specularMap.channel),specularColorMapUv:E8&&_(A.specularColorMap.channel),specularIntensityMapUv:i8&&_(A.specularIntensityMap.channel),transmissionMapUv:n&&_(A.transmissionMap.channel),thicknessMapUv:j0&&_(A.thicknessMap.channel),alphaMapUv:V0&&_(A.alphaMap.channel),vertexTangents:!!_0.attributes.tangent&&(Q1||w),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!_0.attributes.color&&_0.attributes.color.itemSize===4,pointsUvs:K0.isPoints===!0&&!!_0.attributes.uv&&(_8||V0),fog:!!J0,useFog:A.fog===!0,fogExp2:!!J0&&J0.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:O,reverseDepthBuffer:L1,skinning:K0.isSkinnedMesh===!0,morphTargets:_0.morphAttributes.position!==void 0,morphNormals:_0.morphAttributes.normal!==void 0,morphColors:_0.morphAttributes.color!==void 0,morphTargetsCount:d1,morphTextureStride:s1,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numClippingPlanes:U.numPlanes,numClipIntersection:U.numIntersection,dithering:A.dithering,shadowMapEnabled:Q.shadowMap.enabled&&b.length>0,shadowMapType:Q.shadowMap.type,toneMapping:N0,decodeVideoTexture:_8&&A.map.isVideoTexture===!0&&f8.getTransfer(A.map.colorSpace)===Z6,decodeVideoTextureEmissive:D1&&A.emissiveMap.isVideoTexture===!0&&f8.getTransfer(A.emissiveMap.colorSpace)===Z6,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===y6,flipSided:A.side===v9,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:n1&&A.extensions.clipCullDistance===!0&&E.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(n1&&A.extensions.multiDraw===!0||$8)&&E.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:E.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return F1.vertexUv1s=X.has(1),F1.vertexUv2s=X.has(2),F1.vertexUv3s=X.has(3),X.clear(),F1}function Y(A){let P=[];if(A.shaderID)P.push(A.shaderID);else P.push(A.customVertexShaderID),P.push(A.customFragmentShaderID);if(A.defines!==void 0)for(let b in A.defines)P.push(b),P.push(A.defines[b]);if(A.isRawShaderMaterial===!1)F(P,A),D(P,A),P.push(Q.outputColorSpace);return P.push(A.customProgramCacheKey),P.join()}function F(A,P){A.push(P.precision),A.push(P.outputColorSpace),A.push(P.envMapMode),A.push(P.envMapCubeUVHeight),A.push(P.mapUv),A.push(P.alphaMapUv),A.push(P.lightMapUv),A.push(P.aoMapUv),A.push(P.bumpMapUv),A.push(P.normalMapUv),A.push(P.displacementMapUv),A.push(P.emissiveMapUv),A.push(P.metalnessMapUv),A.push(P.roughnessMapUv),A.push(P.anisotropyMapUv),A.push(P.clearcoatMapUv),A.push(P.clearcoatNormalMapUv),A.push(P.clearcoatRoughnessMapUv),A.push(P.iridescenceMapUv),A.push(P.iridescenceThicknessMapUv),A.push(P.sheenColorMapUv),A.push(P.sheenRoughnessMapUv),A.push(P.specularMapUv),A.push(P.specularColorMapUv),A.push(P.specularIntensityMapUv),A.push(P.transmissionMapUv),A.push(P.thicknessMapUv),A.push(P.combine),A.push(P.fogExp2),A.push(P.sizeAttenuation),A.push(P.morphTargetsCount),A.push(P.morphAttributeCount),A.push(P.numDirLights),A.push(P.numPointLights),A.push(P.numSpotLights),A.push(P.numSpotLightMaps),A.push(P.numHemiLights),A.push(P.numRectAreaLights),A.push(P.numDirLightShadows),A.push(P.numPointLightShadows),A.push(P.numSpotLightShadows),A.push(P.numSpotLightShadowsWithMaps),A.push(P.numLightProbes),A.push(P.shadowMapType),A.push(P.toneMapping),A.push(P.numClippingPlanes),A.push(P.numClipIntersection),A.push(P.depthPacking)}function D(A,P){if(W.disableAll(),P.supportsVertexTextures)W.enable(0);if(P.instancing)W.enable(1);if(P.instancingColor)W.enable(2);if(P.instancingMorph)W.enable(3);if(P.matcap)W.enable(4);if(P.envMap)W.enable(5);if(P.normalMapObjectSpace)W.enable(6);if(P.normalMapTangentSpace)W.enable(7);if(P.clearcoat)W.enable(8);if(P.iridescence)W.enable(9);if(P.alphaTest)W.enable(10);if(P.vertexColors)W.enable(11);if(P.vertexAlphas)W.enable(12);if(P.vertexUv1s)W.enable(13);if(P.vertexUv2s)W.enable(14);if(P.vertexUv3s)W.enable(15);if(P.vertexTangents)W.enable(16);if(P.anisotropy)W.enable(17);if(P.alphaHash)W.enable(18);if(P.batching)W.enable(19);if(P.dispersion)W.enable(20);if(P.batchingColor)W.enable(21);if(A.push(W.mask),W.disableAll(),P.fog)W.enable(0);if(P.useFog)W.enable(1);if(P.flatShading)W.enable(2);if(P.logarithmicDepthBuffer)W.enable(3);if(P.reverseDepthBuffer)W.enable(4);if(P.skinning)W.enable(5);if(P.morphTargets)W.enable(6);if(P.morphNormals)W.enable(7);if(P.morphColors)W.enable(8);if(P.premultipliedAlpha)W.enable(9);if(P.shadowMapEnabled)W.enable(10);if(P.doubleSided)W.enable(11);if(P.flipSided)W.enable(12);if(P.useDepthPacking)W.enable(13);if(P.dithering)W.enable(14);if(P.transmission)W.enable(15);if(P.sheen)W.enable(16);if(P.opaque)W.enable(17);if(P.pointsUvs)W.enable(18);if(P.decodeVideoTexture)W.enable(19);if(P.decodeVideoTextureEmissive)W.enable(20);if(P.alphaToCoverage)W.enable(21);A.push(W.mask)}function z(A){let P=V[A.type],b;if(P){let Z0=XQ[P];b=z_.clone(Z0.uniforms)}else b=A.uniforms;return b}function h(A,P){let b;for(let Z0=0,K0=N.length;Z0<K0;Z0++){let J0=N[Z0];if(J0.cacheKey===P){b=J0,++b.usedTimes;break}}if(b===void 0)b=new xw(Q,P,A,K),N.push(b);return b}function v(A){if(--A.usedTimes===0){let P=N.indexOf(A);N[P]=N[N.length-1],N.pop(),A.destroy()}}function j(A){H.remove(A)}function p(){H.dispose()}return{getParameters:M,getProgramCacheKey:Y,getUniforms:z,acquireProgram:h,releaseProgram:v,releaseShaderCache:j,programs:N,dispose:p}}function gw(){let Q=new WeakMap;function $(U){return Q.has(U)}function J(U){let W=Q.get(U);if(W===void 0)W={},Q.set(U,W);return W}function E(U){Q.delete(U)}function Z(U,W,H){Q.get(U)[W]=H}function K(){Q=new WeakMap}return{has:$,get:J,remove:E,update:Z,dispose:K}}function pw(Q,$){if(Q.groupOrder!==$.groupOrder)return Q.groupOrder-$.groupOrder;else if(Q.renderOrder!==$.renderOrder)return Q.renderOrder-$.renderOrder;else if(Q.material.id!==$.material.id)return Q.material.id-$.material.id;else if(Q.z!==$.z)return Q.z-$.z;else return Q.id-$.id}function QB(Q,$){if(Q.groupOrder!==$.groupOrder)return Q.groupOrder-$.groupOrder;else if(Q.renderOrder!==$.renderOrder)return Q.renderOrder-$.renderOrder;else if(Q.z!==$.z)return $.z-Q.z;else return Q.id-$.id}function $B(){let Q=[],$=0,J=[],E=[],Z=[];function K(){$=0,J.length=0,E.length=0,Z.length=0}function U(O,G,q,V,_,M){let Y=Q[$];if(Y===void 0)Y={id:O.id,object:O,geometry:G,material:q,groupOrder:V,renderOrder:O.renderOrder,z:_,group:M},Q[$]=Y;else Y.id=O.id,Y.object=O,Y.geometry=G,Y.material=q,Y.groupOrder=V,Y.renderOrder=O.renderOrder,Y.z=_,Y.group=M;return $++,Y}function W(O,G,q,V,_,M){let Y=U(O,G,q,V,_,M);if(q.transmission>0)E.push(Y);else if(q.transparent===!0)Z.push(Y);else J.push(Y)}function H(O,G,q,V,_,M){let Y=U(O,G,q,V,_,M);if(q.transmission>0)E.unshift(Y);else if(q.transparent===!0)Z.unshift(Y);else J.unshift(Y)}function X(O,G){if(J.length>1)J.sort(O||pw);if(E.length>1)E.sort(G||QB);if(Z.length>1)Z.sort(G||QB)}function N(){for(let O=$,G=Q.length;O<G;O++){let q=Q[O];if(q.id===null)break;q.id=null,q.object=null,q.geometry=null,q.material=null,q.group=null}}return{opaque:J,transmissive:E,transparent:Z,init:K,push:W,unshift:H,finish:N,sort:X}}function mw(){let Q=new WeakMap;function $(E,Z){let K=Q.get(E),U;if(K===void 0)U=new $B,Q.set(E,[U]);else if(Z>=K.length)U=new $B,K.push(U);else U=K[Z];return U}function J(){Q=new WeakMap}return{get:$,dispose:J}}function dw(){let Q={};return{get:function($){if(Q[$.id]!==void 0)return Q[$.id];let J;switch($.type){case"DirectionalLight":J={direction:new T,color:new g0};break;case"SpotLight":J={position:new T,direction:new T,color:new g0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":J={position:new T,color:new g0,distance:0,decay:0};break;case"HemisphereLight":J={direction:new T,skyColor:new g0,groundColor:new g0};break;case"RectAreaLight":J={color:new g0,position:new T,halfWidth:new T,halfHeight:new T};break}return Q[$.id]=J,J}}}function nw(){let Q={};return{get:function($){if(Q[$.id]!==void 0)return Q[$.id];let J;switch($.type){case"DirectionalLight":J={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new d0};break;case"SpotLight":J={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new d0};break;case"PointLight":J={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new d0,shadowCameraNear:1,shadowCameraFar:1000};break}return Q[$.id]=J,J}}}var cw=0;function iw(Q,$){return($.castShadow?2:0)-(Q.castShadow?2:0)+($.map?1:0)-(Q.map?1:0)}function ow(Q){let $=new dw,J=nw(),E={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let X=0;X<9;X++)E.probe.push(new T);let Z=new T,K=new I8,U=new I8;function W(X){let N=0,O=0,G=0;for(let A=0;A<9;A++)E.probe[A].set(0,0,0);let q=0,V=0,_=0,M=0,Y=0,F=0,D=0,z=0,h=0,v=0,j=0;X.sort(iw);for(let A=0,P=X.length;A<P;A++){let b=X[A],Z0=b.color,K0=b.intensity,J0=b.distance,_0=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)N+=Z0.r*K0,O+=Z0.g*K0,G+=Z0.b*K0;else if(b.isLightProbe){for(let Y0=0;Y0<9;Y0++)E.probe[Y0].addScaledVector(b.sh.coefficients[Y0],K0);j++}else if(b.isDirectionalLight){let Y0=$.get(b);if(Y0.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let S0=b.shadow,H0=J.get(b);H0.shadowIntensity=S0.intensity,H0.shadowBias=S0.bias,H0.shadowNormalBias=S0.normalBias,H0.shadowRadius=S0.radius,H0.shadowMapSize=S0.mapSize,E.directionalShadow[q]=H0,E.directionalShadowMap[q]=_0,E.directionalShadowMatrix[q]=b.shadow.matrix,F++}E.directional[q]=Y0,q++}else if(b.isSpotLight){let Y0=$.get(b);Y0.position.setFromMatrixPosition(b.matrixWorld),Y0.color.copy(Z0).multiplyScalar(K0),Y0.distance=J0,Y0.coneCos=Math.cos(b.angle),Y0.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),Y0.decay=b.decay,E.spot[_]=Y0;let S0=b.shadow;if(b.map){if(E.spotLightMap[h]=b.map,h++,S0.updateMatrices(b),b.castShadow)v++}if(E.spotLightMatrix[_]=S0.matrix,b.castShadow){let H0=J.get(b);H0.shadowIntensity=S0.intensity,H0.shadowBias=S0.bias,H0.shadowNormalBias=S0.normalBias,H0.shadowRadius=S0.radius,H0.shadowMapSize=S0.mapSize,E.spotShadow[_]=H0,E.spotShadowMap[_]=_0,z++}_++}else if(b.isRectAreaLight){let Y0=$.get(b);Y0.color.copy(Z0).multiplyScalar(K0),Y0.halfWidth.set(b.width*0.5,0,0),Y0.halfHeight.set(0,b.height*0.5,0),E.rectArea[M]=Y0,M++}else if(b.isPointLight){let Y0=$.get(b);if(Y0.color.copy(b.color).multiplyScalar(b.intensity),Y0.distance=b.distance,Y0.decay=b.decay,b.castShadow){let S0=b.shadow,H0=J.get(b);H0.shadowIntensity=S0.intensity,H0.shadowBias=S0.bias,H0.shadowNormalBias=S0.normalBias,H0.shadowRadius=S0.radius,H0.shadowMapSize=S0.mapSize,H0.shadowCameraNear=S0.camera.near,H0.shadowCameraFar=S0.camera.far,E.pointShadow[V]=H0,E.pointShadowMap[V]=_0,E.pointShadowMatrix[V]=b.shadow.matrix,D++}E.point[V]=Y0,V++}else if(b.isHemisphereLight){let Y0=$.get(b);Y0.skyColor.copy(b.color).multiplyScalar(K0),Y0.groundColor.copy(b.groundColor).multiplyScalar(K0),E.hemi[Y]=Y0,Y++}}if(M>0)if(Q.has("OES_texture_float_linear")===!0)E.rectAreaLTC1=r0.LTC_FLOAT_1,E.rectAreaLTC2=r0.LTC_FLOAT_2;else E.rectAreaLTC1=r0.LTC_HALF_1,E.rectAreaLTC2=r0.LTC_HALF_2;E.ambient[0]=N,E.ambient[1]=O,E.ambient[2]=G;let p=E.hash;if(p.directionalLength!==q||p.pointLength!==V||p.spotLength!==_||p.rectAreaLength!==M||p.hemiLength!==Y||p.numDirectionalShadows!==F||p.numPointShadows!==D||p.numSpotShadows!==z||p.numSpotMaps!==h||p.numLightProbes!==j)E.directional.length=q,E.spot.length=_,E.rectArea.length=M,E.point.length=V,E.hemi.length=Y,E.directionalShadow.length=F,E.directionalShadowMap.length=F,E.pointShadow.length=D,E.pointShadowMap.length=D,E.spotShadow.length=z,E.spotShadowMap.length=z,E.directionalShadowMatrix.length=F,E.pointShadowMatrix.length=D,E.spotLightMatrix.length=z+h-v,E.spotLightMap.length=h,E.numSpotLightShadowsWithMaps=v,E.numLightProbes=j,p.directionalLength=q,p.pointLength=V,p.spotLength=_,p.rectAreaLength=M,p.hemiLength=Y,p.numDirectionalShadows=F,p.numPointShadows=D,p.numSpotShadows=z,p.numSpotMaps=h,p.numLightProbes=j,E.version=cw++}function H(X,N){let O=0,G=0,q=0,V=0,_=0,M=N.matrixWorldInverse;for(let Y=0,F=X.length;Y<F;Y++){let D=X[Y];if(D.isDirectionalLight){let z=E.directional[O];z.direction.setFromMatrixPosition(D.matrixWorld),Z.setFromMatrixPosition(D.target.matrixWorld),z.direction.sub(Z),z.direction.transformDirection(M),O++}else if(D.isSpotLight){let z=E.spot[q];z.position.setFromMatrixPosition(D.matrixWorld),z.position.applyMatrix4(M),z.direction.setFromMatrixPosition(D.matrixWorld),Z.setFromMatrixPosition(D.target.matrixWorld),z.direction.sub(Z),z.direction.transformDirection(M),q++}else if(D.isRectAreaLight){let z=E.rectArea[V];z.position.setFromMatrixPosition(D.matrixWorld),z.position.applyMatrix4(M),U.identity(),K.copy(D.matrixWorld),K.premultiply(M),U.extractRotation(K),z.halfWidth.set(D.width*0.5,0,0),z.halfHeight.set(0,D.height*0.5,0),z.halfWidth.applyMatrix4(U),z.halfHeight.applyMatrix4(U),V++}else if(D.isPointLight){let z=E.point[G];z.position.setFromMatrixPosition(D.matrixWorld),z.position.applyMatrix4(M),G++}else if(D.isHemisphereLight){let z=E.hemi[_];z.direction.setFromMatrixPosition(D.matrixWorld),z.direction.transformDirection(M),_++}}}return{setup:W,setupView:H,state:E}}function JB(Q){let $=new ow(Q),J=[],E=[];function Z(N){X.camera=N,J.length=0,E.length=0}function K(N){J.push(N)}function U(N){E.push(N)}function W(){$.setup(J)}function H(N){$.setupView(J,N)}let X={lightsArray:J,shadowsArray:E,camera:null,lights:$,transmissionRenderTarget:{}};return{init:Z,state:X,setupLights:W,setupLightsView:H,pushLight:K,pushShadow:U}}function sw(Q){let $=new WeakMap;function J(Z,K=0){let U=$.get(Z),W;if(U===void 0)W=new JB(Q),$.set(Z,[W]);else if(K>=U.length)W=new JB(Q),U.push(W);else W=U[K];return W}function E(){$=new WeakMap}return{get:J,dispose:E}}var rw=`void main() {
      gl_Position = vec4( position, 1.0 );
}`,tw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
      const float samples = float( VSM_SAMPLES );
      float mean = 0.0;
      float squared_mean = 0.0;
      float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
      float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
      for ( float i = 0.0; i < samples; i ++ ) {
            float uvOffset = uvStart + i * uvStride;
            #ifdef HORIZONTAL_PASS
                  vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
                  mean += distribution.x;
                  squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
            #else
                  float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
                  mean += depth;
                  squared_mean += depth * depth;
            #endif
      }
      mean = mean / samples;
      squared_mean = squared_mean / samples;
      float std_dev = sqrt( squared_mean - mean * mean );
      gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function aw(Q,$,J){let E=new XU,Z=new d0,K=new d0,U=new g8,W=new NZ({depthPacking:ZU}),H=new tO,X={},N=J.maxTextureSize,O={[rE]:v9,[v9]:rE,[y6]:y6},G=new d9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new d0},radius:{value:4}},vertexShader:rw,fragmentShader:tw}),q=G.clone();q.defines.HORIZONTAL_PASS=1;let V=new t8;V.setAttribute("position",new r8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let _=new V1(V,G),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rK;let Y=this.type;this.render=function(v,j,p){if(M.enabled===!1)return;if(M.autoUpdate===!1&&M.needsUpdate===!1)return;if(v.length===0)return;let A=Q.getRenderTarget(),P=Q.getActiveCubeFace(),b=Q.getActiveMipmapLevel(),Z0=Q.state;Z0.setBlending(w$),Z0.buffers.color.setClear(1,1,1,1),Z0.buffers.depth.setTest(!0),Z0.setScissorTest(!1);let K0=Y!==UQ&&this.type===UQ,J0=Y===UQ&&this.type!==UQ;for(let _0=0,Y0=v.length;_0<Y0;_0++){let S0=v[_0],H0=S0.shadow;if(H0===void 0){console.warn("THREE.WebGLShadowMap:",S0,"has no shadow.");continue}if(H0.autoUpdate===!1&&H0.needsUpdate===!1)continue;Z.copy(H0.mapSize);let e0=H0.getFrameExtents();if(Z.multiply(e0),K.copy(H0.mapSize),Z.x>N||Z.y>N){if(Z.x>N)K.x=Math.floor(N/e0.x),Z.x=K.x*e0.x,H0.mapSize.x=K.x;if(Z.y>N)K.y=Math.floor(N/e0.y),Z.y=K.y*e0.y,H0.mapSize.y=K.y}if(H0.map===null||K0===!0||J0===!0){let d1=this.type!==UQ?{minFilter:eE,magFilter:eE}:{};if(H0.map!==null)H0.map.dispose();H0.map=new l7(Z.x,Z.y,d1),H0.map.texture.name=S0.name+".shadowMap",H0.camera.updateProjectionMatrix()}Q.setRenderTarget(H0.map),Q.clear();let J1=H0.getViewportCount();for(let d1=0;d1<J1;d1++){let s1=H0.getViewport(d1);U.set(K.x*s1.x,K.y*s1.y,K.x*s1.z,K.y*s1.w),Z0.viewport(U),H0.updateMatrices(S0,d1),E=H0.getFrustum(),z(j,p,H0.camera,S0,this.type)}if(H0.isPointLightShadow!==!0&&this.type===UQ)F(H0,p);H0.needsUpdate=!1}Y=this.type,M.needsUpdate=!1,Q.setRenderTarget(A,P,b)};function F(v,j){let p=$.update(_);if(G.defines.VSM_SAMPLES!==v.blurSamples)G.defines.VSM_SAMPLES=v.blurSamples,q.defines.VSM_SAMPLES=v.blurSamples,G.needsUpdate=!0,q.needsUpdate=!0;if(v.mapPass===null)v.mapPass=new l7(Z.x,Z.y);G.uniforms.shadow_pass.value=v.map.texture,G.uniforms.resolution.value=v.mapSize,G.uniforms.radius.value=v.radius,Q.setRenderTarget(v.mapPass),Q.clear(),Q.renderBufferDirect(j,null,p,G,_,null),q.uniforms.shadow_pass.value=v.mapPass.texture,q.uniforms.resolution.value=v.mapSize,q.uniforms.radius.value=v.radius,Q.setRenderTarget(v.map),Q.clear(),Q.renderBufferDirect(j,null,p,q,_,null)}function D(v,j,p,A){let P=null,b=p.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(b!==void 0)P=b;else if(P=p.isPointLight===!0?H:W,Q.localClippingEnabled&&j.clipShadows===!0&&Array.isArray(j.clippingPlanes)&&j.clippingPlanes.length!==0||j.displacementMap&&j.displacementScale!==0||j.alphaMap&&j.alphaTest>0||j.map&&j.alphaTest>0){let Z0=P.uuid,K0=j.uuid,J0=X[Z0];if(J0===void 0)J0={},X[Z0]=J0;let _0=J0[K0];if(_0===void 0)_0=P.clone(),J0[K0]=_0,j.addEventListener("dispose",h);P=_0}if(P.visible=j.visible,P.wireframe=j.wireframe,A===UQ)P.side=j.shadowSide!==null?j.shadowSide:j.side;else P.side=j.shadowSide!==null?j.shadowSide:O[j.side];if(P.alphaMap=j.alphaMap,P.alphaTest=j.alphaTest,P.map=j.map,P.clipShadows=j.clipShadows,P.clippingPlanes=j.clippingPlanes,P.clipIntersection=j.clipIntersection,P.displacementMap=j.displacementMap,P.displacementScale=j.displacementScale,P.displacementBias=j.displacementBias,P.wireframeLinewidth=j.wireframeLinewidth,P.linewidth=j.linewidth,p.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let Z0=Q.properties.get(P);Z0.light=p}return P}function z(v,j,p,A,P){if(v.visible===!1)return;if(v.layers.test(j.layers)&&(v.isMesh||v.isLine||v.isPoints)){if((v.castShadow||v.receiveShadow&&P===UQ)&&(!v.frustumCulled||E.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(p.matrixWorldInverse,v.matrixWorld);let K0=$.update(v),J0=v.material;if(Array.isArray(J0)){let _0=K0.groups;for(let Y0=0,S0=_0.length;Y0<S0;Y0++){let H0=_0[Y0],e0=J0[H0.materialIndex];if(e0&&e0.visible){let J1=D(v,e0,A,P);v.onBeforeShadow(Q,v,j,p,K0,J1,H0),Q.renderBufferDirect(p,null,K0,J1,v,H0),v.onAfterShadow(Q,v,j,p,K0,J1,H0)}}}else if(J0.visible){let _0=D(v,J0,A,P);v.onBeforeShadow(Q,v,j,p,K0,_0,null),Q.renderBufferDirect(p,null,K0,_0,v,null),v.onAfterShadow(Q,v,j,p,K0,_0,null)}}}let Z0=v.children;for(let K0=0,J0=Z0.length;K0<J0;K0++)z(Z0[K0],j,p,A,P)}function h(v){v.target.removeEventListener("dispose",h);for(let p in X){let A=X[p],P=v.target.uuid;if(P in A)A[P].dispose(),delete A[P]}}}var ew={[C5]:L5,[R5]:w5,[z5]:A5,[eK]:I5,[L5]:C5,[w5]:R5,[A5]:z5,[I5]:eK};function QA(Q,$){function J(){let n=!1,j0=new g8,F0=null,V0=new g8(0,0,0,0);return{setMask:function($1){if(F0!==$1&&!n)Q.colorMask($1,$1,$1,$1),F0=$1},setLocked:function($1){n=$1},setClear:function($1,o0,n1,N0,F1){if(F1===!0)$1*=N0,o0*=N0,n1*=N0;if(j0.set($1,o0,n1,N0),V0.equals(j0)===!1)Q.clearColor($1,o0,n1,N0),V0.copy(j0)},reset:function(){n=!1,F0=null,V0.set(-1,0,0,0)}}}function E(){let n=!1,j0=!1,F0=null,V0=null,$1=null;return{setReversed:function(o0){if(j0!==o0){let n1=$.get("EXT_clip_control");if(j0)n1.clipControlEXT(n1.LOWER_LEFT_EXT,n1.ZERO_TO_ONE_EXT);else n1.clipControlEXT(n1.LOWER_LEFT_EXT,n1.NEGATIVE_ONE_TO_ONE_EXT);let N0=$1;$1=null,this.setClear(N0)}j0=o0},getReversed:function(){return j0},setTest:function(o0){if(o0)t0(Q.DEPTH_TEST);else L1(Q.DEPTH_TEST)},setMask:function(o0){if(F0!==o0&&!n)Q.depthMask(o0),F0=o0},setFunc:function(o0){if(j0)o0=ew[o0];if(V0!==o0){switch(o0){case C5:Q.depthFunc(Q.NEVER);break;case L5:Q.depthFunc(Q.ALWAYS);break;case R5:Q.depthFunc(Q.LESS);break;case eK:Q.depthFunc(Q.LEQUAL);break;case z5:Q.depthFunc(Q.EQUAL);break;case I5:Q.depthFunc(Q.GEQUAL);break;case w5:Q.depthFunc(Q.GREATER);break;case A5:Q.depthFunc(Q.NOTEQUAL);break;default:Q.depthFunc(Q.LEQUAL)}V0=o0}},setLocked:function(o0){n=o0},setClear:function(o0){if($1!==o0){if(j0)o0=1-o0;Q.clearDepth(o0),$1=o0}},reset:function(){n=!1,F0=null,V0=null,$1=null,j0=!1}}}function Z(){let n=!1,j0=null,F0=null,V0=null,$1=null,o0=null,n1=null,N0=null,F1=null;return{setTest:function(v0){if(!n)if(v0)t0(Q.STENCIL_TEST);else L1(Q.STENCIL_TEST)},setMask:function(v0){if(j0!==v0&&!n)Q.stencilMask(v0),j0=v0},setFunc:function(v0,k6,j1){if(F0!==v0||V0!==k6||$1!==j1)Q.stencilFunc(v0,k6,j1),F0=v0,V0=k6,$1=j1},setOp:function(v0,k6,j1){if(o0!==v0||n1!==k6||N0!==j1)Q.stencilOp(v0,k6,j1),o0=v0,n1=k6,N0=j1},setLocked:function(v0){n=v0},setClear:function(v0){if(F1!==v0)Q.clearStencil(v0),F1=v0},reset:function(){n=!1,j0=null,F0=null,V0=null,$1=null,o0=null,n1=null,N0=null,F1=null}}}let K=new J,U=new E,W=new Z,H=new WeakMap,X=new WeakMap,N={},O={},G=new WeakMap,q=[],V=null,_=!1,M=null,Y=null,F=null,D=null,z=null,h=null,v=null,j=new g0(0,0,0),p=0,A=!1,P=null,b=null,Z0=null,K0=null,J0=null,_0=Q.getParameter(Q.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y0=!1,S0=0,H0=Q.getParameter(Q.VERSION);if(H0.indexOf("WebGL")!==-1)S0=parseFloat(/^WebGL (\d)/.exec(H0)[1]),Y0=S0>=1;else if(H0.indexOf("OpenGL ES")!==-1)S0=parseFloat(/^OpenGL ES (\d)/.exec(H0)[1]),Y0=S0>=2;let e0=null,J1={},d1=Q.getParameter(Q.SCISSOR_BOX),s1=Q.getParameter(Q.VIEWPORT),q0=new g8().fromArray(d1),T0=new g8().fromArray(s1);function C1(n,j0,F0,V0){let $1=new Uint8Array(4),o0=Q.createTexture();Q.bindTexture(n,o0),Q.texParameteri(n,Q.TEXTURE_MIN_FILTER,Q.NEAREST),Q.texParameteri(n,Q.TEXTURE_MAG_FILTER,Q.NEAREST);for(let n1=0;n1<F0;n1++)if(n===Q.TEXTURE_3D||n===Q.TEXTURE_2D_ARRAY)Q.texImage3D(j0,0,Q.RGBA,1,1,V0,0,Q.RGBA,Q.UNSIGNED_BYTE,$1);else Q.texImage2D(j0+n1,0,Q.RGBA,1,1,0,Q.RGBA,Q.UNSIGNED_BYTE,$1);return o0}let I1={};I1[Q.TEXTURE_2D]=C1(Q.TEXTURE_2D,Q.TEXTURE_2D,1),I1[Q.TEXTURE_CUBE_MAP]=C1(Q.TEXTURE_CUBE_MAP,Q.TEXTURE_CUBE_MAP_POSITIVE_X,6),I1[Q.TEXTURE_2D_ARRAY]=C1(Q.TEXTURE_2D_ARRAY,Q.TEXTURE_2D_ARRAY,1,1),I1[Q.TEXTURE_3D]=C1(Q.TEXTURE_3D,Q.TEXTURE_3D,1,1),K.setClear(0,0,0,1),U.setClear(1),W.setClear(0),t0(Q.DEPTH_TEST),U.setFunc(eK),U8(!1),Q1(rG),t0(Q.CULL_FACE),u6(w$);function t0(n){if(N[n]!==!0)Q.enable(n),N[n]=!0}function L1(n){if(N[n]!==!1)Q.disable(n),N[n]=!1}function v8(n,j0){if(O[n]!==j0){if(Q.bindFramebuffer(n,j0),O[n]=j0,n===Q.DRAW_FRAMEBUFFER)O[Q.FRAMEBUFFER]=j0;if(n===Q.FRAMEBUFFER)O[Q.DRAW_FRAMEBUFFER]=j0;return!0}return!1}function $8(n,j0){let F0=q,V0=!1;if(n){if(F0=G.get(j0),F0===void 0)F0=[],G.set(j0,F0);let $1=n.textures;if(F0.length!==$1.length||F0[0]!==Q.COLOR_ATTACHMENT0){for(let o0=0,n1=$1.length;o0<n1;o0++)F0[o0]=Q.COLOR_ATTACHMENT0+o0;F0.length=$1.length,V0=!0}}else if(F0[0]!==Q.BACK)F0[0]=Q.BACK,V0=!0;if(V0)Q.drawBuffers(F0)}function _8(n){if(V!==n)return Q.useProgram(n),V=n,!0;return!1}let h6={[tE]:Q.FUNC_ADD,[LV]:Q.FUNC_SUBTRACT,[RV]:Q.FUNC_REVERSE_SUBTRACT};h6[zV]=Q.MIN,h6[IV]=Q.MAX;let d={[wV]:Q.ZERO,[AV]:Q.ONE,[PV]:Q.SRC_COLOR,[TV]:Q.SRC_ALPHA,[uV]:Q.SRC_ALPHA_SATURATE,[yV]:Q.DST_COLOR,[vV]:Q.DST_ALPHA,[SV]:Q.ONE_MINUS_SRC_COLOR,[fV]:Q.ONE_MINUS_SRC_ALPHA,[hV]:Q.ONE_MINUS_DST_COLOR,[jV]:Q.ONE_MINUS_DST_ALPHA,[xV]:Q.CONSTANT_COLOR,[lV]:Q.ONE_MINUS_CONSTANT_COLOR,[bV]:Q.CONSTANT_ALPHA,[gV]:Q.ONE_MINUS_CONSTANT_ALPHA};function u6(n,j0,F0,V0,$1,o0,n1,N0,F1,v0){if(n===w$){if(_===!0)L1(Q.BLEND),_=!1;return}if(_===!1)t0(Q.BLEND),_=!0;if(n!==CV){if(n!==M||v0!==A){if(Y!==tE||z!==tE)Q.blendEquation(Q.FUNC_ADD),Y=tE,z=tE;if(v0)switch(n){case aK:Q.blendFuncSeparate(Q.ONE,Q.ONE_MINUS_SRC_ALPHA,Q.ONE,Q.ONE_MINUS_SRC_ALPHA);break;case tG:Q.blendFunc(Q.ONE,Q.ONE);break;case aG:Q.blendFuncSeparate(Q.ZERO,Q.ONE_MINUS_SRC_COLOR,Q.ZERO,Q.ONE);break;case eG:Q.blendFuncSeparate(Q.ZERO,Q.SRC_COLOR,Q.ZERO,Q.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",n);break}else switch(n){case aK:Q.blendFuncSeparate(Q.SRC_ALPHA,Q.ONE_MINUS_SRC_ALPHA,Q.ONE,Q.ONE_MINUS_SRC_ALPHA);break;case tG:Q.blendFunc(Q.SRC_ALPHA,Q.ONE);break;case aG:Q.blendFuncSeparate(Q.ZERO,Q.ONE_MINUS_SRC_COLOR,Q.ZERO,Q.ONE);break;case eG:Q.blendFunc(Q.ZERO,Q.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",n);break}F=null,D=null,h=null,v=null,j.set(0,0,0),p=0,M=n,A=v0}return}if($1=$1||j0,o0=o0||F0,n1=n1||V0,j0!==Y||$1!==z)Q.blendEquationSeparate(h6[j0],h6[$1]),Y=j0,z=$1;if(F0!==F||V0!==D||o0!==h||n1!==v)Q.blendFuncSeparate(d[F0],d[V0],d[o0],d[n1]),F=F0,D=V0,h=o0,v=n1;if(N0.equals(j)===!1||F1!==p)Q.blendColor(N0.r,N0.g,N0.b,F1),j.copy(N0),p=F1;M=n,A=!1}function w8(n,j0){n.side===y6?L1(Q.CULL_FACE):t0(Q.CULL_FACE);let F0=n.side===v9;if(j0)F0=!F0;U8(F0),n.blending===aK&&n.transparent===!1?u6(w$):u6(n.blending,n.blendEquation,n.blendSrc,n.blendDst,n.blendEquationAlpha,n.blendSrcAlpha,n.blendDstAlpha,n.blendColor,n.blendAlpha,n.premultipliedAlpha),U.setFunc(n.depthFunc),U.setTest(n.depthTest),U.setMask(n.depthWrite),K.setMask(n.colorWrite);let V0=n.stencilWrite;if(W.setTest(V0),V0)W.setMask(n.stencilWriteMask),W.setFunc(n.stencilFunc,n.stencilRef,n.stencilFuncMask),W.setOp(n.stencilFail,n.stencilZFail,n.stencilZPass);D1(n.polygonOffset,n.polygonOffsetFactor,n.polygonOffsetUnits),n.alphaToCoverage===!0?t0(Q.SAMPLE_ALPHA_TO_COVERAGE):L1(Q.SAMPLE_ALPHA_TO_COVERAGE)}function U8(n){if(P!==n){if(n)Q.frontFace(Q.CW);else Q.frontFace(Q.CCW);P=n}}function Q1(n){if(n!==_V){if(t0(Q.CULL_FACE),n!==b)if(n===rG)Q.cullFace(Q.BACK);else if(n===BV)Q.cullFace(Q.FRONT);else Q.cullFace(Q.FRONT_AND_BACK)}else L1(Q.CULL_FACE);b=n}function A8(n){if(n!==Z0){if(Y0)Q.lineWidth(n);Z0=n}}function D1(n,j0,F0){if(n){if(t0(Q.POLYGON_OFFSET_FILL),K0!==j0||J0!==F0)Q.polygonOffset(j0,F0),K0=j0,J0=F0}else L1(Q.POLYGON_OFFSET_FILL)}function x1(n){if(n)t0(Q.SCISSOR_TEST);else L1(Q.SCISSOR_TEST)}function u(n){if(n===void 0)n=Q.TEXTURE0+_0-1;if(e0!==n)Q.activeTexture(n),e0=n}function w(n,j0,F0){if(F0===void 0)if(e0===null)F0=Q.TEXTURE0+_0-1;else F0=e0;let V0=J1[F0];if(V0===void 0)V0={type:void 0,texture:void 0},J1[F0]=V0;if(V0.type!==n||V0.texture!==j0){if(e0!==F0)Q.activeTexture(F0),e0=F0;Q.bindTexture(n,j0||I1[n]),V0.type=n,V0.texture=j0}}function e(){let n=J1[e0];if(n!==void 0&&n.type!==void 0)Q.bindTexture(n.type,null),n.type=void 0,n.texture=void 0}function B0(){try{Q.compressedTexImage2D.apply(Q,arguments)}catch(n){console.error("THREE.WebGLState:",n)}}function C0(){try{Q.compressedTexImage3D.apply(Q,arguments)}catch(n){console.error("THREE.WebGLState:",n)}}function O0(){try{Q.texSubImage2D.apply(Q,arguments)}catch(n){console.error("THREE.WebGLState:",n)}}function v1(){try{Q.texSubImage3D.apply(Q,arguments)}catch(n){console.error("THREE.WebGLState:",n)}}function i0(){try{Q.compressedTexSubImage2D.apply(Q,arguments)}catch(n){console.error("THREE.WebGLState:",n)}}function K1(){try{Q.compressedTexSubImage3D.apply(Q,arguments)}catch(n){console.error("THREE.WebGLState:",n)}}function r1(){try{Q.texStorage2D.apply(Q,arguments)}catch(n){console.error("THREE.WebGLState:",n)}}function I0(){try{Q.texStorage3D.apply(Q,arguments)}catch(n){console.error("THREE.WebGLState:",n)}}function E1(){try{Q.texImage2D.apply(Q,arguments)}catch(n){console.error("THREE.WebGLState:",n)}}function J8(){try{Q.texImage3D.apply(Q,arguments)}catch(n){console.error("THREE.WebGLState:",n)}}function p1(n){if(q0.equals(n)===!1)Q.scissor(n.x,n.y,n.z,n.w),q0.copy(n)}function N1(n){if(T0.equals(n)===!1)Q.viewport(n.x,n.y,n.z,n.w),T0.copy(n)}function b1(n,j0){let F0=X.get(j0);if(F0===void 0)F0=new WeakMap,X.set(j0,F0);let V0=F0.get(n);if(V0===void 0)V0=Q.getUniformBlockIndex(j0,n.name),F0.set(n,V0)}function E8(n,j0){let V0=X.get(j0).get(n);if(H.get(j0)!==V0)Q.uniformBlockBinding(j0,V0,n.__bindingPointIndex),H.set(j0,V0)}function i8(){Q.disable(Q.BLEND),Q.disable(Q.CULL_FACE),Q.disable(Q.DEPTH_TEST),Q.disable(Q.POLYGON_OFFSET_FILL),Q.disable(Q.SCISSOR_TEST),Q.disable(Q.STENCIL_TEST),Q.disable(Q.SAMPLE_ALPHA_TO_COVERAGE),Q.blendEquation(Q.FUNC_ADD),Q.blendFunc(Q.ONE,Q.ZERO),Q.blendFuncSeparate(Q.ONE,Q.ZERO,Q.ONE,Q.ZERO),Q.blendColor(0,0,0,0),Q.colorMask(!0,!0,!0,!0),Q.clearColor(0,0,0,0),Q.depthMask(!0),Q.depthFunc(Q.LESS),U.setReversed(!1),Q.clearDepth(1),Q.stencilMask(4294967295),Q.stencilFunc(Q.ALWAYS,0,4294967295),Q.stencilOp(Q.KEEP,Q.KEEP,Q.KEEP),Q.clearStencil(0),Q.cullFace(Q.BACK),Q.frontFace(Q.CCW),Q.polygonOffset(0,0),Q.activeTexture(Q.TEXTURE0),Q.bindFramebuffer(Q.FRAMEBUFFER,null),Q.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null),Q.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Q.useProgram(null),Q.lineWidth(1),Q.scissor(0,0,Q.canvas.width,Q.canvas.height),Q.viewport(0,0,Q.canvas.width,Q.canvas.height),N={},e0=null,J1={},O={},G=new WeakMap,q=[],V=null,_=!1,M=null,Y=null,F=null,D=null,z=null,h=null,v=null,j=new g0(0,0,0),p=0,A=!1,P=null,b=null,Z0=null,K0=null,J0=null,q0.set(0,0,Q.canvas.width,Q.canvas.height),T0.set(0,0,Q.canvas.width,Q.canvas.height),K.reset(),U.reset(),W.reset()}return{buffers:{color:K,depth:U,stencil:W},enable:t0,disable:L1,bindFramebuffer:v8,drawBuffers:$8,useProgram:_8,setBlending:u6,setMaterial:w8,setFlipSided:U8,setCullFace:Q1,setLineWidth:A8,setPolygonOffset:D1,setScissorTest:x1,activeTexture:u,bindTexture:w,unbindTexture:e,compressedTexImage2D:B0,compressedTexImage3D:C0,texImage2D:E1,texImage3D:J8,updateUBOMapping:b1,uniformBlockBinding:E8,texStorage2D:r1,texStorage3D:I0,texSubImage2D:O0,texSubImage3D:v1,compressedTexSubImage2D:i0,compressedTexSubImage3D:K1,scissor:p1,viewport:N1,reset:i8}}function $A(Q,$,J,E,Z,K,U){let W=$.has("WEBGL_multisampled_render_to_texture")?$.get("WEBGL_multisampled_render_to_texture"):null,H=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),X=new d0,N=new WeakMap,O,G=new WeakMap,q=!1;try{q=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(u){}function V(u,w){return q?new OffscreenCanvas(u,w):dK("canvas")}function _(u,w,e){let B0=1,C0=x1(u);if(C0.width>e||C0.height>e)B0=e/Math.max(C0.width,C0.height);if(B0<1)if(typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&u instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&u instanceof ImageBitmap||typeof VideoFrame<"u"&&u instanceof VideoFrame){let O0=Math.floor(B0*C0.width),v1=Math.floor(B0*C0.height);if(O===void 0)O=V(O0,v1);let i0=w?V(O0,v1):O;return i0.width=O0,i0.height=v1,i0.getContext("2d").drawImage(u,0,0,O0,v1),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C0.width+"x"+C0.height+") to ("+O0+"x"+v1+")."),i0}else{if("data"in u)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C0.width+"x"+C0.height+").");return u}return u}function M(u){return u.generateMipmaps}function Y(u){Q.generateMipmap(u)}function F(u){if(u.isWebGLCubeRenderTarget)return Q.TEXTURE_CUBE_MAP;if(u.isWebGL3DRenderTarget)return Q.TEXTURE_3D;if(u.isWebGLArrayRenderTarget||u.isCompressedArrayTexture)return Q.TEXTURE_2D_ARRAY;return Q.TEXTURE_2D}function D(u,w,e,B0,C0=!1){if(u!==null){if(Q[u]!==void 0)return Q[u];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+u+"'")}let O0=w;if(w===Q.RED){if(e===Q.FLOAT)O0=Q.R32F;if(e===Q.HALF_FLOAT)O0=Q.R16F;if(e===Q.UNSIGNED_BYTE)O0=Q.R8}if(w===Q.RED_INTEGER){if(e===Q.UNSIGNED_BYTE)O0=Q.R8UI;if(e===Q.UNSIGNED_SHORT)O0=Q.R16UI;if(e===Q.UNSIGNED_INT)O0=Q.R32UI;if(e===Q.BYTE)O0=Q.R8I;if(e===Q.SHORT)O0=Q.R16I;if(e===Q.INT)O0=Q.R32I}if(w===Q.RG){if(e===Q.FLOAT)O0=Q.RG32F;if(e===Q.HALF_FLOAT)O0=Q.RG16F;if(e===Q.UNSIGNED_BYTE)O0=Q.RG8}if(w===Q.RG_INTEGER){if(e===Q.UNSIGNED_BYTE)O0=Q.RG8UI;if(e===Q.UNSIGNED_SHORT)O0=Q.RG16UI;if(e===Q.UNSIGNED_INT)O0=Q.RG32UI;if(e===Q.BYTE)O0=Q.RG8I;if(e===Q.SHORT)O0=Q.RG16I;if(e===Q.INT)O0=Q.RG32I}if(w===Q.RGB_INTEGER){if(e===Q.UNSIGNED_BYTE)O0=Q.RGB8UI;if(e===Q.UNSIGNED_SHORT)O0=Q.RGB16UI;if(e===Q.UNSIGNED_INT)O0=Q.RGB32UI;if(e===Q.BYTE)O0=Q.RGB8I;if(e===Q.SHORT)O0=Q.RGB16I;if(e===Q.INT)O0=Q.RGB32I}if(w===Q.RGBA_INTEGER){if(e===Q.UNSIGNED_BYTE)O0=Q.RGBA8UI;if(e===Q.UNSIGNED_SHORT)O0=Q.RGBA16UI;if(e===Q.UNSIGNED_INT)O0=Q.RGBA32UI;if(e===Q.BYTE)O0=Q.RGBA8I;if(e===Q.SHORT)O0=Q.RGBA16I;if(e===Q.INT)O0=Q.RGBA32I}if(w===Q.RGB){if(e===Q.UNSIGNED_INT_5_9_9_9_REV)O0=Q.RGB9_E5}if(w===Q.RGBA){let v1=C0?fO:f8.getTransfer(B0);if(e===Q.FLOAT)O0=Q.RGBA32F;if(e===Q.HALF_FLOAT)O0=Q.RGBA16F;if(e===Q.UNSIGNED_BYTE)O0=v1===Z6?Q.SRGB8_ALPHA8:Q.RGBA8;if(e===Q.UNSIGNED_SHORT_4_4_4_4)O0=Q.RGBA4;if(e===Q.UNSIGNED_SHORT_5_5_5_1)O0=Q.RGB5_A1}if(O0===Q.R16F||O0===Q.R32F||O0===Q.RG16F||O0===Q.RG32F||O0===Q.RGBA16F||O0===Q.RGBA32F)$.get("EXT_color_buffer_float");return O0}function z(u,w){let e;if(u){if(w===null||w===$Z||w===JZ)e=Q.DEPTH24_STENCIL8;else if(w===P$)e=Q.DEPTH32F_STENCIL8;else if(w===JU)e=Q.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(w===null||w===$Z||w===JZ)e=Q.DEPTH_COMPONENT24;else if(w===P$)e=Q.DEPTH_COMPONENT32F;else if(w===JU)e=Q.DEPTH_COMPONENT16;return e}function h(u,w){if(M(u)===!0||u.isFramebufferTexture&&u.minFilter!==eE&&u.minFilter!==VJ)return Math.log2(Math.max(w.width,w.height))+1;else if(u.mipmaps!==void 0&&u.mipmaps.length>0)return u.mipmaps.length;else if(u.isCompressedTexture&&Array.isArray(u.image))return w.mipmaps.length;else return 1}function v(u){let w=u.target;if(w.removeEventListener("dispose",v),p(w),w.isVideoTexture)N.delete(w)}function j(u){let w=u.target;w.removeEventListener("dispose",j),P(w)}function p(u){let w=E.get(u);if(w.__webglInit===void 0)return;let e=u.source,B0=G.get(e);if(B0){let C0=B0[w.__cacheKey];if(C0.usedTimes--,C0.usedTimes===0)A(u);if(Object.keys(B0).length===0)G.delete(e)}E.remove(u)}function A(u){let w=E.get(u);Q.deleteTexture(w.__webglTexture);let e=u.source,B0=G.get(e);delete B0[w.__cacheKey],U.memory.textures--}function P(u){let w=E.get(u);if(u.depthTexture)u.depthTexture.dispose(),E.remove(u.depthTexture);if(u.isWebGLCubeRenderTarget)for(let B0=0;B0<6;B0++){if(Array.isArray(w.__webglFramebuffer[B0]))for(let C0=0;C0<w.__webglFramebuffer[B0].length;C0++)Q.deleteFramebuffer(w.__webglFramebuffer[B0][C0]);else Q.deleteFramebuffer(w.__webglFramebuffer[B0]);if(w.__webglDepthbuffer)Q.deleteRenderbuffer(w.__webglDepthbuffer[B0])}else{if(Array.isArray(w.__webglFramebuffer))for(let B0=0;B0<w.__webglFramebuffer.length;B0++)Q.deleteFramebuffer(w.__webglFramebuffer[B0]);else Q.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer)Q.deleteRenderbuffer(w.__webglDepthbuffer);if(w.__webglMultisampledFramebuffer)Q.deleteFramebuffer(w.__webglMultisampledFramebuffer);if(w.__webglColorRenderbuffer){for(let B0=0;B0<w.__webglColorRenderbuffer.length;B0++)if(w.__webglColorRenderbuffer[B0])Q.deleteRenderbuffer(w.__webglColorRenderbuffer[B0])}if(w.__webglDepthRenderbuffer)Q.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let e=u.textures;for(let B0=0,C0=e.length;B0<C0;B0++){let O0=E.get(e[B0]);if(O0.__webglTexture)Q.deleteTexture(O0.__webglTexture),U.memory.textures--;E.remove(e[B0])}E.remove(u)}let b=0;function Z0(){b=0}function K0(){let u=b;if(u>=Z.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+u+" texture units while this GPU supports only "+Z.maxTextures);return b+=1,u}function J0(u){let w=[];return w.push(u.wrapS),w.push(u.wrapT),w.push(u.wrapR||0),w.push(u.magFilter),w.push(u.minFilter),w.push(u.anisotropy),w.push(u.internalFormat),w.push(u.format),w.push(u.type),w.push(u.generateMipmaps),w.push(u.premultiplyAlpha),w.push(u.flipY),w.push(u.unpackAlignment),w.push(u.colorSpace),w.join()}function _0(u,w){let e=E.get(u);if(u.isVideoTexture)A8(u);if(u.isRenderTargetTexture===!1&&u.version>0&&e.__version!==u.version){let B0=u.image;if(B0===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(B0.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{T0(e,u,w);return}}J.bindTexture(Q.TEXTURE_2D,e.__webglTexture,Q.TEXTURE0+w)}function Y0(u,w){let e=E.get(u);if(u.version>0&&e.__version!==u.version){T0(e,u,w);return}J.bindTexture(Q.TEXTURE_2D_ARRAY,e.__webglTexture,Q.TEXTURE0+w)}function S0(u,w){let e=E.get(u);if(u.version>0&&e.__version!==u.version){T0(e,u,w);return}J.bindTexture(Q.TEXTURE_3D,e.__webglTexture,Q.TEXTURE0+w)}function H0(u,w){let e=E.get(u);if(u.version>0&&e.__version!==u.version){C1(e,u,w);return}J.bindTexture(Q.TEXTURE_CUBE_MAP,e.__webglTexture,Q.TEXTURE0+w)}let e0={[f5]:Q.REPEAT,[tV]:Q.CLAMP_TO_EDGE,[aV]:Q.MIRRORED_REPEAT},J1={[eE]:Q.NEAREST,[eV]:Q.NEAREST_MIPMAP_NEAREST,[$U]:Q.NEAREST_MIPMAP_LINEAR,[VJ]:Q.LINEAR,[v5]:Q.LINEAR_MIPMAP_NEAREST,[QZ]:Q.LINEAR_MIPMAP_LINEAR},d1={[G_]:Q.NEVER,[F_]:Q.ALWAYS,[O_]:Q.LESS,[vO]:Q.LEQUAL,[k_]:Q.EQUAL,[M_]:Q.GEQUAL,[q_]:Q.GREATER,[D_]:Q.NOTEQUAL};function s1(u,w){if(w.type===P$&&$.has("OES_texture_float_linear")===!1&&(w.magFilter===VJ||w.magFilter===v5||w.magFilter===$U||w.magFilter===QZ||w.minFilter===VJ||w.minFilter===v5||w.minFilter===$U||w.minFilter===QZ))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(Q.texParameteri(u,Q.TEXTURE_WRAP_S,e0[w.wrapS]),Q.texParameteri(u,Q.TEXTURE_WRAP_T,e0[w.wrapT]),u===Q.TEXTURE_3D||u===Q.TEXTURE_2D_ARRAY)Q.texParameteri(u,Q.TEXTURE_WRAP_R,e0[w.wrapR]);if(Q.texParameteri(u,Q.TEXTURE_MAG_FILTER,J1[w.magFilter]),Q.texParameteri(u,Q.TEXTURE_MIN_FILTER,J1[w.minFilter]),w.compareFunction)Q.texParameteri(u,Q.TEXTURE_COMPARE_MODE,Q.COMPARE_REF_TO_TEXTURE),Q.texParameteri(u,Q.TEXTURE_COMPARE_FUNC,d1[w.compareFunction]);if($.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===eE)return;if(w.minFilter!==$U&&w.minFilter!==QZ)return;if(w.type===P$&&$.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||E.get(w).__currentAnisotropy){let e=$.get("EXT_texture_filter_anisotropic");Q.texParameterf(u,e.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,Z.getMaxAnisotropy())),E.get(w).__currentAnisotropy=w.anisotropy}}}function q0(u,w){let e=!1;if(u.__webglInit===void 0)u.__webglInit=!0,w.addEventListener("dispose",v);let B0=w.source,C0=G.get(B0);if(C0===void 0)C0={},G.set(B0,C0);let O0=J0(w);if(O0!==u.__cacheKey){if(C0[O0]===void 0)C0[O0]={texture:Q.createTexture(),usedTimes:0},U.memory.textures++,e=!0;C0[O0].usedTimes++;let v1=C0[u.__cacheKey];if(v1!==void 0){if(C0[u.__cacheKey].usedTimes--,v1.usedTimes===0)A(w)}u.__cacheKey=O0,u.__webglTexture=C0[O0].texture}return e}function T0(u,w,e){let B0=Q.TEXTURE_2D;if(w.isDataArrayTexture||w.isCompressedArrayTexture)B0=Q.TEXTURE_2D_ARRAY;if(w.isData3DTexture)B0=Q.TEXTURE_3D;let C0=q0(u,w),O0=w.source;J.bindTexture(B0,u.__webglTexture,Q.TEXTURE0+e);let v1=E.get(O0);if(O0.version!==v1.__version||C0===!0){J.activeTexture(Q.TEXTURE0+e);let i0=f8.getPrimaries(f8.workingColorSpace),K1=w.colorSpace===BJ?null:f8.getPrimaries(w.colorSpace),r1=w.colorSpace===BJ||i0===K1?Q.NONE:Q.BROWSER_DEFAULT_WEBGL;Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,w.flipY),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),Q.pixelStorei(Q.UNPACK_ALIGNMENT,w.unpackAlignment),Q.pixelStorei(Q.UNPACK_COLORSPACE_CONVERSION_WEBGL,r1);let I0=_(w.image,!1,Z.maxTextureSize);I0=D1(w,I0);let E1=K.convert(w.format,w.colorSpace),J8=K.convert(w.type),p1=D(w.internalFormat,E1,J8,w.colorSpace,w.isVideoTexture);s1(B0,w);let N1,b1=w.mipmaps,E8=w.isVideoTexture!==!0,i8=v1.__version===void 0||C0===!0,n=O0.dataReady,j0=h(w,I0);if(w.isDepthTexture){if(p1=z(w.format===EU,w.type),i8)if(E8)J.texStorage2D(Q.TEXTURE_2D,1,p1,I0.width,I0.height);else J.texImage2D(Q.TEXTURE_2D,0,p1,I0.width,I0.height,0,E1,J8,null)}else if(w.isDataTexture)if(b1.length>0){if(E8&&i8)J.texStorage2D(Q.TEXTURE_2D,j0,p1,b1[0].width,b1[0].height);for(let F0=0,V0=b1.length;F0<V0;F0++)if(N1=b1[F0],E8){if(n)J.texSubImage2D(Q.TEXTURE_2D,F0,0,0,N1.width,N1.height,E1,J8,N1.data)}else J.texImage2D(Q.TEXTURE_2D,F0,p1,N1.width,N1.height,0,E1,J8,N1.data);w.generateMipmaps=!1}else if(E8){if(i8)J.texStorage2D(Q.TEXTURE_2D,j0,p1,I0.width,I0.height);if(n)J.texSubImage2D(Q.TEXTURE_2D,0,0,0,I0.width,I0.height,E1,J8,I0.data)}else J.texImage2D(Q.TEXTURE_2D,0,p1,I0.width,I0.height,0,E1,J8,I0.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){if(E8&&i8)J.texStorage3D(Q.TEXTURE_2D_ARRAY,j0,p1,b1[0].width,b1[0].height,I0.depth);for(let F0=0,V0=b1.length;F0<V0;F0++)if(N1=b1[F0],w.format!==WQ)if(E1!==null)if(E8){if(n)if(w.layerUpdates.size>0){let $1=Yk(N1.width,N1.height,w.format,w.type);for(let o0 of w.layerUpdates){let n1=N1.data.subarray(o0*$1/N1.data.BYTES_PER_ELEMENT,(o0+1)*$1/N1.data.BYTES_PER_ELEMENT);J.compressedTexSubImage3D(Q.TEXTURE_2D_ARRAY,F0,0,0,o0,N1.width,N1.height,1,E1,n1)}w.clearLayerUpdates()}else J.compressedTexSubImage3D(Q.TEXTURE_2D_ARRAY,F0,0,0,0,N1.width,N1.height,I0.depth,E1,N1.data)}else J.compressedTexImage3D(Q.TEXTURE_2D_ARRAY,F0,p1,N1.width,N1.height,I0.depth,0,N1.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(E8){if(n)J.texSubImage3D(Q.TEXTURE_2D_ARRAY,F0,0,0,0,N1.width,N1.height,I0.depth,E1,J8,N1.data)}else J.texImage3D(Q.TEXTURE_2D_ARRAY,F0,p1,N1.width,N1.height,I0.depth,0,E1,J8,N1.data)}else{if(E8&&i8)J.texStorage2D(Q.TEXTURE_2D,j0,p1,b1[0].width,b1[0].height);for(let F0=0,V0=b1.length;F0<V0;F0++)if(N1=b1[F0],w.format!==WQ)if(E1!==null)if(E8){if(n)J.compressedTexSubImage2D(Q.TEXTURE_2D,F0,0,0,N1.width,N1.height,E1,N1.data)}else J.compressedTexImage2D(Q.TEXTURE_2D,F0,p1,N1.width,N1.height,0,N1.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(E8){if(n)J.texSubImage2D(Q.TEXTURE_2D,F0,0,0,N1.width,N1.height,E1,J8,N1.data)}else J.texImage2D(Q.TEXTURE_2D,F0,p1,N1.width,N1.height,0,E1,J8,N1.data)}else if(w.isDataArrayTexture)if(E8){if(i8)J.texStorage3D(Q.TEXTURE_2D_ARRAY,j0,p1,I0.width,I0.height,I0.depth);if(n)if(w.layerUpdates.size>0){let F0=Yk(I0.width,I0.height,w.format,w.type);for(let V0 of w.layerUpdates){let $1=I0.data.subarray(V0*F0/I0.data.BYTES_PER_ELEMENT,(V0+1)*F0/I0.data.BYTES_PER_ELEMENT);J.texSubImage3D(Q.TEXTURE_2D_ARRAY,0,0,0,V0,I0.width,I0.height,1,E1,J8,$1)}w.clearLayerUpdates()}else J.texSubImage3D(Q.TEXTURE_2D_ARRAY,0,0,0,0,I0.width,I0.height,I0.depth,E1,J8,I0.data)}else J.texImage3D(Q.TEXTURE_2D_ARRAY,0,p1,I0.width,I0.height,I0.depth,0,E1,J8,I0.data);else if(w.isData3DTexture)if(E8){if(i8)J.texStorage3D(Q.TEXTURE_3D,j0,p1,I0.width,I0.height,I0.depth);if(n)J.texSubImage3D(Q.TEXTURE_3D,0,0,0,0,I0.width,I0.height,I0.depth,E1,J8,I0.data)}else J.texImage3D(Q.TEXTURE_3D,0,p1,I0.width,I0.height,I0.depth,0,E1,J8,I0.data);else if(w.isFramebufferTexture){if(i8)if(E8)J.texStorage2D(Q.TEXTURE_2D,j0,p1,I0.width,I0.height);else{let{width:F0,height:V0}=I0;for(let $1=0;$1<j0;$1++)J.texImage2D(Q.TEXTURE_2D,$1,p1,F0,V0,0,E1,J8,null),F0>>=1,V0>>=1}}else if(b1.length>0){if(E8&&i8){let F0=x1(b1[0]);J.texStorage2D(Q.TEXTURE_2D,j0,p1,F0.width,F0.height)}for(let F0=0,V0=b1.length;F0<V0;F0++)if(N1=b1[F0],E8){if(n)J.texSubImage2D(Q.TEXTURE_2D,F0,0,0,E1,J8,N1)}else J.texImage2D(Q.TEXTURE_2D,F0,p1,E1,J8,N1);w.generateMipmaps=!1}else if(E8){if(i8){let F0=x1(I0);J.texStorage2D(Q.TEXTURE_2D,j0,p1,F0.width,F0.height)}if(n)J.texSubImage2D(Q.TEXTURE_2D,0,0,0,E1,J8,I0)}else J.texImage2D(Q.TEXTURE_2D,0,p1,E1,J8,I0);if(M(w))Y(B0);if(v1.__version=O0.version,w.onUpdate)w.onUpdate(w)}u.__version=w.version}function C1(u,w,e){if(w.image.length!==6)return;let B0=q0(u,w),C0=w.source;J.bindTexture(Q.TEXTURE_CUBE_MAP,u.__webglTexture,Q.TEXTURE0+e);let O0=E.get(C0);if(C0.version!==O0.__version||B0===!0){J.activeTexture(Q.TEXTURE0+e);let v1=f8.getPrimaries(f8.workingColorSpace),i0=w.colorSpace===BJ?null:f8.getPrimaries(w.colorSpace),K1=w.colorSpace===BJ||v1===i0?Q.NONE:Q.BROWSER_DEFAULT_WEBGL;Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,w.flipY),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),Q.pixelStorei(Q.UNPACK_ALIGNMENT,w.unpackAlignment),Q.pixelStorei(Q.UNPACK_COLORSPACE_CONVERSION_WEBGL,K1);let r1=w.isCompressedTexture||w.image[0].isCompressedTexture,I0=w.image[0]&&w.image[0].isDataTexture,E1=[];for(let V0=0;V0<6;V0++){if(!r1&&!I0)E1[V0]=_(w.image[V0],!0,Z.maxCubemapSize);else E1[V0]=I0?w.image[V0].image:w.image[V0];E1[V0]=D1(w,E1[V0])}let J8=E1[0],p1=K.convert(w.format,w.colorSpace),N1=K.convert(w.type),b1=D(w.internalFormat,p1,N1,w.colorSpace),E8=w.isVideoTexture!==!0,i8=O0.__version===void 0||B0===!0,n=C0.dataReady,j0=h(w,J8);s1(Q.TEXTURE_CUBE_MAP,w);let F0;if(r1){if(E8&&i8)J.texStorage2D(Q.TEXTURE_CUBE_MAP,j0,b1,J8.width,J8.height);for(let V0=0;V0<6;V0++){F0=E1[V0].mipmaps;for(let $1=0;$1<F0.length;$1++){let o0=F0[$1];if(w.format!==WQ)if(p1!==null)if(E8){if(n)J.compressedTexSubImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+V0,$1,0,0,o0.width,o0.height,p1,o0.data)}else J.compressedTexImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+V0,$1,b1,o0.width,o0.height,0,o0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(E8){if(n)J.texSubImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+V0,$1,0,0,o0.width,o0.height,p1,N1,o0.data)}else J.texImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+V0,$1,b1,o0.width,o0.height,0,p1,N1,o0.data)}}}else{if(F0=w.mipmaps,E8&&i8){if(F0.length>0)j0++;let V0=x1(E1[0]);J.texStorage2D(Q.TEXTURE_CUBE_MAP,j0,b1,V0.width,V0.height)}for(let V0=0;V0<6;V0++)if(I0){if(E8){if(n)J.texSubImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+V0,0,0,0,E1[V0].width,E1[V0].height,p1,N1,E1[V0].data)}else J.texImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+V0,0,b1,E1[V0].width,E1[V0].height,0,p1,N1,E1[V0].data);for(let $1=0;$1<F0.length;$1++){let n1=F0[$1].image[V0].image;if(E8){if(n)J.texSubImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+V0,$1+1,0,0,n1.width,n1.height,p1,N1,n1.data)}else J.texImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+V0,$1+1,b1,n1.width,n1.height,0,p1,N1,n1.data)}}else{if(E8){if(n)J.texSubImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+V0,0,0,0,p1,N1,E1[V0])}else J.texImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+V0,0,b1,p1,N1,E1[V0]);for(let $1=0;$1<F0.length;$1++){let o0=F0[$1];if(E8){if(n)J.texSubImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+V0,$1+1,0,0,p1,N1,o0.image[V0])}else J.texImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X+V0,$1+1,b1,p1,N1,o0.image[V0])}}}if(M(w))Y(Q.TEXTURE_CUBE_MAP);if(O0.__version=C0.version,w.onUpdate)w.onUpdate(w)}u.__version=w.version}function I1(u,w,e,B0,C0,O0){let v1=K.convert(e.format,e.colorSpace),i0=K.convert(e.type),K1=D(e.internalFormat,v1,i0,e.colorSpace),r1=E.get(w),I0=E.get(e);if(I0.__renderTarget=w,!r1.__hasExternalTextures){let E1=Math.max(1,w.width>>O0),J8=Math.max(1,w.height>>O0);if(C0===Q.TEXTURE_3D||C0===Q.TEXTURE_2D_ARRAY)J.texImage3D(C0,O0,K1,E1,J8,w.depth,0,v1,i0,null);else J.texImage2D(C0,O0,K1,E1,J8,0,v1,i0,null)}if(J.bindFramebuffer(Q.FRAMEBUFFER,u),Q1(w))W.framebufferTexture2DMultisampleEXT(Q.FRAMEBUFFER,B0,C0,I0.__webglTexture,0,U8(w));else if(C0===Q.TEXTURE_2D||C0>=Q.TEXTURE_CUBE_MAP_POSITIVE_X&&C0<=Q.TEXTURE_CUBE_MAP_NEGATIVE_Z)Q.framebufferTexture2D(Q.FRAMEBUFFER,B0,C0,I0.__webglTexture,O0);J.bindFramebuffer(Q.FRAMEBUFFER,null)}function t0(u,w,e){if(Q.bindRenderbuffer(Q.RENDERBUFFER,u),w.depthBuffer){let B0=w.depthTexture,C0=B0&&B0.isDepthTexture?B0.type:null,O0=z(w.stencilBuffer,C0),v1=w.stencilBuffer?Q.DEPTH_STENCIL_ATTACHMENT:Q.DEPTH_ATTACHMENT,i0=U8(w);if(Q1(w))W.renderbufferStorageMultisampleEXT(Q.RENDERBUFFER,i0,O0,w.width,w.height);else if(e)Q.renderbufferStorageMultisample(Q.RENDERBUFFER,i0,O0,w.width,w.height);else Q.renderbufferStorage(Q.RENDERBUFFER,O0,w.width,w.height);Q.framebufferRenderbuffer(Q.FRAMEBUFFER,v1,Q.RENDERBUFFER,u)}else{let B0=w.textures;for(let C0=0;C0<B0.length;C0++){let O0=B0[C0],v1=K.convert(O0.format,O0.colorSpace),i0=K.convert(O0.type),K1=D(O0.internalFormat,v1,i0,O0.colorSpace),r1=U8(w);if(e&&Q1(w)===!1)Q.renderbufferStorageMultisample(Q.RENDERBUFFER,r1,K1,w.width,w.height);else if(Q1(w))W.renderbufferStorageMultisampleEXT(Q.RENDERBUFFER,r1,K1,w.width,w.height);else Q.renderbufferStorage(Q.RENDERBUFFER,K1,w.width,w.height)}}Q.bindRenderbuffer(Q.RENDERBUFFER,null)}function L1(u,w){if(w&&w.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(J.bindFramebuffer(Q.FRAMEBUFFER,u),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let B0=E.get(w.depthTexture);if(B0.__renderTarget=w,!B0.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0;_0(w.depthTexture,0);let C0=B0.__webglTexture,O0=U8(w);if(w.depthTexture.format===j5)if(Q1(w))W.framebufferTexture2DMultisampleEXT(Q.FRAMEBUFFER,Q.DEPTH_ATTACHMENT,Q.TEXTURE_2D,C0,0,O0);else Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.DEPTH_ATTACHMENT,Q.TEXTURE_2D,C0,0);else if(w.depthTexture.format===EU)if(Q1(w))W.framebufferTexture2DMultisampleEXT(Q.FRAMEBUFFER,Q.DEPTH_STENCIL_ATTACHMENT,Q.TEXTURE_2D,C0,0,O0);else Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.DEPTH_STENCIL_ATTACHMENT,Q.TEXTURE_2D,C0,0);else throw Error("Unknown depthTexture format")}function v8(u){let w=E.get(u),e=u.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==u.depthTexture){let B0=u.depthTexture;if(w.__depthDisposeCallback)w.__depthDisposeCallback();if(B0){let C0=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,B0.removeEventListener("dispose",C0)};B0.addEventListener("dispose",C0),w.__depthDisposeCallback=C0}w.__boundDepthTexture=B0}if(u.depthTexture&&!w.__autoAllocateDepthBuffer){if(e)throw Error("target.depthTexture not supported in Cube render targets");L1(w.__webglFramebuffer,u)}else if(e){w.__webglDepthbuffer=[];for(let B0=0;B0<6;B0++)if(J.bindFramebuffer(Q.FRAMEBUFFER,w.__webglFramebuffer[B0]),w.__webglDepthbuffer[B0]===void 0)w.__webglDepthbuffer[B0]=Q.createRenderbuffer(),t0(w.__webglDepthbuffer[B0],u,!1);else{let C0=u.stencilBuffer?Q.DEPTH_STENCIL_ATTACHMENT:Q.DEPTH_ATTACHMENT,O0=w.__webglDepthbuffer[B0];Q.bindRenderbuffer(Q.RENDERBUFFER,O0),Q.framebufferRenderbuffer(Q.FRAMEBUFFER,C0,Q.RENDERBUFFER,O0)}}else if(J.bindFramebuffer(Q.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=Q.createRenderbuffer(),t0(w.__webglDepthbuffer,u,!1);else{let B0=u.stencilBuffer?Q.DEPTH_STENCIL_ATTACHMENT:Q.DEPTH_ATTACHMENT,C0=w.__webglDepthbuffer;Q.bindRenderbuffer(Q.RENDERBUFFER,C0),Q.framebufferRenderbuffer(Q.FRAMEBUFFER,B0,Q.RENDERBUFFER,C0)}J.bindFramebuffer(Q.FRAMEBUFFER,null)}function $8(u,w,e){let B0=E.get(u);if(w!==void 0)I1(B0.__webglFramebuffer,u,u.texture,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,0);if(e!==void 0)v8(u)}function _8(u){let w=u.texture,e=E.get(u),B0=E.get(w);u.addEventListener("dispose",j);let C0=u.textures,O0=u.isWebGLCubeRenderTarget===!0,v1=C0.length>1;if(!v1){if(B0.__webglTexture===void 0)B0.__webglTexture=Q.createTexture();B0.__version=w.version,U.memory.textures++}if(O0){e.__webglFramebuffer=[];for(let i0=0;i0<6;i0++)if(w.mipmaps&&w.mipmaps.length>0){e.__webglFramebuffer[i0]=[];for(let K1=0;K1<w.mipmaps.length;K1++)e.__webglFramebuffer[i0][K1]=Q.createFramebuffer()}else e.__webglFramebuffer[i0]=Q.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){e.__webglFramebuffer=[];for(let i0=0;i0<w.mipmaps.length;i0++)e.__webglFramebuffer[i0]=Q.createFramebuffer()}else e.__webglFramebuffer=Q.createFramebuffer();if(v1)for(let i0=0,K1=C0.length;i0<K1;i0++){let r1=E.get(C0[i0]);if(r1.__webglTexture===void 0)r1.__webglTexture=Q.createTexture(),U.memory.textures++}if(u.samples>0&&Q1(u)===!1){e.__webglMultisampledFramebuffer=Q.createFramebuffer(),e.__webglColorRenderbuffer=[],J.bindFramebuffer(Q.FRAMEBUFFER,e.__webglMultisampledFramebuffer);for(let i0=0;i0<C0.length;i0++){let K1=C0[i0];e.__webglColorRenderbuffer[i0]=Q.createRenderbuffer(),Q.bindRenderbuffer(Q.RENDERBUFFER,e.__webglColorRenderbuffer[i0]);let r1=K.convert(K1.format,K1.colorSpace),I0=K.convert(K1.type),E1=D(K1.internalFormat,r1,I0,K1.colorSpace,u.isXRRenderTarget===!0),J8=U8(u);Q.renderbufferStorageMultisample(Q.RENDERBUFFER,J8,E1,u.width,u.height),Q.framebufferRenderbuffer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+i0,Q.RENDERBUFFER,e.__webglColorRenderbuffer[i0])}if(Q.bindRenderbuffer(Q.RENDERBUFFER,null),u.depthBuffer)e.__webglDepthRenderbuffer=Q.createRenderbuffer(),t0(e.__webglDepthRenderbuffer,u,!0);J.bindFramebuffer(Q.FRAMEBUFFER,null)}}if(O0){J.bindTexture(Q.TEXTURE_CUBE_MAP,B0.__webglTexture),s1(Q.TEXTURE_CUBE_MAP,w);for(let i0=0;i0<6;i0++)if(w.mipmaps&&w.mipmaps.length>0)for(let K1=0;K1<w.mipmaps.length;K1++)I1(e.__webglFramebuffer[i0][K1],u,w,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+i0,K1);else I1(e.__webglFramebuffer[i0],u,w,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+i0,0);if(M(w))Y(Q.TEXTURE_CUBE_MAP);J.unbindTexture()}else if(v1){for(let i0=0,K1=C0.length;i0<K1;i0++){let r1=C0[i0],I0=E.get(r1);if(J.bindTexture(Q.TEXTURE_2D,I0.__webglTexture),s1(Q.TEXTURE_2D,r1),I1(e.__webglFramebuffer,u,r1,Q.COLOR_ATTACHMENT0+i0,Q.TEXTURE_2D,0),M(r1))Y(Q.TEXTURE_2D)}J.unbindTexture()}else{let i0=Q.TEXTURE_2D;if(u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)i0=u.isWebGL3DRenderTarget?Q.TEXTURE_3D:Q.TEXTURE_2D_ARRAY;if(J.bindTexture(i0,B0.__webglTexture),s1(i0,w),w.mipmaps&&w.mipmaps.length>0)for(let K1=0;K1<w.mipmaps.length;K1++)I1(e.__webglFramebuffer[K1],u,w,Q.COLOR_ATTACHMENT0,i0,K1);else I1(e.__webglFramebuffer,u,w,Q.COLOR_ATTACHMENT0,i0,0);if(M(w))Y(i0);J.unbindTexture()}if(u.depthBuffer)v8(u)}function h6(u){let w=u.textures;for(let e=0,B0=w.length;e<B0;e++){let C0=w[e];if(M(C0)){let O0=F(u),v1=E.get(C0).__webglTexture;J.bindTexture(O0,v1),Y(O0),J.unbindTexture()}}}let d=[],u6=[];function w8(u){if(u.samples>0){if(Q1(u)===!1){let{textures:w,width:e,height:B0}=u,C0=Q.COLOR_BUFFER_BIT,O0=u.stencilBuffer?Q.DEPTH_STENCIL_ATTACHMENT:Q.DEPTH_ATTACHMENT,v1=E.get(u),i0=w.length>1;if(i0)for(let K1=0;K1<w.length;K1++)J.bindFramebuffer(Q.FRAMEBUFFER,v1.__webglMultisampledFramebuffer),Q.framebufferRenderbuffer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+K1,Q.RENDERBUFFER,null),J.bindFramebuffer(Q.FRAMEBUFFER,v1.__webglFramebuffer),Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0+K1,Q.TEXTURE_2D,null,0);J.bindFramebuffer(Q.READ_FRAMEBUFFER,v1.__webglMultisampledFramebuffer),J.bindFramebuffer(Q.DRAW_FRAMEBUFFER,v1.__webglFramebuffer);for(let K1=0;K1<w.length;K1++){if(u.resolveDepthBuffer){if(u.depthBuffer)C0|=Q.DEPTH_BUFFER_BIT;if(u.stencilBuffer&&u.resolveStencilBuffer)C0|=Q.STENCIL_BUFFER_BIT}if(i0){Q.framebufferRenderbuffer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.RENDERBUFFER,v1.__webglColorRenderbuffer[K1]);let r1=E.get(w[K1]).__webglTexture;Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,r1,0)}if(Q.blitFramebuffer(0,0,e,B0,0,0,e,B0,C0,Q.NEAREST),H===!0){if(d.length=0,u6.length=0,d.push(Q.COLOR_ATTACHMENT0+K1),u.depthBuffer&&u.resolveDepthBuffer===!1)d.push(O0),u6.push(O0),Q.invalidateFramebuffer(Q.DRAW_FRAMEBUFFER,u6);Q.invalidateFramebuffer(Q.READ_FRAMEBUFFER,d)}}if(J.bindFramebuffer(Q.READ_FRAMEBUFFER,null),J.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null),i0)for(let K1=0;K1<w.length;K1++){J.bindFramebuffer(Q.FRAMEBUFFER,v1.__webglMultisampledFramebuffer),Q.framebufferRenderbuffer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+K1,Q.RENDERBUFFER,v1.__webglColorRenderbuffer[K1]);let r1=E.get(w[K1]).__webglTexture;J.bindFramebuffer(Q.FRAMEBUFFER,v1.__webglFramebuffer),Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0+K1,Q.TEXTURE_2D,r1,0)}J.bindFramebuffer(Q.DRAW_FRAMEBUFFER,v1.__webglMultisampledFramebuffer)}else if(u.depthBuffer&&u.resolveDepthBuffer===!1&&H){let w=u.stencilBuffer?Q.DEPTH_STENCIL_ATTACHMENT:Q.DEPTH_ATTACHMENT;Q.invalidateFramebuffer(Q.DRAW_FRAMEBUFFER,[w])}}}function U8(u){return Math.min(Z.maxSamples,u.samples)}function Q1(u){let w=E.get(u);return u.samples>0&&$.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function A8(u){let w=U.render.frame;if(N.get(u)!==w)N.set(u,w),u.update()}function D1(u,w){let{colorSpace:e,format:B0,type:C0}=u;if(u.isCompressedTexture===!0||u.isVideoTexture===!0)return w;if(e!==KU&&e!==BJ)if(f8.getTransfer(e)===Z6){if(B0!==WQ||C0!==A$)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",e);return w}function x1(u){if(typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement)X.width=u.naturalWidth||u.width,X.height=u.naturalHeight||u.height;else if(typeof VideoFrame<"u"&&u instanceof VideoFrame)X.width=u.displayWidth,X.height=u.displayHeight;else X.width=u.width,X.height=u.height;return X}this.allocateTextureUnit=K0,this.resetTextureUnits=Z0,this.setTexture2D=_0,this.setTexture2DArray=Y0,this.setTexture3D=S0,this.setTextureCube=H0,this.rebindTextures=$8,this.setupRenderTarget=_8,this.updateRenderTargetMipmap=h6,this.updateMultisampleRenderTarget=w8,this.setupDepthRenderbuffer=v8,this.setupFrameBufferTexture=I1,this.useMultisampledRTT=Q1}function JA(Q,$){function J(E,Z=BJ){let K,U=f8.getTransfer(Z);if(E===A$)return Q.UNSIGNED_BYTE;if(E===$O)return Q.UNSIGNED_SHORT_4_4_4_4;if(E===JO)return Q.UNSIGNED_SHORT_5_5_5_1;if(E===J_)return Q.UNSIGNED_INT_5_9_9_9_REV;if(E===Q_)return Q.BYTE;if(E===$_)return Q.SHORT;if(E===JU)return Q.UNSIGNED_SHORT;if(E===QO)return Q.INT;if(E===$Z)return Q.UNSIGNED_INT;if(E===P$)return Q.FLOAT;if(E===_J)return Q.HALF_FLOAT;if(E===E_)return Q.ALPHA;if(E===Z_)return Q.RGB;if(E===WQ)return Q.RGBA;if(E===K_)return Q.LUMINANCE;if(E===U_)return Q.LUMINANCE_ALPHA;if(E===j5)return Q.DEPTH_COMPONENT;if(E===EU)return Q.DEPTH_STENCIL;if(E===W_)return Q.RED;if(E===EO)return Q.RED_INTEGER;if(E===H_)return Q.RG;if(E===ZO)return Q.RG_INTEGER;if(E===KO)return Q.RGBA_INTEGER;if(E===y5||E===h5||E===u5||E===x5)if(U===Z6)if(K=$.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if(E===y5)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(E===h5)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(E===u5)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(E===x5)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=$.get("WEBGL_compressed_texture_s3tc"),K!==null){if(E===y5)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if(E===h5)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(E===u5)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(E===x5)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(E===UO||E===WO||E===HO||E===XO)if(K=$.get("WEBGL_compressed_texture_pvrtc"),K!==null){if(E===UO)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(E===WO)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(E===HO)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(E===XO)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(E===NO||E===YO||E===GO)if(K=$.get("WEBGL_compressed_texture_etc"),K!==null){if(E===NO||E===YO)return U===Z6?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if(E===GO)return U===Z6?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(E===OO||E===kO||E===qO||E===DO||E===MO||E===FO||E===VO||E===_O||E===BO||E===CO||E===LO||E===RO||E===zO||E===IO)if(K=$.get("WEBGL_compressed_texture_astc"),K!==null){if(E===OO)return U===Z6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if(E===kO)return U===Z6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if(E===qO)return U===Z6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if(E===DO)return U===Z6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if(E===MO)return U===Z6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if(E===FO)return U===Z6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if(E===VO)return U===Z6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if(E===_O)return U===Z6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if(E===BO)return U===Z6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if(E===CO)return U===Z6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if(E===LO)return U===Z6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if(E===RO)return U===Z6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if(E===zO)return U===Z6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if(E===IO)return U===Z6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(E===l5||E===wO||E===AO)if(K=$.get("EXT_texture_compression_bptc"),K!==null){if(E===l5)return U===Z6?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(E===wO)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(E===AO)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(E===X_||E===PO||E===SO||E===TO)if(K=$.get("EXT_texture_compression_rgtc"),K!==null){if(E===l5)return K.COMPRESSED_RED_RGTC1_EXT;if(E===PO)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(E===SO)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if(E===TO)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(E===JZ)return Q.UNSIGNED_INT_24_8;return Q[E]!==void 0?Q[E]:null}return{convert:J}}var EA={type:"move"};class YX{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new O6,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new O6,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new O6,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T;return this._grip}dispatchEvent(Q){if(this._targetRay!==null)this._targetRay.dispatchEvent(Q);if(this._grip!==null)this._grip.dispatchEvent(Q);if(this._hand!==null)this._hand.dispatchEvent(Q);return this}connect(Q){if(Q&&Q.hand){let $=this._hand;if($)for(let J of Q.hand.values())this._getHandJoint($,J)}return this.dispatchEvent({type:"connected",data:Q}),this}disconnect(Q){if(this.dispatchEvent({type:"disconnected",data:Q}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(Q,$,J){let E=null,Z=null,K=null,U=this._targetRay,W=this._grip,H=this._hand;if(Q&&$.session.visibilityState!=="visible-blurred"){if(H&&Q.hand){K=!0;for(let V of Q.hand.values()){let _=$.getJointPose(V,J),M=this._getHandJoint(H,V);if(_!==null)M.matrix.fromArray(_.transform.matrix),M.matrix.decompose(M.position,M.rotation,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=_.radius;M.visible=_!==null}let X=H.joints["index-finger-tip"],N=H.joints["thumb-tip"],O=X.position.distanceTo(N.position),G=0.02,q=0.005;if(H.inputState.pinching&&O>G+q)H.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:Q.handedness,target:this});else if(!H.inputState.pinching&&O<=G-q)H.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:Q.handedness,target:this})}else if(W!==null&&Q.gripSpace){if(Z=$.getPose(Q.gripSpace,J),Z!==null){if(W.matrix.fromArray(Z.transform.matrix),W.matrix.decompose(W.position,W.rotation,W.scale),W.matrixWorldNeedsUpdate=!0,Z.linearVelocity)W.hasLinearVelocity=!0,W.linearVelocity.copy(Z.linearVelocity);else W.hasLinearVelocity=!1;if(Z.angularVelocity)W.hasAngularVelocity=!0,W.angularVelocity.copy(Z.angularVelocity);else W.hasAngularVelocity=!1}}if(U!==null){if(E=$.getPose(Q.targetRaySpace,J),E===null&&Z!==null)E=Z;if(E!==null){if(U.matrix.fromArray(E.transform.matrix),U.matrix.decompose(U.position,U.rotation,U.scale),U.matrixWorldNeedsUpdate=!0,E.linearVelocity)U.hasLinearVelocity=!0,U.linearVelocity.copy(E.linearVelocity);else U.hasLinearVelocity=!1;if(E.angularVelocity)U.hasAngularVelocity=!0,U.angularVelocity.copy(E.angularVelocity);else U.hasAngularVelocity=!1;this.dispatchEvent(EA)}}}if(U!==null)U.visible=E!==null;if(W!==null)W.visible=Z!==null;if(H!==null)H.visible=K!==null;return this}_getHandJoint(Q,$){if(Q.joints[$.jointName]===void 0){let J=new O6;J.matrixAutoUpdate=!1,J.visible=!1,Q.joints[$.jointName]=J,Q.add(J)}return Q.joints[$.jointName]}}var ZA=`
void main() {

      gl_Position = vec4( position, 1.0 );

}`,KA=`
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

}`;class OB{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(Q,$,J){if(this.texture===null){let E=new H9,Z=Q.properties.get(E);if(Z.__webglTexture=$.texture,$.depthNear!=J.depthNear||$.depthFar!=J.depthFar)this.depthNear=$.depthNear,this.depthFar=$.depthFar;this.texture=E}}getMesh(Q){if(this.texture!==null){if(this.mesh===null){let $=Q.cameras[0].viewport,J=new d9({vertexShader:ZA,fragmentShader:KA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:$.z},depthHeight:{value:$.w}}});this.mesh=new V1(new g7(20,20),J)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kB extends S${constructor(Q,$){super();let J=this,E=null,Z=1,K=null,U="local-floor",W=1,H=null,X=null,N=null,O=null,G=null,q=null,V=new OB,_=$.getContextAttributes(),M=null,Y=null,F=[],D=[],z=new d0,h=null,v=new V9;v.viewport=new g8;let j=new V9;j.viewport=new g8;let p=[v,j],A=new Hk,P=null,b=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q0){let T0=F[q0];if(T0===void 0)T0=new YX,F[q0]=T0;return T0.getTargetRaySpace()},this.getControllerGrip=function(q0){let T0=F[q0];if(T0===void 0)T0=new YX,F[q0]=T0;return T0.getGripSpace()},this.getHand=function(q0){let T0=F[q0];if(T0===void 0)T0=new YX,F[q0]=T0;return T0.getHandSpace()};function Z0(q0){let T0=D.indexOf(q0.inputSource);if(T0===-1)return;let C1=F[T0];if(C1!==void 0)C1.update(q0.inputSource,q0.frame,H||K),C1.dispatchEvent({type:q0.type,data:q0.inputSource})}function K0(){E.removeEventListener("select",Z0),E.removeEventListener("selectstart",Z0),E.removeEventListener("selectend",Z0),E.removeEventListener("squeeze",Z0),E.removeEventListener("squeezestart",Z0),E.removeEventListener("squeezeend",Z0),E.removeEventListener("end",K0),E.removeEventListener("inputsourceschange",J0);for(let q0=0;q0<F.length;q0++){let T0=D[q0];if(T0===null)continue;D[q0]=null,F[q0].disconnect(T0)}P=null,b=null,V.reset(),Q.setRenderTarget(M),G=null,O=null,N=null,E=null,Y=null,s1.stop(),J.isPresenting=!1,Q.setPixelRatio(h),Q.setSize(z.width,z.height,!1),J.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q0){if(Z=q0,J.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q0){if(U=q0,J.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return H||K},this.setReferenceSpace=function(q0){H=q0},this.getBaseLayer=function(){return O!==null?O:G},this.getBinding=function(){return N},this.getFrame=function(){return q},this.getSession=function(){return E},this.setSession=async function(q0){if(E=q0,E!==null){if(M=Q.getRenderTarget(),E.addEventListener("select",Z0),E.addEventListener("selectstart",Z0),E.addEventListener("selectend",Z0),E.addEventListener("squeeze",Z0),E.addEventListener("squeezestart",Z0),E.addEventListener("squeezeend",Z0),E.addEventListener("end",K0),E.addEventListener("inputsourceschange",J0),_.xrCompatible!==!0)await $.makeXRCompatible();if(h=Q.getPixelRatio(),Q.getSize(z),E.renderState.layers===void 0){let T0={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:Z};G=new XRWebGLLayer(E,$,T0),E.updateRenderState({baseLayer:G}),Q.setPixelRatio(1),Q.setSize(G.framebufferWidth,G.framebufferHeight,!1),Y=new l7(G.framebufferWidth,G.framebufferHeight,{format:WQ,type:A$,colorSpace:Q.outputColorSpace,stencilBuffer:_.stencil})}else{let T0=null,C1=null,I1=null;if(_.depth)I1=_.stencil?$.DEPTH24_STENCIL8:$.DEPTH_COMPONENT24,T0=_.stencil?EU:j5,C1=_.stencil?JZ:$Z;let t0={colorFormat:$.RGBA8,depthFormat:I1,scaleFactor:Z};N=new XRWebGLBinding(E,$),O=N.createProjectionLayer(t0),E.updateRenderState({layers:[O]}),Q.setPixelRatio(1),Q.setSize(O.textureWidth,O.textureHeight,!1),Y=new l7(O.textureWidth,O.textureHeight,{format:WQ,type:A$,depthTexture:new s5(O.textureWidth,O.textureHeight,C1,void 0,void 0,void 0,void 0,void 0,void 0,T0),stencilBuffer:_.stencil,colorSpace:Q.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:O.ignoreDepthValues===!1})}Y.isXRRenderTarget=!0,this.setFoveation(W),H=null,K=await E.requestReferenceSpace(U),s1.setContext(E),s1.start(),J.isPresenting=!0,J.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(E!==null)return E.environmentBlendMode},this.getDepthTexture=function(){return V.getDepthTexture()};function J0(q0){for(let T0=0;T0<q0.removed.length;T0++){let C1=q0.removed[T0],I1=D.indexOf(C1);if(I1>=0)D[I1]=null,F[I1].disconnect(C1)}for(let T0=0;T0<q0.added.length;T0++){let C1=q0.added[T0],I1=D.indexOf(C1);if(I1===-1){for(let L1=0;L1<F.length;L1++)if(L1>=D.length){D.push(C1),I1=L1;break}else if(D[L1]===null){D[L1]=C1,I1=L1;break}if(I1===-1)break}let t0=F[I1];if(t0)t0.connect(C1)}}let _0=new T,Y0=new T;function S0(q0,T0,C1){_0.setFromMatrixPosition(T0.matrixWorld),Y0.setFromMatrixPosition(C1.matrixWorld);let I1=_0.distanceTo(Y0),t0=T0.projectionMatrix.elements,L1=C1.projectionMatrix.elements,v8=t0[14]/(t0[10]-1),$8=t0[14]/(t0[10]+1),_8=(t0[9]+1)/t0[5],h6=(t0[9]-1)/t0[5],d=(t0[8]-1)/t0[0],u6=(L1[8]+1)/L1[0],w8=v8*d,U8=v8*u6,Q1=I1/(-d+u6),A8=Q1*-d;if(T0.matrixWorld.decompose(q0.position,q0.quaternion,q0.scale),q0.translateX(A8),q0.translateZ(Q1),q0.matrixWorld.compose(q0.position,q0.quaternion,q0.scale),q0.matrixWorldInverse.copy(q0.matrixWorld).invert(),t0[10]===-1)q0.projectionMatrix.copy(T0.projectionMatrix),q0.projectionMatrixInverse.copy(T0.projectionMatrixInverse);else{let D1=v8+Q1,x1=$8+Q1,u=w8-A8,w=U8+(I1-A8),e=_8*$8/x1*D1,B0=h6*$8/x1*D1;q0.projectionMatrix.makePerspective(u,w,e,B0,D1,x1),q0.projectionMatrixInverse.copy(q0.projectionMatrix).invert()}}function H0(q0,T0){if(T0===null)q0.matrixWorld.copy(q0.matrix);else q0.matrixWorld.multiplyMatrices(T0.matrixWorld,q0.matrix);q0.matrixWorldInverse.copy(q0.matrixWorld).invert()}this.updateCamera=function(q0){if(E===null)return;let{near:T0,far:C1}=q0;if(V.texture!==null){if(V.depthNear>0)T0=V.depthNear;if(V.depthFar>0)C1=V.depthFar}if(A.near=j.near=v.near=T0,A.far=j.far=v.far=C1,P!==A.near||b!==A.far)E.updateRenderState({depthNear:A.near,depthFar:A.far}),P=A.near,b=A.far;v.layers.mask=q0.layers.mask|2,j.layers.mask=q0.layers.mask|4,A.layers.mask=v.layers.mask|j.layers.mask;let I1=q0.parent,t0=A.cameras;H0(A,I1);for(let L1=0;L1<t0.length;L1++)H0(t0[L1],I1);if(t0.length===2)S0(A,v,j);else A.projectionMatrix.copy(v.projectionMatrix);e0(q0,A,I1)};function e0(q0,T0,C1){if(C1===null)q0.matrix.copy(T0.matrixWorld);else q0.matrix.copy(C1.matrixWorld),q0.matrix.invert(),q0.matrix.multiply(T0.matrixWorld);if(q0.matrix.decompose(q0.position,q0.quaternion,q0.scale),q0.updateMatrixWorld(!0),q0.projectionMatrix.copy(T0.projectionMatrix),q0.projectionMatrixInverse.copy(T0.projectionMatrixInverse),q0.isPerspectiveCamera)q0.fov=_5*2*Math.atan(1/q0.projectionMatrix.elements[5]),q0.zoom=1}this.getCamera=function(){return A},this.getFoveation=function(){if(O===null&&G===null)return;return W},this.setFoveation=function(q0){if(W=q0,O!==null)O.fixedFoveation=q0;if(G!==null&&G.fixedFoveation!==void 0)G.fixedFoveation=q0},this.hasDepthSensing=function(){return V.texture!==null},this.getDepthSensingMesh=function(){return V.getMesh(A)};let J1=null;function d1(q0,T0){if(X=T0.getViewerPose(H||K),q=T0,X!==null){let C1=X.views;if(G!==null)Q.setRenderTargetFramebuffer(Y,G.framebuffer),Q.setRenderTarget(Y);let I1=!1;if(C1.length!==A.cameras.length)A.cameras.length=0,I1=!0;for(let L1=0;L1<C1.length;L1++){let v8=C1[L1],$8=null;if(G!==null)$8=G.getViewport(v8);else{let h6=N.getViewSubImage(O,v8);if($8=h6.viewport,L1===0)Q.setRenderTargetTextures(Y,h6.colorTexture,O.ignoreDepthValues?void 0:h6.depthStencilTexture),Q.setRenderTarget(Y)}let _8=p[L1];if(_8===void 0)_8=new V9,_8.layers.enable(L1),_8.viewport=new g8,p[L1]=_8;if(_8.matrix.fromArray(v8.transform.matrix),_8.matrix.decompose(_8.position,_8.quaternion,_8.scale),_8.projectionMatrix.fromArray(v8.projectionMatrix),_8.projectionMatrixInverse.copy(_8.projectionMatrix).invert(),_8.viewport.set($8.x,$8.y,$8.width,$8.height),L1===0)A.matrix.copy(_8.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale);if(I1===!0)A.cameras.push(_8)}let t0=E.enabledFeatures;if(t0&&t0.includes("depth-sensing")){let L1=N.getDepthInformation(C1[0]);if(L1&&L1.isValid&&L1.texture)V.init(Q,L1,E.renderState)}}for(let C1=0;C1<F.length;C1++){let I1=D[C1],t0=F[C1];if(I1!==null&&t0!==void 0)t0.update(I1,T0,H||K)}if(J1)J1(q0,T0);if(T0.detectedPlanes)J.dispatchEvent({type:"planesdetected",data:T0});q=null}let s1=new EB;s1.setAnimationLoop(d1),this.setAnimationLoop=function(q0){J1=q0},this.dispose=function(){}}}var wJ=new f9,UA=new I8;function WA(Q,$){function J(M,Y){if(M.matrixAutoUpdate===!0)M.updateMatrix();Y.value.copy(M.matrix)}function E(M,Y){if(Y.color.getRGB(M.fogColor.value,lO(Q)),Y.isFog)M.fogNear.value=Y.near,M.fogFar.value=Y.far;else if(Y.isFogExp2)M.fogDensity.value=Y.density}function Z(M,Y,F,D,z){if(Y.isMeshBasicMaterial)K(M,Y);else if(Y.isMeshLambertMaterial)K(M,Y);else if(Y.isMeshToonMaterial)K(M,Y),O(M,Y);else if(Y.isMeshPhongMaterial)K(M,Y),N(M,Y);else if(Y.isMeshStandardMaterial){if(K(M,Y),G(M,Y),Y.isMeshPhysicalMaterial)q(M,Y,z)}else if(Y.isMeshMatcapMaterial)K(M,Y),V(M,Y);else if(Y.isMeshDepthMaterial)K(M,Y);else if(Y.isMeshDistanceMaterial)K(M,Y),_(M,Y);else if(Y.isMeshNormalMaterial)K(M,Y);else if(Y.isLineBasicMaterial){if(U(M,Y),Y.isLineDashedMaterial)W(M,Y)}else if(Y.isPointsMaterial)H(M,Y,F,D);else if(Y.isSpriteMaterial)X(M,Y);else if(Y.isShadowMaterial)M.color.value.copy(Y.color),M.opacity.value=Y.opacity;else if(Y.isShaderMaterial)Y.uniformsNeedUpdate=!1}function K(M,Y){if(M.opacity.value=Y.opacity,Y.color)M.diffuse.value.copy(Y.color);if(Y.emissive)M.emissive.value.copy(Y.emissive).multiplyScalar(Y.emissiveIntensity);if(Y.map)M.map.value=Y.map,J(Y.map,M.mapTransform);if(Y.alphaMap)M.alphaMap.value=Y.alphaMap,J(Y.alphaMap,M.alphaMapTransform);if(Y.bumpMap){if(M.bumpMap.value=Y.bumpMap,J(Y.bumpMap,M.bumpMapTransform),M.bumpScale.value=Y.bumpScale,Y.side===v9)M.bumpScale.value*=-1}if(Y.normalMap){if(M.normalMap.value=Y.normalMap,J(Y.normalMap,M.normalMapTransform),M.normalScale.value.copy(Y.normalScale),Y.side===v9)M.normalScale.value.negate()}if(Y.displacementMap)M.displacementMap.value=Y.displacementMap,J(Y.displacementMap,M.displacementMapTransform),M.displacementScale.value=Y.displacementScale,M.displacementBias.value=Y.displacementBias;if(Y.emissiveMap)M.emissiveMap.value=Y.emissiveMap,J(Y.emissiveMap,M.emissiveMapTransform);if(Y.specularMap)M.specularMap.value=Y.specularMap,J(Y.specularMap,M.specularMapTransform);if(Y.alphaTest>0)M.alphaTest.value=Y.alphaTest;let F=$.get(Y),D=F.envMap,z=F.envMapRotation;if(D){if(M.envMap.value=D,wJ.copy(z),wJ.x*=-1,wJ.y*=-1,wJ.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1)wJ.y*=-1,wJ.z*=-1;M.envMapRotation.value.setFromMatrix4(UA.makeRotationFromEuler(wJ)),M.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=Y.reflectivity,M.ior.value=Y.ior,M.refractionRatio.value=Y.refractionRatio}if(Y.lightMap)M.lightMap.value=Y.lightMap,M.lightMapIntensity.value=Y.lightMapIntensity,J(Y.lightMap,M.lightMapTransform);if(Y.aoMap)M.aoMap.value=Y.aoMap,M.aoMapIntensity.value=Y.aoMapIntensity,J(Y.aoMap,M.aoMapTransform)}function U(M,Y){if(M.diffuse.value.copy(Y.color),M.opacity.value=Y.opacity,Y.map)M.map.value=Y.map,J(Y.map,M.mapTransform)}function W(M,Y){M.dashSize.value=Y.dashSize,M.totalSize.value=Y.dashSize+Y.gapSize,M.scale.value=Y.scale}function H(M,Y,F,D){if(M.diffuse.value.copy(Y.color),M.opacity.value=Y.opacity,M.size.value=Y.size*F,M.scale.value=D*0.5,Y.map)M.map.value=Y.map,J(Y.map,M.uvTransform);if(Y.alphaMap)M.alphaMap.value=Y.alphaMap,J(Y.alphaMap,M.alphaMapTransform);if(Y.alphaTest>0)M.alphaTest.value=Y.alphaTest}function X(M,Y){if(M.diffuse.value.copy(Y.color),M.opacity.value=Y.opacity,M.rotation.value=Y.rotation,Y.map)M.map.value=Y.map,J(Y.map,M.mapTransform);if(Y.alphaMap)M.alphaMap.value=Y.alphaMap,J(Y.alphaMap,M.alphaMapTransform);if(Y.alphaTest>0)M.alphaTest.value=Y.alphaTest}function N(M,Y){M.specular.value.copy(Y.specular),M.shininess.value=Math.max(Y.shininess,0.0001)}function O(M,Y){if(Y.gradientMap)M.gradientMap.value=Y.gradientMap}function G(M,Y){if(M.metalness.value=Y.metalness,Y.metalnessMap)M.metalnessMap.value=Y.metalnessMap,J(Y.metalnessMap,M.metalnessMapTransform);if(M.roughness.value=Y.roughness,Y.roughnessMap)M.roughnessMap.value=Y.roughnessMap,J(Y.roughnessMap,M.roughnessMapTransform);if(Y.envMap)M.envMapIntensity.value=Y.envMapIntensity}function q(M,Y,F){if(M.ior.value=Y.ior,Y.sheen>0){if(M.sheenColor.value.copy(Y.sheenColor).multiplyScalar(Y.sheen),M.sheenRoughness.value=Y.sheenRoughness,Y.sheenColorMap)M.sheenColorMap.value=Y.sheenColorMap,J(Y.sheenColorMap,M.sheenColorMapTransform);if(Y.sheenRoughnessMap)M.sheenRoughnessMap.value=Y.sheenRoughnessMap,J(Y.sheenRoughnessMap,M.sheenRoughnessMapTransform)}if(Y.clearcoat>0){if(M.clearcoat.value=Y.clearcoat,M.clearcoatRoughness.value=Y.clearcoatRoughness,Y.clearcoatMap)M.clearcoatMap.value=Y.clearcoatMap,J(Y.clearcoatMap,M.clearcoatMapTransform);if(Y.clearcoatRoughnessMap)M.clearcoatRoughnessMap.value=Y.clearcoatRoughnessMap,J(Y.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform);if(Y.clearcoatNormalMap){if(M.clearcoatNormalMap.value=Y.clearcoatNormalMap,J(Y.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(Y.clearcoatNormalScale),Y.side===v9)M.clearcoatNormalScale.value.negate()}}if(Y.dispersion>0)M.dispersion.value=Y.dispersion;if(Y.iridescence>0){if(M.iridescence.value=Y.iridescence,M.iridescenceIOR.value=Y.iridescenceIOR,M.iridescenceThicknessMinimum.value=Y.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=Y.iridescenceThicknessRange[1],Y.iridescenceMap)M.iridescenceMap.value=Y.iridescenceMap,J(Y.iridescenceMap,M.iridescenceMapTransform);if(Y.iridescenceThicknessMap)M.iridescenceThicknessMap.value=Y.iridescenceThicknessMap,J(Y.iridescenceThicknessMap,M.iridescenceThicknessMapTransform)}if(Y.transmission>0){if(M.transmission.value=Y.transmission,M.transmissionSamplerMap.value=F.texture,M.transmissionSamplerSize.value.set(F.width,F.height),Y.transmissionMap)M.transmissionMap.value=Y.transmissionMap,J(Y.transmissionMap,M.transmissionMapTransform);if(M.thickness.value=Y.thickness,Y.thicknessMap)M.thicknessMap.value=Y.thicknessMap,J(Y.thicknessMap,M.thicknessMapTransform);M.attenuationDistance.value=Y.attenuationDistance,M.attenuationColor.value.copy(Y.attenuationColor)}if(Y.anisotropy>0){if(M.anisotropyVector.value.set(Y.anisotropy*Math.cos(Y.anisotropyRotation),Y.anisotropy*Math.sin(Y.anisotropyRotation)),Y.anisotropyMap)M.anisotropyMap.value=Y.anisotropyMap,J(Y.anisotropyMap,M.anisotropyMapTransform)}if(M.specularIntensity.value=Y.specularIntensity,M.specularColor.value.copy(Y.specularColor),Y.specularColorMap)M.specularColorMap.value=Y.specularColorMap,J(Y.specularColorMap,M.specularColorMapTransform);if(Y.specularIntensityMap)M.specularIntensityMap.value=Y.specularIntensityMap,J(Y.specularIntensityMap,M.specularIntensityMapTransform)}function V(M,Y){if(Y.matcap)M.matcap.value=Y.matcap}function _(M,Y){let F=$.get(Y).light;M.referencePosition.value.setFromMatrixPosition(F.matrixWorld),M.nearDistance.value=F.shadow.camera.near,M.farDistance.value=F.shadow.camera.far}return{refreshFogUniforms:E,refreshMaterialUniforms:Z}}function HA(Q,$,J,E){let Z={},K={},U=[],W=Q.getParameter(Q.MAX_UNIFORM_BUFFER_BINDINGS);function H(F,D){let z=D.program;E.uniformBlockBinding(F,z)}function X(F,D){let z=Z[F.id];if(z===void 0)V(F),z=N(F),Z[F.id]=z,F.addEventListener("dispose",M);let h=D.program;E.updateUBOMapping(F,h);let v=$.render.frame;if(K[F.id]!==v)G(F),K[F.id]=v}function N(F){let D=O();F.__bindingPointIndex=D;let z=Q.createBuffer(),h=F.__size,v=F.usage;return Q.bindBuffer(Q.UNIFORM_BUFFER,z),Q.bufferData(Q.UNIFORM_BUFFER,h,v),Q.bindBuffer(Q.UNIFORM_BUFFER,null),Q.bindBufferBase(Q.UNIFORM_BUFFER,D,z),z}function O(){for(let F=0;F<W;F++)if(U.indexOf(F)===-1)return U.push(F),F;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function G(F){let D=Z[F.id],z=F.uniforms,h=F.__cache;Q.bindBuffer(Q.UNIFORM_BUFFER,D);for(let v=0,j=z.length;v<j;v++){let p=Array.isArray(z[v])?z[v]:[z[v]];for(let A=0,P=p.length;A<P;A++){let b=p[A];if(q(b,v,A,h)===!0){let Z0=b.__offset,K0=Array.isArray(b.value)?b.value:[b.value],J0=0;for(let _0=0;_0<K0.length;_0++){let Y0=K0[_0],S0=_(Y0);if(typeof Y0==="number"||typeof Y0==="boolean")b.__data[0]=Y0,Q.bufferSubData(Q.UNIFORM_BUFFER,Z0+J0,b.__data);else if(Y0.isMatrix3)b.__data[0]=Y0.elements[0],b.__data[1]=Y0.elements[1],b.__data[2]=Y0.elements[2],b.__data[3]=0,b.__data[4]=Y0.elements[3],b.__data[5]=Y0.elements[4],b.__data[6]=Y0.elements[5],b.__data[7]=0,b.__data[8]=Y0.elements[6],b.__data[9]=Y0.elements[7],b.__data[10]=Y0.elements[8],b.__data[11]=0;else Y0.toArray(b.__data,J0),J0+=S0.storage/Float32Array.BYTES_PER_ELEMENT}Q.bufferSubData(Q.UNIFORM_BUFFER,Z0,b.__data)}}}Q.bindBuffer(Q.UNIFORM_BUFFER,null)}function q(F,D,z,h){let v=F.value,j=D+"_"+z;if(h[j]===void 0){if(typeof v==="number"||typeof v==="boolean")h[j]=v;else h[j]=v.clone();return!0}else{let p=h[j];if(typeof v==="number"||typeof v==="boolean"){if(p!==v)return h[j]=v,!0}else if(p.equals(v)===!1)return p.copy(v),!0}return!1}function V(F){let D=F.uniforms,z=0,h=16;for(let j=0,p=D.length;j<p;j++){let A=Array.isArray(D[j])?D[j]:[D[j]];for(let P=0,b=A.length;P<b;P++){let Z0=A[P],K0=Array.isArray(Z0.value)?Z0.value:[Z0.value];for(let J0=0,_0=K0.length;J0<_0;J0++){let Y0=K0[J0],S0=_(Y0),H0=z%h,e0=H0%S0.boundary,J1=H0+e0;if(z+=e0,J1!==0&&h-J1<S0.storage)z+=h-J1;Z0.__data=new Float32Array(S0.storage/Float32Array.BYTES_PER_ELEMENT),Z0.__offset=z,z+=S0.storage}}}let v=z%h;if(v>0)z+=h-v;return F.__size=z,F.__cache={},this}function _(F){let D={boundary:0,storage:0};if(typeof F==="number"||typeof F==="boolean")D.boundary=4,D.storage=4;else if(F.isVector2)D.boundary=8,D.storage=8;else if(F.isVector3||F.isColor)D.boundary=16,D.storage=12;else if(F.isVector4)D.boundary=16,D.storage=16;else if(F.isMatrix3)D.boundary=48,D.storage=48;else if(F.isMatrix4)D.boundary=64,D.storage=64;else if(F.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",F);return D}function M(F){let D=F.target;D.removeEventListener("dispose",M);let z=U.indexOf(D.__bindingPointIndex);U.splice(z,1),Q.deleteBuffer(Z[D.id]),delete Z[D.id],delete K[D.id]}function Y(){for(let F in Z)Q.deleteBuffer(Z[F]);U=[],Z={},K={}}return{bind:H,update:X,dispose:Y}}class Bk{constructor(Q={}){let{canvas:$=__(),context:J=null,depth:E=!0,stencil:Z=!1,alpha:K=!1,antialias:U=!1,premultipliedAlpha:W=!0,preserveDrawingBuffer:H=!1,powerPreference:X="default",failIfMajorPerformanceCaveat:N=!1,reverseDepthBuffer:O=!1}=Q;this.isWebGLRenderer=!0;let G;if(J!==null){if(typeof WebGLRenderingContext<"u"&&J instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");G=J.getContextAttributes().alpha}else G=K;let q=new Uint32Array(4),V=new Int32Array(4),_=null,M=null,Y=[],F=[];this.domElement=$,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=EZ,this.toneMapping=vQ,this.toneMappingExposure=1;let D=this,z=!1,h=0,v=0,j=null,p=-1,A=null,P=new g8,b=new g8,Z0=null,K0=new g0(0),J0=0,_0=$.width,Y0=$.height,S0=1,H0=null,e0=null,J1=new g8(0,0,_0,Y0),d1=new g8(0,0,_0,Y0),s1=!1,q0=new XU,T0=!1,C1=!1,I1=new I8,t0=new I8,L1=new T,v8=new g8,$8={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_8=!1;function h6(){return j===null?S0:1}let d=J;function u6(S,c){return $.getContext(S,c)}try{let S={alpha:!0,depth:E,stencil:Z,antialias:U,premultipliedAlpha:W,preserveDrawingBuffer:H,powerPreference:X,failIfMajorPerformanceCaveat:N};if("setAttribute"in $)$.setAttribute("data-engine",`three.js r${VV}`);if($.addEventListener("webglcontextlost",F0,!1),$.addEventListener("webglcontextrestored",V0,!1),$.addEventListener("webglcontextcreationerror",$1,!1),d===null){if(d=u6("webgl2",S),d===null)if(u6("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let w8,U8,Q1,A8,D1,x1,u,w,e,B0,C0,O0,v1,i0,K1,r1,I0,E1,J8,p1,N1,b1,E8,i8;function n(){if(w8=new z2(d),w8.init(),b1=new JA(d,w8),U8=new V2(d,w8,Q,b1),Q1=new QA(d,w8),U8.reverseDepthBuffer&&O)Q1.buffers.depth.setReversed(!0);A8=new A2(d),D1=new gw,x1=new $A(d,w8,Q1,D1,U8,b1,A8),u=new B2(D),w=new R2(D),e=new yR(d),E8=new M2(d,e),B0=new I2(d,e,A8,E8),C0=new S2(d,B0,e,A8),J8=new P2(d,U8,x1),r1=new _2(D1),O0=new bw(D,u,w,w8,U8,E8,r1),v1=new WA(D,D1),i0=new mw,K1=new sw(w8),E1=new D2(D,u,w,Q1,C0,G,W),I0=new aw(D,C0,U8),i8=new HA(d,A8,U8,Q1),p1=new F2(d,w8,A8),N1=new w2(d,w8,A8),A8.programs=O0.programs,D.capabilities=U8,D.extensions=w8,D.properties=D1,D.renderLists=i0,D.shadowMap=I0,D.state=Q1,D.info=A8}n();let j0=new kB(D,d);this.xr=j0,this.getContext=function(){return d},this.getContextAttributes=function(){return d.getContextAttributes()},this.forceContextLoss=function(){let S=w8.get("WEBGL_lose_context");if(S)S.loseContext()},this.forceContextRestore=function(){let S=w8.get("WEBGL_lose_context");if(S)S.restoreContext()},this.getPixelRatio=function(){return S0},this.setPixelRatio=function(S){if(S===void 0)return;S0=S,this.setSize(_0,Y0,!1)},this.getSize=function(S){return S.set(_0,Y0)},this.setSize=function(S,c,t=!0){if(j0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(_0=S,Y0=c,$.width=Math.floor(S*S0),$.height=Math.floor(c*S0),t===!0)$.style.width=S+"px",$.style.height=c+"px";this.setViewport(0,0,S,c)},this.getDrawingBufferSize=function(S){return S.set(_0*S0,Y0*S0).floor()},this.setDrawingBufferSize=function(S,c,t){_0=S,Y0=c,S0=t,$.width=Math.floor(S*t),$.height=Math.floor(c*t),this.setViewport(0,0,S,c)},this.getCurrentViewport=function(S){return S.copy(P)},this.getViewport=function(S){return S.copy(J1)},this.setViewport=function(S,c,t,$0){if(S.isVector4)J1.set(S.x,S.y,S.z,S.w);else J1.set(S,c,t,$0);Q1.viewport(P.copy(J1).multiplyScalar(S0).round())},this.getScissor=function(S){return S.copy(d1)},this.setScissor=function(S,c,t,$0){if(S.isVector4)d1.set(S.x,S.y,S.z,S.w);else d1.set(S,c,t,$0);Q1.scissor(b.copy(d1).multiplyScalar(S0).round())},this.getScissorTest=function(){return s1},this.setScissorTest=function(S){Q1.setScissorTest(s1=S)},this.setOpaqueSort=function(S){H0=S},this.setTransparentSort=function(S){e0=S},this.getClearColor=function(S){return S.copy(E1.getClearColor())},this.setClearColor=function(){E1.setClearColor.apply(E1,arguments)},this.getClearAlpha=function(){return E1.getClearAlpha()},this.setClearAlpha=function(){E1.setClearAlpha.apply(E1,arguments)},this.clear=function(S=!0,c=!0,t=!0){let $0=0;if(S){let o=!1;if(j!==null){let w0=j.texture.format;o=w0===KO||w0===ZO||w0===EO}if(o){let w0=j.texture.type,c0=w0===A$||w0===$Z||w0===JU||w0===JZ||w0===$O||w0===JO,Z1=E1.getClearColor(),W1=E1.getClearAlpha(),u1=Z1.r,g1=Z1.g,A1=Z1.b;if(c0)q[0]=u1,q[1]=g1,q[2]=A1,q[3]=W1,d.clearBufferuiv(d.COLOR,0,q);else V[0]=u1,V[1]=g1,V[2]=A1,V[3]=W1,d.clearBufferiv(d.COLOR,0,V)}else $0|=d.COLOR_BUFFER_BIT}if(c)$0|=d.DEPTH_BUFFER_BIT;if(t)$0|=d.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);d.clear($0)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){$.removeEventListener("webglcontextlost",F0,!1),$.removeEventListener("webglcontextrestored",V0,!1),$.removeEventListener("webglcontextcreationerror",$1,!1),E1.dispose(),i0.dispose(),K1.dispose(),D1.dispose(),u.dispose(),w.dispose(),C0.dispose(),E8.dispose(),i8.dispose(),O0.dispose(),j0.dispose(),j0.removeEventListener("sessionstart",j1),j0.removeEventListener("sessionend",y9),B9.stop()};function F0(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function V0(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;let S=A8.autoReset,c=I0.enabled,t=I0.autoUpdate,$0=I0.needsUpdate,o=I0.type;n(),A8.autoReset=S,I0.enabled=c,I0.autoUpdate=t,I0.needsUpdate=$0,I0.type=o}function $1(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function o0(S){let c=S.target;c.removeEventListener("dispose",o0),n1(c)}function n1(S){N0(S),D1.remove(S)}function N0(S){let c=D1.get(S).programs;if(c!==void 0){if(c.forEach(function(t){O0.releaseProgram(t)}),S.isShaderMaterial)O0.releaseShaderCache(S)}}this.renderBufferDirect=function(S,c,t,$0,o,w0){if(c===null)c=$8;let c0=o.isMesh&&o.matrixWorld.determinant()<0,Z1=xQ(S,c,t,$0,o);Q1.setMaterial($0,c0);let W1=t.index,u1=1;if($0.wireframe===!0){if(W1=B0.getWireframeAttribute(t),W1===void 0)return;u1=2}let g1=t.drawRange,A1=t.attributes.position,N8=g1.start*u1,w1=(g1.start+g1.count)*u1;if(w0!==null)N8=Math.max(N8,w0.start*u1),w1=Math.min(w1,(w0.start+w0.count)*u1);if(W1!==null)N8=Math.max(N8,0),w1=Math.min(w1,W1.count);else if(A1!==void 0&&A1!==null)N8=Math.max(N8,0),w1=Math.min(w1,A1.count);let q6=w1-N8;if(q6<0||q6===1/0)return;E8.setup(o,$0,Z1,t,W1);let U6,C8=p1;if(W1!==null)U6=e.get(W1),C8=N1,C8.setIndex(U6);if(o.isMesh)if($0.wireframe===!0)Q1.setLineWidth($0.wireframeLinewidth*h6()),C8.setMode(d.LINES);else C8.setMode(d.TRIANGLES);else if(o.isLine){let P1=$0.linewidth;if(P1===void 0)P1=1;if(Q1.setLineWidth(P1*h6()),o.isLineSegments)C8.setMode(d.LINES);else if(o.isLineLoop)C8.setMode(d.LINE_LOOP);else C8.setMode(d.LINE_STRIP)}else if(o.isPoints)C8.setMode(d.POINTS);else if(o.isSprite)C8.setMode(d.TRIANGLES);if(o.isBatchedMesh)if(o._multiDrawInstances!==null)C8.renderMultiDrawInstances(o._multiDrawStarts,o._multiDrawCounts,o._multiDrawCount,o._multiDrawInstances);else if(!w8.get("WEBGL_multi_draw")){let{_multiDrawStarts:P1,_multiDrawCounts:A6,_multiDrawCount:P8}=o,L9=W1?e.get(W1).bytesPerElement:1,n9=D1.get($0).currentProgram.getUniforms();for(let e6=0;e6<P8;e6++)n9.setValue(d,"_gl_DrawID",e6),C8.render(P1[e6]/L9,A6[e6])}else C8.renderMultiDraw(o._multiDrawStarts,o._multiDrawCounts,o._multiDrawCount);else if(o.isInstancedMesh)C8.renderInstances(N8,q6,o.count);else if(t.isInstancedBufferGeometry){let P1=t._maxInstanceCount!==void 0?t._maxInstanceCount:1/0,A6=Math.min(t.instanceCount,P1);C8.renderInstances(N8,q6,A6)}else C8.render(N8,q6)};function F1(S,c,t){if(S.transparent===!0&&S.side===y6&&S.forceSinglePass===!1)S.side=v9,S.needsUpdate=!0,C9(S,c,t),S.side=rE,S.needsUpdate=!0,C9(S,c,t),S.side=y6;else C9(S,c,t)}this.compile=function(S,c,t=null){if(t===null)t=S;if(M=K1.get(t),M.init(c),F.push(M),t.traverseVisible(function(o){if(o.isLight&&o.layers.test(c.layers)){if(M.pushLight(o),o.castShadow)M.pushShadow(o)}}),S!==t)S.traverseVisible(function(o){if(o.isLight&&o.layers.test(c.layers)){if(M.pushLight(o),o.castShadow)M.pushShadow(o)}});M.setupLights();let $0=new Set;return S.traverse(function(o){if(!(o.isMesh||o.isPoints||o.isLine||o.isSprite))return;let w0=o.material;if(w0)if(Array.isArray(w0))for(let c0=0;c0<w0.length;c0++){let Z1=w0[c0];F1(Z1,t,o),$0.add(Z1)}else F1(w0,t,o),$0.add(w0)}),F.pop(),M=null,$0},this.compileAsync=function(S,c,t=null){let $0=this.compile(S,c,t);return new Promise((o)=>{function w0(){if($0.forEach(function(c0){if(D1.get(c0).currentProgram.isReady())$0.delete(c0)}),$0.size===0){o(S);return}setTimeout(w0,10)}if(w8.get("KHR_parallel_shader_compile")!==null)w0();else setTimeout(w0,10)})};let v0=null;function k6(S){if(v0)v0(S)}function j1(){B9.stop()}function y9(){B9.start()}let B9=new EB;if(B9.setAnimationLoop(k6),typeof self<"u")B9.setContext(self);this.setAnimationLoop=function(S){v0=S,j0.setAnimationLoop(S),S===null?B9.stop():B9.start()},j0.addEventListener("sessionstart",j1),j0.addEventListener("sessionend",y9),this.render=function(S,c){if(c!==void 0&&c.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(S.matrixWorldAutoUpdate===!0)S.updateMatrixWorld();if(c.parent===null&&c.matrixWorldAutoUpdate===!0)c.updateMatrixWorld();if(j0.enabled===!0&&j0.isPresenting===!0){if(j0.cameraAutoUpdate===!0)j0.updateCamera(c);c=j0.getCamera()}if(S.isScene===!0)S.onBeforeRender(D,S,c,j);if(M=K1.get(S,F.length),M.init(c),F.push(M),t0.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),q0.setFromProjectionMatrix(t0),C1=this.localClippingEnabled,T0=r1.init(this.clippingPlanes,C1),_=i0.get(S,Y.length),_.init(),Y.push(_),j0.enabled===!0&&j0.isPresenting===!0){let w0=D.xr.getDepthSensingMesh();if(w0!==null)a6(w0,c,-1/0,D.sortObjects)}if(a6(S,c,0,D.sortObjects),_.finish(),D.sortObjects===!0)_.sort(H0,e0);if(_8=j0.enabled===!1||j0.isPresenting===!1||j0.hasDepthSensing()===!1,_8)E1.addToRenderList(_,S);if(this.info.render.frame++,T0===!0)r1.beginShadows();let t=M.state.shadowsArray;if(I0.render(t,S,c),T0===!0)r1.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:$0,transmissive:o}=_;if(M.setupLights(),c.isArrayCamera){let w0=c.cameras;if(o.length>0)for(let c0=0,Z1=w0.length;c0<Z1;c0++){let W1=w0[c0];M8($0,o,S,W1)}if(_8)E1.render(S);for(let c0=0,Z1=w0.length;c0<Z1;c0++){let W1=w0[c0];W7(_,S,W1,W1.viewport)}}else{if(o.length>0)M8($0,o,S,c);if(_8)E1.render(S);W7(_,S,c)}if(j!==null)x1.updateMultisampleRenderTarget(j),x1.updateRenderTargetMipmap(j);if(S.isScene===!0)S.onAfterRender(D,S,c);if(E8.resetDefaultState(),p=-1,A=null,F.pop(),F.length>0){if(M=F[F.length-1],T0===!0)r1.setGlobalState(D.clippingPlanes,M.state.camera)}else M=null;if(Y.pop(),Y.length>0)_=Y[Y.length-1];else _=null};function a6(S,c,t,$0){if(S.visible===!1)return;if(S.layers.test(c.layers)){if(S.isGroup)t=S.renderOrder;else if(S.isLOD){if(S.autoUpdate===!0)S.update(c)}else if(S.isLight){if(M.pushLight(S),S.castShadow)M.pushShadow(S)}else if(S.isSprite){if(!S.frustumCulled||q0.intersectsSprite(S)){if($0)v8.setFromMatrixPosition(S.matrixWorld).applyMatrix4(t0);let c0=C0.update(S),Z1=S.material;if(Z1.visible)_.push(S,c0,Z1,t,v8.z,null)}}else if(S.isMesh||S.isLine||S.isPoints){if(!S.frustumCulled||q0.intersectsObject(S)){let c0=C0.update(S),Z1=S.material;if($0){if(S.boundingSphere!==void 0){if(S.boundingSphere===null)S.computeBoundingSphere();v8.copy(S.boundingSphere.center)}else{if(c0.boundingSphere===null)c0.computeBoundingSphere();v8.copy(c0.boundingSphere.center)}v8.applyMatrix4(S.matrixWorld).applyMatrix4(t0)}if(Array.isArray(Z1)){let W1=c0.groups;for(let u1=0,g1=W1.length;u1<g1;u1++){let A1=W1[u1],N8=Z1[A1.materialIndex];if(N8&&N8.visible)_.push(S,c0,N8,t,v8.z,A1)}}else if(Z1.visible)_.push(S,c0,Z1,t,v8.z,null)}}}let w0=S.children;for(let c0=0,Z1=w0.length;c0<Z1;c0++)a6(w0[c0],c,t,$0)}function W7(S,c,t,$0){let{opaque:o,transmissive:w0,transparent:c0}=S;if(M.setupLightsView(t),T0===!0)r1.setGlobalState(D.clippingPlanes,t);if($0)Q1.viewport(P.copy($0));if(o.length>0)u$(o,c,t);if(w0.length>0)u$(w0,c,t);if(c0.length>0)u$(c0,c,t);Q1.buffers.depth.setTest(!0),Q1.buffers.depth.setMask(!0),Q1.buffers.color.setMask(!0),Q1.setPolygonOffset(!1)}function M8(S,c,t,$0){if((t.isScene===!0?t.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[$0.id]===void 0)M.state.transmissionRenderTarget[$0.id]=new l7(1,1,{generateMipmaps:!0,type:w8.has("EXT_color_buffer_half_float")||w8.has("EXT_color_buffer_float")?_J:A$,minFilter:QZ,samples:4,stencilBuffer:Z,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:f8.workingColorSpace});let w0=M.state.transmissionRenderTarget[$0.id],c0=$0.viewport||P;w0.setSize(c0.z,c0.w);let Z1=D.getRenderTarget();if(D.setRenderTarget(w0),D.getClearColor(K0),J0=D.getClearAlpha(),J0<1)D.setClearColor(16777215,0.5);if(D.clear(),_8)E1.render(t);let W1=D.toneMapping;D.toneMapping=vQ;let u1=$0.viewport;if($0.viewport!==void 0)$0.viewport=void 0;if(M.setupLightsView($0),T0===!0)r1.setGlobalState(D.clippingPlanes,$0);if(u$(S,t,$0),x1.updateMultisampleRenderTarget(w0),x1.updateRenderTargetMipmap(w0),w8.has("WEBGL_multisampled_render_to_texture")===!1){let g1=!1;for(let A1=0,N8=c.length;A1<N8;A1++){let w1=c[A1],q6=w1.object,U6=w1.geometry,C8=w1.material,P1=w1.group;if(C8.side===y6&&q6.layers.test($0.layers)){let A6=C8.side;C8.side=v9,C8.needsUpdate=!0,X8(q6,t,$0,U6,C8,P1),C8.side=A6,C8.needsUpdate=!0,g1=!0}}if(g1===!0)x1.updateMultisampleRenderTarget(w0),x1.updateRenderTargetMipmap(w0)}if(D.setRenderTarget(Z1),D.setClearColor(K0,J0),u1!==void 0)$0.viewport=u1;D.toneMapping=W1}function u$(S,c,t){let $0=c.isScene===!0?c.overrideMaterial:null;for(let o=0,w0=S.length;o<w0;o++){let c0=S[o],Z1=c0.object,W1=c0.geometry,u1=$0===null?c0.material:$0,g1=c0.group;if(Z1.layers.test(t.layers))X8(Z1,c,t,W1,u1,g1)}}function X8(S,c,t,$0,o,w0){if(S.onBeforeRender(D,c,t,$0,o,w0),S.modelViewMatrix.multiplyMatrices(t.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),o.onBeforeRender(D,c,t,$0,S,w0),o.transparent===!0&&o.side===y6&&o.forceSinglePass===!1)o.side=v9,o.needsUpdate=!0,D.renderBufferDirect(t,c,$0,o,S,w0),o.side=rE,o.needsUpdate=!0,D.renderBufferDirect(t,c,$0,o,S,w0),o.side=y6;else D.renderBufferDirect(t,c,$0,o,S,w0);S.onAfterRender(D,c,t,$0,o,w0)}function C9(S,c,t){if(c.isScene!==!0)c=$8;let $0=D1.get(S),o=M.state.lights,w0=M.state.shadowsArray,c0=o.state.version,Z1=O0.getParameters(S,o.state,w0,c,t),W1=O0.getProgramCacheKey(Z1),u1=$0.programs;if($0.environment=S.isMeshStandardMaterial?c.environment:null,$0.fog=c.fog,$0.envMap=(S.isMeshStandardMaterial?w:u).get(S.envMap||$0.environment),$0.envMapRotation=$0.environment!==null&&S.envMap===null?c.environmentRotation:S.envMapRotation,u1===void 0)S.addEventListener("dispose",o0),u1=new Map,$0.programs=u1;let g1=u1.get(W1);if(g1!==void 0){if($0.currentProgram===g1&&$0.lightsStateVersion===c0)return h9(S,Z1),g1}else Z1.uniforms=O0.getUniforms(S),S.onBeforeCompile(Z1,D),g1=O0.acquireProgram(Z1,W1),u1.set(W1,g1),$0.uniforms=Z1.uniforms;let A1=$0.uniforms;if(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)A1.clippingPlanes=r1.uniform;if(h9(S,Z1),$0.needsLights=l$(S),$0.lightsStateVersion=c0,$0.needsLights)A1.ambientLightColor.value=o.state.ambient,A1.lightProbe.value=o.state.probe,A1.directionalLights.value=o.state.directional,A1.directionalLightShadows.value=o.state.directionalShadow,A1.spotLights.value=o.state.spot,A1.spotLightShadows.value=o.state.spotShadow,A1.rectAreaLights.value=o.state.rectArea,A1.ltc_1.value=o.state.rectAreaLTC1,A1.ltc_2.value=o.state.rectAreaLTC2,A1.pointLights.value=o.state.point,A1.pointLightShadows.value=o.state.pointShadow,A1.hemisphereLights.value=o.state.hemi,A1.directionalShadowMap.value=o.state.directionalShadowMap,A1.directionalShadowMatrix.value=o.state.directionalShadowMatrix,A1.spotShadowMap.value=o.state.spotShadowMap,A1.spotLightMatrix.value=o.state.spotLightMatrix,A1.spotLightMap.value=o.state.spotLightMap,A1.pointShadowMap.value=o.state.pointShadowMap,A1.pointShadowMatrix.value=o.state.pointShadowMatrix;return $0.currentProgram=g1,$0.uniformsList=null,g1}function d7(S){if(S.uniformsList===null){let c=S.currentProgram.getUniforms();S.uniformsList=DU.seqWithValue(c.seq,S.uniforms)}return S.uniformsList}function h9(S,c){let t=D1.get(S);t.outputColorSpace=c.outputColorSpace,t.batching=c.batching,t.batchingColor=c.batchingColor,t.instancing=c.instancing,t.instancingColor=c.instancingColor,t.instancingMorph=c.instancingMorph,t.skinning=c.skinning,t.morphTargets=c.morphTargets,t.morphNormals=c.morphNormals,t.morphColors=c.morphColors,t.morphTargetsCount=c.morphTargetsCount,t.numClippingPlanes=c.numClippingPlanes,t.numIntersection=c.numClipIntersection,t.vertexAlphas=c.vertexAlphas,t.vertexTangents=c.vertexTangents,t.toneMapping=c.toneMapping}function xQ(S,c,t,$0,o){if(c.isScene!==!0)c=$8;x1.resetTextureUnits();let w0=c.fog,c0=$0.isMeshStandardMaterial?c.environment:null,Z1=j===null?D.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:KU,W1=($0.isMeshStandardMaterial?w:u).get($0.envMap||c0),u1=$0.vertexColors===!0&&!!t.attributes.color&&t.attributes.color.itemSize===4,g1=!!t.attributes.tangent&&(!!$0.normalMap||$0.anisotropy>0),A1=!!t.morphAttributes.position,N8=!!t.morphAttributes.normal,w1=!!t.morphAttributes.color,q6=vQ;if($0.toneMapped){if(j===null||j.isXRRenderTarget===!0)q6=D.toneMapping}let U6=t.morphAttributes.position||t.morphAttributes.normal||t.morphAttributes.color,C8=U6!==void 0?U6.length:0,P1=D1.get($0),A6=M.state.lights;if(T0===!0){if(C1===!0||S!==A){let c6=S===A&&$0.id===p;r1.setState($0,S,c6)}}let P8=!1;if($0.version===P1.__version){if(P1.needsLights&&P1.lightsStateVersion!==A6.state.version)P8=!0;else if(P1.outputColorSpace!==Z1)P8=!0;else if(o.isBatchedMesh&&P1.batching===!1)P8=!0;else if(!o.isBatchedMesh&&P1.batching===!0)P8=!0;else if(o.isBatchedMesh&&P1.batchingColor===!0&&o.colorTexture===null)P8=!0;else if(o.isBatchedMesh&&P1.batchingColor===!1&&o.colorTexture!==null)P8=!0;else if(o.isInstancedMesh&&P1.instancing===!1)P8=!0;else if(!o.isInstancedMesh&&P1.instancing===!0)P8=!0;else if(o.isSkinnedMesh&&P1.skinning===!1)P8=!0;else if(!o.isSkinnedMesh&&P1.skinning===!0)P8=!0;else if(o.isInstancedMesh&&P1.instancingColor===!0&&o.instanceColor===null)P8=!0;else if(o.isInstancedMesh&&P1.instancingColor===!1&&o.instanceColor!==null)P8=!0;else if(o.isInstancedMesh&&P1.instancingMorph===!0&&o.morphTexture===null)P8=!0;else if(o.isInstancedMesh&&P1.instancingMorph===!1&&o.morphTexture!==null)P8=!0;else if(P1.envMap!==W1)P8=!0;else if($0.fog===!0&&P1.fog!==w0)P8=!0;else if(P1.numClippingPlanes!==void 0&&(P1.numClippingPlanes!==r1.numPlanes||P1.numIntersection!==r1.numIntersection))P8=!0;else if(P1.vertexAlphas!==u1)P8=!0;else if(P1.vertexTangents!==g1)P8=!0;else if(P1.morphTargets!==A1)P8=!0;else if(P1.morphNormals!==N8)P8=!0;else if(P1.morphColors!==w1)P8=!0;else if(P1.toneMapping!==q6)P8=!0;else if(P1.morphTargetsCount!==C8)P8=!0}else P8=!0,P1.__version=$0.version;let L9=P1.currentProgram;if(P8===!0)L9=C9($0,c,o);let n9=!1,e6=!1,n7=!1,S8=L9.getUniforms(),N9=P1.uniforms;if(Q1.useProgram(L9.program))n9=!0,e6=!0,n7=!0;if($0.id!==p)p=$0.id,e6=!0;if(n9||A!==S){if(Q1.buffers.depth.getReversed())I1.copy(S.projectionMatrix),C_(I1),L_(I1),S8.setValue(d,"projectionMatrix",I1);else S8.setValue(d,"projectionMatrix",S.projectionMatrix);S8.setValue(d,"viewMatrix",S.matrixWorldInverse);let i6=S8.map.cameraPosition;if(i6!==void 0)i6.setValue(d,L1.setFromMatrixPosition(S.matrixWorld));if(U8.logarithmicDepthBuffer)S8.setValue(d,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2));if($0.isMeshPhongMaterial||$0.isMeshToonMaterial||$0.isMeshLambertMaterial||$0.isMeshBasicMaterial||$0.isMeshStandardMaterial||$0.isShaderMaterial)S8.setValue(d,"isOrthographic",S.isOrthographicCamera===!0);if(A!==S)A=S,e6=!0,n7=!0}if(o.isSkinnedMesh){S8.setOptional(d,o,"bindMatrix"),S8.setOptional(d,o,"bindMatrixInverse");let c6=o.skeleton;if(c6){if(c6.boneTexture===null)c6.computeBoneTexture();S8.setValue(d,"boneTexture",c6.boneTexture,x1)}}if(o.isBatchedMesh){if(S8.setOptional(d,o,"batchingTexture"),S8.setValue(d,"batchingTexture",o._matricesTexture,x1),S8.setOptional(d,o,"batchingIdTexture"),S8.setValue(d,"batchingIdTexture",o._indirectTexture,x1),S8.setOptional(d,o,"batchingColorTexture"),o._colorsTexture!==null)S8.setValue(d,"batchingColorTexture",o._colorsTexture,x1)}let Y9=t.morphAttributes;if(Y9.position!==void 0||Y9.normal!==void 0||Y9.color!==void 0)J8.update(o,t,L9);if(e6||P1.receiveShadow!==o.receiveShadow)P1.receiveShadow=o.receiveShadow,S8.setValue(d,"receiveShadow",o.receiveShadow);if($0.isMeshGouraudMaterial&&$0.envMap!==null)N9.envMap.value=W1,N9.flipEnvMap.value=W1.isCubeTexture&&W1.isRenderTargetTexture===!1?-1:1;if($0.isMeshStandardMaterial&&$0.envMap===null&&c.environment!==null)N9.envMapIntensity.value=c.environmentIntensity;if(e6){if(S8.setValue(d,"toneMappingExposure",D.toneMappingExposure),P1.needsLights)x$(N9,n7);if(w0&&$0.fog===!0)v1.refreshFogUniforms(N9,w0);v1.refreshMaterialUniforms(N9,$0,S0,Y0,M.state.transmissionRenderTarget[S.id]),DU.upload(d,d7(P1),N9,x1)}if($0.isShaderMaterial&&$0.uniformsNeedUpdate===!0)DU.upload(d,d7(P1),N9,x1),$0.uniformsNeedUpdate=!1;if($0.isSpriteMaterial)S8.setValue(d,"center",o.center);if(S8.setValue(d,"modelViewMatrix",o.modelViewMatrix),S8.setValue(d,"normalMatrix",o.normalMatrix),S8.setValue(d,"modelMatrix",o.matrixWorld),$0.isShaderMaterial||$0.isRawShaderMaterial){let c6=$0.uniformsGroups;for(let i6=0,b$=c6.length;i6<b$;i6++){let C7=c6[i6];i8.update(C7,L9),i8.bind(C7,L9)}}return L9}function x$(S,c){S.ambientLightColor.needsUpdate=c,S.lightProbe.needsUpdate=c,S.directionalLights.needsUpdate=c,S.directionalLightShadows.needsUpdate=c,S.pointLights.needsUpdate=c,S.pointLightShadows.needsUpdate=c,S.spotLights.needsUpdate=c,S.spotLightShadows.needsUpdate=c,S.rectAreaLights.needsUpdate=c,S.hemisphereLights.needsUpdate=c}function l$(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return h},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(S,c,t){D1.get(S.texture).__webglTexture=c,D1.get(S.depthTexture).__webglTexture=t;let $0=D1.get(S);if($0.__hasExternalTextures=!0,$0.__autoAllocateDepthBuffer=t===void 0,!$0.__autoAllocateDepthBuffer){if(w8.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$0.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(S,c){let t=D1.get(S);t.__webglFramebuffer=c,t.__useDefaultFramebuffer=c===void 0},this.setRenderTarget=function(S,c=0,t=0){j=S,h=c,v=t;let $0=!0,o=null,w0=!1,c0=!1;if(S){let W1=D1.get(S);if(W1.__useDefaultFramebuffer!==void 0)Q1.bindFramebuffer(d.FRAMEBUFFER,null),$0=!1;else if(W1.__webglFramebuffer===void 0)x1.setupRenderTarget(S);else if(W1.__hasExternalTextures)x1.rebindTextures(S,D1.get(S.texture).__webglTexture,D1.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let A1=S.depthTexture;if(W1.__boundDepthTexture!==A1){if(A1!==null&&D1.has(A1)&&(S.width!==A1.image.width||S.height!==A1.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");x1.setupDepthRenderbuffer(S)}}let u1=S.texture;if(u1.isData3DTexture||u1.isDataArrayTexture||u1.isCompressedArrayTexture)c0=!0;let g1=D1.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget){if(Array.isArray(g1[c]))o=g1[c][t];else o=g1[c];w0=!0}else if(S.samples>0&&x1.useMultisampledRTT(S)===!1)o=D1.get(S).__webglMultisampledFramebuffer;else if(Array.isArray(g1))o=g1[t];else o=g1;P.copy(S.viewport),b.copy(S.scissor),Z0=S.scissorTest}else P.copy(J1).multiplyScalar(S0).floor(),b.copy(d1).multiplyScalar(S0).floor(),Z0=s1;if(Q1.bindFramebuffer(d.FRAMEBUFFER,o)&&$0)Q1.drawBuffers(S,o);if(Q1.viewport(P),Q1.scissor(b),Q1.setScissorTest(Z0),w0){let W1=D1.get(S.texture);d.framebufferTexture2D(d.FRAMEBUFFER,d.COLOR_ATTACHMENT0,d.TEXTURE_CUBE_MAP_POSITIVE_X+c,W1.__webglTexture,t)}else if(c0){let W1=D1.get(S.texture),u1=c||0;d.framebufferTextureLayer(d.FRAMEBUFFER,d.COLOR_ATTACHMENT0,W1.__webglTexture,t||0,u1)}p=-1},this.readRenderTargetPixels=function(S,c,t,$0,o,w0,c0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Z1=D1.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&c0!==void 0)Z1=Z1[c0];if(Z1){Q1.bindFramebuffer(d.FRAMEBUFFER,Z1);try{let W1=S.texture,u1=W1.format,g1=W1.type;if(!U8.textureFormatReadable(u1)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!U8.textureTypeReadable(g1)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(c>=0&&c<=S.width-$0&&(t>=0&&t<=S.height-o))d.readPixels(c,t,$0,o,b1.convert(u1),b1.convert(g1),w0)}finally{let W1=j!==null?D1.get(j).__webglFramebuffer:null;Q1.bindFramebuffer(d.FRAMEBUFFER,W1)}}},this.readRenderTargetPixelsAsync=async function(S,c,t,$0,o,w0,c0){if(!(S&&S.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Z1=D1.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&c0!==void 0)Z1=Z1[c0];if(Z1){let W1=S.texture,u1=W1.format,g1=W1.type;if(!U8.textureFormatReadable(u1))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!U8.textureTypeReadable(g1))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(c>=0&&c<=S.width-$0&&(t>=0&&t<=S.height-o)){Q1.bindFramebuffer(d.FRAMEBUFFER,Z1);let A1=d.createBuffer();d.bindBuffer(d.PIXEL_PACK_BUFFER,A1),d.bufferData(d.PIXEL_PACK_BUFFER,w0.byteLength,d.STREAM_READ),d.readPixels(c,t,$0,o,b1.convert(u1),b1.convert(g1),0);let N8=j!==null?D1.get(j).__webglFramebuffer:null;Q1.bindFramebuffer(d.FRAMEBUFFER,N8);let w1=d.fenceSync(d.SYNC_GPU_COMMANDS_COMPLETE,0);return d.flush(),await B_(d,w1,4),d.bindBuffer(d.PIXEL_PACK_BUFFER,A1),d.getBufferSubData(d.PIXEL_PACK_BUFFER,0,w0),d.deleteBuffer(A1),d.deleteSync(w1),w0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,c=null,t=0){if(S.isTexture!==!0)CJ("WebGLRenderer: copyFramebufferToTexture function signature has changed."),c=arguments[0]||null,S=arguments[1];let $0=Math.pow(2,-t),o=Math.floor(S.image.width*$0),w0=Math.floor(S.image.height*$0),c0=c!==null?c.x:0,Z1=c!==null?c.y:0;x1.setTexture2D(S,0),d.copyTexSubImage2D(d.TEXTURE_2D,t,0,0,c0,Z1,o,w0),Q1.unbindTexture()};let oU=d.createFramebuffer(),sU=d.createFramebuffer();if(this.copyTextureToTexture=function(S,c,t=null,$0=null,o=0,w0=null){if(S.isTexture!==!0)CJ("WebGLRenderer: copyTextureToTexture function signature has changed."),$0=arguments[0]||null,S=arguments[1],c=arguments[2],w0=arguments[3]||0,t=null;if(w0===null)if(o!==0)CJ("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),w0=o,o=0;else w0=0;let c0,Z1,W1,u1,g1,A1,N8,w1,q6,U6=S.isCompressedTexture?S.mipmaps[w0]:S.image;if(t!==null)c0=t.max.x-t.min.x,Z1=t.max.y-t.min.y,W1=t.isBox3?t.max.z-t.min.z:1,u1=t.min.x,g1=t.min.y,A1=t.isBox3?t.min.z:0;else{let Y9=Math.pow(2,-o);if(c0=Math.floor(U6.width*Y9),Z1=Math.floor(U6.height*Y9),S.isDataArrayTexture)W1=U6.depth;else if(S.isData3DTexture)W1=Math.floor(U6.depth*Y9);else W1=1;u1=0,g1=0,A1=0}if($0!==null)N8=$0.x,w1=$0.y,q6=$0.z;else N8=0,w1=0,q6=0;let C8=b1.convert(c.format),P1=b1.convert(c.type),A6;if(c.isData3DTexture)x1.setTexture3D(c,0),A6=d.TEXTURE_3D;else if(c.isDataArrayTexture||c.isCompressedArrayTexture)x1.setTexture2DArray(c,0),A6=d.TEXTURE_2D_ARRAY;else x1.setTexture2D(c,0),A6=d.TEXTURE_2D;d.pixelStorei(d.UNPACK_FLIP_Y_WEBGL,c.flipY),d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,c.premultiplyAlpha),d.pixelStorei(d.UNPACK_ALIGNMENT,c.unpackAlignment);let P8=d.getParameter(d.UNPACK_ROW_LENGTH),L9=d.getParameter(d.UNPACK_IMAGE_HEIGHT),n9=d.getParameter(d.UNPACK_SKIP_PIXELS),e6=d.getParameter(d.UNPACK_SKIP_ROWS),n7=d.getParameter(d.UNPACK_SKIP_IMAGES);d.pixelStorei(d.UNPACK_ROW_LENGTH,U6.width),d.pixelStorei(d.UNPACK_IMAGE_HEIGHT,U6.height),d.pixelStorei(d.UNPACK_SKIP_PIXELS,u1),d.pixelStorei(d.UNPACK_SKIP_ROWS,g1),d.pixelStorei(d.UNPACK_SKIP_IMAGES,A1);let S8=S.isDataArrayTexture||S.isData3DTexture,N9=c.isDataArrayTexture||c.isData3DTexture;if(S.isDepthTexture){let Y9=D1.get(S),c6=D1.get(c),i6=D1.get(Y9.__renderTarget),b$=D1.get(c6.__renderTarget);Q1.bindFramebuffer(d.READ_FRAMEBUFFER,i6.__webglFramebuffer),Q1.bindFramebuffer(d.DRAW_FRAMEBUFFER,b$.__webglFramebuffer);for(let C7=0;C7<W1;C7++){if(S8)d.framebufferTextureLayer(d.READ_FRAMEBUFFER,d.COLOR_ATTACHMENT0,D1.get(S).__webglTexture,o,A1+C7),d.framebufferTextureLayer(d.DRAW_FRAMEBUFFER,d.COLOR_ATTACHMENT0,D1.get(c).__webglTexture,w0,q6+C7);d.blitFramebuffer(u1,g1,c0,Z1,N8,w1,c0,Z1,d.DEPTH_BUFFER_BIT,d.NEAREST)}Q1.bindFramebuffer(d.READ_FRAMEBUFFER,null),Q1.bindFramebuffer(d.DRAW_FRAMEBUFFER,null)}else if(o!==0||S.isRenderTargetTexture||D1.has(S)){let Y9=D1.get(S),c6=D1.get(c);Q1.bindFramebuffer(d.READ_FRAMEBUFFER,oU),Q1.bindFramebuffer(d.DRAW_FRAMEBUFFER,sU);for(let i6=0;i6<W1;i6++){if(S8)d.framebufferTextureLayer(d.READ_FRAMEBUFFER,d.COLOR_ATTACHMENT0,Y9.__webglTexture,o,A1+i6);else d.framebufferTexture2D(d.READ_FRAMEBUFFER,d.COLOR_ATTACHMENT0,d.TEXTURE_2D,Y9.__webglTexture,o);if(N9)d.framebufferTextureLayer(d.DRAW_FRAMEBUFFER,d.COLOR_ATTACHMENT0,c6.__webglTexture,w0,q6+i6);else d.framebufferTexture2D(d.DRAW_FRAMEBUFFER,d.COLOR_ATTACHMENT0,d.TEXTURE_2D,c6.__webglTexture,w0);if(o!==0)d.blitFramebuffer(u1,g1,c0,Z1,N8,w1,c0,Z1,d.COLOR_BUFFER_BIT,d.NEAREST);else if(N9)d.copyTexSubImage3D(A6,w0,N8,w1,q6+i6,u1,g1,c0,Z1);else d.copyTexSubImage2D(A6,w0,N8,w1,u1,g1,c0,Z1)}Q1.bindFramebuffer(d.READ_FRAMEBUFFER,null),Q1.bindFramebuffer(d.DRAW_FRAMEBUFFER,null)}else if(N9)if(S.isDataTexture||S.isData3DTexture)d.texSubImage3D(A6,w0,N8,w1,q6,c0,Z1,W1,C8,P1,U6.data);else if(c.isCompressedArrayTexture)d.compressedTexSubImage3D(A6,w0,N8,w1,q6,c0,Z1,W1,C8,U6.data);else d.texSubImage3D(A6,w0,N8,w1,q6,c0,Z1,W1,C8,P1,U6);else if(S.isDataTexture)d.texSubImage2D(d.TEXTURE_2D,w0,N8,w1,c0,Z1,C8,P1,U6.data);else if(S.isCompressedTexture)d.compressedTexSubImage2D(d.TEXTURE_2D,w0,N8,w1,U6.width,U6.height,C8,U6.data);else d.texSubImage2D(d.TEXTURE_2D,w0,N8,w1,c0,Z1,C8,P1,U6);if(d.pixelStorei(d.UNPACK_ROW_LENGTH,P8),d.pixelStorei(d.UNPACK_IMAGE_HEIGHT,L9),d.pixelStorei(d.UNPACK_SKIP_PIXELS,n9),d.pixelStorei(d.UNPACK_SKIP_ROWS,e6),d.pixelStorei(d.UNPACK_SKIP_IMAGES,n7),w0===0&&c.generateMipmaps)d.generateMipmap(A6);Q1.unbindTexture()},this.copyTextureToTexture3D=function(S,c,t=null,$0=null,o=0){if(S.isTexture!==!0)CJ("WebGLRenderer: copyTextureToTexture3D function signature has changed."),t=arguments[0]||null,$0=arguments[1]||null,S=arguments[2],c=arguments[3],o=arguments[4]||0;return CJ('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,c,t,$0,o)},this.initRenderTarget=function(S){if(D1.get(S).__webglFramebuffer===void 0)x1.setupRenderTarget(S)},this.initTexture=function(S){if(S.isCubeTexture)x1.setTextureCube(S,0);else if(S.isData3DTexture)x1.setTexture3D(S,0);else if(S.isDataArrayTexture||S.isCompressedArrayTexture)x1.setTexture2DArray(S,0);else x1.setTexture2D(S,0);Q1.unbindTexture()},this.resetState=function(){h=0,v=0,j=null,Q1.reset(),E8.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return V_}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(Q){this._outputColorSpace=Q;let $=this.getContext();$.drawingBufferColorspace=f8._getDrawingBufferColorSpace(Q),$.unpackColorSpace=f8._getUnpackColorSpace()}}var kX=kQ(r$(),1);var qB=(Q)=>Q.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),OX=(...Q)=>Q.filter(($,J,E)=>{return Boolean($)&&$.trim()!==""&&E.indexOf($)===J}).join(" ").trim();var MU=kQ(r$(),1);var DB={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};var MB=MU.forwardRef(({color:Q="currentColor",size:$=24,strokeWidth:J=2,absoluteStrokeWidth:E,className:Z="",children:K,iconNode:U,...W},H)=>{return MU.createElement("svg",{ref:H,...DB,width:$,height:$,stroke:Q,strokeWidth:E?Number(J)*24/Number($):J,className:OX("lucide",Z),...W},[...U.map(([X,N])=>MU.createElement(X,N)),...Array.isArray(K)?K:[K]])});var k1=(Q,$)=>{let J=kX.forwardRef(({className:E,...Z},K)=>kX.createElement(MB,{ref:K,iconNode:$,className:OX(`lucide-${qB(Q)}`,E),...Z}));return J.displayName=`${Q}`,J};var FU=k1("Apple",[["path",{d:"M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z",key:"3s7exb"}],["path",{d:"M10 2c1 .5 2 2 2 5",key:"fcco2y"}]]);var VU=k1("ArrowUp",[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]);var _U=k1("Axe",[["path",{d:"m14 12-8.5 8.5a2.12 2.12 0 1 1-3-3L11 9",key:"csbz4o"}],["path",{d:"M15 13 9 7l4-4 6 6h3a8 8 0 0 1-7 7z",key:"113wfo"}]]);var BU=k1("Backpack",[["path",{d:"M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z",key:"1ol0lm"}],["path",{d:"M8 10h8",key:"c7uz4u"}],["path",{d:"M8 18h8",key:"1no2b1"}],["path",{d:"M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6",key:"1fr6do"}],["path",{d:"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2",key:"donm21"}]]);var SJ=k1("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);var CU=k1("Clock3",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16.5 12",key:"1aq6pp"}]]);var LU=k1("CloudRain",[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",key:"1pljnt"}],["path",{d:"M16 14v6",key:"1j4efv"}],["path",{d:"M8 14v6",key:"17c4r9"}],["path",{d:"M12 16v6",key:"c8a4gj"}]]);var RU=k1("CloudSun",[["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}],["path",{d:"M15.947 12.65a4 4 0 0 0-5.925-4.128",key:"dpwdj0"}],["path",{d:"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z",key:"s09mg5"}]]);var zU=k1("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);var IU=k1("Crown",[["path",{d:"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",key:"1vdc57"}],["path",{d:"M5 21h14",key:"11awu3"}]]);var DZ=k1("Droplets",[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",key:"1ptgy4"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",key:"1sl1rz"}]]);var wU=k1("Fish",[["path",{d:"M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z",key:"15baut"}],["path",{d:"M18 12v.5",key:"18hhni"}],["path",{d:"M16 17.93a9.77 9.77 0 0 1 0-11.86",key:"16dt7o"}],["path",{d:"M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33",key:"l9di03"}],["path",{d:"M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4",key:"1kjonw"}],["path",{d:"m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98",key:"1zlm23"}]]);var AU=k1("Gauge",[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]);var PU=k1("Hammer",[["path",{d:"m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9",key:"eefl8a"}],["path",{d:"m18 15 4-4",key:"16gjal"}],["path",{d:"m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5",key:"b7pghm"}]]);var SU=k1("Heart",[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}]]);var TU=k1("LocateFixed",[["line",{x1:"2",x2:"5",y1:"12",y2:"12",key:"bvdh0s"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12",key:"1tbv5k"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5",key:"11lu5j"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22",key:"x3vr5v"}],["circle",{cx:"12",cy:"12",r:"7",key:"fim9np"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);var fU=k1("LogOut",[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]]);var vU=k1("MessageCircle",[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}]]);var jU=k1("Minus",[["path",{d:"M5 12h14",key:"1ays0h"}]]);var yU=k1("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);var MZ=k1("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);var FZ=k1("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);var hU=k1("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);var uU=k1("Shirt",[["path",{d:"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z",key:"1wgbhj"}]]);var xU=k1("Sprout",[["path",{d:"M7 20h10",key:"e6iznv"}],["path",{d:"M10 20c5.5-2.5.8-6.4 3-10",key:"161w41"}],["path",{d:"M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z",key:"9gtqwd"}],["path",{d:"M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z",key:"bkxnd2"}]]);var VZ=k1("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);var lU=k1("Sunrise",[["path",{d:"M12 2v8",key:"1q4o3n"}],["path",{d:"m4.93 10.93 1.41 1.41",key:"2a7f42"}],["path",{d:"M2 18h2",key:"j10viu"}],["path",{d:"M20 18h2",key:"wocana"}],["path",{d:"m19.07 10.93-1.41 1.41",key:"15zs5n"}],["path",{d:"M22 22H2",key:"19qnx5"}],["path",{d:"m8 6 4-4 4 4",key:"ybng9g"}],["path",{d:"M16 18a4 4 0 0 0-8 0",key:"1lzouq"}]]);var bU=k1("Sunset",[["path",{d:"M12 10V2",key:"16sf7g"}],["path",{d:"m4.93 10.93 1.41 1.41",key:"2a7f42"}],["path",{d:"M2 18h2",key:"j10viu"}],["path",{d:"M20 18h2",key:"wocana"}],["path",{d:"m19.07 10.93-1.41 1.41",key:"15zs5n"}],["path",{d:"M22 22H2",key:"19qnx5"}],["path",{d:"m16 6-4 4-4-4",key:"6wukr"}],["path",{d:"M16 18a4 4 0 0 0-8 0",key:"1lzouq"}]]);var gU=k1("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);var pU=k1("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);var mU=k1("VolumeX",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]]);var dU=k1("Waves",[["path",{d:"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"knzxuh"}],["path",{d:"M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"2jd2cc"}],["path",{d:"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"rd2r6e"}]]);var FB=kQ(r$(),1),NA=Symbol.for("react.element"),YA=Symbol.for("react.fragment"),GA=Object.prototype.hasOwnProperty,OA=FB.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,kA={key:!0,ref:!0,__self:!0,__source:!0};function VB(Q,$,J){var E,Z={},K=null,U=null;J!==void 0&&(K=""+J),$.key!==void 0&&(K=""+$.key),$.ref!==void 0&&(U=$.ref);for(E in $)GA.call($,E)&&!kA.hasOwnProperty(E)&&(Z[E]=$[E]);if(Q&&Q.defaultProps)for(E in $=Q.defaultProps,$)Z[E]===void 0&&(Z[E]=$[E]);return{$$typeof:NA,type:Q,key:K,ref:U,props:Z,_owner:OA.current}}var nU=YA,p0=VB,T1=VB;var _B={high:{pixelRatioCap:2,shadowMapSize:2048,shadowRadius:30,shadows:!0,grassFactor:1,grassDist:999,vegFactor:1,waterTier:0,fish:!0,gullCount:7,cloudCount:9,rainCount:1600,starCount:900,anisotropy:4},medium:{pixelRatioCap:1.25,shadowMapSize:1024,shadowRadius:20,shadows:!0,grassFactor:0.45,grassDist:22,vegFactor:0.6,waterTier:1,fish:!0,gullCount:4,cloudCount:6,rainCount:700,starCount:500,anisotropy:2},low:{pixelRatioCap:0.7,shadowMapSize:512,shadowRadius:12,shadows:!1,grassFactor:0.15,grassDist:11,vegFactor:0.28,waterTier:2,fish:!1,gullCount:0,cloudCount:3,rainCount:260,starCount:180,anisotropy:1}},cU=["low","medium","high"],BB=[0.5,0.6,0.7,0.8,0.9,1];