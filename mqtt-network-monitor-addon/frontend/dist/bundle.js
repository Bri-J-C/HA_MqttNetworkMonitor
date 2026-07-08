/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const e=globalThis,t=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),s=new WeakMap;let o=class{constructor(e,t,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const i=this.t;if(t&&void 0===e){const t=void 0!==i&&1===i.length;t&&(e=s.get(i)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&s.set(i,e))}return e}toString(){return this.cssText}};const n=(e,...t)=>{const s=1===e.length?e[0]:t.reduce((t,i,s)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[s+1],e[0]);return new o(s,e,i)},r=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return(e=>new o("string"==typeof e?e:e+"",void 0,i))(t)})(e):e,{is:a,defineProperty:l,getOwnPropertyDescriptor:d,getOwnPropertyNames:c,getOwnPropertySymbols:p,getPrototypeOf:h}=Object,u=globalThis,g=u.trustedTypes,f=g?g.emptyScript:"",m=u.reactiveElementPolyfillSupport,b=(e,t)=>e,v={toAttribute(e,t){switch(t){case Boolean:e=e?f:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},x=(e,t)=>!a(e,t),_={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:x};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let y=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=_){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(e,i,t);void 0!==s&&l(this.prototype,e,s)}}static getPropertyDescriptor(e,t,i){const{get:s,set:o}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:s,set(t){const n=s?.call(this);o?.call(this,t),this.requestUpdate(e,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??_}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const e=h(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const e=this.properties,t=[...c(e),...p(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(r(e))}else void 0!==e&&t.push(r(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,s)=>{if(t)i.adoptedStyleSheets=s.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const t of s){const s=document.createElement("style"),o=e.litNonce;void 0!==o&&s.setAttribute("nonce",o),s.textContent=t.cssText,i.appendChild(s)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),s=this.constructor._$Eu(e,i);if(void 0!==s&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:v).toAttribute(t,i.type);this._$Em=e,null==o?this.removeAttribute(s):this.setAttribute(s,o),this._$Em=null}}_$AK(e,t){const i=this.constructor,s=i._$Eh.get(e);if(void 0!==s&&this._$Em!==s){const e=i.getPropertyOptions(s),o="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:v;this._$Em=s;const n=o.fromAttribute(t,e.type);this[s]=n??this._$Ej?.get(s)??n,this._$Em=null}}requestUpdate(e,t,i,s=!1,o){if(void 0!==e){const n=this.constructor;if(!1===s&&(o=this[e]),i??=n.getPropertyOptions(e),!((i.hasChanged??x)(o,t)||i.useDefault&&i.reflect&&o===this._$Ej?.get(e)&&!this.hasAttribute(n._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:s,wrapped:o},n){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,n??t??this[e]),!0!==o||void 0!==n)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===s&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,s=this[t];!0!==e||this._$AL.has(t)||void 0===s||this.C(t,void 0,i,s)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};y.elementStyles=[],y.shadowRootOptions={mode:"open"},y[b("elementProperties")]=new Map,y[b("finalized")]=new Map,m?.({ReactiveElement:y}),(u.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const w=globalThis,$=e=>e,k=w.trustedTypes,S=k?k.createPolicy("lit-html",{createHTML:e=>e}):void 0,C="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,T="?"+E,D=`<${T}>`,A=document,z=()=>A.createComment(""),M=e=>null===e||"object"!=typeof e&&"function"!=typeof e,F=Array.isArray,P="[ \t\n\f\r]",N=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,O=/-->/g,I=/>/g,L=RegExp(`>|${P}(?:([^\\s"'>=/]+)(${P}*=${P}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),G=/'/g,U=/"/g,R=/^(?:script|style|textarea|title)$/i,j=e=>(t,...i)=>({_$litType$:e,strings:t,values:i}),B=j(1),H=j(2),V=Symbol.for("lit-noChange"),q=Symbol.for("lit-nothing"),W=new WeakMap,Y=A.createTreeWalker(A,129);function J(e,t){if(!F(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(t):t}const X=(e,t)=>{const i=e.length-1,s=[];let o,n=2===t?"<svg>":3===t?"<math>":"",r=N;for(let t=0;t<i;t++){const i=e[t];let a,l,d=-1,c=0;for(;c<i.length&&(r.lastIndex=c,l=r.exec(i),null!==l);)c=r.lastIndex,r===N?"!--"===l[1]?r=O:void 0!==l[1]?r=I:void 0!==l[2]?(R.test(l[2])&&(o=RegExp("</"+l[2],"g")),r=L):void 0!==l[3]&&(r=L):r===L?">"===l[0]?(r=o??N,d=-1):void 0===l[1]?d=-2:(d=r.lastIndex-l[2].length,a=l[1],r=void 0===l[3]?L:'"'===l[3]?U:G):r===U||r===G?r=L:r===O||r===I?r=N:(r=L,o=void 0);const p=r===L&&e[t+1].startsWith("/>")?" ":"";n+=r===N?i+D:d>=0?(s.push(a),i.slice(0,d)+C+i.slice(d)+E+p):i+E+(-2===d?t:p)}return[J(e,n+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),s]};class K{constructor({strings:e,_$litType$:t},i){let s;this.parts=[];let o=0,n=0;const r=e.length-1,a=this.parts,[l,d]=X(e,t);if(this.el=K.createElement(l,i),Y.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(s=Y.nextNode())&&a.length<r;){if(1===s.nodeType){if(s.hasAttributes())for(const e of s.getAttributeNames())if(e.endsWith(C)){const t=d[n++],i=s.getAttribute(e).split(E),r=/([.?@])?(.*)/.exec(t);a.push({type:1,index:o,name:r[2],strings:i,ctor:"."===r[1]?ie:"?"===r[1]?se:"@"===r[1]?oe:te}),s.removeAttribute(e)}else e.startsWith(E)&&(a.push({type:6,index:o}),s.removeAttribute(e));if(R.test(s.tagName)){const e=s.textContent.split(E),t=e.length-1;if(t>0){s.textContent=k?k.emptyScript:"";for(let i=0;i<t;i++)s.append(e[i],z()),Y.nextNode(),a.push({type:2,index:++o});s.append(e[t],z())}}}else if(8===s.nodeType)if(s.data===T)a.push({type:2,index:o});else{let e=-1;for(;-1!==(e=s.data.indexOf(E,e+1));)a.push({type:7,index:o}),e+=E.length-1}o++}}static createElement(e,t){const i=A.createElement("template");return i.innerHTML=e,i}}function Z(e,t,i=e,s){if(t===V)return t;let o=void 0!==s?i._$Co?.[s]:i._$Cl;const n=M(t)?void 0:t._$litDirective$;return o?.constructor!==n&&(o?._$AO?.(!1),void 0===n?o=void 0:(o=new n(e),o._$AT(e,i,s)),void 0!==s?(i._$Co??=[])[s]=o:i._$Cl=o),void 0!==o&&(t=Z(e,o._$AS(e,t.values),o,s)),t}class Q{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,s=(e?.creationScope??A).importNode(t,!0);Y.currentNode=s;let o=Y.nextNode(),n=0,r=0,a=i[0];for(;void 0!==a;){if(n===a.index){let t;2===a.type?t=new ee(o,o.nextSibling,this,e):1===a.type?t=new a.ctor(o,a.name,a.strings,this,e):6===a.type&&(t=new ne(o,this,e)),this._$AV.push(t),a=i[++r]}n!==a?.index&&(o=Y.nextNode(),n++)}return Y.currentNode=A,s}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class ee{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,s){this.type=2,this._$AH=q,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Z(this,e,t),M(e)?e===q||null==e||""===e?(this._$AH!==q&&this._$AR(),this._$AH=q):e!==this._$AH&&e!==V&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>F(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==q&&M(this._$AH)?this._$AA.nextSibling.data=e:this.T(A.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,s="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=K.createElement(J(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(t);else{const e=new Q(s,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=W.get(e.strings);return void 0===t&&W.set(e.strings,t=new K(e)),t}k(e){F(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,s=0;for(const o of e)s===t.length?t.push(i=new ee(this.O(z()),this.O(z()),this,this.options)):i=t[s],i._$AI(o),s++;s<t.length&&(this._$AR(i&&i._$AB.nextSibling,s),t.length=s)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=$(e).nextSibling;$(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class te{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,s,o){this.type=1,this._$AH=q,this._$AN=void 0,this.element=e,this.name=t,this._$AM=s,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=q}_$AI(e,t=this,i,s){const o=this.strings;let n=!1;if(void 0===o)e=Z(this,e,t,0),n=!M(e)||e!==this._$AH&&e!==V,n&&(this._$AH=e);else{const s=e;let r,a;for(e=o[0],r=0;r<o.length-1;r++)a=Z(this,s[i+r],t,r),a===V&&(a=this._$AH[r]),n||=!M(a)||a!==this._$AH[r],a===q?e=q:e!==q&&(e+=(a??"")+o[r+1]),this._$AH[r]=a}n&&!s&&this.j(e)}j(e){e===q?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class ie extends te{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===q?void 0:e}}class se extends te{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==q)}}class oe extends te{constructor(e,t,i,s,o){super(e,t,i,s,o),this.type=5}_$AI(e,t=this){if((e=Z(this,e,t,0)??q)===V)return;const i=this._$AH,s=e===q&&i!==q||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,o=e!==q&&(i===q||s);s&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class ne{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){Z(this,e)}}const re=w.litHtmlPolyfillSupport;re?.(K,ee),(w.litHtmlVersions??=[]).push("3.3.2");const ae=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class le extends y{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const s=i?.renderBefore??t;let o=s._$litPart$;if(void 0===o){const e=i?.renderBefore??null;s._$litPart$=o=new ee(t.insertBefore(z(),e),e,void 0,i??{})}return o._$AI(e),o})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return V}}le._$litElement$=!0,le.finalized=!0,ae.litElementHydrateSupport?.({LitElement:le});const de=ae.litElementPolyfillSupport;de?.({LitElement:le}),(ae.litElementVersions??=[]).push("4.2.2");const ce=n`
  :host {
    --bg-primary: #0a0a1a;
    --bg-card: #0d0d1f;
    --bg-surface: #1a1a2e;
    --bg-hover: rgba(255,255,255,0.08);
    --bg-input: rgba(255,255,255,0.06);
    --bg-subtle: rgba(255,255,255,0.05);
    --border: rgba(255,255,255,0.1);
    --border-hover: rgba(255,255,255,0.2);
    --text-primary: #fff;
    --text-secondary: rgba(255,255,255,0.6);
    --text-dim: rgba(255,255,255,0.4);
    --accent: #00D4FF;
    --accent-bg: rgba(0,212,255,0.1);
    --success: #04d65c;
    --success-bg: rgba(4,214,92,0.15);
    --danger: #ef5350;
    --danger-bg: rgba(239,83,80,0.1);
    --warning: #ffb74d;
    --warning-bg: rgba(255,183,77,0.1);
    --radius-sm: 4px;
    --radius-md: 8px;
    --radius-lg: 12px;
    --radius-pill: 16px;
    --shadow-dropdown: 0 8px 24px rgba(0,0,0,0.6);
    --shadow-modal: 0 20px 60px rgba(0,0,0,0.5);
    --transition: 0.2s ease;
    --font-display: 'Outfit', sans-serif;
    --font-data: 'JetBrains Mono', monospace;
  }
`;const pe=new class{constructor(){this._ws=null,this._listeners=[],this._reconnectDelay=1e3,this._reconnectAttempts=0,this._maxReconnectAttempts=50,this._shouldReconnect=!0}connect(){this._shouldReconnect=!0;const e="https:"===location.protocol?"wss:":"ws:",t=location.pathname.match(/^(\/api\/hassio_ingress\/[^/]+)/),i=t?t[1]:"",s=`${e}//${location.host}${i}/api/ws`;this._ws=new WebSocket(s),this._ws.onmessage=e=>{try{const t=JSON.parse(e.data);this._listeners.forEach(e=>e(t))}catch(e){console.error("WebSocket parse error:",e)}},this._ws.onclose=()=>{this._shouldReconnect&&(this._reconnectAttempts>=this._maxReconnectAttempts?console.error("WebSocket: max reconnect attempts reached"):(this._reconnectAttempts++,setTimeout(()=>this.connect(),this._reconnectDelay),this._reconnectDelay=Math.min(2*this._reconnectDelay,3e4)))},this._ws.onopen=()=>{this._reconnectDelay=1e3,this._reconnectAttempts=0}}onMessage(e){return this._listeners.push(e),()=>{this._listeners=this._listeners.filter(t=>t!==e)}}disconnect(){this._shouldReconnect=!1,this._ws&&this._ws.close()}};function he(e,t){const i=function(e){const t=/\s*(>=|<=|==|!=|[+\-*/%().,?:><]|Math|value|toFixed|\d+\.?\d*|'[^']*'|"[^"]*"|[a-zA-Z_]\w*)\s*/g,i=[];let s;for(;null!==(s=t.exec(e));)i.push(s[1]);return i}(e);let s=0;function o(){return i[s]}function n(e){const t=i[s++];if(e&&t!==e)throw new Error(`Expected ${e}, got ${t}`);return t}function r(){let e=function(){let e=a();const t=o();if([">","<",">=","<=","==","!="].includes(t)){n();const i=a();switch(t){case">":return e>i;case"<":return e<i;case">=":return e>=i;case"<=":return e<=i;case"==":return e==i;case"!=":return e!=i}}return e}();if("?"===o()){n("?");const t=r();n(":");const i=r();return e?t:i}return e}function a(){let e=l();for(;"+"===o()||"-"===o();){const t=n(),i=l();e="+"===t?e+i:e-i}return e}function l(){let e=d();for(;"*"===o()||"/"===o()||"%"===o();){const t=n(),i=d();"*"===t?e*=i:"/"===t?e=0!==i?e/i:0:e%=i}return e}function d(){return"-"===o()?(n(),-c()):"+"===o()?(n(),+c()):c()}function c(){let e=function(){const e=o();if("("===e){n("(");const e=r();return n(")"),e}if("value"===e)return n(),t;if("Math"===e){n(),n(".");const e=n(),t={round:Math.round,floor:Math.floor,ceil:Math.ceil,abs:Math.abs,min:Math.min,max:Math.max,pow:Math.pow};if(!t[e])throw new Error(`Unknown Math function: ${e}`);n("(");const i=[r()];for(;","===o();)n(),i.push(r());return n(")"),t[e](...i)}if("string"==typeof e&&(e.startsWith("'")||e.startsWith('"')))return n(),e.slice(1,-1);const i=Number(e);if(!isNaN(i)&&void 0!==e)return n(),i;throw new Error(`Unexpected token: ${e}`)}();for(;"."===o();){n(".");const t=n();if("toFixed"!==t)throw new Error(`Unknown method: ${t}`);{n("(");const t=r();n(")"),e=Number(e).toFixed(t)}}return e}const p=r();if(s<i.length)throw new Error(`Unexpected token: ${i[s]}`);return p}function ue(e,t){if(null==e||!t)return e;if("duration"===t){const t=Number(e);if(isNaN(t))return e;const i=[],s=Math.floor(t/86400),o=Math.floor(t%86400/3600),n=Math.floor(t%3600/60),r=Math.floor(t%60);return s&&i.push(`${s}d`),o&&i.push(`${o}h`),n&&i.push(`${n}m`),i.length||i.push(`${r}s`),i.join(" ")}if("bytes"===t){const t=Number(e);return isNaN(t)?e:t>=1e12?(t/1e12).toFixed(1)+" TB":t>=1e9?(t/1e9).toFixed(1)+" GB":t>=1e6?(t/1e6).toFixed(1)+" MB":t>=1e3?(t/1e3).toFixed(1)+" KB":t+" B"}if("percentage"===t){const t=Number(e);return isNaN(t)?e:(100*t).toFixed(1)+"%"}if(t.startsWith("round:")){const i=parseInt(t.split(":")[1])||0,s=Number(e);return isNaN(s)?e:s.toFixed(i)}if(t.startsWith("prefix:"))return t.slice(7)+e;if(t.startsWith("suffix:"))return e+t.slice(7);if(t.startsWith("custom:")){const i=ge.find(e=>e.id===t);if(i)try{return he(i.expression,e)}catch{return e}}return e}let ge=[];function fe(e){ge=Array.isArray(e)?e:[]}const me=[{value:"",label:"None"},{value:"duration",label:"Duration (seconds → 2d 5h)"},{value:"bytes",label:"Bytes (→ KB/MB/GB)"},{value:"percentage",label:"Percentage (0-1 → %)"},{value:"round:0",label:"Round (0 decimals)"},{value:"round:1",label:"Round (1 decimal)"},{value:"round:2",label:"Round (2 decimals)"}];class be extends le{static properties={_toasts:{type:Array,state:!0}};static styles=n`
    :host {
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 10000;
      display: flex;
      flex-direction: column-reverse;
      gap: 8px;
      pointer-events: none;
    }

    .toast {
      pointer-events: auto;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 18px;
      min-width: 280px;
      max-width: 420px;
      background: #1a1a2e;
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 8px;
      box-shadow: 0 8px 24px rgba(0,0,0,0.6);
      color: #fff;
      font-family: inherit;
      font-size: 13px;
      line-height: 1.4;
      animation: slide-in 0.25s ease forwards;
    }

    .toast.dismiss {
      animation: slide-out 0.2s ease forwards;
    }

    .toast.error {
      border-left: 3px solid #ef5350;
    }

    .toast.success {
      border-left: 3px solid #04d65c;
    }

    .toast.info {
      border-left: 3px solid #00D4FF;
    }

    .icon {
      flex-shrink: 0;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 11px;
      font-weight: bold;
    }

    .error .icon {
      background: rgba(239,83,80,0.15);
      color: #ef5350;
    }

    .success .icon {
      background: rgba(4,214,92,0.15);
      color: #04d65c;
    }

    .info .icon {
      background: rgba(0,212,255,0.1);
      color: #00D4FF;
    }

    .message {
      flex: 1;
      word-break: break-word;
    }

    .close {
      flex-shrink: 0;
      background: none;
      border: none;
      color: rgba(255,255,255,0.4);
      cursor: pointer;
      padding: 2px;
      font-size: 16px;
      line-height: 1;
    }

    .close:hover {
      color: rgba(255,255,255,0.8);
    }

    @keyframes slide-in {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }

    @keyframes slide-out {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(100%);
        opacity: 0;
      }
    }
  `;constructor(){super(),this._toasts=[]}show(e,t="info"){const i=Date.now()+Math.random();this._toasts=[...this._toasts,{id:i,message:e,type:t}],setTimeout(()=>this._dismiss(i),4e3)}_dismiss(e){const t=this.shadowRoot?.querySelector(`[data-id="${e}"]`);t?(t.classList.add("dismiss"),t.addEventListener("animationend",()=>{this._toasts=this._toasts.filter(t=>t.id!==e)},{once:!0})):this._toasts=this._toasts.filter(t=>t.id!==e)}_iconFor(e){switch(e){case"error":return"✕";case"success":return"✓";default:return"i"}}render(){return B`
      ${this._toasts.map(e=>B`
        <div class="toast ${e.type}" data-id="${e.id}">
          <span class="icon">${this._iconFor(e.type)}</span>
          <span class="message">${e.message}</span>
          <button class="close" @click=${()=>this._dismiss(e.id)}>\u2715</button>
        </div>
      `)}
    `}}customElements.define("toast-notification",be);const ve={_el:null,_getEl(){return this._el||(this._el=document.querySelector("toast-notification"),this._el||(this._el=document.createElement("toast-notification"),document.body.appendChild(this._el))),this._el},success(e){this._getEl().show(e,"success")},error(e){this._getEl().show(e,"error")},info(e){this._getEl().show(e,"info")}};const xe=function(){const e=location.pathname.match(/^(\/api\/hassio_ingress\/[^/]+)/);return e?e[1]:""}();async function _e(e,t={}){const i=await fetch(e,t);if(!i.ok){const e=await i.text().catch(()=>i.statusText);throw new Error(`API error ${i.status}: ${e}`)}const s=i.headers.get("content-type");return s&&s.includes("application/json")?i.json():null}function ye(e,t){return async(...i)=>{try{return await t(...i)}catch(t){throw ve.error(`${e}: ${t.message}`),t}}}async function we(e=0){return _e(e>0?`${xe}/api/devices?since=${e}`:`${xe}/api/devices`)}async function $e(e){return _e(`${xe}/api/devices/${encodeURIComponent(e)}`)}const ke=ye("Delete device failed",async e=>_e(`${xe}/api/devices/${encodeURIComponent(e)}`,{method:"DELETE"})),Se=ye("Delete attribute failed",async(e,t)=>_e(`${xe}/api/devices/${encodeURIComponent(e)}/attributes/${encodeURIComponent(t)}`,{method:"DELETE"})),Ce=ye("Unhide attribute failed",async(e,t)=>_e(`${xe}/api/devices/${encodeURIComponent(e)}/attributes/${encodeURIComponent(t)}/unhide`,{method:"POST"})),Ee=ye("Hide command failed",async(e,t)=>_e(`${xe}/api/devices/${encodeURIComponent(e)}/commands/${encodeURIComponent(t)}`,{method:"DELETE"})),Te=ye("Unhide command failed",async(e,t)=>_e(`${xe}/api/devices/${encodeURIComponent(e)}/commands/${encodeURIComponent(t)}/unhide`,{method:"POST"}));async function De(){return _e(`${xe}/api/topology`)}const Ae=ye("Create token failed",async(e=30)=>_e(`${xe}/api/pair/token`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({ttl_minutes:e})})),ze=ye("Create enrollment key failed",async(e=60,t=25)=>_e(`${xe}/api/pair/enrollment-key`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({window_minutes:e,max_uses:t})}));async function Me(){return _e(`${xe}/api/pair/credentials`)}const Fe=ye("Revoke failed",async e=>_e(`${xe}/api/pair/credentials/${encodeURIComponent(e)}`,{method:"DELETE"}));async function Pe(){return _e(`${xe}/api/topology/layouts`)}const Ne=ye("Save layout failed",async e=>_e(`${xe}/api/topology/layouts`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)})),Oe=ye("Delete layout failed",async e=>_e(`${xe}/api/topology/layouts/${encodeURIComponent(e)}`,{method:"DELETE"})),Ie=ye("Send command failed",async(e,t,i={})=>_e(`${xe}/api/devices/${encodeURIComponent(e)}/command`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({command:t,params:i})}));async function Le(){return _e(`${xe}/api/groups`)}const Ge=ye("Create group failed",async(e,t,i=[])=>_e(`${xe}/api/groups`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:e,name:t,device_ids:i})})),Ue=ye("Update group failed",async(e,t)=>_e(`${xe}/api/groups/${encodeURIComponent(e)}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)})),Re=ye("Delete group failed",async e=>_e(`${xe}/api/groups/${encodeURIComponent(e)}`,{method:"DELETE"})),je=ye("Set device tags failed",async(e,t)=>_e(`${xe}/api/devices/${encodeURIComponent(e)}/tags`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({tags:t})})),Be=ye("Add device tags failed",async(e,t)=>_e(`${xe}/api/devices/${encodeURIComponent(e)}/tags/add`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({tags:t})})),He=ye("Remove tag failed",async(e,t)=>_e(`${xe}/api/devices/${encodeURIComponent(e)}/tags/${encodeURIComponent(t)}`,{method:"DELETE"}));async function Ve(){return _e(`${xe}/api/tags`)}const qe=ye("Create tag failed",async e=>_e(`${xe}/api/tags`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({tag:e})})),We=ye("Rename tag failed",async(e,t)=>_e(`${xe}/api/tags/${encodeURIComponent(e)}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({new_name:t})})),Ye=ye("Delete tag failed",async e=>_e(`${xe}/api/tags/${encodeURIComponent(e)}`,{method:"DELETE"}));async function Je(){return _e(`${xe}/api/settings`)}const Xe=ye("Save settings failed",async e=>_e(`${xe}/api/settings`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}));async function Ke(){return _e(`${xe}/api/settings/export`)}const Ze=ye("Import settings failed",async e=>_e(`${xe}/api/settings/import`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}));async function Qe(e){return _e(`${xe}/api/devices/${encodeURIComponent(e)}/effective-settings`)}const et=ye("Save device settings failed",async(e,t)=>_e(`${xe}/api/devices/${encodeURIComponent(e)}/settings`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)})),tt=ye("Push config failed",async(e,t)=>_e(`${xe}/api/devices/${encodeURIComponent(e)}/push-config`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)})),it=ye("Send group command failed",async(e,t,i={})=>_e(`${xe}/api/groups/${encodeURIComponent(e)}/command`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({command:t,params:i})})),st=ye("Push group config failed",async(e,t)=>_e(`${xe}/api/groups/${encodeURIComponent(e)}/push-config`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)})),ot=ye("Force apply group failed",async e=>_e(`${xe}/api/groups/${encodeURIComponent(e)}/force-apply`,{method:"POST"}));const nt=ye("Add server command failed",async(e,t,i)=>_e(`${xe}/api/devices/${encodeURIComponent(e)}/server-commands`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:t,shell:i})})),rt=ye("Remove server command failed",async(e,t)=>_e(`${xe}/api/devices/${encodeURIComponent(e)}/server-commands/${encodeURIComponent(t)}`,{method:"DELETE"})),at=ye("Add server sensor failed",async(e,t,i)=>_e(`${xe}/api/devices/${encodeURIComponent(e)}/server-sensors`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:t,...i})})),lt=ye("Remove server sensor failed",async(e,t)=>_e(`${xe}/api/devices/${encodeURIComponent(e)}/server-sensors/${encodeURIComponent(t)}`,{method:"DELETE"})),dt=ye("Set device interval failed",async(e,t)=>_e(`${xe}/api/devices/${encodeURIComponent(e)}/config-interval`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({interval:t})}));var ct=Object.freeze({__proto__:null,addDeviceTags:Be,addServerCommand:nt,addServerSensor:at,checkGroupConflicts:async function(e,t=null){return _e(`${xe}/api/groups/${encodeURIComponent(e)}/check-conflicts`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t?{new_device_id:t}:{})})},createGroup:Ge,createTag:qe,deleteAttribute:Se,deleteDevice:ke,deleteGroup:Re,deleteLayout:Oe,deleteTag:Ye,exportSettings:Ke,fetchAttributeHistory:async function(e,t,i=24){return _e(`${xe}/api/devices/${encodeURIComponent(e)}/history/${encodeURIComponent(t)}?hours=${i}`)},fetchDevice:$e,fetchDevices:we,fetchEffectiveSettings:Qe,fetchGroups:Le,fetchLayouts:Pe,fetchSettings:Je,fetchTags:Ve,fetchTopology:De,forceApplyGroup:ot,hideCommand:Ee,importSettings:Ze,listPairingCredentials:Me,mintEnrollmentKey:ze,mintPairingToken:Ae,pushDeviceConfig:tt,pushGroupConfig:st,removeDeviceTag:He,removeServerCommand:rt,removeServerSensor:lt,renameTag:We,revokePairingCredential:Fe,saveLayout:Ne,sendCommand:Ie,sendGroupCommand:it,setDeviceInterval:dt,setDeviceTags:je,unhideAttribute:Ce,unhideCommand:Te,updateDeviceSettings:et,updateGroup:Ue,updateSettings:Xe});class pt extends le{static properties={currentView:{type:String}};static styles=[ce,n`
    /* ── Desktop top bar ── */
    :host {
      display: block;
      background: #0d0d1f;
      border-bottom: 1px solid rgba(255,255,255,0.05);
    }
    nav {
      display: flex;
      align-items: center;
      padding: 0 20px;
      height: 56px;
      max-width: 1400px;
      margin: 0 auto;
    }
    .logo {
      font-size: 18px;
      font-weight: 700;
      color: var(--accent, #00D4FF);
      margin-right: 32px;
    }
    .nav-links {
      display: flex;
      gap: 4px;
    }
    button {
      background: none;
      border: none;
      color: #fff;
      padding: 8px 16px;
      border-radius: 6px;
      cursor: pointer;
      font-size: 14px;
      transition: all 0.2s;
    }
    button:hover {
      color: rgba(255,255,255,0.8);
      background: rgba(255,255,255,0.05);
    }
    button.active {
      color: var(--accent, #00D4FF);
      background: rgba(0,212,255,0.1);
    }
    .version {
      font-size: 10px;
      color: #666;
      margin-left: auto;
    }

    /* ── Mobile header (simple logo bar) ── */
    .mobile-header {
      display: none;
      align-items: center;
      justify-content: space-between;
      padding: 0 16px;
      height: 48px;
      background: #0d0d1f;
      border-bottom: 1px solid rgba(255,255,255,0.05);
    }
    .mobile-header .logo {
      margin-right: 0;
    }
    .mobile-header .version {
      font-size: 10px;
      color: rgba(255,255,255,0.3);
    }

    /* ── Mobile bottom tab bar ── */
    .bottom-bar {
      display: none;
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      height: calc(56px + env(safe-area-inset-bottom));
      padding-bottom: env(safe-area-inset-bottom);
      background: #0d0d1f;
      border-top: 1px solid rgba(255,255,255,0.08);
      z-index: 1000;
      justify-content: space-around;
      align-items: stretch;
    }
    .tab {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      background: none;
      border: none;
      color: rgba(255,255,255,0.45);
      cursor: pointer;
      font-size: 11px;
      font-family: inherit;
      padding: 0;
      transition: color 0.2s;
    }
    .tab svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }
    .tab.active {
      color: var(--accent, #00D4FF);
    }
    .tab:hover {
      color: rgba(255,255,255,0.8);
    }

    /* ── Switch layouts at 768px ── */
    @media (max-width: 768px) {
      nav {
        display: none;
      }
      .mobile-header {
        display: flex;
      }
      .bottom-bar {
        display: flex;
      }
    }
  `];render(){return B`
      <!-- Desktop top bar -->
      <nav role="navigation" aria-label="Main navigation">
        <span class="logo">Network Monitor</span>
        <div class="nav-links">
          <button
            class=${"dashboard"===this.currentView?"active":""}
            aria-current=${"dashboard"===this.currentView?"page":"false"}
            @click=${()=>this._navigate("dashboard")}
          >Devices</button>
          <button
            class=${"topology"===this.currentView?"active":""}
            aria-current=${"topology"===this.currentView?"page":"false"}
            @click=${()=>this._navigate("topology")}
          >Topology</button>
          <button
            class=${"pairing"===this.currentView?"active":""}
            aria-current=${"pairing"===this.currentView?"page":"false"}
            @click=${()=>this._navigate("pairing")}
          >Pairing</button>
          <button
            class=${"settings"===this.currentView?"active":""}
            aria-current=${"settings"===this.currentView?"page":"false"}
            @click=${()=>this._navigate("settings")}
          >Settings</button>
        </div>
        <span class="version">v0.2.1 build ${"4/16 23:35"}</span>
      </nav>

      <!-- Mobile simple header -->
      <div class="mobile-header" aria-hidden="true">
        <span class="logo">Network Monitor</span>
        <span class="version">build ${"4/16 23:35"}</span>
      </div>

      <!-- Mobile bottom tab bar -->
      <nav class="bottom-bar" role="navigation" aria-label="Main navigation">
        <button
          class="tab ${"dashboard"===this.currentView?"active":""}"
          aria-current=${"dashboard"===this.currentView?"page":"false"}
          @click=${()=>this._navigate("dashboard")}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 3h8v8H3V3zm0 10h8v8H3v-8zm10-10h8v8h-8V3zm0 10h8v8h-8v-8z"/>
          </svg>
          Devices
        </button>
        <button
          class="tab ${"topology"===this.currentView?"active":""}"
          aria-current=${"topology"===this.currentView?"page":"false"}
          @click=${()=>this._navigate("topology")}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm-7 9a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm14 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM5.24 13.56l1.43-.83A4 4 0 0 0 10 14.9V16a4 4 0 0 0 4 4 4 4 0 0 0 4-4v-1.1a4 4 0 0 0 3.33-2.17l1.43.83A6 6 0 0 1 17 19.93V20a6 6 0 0 1-10 0v-.07a6 6 0 0 1-5.76-5.54l1.43-.83zM12 6a4 4 0 0 0-3.85 2.93L6.72 8.1A6 6 0 0 1 12 4a6 6 0 0 1 5.28 4.1l-1.43.83A4 4 0 0 0 12 6z"/>
          </svg>
          Topology
        </button>
        <button
          class="tab ${"pairing"===this.currentView?"active":""}"
          aria-current=${"pairing"===this.currentView?"page":"false"}
          @click=${()=>this._navigate("pairing")}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 14a4 4 0 1 1 0-8h2v2H6a2 2 0 1 0 0 4h2v2H6zm4-3h4v-2h-4v2zm6-5h2a4 4 0 0 1 0 8h-2v-2h2a2 2 0 1 0 0-4h-2V6z"/>
          </svg>
          Pair
        </button>
        <button
          class="tab ${"settings"===this.currentView?"active":""}"
          aria-current=${"settings"===this.currentView?"page":"false"}
          @click=${()=>this._navigate("settings")}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19.14 12.94c.04-.3.06-.61.06-.94s-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96a7.02 7.02 0 0 0-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84a.48.48 0 0 0-.47.41l-.36 2.54a7.1 7.1 0 0 0-1.62.94l-2.39-.96a.48.48 0 0 0-.59.22L2.74 8.87a.47.47 0 0 0 .12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94L2.86 14.52a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.36 1.04.67 1.62.94l.36 2.54c.07.26.29.41.48.41h3.84c.26 0 .45-.18.47-.41l.36-2.54a7.1 7.1 0 0 0 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.47.47 0 0 0-.12-.61l-2.01-1.58zM12 15.6a3.6 3.6 0 1 1 0-7.2 3.6 3.6 0 0 1 0 7.2z"/>
          </svg>
          Settings
        </button>
      </nav>
    `}_navigate(e){this.dispatchEvent(new CustomEvent("view-change",{detail:{view:e}}))}}customElements.define("nav-bar",pt);const ht={linux:e=>B`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>`,windows:e=>B`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="currentColor"><path d="M3 12V6.75l6-1.32v6.48L3 12zm17-9v8.75l-10 .08V5.98L20 3zm-10 9.04l10 .12V21l-10-1.91v-5.05zM3 13l6 .09v6.72l-6-1.01V13z"/></svg>`,laptop:e=>B`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="currentColor"><path d="M20 18c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2h-4zM4 6h16v10H4V6z"/></svg>`,esp32:e=>B`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="currentColor"><path d="M7 2v11h3v9l7-12h-4l4-8z"/></svg>`,server:e=>B`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v-4H2v4zm2-3h2v2H4v-2zM2 4v4h20V4H2zm4 3H4V5h2v2zm-4 7h20v-4H2v4zm2-3h2v2H4v-2z"/></svg>`,generic:e=>B`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="currentColor"><path d="M21 2H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h7v2H8v2h8v-2h-2v-2h7c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H3V4h18v12z"/></svg>`},ut={linux:"#ffb74d",windows:"#4fc3f7",laptop:"#4fc3f7",esp32:"#04d65c",server:"#b388ff",generic:"rgba(255,255,255,0.4)"},gt={linux:"LNX",windows:"WIN",laptop:"WIN",esp32:"ESP",server:"SRV",generic:""},ft={linux:"badge-linux",windows:"badge-windows",laptop:"badge-windows",esp32:"badge-esp32",server:"badge-server",generic:"badge-generic"};function mt(e){const t=(e||"").toLowerCase();return t.includes("linux")||"raspberry_pi"===t?"linux":t.includes("windows")?"windows":t.includes("laptop")?"laptop":t.includes("esp")||t.includes("intercom")?"esp32":t.includes("server")||t.includes("nas")?"server":"generic"}function bt(e){return ut[mt(e)]}class vt extends le{static properties={selectedTags:{type:Array},_allTags:{type:Array,state:!0},_open:{type:Boolean,state:!0},_showCreate:{type:Boolean,state:!0},_newTagName:{type:String,state:!0},_creating:{type:Boolean,state:!0}};static styles=[ce,n`
    :host { display: inline-block; position: relative; }

    .trigger {
      background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: #fff;
      padding: 6px 14px; border-radius: 16px; cursor: pointer; font-size: 13px;
      transition: all 0.2s; display: flex; align-items: center; gap: 6px;
      user-select: none;
    }
    .trigger:hover { background: rgba(255,255,255,0.1); color: rgba(255,255,255,0.8); border-color: rgba(255,255,255,0.15); }
    .trigger.has-selected { border-color: #00D4FF; color: #00D4FF; }
    .arrow { font-size: 10px; }

    .dropdown {
      position: absolute; top: calc(100% + 4px); left: 0;
      background: var(--bg-surface); border: 1px solid var(--border-hover); border-radius: 8px;
      min-width: 200px; max-height: 280px; overflow-y: auto;
      z-index: 200; box-shadow: var(--shadow-dropdown);
    }

    .dropdown-item {
      display: flex; align-items: center; gap: 8px;
      padding: 8px 14px; cursor: pointer; font-size: 13px; color: rgba(255,255,255,0.8);
      transition: background 0.15s;
    }
    .dropdown-item:hover { background: rgba(255,255,255,0.1); }
    .checkbox {
      width: 16px; height: 16px; border: 1.5px solid rgba(255,255,255,0.12); border-radius: 3px;
      display: flex; align-items: center; justify-content: center; flex-shrink: 0;
      font-size: 11px; color: #0d0d1f; transition: all 0.15s;
    }
    .dropdown-item.checked .checkbox {
      background: #00D4FF; border-color: #00D4FF;
    }

    .dropdown-divider {
      border: none; border-top: 1px solid rgba(255,255,255,0.1); margin: 4px 0;
    }

    .create-row {
      padding: 8px 14px; display: flex; gap: 6px; align-items: center;
    }
    .create-link {
      font-size: 12px; color: #fff; cursor: pointer; transition: color 0.15s;
    }
    .create-link:hover { color: #00D4FF; }

    .create-input {
      flex: 1; background: #0d0d1f; border: 1px solid rgba(255,255,255,0.1);
      border-radius: 4px; color: #fff; padding: 4px 8px;
      font-size: 12px; min-width: 0;
    }
    .create-input:focus { outline: none; border-color: #00D4FF; }
    .create-btn {
      background: #00D4FF; border: none; color: #0d0d1f; padding: 4px 10px;
      border-radius: 4px; cursor: pointer; font-size: 12px; font-weight: 600;
      white-space: nowrap;
    }
    .create-btn:disabled { opacity: 0.5; cursor: default; }
    .cancel-btn {
      background: none; border: none; color: #fff; cursor: pointer;
      font-size: 16px; line-height: 1; padding: 0 2px;
    }
    .cancel-btn:hover { color: rgba(255,255,255,0.8); }

    .empty { padding: 12px 14px; color: #fff; font-size: 12px; text-align: center; }
  `];constructor(){super(),this.selectedTags=[],this._allTags=[],this._open=!1,this._showCreate=!1,this._newTagName="",this._creating=!1,this._onDocClick=this._onDocClick.bind(this)}connectedCallback(){super.connectedCallback(),this._loadTags(),document.addEventListener("click",this._onDocClick)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this._onDocClick)}async _loadTags(){try{const e=await Ve();Array.isArray(e)&&(this._allTags=e.map(e=>"string"==typeof e?e:e.tag).sort())}catch(e){console.error("Failed to load tags:",e)}}_onDocClick(e){if(!this._open)return;e.composedPath().includes(this)||(this._open=!1,this._showCreate=!1)}_toggle(e){e.stopPropagation(),this._open=!this._open,this._open||(this._showCreate=!1)}_toggleTag(e){(this.selectedTags||[]).includes(e)?this.dispatchEvent(new CustomEvent("tag-remove",{detail:{tag:e},bubbles:!0,composed:!0})):this.dispatchEvent(new CustomEvent("tag-add",{detail:{tag:e},bubbles:!0,composed:!0}))}async _createTag(){const e=this._newTagName.trim();if(e&&!this._creating){this._creating=!0;try{await qe(e),await this._loadTags(),this.dispatchEvent(new CustomEvent("tag-add",{detail:{tag:e},bubbles:!0,composed:!0})),this._newTagName="",this._showCreate=!1}catch(e){console.error("Failed to create tag:",e)}finally{this._creating=!1}}}render(){const e=this.selectedTags||[],t=e.length>0;return B`
      <button class="trigger ${t?"has-selected":""}" @click=${this._toggle}>
        Tags${t?` (${e.length})`:""}
        <span class="arrow">${this._open?"▲":"▼"}</span>
      </button>

      ${this._open?B`
        <div class="dropdown" @click=${e=>e.stopPropagation()}>
          ${0!==this._allTags.length||this._showCreate?this._allTags.map(t=>B`
              <div class="dropdown-item ${e.includes(t)?"checked":""}"
                @click=${()=>this._toggleTag(t)}>
                <span class="checkbox">${e.includes(t)?"✓":""}</span>
                ${t}
              </div>
            `):B`<div class="empty">No tags in registry</div>`}

          <hr class="dropdown-divider">

          ${this._showCreate?B`
            <div class="create-row">
              <input class="create-input" type="text" placeholder="New tag name..."
                .value=${this._newTagName}
                @input=${e=>this._newTagName=e.target.value}
                @keydown=${e=>"Enter"===e.key&&this._createTag()}
                autofocus>
              <button class="create-btn" ?disabled=${this._creating||!this._newTagName.trim()}
                @click=${this._createTag}>
                ${this._creating?"...":"Create"}
              </button>
              <button class="cancel-btn" @click=${()=>{this._showCreate=!1,this._newTagName=""}}>&times;</button>
            </div>
          `:B`
            <div class="create-row">
              <span class="create-link" @click=${()=>this._showCreate=!0}>+ Create new tag</span>
            </div>
          `}
        </div>
      `:""}
    `}}customElements.define("tag-picker",vt);const xt="u-off",_t="u-label",yt="width",wt="height",$t="top",kt="bottom",St="left",Ct="right",Et="#000",Tt=Et+"0",Dt="mousemove",At="mousedown",zt="mouseup",Mt="mouseenter",Ft="mouseleave",Pt="dblclick",Nt="change",Ot="dppxchange",It="--",Lt="undefined"!=typeof window,Gt=Lt?document:null,Ut=Lt?window:null,Rt=Lt?navigator:null;let jt,Bt;function Ht(e,t){if(null!=t){let i=e.classList;!i.contains(t)&&i.add(t)}}function Vt(e,t){let i=e.classList;i.contains(t)&&i.remove(t)}function qt(e,t,i){e.style[t]=i+"px"}function Wt(e,t,i,s){let o=Gt.createElement(e);return null!=t&&Ht(o,t),null!=i&&i.insertBefore(o,s),o}function Yt(e,t){return Wt("div",e,t)}const Jt=new WeakMap;function Xt(e,t,i,s,o){let n="translate("+t+"px,"+i+"px)";n!=Jt.get(e)&&(e.style.transform=n,Jt.set(e,n),t<0||i<0||t>s||i>o?Ht(e,xt):Vt(e,xt))}const Kt=new WeakMap;function Zt(e,t,i){let s=t+i;s!=Kt.get(e)&&(Kt.set(e,s),e.style.background=t,e.style.borderColor=i)}const Qt=new WeakMap;function ei(e,t,i,s){let o=t+""+i;o!=Qt.get(e)&&(Qt.set(e,o),e.style.height=i+"px",e.style.width=t+"px",e.style.marginLeft=s?-t/2+"px":0,e.style.marginTop=s?-i/2+"px":0)}const ti={passive:!0},ii={...ti,capture:!0};function si(e,t,i,s){t.addEventListener(e,i,s?ii:ti)}function oi(e,t,i,s){t.removeEventListener(e,i,ti)}function ni(e,t,i,s){let o;i=i||0;let n=(s=s||t.length-1)<=2147483647;for(;s-i>1;)o=n?i+s>>1:ki((i+s)/2),t[o]<e?i=o:s=o;return e-t[i]<=t[s]-e?i:s}function ri(e){return(t,i,s)=>{let o=-1,n=-1;for(let n=i;n<=s;n++)if(e(t[n])){o=n;break}for(let o=s;o>=i;o--)if(e(t[o])){n=o;break}return[o,n]}}Lt&&function e(){let t=devicePixelRatio;jt!=t&&(jt=t,Bt&&oi(Nt,Bt,e),Bt=matchMedia(`(min-resolution: ${jt-.001}dppx) and (max-resolution: ${jt+.001}dppx)`),si(Nt,Bt,e),Ut.dispatchEvent(new CustomEvent(Ot)))}();const ai=e=>null!=e,li=e=>null!=e&&e>0,di=ri(ai),ci=ri(li);function pi(e,t,i,s){let o=Ai(e),n=Ai(t);e==t&&(-1==o?(e*=i,t/=i):(e/=i,t*=i));let r=10==i?zi:Mi,a=1==n?Ci:ki,l=(1==o?ki:Ci)(r($i(e))),d=a(r($i(t))),c=Di(i,l),p=Di(i,d);return 10==i&&(l<0&&(c=Ji(c,-l)),d<0&&(p=Ji(p,-d))),s||2==i?(e=c*o,t=p*n):(e=Yi(e,c),t=Wi(t,p)),[e,t]}function hi(e,t,i,s){let o=pi(e,t,i,s);return 0==e&&(o[0]=0),0==t&&(o[1]=0),o}const ui={mode:3,pad:.1},gi={pad:0,soft:null,mode:0},fi={min:gi,max:gi};function mi(e,t,i,s){return ns(i)?vi(e,t,i):(gi.pad=i,gi.soft=s?0:null,gi.mode=s?3:0,vi(e,t,fi))}function bi(e,t){return null==e?t:e}function vi(e,t,i){let s=i.min,o=i.max,n=bi(s.pad,0),r=bi(o.pad,0),a=bi(s.hard,-Pi),l=bi(o.hard,Pi),d=bi(s.soft,Pi),c=bi(o.soft,-Pi),p=bi(s.mode,0),h=bi(o.mode,0),u=t-e,g=zi(u),f=Ti($i(e),$i(t)),m=zi(f),b=$i(m-g);(u<1e-24||b>10)&&(u=0,0!=e&&0!=t||(u=1e-24,2==p&&d!=Pi&&(n=0),2==h&&c!=-Pi&&(r=0)));let v=u||f||1e3,x=zi(v),_=Di(10,ki(x)),y=Ji(Yi(e-v*(0==u?0==e?.1:1:n),_/10),24),w=e>=d&&(1==p||3==p&&y<=d||2==p&&y>=d)?d:Pi,$=Ti(a,y<w&&e>=w?w:Ei(w,y)),k=Ji(Wi(t+v*(0==u?0==t?.1:1:r),_/10),24),S=t<=c&&(1==h||3==h&&k>=c||2==h&&k<=c)?c:-Pi,C=Ei(l,k>S&&t<=S?S:Ti(S,k));return $==C&&0==$&&(C=100),[$,C]}const xi=new Intl.NumberFormat(Lt?Rt.language:"en-US"),_i=e=>xi.format(e),yi=Math,wi=yi.PI,$i=yi.abs,ki=yi.floor,Si=yi.round,Ci=yi.ceil,Ei=yi.min,Ti=yi.max,Di=yi.pow,Ai=yi.sign,zi=yi.log10,Mi=yi.log2,Fi=(e,t=1)=>yi.asinh(e/t),Pi=1/0;function Ni(e){return 1+(0|zi((e^e>>31)-(e>>31)))}function Oi(e,t,i){return Ei(Ti(e,t),i)}function Ii(e){return"function"==typeof e}function Li(e){return Ii(e)?e:()=>e}const Gi=e=>e,Ui=(e,t)=>t,Ri=e=>null,ji=e=>!0,Bi=(e,t)=>e==t,Hi=/\.\d*?(?=9{6,}|0{6,})/gm,Vi=e=>{if(ss(e)||Xi.has(e))return e;const t=`${e}`,i=t.match(Hi);if(null==i)return e;let s=i[0].length-1;if(-1!=t.indexOf("e-")){let[e,i]=t.split("e");return+`${Vi(e)}e${i}`}return Ji(e,s)};function qi(e,t){return Vi(Ji(Vi(e/t))*t)}function Wi(e,t){return Vi(Ci(Vi(e/t))*t)}function Yi(e,t){return Vi(ki(Vi(e/t))*t)}function Ji(e,t=0){if(ss(e))return e;let i=10**t,s=e*i*(1+Number.EPSILON);return Si(s)/i}const Xi=new Map;function Ki(e){return((""+e).split(".")[1]||"").length}function Zi(e,t,i,s){let o=[],n=s.map(Ki);for(let r=t;r<i;r++){let t=$i(r),i=Ji(Di(e,r),t);for(let a=0;a<s.length;a++){let l=10==e?+`${s[a]}e${r}`:s[a]*i,d=(r>=0?0:t)+(r>=n[a]?0:n[a]),c=10==e?l:Ji(l,d);o.push(c),Xi.set(c,d)}}return o}const Qi={},es=[],ts=[null,null],is=Array.isArray,ss=Number.isInteger;function os(e){return"string"==typeof e}function ns(e){let t=!1;if(null!=e){let i=e.constructor;t=null==i||i==Object}return t}function rs(e){return null!=e&&"object"==typeof e}const as=Object.getPrototypeOf(Uint8Array),ls="__proto__";function ds(e,t=ns){let i;if(is(e)){let s=e.find(e=>null!=e);if(is(s)||t(s)){i=Array(e.length);for(let s=0;s<e.length;s++)i[s]=ds(e[s],t)}else i=e.slice()}else if(e instanceof as)i=e.slice();else if(t(e)){i={};for(let s in e)s!=ls&&(i[s]=ds(e[s],t))}else i=e;return i}function cs(e){let t=arguments;for(let i=1;i<t.length;i++){let s=t[i];for(let t in s)t!=ls&&(ns(e[t])?cs(e[t],ds(s[t])):e[t]=ds(s[t]))}return e}function ps(e,t,i){for(let s,o=0,n=-1;o<t.length;o++){let r=t[o];if(r>n){for(s=r-1;s>=0&&null==e[s];)e[s--]=null;for(s=r+1;s<i&&null==e[s];)e[n=s++]=null}}}const hs="undefined"==typeof queueMicrotask?e=>Promise.resolve().then(e):queueMicrotask;const us=["January","February","March","April","May","June","July","August","September","October","November","December"],gs=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];function fs(e){return e.slice(0,3)}const ms=gs.map(fs),bs=us.map(fs),vs={MMMM:us,MMM:bs,WWWW:gs,WWW:ms};function xs(e){return(e<10?"0":"")+e}const _s={YYYY:e=>e.getFullYear(),YY:e=>(e.getFullYear()+"").slice(2),MMMM:(e,t)=>t.MMMM[e.getMonth()],MMM:(e,t)=>t.MMM[e.getMonth()],MM:e=>xs(e.getMonth()+1),M:e=>e.getMonth()+1,DD:e=>xs(e.getDate()),D:e=>e.getDate(),WWWW:(e,t)=>t.WWWW[e.getDay()],WWW:(e,t)=>t.WWW[e.getDay()],HH:e=>xs(e.getHours()),H:e=>e.getHours(),h:e=>{let t=e.getHours();return 0==t?12:t>12?t-12:t},AA:e=>e.getHours()>=12?"PM":"AM",aa:e=>e.getHours()>=12?"pm":"am",a:e=>e.getHours()>=12?"p":"a",mm:e=>xs(e.getMinutes()),m:e=>e.getMinutes(),ss:e=>xs(e.getSeconds()),s:e=>e.getSeconds(),fff:e=>{return((t=e.getMilliseconds())<10?"00":t<100?"0":"")+t;var t}};function ys(e,t){t=t||vs;let i,s=[],o=/\{([a-z]+)\}|[^{]+/gi;for(;i=o.exec(e);)s.push("{"==i[0][0]?_s[i[1]]:i[0]);return e=>{let i="";for(let o=0;o<s.length;o++)i+="string"==typeof s[o]?s[o]:s[o](e,t);return i}}const ws=(new Intl.DateTimeFormat).resolvedOptions().timeZone;const $s=e=>e%1==0,ks=[1,2,2.5,5],Ss=Zi(10,-32,0,ks),Cs=Zi(10,0,32,ks),Es=Cs.filter($s),Ts=Ss.concat(Cs),Ds="{YYYY}",As="\n"+Ds,zs="{M}/{D}",Ms="\n"+zs,Fs=Ms+"/{YY}",Ps="{aa}",Ns="{h}:{mm}"+Ps,Os="\n"+Ns,Is=":{ss}",Ls=null;function Gs(e){let t=1e3*e,i=60*t,s=60*i,o=24*s,n=30*o,r=365*o;return[(1==e?Zi(10,0,3,ks).filter($s):Zi(10,-3,0,ks)).concat([t,5*t,10*t,15*t,30*t,i,5*i,10*i,15*i,30*i,s,2*s,3*s,4*s,6*s,8*s,12*s,o,2*o,3*o,4*o,5*o,6*o,7*o,8*o,9*o,10*o,15*o,n,2*n,3*n,4*n,6*n,r,2*r,5*r,10*r,25*r,50*r,100*r]),[[r,Ds,Ls,Ls,Ls,Ls,Ls,Ls,1],[28*o,"{MMM}",As,Ls,Ls,Ls,Ls,Ls,1],[o,zs,As,Ls,Ls,Ls,Ls,Ls,1],[s,"{h}"+Ps,Fs,Ls,Ms,Ls,Ls,Ls,1],[i,Ns,Fs,Ls,Ms,Ls,Ls,Ls,1],[t,Is,Fs+" "+Ns,Ls,Ms+" "+Ns,Ls,Os,Ls,1],[e,Is+".{fff}",Fs+" "+Ns,Ls,Ms+" "+Ns,Ls,Os,Ls,1]],function(t){return(a,l,d,c,p,h)=>{let u=[],g=p>=r,f=p>=n&&p<r,m=t(d),b=Ji(m*e,3),v=Ys(m.getFullYear(),g?0:m.getMonth(),f||g?1:m.getDate()),x=Ji(v*e,3);if(f||g){let i=f?p/n:0,s=g?p/r:0,o=b==x?b:Ji(Ys(v.getFullYear()+s,v.getMonth()+i,1)*e,3),a=new Date(Si(o/e)),l=a.getFullYear(),d=a.getMonth();for(let n=0;o<=c;n++){let r=Ys(l+s*n,d+i*n,1),a=r-t(Ji(r*e,3));o=Ji((+r+a)*e,3),o<=c&&u.push(o)}}else{let n=p>=o?o:p,r=x+(ki(d)-ki(b))+Wi(b-x,n);u.push(r);let g=t(r),f=g.getHours()+g.getMinutes()/i+g.getSeconds()/s,m=p/s,v=h/a.axes[l]._space;for(;r=Ji(r+p,1==e?0:3),!(r>c);)if(m>1){let e=ki(Ji(f+m,6))%24,i=t(r).getHours()-e;i>1&&(i=-1),r-=i*s,f=(f+m)%24,Ji((r-u[u.length-1])/p,3)*v>=.7&&u.push(r)}else u.push(r)}return u}}]}const[Us,Rs,js]=Gs(1),[Bs,Hs,Vs]=Gs(.001);function qs(e,t){return e.map(e=>e.map((i,s)=>0==s||8==s||null==i?i:t(1==s||0==e[8]?i:e[1]+i)))}function Ws(e,t){return(i,s,o,n,r)=>{let a,l,d,c,p,h,u=t.find(e=>r>=e[0])||t[t.length-1];return s.map(t=>{let i=e(t),s=i.getFullYear(),o=i.getMonth(),n=i.getDate(),r=i.getHours(),g=i.getMinutes(),f=i.getSeconds(),m=s!=a&&u[2]||o!=l&&u[3]||n!=d&&u[4]||r!=c&&u[5]||g!=p&&u[6]||f!=h&&u[7]||u[1];return a=s,l=o,d=n,c=r,p=g,h=f,m(i)})}}function Ys(e,t,i){return new Date(e,t,i)}function Js(e,t){return t(e)}Zi(2,-53,53,[1]);function Xs(e,t){return(i,s,o,n)=>null==n?It:t(e(s))}const Ks={show:!0,live:!0,isolate:!1,mount:()=>{},markers:{show:!0,width:2,stroke:function(e,t){let i=e.series[t];return i.width?i.stroke(e,t):i.points.width?i.points.stroke(e,t):null},fill:function(e,t){return e.series[t].fill(e,t)},dash:"solid"},idx:null,idxs:null,values:[]};const Zs=[0,0];function Qs(e,t,i,s=!0){return e=>{0==e.button&&(!s||e.target==t)&&i(e)}}function eo(e,t,i,s=!0){return e=>{(!s||e.target==t)&&i(e)}}const to={show:!0,x:!0,y:!0,lock:!1,move:function(e,t,i){return Zs[0]=t,Zs[1]=i,Zs},points:{one:!1,show:function(e,t){let i=e.cursor.points,s=Yt(),o=i.size(e,t);qt(s,yt,o),qt(s,wt,o);let n=o/-2;qt(s,"marginLeft",n),qt(s,"marginTop",n);let r=i.width(e,t,o);return r&&qt(s,"borderWidth",r),s},size:function(e,t){return e.series[t].points.size},width:0,stroke:function(e,t){let i=e.series[t].points;return i._stroke||i._fill},fill:function(e,t){let i=e.series[t].points;return i._fill||i._stroke}},bind:{mousedown:Qs,mouseup:Qs,click:Qs,dblclick:Qs,mousemove:eo,mouseleave:eo,mouseenter:eo},drag:{setScale:!0,x:!0,y:!1,dist:0,uni:null,click:(e,t)=>{t.stopPropagation(),t.stopImmediatePropagation()},_x:!1,_y:!1},focus:{dist:(e,t,i,s,o)=>s-o,prox:-1,bias:0},hover:{skip:[void 0],prox:null,bias:0},left:-10,top:-10,idx:null,dataIdx:null,idxs:null,event:null},io={show:!0,stroke:"rgba(0,0,0,0.07)",width:2},so=cs({},io,{filter:Ui}),oo=cs({},so,{size:10}),no=cs({},io,{show:!1}),ro='12px system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',ao="bold "+ro,lo={show:!0,scale:"x",stroke:Et,space:50,gap:5,alignTo:1,size:50,labelGap:0,labelSize:30,labelFont:ao,side:2,grid:so,ticks:oo,border:no,font:ro,lineGap:1.5,rotate:0},co={show:!0,scale:"x",auto:!1,sorted:1,min:Pi,max:-Pi,idxs:[]};function po(e,t,i,s,o){return t.map(e=>null==e?"":_i(e))}function ho(e,t,i,s,o,n,r){let a=[],l=Xi.get(o)||0;for(let e=i=r?i:Ji(Wi(i,o),l);e<=s;e=Ji(e+o,l))a.push(Object.is(e,-0)?0:e);return a}function uo(e,t,i,s,o,n,r){const a=[],l=e.scales[e.axes[t].scale].log,d=ki((10==l?zi:Mi)(i));o=Di(l,d),10==l&&(o=Ts[ni(o,Ts)]);let c=i,p=o*l;10==l&&(p=Ts[ni(p,Ts)]);do{a.push(c),c+=o,10!=l||Xi.has(c)||(c=Ji(c,Xi.get(o))),c>=p&&(p=(o=c)*l,10==l&&(p=Ts[ni(p,Ts)]))}while(c<=s);return a}function go(e,t,i,s,o,n,r){let a=e.scales[e.axes[t].scale].asinh,l=s>a?uo(e,t,Ti(a,i),s,o):[a],d=s>=0&&i<=0?[0]:[];return(i<-a?uo(e,t,Ti(a,-s),-i,o):[a]).reverse().map(e=>-e).concat(d,l)}const fo=/./,mo=/[12357]/,bo=/[125]/,vo=/1/,xo=(e,t,i,s)=>e.map((e,o)=>4==t&&0==e||o%s==0&&i.test(e.toExponential()[e<0?1:0])?e:null);function _o(e,t,i,s,o){let n=e.axes[i],r=n.scale,a=e.scales[r],l=e.valToPos,d=n._space,c=l(10,r),p=l(9,r)-c>=d?fo:l(7,r)-c>=d?mo:l(5,r)-c>=d?bo:vo;if(p==vo){let e=$i(l(1,r)-c);if(e<d)return xo(t.slice().reverse(),a.distr,p,Ci(d/e)).reverse()}return xo(t,a.distr,p,1)}function yo(e,t,i,s,o){let n=e.axes[i],r=n.scale,a=n._space,l=e.valToPos,d=$i(l(1,r)-l(2,r));return d<a?xo(t.slice().reverse(),3,fo,Ci(a/d)).reverse():t}function wo(e,t,i,s){return null==s?It:null==t?"":_i(t)}const $o={show:!0,scale:"y",stroke:Et,space:30,gap:5,alignTo:1,size:50,labelGap:0,labelSize:30,labelFont:ao,side:3,grid:so,ticks:oo,border:no,font:ro,lineGap:1.5,rotate:0};const ko={scale:null,auto:!0,sorted:0,min:Pi,max:-Pi},So=(e,t,i,s,o)=>o,Co={show:!0,auto:!0,sorted:0,gaps:So,alpha:1,facets:[cs({},ko,{scale:"x"}),cs({},ko,{scale:"y"})]},Eo={scale:"y",auto:!0,sorted:0,show:!0,spanGaps:!1,gaps:So,alpha:1,points:{show:function(e,t){let{scale:i,idxs:s}=e.series[0],o=e._data[0],n=e.valToPos(o[s[0]],i,!0),r=e.valToPos(o[s[1]],i,!0),a=$i(r-n)/(e.series[t].points.space*jt);return s[1]-s[0]<=a},filter:null},values:null,min:Pi,max:-Pi,idxs:[],path:null,clip:null};function To(e,t,i,s,o){return i/10}const Do={time:!0,auto:!0,distr:1,log:10,asinh:1,min:null,max:null,dir:1,ori:0},Ao=cs({},Do,{time:!1,ori:1}),zo={};function Mo(e,t){let i=zo[e];return i||(i={key:e,plots:[],sub(e){i.plots.push(e)},unsub(e){i.plots=i.plots.filter(t=>t!=e)},pub(e,t,s,o,n,r,a){for(let l=0;l<i.plots.length;l++)i.plots[l]!=t&&i.plots[l].pub(e,t,s,o,n,r,a)}},null!=e&&(zo[e]=i)),i}function Fo(e,t,i){const s=e.mode,o=e.series[t],n=2==s?e._data[t]:e._data,r=e.scales,a=e.bbox;let l=n[0],d=2==s?n[1]:n[t],c=2==s?r[o.facets[0].scale]:r[e.series[0].scale],p=2==s?r[o.facets[1].scale]:r[o.scale],h=a.left,u=a.top,g=a.width,f=a.height,m=e.valToPosH,b=e.valToPosV;return 0==c.ori?i(o,l,d,c,p,m,b,h,u,g,f,Ro,Bo,Vo,Wo,Jo):i(o,l,d,c,p,b,m,u,h,f,g,jo,Ho,qo,Yo,Xo)}function Po(e,t){let i=0,s=0,o=bi(e.bands,es);for(let e=0;e<o.length;e++){let n=o[e];n.series[0]==t?i=n.dir:n.series[1]==t&&(1==n.dir?s|=1:s|=2)}return[i,1==s?-1:2==s?1:3==s?2:0]}function No(e,t,i,s,o){let n=e.mode,r=e.series[t],a=2==n?r.facets[1].scale:r.scale,l=e.scales[a];return-1==o?l.min:1==o?l.max:3==l.distr?1==l.dir?l.min:l.max:0}function Oo(e,t,i,s,o,n){return Fo(e,t,(e,t,r,a,l,d,c,p,h,u,g)=>{let f=e.pxRound;const m=a.dir*(0==a.ori?1:-1),b=0==a.ori?Bo:Ho;let v,x;1==m?(v=i,x=s):(v=s,x=i);let _=f(d(t[v],a,u,p)),y=f(c(r[v],l,g,h)),w=f(d(t[x],a,u,p)),$=f(c(1==n?l.max:l.min,l,g,h)),k=new Path2D(o);return b(k,w,$),b(k,_,$),b(k,_,y),k})}function Io(e,t,i,s,o,n){let r=null;if(e.length>0){r=new Path2D;const a=0==t?Vo:qo;let l=i;for(let t=0;t<e.length;t++){let i=e[t];if(i[1]>i[0]){let e=i[0]-l;e>0&&a(r,l,s,e,s+n),l=i[1]}}let d=i+o-l,c=10;d>0&&a(r,l,s-c/2,d,s+n+c)}return r}function Lo(e,t,i,s,o,n,r){let a=[],l=e.length;for(let d=1==o?i:s;d>=i&&d<=s;d+=o){if(null===t[d]){let c=d,p=d;if(1==o)for(;++d<=s&&null===t[d];)p=d;else for(;--d>=i&&null===t[d];)p=d;let h=n(e[c]),u=p==c?h:n(e[p]),g=c-o;h=r<=0&&g>=0&&g<l?n(e[g]):h;let f=p+o;u=r>=0&&f>=0&&f<l?n(e[f]):u,u>=h&&a.push([h,u])}}return a}function Go(e){return 0==e?Gi:1==e?Si:t=>qi(t,e)}function Uo(e){let t=0==e?Ro:jo,i=0==e?(e,t,i,s,o,n)=>{e.arcTo(t,i,s,o,n)}:(e,t,i,s,o,n)=>{e.arcTo(i,t,o,s,n)},s=0==e?(e,t,i,s,o)=>{e.rect(t,i,s,o)}:(e,t,i,s,o)=>{e.rect(i,t,o,s)};return(e,o,n,r,a,l=0,d=0)=>{0==l&&0==d?s(e,o,n,r,a):(l=Ei(l,r/2,a/2),d=Ei(d,r/2,a/2),t(e,o+l,n),i(e,o+r,n,o+r,n+a,l),i(e,o+r,n+a,o,n+a,d),i(e,o,n+a,o,n,d),i(e,o,n,o+r,n,l),e.closePath())}}const Ro=(e,t,i)=>{e.moveTo(t,i)},jo=(e,t,i)=>{e.moveTo(i,t)},Bo=(e,t,i)=>{e.lineTo(t,i)},Ho=(e,t,i)=>{e.lineTo(i,t)},Vo=Uo(0),qo=Uo(1),Wo=(e,t,i,s,o,n)=>{e.arc(t,i,s,o,n)},Yo=(e,t,i,s,o,n)=>{e.arc(i,t,s,o,n)},Jo=(e,t,i,s,o,n,r)=>{e.bezierCurveTo(t,i,s,o,n,r)},Xo=(e,t,i,s,o,n,r)=>{e.bezierCurveTo(i,t,o,s,r,n)};function Ko(e){return(e,t,i,s,o)=>Fo(e,t,(t,n,r,a,l,d,c,p,h,u,g)=>{let f,m,{pxRound:b,points:v}=t;0==a.ori?(f=Ro,m=Wo):(f=jo,m=Yo);const x=Ji(v.width*jt,3);let _=(v.size-v.width)/2*jt,y=Ji(2*_,3),w=new Path2D,$=new Path2D,{left:k,top:S,width:C,height:E}=e.bbox;Vo($,k-y,S-y,C+2*y,E+2*y);const T=e=>{if(null!=r[e]){let t=b(d(n[e],a,u,p)),i=b(c(r[e],l,g,h));f(w,t+_,i),m(w,t,i,_,0,2*wi)}};if(o)o.forEach(T);else for(let e=i;e<=s;e++)T(e);return{stroke:x>0?w:null,fill:w,clip:$,flags:3}})}function Zo(e){return(t,i,s,o,n,r)=>{s!=o&&(n!=s&&r!=s&&e(t,i,s),n!=o&&r!=o&&e(t,i,o),e(t,i,r))}}const Qo=Zo(Bo),en=Zo(Ho);function tn(e){const t=bi(e?.alignGaps,0);return(e,i,s,o)=>Fo(e,i,(n,r,a,l,d,c,p,h,u,g,f)=>{[s,o]=di(a,s,o);let m,b,v=n.pxRound,x=e=>v(c(e,l,g,h)),_=e=>v(p(e,d,f,u));0==l.ori?(m=Bo,b=Qo):(m=Ho,b=en);const y=l.dir*(0==l.ori?1:-1),w={stroke:new Path2D,fill:null,clip:null,band:null,gaps:null,flags:1},$=w.stroke;let k=!1;if(o-s>=4*g){let t,i,n,d=t=>e.posToVal(t,l.key,!0),c=null,p=null,h=x(r[1==y?s:o]),u=x(r[s]),g=x(r[o]),f=d(1==y?u+1:g-1);for(let e=1==y?s:o;e>=s&&e<=o;e+=y){let s=r[e],o=(1==y?s<f:s>f)?h:x(s),n=a[e];o==h?null!=n?(i=n,null==c?(m($,o,_(i)),t=c=p=i):i<c?c=i:i>p&&(p=i)):null===n&&(k=!0):(null!=c&&b($,h,_(c),_(p),_(t),_(i)),null!=n?(i=n,m($,o,_(i)),c=p=t=i):(c=p=null,null===n&&(k=!0)),h=o,f=d(h+y))}null!=c&&c!=p&&n!=h&&b($,h,_(c),_(p),_(t),_(i))}else for(let e=1==y?s:o;e>=s&&e<=o;e+=y){let t=a[e];null===t?k=!0:null!=t&&m($,x(r[e]),_(t))}let[S,C]=Po(e,i);if(null!=n.fill||0!=S){let t=w.fill=new Path2D($),a=_(n.fillTo(e,i,n.min,n.max,S)),l=x(r[s]),d=x(r[o]);-1==y&&([d,l]=[l,d]),m(t,d,a),m(t,l,a)}if(!n.spanGaps){let d=[];k&&d.push(...Lo(r,a,s,o,y,x,t)),w.gaps=d=n.gaps(e,i,s,o,d),w.clip=Io(d,l.ori,h,u,g,f)}return 0!=C&&(w.band=2==C?[Oo(e,i,s,o,$,-1),Oo(e,i,s,o,$,1)]:Oo(e,i,s,o,$,C)),w})}function sn(e,t,i,s,o,n,r=Pi){if(e.length>1){let a=null;for(let l=0,d=1/0;l<e.length;l++)if(void 0!==t[l]){if(null!=a){let t=$i(e[l]-e[a]);t<d&&(d=t,r=$i(i(e[l],s,o,n)-i(e[a],s,o,n)))}a=l}}return r}function on(e,t,i,s,o,n){const r=e.length;if(r<2)return null;const a=new Path2D;if(i(a,e[0],t[0]),2==r)s(a,e[1],t[1]);else{let i=Array(r),s=Array(r-1),n=Array(r-1),l=Array(r-1);for(let i=0;i<r-1;i++)n[i]=t[i+1]-t[i],l[i]=e[i+1]-e[i],s[i]=n[i]/l[i];i[0]=s[0];for(let e=1;e<r-1;e++)0===s[e]||0===s[e-1]||s[e-1]>0!=s[e]>0?i[e]=0:(i[e]=3*(l[e-1]+l[e])/((2*l[e]+l[e-1])/s[e-1]+(l[e]+2*l[e-1])/s[e]),isFinite(i[e])||(i[e]=0));i[r-1]=s[r-2];for(let s=0;s<r-1;s++)o(a,e[s]+l[s]/3,t[s]+i[s]*l[s]/3,e[s+1]-l[s]/3,t[s+1]-i[s+1]*l[s]/3,e[s+1],t[s+1])}return a}const nn=new Set;function rn(){for(let e of nn)e.syncRect(!0)}Lt&&(si("resize",Ut,rn),si("scroll",Ut,rn,!0),si(Ot,Ut,()=>{yn.pxRatio=jt}));const an=tn(),ln=Ko();function dn(e,t,i,s){return(s?[e[0],e[1]].concat(e.slice(2)):[e[0]].concat(e.slice(1))).map((e,s)=>cn(e,s,t,i))}function cn(e,t,i,s){return cs({},0==t?i:s,e)}function pn(e,t,i){return null==t?ts:[t,i]}const hn=pn;function un(e,t,i){return null==t?ts:mi(t,i,.1,!0)}function gn(e,t,i,s){return null==t?ts:pi(t,i,e.scales[s].log,!1)}const fn=gn;function mn(e,t,i,s){return null==t?ts:hi(t,i,e.scales[s].log,!1)}const bn=mn;function vn(e,t,i,s,o){let n=Ti(Ni(e),Ni(t)),r=t-e,a=ni(o/s*r,i);do{let e=i[a],t=s*e/r;if(t>=o&&n+(e<5?Xi.get(e):0)<=17)return[e,t]}while(++a<i.length);return[0,0]}function xn(e){let t,i;return[e=e.replace(/(\d+)px/,(e,s)=>(t=Si((i=+s)*jt))+"px"),t,i]}function _n(e){e.show&&[e.font,e.labelFont].forEach(e=>{let t=Ji(e[2]*jt,1);e[0]=e[0].replace(/[0-9.]+px/,t+"px"),e[1]=t})}function yn(e,t,i){const s={mode:bi(e.mode,1)},o=s.mode;function n(e,t,i,s){let o=t.valToPct(e);return s+i*(-1==t.dir?1-o:o)}function r(e,t,i,s){let o=t.valToPct(e);return s+i*(-1==t.dir?o:1-o)}function a(e,t,i,s){return 0==t.ori?n(e,t,i,s):r(e,t,i,s)}s.valToPosH=n,s.valToPosV=r;let l=!1;s.status=0;const d=s.root=Yt("uplot");if(null!=e.id&&(d.id=e.id),Ht(d,e.class),e.title){Yt("u-title",d).textContent=e.title}const c=Wt("canvas"),p=s.ctx=c.getContext("2d"),h=Yt("u-wrap",d);si("click",h,e=>{if(e.target===g){(ii!=Jt||ri!=Kt)&&Ni.click(s,e)}},!0);const u=s.under=Yt("u-under",h);h.appendChild(c);const g=s.over=Yt("u-over",h),f=+bi((e=ds(e)).pxAlign,1),m=Go(f);(e.plugins||[]).forEach(t=>{t.opts&&(e=t.opts(s,e)||e)});const b=e.ms||.001,v=s.series=1==o?dn(e.series||[],co,Eo,!1):function(e,t){return e.map((e,i)=>0==i?{}:cs({},t,e))}(e.series||[null],Co),x=s.axes=dn(e.axes||[],lo,$o,!0),_=s.scales={},y=s.bands=e.bands||[];y.forEach(e=>{e.fill=Li(e.fill||null),e.dir=bi(e.dir,-1)});const w=2==o?v[1].facets[0].scale:v[0].scale,$={axes:function(){for(let e=0;e<x.length;e++){let t=x[e];if(!t.show||!t._show)continue;let i,o,n=t.side,r=n%2,l=t.stroke(s,e),d=0==n||3==n?-1:1,[c,h]=t._found;if(null!=t.label){let a=t.labelGap*d,u=Si((t._lpos+a)*jt);nt(t.labelFont[0],l,"center",2==n?$t:kt),p.save(),1==r?(i=o=0,p.translate(u,Si(ge+me/2)),p.rotate((3==n?-wi:wi)/2)):(i=Si(ue+fe/2),o=u);let g=Ii(t.label)?t.label(s,e,c,h):t.label;p.fillText(g,i,o),p.restore()}if(0==h)continue;let u=_[t.scale],g=0==r?fe:me,f=0==r?ue:ge,b=t._splits,v=2==u.distr?b.map(e=>et[e]):b,y=2==u.distr?et[b[1]]-et[b[0]]:c,w=t.ticks,$=t.border,k=w.show?w.size:0,S=Si(k*jt),C=Si((2==t.alignTo?t._size-k-t.gap:t.gap)*jt),E=t._rotate*-wi/180,T=m(t._pos*jt),D=T+(S+C)*d;o=0==r?D:0,i=1==r?D:0,nt(t.font[0],l,1==t.align?St:2==t.align?Ct:E>0?St:E<0?Ct:0==r?"center":3==n?Ct:St,E||1==r?"middle":2==n?$t:kt);let A=t.font[1]*t.lineGap,z=b.map(e=>m(a(e,u,g,f))),M=t._values;for(let e=0;e<M.length;e++){let t=M[e];if(null!=t){0==r?i=z[e]:o=z[e],t=""+t;let s=-1==t.indexOf("\n")?[t]:t.split(/\n/gm);for(let e=0;e<s.length;e++){let t=s[e];E?(p.save(),p.translate(i,o+e*A),p.rotate(E),p.fillText(t,0,0),p.restore()):p.fillText(t,i,o+e*A)}}}w.show&&gt(z,w.filter(s,v,e,h,y),r,n,T,S,Ji(w.width*jt,3),w.stroke(s,e),w.dash,w.cap);let F=t.grid;F.show&&gt(z,F.filter(s,v,e,h,y),r,0==r?2:1,0==r?ge:ue,0==r?me:fe,Ji(F.width*jt,3),F.stroke(s,e),F.dash,F.cap),$.show&&gt([T],[1],0==r?1:0,0==r?1:2,1==r?ge:ue,1==r?me:fe,Ji($.width*jt,3),$.stroke(s,e),$.dash,$.cap)}Zs("drawAxes")},series:function(){if(Ue>0){let e=v.some(e=>e._focus)&&Qe!=Te.alpha;e&&(p.globalAlpha=Qe=Te.alpha),v.forEach((e,i)=>{if(i>0&&e.show&&(lt(i,!1),lt(i,!0),null==e._paths)){let n=Qe;Qe!=e.alpha&&(p.globalAlpha=Qe=e.alpha);let r=2==o?[0,t[i][0].length-1]:function(e){let t=Oi(Re-1,0,Ue-1),i=Oi(je+1,0,Ue-1);for(;null==e[t]&&t>0;)t--;for(;null==e[i]&&i<Ue-1;)i++;return[t,i]}(t[i]);e._paths=e.paths(s,i,r[0],r[1]),Qe!=n&&(p.globalAlpha=Qe=n)}}),v.forEach((e,t)=>{if(t>0&&e.show){let i=Qe;Qe!=e.alpha&&(p.globalAlpha=Qe=e.alpha),null!=e._paths&&dt(t,!1);{let i=null!=e._paths?e._paths.gaps:null,o=e.points.show(s,t,Re,je,i),n=e.points.filter(s,t,o,i);(o||n)&&(e.points._paths=e.points.paths(s,t,Re,je,n),dt(t,!0))}Qe!=i&&(p.globalAlpha=Qe=i),Zs("drawSeries",t)}}),e&&(p.globalAlpha=Qe=1)}}},k=(e.drawOrder||["axes","series"]).map(e=>$[e]);function S(e){const t=3==e.distr?t=>zi(t>0?t:e.clamp(s,t,e.min,e.max,e.key)):4==e.distr?t=>Fi(t,e.asinh):100==e.distr?t=>e.fwd(t):e=>e;return i=>{let s=t(i),{_min:o,_max:n}=e;return(s-o)/(n-o)}}function C(t){let i=_[t];if(null==i){let s=(e.scales||Qi)[t]||Qi;if(null!=s.from){C(s.from);let e=cs({},_[s.from],s,{key:t});e.valToPct=S(e),_[t]=e}else{i=_[t]=cs({},t==w?Do:Ao,s),i.key=t;let e=i.time,n=i.range,r=is(n);if((t!=w||2==o&&!e)&&(!r||null!=n[0]&&null!=n[1]||(n={min:null==n[0]?ui:{mode:1,hard:n[0],soft:n[0]},max:null==n[1]?ui:{mode:1,hard:n[1],soft:n[1]}},r=!1),!r&&ns(n))){let e=n;n=(t,i,s)=>null==i?ts:mi(i,s,e)}i.range=Li(n||(e?hn:t==w?3==i.distr?fn:4==i.distr?bn:pn:3==i.distr?gn:4==i.distr?mn:un)),i.auto=Li(!r&&i.auto),i.clamp=Li(i.clamp||To),i._min=i._max=null,i.valToPct=S(i)}}}C("x"),C("y"),1==o&&v.forEach(e=>{C(e.scale)}),x.forEach(e=>{C(e.scale)});for(let t in e.scales)C(t);const E=_[w],T=E.distr;let D,A;0==E.ori?(Ht(d,"u-hz"),D=n,A=r):(Ht(d,"u-vt"),D=r,A=n);const z={};for(let e in _){let t=_[e];null==t.min&&null==t.max||(z[e]={min:t.min,max:t.max},t.min=t.max=null)}const M=e.tzDate||(e=>new Date(Si(e/b))),F=e.fmtDate||ys,P=1==b?js(M):Vs(M),N=Ws(M,qs(1==b?Rs:Hs,F)),O=Xs(M,Js("{YYYY}-{MM}-{DD} {h}:{mm}{aa}",F)),I=[],L=s.legend=cs({},Ks,e.legend),G=s.cursor=cs({},to,{drag:{y:2==o}},e.cursor),U=L.show,R=G.show,j=L.markers;let B,H,V;L.idxs=I,j.width=Li(j.width),j.dash=Li(j.dash),j.stroke=Li(j.stroke),j.fill=Li(j.fill);let q,W=[],Y=[],J=!1,X={};if(L.live){const e=v[1]?v[1].values:null;J=null!=e,q=J?e(s,1,0):{_:0};for(let e in q)X[e]=It}if(U)if(B=Wt("table","u-legend",d),V=Wt("tbody",null,B),L.mount(s,B),J){H=Wt("thead",null,B,V);let e=Wt("tr",null,H);for(var K in Wt("th",null,e),q)Wt("th",_t,e).textContent=K}else Ht(B,"u-inline"),L.live&&Ht(B,"u-live");const Z={show:!0},Q={show:!1};const ee=new Map;function te(e,t,i,o=!0){const n=ee.get(t)||{},r=G.bind[e](s,t,i,o);r&&(si(e,t,n[e]=r),ee.set(t,n))}function ie(e,t,i){const s=ee.get(t)||{};for(let i in s)null!=e&&i!=e||(oi(i,t,s[i]),delete s[i]);null==e&&ee.delete(t)}let se=0,oe=0,ne=0,re=0,ae=0,le=0,de=ae,ce=le,pe=ne,he=re,ue=0,ge=0,fe=0,me=0;s.bbox={};let be=!1,ve=!1,xe=!1,_e=!1,ye=!1,we=!1;function $e(e,t,i){(i||e!=s.width||t!=s.height)&&ke(e,t),bt(!1),xe=!0,ve=!0,_i()}function ke(e,t){s.width=se=ne=e,s.height=oe=re=t,ae=le=0,function(){let e=!1,t=!1,i=!1,s=!1;x.forEach((o,n)=>{if(o.show&&o._show){let{side:n,_size:r}=o,a=n%2,l=r+(null!=o.label?o.labelSize:0);l>0&&(a?(ne-=l,3==n?(ae+=l,s=!0):i=!0):(re-=l,0==n?(le+=l,e=!0):t=!0))}}),Oe[0]=e,Oe[1]=i,Oe[2]=t,Oe[3]=s,ne-=Ge[1]+Ge[3],ae+=Ge[3],re-=Ge[2]+Ge[0],le+=Ge[0]}(),function(){let e=ae+ne,t=le+re,i=ae,s=le;function o(o,n){switch(o){case 1:return e+=n,e-n;case 2:return t+=n,t-n;case 3:return i-=n,i+n;case 0:return s-=n,s+n}}x.forEach((e,t)=>{if(e.show&&e._show){let t=e.side;e._pos=o(t,e._size),null!=e.label&&(e._lpos=o(t,e.labelSize))}})}();let i=s.bbox;ue=i.left=qi(ae*jt,.5),ge=i.top=qi(le*jt,.5),fe=i.width=qi(ne*jt,.5),me=i.height=qi(re*jt,.5)}const Se=3;if(s.setSize=function({width:e,height:t}){$e(e,t)},null==G.dataIdx){let e=G.hover,i=e.skip=new Set(e.skip??[]);i.add(void 0);let s=e.prox=Li(e.prox),o=e.bias??=0;G.dataIdx=(e,n,r,a)=>{if(0==n)return r;let l=r,d=s(e,n,r,a)??Pi,c=d>=0&&d<Pi,p=0==E.ori?ne:re,h=G.left,u=t[0],g=t[n];if(i.has(g[r])){l=null;let e,t=null,s=null;if(0==o||-1==o)for(e=r;null==t&&e-- >0;)i.has(g[e])||(t=e);if(0==o||1==o)for(e=r;null==s&&e++<g.length;)i.has(g[e])||(s=e);if(null!=t||null!=s)if(c){let e=h-(null==t?-1/0:D(u[t],E,p,0)),i=(null==s?1/0:D(u[s],E,p,0))-h;e<=i?e<=d&&(l=t):i<=d&&(l=s)}else l=null==s?t:null==t?s:r-t<=s-r?t:s}else if(c){$i(h-D(u[r],E,p,0))>d&&(l=null)}return l}}const Ce=e=>{G.event=e};G.idxs=I,G._lock=!1;let Ee=G.points;Ee.show=Li(Ee.show),Ee.size=Li(Ee.size),Ee.stroke=Li(Ee.stroke),Ee.width=Li(Ee.width),Ee.fill=Li(Ee.fill);const Te=s.focus=cs({},e.focus||{alpha:.3},G.focus),De=Te.prox>=0,Ae=De&&Ee.one;let ze=[],Me=[],Fe=[];function Pe(e,t){let i=Ee.show(s,t);if(i instanceof HTMLElement)return Ht(i,"u-cursor-pt"),Ht(i,e.class),Xt(i,-10,-10,ne,re),g.insertBefore(i,ze[t]),i}function Ne(e,t){if(1==o||t>0){let t=1==o&&_[e.scale].time,i=e.value;e.value=t?os(i)?Xs(M,Js(i,F)):i||O:i||wo,e.label=e.label||(t?"Time":"Value")}if(Ae||t>0){e.width=null==e.width?1:e.width,e.paths=e.paths||an||Ri,e.fillTo=Li(e.fillTo||No),e.pxAlign=+bi(e.pxAlign,f),e.pxRound=Go(e.pxAlign),e.stroke=Li(e.stroke||null),e.fill=Li(e.fill||null),e._stroke=e._fill=e._paths=e._focus=null;let t=Ji((3+2*(Ti(1,e.width)||1))*1,3),i=e.points=cs({},{size:t,width:Ti(1,.2*t),stroke:e.stroke,space:2*t,paths:ln,_stroke:null,_fill:null},e.points);i.show=Li(i.show),i.filter=Li(i.filter),i.fill=Li(i.fill),i.stroke=Li(i.stroke),i.paths=Li(i.paths),i.pxAlign=e.pxAlign}if(U){let i=function(e,t){if(0==t&&(J||!L.live||2==o))return ts;let i=[],n=Wt("tr","u-series",V,V.childNodes[t]);Ht(n,e.class),e.show||Ht(n,xt);let r=Wt("th",null,n);if(j.show){let e=Yt("u-marker",r);if(t>0){let i=j.width(s,t);i&&(e.style.border=i+"px "+j.dash(s,t)+" "+j.stroke(s,t)),e.style.background=j.fill(s,t)}}let a=Yt(_t,r);for(var l in e.label instanceof HTMLElement?a.appendChild(e.label):a.textContent=e.label,t>0&&(j.show||(a.style.color=e.width>0?j.stroke(s,t):j.fill(s,t)),te("click",r,t=>{if(G._lock)return;Ce(t);let i=v.indexOf(e);if((t.ctrlKey||t.metaKey)!=L.isolate){let e=v.some((e,t)=>t>0&&t!=i&&e.show);v.forEach((t,s)=>{s>0&&ss(s,e?s==i?Z:Q:Z,!0,eo.setSeries)})}else ss(i,{show:!e.show},!0,eo.setSeries)},!1),De&&te(Mt,r,t=>{G._lock||(Ce(t),ss(v.indexOf(e),us,!0,eo.setSeries))},!1)),q){let e=Wt("td","u-value",n);e.textContent="--",i.push(e)}return[n,i]}(e,t);W.splice(t,0,i[0]),Y.splice(t,0,i[1]),L.values.push(null)}if(R){I.splice(t,0,null);let i=null;Ae?0==t&&(i=Pe(e,t)):t>0&&(i=Pe(e,t)),ze.splice(t,0,i),Me.splice(t,0,0),Fe.splice(t,0,0)}Zs("addSeries",t)}s.addSeries=function(e,t){t=null==t?v.length:t,e=1==o?cn(e,t,co,Eo):cn(e,t,{},Co),v.splice(t,0,e),Ne(v[t],t)},s.delSeries=function(e){if(v.splice(e,1),U){L.values.splice(e,1),Y.splice(e,1);let t=W.splice(e,1)[0];ie(null,t.firstChild),t.remove()}R&&(I.splice(e,1),ze.splice(e,1)[0].remove(),Me.splice(e,1),Fe.splice(e,1)),Zs("delSeries",e)};const Oe=[!1,!1,!1,!1];function Ie(e,t,i,s){let[o,n,r,a]=i,l=t%2,d=0;return 0==l&&(a||n)&&(d=0==t&&!o||2==t&&!r?Si(lo.size/3):0),1==l&&(o||r)&&(d=1==t&&!n||3==t&&!a?Si($o.size/2):0),d}const Le=s.padding=(e.padding||[Ie,Ie,Ie,Ie]).map(e=>Li(bi(e,Ie))),Ge=s._padding=Le.map((e,t)=>e(s,t,Oe,0));let Ue,Re=null,je=null;const Be=1==o?v[0].idxs:null;let He,Ve,qe,We,Ye,Je,Xe,Ke,Ze,Qe,et=null,tt=!1;function it(e,i){if(t=null==e?[]:e,s.data=s._data=t,2==o){Ue=0;for(let e=1;e<v.length;e++)Ue+=t[e][0].length}else{0==t.length&&(s.data=s._data=t=[[]]),et=t[0],Ue=et.length;let e=t;if(2==T){e=t.slice();let i=e[0]=Array(Ue);for(let e=0;e<Ue;e++)i[e]=e}s._data=t=e}if(bt(!0),Zs("setData"),2==T&&(xe=!0),!1!==i){let e=E;e.auto(s,tt)?st():Zi(w,e.min,e.max),_e=_e||G.left>=0,we=!0,_i()}}function st(){let e,i;tt=!0,1==o&&(Ue>0?(Re=Be[0]=0,je=Be[1]=Ue-1,e=t[0][Re],i=t[0][je],2==T?(e=Re,i=je):e==i&&(3==T?[e,i]=pi(e,e,E.log,!1):4==T?[e,i]=hi(e,e,E.log,!1):E.time?i=e+Si(86400/b):[e,i]=mi(e,i,.1,!0))):(Re=Be[0]=e=null,je=Be[1]=i=null)),Zi(w,e,i)}function ot(e,t,i,s,o,n){e??=Tt,i??=es,s??="butt",o??=Tt,n??="round",e!=He&&(p.strokeStyle=He=e),o!=Ve&&(p.fillStyle=Ve=o),t!=qe&&(p.lineWidth=qe=t),n!=Ye&&(p.lineJoin=Ye=n),s!=Je&&(p.lineCap=Je=s),i!=We&&p.setLineDash(We=i)}function nt(e,t,i,s){t!=Ve&&(p.fillStyle=Ve=t),e!=Xe&&(p.font=Xe=e),i!=Ke&&(p.textAlign=Ke=i),s!=Ze&&(p.textBaseline=Ze=s)}function rt(e,t,i,o,n=0){if(o.length>0&&e.auto(s,tt)&&(null==t||null==t.min)){let t=bi(Re,0),s=bi(je,o.length-1),r=null==i.min?function(e,t,i,s=0,o=!1){let n=o?ci:di,r=o?li:ai;[t,i]=n(e,t,i);let a=e[t],l=e[t];if(t>-1)if(1==s)a=e[t],l=e[i];else if(-1==s)a=e[i],l=e[t];else for(let s=t;s<=i;s++){let t=e[s];r(t)&&(t<a?a=t:t>l&&(l=t))}return[a??Pi,l??-Pi]}(o,t,s,n,3==e.distr):[i.min,i.max];e.min=Ei(e.min,i.min=r[0]),e.max=Ti(e.max,i.max=r[1])}}s.setData=it;const at={min:null,max:null};function lt(e,t){let i=t?v[e].points:v[e];i._stroke=i.stroke(s,e),i._fill=i.fill(s,e)}function dt(e,i){let o=i?v[e].points:v[e],{stroke:n,fill:r,clip:a,flags:l,_stroke:d=o._stroke,_fill:c=o._fill,_width:h=o.width}=o._paths;h=Ji(h*jt,3);let u=null,g=h%2/2;i&&null==c&&(c=h>0?"#fff":d);let f=1==o.pxAlign&&g>0;if(f&&p.translate(g,g),!i){let e=ue-h/2,t=ge-h/2,i=fe+h,s=me+h;u=new Path2D,u.rect(e,t,i,s)}i?pt(d,h,o.dash,o.cap,c,n,r,l,a):function(e,i,o,n,r,a,l,d,c,p,h){let u=!1;0!=c&&y.forEach((g,f)=>{if(g.series[0]==e){let e,m=v[g.series[1]],b=t[g.series[1]],x=(m._paths||Qi).band;is(x)&&(x=1==g.dir?x[0]:x[1]);let _=null;m.show&&x&&function(e,t,i){for(t=bi(t,0),i=bi(i,e.length-1);t<=i;){if(null!=e[t])return!0;t++}return!1}(b,Re,je)?(_=g.fill(s,f)||a,e=m._paths.clip):x=null,pt(i,o,n,r,_,l,d,c,p,h,e,x),u=!0}}),u||pt(i,o,n,r,a,l,d,c,p,h)}(e,d,h,o.dash,o.cap,c,n,r,l,u,a),f&&p.translate(-g,-g)}const ct=3;function pt(e,t,i,s,o,n,r,a,l,d,c,h){ot(e,t,i,s,o),(l||d||h)&&(p.save(),l&&p.clip(l),d&&p.clip(d)),h?(a&ct)==ct?(p.clip(h),c&&p.clip(c),ut(o,r),ht(e,n,t)):2&a?(ut(o,r),p.clip(h),ht(e,n,t)):1&a&&(p.save(),p.clip(h),c&&p.clip(c),ut(o,r),p.restore(),ht(e,n,t)):(ut(o,r),ht(e,n,t)),(l||d||h)&&p.restore()}function ht(e,t,i){i>0&&(t instanceof Map?t.forEach((e,t)=>{p.strokeStyle=He=t,p.stroke(e)}):null!=t&&e&&p.stroke(t))}function ut(e,t){t instanceof Map?t.forEach((e,t)=>{p.fillStyle=Ve=t,p.fill(e)}):null!=t&&e&&p.fill(t)}function gt(e,t,i,s,o,n,r,a,l,d){let c=r%2/2;1==f&&p.translate(c,c),ot(a,r,l,d,a),p.beginPath();let h,u,g,m,b=o+(0==s||3==s?-n:n);0==i?(u=o,m=b):(h=o,g=b);for(let s=0;s<e.length;s++)null!=t[s]&&(0==i?h=g=e[s]:u=m=e[s],p.moveTo(h,u),p.lineTo(g,m));p.stroke(),1==f&&p.translate(-c,-c)}function ft(e){let t=!0;return x.forEach((i,o)=>{if(!i.show)return;let n=_[i.scale];if(null==n.min)return void(i._show&&(t=!1,i._show=!1,bt(!1)));i._show||(t=!1,i._show=!0,bt(!1));let r=i.side,a=r%2,{min:l,max:d}=n,[c,p]=function(e,t,i,o){let n,r=x[e];if(o<=0)n=[0,0];else{let a=r._space=r.space(s,e,t,i,o);n=vn(t,i,r._incrs=r.incrs(s,e,t,i,o,a),o,a)}return r._found=n}(o,l,d,0==a?ne:re);if(0==p)return;let h=2==n.distr,u=i._splits=i.splits(s,o,l,d,c,p,h),g=2==n.distr?u.map(e=>et[e]):u,f=2==n.distr?et[u[1]]-et[u[0]]:c,m=i._values=i.values(s,i.filter(s,g,o,p,f),o,p,f);i._rotate=2==r?i.rotate(s,m,o,p):0;let b=i._size;i._size=Ci(i.size(s,m,o,e)),null!=b&&i._size!=b&&(t=!1)}),t}function mt(e){let t=!0;return Le.forEach((i,o)=>{let n=i(s,o,Oe,e);n!=Ge[o]&&(t=!1),Ge[o]=n}),t}function bt(e){v.forEach((t,i)=>{i>0&&(t._paths=null,e&&(1==o?(t.min=null,t.max=null):t.facets.forEach(e=>{e.min=null,e.max=null})))})}let vt,Et,Nt,Lt,Rt,Bt,Jt,Kt,Qt,ti,ii,ri,gi=!1,fi=!1,vi=[];function xi(){fi=!1;for(let e=0;e<vi.length;e++)Zs(...vi[e]);vi.length=0}function _i(){gi||(hs(ki),gi=!0)}function ki(){if(be&&(!function(){for(let e in _){let t=_[e];null==z[e]&&(null==t.min||null!=z[w]&&t.auto(s,tt))&&(z[e]=at)}for(let e in _){let t=_[e];null==z[e]&&null!=t.from&&null!=z[t.from]&&(z[e]=at)}null!=z[w]&&bt(!0);let e={};for(let t in z){let i=z[t];if(null!=i){let n=e[t]=ds(_[t],rs);if(null!=i.min)cs(n,i);else if(t!=w||2==o)if(0==Ue&&null==n.from){let e=n.range(s,null,null,t);n.min=e[0],n.max=e[1]}else n.min=Pi,n.max=-Pi}}if(Ue>0){v.forEach((i,n)=>{if(1==o){let o=i.scale,r=z[o];if(null==r)return;let a=e[o];if(0==n){let e=a.range(s,a.min,a.max,o);a.min=e[0],a.max=e[1],Re=ni(a.min,t[0]),je=ni(a.max,t[0]),je-Re>1&&(t[0][Re]<a.min&&Re++,t[0][je]>a.max&&je--),i.min=et[Re],i.max=et[je]}else i.show&&i.auto&&rt(a,r,i,t[n],i.sorted);i.idxs[0]=Re,i.idxs[1]=je}else if(n>0&&i.show&&i.auto){let[s,o]=i.facets,r=s.scale,a=o.scale,[l,d]=t[n],c=e[r],p=e[a];null!=c&&rt(c,z[r],s,l,s.sorted),null!=p&&rt(p,z[a],o,d,o.sorted),i.min=o.min,i.max=o.max}});for(let t in e){let i=e[t],o=z[t];if(null==i.from&&(null==o||null==o.min)){let e=i.range(s,i.min==Pi?null:i.min,i.max==-Pi?null:i.max,t);i.min=e[0],i.max=e[1]}}}for(let t in e){let i=e[t];if(null!=i.from){let o=e[i.from];if(null==o.min)i.min=i.max=null;else{let e=i.range(s,o.min,o.max,t);i.min=e[0],i.max=e[1]}}}let i={},n=!1;for(let t in e){let s=e[t],o=_[t];if(o.min!=s.min||o.max!=s.max){o.min=s.min,o.max=s.max;let e=o.distr;o._min=3==e?zi(o.min):4==e?Fi(o.min,o.asinh):100==e?o.fwd(o.min):o.min,o._max=3==e?zi(o.max):4==e?Fi(o.max,o.asinh):100==e?o.fwd(o.max):o.max,i[t]=n=!0}}if(n){v.forEach((e,t)=>{2==o?t>0&&i.y&&(e._paths=null):i[e.scale]&&(e._paths=null)});for(let e in i)xe=!0,Zs("setScale",e);R&&G.left>=0&&(_e=we=!0)}for(let e in z)z[e]=null}(),be=!1),xe&&(!function(){let e=!1,t=0;for(;!e;){t++;let i=ft(t),o=mt(t);e=t==Se||i&&o,e||(ke(s.width,s.height),ve=!0)}}(),xe=!1),ve){if(qt(u,St,ae),qt(u,$t,le),qt(u,yt,ne),qt(u,wt,re),qt(g,St,ae),qt(g,$t,le),qt(g,yt,ne),qt(g,wt,re),qt(h,yt,se),qt(h,wt,oe),c.width=Si(se*jt),c.height=Si(oe*jt),x.forEach(({_el:e,_show:t,_size:i,_pos:s,side:o})=>{if(null!=e)if(t){let t=o%2==1;qt(e,t?"left":"top",s-(3===o||0===o?i:0)),qt(e,t?"width":"height",i),qt(e,t?"top":"left",t?le:ae),qt(e,t?"height":"width",t?re:ne),Vt(e,xt)}else Ht(e,xt)}),He=Ve=qe=Ye=Je=Xe=Ke=Ze=We=null,Qe=1,ks(!0),ae!=de||le!=ce||ne!=pe||re!=he){bt(!1);let e=ne/pe,t=re/he;if(R&&!_e&&G.left>=0){G.left*=e,G.top*=t,Nt&&Xt(Nt,Si(G.left),0,ne,re),Lt&&Xt(Lt,0,Si(G.top),ne,re);for(let i=0;i<ze.length;i++){let s=ze[i];null!=s&&(Me[i]*=e,Fe[i]*=t,Xt(s,Ci(Me[i]),Ci(Fe[i]),ne,re))}}if(Vi.show&&!ye&&Vi.left>=0&&Vi.width>0){Vi.left*=e,Vi.width*=e,Vi.top*=t,Vi.height*=t;for(let e in Ds)qt(Wi,e,Vi[e])}de=ae,ce=le,pe=ne,he=re}Zs("setSize"),ve=!1}se>0&&oe>0&&(p.clearRect(0,0,c.width,c.height),Zs("drawClear"),k.forEach(e=>e()),Zs("draw")),Vi.show&&ye&&(Yi(Vi),ye=!1),R&&_e&&(ws(null,!0,!1),_e=!1),L.show&&L.live&&we&&(xs(),we=!1),l||(l=!0,s.status=1,Zs("ready")),tt=!1,gi=!1}function Ai(e,i){let o=_[e];if(null==o.from){if(0==Ue){let t=o.range(s,i.min,i.max,e);i.min=t[0],i.max=t[1]}if(i.min>i.max){let e=i.min;i.min=i.max,i.max=e}if(Ue>1&&null!=i.min&&null!=i.max&&i.max-i.min<1e-16)return;e==w&&2==o.distr&&Ue>0&&(i.min=ni(i.min,t[0]),i.max=ni(i.max,t[0]),i.min==i.max&&i.max++),z[e]=i,be=!0,_i()}}s.batch=function(e,t=!1){gi=!0,fi=t,e(s),ki(),t&&vi.length>0&&queueMicrotask(xi)},s.redraw=(e,t)=>{xe=t||!1,!1!==e?Zi(w,E.min,E.max):_i()},s.setScale=Ai;let Mi=!1;const Ni=G.drag;let Gi=Ni.x,Hi=Ni.y;R&&(G.x&&(vt=Yt("u-cursor-x",g)),G.y&&(Et=Yt("u-cursor-y",g)),0==E.ori?(Nt=vt,Lt=Et):(Nt=Et,Lt=vt),ii=G.left,ri=G.top);const Vi=s.select=cs({show:!0,over:!0,left:0,width:0,top:0,height:0},e.select),Wi=Vi.show?Yt("u-select",Vi.over?g:u):null;function Yi(e,t){if(Vi.show){for(let t in e)Vi[t]=e[t],t in Ds&&qt(Wi,t,e[t]);!1!==t&&Zs("setSelect")}}function Zi(e,t,i){Ai(e,{min:t,max:i})}function ss(e,t,i,n){null!=t.focus&&function(e){if(e!=ps){let t=null==e,i=1!=Te.alpha;v.forEach((s,n)=>{if(1==o||n>0){let o=t||0==n||n==e;s._focus=t?null:o,i&&function(e,t){v[e].alpha=t,R&&null!=ze[e]&&(ze[e].style.opacity=t);U&&W[e]&&(W[e].style.opacity=t)}(n,o?1:Te.alpha)}}),ps=e,i&&_i()}}(e),null!=t.show&&v.forEach((i,s)=>{s>0&&(e==s||null==e)&&(i.show=t.show,function(e){if(v[e].show)U&&Vt(W[e],xt);else if(U&&Ht(W[e],xt),R){let t=Ae?ze[0]:ze[e];null!=t&&Xt(t,-10,-10,ne,re)}}(s),2==o?(Zi(i.facets[0].scale,null,null),Zi(i.facets[1].scale,null,null)):Zi(i.scale,null,null),_i())}),!1!==i&&Zs("setSeries",e,t),n&&oo("setSeries",s,e,t)}let as,ls,ps;s.setSelect=Yi,s.setSeries=ss,s.addBand=function(e,t){e.fill=Li(e.fill||null),e.dir=bi(e.dir,-1),t=null==t?y.length:t,y.splice(t,0,e)},s.setBand=function(e,t){cs(y[e],t)},s.delBand=function(e){null==e?y.length=0:y.splice(e,1)};const us={focus:!0};function gs(e,t,i){let s=_[t];i&&(e=e/jt-(1==s.ori?le:ae));let o=ne;1==s.ori&&(o=re,e=o-e),-1==s.dir&&(e=o-e);let n=s._min,r=n+(s._max-n)*(e/o),a=s.distr;return 3==a?Di(10,r):4==a?((e,t=1)=>yi.sinh(e)*t)(r,s.asinh):100==a?s.bwd(r):r}function fs(e,t){qt(Wi,St,Vi.left=e),qt(Wi,yt,Vi.width=t)}function ms(e,t){qt(Wi,$t,Vi.top=e),qt(Wi,wt,Vi.height=t)}U&&De&&te(Ft,B,e=>{G._lock||(Ce(e),null!=ps&&ss(null,us,!0,eo.setSeries))}),s.valToIdx=e=>ni(e,t[0]),s.posToIdx=function(e,i){return ni(gs(e,w,i),t[0],Re,je)},s.posToVal=gs,s.valToPos=(e,t,i)=>0==_[t].ori?n(e,_[t],i?fe:ne,i?ue:0):r(e,_[t],i?me:re,i?ge:0),s.setCursor=(e,t,i)=>{ii=e.left,ri=e.top,ws(null,t,i)};let bs=0==E.ori?fs:ms,vs=1==E.ori?fs:ms;function xs(e,t){if(null!=e&&(e.idxs?e.idxs.forEach((e,t)=>{I[t]=e}):(e=>void 0===e)(e.idx)||I.fill(e.idx),L.idx=I[0]),U&&L.live){for(let e=0;e<v.length;e++)(e>0||1==o&&!J)&&_s(e,I[e]);!function(){if(U&&L.live)for(let e=2==o?1:0;e<v.length;e++){if(0==e&&J)continue;let t=L.values[e],i=0;for(let s in t)Y[e][i++].firstChild.nodeValue=t[s]}}()}we=!1,!1!==t&&Zs("setLegend")}function _s(e,i){let o,n=v[e],r=0==e&&2==T?et:t[e];J?o=n.values(s,e,i)??X:(o=n.value(s,null==i?null:r[i],e,i),o=null==o?X:{_:o}),L.values[e]=o}function ws(e,i,n){let r;Qt=ii,ti=ri,[ii,ri]=G.move(s,ii,ri),G.left=ii,G.top=ri,R&&(Nt&&Xt(Nt,Si(ii),0,ne,re),Lt&&Xt(Lt,0,Si(ri),ne,re));let a=Re>je;as=Pi,ls=null;let l=0==E.ori?ne:re,d=1==E.ori?ne:re;if(ii<0||0==Ue||a){r=G.idx=null;for(let e=0;e<v.length;e++){let t=ze[e];null!=t&&Xt(t,-10,-10,ne,re)}De&&ss(null,us,!0,null==e&&eo.setSeries),L.live&&(I.fill(r),we=!0)}else{let e,i,n;1==o&&(e=0==E.ori?ii:ri,i=gs(e,w),r=G.idx=ni(i,t[0],Re,je),n=D(t[0][r],E,l,0));let a=-10,c=-10,p=0,h=0,u=!0,g="",f="";for(let e=2==o?1:0;e<v.length;e++){let m=v[e],b=I[e],x=null==b?null:1==o?t[e][b]:t[e][1][b],y=G.dataIdx(s,e,r,i),w=null==y?null:1==o?t[e][y]:t[e][1][y];if(we=we||w!=x||y!=b,I[e]=y,e>0&&m.show){let i=null==y?-10:y==r?n:D(1==o?t[0][y]:t[e][0][y],E,l,0),b=null==w?-10:A(w,1==o?_[m.scale]:_[m.facets[1].scale],d,0);if(De&&null!=w){let t=1==E.ori?ii:ri,i=$i(Te.dist(s,e,y,b,t));if(i<as){let s=Te.bias;if(0!=s){let o=gs(t,m.scale),n=o>=0?1:-1;n==(w>=0?1:-1)&&(1==n?1==s?w>=o:w<=o:1==s?w<=o:w>=o)&&(as=i,ls=e)}else as=i,ls=e}}if(we||Ae){let t,o;0==E.ori?(t=i,o=b):(t=b,o=i);let n,r,l,d,m,v,x=!0,_=Ee.bbox;if(null!=_){x=!1;let t=_(s,e);l=t.left,d=t.top,n=t.width,r=t.height}else l=t,d=o,n=r=Ee.size(s,e);if(v=Ee.fill(s,e),m=Ee.stroke(s,e),Ae)e==ls&&as<=Te.prox&&(a=l,c=d,p=n,h=r,u=x,g=v,f=m);else{let t=ze[e];null!=t&&(Me[e]=l,Fe[e]=d,ei(t,n,r,x),Zt(t,v,m),Xt(t,Ci(l),Ci(d),ne,re))}}}}if(Ae){let e=Te.prox;if(we||(null==ps?as<=e:as>e||ls!=ps)){let e=ze[0];null!=e&&(Me[0]=a,Fe[0]=c,ei(e,p,h,u),Zt(e,g,f),Xt(e,Ci(a),Ci(c),ne,re))}}}if(Vi.show&&Mi)if(null!=e){let[t,i]=eo.scales,[s,o]=eo.match,[n,r]=e.cursor.sync.scales,a=e.cursor.drag;if(Gi=a._x,Hi=a._y,Gi||Hi){let a,c,p,h,u,{left:g,top:f,width:m,height:b}=e.select,v=e.scales[n].ori,x=e.posToVal,y=null!=t&&s(t,n),w=null!=i&&o(i,r);y&&Gi?(0==v?(a=g,c=m):(a=f,c=b),p=_[t],h=D(x(a,n),p,l,0),u=D(x(a+c,n),p,l,0),bs(Ei(h,u),$i(u-h))):bs(0,l),w&&Hi?(1==v?(a=g,c=m):(a=f,c=b),p=_[i],h=A(x(a,r),p,d,0),u=A(x(a+c,r),p,d,0),vs(Ei(h,u),$i(u-h))):vs(0,d)}else As()}else{let e=$i(Qt-Rt),t=$i(ti-Bt);if(1==E.ori){let i=e;e=t,t=i}Gi=Ni.x&&e>=Ni.dist,Hi=Ni.y&&t>=Ni.dist;let i,s,o=Ni.uni;null!=o?Gi&&Hi&&(Gi=e>=o,Hi=t>=o,Gi||Hi||(t>e?Hi=!0:Gi=!0)):Ni.x&&Ni.y&&(Gi||Hi)&&(Gi=Hi=!0),Gi&&(0==E.ori?(i=Jt,s=ii):(i=Kt,s=ri),bs(Ei(i,s),$i(s-i)),Hi||vs(0,d)),Hi&&(1==E.ori?(i=Jt,s=ii):(i=Kt,s=ri),vs(Ei(i,s),$i(s-i)),Gi||bs(0,l)),Gi||Hi||(bs(0,0),vs(0,0))}if(Ni._x=Gi,Ni._y=Hi,null==e){if(n){if(null!=io){let[e,t]=eo.scales;eo.values[0]=null!=e?gs(0==E.ori?ii:ri,e):null,eo.values[1]=null!=t?gs(1==E.ori?ii:ri,t):null}oo(Dt,s,ii,ri,ne,re,r)}if(De){let e=n&&eo.setSeries,t=Te.prox;null==ps?as<=t&&ss(ls,us,!0,e):as>t?ss(null,us,!0,e):ls!=ps&&ss(ls,us,!0,e)}}we&&(L.idx=r,xs()),!1!==i&&Zs("setCursor")}s.setLegend=xs;let $s=null;function ks(e=!1){e?$s=null:($s=g.getBoundingClientRect(),Zs("syncRect",$s))}function Ss(e,t,i,s,o,n,r){G._lock||Mi&&null!=e&&0==e.movementX&&0==e.movementY||(Cs(e,t,i,s,o,n,r,!1,null!=e),null!=e?ws(null,!0,!0):ws(t,!0,!1))}function Cs(e,t,i,o,n,r,l,d,c){if(null==$s&&ks(!1),Ce(e),null!=e)i=e.clientX-$s.left,o=e.clientY-$s.top;else{if(i<0||o<0)return ii=-10,void(ri=-10);let[e,s]=eo.scales,l=t.cursor.sync,[d,c]=l.values,[p,h]=l.scales,[u,g]=eo.match,f=t.axes[0].side%2==1,m=0==E.ori?ne:re,b=1==E.ori?ne:re,v=f?r:n,x=f?n:r,y=f?o:i,w=f?i:o;if(i=null!=p?u(e,p)?a(d,_[e],m,0):-10:m*(y/v),o=null!=h?g(s,h)?a(c,_[s],b,0):-10:b*(w/x),1==E.ori){let e=i;i=o,o=e}}!c||null!=t&&t.cursor.event.type!=Dt||((i<=1||i>=ne-1)&&(i=qi(i,ne)),(o<=1||o>=re-1)&&(o=qi(o,re))),d?(Rt=i,Bt=o,[Jt,Kt]=G.move(s,i,o)):(ii=i,ri=o)}Object.defineProperty(s,"rect",{get:()=>(null==$s&&ks(!1),$s)});const Ds={width:0,height:0,left:0,top:0};function As(){Yi(Ds,!1)}let zs,Ms,Fs,Ps;function Ns(e,t,i,o,n,r,a){Mi=!0,Gi=Hi=Ni._x=Ni._y=!1,Cs(e,t,i,o,n,r,0,!0,!1),null!=e&&(te(zt,Gt,Os,!1),oo(At,s,Jt,Kt,ne,re,null));let{left:l,top:d,width:c,height:p}=Vi;zs=l,Ms=d,Fs=c,Ps=p}function Os(e,t,i,o,n,r,a){Mi=Ni._x=Ni._y=!1,Cs(e,t,i,o,n,r,0,!1,!0);let{left:l,top:d,width:c,height:p}=Vi,h=c>0||p>0,u=zs!=l||Ms!=d||Fs!=c||Ps!=p;if(h&&u&&Yi(Vi),Ni.setScale&&h&&u){let e=l,t=c,i=d,s=p;if(1==E.ori&&(e=d,t=p,i=l,s=c),Gi&&Zi(w,gs(e,w),gs(e+t,w)),Hi)for(let e in _){let t=_[e];e!=w&&null==t.from&&t.min!=Pi&&Zi(e,gs(i+s,e),gs(i,e))}As()}else G.lock&&(G._lock=!G._lock,ws(t,!0,null!=e));null!=e&&(ie(zt,Gt),oo(zt,s,ii,ri,ne,re,null))}function Is(e,t,i,o,n,r,a){G._lock||(Ce(e),st(),As(),null!=e&&oo(Pt,s,ii,ri,ne,re,null))}function Ls(){x.forEach(_n),$e(s.width,s.height,!0)}si(Ot,Ut,Ls);const Gs={};Gs.mousedown=Ns,Gs.mousemove=Ss,Gs.mouseup=Os,Gs.dblclick=Is,Gs.setSeries=(e,t,i,o)=>{-1!=(i=(0,eo.match[2])(s,t,i))&&ss(i,o,!0,!1)},R&&(te(At,g,Ns),te(Dt,g,Ss),te(Mt,g,e=>{Ce(e),ks(!1)}),te(Ft,g,function(e,t,i,s,o,n,r){if(G._lock)return;Ce(e);let a=Mi;if(Mi){let e,t,i=!0,s=!0,o=10;0==E.ori?(e=Gi,t=Hi):(e=Hi,t=Gi),e&&t&&(i=ii<=o||ii>=ne-o,s=ri<=o||ri>=re-o),e&&i&&(ii=ii<Jt?0:ne),t&&s&&(ri=ri<Kt?0:re),ws(null,!0,!0),Mi=!1}ii=-10,ri=-10,I.fill(null),ws(null,!0,!0),a&&(Mi=a)}),te(Pt,g,Is),nn.add(s),s.syncRect=ks);const Ys=s.hooks=e.hooks||{};function Zs(e,t,i){fi?vi.push([e,t,i]):e in Ys&&Ys[e].forEach(e=>{e.call(null,s,t,i)})}(e.plugins||[]).forEach(e=>{for(let t in e.hooks)Ys[t]=(Ys[t]||[]).concat(e.hooks[t])});const Qs=(e,t,i)=>i,eo=cs({key:null,setSeries:!1,filters:{pub:ji,sub:ji},scales:[w,v[1]?v[1].scale:null],match:[Bi,Bi,Qs],values:[null,null]},G.sync);2==eo.match.length&&eo.match.push(Qs),G.sync=eo;const io=eo.key,so=Mo(io);function oo(e,t,i,s,o,n,r){eo.filters.pub(e,t,i,s,o,n,r)&&so.pub(e,t,i,s,o,n,r)}function no(){Zs("init",e,t),it(t||e.data,!1),z[w]?Ai(w,z[w]):st(),ye=Vi.show&&(Vi.width>0||Vi.height>0),_e=we=!0,$e(e.width,e.height)}return so.sub(s),s.pub=function(e,t,i,s,o,n,r){eo.filters.sub(e,t,i,s,o,n,r)&&Gs[e](null,t,i,s,o,n,r)},s.destroy=function(){so.unsub(s),nn.delete(s),ee.clear(),oi(Ot,Ut,Ls),d.remove(),B?.remove(),Zs("destroy")},v.forEach(Ne),x.forEach(function(e,t){if(e._show=e.show,e.show){let i=e.side%2,o=_[e.scale];null==o&&(e.scale=i?v[1].scale:w,o=_[e.scale]);let n=o.time;e.size=Li(e.size),e.space=Li(e.space),e.rotate=Li(e.rotate),is(e.incrs)&&e.incrs.forEach(e=>{!Xi.has(e)&&Xi.set(e,Ki(e))}),e.incrs=Li(e.incrs||(2==o.distr?Es:n?1==b?Us:Bs:Ts)),e.splits=Li(e.splits||(n&&1==o.distr?P:3==o.distr?uo:4==o.distr?go:ho)),e.stroke=Li(e.stroke),e.grid.stroke=Li(e.grid.stroke),e.ticks.stroke=Li(e.ticks.stroke),e.border.stroke=Li(e.border.stroke);let r=e.values;e.values=is(r)&&!is(r[0])?Li(r):n?is(r)?Ws(M,qs(r,F)):os(r)?function(e,t){let i=ys(t);return(t,s,o,n,r)=>s.map(t=>i(e(t)))}(M,r):r||N:r||po,e.filter=Li(e.filter||(o.distr>=3&&10==o.log?_o:3==o.distr&&2==o.log?yo:Ui)),e.font=xn(e.font),e.labelFont=xn(e.labelFont),e._size=e.size(s,null,t,0),e._space=e._rotate=e._incrs=e._found=e._splits=e._values=null,e._size>0&&(Oe[t]=!0,e._el=Yt("u-axis",h))}}),i?i instanceof HTMLElement?(i.appendChild(d),no()):i(s,no):no(),s}yn.assign=cs,yn.fmtNum=_i,yn.rangeNum=mi,yn.rangeLog=pi,yn.rangeAsinh=hi,yn.orient=Fo,yn.pxRatio=jt,yn.join=function(e,t){if(function(e){let t=e[0][0],i=t.length;for(let s=1;s<e.length;s++){let o=e[s][0];if(o.length!=i)return!1;if(o!=t)for(let e=0;e<i;e++)if(o[e]!=t[e])return!1}return!0}(e)){let t=e[0].slice();for(let i=1;i<e.length;i++)t.push(...e[i].slice(1));return function(e,t=100){const i=e.length;if(i<=1)return!0;let s=0,o=i-1;for(;s<=o&&null==e[s];)s++;for(;o>=s&&null==e[o];)o--;if(o<=s)return!0;const n=Ti(1,ki((o-s+1)/t));for(let t=e[s],i=s+n;i<=o;i+=n){const s=e[i];if(null!=s){if(s<=t)return!1;t=s}}return!0}(t[0])||(t=function(e){let t=e[0],i=t.length,s=Array(i);for(let e=0;e<s.length;e++)s[e]=e;s.sort((e,i)=>t[e]-t[i]);let o=[];for(let t=0;t<e.length;t++){let n=e[t],r=Array(i);for(let e=0;e<i;e++)r[e]=n[s[e]];o.push(r)}return o}(t)),t}let i=new Set;for(let t=0;t<e.length;t++){let s=e[t][0],o=s.length;for(let e=0;e<o;e++)i.add(s[e])}let s=[Array.from(i).sort((e,t)=>e-t)],o=s[0].length,n=new Map;for(let e=0;e<o;e++)n.set(s[0][e],e);for(let i=0;i<e.length;i++){let r=e[i],a=r[0];for(let e=1;e<r.length;e++){let l=r[e],d=Array(o).fill(void 0),c=t?t[i][e]:1,p=[];for(let e=0;e<l.length;e++){let t=l[e],i=n.get(a[e]);null===t?0!=c&&(d[i]=t,2==c&&p.push(i)):d[i]=t}ps(d,p,o),s.push(d)}}return s},yn.fmtDate=ys,yn.tzDate=function(e,t){let i;return"UTC"==t||"Etc/UTC"==t?i=new Date(+e+6e4*e.getTimezoneOffset()):t==ws?i=e:(i=new Date(e.toLocaleString("en-US",{timeZone:t})),i.setMilliseconds(e.getMilliseconds())),i},yn.sync=Mo;{yn.addGap=function(e,t,i){let s=e[e.length-1];s&&s[0]==t?s[1]=i:e.push([t,i])},yn.clipGaps=Io;let e=yn.paths={points:Ko};e.linear=tn,e.stepped=function(e){const t=bi(e.align,1),i=bi(e.ascDesc,!1),s=bi(e.alignGaps,0),o=bi(e.extend,!1);return(e,n,r,a)=>Fo(e,n,(l,d,c,p,h,u,g,f,m,b,v)=>{[r,a]=di(c,r,a);let x=l.pxRound,{left:_,width:y}=e.bbox,w=e=>x(u(e,p,b,f)),$=e=>x(g(e,h,v,m)),k=0==p.ori?Bo:Ho;const S={stroke:new Path2D,fill:null,clip:null,band:null,gaps:null,flags:1},C=S.stroke,E=p.dir*(0==p.ori?1:-1);let T=$(c[1==E?r:a]),D=w(d[1==E?r:a]),A=D,z=D;o&&-1==t&&(z=_,k(C,z,T)),k(C,D,T);for(let e=1==E?r:a;e>=r&&e<=a;e+=E){let i=c[e];if(null==i)continue;let s=w(d[e]),o=$(i);1==t?k(C,s,T):k(C,A,o),k(C,s,o),T=o,A=s}let M=A;o&&1==t&&(M=_+y,k(C,M,T));let[F,P]=Po(e,n);if(null!=l.fill||0!=F){let t=S.fill=new Path2D(C),i=$(l.fillTo(e,n,l.min,l.max,F));k(t,M,i),k(t,z,i)}if(!l.spanGaps){let o=[];o.push(...Lo(d,c,r,a,E,w,s));let h=l.width*jt/2,u=i||1==t?h:-h,g=i||-1==t?-h:h;o.forEach(e=>{e[0]+=u,e[1]+=g}),S.gaps=o=l.gaps(e,n,r,a,o),S.clip=Io(o,p.ori,f,m,b,v)}return 0!=P&&(S.band=2==P?[Oo(e,n,r,a,C,-1),Oo(e,n,r,a,C,1)]:Oo(e,n,r,a,C,P)),S})},e.bars=function(e){const t=bi((e=e||Qi).size,[.6,Pi,1]),i=e.align||0,s=e.gap||0;let o=e.radius;o=null==o?[0,0]:"number"==typeof o?[o,0]:o;const n=Li(o),r=1-t[0],a=bi(t[1],Pi),l=bi(t[2],1),d=bi(e.disp,Qi),c=bi(e.each,e=>{}),{fill:p,stroke:h}=d;return(e,t,o,u)=>Fo(e,t,(g,f,m,b,v,x,_,y,w,$,k)=>{let S,C,E=g.pxRound,T=i,D=s*jt,A=a*jt,z=l*jt;0==b.ori?[S,C]=n(e,t):[C,S]=n(e,t);const M=b.dir*(0==b.ori?1:-1);let F,P,N,O=0==b.ori?Vo:qo,I=0==b.ori?c:(e,t,i,s,o,n,r)=>{c(e,t,i,o,s,r,n)},L=bi(e.bands,es).find(e=>e.series[0]==t),G=null!=L?L.dir:0,U=g.fillTo(e,t,g.min,g.max,G),R=E(_(U,v,k,w)),j=$,B=E(g.width*jt),H=!1,V=null,q=null,W=null,Y=null;null==p||0!=B&&null==h||(H=!0,V=p.values(e,t,o,u),q=new Map,new Set(V).forEach(e=>{null!=e&&q.set(e,new Path2D)}),B>0&&(W=h.values(e,t,o,u),Y=new Map,new Set(W).forEach(e=>{null!=e&&Y.set(e,new Path2D)})));let{x0:J,size:X}=d;if(null!=J&&null!=X){T=1,f=J.values(e,t,o,u),2==J.unit&&(f=f.map(t=>e.posToVal(y+t*$,b.key,!0)));let i=X.values(e,t,o,u);P=2==X.unit?i[0]*$:x(i[0],b,$,y)-x(0,b,$,y),j=sn(f,m,x,b,$,y,j),N=j-P+D}else j=sn(f,m,x,b,$,y,j),N=j*r+D,P=j-N;N<1&&(N=0),B>=P/2&&(B=0),N<5&&(E=Gi);let K=N>0;P=E(Oi(j-N-(K?B:0),z,A)),F=(0==T?P/2:T==M?0:P)-T*M*((0==T?D/2:0)+(K?B/2:0));const Z={stroke:null,fill:null,clip:null,band:null,gaps:null,flags:0},Q=H?null:new Path2D;let ee=null;if(null!=L)ee=e.data[L.series[1]];else{let{y0:i,y1:s}=d;null!=i&&null!=s&&(m=s.values(e,t,o,u),ee=i.values(e,t,o,u))}let te=S*P,ie=C*P;for(let i=1==M?o:u;i>=o&&i<=u;i+=M){let s=m[i];if(null==s)continue;if(null!=ee){let e=ee[i]??0;if(s-e==0)continue;R=_(e,v,k,w)}let o=x(2!=b.distr||null!=d?f[i]:i,b,$,y),n=_(bi(s,U),v,k,w),r=E(o-F),a=E(Ti(n,R)),l=E(Ei(n,R)),c=a-l;if(null!=s){let o=s<0?ie:te,n=s<0?te:ie;H?(B>0&&null!=W[i]&&O(Y.get(W[i]),r,l+ki(B/2),P,Ti(0,c-B),o,n),null!=V[i]&&O(q.get(V[i]),r,l+ki(B/2),P,Ti(0,c-B),o,n)):O(Q,r,l+ki(B/2),P,Ti(0,c-B),o,n),I(e,t,i,r-B/2,l,P+B,c)}}return B>0?Z.stroke=H?Y:Q:H||(Z._fill=0==g.width?g._fill:g._stroke??g._fill,Z.width=0),Z.fill=H?q:Q,Z})},e.spline=function(e){return function(e,t){const i=bi(t?.alignGaps,0);return(t,s,o,n)=>Fo(t,s,(r,a,l,d,c,p,h,u,g,f,m)=>{[o,n]=di(l,o,n);let b,v,x,_=r.pxRound,y=e=>_(p(e,d,f,u)),w=e=>_(h(e,c,m,g));0==d.ori?(b=Ro,x=Bo,v=Jo):(b=jo,x=Ho,v=Xo);const $=d.dir*(0==d.ori?1:-1);let k=y(a[1==$?o:n]),S=k,C=[],E=[];for(let e=1==$?o:n;e>=o&&e<=n;e+=$)if(null!=l[e]){let t=y(a[e]);C.push(S=t),E.push(w(l[e]))}const T={stroke:e(C,E,b,x,v,_),fill:null,clip:null,band:null,gaps:null,flags:1},D=T.stroke;let[A,z]=Po(t,s);if(null!=r.fill||0!=A){let e=T.fill=new Path2D(D),i=w(r.fillTo(t,s,r.min,r.max,A));x(e,S,i),x(e,k,i)}if(!r.spanGaps){let e=[];e.push(...Lo(a,l,o,n,$,y,i)),T.gaps=e=r.gaps(t,s,o,n,e),T.clip=Io(e,d.ori,u,g,f,m)}return 0!=z&&(T.band=2==z?[Oo(t,s,o,n,D,-1),Oo(t,s,o,n,D,1)]:Oo(t,s,o,n,D,z)),T})}(on,e)}}class wn extends le{static properties={deviceId:{type:String},attrName:{type:String},hours:{type:Number,state:!0},_loading:{type:Boolean,state:!0},_error:{type:String,state:!0}};static styles=n`
    :host { display: block; }

    /* uPlot CSS — must be in shadow DOM for proper layout */
    .uplot, .uplot *, .uplot *::before, .uplot *::after { box-sizing: border-box; }
    .uplot { font-family: system-ui, sans-serif; line-height: 1.5; width: min-content; }
    .u-wrap { position: relative; user-select: none; }
    .u-over, .u-under { position: absolute; }
    .u-under { overflow: hidden; }
    .uplot canvas { display: block; position: relative; width: 100%; height: 100%; }
    .u-axis { position: absolute; }
    .u-legend { display: none; }
    .u-select { background: rgba(0,212,255,0.1); position: absolute; pointer-events: none; }
    .u-cursor-x, .u-cursor-y { position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform; }
    .u-hz .u-cursor-x { height: 100%; border-right: 1px dashed rgba(255,255,255,0.3); }
    .u-hz .u-cursor-y { width: 100%; border-bottom: 1px dashed rgba(255,255,255,0.3); }
    .u-cursor-pt { position: absolute; top: 0; left: 0; border-radius: 50%; border: 0 solid; pointer-events: none; will-change: transform; background-clip: padding-box !important; }
    .u-axis.u-off, .u-select.u-off, .u-cursor-x.u-off, .u-cursor-y.u-off, .u-cursor-pt.u-off { display: none; }
    .overlay {
      position: fixed; top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(0, 0, 0, 0.6);
      z-index: 1000;
      display: flex; justify-content: center; align-items: center;
      padding: 20px;
    }
    .chart-container {
      background: #0d0d1f;
      border-radius: 12px;
      border: 1px solid rgba(255,255,255,0.08);
      padding: 20px;
      width: 100%;
      max-width: 700px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
      overflow: hidden;
    }
    .chart-header {
      display: flex; justify-content: space-between; align-items: center;
      margin-bottom: 12px;
    }
    .chart-title {
      font-size: 16px; font-weight: 600; color: #fff;
    }
    .chart-subtitle {
      font-size: 11px; color: rgba(255,255,255,0.4); margin-top: 2px;
    }
    .close-btn {
      background: none; border: none; color: rgba(255,255,255,0.4);
      font-size: 20px; cursor: pointer; padding: 4px 8px;
    }
    .close-btn:hover { color: #fff; }
    .time-range {
      display: flex; gap: 6px; margin-bottom: 12px;
    }
    .range-btn {
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.1);
      color: rgba(255,255,255,0.5);
      padding: 4px 12px;
      border-radius: 6px;
      font-size: 11px;
      cursor: pointer;
    }
    .range-btn:hover { color: #fff; border-color: rgba(255,255,255,0.2); }
    .range-btn.active { background: rgba(0,212,255,0.15); color: #00D4FF; border-color: rgba(0,212,255,0.3); }
    .chart-wrap { width: 100%; height: 200px; position: relative; overflow: hidden; }
    .loading, .error, .no-data {
      display: flex; align-items: center; justify-content: center;
      height: 200px; font-size: 12px; color: rgba(255,255,255,0.4);
    }
    .error { color: #ef5350; }
  `;constructor(){super(),this.hours=24,this._loading=!1,this._error="",this._chart=null,this._data=null}connectedCallback(){super.connectedCallback(),this._fetchData()}disconnectedCallback(){super.disconnectedCallback(),this._chart&&(this._chart.destroy(),this._chart=null)}async _fetchData(){this._loading=!0,this._error="";try{const{fetchAttributeHistory:e}=await Promise.resolve().then(function(){return ct}),t=await e(this.deviceId,this.attrName,this.hours);this._data=t,this._loading=!1,await this.updateComplete,this._renderChart()}catch(e){this._error=e.message||"Failed to load history",this._loading=!1}}_renderChart(){this._data&&0!==this._data.length&&requestAnimationFrame(()=>this._doRenderChart())}_doRenderChart(){if(!this._data||0===this._data.length)return;const e=this.shadowRoot.querySelector(".chart-wrap");if(!e)return;this._chart&&(this._chart.destroy(),this._chart=null),e.innerHTML="";const t=[],i=[];for(const e of this._data){const s=new Date(e.last_changed).getTime()/1e3,o=parseFloat(e.state);isNaN(o)||(t.push(s),i.push(o))}if(0===t.length)return;const s={width:e.clientWidth||660,height:200,cursor:{show:!0},select:{show:!1},legend:{show:!1},axes:[{stroke:"rgba(255,255,255,0.2)",grid:{stroke:"rgba(255,255,255,0.05)",width:1},ticks:{stroke:"rgba(255,255,255,0.1)",width:1},font:"9px Segoe UI, sans-serif",values:(e,t)=>t.map(e=>{const t=new Date(1e3*e);return`${t.getHours()}:${String(t.getMinutes()).padStart(2,"0")}`})},{stroke:"rgba(255,255,255,0.2)",grid:{stroke:"rgba(255,255,255,0.05)",width:1},ticks:{stroke:"rgba(255,255,255,0.1)",width:1},font:"9px Segoe UI, sans-serif",size:40}],series:[{},{stroke:"#00D4FF",width:1.5,fill:"rgba(0,212,255,0.08)"}]};this._chart=new yn(s,[t,i],e)}_setHours(e){this.hours=e,this._fetchData()}_close(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}render(){return B`
      <div class="overlay" @click=${e=>{e.target===e.currentTarget&&this._close()}}>
        <div class="chart-container">
          <div class="chart-header">
            <div>
              <div class="chart-title">${this.attrName.replace(/_/g," ")}</div>
              <div class="chart-subtitle">${this.deviceId}</div>
            </div>
            <button class="close-btn" @click=${this._close}>✕</button>
          </div>
          <div class="time-range">
            ${[1,6,24,168].map(e=>B`
              <button class="range-btn ${this.hours===e?"active":""}"
                @click=${()=>this._setHours(e)}>
                ${e<=24?`${e}h`:"7d"}
              </button>
            `)}
          </div>
          ${this._loading?B`<div class="loading">Loading...</div>`:this._error?B`<div class="error">${this._error}</div>`:this._data&&0!==this._data.length||this._loading?B`<div class="chart-wrap"></div>`:B`<div class="no-data">No history data</div>`}
        </div>
      </div>
    `}}customElements.define("attribute-chart",wn);class $n extends le{static properties={attrName:{type:String},warnOp:{type:String},warnValue:{type:String},critOp:{type:String},critValue:{type:String},transform:{type:String},transforms:{type:Array},haExposed:{type:Boolean},pinned:{type:Boolean},thresholdSource:{type:String}};static styles=[ce,n`
    :host {
      position: fixed;
      z-index: 600;
      font-family: var(--font-display);
    }
    .popover {
      width: 240px;
      max-width: 90vw;
      background: #161630;
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 8px;
      padding: 12px;
      box-shadow: 0 8px 24px rgba(0,0,0,0.6);
    }
    /* Arrow pointing up-right */
    .popover::before {
      content: '';
      position: absolute;
      top: -6px;
      right: 12px;
      width: 10px; height: 10px;
      background: #161630;
      border-left: 1px solid rgba(255,255,255,0.1);
      border-top: 1px solid rgba(255,255,255,0.1);
      transform: rotate(45deg);
    }

    .popover-title {
      font-size: 11px;
      font-weight: 600;
      color: #fff;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .popover-close {
      font-size: 14px;
      color: rgba(255,255,255,0.4);
      cursor: pointer;
      line-height: 1;
    }
    .popover-close:hover { color: #fff; }

    .divider {
      height: 1px;
      background: rgba(255,255,255,0.06);
      margin: 8px 0;
    }

    /* Threshold rows */
    .threshold-row {
      display: flex;
      align-items: center;
      gap: 4px;
      margin-bottom: 6px;
    }
    .threshold-row-label {
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      width: 32px;
      flex-shrink: 0;
      font-weight: 600;
    }
    .threshold-row-label.warn { color: rgba(255,183,77,0.7); }
    .threshold-row-label.crit { color: rgba(239,83,80,0.7); }

    .threshold-op {
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 3px;
      color: rgba(255,255,255,0.6);
      padding: 2px 4px;
      font-size: 11px;
      font-family: var(--font-data);
      cursor: pointer;
      appearance: none; -webkit-appearance: none; -moz-appearance: none;
    }
    .threshold-op option { background: #161630; color: #fff; }
    .threshold-op:hover, .threshold-op:focus { outline: none; color: #00D4FF; border-color: rgba(0,212,255,0.3); }

    .threshold-input {
      width: 52px;
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 3px;
      color: rgba(255,255,255,0.6);
      padding: 2px 4px;
      font-size: 11px;
      font-family: var(--font-data);
      text-align: center;
    }
    .threshold-input:focus { outline: none; border-color: rgba(0,212,255,0.3); color: #fff; }
    .threshold-input::placeholder { color: rgba(255,255,255,0.15); }

    .threshold-source {
      font-size: 8px;
      color: rgba(255,255,255,0.25);
      margin-left: auto;
      font-style: italic;
    }

    /* Transform */
    .field-label {
      font-size: 9px;
      color: rgba(255,255,255,0.35);
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 4px;
    }
    .transform-select {
      width: 100%;
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 4px;
      color: rgba(255,255,255,0.6);
      padding: 4px 6px;
      font-size: 11px;
      font-family: var(--font-data);
      cursor: pointer;
      appearance: none; -webkit-appearance: none; -moz-appearance: none;
    }
    .transform-select option { background: #161630; color: #fff; }
    .transform-select:hover, .transform-select:focus { outline: none; border-color: rgba(0,212,255,0.3); color: #fff; }

    /* Toggle rows */
    .toggle-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 2px 0;
    }
    .toggle-label {
      font-size: 11px;
      color: rgba(255,255,255,0.6);
    }
    .toggle-wrap { cursor: pointer; flex-shrink: 0; }
    .toggle {
      width: 28px; height: 16px; border-radius: 8px;
      position: relative; transition: background 0.2s;
    }
    .toggle.on-green  { background: #04d65c; }
    .toggle.on-cyan   { background: #00D4FF; }
    .toggle.off       { background: #444; }
    .toggle-knob {
      width: 12px; height: 12px; border-radius: 50%; background: #fff;
      position: absolute; top: 2px; transition: left 0.2s;
    }
    .toggle.on-green .toggle-knob,
    .toggle.on-cyan  .toggle-knob { left: 14px; }
    .toggle.off .toggle-knob      { left: 2px; }

    /* View History link */
    .view-history {
      font-size: 11px;
      color: var(--accent);
      cursor: pointer;
      text-decoration: none;
    }
    .view-history:hover {
      text-decoration: underline;
    }

    @media (max-width: 768px) {
      :host {
        top: auto !important;
        bottom: 0 !important;
        left: 0 !important;
        right: 0 !important;
        width: 100vw !important;
        transform: none !important;
      }
      .popover {
        width: 100%;
        max-width: 100%;
        border-radius: 12px 12px 0 0;
        padding: 16px 20px;
        box-sizing: border-box;
      }
      .popover::before { display: none; }
    }
  `];constructor(){super(),this.attrName="",this.warnOp=">",this.warnValue="",this.critOp=">",this.critValue="",this.transform="",this.transforms=[],this.haExposed=!1,this.pinned=!1,this.thresholdSource=""}connectedCallback(){super.connectedCallback(),requestAnimationFrame(()=>this._positionPopover())}_positionPopover(){if(window.innerWidth<=768)return;const e=this.parentElement;if(!e)return;const t=e.getBoundingClientRect();this.style.top=`${t.bottom+8}px`,this.style.left=`${Math.max(8,t.left-200)}px`;t.left-200+240>window.innerWidth&&(this.style.left=window.innerWidth-240-16+"px"),t.bottom+350>window.innerHeight&&(this.style.top=t.top-8+"px",this.style.transform="translateY(-100%)")}render(){const e=this.attrName.replace(/_/g," ");return B`
      <div class="popover" @click=${e=>e.stopPropagation()}>
        <div class="popover-title">
          <span>${e} Settings</span>
          <span class="popover-close" @click=${this._onClose}>&times;</span>
        </div>

        <!-- Warning threshold -->
        <div class="threshold-row">
          <span class="threshold-row-label warn">warn</span>
          <select class="threshold-op"
            aria-label="Warning threshold operator"
            .value=${this.warnOp||">"}
            @change=${e=>this._onWarnChanged(this.warnValue,e.target.value)}>
            <option value=">">&gt;</option>
            <option value="<">&lt;</option>
            <option value=">=">&gt;=</option>
            <option value="<=">&lt;=</option>
          </select>
          <input class="threshold-input" type="number"
            aria-label="Warning threshold value"
            placeholder="\u2014"
            .value=${this.warnValue||""}
            @change=${e=>this._onWarnChanged(e.target.value,this.warnOp||">")}>
          ${this.thresholdSource&&"device"!==this.thresholdSource?B`
            <span class="threshold-source">${this.thresholdSource}</span>
          `:""}
        </div>

        <!-- Critical threshold -->
        <div class="threshold-row">
          <span class="threshold-row-label crit">crit</span>
          <select class="threshold-op"
            aria-label="Critical threshold operator"
            .value=${this.critOp||">"}
            @change=${e=>this._onCritChanged(this.critValue,e.target.value)}>
            <option value=">">&gt;</option>
            <option value="<">&lt;</option>
            <option value=">=">&gt;=</option>
            <option value="<=">&lt;=</option>
          </select>
          <input class="threshold-input" type="number"
            aria-label="Critical threshold value"
            placeholder="\u2014"
            .value=${this.critValue||""}
            @change=${e=>this._onCritChanged(e.target.value,this.critOp||">")}>
        </div>

        <div class="divider"></div>

        <!-- Transform -->
        <div class="field-label">Transform</div>
        <select class="transform-select"
          aria-label="Value transform"
          .value=${this.transform||""}
          @change=${e=>this._onTransformChanged(e.target.value)}>
          ${(this.transforms||[]).map(e=>B`
            <option value=${e.value} ?selected=${e.value===this.transform}>${e.label}</option>
          `)}
        </select>

        <div class="divider"></div>

        <!-- HA Exposure toggle -->
        <div class="toggle-row">
          <span class="toggle-label">HA Exposure</span>
          <span class="toggle-wrap"
            role="switch"
            aria-checked=${this.haExposed?"true":"false"}
            aria-label="Expose to Home Assistant"
            tabindex="0"
            @click=${this._onToggleHA}
            @keydown=${e=>("Enter"===e.key||" "===e.key)&&this._onToggleHA()}>
            <div class="toggle ${this.haExposed?"on-green":"off"}">
              <div class="toggle-knob"></div>
            </div>
          </span>
        </div>

        <!-- Pin to Card toggle -->
        <div class="toggle-row" style="margin-top: 6px;">
          <span class="toggle-label">Pin to Card</span>
          <span class="toggle-wrap"
            role="switch"
            aria-checked=${this.pinned?"true":"false"}
            aria-label="Pin attribute to card"
            tabindex="0"
            @click=${this._onTogglePin}
            @keydown=${e=>("Enter"===e.key||" "===e.key)&&this._onTogglePin()}>
            <div class="toggle ${this.pinned?"on-cyan":"off"}">
              <div class="toggle-knob"></div>
            </div>
          </span>
        </div>

        ${this.haExposed?B`
          <div class="divider"></div>
          <span class="view-history" @click=${this._onViewHistory}>View History</span>
        `:""}
      </div>
    `}_fire(e,t={}){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}_onWarnChanged(e,t){this._fire("threshold-changed",{name:this.attrName,value:e,op:t})}_onCritChanged(e,t){this._fire("crit-threshold-changed",{name:this.attrName,value:e,op:t})}_onTransformChanged(e){this._fire("transform-changed",{attr:this.attrName,transform:e||null})}_onToggleHA(){this._fire("ha-exposure-toggled",{name:this.attrName})}_onTogglePin(){this._fire("pin-attribute",{name:this.attrName,pinned:!this.pinned})}_onViewHistory(){this._fire("view-history",{name:this.attrName})}_onClose(){this._fire("close-popover")}}customElements.define("attribute-popover",$n);class kn extends le{static properties={device:{type:Object},effectiveSettings:{type:Object},haOverrides:{type:Object},groups:{type:Object},cardAttributes:{type:Array},attributeTransforms:{type:Object},groupTransforms:{type:Object},_showHidden:{type:Boolean,state:!0},_expandedChart:{type:String,state:!0},_openPopover:{type:String,state:!0}};static styles=[ce,n`
    :host { font-family: var(--font-display); }
    /* Attributes section */
    .section {
      background: rgba(255,255,255,0.05); border-radius: 8px; padding: 16px;
      margin-bottom: 16px;
    }
    .section-title {
      font-size: 12px; color: #238ecc; text-transform: uppercase;
      letter-spacing: 1px; margin-bottom: 12px; font-weight: 600;
    }
    .attr-grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
      gap: 12px; align-items: start;
    }
    .attr-tile {
      background: #0d0d1f; border-radius: 8px; padding: 12px;
      position: relative; transition: opacity 0.2s;
      overflow: hidden;
    }
    .attr-tile.ok { border: 1px solid #04d65c; }
    .attr-tile.exceeded { border: 1px solid #ffb74d; }
    .attr-tile.critical { border: 1px solid #ef5350; }
    .attr-label {
      font-size: 10px; color: #fff; text-transform: uppercase;
      letter-spacing: 0.5px; display: flex; align-items: center; gap: 4px;
    }
    .attr-pin {
      font-size: 10px; cursor: pointer; opacity: 0.3;
      transition: opacity 0.15s; line-height: 1; user-select: none;
    }
    .attr-pin:hover { opacity: 0.7; }
    .attr-pin.pinned { opacity: 1; }
    .attr-delete {
      position: absolute; top: 6px; right: 8px;
      font-size: 14px; color: #fff; cursor: pointer; line-height: 1;
    }
    .attr-delete:hover { color: #ef5350; }
    .val-row {
      display: flex; justify-content: space-between; align-items: baseline; margin-top: 4px;
    }
    .attr-val {
      font-size: 18px; font-weight: 700; color: #00D4FF;
      font-family: var(--font-data); transition: color 0.2s;
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      max-width: calc(100% - 24px);
    }
    .attr-val.exceeded-val { color: #ffb74d; }
    .attr-val.critical-val { color: #ef5350; }
    .attr-unit { font-size: 11px; color: rgba(255,255,255,0.5); font-weight: 400; }
    .attr-cog {
      font-size: 14px; color: rgba(255,255,255,0.55); cursor: pointer;
      transition: color 0.2s; user-select: none;
    }
    .attr-cog:hover { color: #00D4FF; }
    .attr-cog.active { color: #00D4FF; }
    .popover-anchor { position: relative; }

    @media (max-width: 768px) {
      .attr-grid { grid-template-columns: 1fr; }
    }
  `];constructor(){super(),this.device=null,this.effectiveSettings=null,this.haOverrides={},this.groups={},this.cardAttributes=[],this.attributeTransforms={},this.groupTransforms={},this._showHidden=!1,this._expandedChart=null,this._openPopover=null,this._onDocClick=this._onDocClick.bind(this)}_isExposed(e){if(void 0!==this.haOverrides[e])return this.haOverrides[e];const t=this.effectiveSettings;return void 0!==t?.ha_exposure_overrides?.[e]?t.ha_exposure_overrides[e]:"all"===t?.ha_exposure||!!t?.ha_exposed_attributes?.includes(e)}_getThresholdForAttr(e){const t=this.effectiveSettings;if(!t)return null;const i=(t.thresholds||{})[e];if(null==i)return null;const s="object"==typeof i?i.value:i;if(null==s)return null;const o=this.device?.threshold_overrides||{},n=this.device?.group_policy,r=n?this.groups[n]:null;let a="global";return null!=o[e]?a="device":null!=r?.thresholds?.[e]&&(a="Group Policy"),{value:s,source:a}}_checkThreshold(e,t){if(!t||null==e||"number"!=typeof e)return!1;const i="object"==typeof t?t.value:t,s="object"==typeof t&&t.op||">";if(null==i)return!1;switch(s){case">":default:return e>i;case"<":return e<i;case">=":return e>=i;case"<=":return e<=i;case"==":return e===i;case"!=":return e!==i}}_getThresholdOp(e){const t=(this.device?.threshold_overrides||{})[e];if(null!=t&&"object"==typeof t)return t.op||">";const i=this.effectiveSettings;if(!i)return">";const s=(i.thresholds||{})[e];return null!=s&&"object"==typeof s&&s.op||">"}_getThresholdVal(e){const t=(this.device?.threshold_overrides||{})[e];if(null!=t)return"object"==typeof t?t.value:t;const i=this._getThresholdForAttr(e);return i?i.value:null}_getCritThresholdOp(e){const t=(this.device?.crit_threshold_overrides||{})[e];return null!=t&&"object"==typeof t&&t.op||">"}_getCritThresholdVal(e){const t=(this.device?.crit_threshold_overrides||{})[e];return null!=t?"object"==typeof t?t.value:t:null}render(){if(!this.device)return B``;const e=Object.entries(this.device.attributes||{}).sort(([e],[t])=>e.localeCompare(t)),t=this.device.hidden_attributes||[],i=e.filter(([e])=>!t.includes(e)),s=e.filter(([e])=>t.includes(e));if(0===e.length)return B``;const o=this.device.group_policy,n=o?o.replace(/_/g," "):"";return B`
      <div class="section">
        <div class="section-title">Attributes</div>
        ${o?B`
          <div style="display:flex; align-items:center; gap:8px; margin-bottom:12px; padding:8px 12px; background:rgba(179,136,255,0.08); border:1px solid rgba(179,136,255,0.2); border-radius:6px; font-size:11px;">
            <span style="color:#b388ff; font-weight:600;">Group Policy Active</span>
            <span style="color:rgba(255,255,255,0.5);">Thresholds and settings inherited from</span>
            <span style="color:#b388ff; font-family:var(--font-data);">${n}</span>
          </div>
        `:""}
        <div class="attr-grid">
          ${i.map(([e,t])=>this._renderAttrTile(e,t))}
        </div>
        ${s.length>0?B`
          <div style="margin-top: 12px;">
            <div style="font-size: 10px; color: #fff; margin-bottom: 6px; cursor: pointer;"
              @click=${()=>this._showHidden=!this._showHidden}>
              ${this._showHidden?"▾":"▸"} ${s.length} hidden attribute${1!==s.length?"s":""}
            </div>
            ${this._showHidden?B`
              <div style="display: flex; gap: 6px; flex-wrap: wrap;">
                ${s.map(([e])=>B`
                  <span style="font-size: 11px; background: #0d0d1f; color: #fff; padding: 3px 10px; border-radius: 4px; display: flex; align-items: center; gap: 4px;">
                    ${e.replace(/_/g," ")}
                    <span style="cursor: pointer; color: #00D4FF; font-size: 10px;"
                      @click=${()=>this._onUnhide(e)}>show</span>
                  </span>
                `)}
              </div>
            `:""}
          </div>
        `:""}
      </div>
    `}_renderAttrTile(e,t){const i=this._isExposed(e),s=this._getThresholdForAttr(e),o=null!=t.value?t.value:null,n=(this.device?.threshold_overrides||{})[e],r=null!=n?n:s?s.value:null,a=this._checkThreshold(o,r),l=this._getThresholdOp(e),d=this._getThresholdVal(e),c=(this.cardAttributes||[]).includes(e),p=(this.attributeTransforms||{})[e]||"",h=this._getCritThresholdOp(e),u=this._getCritThresholdVal(e),g=this.device?.crit_threshold_overrides||{},f=null!=g[e]?g[e]:null,m=this._checkThreshold(o,f),b=m?"critical":a?"exceeded":null!=r||null!=f?"ok":"",v=m?"critical-val":a?"exceeded-val":"",x=this._openPopover===e,_=s&&"device"!==s.source&&null==n?s.source:"";return B`
      <div class="attr-tile ${b}">
        <span class="attr-label">${e.replace(/_/g," ")}
          <span class="attr-pin ${c?"pinned":""}"
            title="${c?"Unpin from card":"Pin to card"}"
            @click=${t=>{t.stopPropagation(),this._togglePin(e)}}>&#x1F4CC;</span>
        </span>
        <span class="attr-delete" title="Remove attribute"
          @click=${()=>this._onDelete(e)}>&times;</span>
        <div class="val-row">
          <div class="attr-val ${v}">
            ${this._formatValue(o,t.unit,p)}
          </div>
          <div class="popover-anchor">
            <span class="attr-cog ${x?"active":""}"
              title="Settings"
              @click=${t=>{t.stopPropagation(),this._togglePopover(e)}}>&#x2699;</span>
            ${x?B`
              <attribute-popover
                .attrName=${e}
                .warnOp=${l}
                .warnValue=${null!=d?String(d):""}
                .critOp=${h}
                .critValue=${null!=u?String(u):""}
                .transform=${p}
                .transforms=${function(){const e=ge.map(e=>({value:e.id,label:e.name}));return[...me,...e]}()}
                .haExposed=${i}
                .pinned=${c}
                .thresholdSource=${_}
                @view-history=${t=>{t.stopPropagation(),this._expandedChart=e,this._openPopover=null}}
                @close-popover=${()=>{this._openPopover=null}}
              ></attribute-popover>
            `:""}
          </div>
        </div>
        ${this._expandedChart===e?B`
          <attribute-chart
            .deviceId=${this.device?.device_id||""}
            .attrName=${e}
            @close=${()=>{this._expandedChart=null}}
          ></attribute-chart>
        `:""}
      </div>
    `}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this._onDocClick)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this._onDocClick)}_onDocClick(){this._openPopover&&(this._openPopover=null)}_togglePopover(e){this._openPopover=this._openPopover===e?null:e}_onDelete(e){this.dispatchEvent(new CustomEvent("attribute-deleted",{detail:{name:e},bubbles:!0,composed:!0}))}_onUnhide(e){this.dispatchEvent(new CustomEvent("attribute-unhidden",{detail:{name:e},bubbles:!0,composed:!0}))}_onToggleExposure(e){this.dispatchEvent(new CustomEvent("ha-exposure-toggled",{detail:{name:e},bubbles:!0,composed:!0}))}_onThresholdChange(e,t,i){this.dispatchEvent(new CustomEvent("threshold-changed",{detail:{name:e,value:t,op:i},bubbles:!0,composed:!0}))}_onCritThresholdChange(e,t,i){this.dispatchEvent(new CustomEvent("crit-threshold-changed",{detail:{name:e,value:t,op:i},bubbles:!0,composed:!0}))}_formatValue(e,t,i){if(null==e)return"—";if(i){return ue(e,i)}return B`${e}<span class="attr-unit">${t||""}</span>`}_onTransformChange(e,t){this.dispatchEvent(new CustomEvent("transform-changed",{detail:{attr:e,transform:t||null},bubbles:!0,composed:!0}))}_togglePin(e){this.dispatchEvent(new CustomEvent("pin-attribute",{detail:{name:e,pinned:!(this.cardAttributes||[]).includes(e)},bubbles:!0,composed:!0}))}}customElements.define("device-attributes",kn);const Sn=["shutdown","halt","poweroff","destroy"];class Cn extends le{static properties={device:{type:Object},serverCommands:{type:Object},commandResult:{type:String},_showHiddenCmds:{type:Boolean,state:!0},_showAddCommand:{type:Boolean,state:!0},_editingCommandName:{type:String,state:!0},_editCommandForm:{type:Object,state:!0}};static styles=[ce,n`
    .section {
      background: rgba(255,255,255,0.05); border-radius: 8px; padding: 16px;
      margin-bottom: 16px;
    }
    .section-title {
      font-size: 12px; color: #238ecc; text-transform: uppercase;
      letter-spacing: 1px; margin-bottom: 12px; font-weight: 600;
    }
    .commands { display: flex; gap: 6px; flex-wrap: wrap; }
    .cmd-wrap {
      display: inline-flex; position: relative;
    }
    .cmd-btn {
      background: rgba(255,255,255,0.1); border: none; color: rgba(255,255,255,0.8); padding: 8px 14px;
      border-radius: 6px; cursor: pointer; font-size: 13px; transition: all 0.2s;
    }
    .cmd-btn:hover { background: rgba(255,255,255,0.15); }
    .cmd-btn.danger { background: #5a2a2a; color: #ef5350; }
    .cmd-btn.danger:hover { background: #6a3a3a; }
    .cmd-eye {
      position: absolute; top: -4px; right: -4px;
      background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 50%;
      width: 16px; height: 16px; display: flex; align-items: center;
      justify-content: center; cursor: pointer; font-size: 9px;
      color: #fff; transition: all 0.15s; line-height: 1;
    }
    .cmd-eye:hover { color: #00D4FF; border-color: #00D4FF; background: rgba(0,212,255,0.1); }
    .cmd-result {
      margin-top: 8px; padding: 8px 12px; background: #0d0d1f;
      border-radius: 4px; font-size: 12px; color: #fff; font-family: monospace;
    }
    .sensor-table { width: 100%; border-collapse: collapse; margin-bottom: 12px; }
    .sensor-table th {
      text-align: left; font-size: 10px; color: #fff; text-transform: uppercase;
      letter-spacing: 0.5px; padding: 6px 8px; border-bottom: 1px solid rgba(255,255,255,0.1);
    }
    .sensor-table td {
      font-size: 12px; color: rgba(255,255,255,0.8); padding: 7px 8px; border-bottom: 1px solid rgba(255,255,255,0.05);
    }
    .sensor-table td.mono { font-family: monospace; font-size: 11px; }
    .sensor-table tr:last-child td { border-bottom: none; }
    .sensor-actions { display: flex; gap: 4px; }
    .sensor-btn {
      background: none; border: none; cursor: pointer; font-size: 11px;
      padding: 2px 6px; border-radius: 3px; transition: all 0.15s;
    }
    .sensor-btn.edit   { color: #00D4FF; }
    .sensor-btn.edit:hover  { background: rgba(0,212,255,0.1); }
    .sensor-btn.remove { color: #fff; }
    .sensor-btn.remove:hover { color: #ef5350; background: rgba(239,83,80,0.1); }
    .sensor-form {
      background: #0d0d1f; border-radius: 6px; padding: 14px; margin-bottom: 12px;
    }
    .sensor-form-grid {
      display: grid; grid-template-columns: 1fr 2fr; gap: 8px; margin-bottom: 10px;
    }
    .sensor-form-grid input {
      background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 4px;
      color: #fff; padding: 5px 8px; font-size: 12px;
    }
    .sensor-form-grid input:focus { outline: none; border-color: #00D4FF; }
    .sensor-form-grid input::placeholder { color: #fff; }
    .sensor-form-actions { display: flex; gap: 6px; }
    .form-btn {
      border: none; padding: 5px 14px; border-radius: 4px; cursor: pointer; font-size: 12px;
    }
    .form-btn.save   { background: #00D4FF; color: #0d0d1f; font-weight: 600; }
    .form-btn.cancel { background: rgba(255,255,255,0.1); color: #fff; }
    .add-btn {
      background: none; border: 1px dashed rgba(255,255,255,0.1); color: #fff; padding: 6px 14px;
      border-radius: 6px; cursor: pointer; font-size: 12px; transition: all 0.15s;
      margin-top: 8px;
    }
    .add-btn:hover { border-color: #00D4FF; color: #00D4FF; }

    @media (max-width: 768px) {
      .commands { grid-template-columns: 1fr; }
    }
  `];constructor(){super(),this.device=null,this.serverCommands={},this.commandResult="",this._showHiddenCmds=!1,this._showAddCommand=!1,this._editingCommandName=null,this._editCommandForm=null}render(){if(!this.device)return B``;const e=this.device.allowed_commands||[],t=this.serverCommands||{},i=Object.keys(t),s=[...new Set([...e,...i])],o=this.device.hidden_commands||[],n=s.filter(e=>!o.includes(e)),r=s.filter(e=>o.includes(e)),a=(this.device.active_plugins||[]).includes("custom_command");return B`
      <div class="section">
        <div class="section-title">Commands</div>

        ${n.length>0?B`
          <div class="commands" style="margin-bottom: 12px;">
            ${n.map(e=>B`
              <span class="cmd-wrap">
                <button class="cmd-btn ${function(e){const t=e.toLowerCase();return Sn.some(e=>t.includes(e))}(e)?"danger":""}"
                  @click=${()=>this._onSend(e)}>${e}</button>
                <span class="cmd-eye" title="Hide command"
                  @click=${t=>{t.stopPropagation(),this._onHide(e)}}>&#128065;</span>
              </span>
            `)}
          </div>
        `:""}
        ${this.commandResult?B`<div class="cmd-result">${this.commandResult}</div>`:""}

        ${i.length>0?B`
          <div style="margin-top: 8px; font-size: 11px; color: #fff; margin-bottom: 6px;">Server-managed commands</div>
          <table class="sensor-table">
            <thead><tr><th>Name</th><th>Shell Command</th><th></th></tr></thead>
            <tbody>
              ${Object.entries(t).map(([e,t])=>B`
                <tr>
                  <td>${e}</td>
                  <td class="mono">${t}</td>
                  <td>
                    <div class="sensor-actions">
                      ${a?B`<button class="sensor-btn edit" @click=${()=>this._startEdit(e,t)}>Edit</button>`:""}
                      <button class="sensor-btn remove" @click=${()=>this._onRemove(e)}>Delete</button>
                    </div>
                  </td>
                </tr>
              `)}
            </tbody>
          </table>
        `:""}

        ${a&&(this._editingCommandName||this._showAddCommand)?B`
          <div class="sensor-form" style="margin-top: 8px;">
            <div class="sensor-form-grid">
              <input type="text" placeholder="Command name"
                .value=${this._editCommandForm?.name||""}
                ?disabled=${!!this._editingCommandName}
                @input=${e=>this._editCommandForm={...this._editCommandForm,name:e.target.value}}>
              <input type="text" placeholder="Shell command (e.g. notify-send 'Hello')"
                .value=${this._editCommandForm?.shell||""}
                @input=${e=>this._editCommandForm={...this._editCommandForm,shell:e.target.value}}
                @keydown=${e=>"Enter"===e.key&&this._saveForm()}>
            </div>
            <div class="sensor-form-actions">
              <button class="form-btn save" @click=${this._saveForm}>${this._editingCommandName?"Update":"Add"}</button>
              <button class="form-btn cancel" @click=${this._cancelForm}>Cancel</button>
            </div>
          </div>
        `:a?B`
          <button class="add-btn" @click=${this._startAdd}>+ Add Command</button>
        `:""}

        ${r.length>0?B`
          <div style="margin-top: 12px;">
            <div style="font-size: 10px; color: #fff; margin-bottom: 6px; cursor: pointer;"
              @click=${()=>this._showHiddenCmds=!this._showHiddenCmds}>
              ${this._showHiddenCmds?"▾":"▸"} ${r.length} hidden
            </div>
            ${this._showHiddenCmds?B`
              <div style="display: flex; gap: 6px; flex-wrap: wrap;">
                ${r.map(e=>B`
                  <span style="font-size: 11px; background: #0d0d1f; color: #fff; padding: 3px 10px; border-radius: 4px; display: flex; align-items: center; gap: 6px;">
                    ${e}
                    <span style="cursor: pointer; color: #00D4FF; font-size: 10px;"
                      @click=${()=>this._onUnhide(e)}>show</span>
                  </span>
                `)}
              </div>
            `:""}
          </div>
        `:""}
      </div>
    `}_startAdd(){this._showAddCommand=!0,this._editingCommandName=null,this._editCommandForm={name:"",shell:""}}_startEdit(e,t){this._editingCommandName=e,this._showAddCommand=!1,this._editCommandForm={name:e,shell:t}}_saveForm(){const e=this._editCommandForm;if(!e)return;const t=(e.name||"").trim(),i=(e.shell||"").trim();t&&i&&(this.dispatchEvent(new CustomEvent("server-command-save",{detail:{name:t,shell:i,editing:this._editingCommandName},bubbles:!0,composed:!0})),this._cancelForm())}_cancelForm(){this._showAddCommand=!1,this._editingCommandName=null,this._editCommandForm=null}_onSend(e){this.dispatchEvent(new CustomEvent("command-send",{detail:{command:e},bubbles:!0,composed:!0}))}_onHide(e){this.dispatchEvent(new CustomEvent("command-hide",{detail:{name:e},bubbles:!0,composed:!0}))}_onUnhide(e){this.dispatchEvent(new CustomEvent("command-unhide",{detail:{name:e},bubbles:!0,composed:!0}))}_onRemove(e){this.dispatchEvent(new CustomEvent("server-command-remove",{detail:{name:e},bubbles:!0,composed:!0}))}}customElements.define("device-commands",Cn);class En extends le{static properties={device:{type:Object},configInterval:{type:Number},customSensors:{type:Object},_showAddSensor:{type:Boolean,state:!0},_editSensorKey:{type:String,state:!0},_sensorForm:{type:Object,state:!0}};static styles=[ce,n`
    .section {
      background: rgba(255,255,255,0.05); border-radius: 8px; padding: 16px;
      margin-bottom: 16px;
    }
    .section-title {
      font-size: 12px; color: #238ecc; text-transform: uppercase;
      letter-spacing: 1px; margin-bottom: 12px; font-weight: 600;
    }

    .config-row { display: flex; gap: 10px; align-items: center; margin-bottom: 14px; }
    .config-label { font-size: 12px; color: #fff; min-width: 120px; }
    .config-input {
      background: #0d0d1f; border: 1px solid rgba(255,255,255,0.1); border-radius: 4px;
      color: #fff; padding: 5px 10px; font-size: 13px; width: 100px;
    }
    .config-input:focus { outline: none; border-color: #00D4FF; }
    .plugins-list { display: flex; gap: 6px; flex-wrap: wrap; }
    .plugin-badge {
      background: #0d0d1f; color: #fff; padding: 3px 10px;
      border-radius: 4px; font-size: 11px;
    }

    /* Sensor table */
    .sensor-table { width: 100%; border-collapse: collapse; margin-bottom: 12px; }
    .sensor-table th {
      text-align: left; font-size: 10px; color: #fff; text-transform: uppercase;
      letter-spacing: 0.5px; padding: 6px 8px; border-bottom: 1px solid rgba(255,255,255,0.1);
    }
    .sensor-table td {
      font-size: 12px; color: rgba(255,255,255,0.8); padding: 7px 8px; border-bottom: 1px solid rgba(255,255,255,0.05);
      font-family: monospace;
    }
    .sensor-table tr:last-child td { border-bottom: none; }
    .sensor-actions { display: flex; gap: 4px; }
    .sensor-btn {
      background: none; border: none; cursor: pointer; font-size: 11px;
      padding: 2px 6px; border-radius: 3px; transition: all 0.15s;
    }
    .sensor-btn.edit   { color: #00D4FF; }
    .sensor-btn.edit:hover  { background: rgba(0,212,255,0.1); }
    .sensor-btn.remove { color: #fff; }
    .sensor-btn.remove:hover { color: #ef5350; background: rgba(239,83,80,0.1); }

    /* Sensor form */
    .sensor-form {
      background: #0d0d1f; border-radius: 6px; padding: 14px; margin-bottom: 12px;
    }
    .sensor-form-grid {
      display: grid; grid-template-columns: 1fr 2fr 80px 80px; gap: 8px; margin-bottom: 10px;
    }
    .sensor-form-grid input {
      background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 4px;
      color: #fff; padding: 5px 8px; font-size: 12px;
    }
    .sensor-form-grid input:focus { outline: none; border-color: #00D4FF; }
    .sensor-form-grid input::placeholder { color: #fff; }
    .sensor-form-actions { display: flex; gap: 6px; }
    .form-btn {
      border: none; padding: 5px 14px; border-radius: 4px; cursor: pointer; font-size: 12px;
    }
    .form-btn.save   { background: #00D4FF; color: #0d0d1f; font-weight: 600; }
    .form-btn.cancel { background: rgba(255,255,255,0.1); color: #fff; }

    /* cmd-btn (used for Add Sensor button) */
    .cmd-btn {
      background: rgba(255,255,255,0.1); border: none; color: rgba(255,255,255,0.8); padding: 8px 16px;
      border-radius: 6px; cursor: pointer; font-size: 13px; transition: all 0.2s;
    }
    .cmd-btn:hover { background: rgba(255,255,255,0.15); }

    /* Push config */
    .push-row { display: flex; align-items: center; gap: 12px; margin-top: 14px; flex-wrap: wrap; }
    .push-btn {
      background: #2e7d32; border: none; color: #fff; padding: 8px 20px;
      border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 600;
      transition: all 0.2s;
    }
    .push-btn:hover    { background: #388e3c; }
    .push-btn:disabled { opacity: 0.5; cursor: default; }
    .push-status        { font-size: 12px; color: #fff; }
    .push-status.synced { color: #04d65c; }
    .push-status.pending{ color: #ffb74d; }

    @media (max-width: 768px) {
      .sensor-table { font-size: 11px; }
      .sensor-form-grid { flex-direction: column; }
      .sensor-form-grid input { width: 100%; box-sizing: border-box; }
    }
  `];constructor(){super(),this.device=null,this.configInterval=30,this.customSensors={},this.pushing=!1,this.pushStatus="",this.lastPushed="",this._showAddSensor=!1,this._editSensorKey=null,this._sensorForm={name:"",command:"",interval:30,unit:""}}render(){if(!this.device)return B``;const e=this.device.remote_config||{},t=this.device.active_plugins||(e.plugins?Object.keys(e.plugins):[]),i=this.customSensors;return B`
      <div class="section">
        <div class="section-title">Agent Configuration</div>

        <div class="config-row">
          <span class="config-label">Collection interval</span>
          <input class="config-input" type="number" min="5"
            .value=${String(this.configInterval)}
            @input=${e=>this._onIntervalChange(Number(e.target.value))}>
          <span style="font-size: 12px; color: #fff; margin-left: 4px;">seconds</span>
        </div>

        ${t.length>0?B`
          <div class="config-row">
            <span class="config-label">Active plugins</span>
            <div class="plugins-list">
              ${t.map(e=>B`<span class="plugin-badge">${e}</span>`)}
            </div>
          </div>
        `:""}

        <div style="margin-bottom: 10px;">
          <div class="section-title" style="margin-bottom: 8px;">Custom Sensors</div>
          ${Object.keys(i).length>0?B`
            <table class="sensor-table">
              <thead>
                <tr>
                  <th>Name</th><th>Command</th><th>Interval</th><th>Unit</th><th></th>
                </tr>
              </thead>
              <tbody>
                ${Object.entries(i).map(([e,t])=>B`
                  <tr>
                    <td>${e}</td>
                    <td>${t.command}</td>
                    <td>${t.interval}s</td>
                    <td>${t.unit||"—"}</td>
                    <td>
                      <div class="sensor-actions">
                        <button class="sensor-btn edit"   @click=${()=>this._startEdit(e,t)}>Edit</button>
                        <button class="sensor-btn remove" @click=${()=>this._onRemove(e)}>Remove</button>
                      </div>
                    </td>
                  </tr>
                `)}
              </tbody>
            </table>
          `:B`<div style="font-size: 13px; color: #fff; margin-bottom: 10px;">No custom sensors</div>`}

          ${this._showAddSensor||this._editSensorKey?this._renderSensorForm():B`
            <button class="cmd-btn" style="font-size: 12px; padding: 5px 12px;"
              @click=${this._startAdd}>+ Add Sensor</button>
          `}
        </div>


      </div>
    `}_renderSensorForm(){const e=this._sensorForm;return B`
      <div class="sensor-form">
        <div class="sensor-form-grid">
          <input type="text" placeholder="Name (e.g. ping_gw)"
            .value=${e.name}
            @input=${t=>this._sensorForm={...e,name:t.target.value}}>
          <input type="text" placeholder="Command (e.g. ping -c1 10.0.0.1)"
            .value=${e.command}
            @input=${t=>this._sensorForm={...e,command:t.target.value}}>
          <input type="number" placeholder="60"
            .value=${String(e.interval)}
            @input=${t=>this._sensorForm={...e,interval:Number(t.target.value)}}>
          <input type="text" placeholder="Unit"
            .value=${e.unit}
            @input=${t=>this._sensorForm={...e,unit:t.target.value}}>
        </div>
        <div class="sensor-form-actions">
          <button class="form-btn save"   @click=${this._saveForm}>Save</button>
          <button class="form-btn cancel" @click=${this._cancelForm}>Cancel</button>
        </div>
      </div>
    `}_startAdd(){this._showAddSensor=!0,this._editSensorKey=null,this._sensorForm={name:"",command:"",interval:30,unit:""}}_startEdit(e,t){this._editSensorKey=e,this._showAddSensor=!1,this._sensorForm={name:e,command:t.command,interval:t.interval||30,unit:t.unit||""}}_saveForm(){const{name:e,command:t,interval:i,unit:s}=this._sensorForm;e.trim()&&t.trim()&&(this.dispatchEvent(new CustomEvent("sensor-save",{detail:{key:e.trim(),sensor:{command:t,interval:i||30,unit:s},oldKey:this._editSensorKey},bubbles:!0,composed:!0})),this._cancelForm())}_cancelForm(){this._showAddSensor=!1,this._editSensorKey=null,this._sensorForm={name:"",command:"",interval:30,unit:""}}_onIntervalChange(e){this.dispatchEvent(new CustomEvent("interval-changed",{detail:{value:e},bubbles:!0,composed:!0}))}_onRemove(e){this.dispatchEvent(new CustomEvent("sensor-remove",{detail:{key:e},bubbles:!0,composed:!0}))}}customElements.define("device-config",En);class Tn extends le{static properties={_open:{type:Boolean,state:!0},_type:{type:String,state:!0},_title:{type:String,state:!0},_message:{type:String,state:!0},_placeholder:{type:String,state:!0},_confirmLabel:{type:String,state:!0},_confirmDanger:{type:Boolean,state:!0},_inputValue:{type:String,state:!0}};static styles=[ce,n`
    :host { display: contents; }

    .overlay {
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(0, 0, 0, 0.6);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1200;
      animation: fadeIn var(--transition) ease;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    .dialog {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-modal);
      padding: 24px;
      min-width: 360px;
      max-width: 480px;
      width: 90vw;
      display: flex;
      flex-direction: column;
      gap: 16px;
      animation: slideUp var(--transition) ease;
    }

    @keyframes slideUp {
      from { opacity: 0; transform: translateY(12px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .dialog-title {
      font-size: 16px;
      font-weight: 600;
      color: var(--text-primary);
      margin: 0;
    }

    .dialog-message {
      font-size: 13px;
      color: var(--text-secondary);
      line-height: 1.5;
      margin: 0;
    }

    .dialog-input {
      width: 100%;
      padding: 10px 12px;
      border: 1px solid var(--border);
      border-radius: var(--radius-md, 8px);
      background: var(--bg-input);
      color: var(--text-primary);
      font-size: 14px;
      font-family: inherit;
      outline: none;
      transition: border-color var(--transition);
      box-sizing: border-box;
    }

    .dialog-input:focus {
      border-color: var(--accent);
    }

    .dialog-input::placeholder {
      color: var(--text-dim, rgba(255,255,255,0.4));
    }

    .dialog-footer {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      margin-top: 4px;
    }

    .btn {
      border: none;
      padding: 9px 20px;
      border-radius: var(--radius-md, 8px);
      cursor: pointer;
      font-size: 13px;
      font-family: inherit;
      transition: background var(--transition), opacity var(--transition);
    }

    .btn-cancel {
      background: var(--bg-hover);
      color: var(--text-secondary);
    }

    .btn-cancel:hover {
      background: var(--bg-subtle);
      color: var(--text-primary);
    }

    .btn-confirm {
      background: var(--accent);
      color: #0a0a1a;
      font-weight: 600;
    }

    .btn-confirm:hover {
      opacity: 0.85;
    }

    .btn-confirm.danger {
      background: var(--danger);
      color: #fff;
    }

    @media (max-width: 480px) {
      .dialog {
        min-width: unset;
        width: calc(100vw - 32px);
        max-width: none;
      }

      .dialog-footer {
        flex-direction: column;
      }

      .dialog-footer .btn {
        width: 100%;
        text-align: center;
      }
    }
  `];constructor(){super(),this._open=!1,this._type="confirm",this._title="",this._message="",this._placeholder="",this._confirmLabel="",this._confirmDanger=!1,this._inputValue="",this._resolve=null}show({type:e="confirm",title:t="",message:i="",placeholder:s="",defaultValue:o="",confirmLabel:n="",confirmDanger:r=!1}={}){return this._type=e,this._title=t,this._message=i,this._placeholder=s,this._confirmLabel=n||("prompt"===e?"Submit":"Confirm"),this._confirmDanger=r,this._inputValue=o,this._open=!0,new Promise(e=>{this._resolve=e})}_cancel(){this._open=!1,this._resolve&&(this._resolve("prompt"===this._type&&null),this._resolve=null)}_confirm(){this._open=!1,this._resolve&&(this._resolve("prompt"!==this._type||this._inputValue),this._resolve=null)}_onKeyDown(e){"Enter"===e.key&&(e.preventDefault(),this._confirm())}_onInput(e){this._inputValue=e.target.value}updated(e){e.has("_open")&&this._open&&"prompt"===this._type&&this.updateComplete.then(()=>{const e=this.renderRoot.querySelector(".dialog-input");e&&e.focus()})}render(){if(!this._open)return B``;const e=this._confirmDanger?"btn btn-confirm danger":"btn btn-confirm";return B`
      <div class="overlay" @click=${this._cancel}>
        <div class="dialog" @click=${e=>e.stopPropagation()}>
          <h3 class="dialog-title">${this._title}</h3>
          ${this._message?B`<p class="dialog-message">${this._message}</p>`:""}
          ${"prompt"===this._type?B`
            <input
              class="dialog-input"
              type="text"
              .value=${this._inputValue}
              placeholder=${this._placeholder}
              @input=${this._onInput}
              @keydown=${this._onKeyDown}
            />
          `:""}
          <div class="dialog-footer">
            <button class="btn btn-cancel" @click=${this._cancel}>Cancel</button>
            <button class=${e} @click=${this._confirm}>${this._confirmLabel}</button>
          </div>
        </div>
      </div>
    `}}customElements.define("themed-dialog",Tn);class Dn extends le{static properties={deviceId:{type:String},groupId:{type:String},device:{type:Object},commandResult:{type:String},_groups:{type:Object,state:!0},_effectiveSettings:{type:Object,state:!0},_haOverrides:{type:Object,state:!0},_configInterval:{type:Number,state:!0},_customSensors:{type:Object,state:!0},_showGroupDialog:{type:Boolean,state:!0},_newGroupName:{type:String,state:!0},_serverCommands:{type:Object,state:!0}};static styles=[ce,n`
    :host { display: block; padding: 20px; max-width: 1000px; margin: 0 auto; }

    .close-btn {
      background: none; border: none; color: #fff; cursor: pointer;
      font-size: 20px; padding: 4px 8px; line-height: 1; border-radius: 4px;
      transition: all 0.15s;
    }
    .close-btn:hover { color: rgba(255,255,255,0.8); background: rgba(255,255,255,0.05); }

    .header {
      display: flex; justify-content: space-between; align-items: center;
      margin-bottom: 20px;
    }
    .header-left { display: flex; flex-direction: column; gap: 2px; }
    .title       { font-size: 24px; font-weight: 700; }
    .title[contenteditable] { cursor: text; border-bottom: 1px dashed rgba(255,255,255,0.3); }
    .title[contenteditable]:focus { outline: none; border-bottom-color: #00D4FF; }
    .device-type { font-size: 12px; color: #fff; }
    .status-badge { padding: 4px 12px; border-radius: 12px; font-size: 13px; }

    .section {
      background: rgba(255,255,255,0.05); border-radius: 8px; padding: 16px;
      margin-bottom: 16px;
    }
    .section-title {
      font-size: 12px; color: #238ecc; text-transform: uppercase;
      letter-spacing: 1px; margin-bottom: 12px; font-weight: 600;
    }

    /* Tags */
    .tags-row { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; margin-bottom: 10px; }
    .tag { display: flex; align-items: center; gap: 4px; font-size: 11px; padding: 3px 10px; border-radius: 4px; }
    .tag.client { background: rgba(0,212,255,0.15); color: #00D4FF; }
    .tag.server { background: rgba(99,102,241,0.15); color: #238ecc; }
    .tag .remove { cursor: pointer; font-size: 13px; line-height: 1; opacity: 0.6; }
    .tag .remove:hover { opacity: 1; }
    .tag-hint { font-size: 10px; color: #fff; margin-top: 8px; }

    /* Group policy */
    .group-policy-row { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
    .group-select {
      background: #0d0d1f; border: 1px solid rgba(255,255,255,0.1); border-radius: 6px;
      color: #fff; padding: 6px 12px; font-size: 13px; min-width: 200px;
    }
    .group-select:focus { outline: none; border-color: #00D4FF; }
    .group-threshold-summary {
      font-size: 11px; color: #fff; display: flex; gap: 12px; flex-wrap: wrap;
      margin-top: 8px;
    }
    .group-hint { font-size: 10px; color: #fff; margin-top: 8px; }

    /* Network */
    .network-grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 8px;
    }
    .net-item  { font-size: 13px; color: #fff; }
    .net-label { color: #fff; margin-right: 8px; }

    /* Shared cmd-btn used in header and group policy */
    .cmd-btn {
      background: rgba(255,255,255,0.1); border: none; color: rgba(255,255,255,0.8); padding: 8px 16px;
      border-radius: 6px; cursor: pointer; font-size: 13px; transition: all 0.2s;
    }
    .cmd-btn:hover        { background: rgba(255,255,255,0.15); }
    .cmd-btn.danger       { background: #5a2a2a; color: #ef5350; }
    .cmd-btn.danger:hover { background: #6a3a3a; }

    /* Dialog overlay */
    .overlay {
      position: fixed; top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(0,0,0,0.6); display: flex; align-items: center;
      justify-content: center; z-index: 1000;
    }
    .dialog {
      background: rgba(255,255,255,0.05); border-radius: 12px; padding: 24px;
      min-width: 320px; border: 1px solid rgba(255,255,255,0.1);
    }
    .dialog h3 { color: #fff; margin-bottom: 12px; font-size: 16px; margin-top: 0; }
    .dialog-field { margin-bottom: 12px; }
    .dialog-field label { display: block; font-size: 11px; color: #fff; margin-bottom: 4px; }
    .dialog-field input {
      width: 100%; background: #0d0d1f; border: 1px solid rgba(255,255,255,0.1);
      border-radius: 6px; color: #fff; padding: 8px 12px; font-size: 13px;
      box-sizing: border-box;
    }
    .dialog-field input:focus { outline: none; border-color: #00D4FF; }
    .dialog-buttons { display: flex; gap: 8px; justify-content: flex-end; margin-top: 16px; }
    .dialog-btn { border: none; padding: 8px 18px; border-radius: 6px; cursor: pointer; font-size: 13px; }
    .dialog-btn.save   { background: #00D4FF; color: #0d0d1f; font-weight: 600; }
    .dialog-btn.cancel { background: rgba(255,255,255,0.1); color: #fff; }
  `];constructor(){super(),this.device=null,this.commandResult="",this._groups={},this._effectiveSettings=null,this._haOverrides={},this._configInterval=30,this._customSensors={},this._showGroupDialog=!1,this._newGroupName="",this._serverCommands={},this._loading=!1}get _isGroupMode(){return!!this.groupId&&!this.deviceId}connectedCallback(){super.connectedCallback(),this._loadGroups(),this._isGroupMode?this._loadGroupAggregate():this._loadDevice(),this._wsUnsub=pe.onMessage(e=>{if("device_update"===e.type){if(this._isGroupMode)return;e.device_id===this.deviceId&&this._updateDeviceData(e.device)}})}disconnectedCallback(){super.disconnectedCallback(),this._wsUnsub&&this._wsUnsub()}async _refreshDevice(){try{const e=await $e(this.deviceId);this._updateDeviceData(e)}catch(e){}}_updateDeviceData(e){if(!e)return;if(this._loading)return;const t={...this.device||{},...e},i=this.device;i&&i.status===t.status&&i.last_seen===t.last_seen&&Object.keys(t.attributes||{}).length===Object.keys(i.attributes||{}).length||(this.device=t)}async _loadGroupAggregate(){try{const e=await Le();this._groups=e;const t=e[this.groupId];if(!t)return;const i=await we(),s=t.device_ids||[],o=s.map(e=>i[e]).filter(Boolean),n={};for(const e of o)for(const[t,i]of Object.entries(e.attributes||{}))n[t]||(n[t]={...i});const r=new Set;for(const e of o)for(const t of e.allowed_commands||[])r.add(t);const a=new Set;for(const e of o)for(const t of e.active_plugins||[])a.add(t);a.add("custom_command"),this.device={device_name:t.name,device_type:`Group · ${s.length} device${1!==s.length?"s":""}`,status:o.some(e=>"online"===e.status)?"online":"offline",attributes:n,attribute_transforms:t.attribute_transforms||{},threshold_overrides:t.thresholds||{},crit_threshold_overrides:t.crit_thresholds||{},allowed_commands:[...r],hidden_commands:t.hidden_commands||[],hidden_attributes:t.hidden_attributes||[],card_attributes:t.card_attributes||[],active_plugins:[...a],tags:[],server_tags:[],group_policy:this.groupId,_isGroupAggregate:!0},this._configInterval=t.interval??30,this._serverCommands={},this._customSensors=t.custom_sensors||{},this._haOverrides={},this._effectiveSettings=null}catch(e){console.error("Failed to load group aggregate:",e)}}async _refreshGroupAggregate(){try{const e=(await Le())[this.groupId];if(!e)return;const t=await we(),i=(e.device_ids||[]).map(e=>t[e]).filter(Boolean),s={};for(const e of i)for(const[t,i]of Object.entries(e.attributes||{}))s[t]||(s[t]={...i});this.device={...this.device,attributes:s},this._groups={...this._groups,[this.groupId]:e},this._customSensors=e.custom_sensors||{},this.requestUpdate()}catch(e){}}async _loadDevice(){this._loading=!0;try{this.device=await $e(this.deviceId),this._haOverrides={...this.device.ha_exposure_overrides||{}};const e=this.device.server_commands;this._serverCommands=e&&!Array.isArray(e)?{...e}:{},this._configInterval=this.device.config_interval??this.device.collection_interval??this.device.remote_config?.interval??30;const t=this.device.server_sensors;this._customSensors=t&&"object"==typeof t?{...t}:{};try{this._effectiveSettings=await Qe(this.deviceId)}catch(e){}}catch(e){console.error("Failed to load device:",e)}finally{this._loading=!1}}async _loadGroups(){try{this._groups=await Le()}catch(e){console.error("Failed to load groups:",e)}}render(){if(!this.device)return B`<div style="padding: 40px; text-align: center; color: #fff;">Loading...</div>`;const e=this.device,t=this._isGroupMode,i="online"===e.status?"#04d65c":"offline"===e.status?"#ef5350":"#ffb74d";return B`
      <!-- 1. Header -->
      <div class="header">
        <div class="header-left">
          ${t?B`<span class="title" contenteditable="true"
                @blur=${e=>this._renameGroup(e.target.textContent.trim())}
                @keydown=${e=>{"Enter"===e.key&&(e.preventDefault(),e.target.blur())}}
                >${e.device_name||this.groupId}</span>`:B`<span class="title">${e.device_name||this.deviceId}</span>`}
          <span class="device-type">${e.device_type||""}${e.client_version?` · v${e.client_version}`:""}</span>
        </div>
        <div style="display: flex; align-items: center; gap: 10px;">
          ${t?B`
            <span style="font-size: 11px; color: rgba(255,255,255,0.4);">Group Policy Editor</span>
            <button class="cmd-btn" style="font-size: 10px; padding: 3px 8px; background: rgba(239,83,80,0.1); color: #ef5350; border: 1px solid rgba(239,83,80,0.2);"
              @click=${this._forceApplyGroup}>Force Apply</button>
          `:B`
            <span class="status-badge" style="background: ${i}20; color: ${i}">
              ${e.status}
            </span>
            <button class="cmd-btn danger" style="font-size: 11px; padding: 4px 10px;"
              @click=${this._deleteDevice}>Delete</button>
          `}
          <button class="close-btn" @click=${()=>this.dispatchEvent(new CustomEvent("back"))}>&#10005;</button>
        </div>
      </div>

      ${t?"":B`
        <!-- 2. Tags -->
        ${this._renderTagsSection()}
        <!-- 3. Group Policy -->
        ${this._renderGroupPolicy()}
      `}

      <!-- 4. Attributes + HA Exposure + Thresholds -->
      <device-attributes
        .device=${this.device}
        .effectiveSettings=${this._effectiveSettings}
        .haOverrides=${this._haOverrides}
        .groups=${this._groups}
        .cardAttributes=${this.device?.card_attributes||[]}
        .attributeTransforms=${this._effectiveTransforms()}
        .groupTransforms=${this._groupTransforms()}
        @attribute-deleted=${e=>this._deleteAttribute(e.detail.name)}
        @attribute-unhidden=${e=>this._unhideAttribute(e.detail.name)}
        @ha-exposure-toggled=${e=>this._toggleHaExposure(e.detail.name)}
        @threshold-changed=${e=>this._setThreshold(e.detail.name,e.detail.value,e.detail.op)}
        @crit-threshold-changed=${e=>this._setCritThreshold(e.detail.name,e.detail.value,e.detail.op)}
        @pin-attribute=${e=>this._toggleCardAttribute(e.detail)}
        @transform-changed=${e=>this._setAttributeTransform(e.detail.attr,e.detail.transform)}
      ></device-attributes>

      ${t?"":B`
        <!-- 5. Network -->
        ${this._renderNetwork()}
      `}

      <!-- 6. Commands -->
      <device-commands
        .device=${this.device}
        .serverCommands=${t?this._groups?.[this.groupId]?.custom_commands||{}:this._serverCommands}
        .commandResult=${this.commandResult}
        @command-send=${e=>this._sendCmd(e.detail.command)}
        @command-hide=${e=>this._hideCommand(e.detail.name)}
        @command-unhide=${e=>this._unhideCommand(e.detail.name)}
        @server-command-save=${e=>t?this._saveGroupCommand(e.detail):this._saveServerCommand(e.detail)}
        @server-command-remove=${e=>t?this._removeGroupCommand(e.detail.name):this._removeServerCommand(e.detail.name)}
      ></device-commands>

      <!-- 7. Agent Configuration -->
      <device-config
        .device=${this.device}
        .configInterval=${this._configInterval}
        .customSensors=${this._customSensors}
        @interval-changed=${e=>t?this._setGroupInterval(e.detail.value):this._onIntervalChange(e.detail.value)}
        @sensor-save=${e=>t?this._saveGroupSensor(e.detail):this._saveSensor(e.detail)}
        @sensor-remove=${e=>t?this._removeGroupSensor(e.detail.key):this._removeSensor(e.detail.key)}
      ></device-config>

      ${this._showGroupDialog?this._renderGroupDialog():""}
      <themed-dialog></themed-dialog>
    `}_renderTagsSection(){const e=this.device.tags||[],t=this.device.server_tags||[];return B`
      <div class="section">
        <div class="section-title">Tags</div>
        <div class="tags-row">
          ${e.map(e=>B`<span class="tag client">${e}</span>`)}
          ${t.map(e=>B`
            <span class="tag server">
              ${e}
              <span class="remove" @click=${()=>this._removeTag(e)}>&times;</span>
            </span>
          `)}
          <tag-picker
            .selectedTags=${t}
            @tag-add=${e=>this._addTag(e.detail.tag)}
            @tag-remove=${e=>this._removeTag(e.detail.tag)}
          ></tag-picker>
        </div>
        <div class="tag-hint">
          Client tags (blue) come from the device config. Server tags (purple) are managed here.
        </div>
      </div>
    `}async _addTag(e){e&&(await Be(this.deviceId,[e]),await this._loadDevice())}async _removeTag(e){await He(this.deviceId,e),await this._loadDevice()}_renderGroupPolicy(){const e=Object.values(this._groups),t=this.device.group_policy||"";t&&this._groups[t];return B`
      <div class="section">
        <div class="section-title">Group Policy</div>
        <div class="group-policy-row">
          <select class="group-select"
            .value=${t}
            @change=${this._onGroupPolicyChange}>
            <option value="">None — use global defaults</option>
            ${e.map(e=>B`
              <option value=${e.id} ?selected=${e.id===t}>${e.name}</option>
            `)}
          </select>
        </div>


        <div class="group-hint">
          Group policy sets default thresholds and HA entity settings. Device-level overrides take priority.
          Manage groups in Settings.
        </div>
      </div>
    `}async _onGroupPolicyChange(e){const t=e.target.value||null;try{await et(this.deviceId,{group_policy:t}),await this._loadDevice()}catch(e){console.error("Failed to update group policy:",e)}}_renderGroupDialog(){return B`
      <div class="overlay" @click=${()=>this._showGroupDialog=!1}>
        <div class="dialog" @click=${e=>e.stopPropagation()}>
          <h3>Create Group</h3>
          <div class="dialog-field">
            <label>Group Name</label>
            <input type="text" placeholder="e.g. Infrastructure, IoT Sensors"
              .value=${this._newGroupName}
              @input=${e=>this._newGroupName=e.target.value}
              @keydown=${e=>"Enter"===e.key&&this._createGroup()}>
          </div>
          <div class="dialog-buttons">
            <button class="dialog-btn cancel" @click=${()=>this._showGroupDialog=!1}>Cancel</button>
            <button class="dialog-btn save"   @click=${this._createGroup}>Create</button>
          </div>
        </div>
      </div>
    `}async _createGroup(){const e=this._newGroupName.trim();if(!e)return;const t=e.toLowerCase().replace(/[^a-z0-9]+/g,"_");await Ge(t,e,[this.deviceId]),this._newGroupName="",this._showGroupDialog=!1,await this._loadGroups(),await this._loadDevice()}async _renameGroup(e){if(!e||!this.groupId)return;const t=this._groups?.[this.groupId];if(t&&t.name!==e)try{await Ue(this.groupId,{...t,name:e}),this._groups={...this._groups,[this.groupId]:{...t,name:e}},this.device={...this.device,device_name:e}}catch(e){console.error("Failed to rename group:",e)}}_renderNetwork(){const e=this.device.network||{};return 0===Object.keys(e).length?B``:B`
      <div class="section">
        <div class="section-title">Network</div>
        <div class="network-grid">
          ${Object.entries(e).map(([e,t])=>B`
            <div class="net-item">
              <span class="net-label">${e}:</span>${t}
            </div>
          `)}
        </div>
      </div>
    `}async _deleteAttribute(e){if(this._isGroupMode){const t=[...this.device.hidden_attributes||[]];return t.includes(e)||t.push(e),this.device={...this.device,hidden_attributes:t},void await this._saveGroupUpdate({hidden_attributes:t})}const t=this.shadowRoot.querySelector("themed-dialog");if(await t.show({type:"confirm",title:"Hide Attribute",message:`Hide attribute "${e}"? Custom sensors will be removed from the client. Built-in attributes will be hidden.`,confirmLabel:"Hide",confirmDanger:!0}))try{await Se(this.deviceId,e);const t=this.device?.card_attributes||[];if(t.includes(e)){const i=t.filter(t=>t!==e);await et(this.deviceId,{card_attributes:i})}await this._loadDevice()}catch(e){console.error("Failed to hide attribute:",e)}}async _unhideAttribute(e){if(this._isGroupMode){const t=(this.device.hidden_attributes||[]).filter(t=>t!==e);return this.device={...this.device,hidden_attributes:t},void await this._saveGroupUpdate({hidden_attributes:t})}try{await Ce(this.deviceId,e),await this._loadDevice()}catch(e){console.error("Failed to unhide attribute:",e)}}async _toggleHaExposure(e){if(this._isGroupMode)return;const t=void 0!==this._haOverrides[e]?this._haOverrides[e]:void 0!==this._effectiveSettings?.ha_exposure_overrides?.[e]&&this._effectiveSettings.ha_exposure_overrides[e];this._haOverrides={...this._haOverrides,[e]:!t};try{await et(this.deviceId,{ha_exposure_overrides:this._haOverrides})}catch(e){console.error("Failed to update HA exposure:",e)}}async _setThreshold(e,t,i){if(this._isGroupMode)return this._setGroupThreshold(e,t,i);const s={...this.device.threshold_overrides||{}};""===t||null==t?delete s[e]:s[e]={op:i||">",value:Number(t)};try{await et(this.deviceId,{threshold_overrides:s}),this.device={...this.device,threshold_overrides:s},this._effectiveSettings=await Qe(this.deviceId)}catch(e){console.error("Failed to set threshold:",e)}}async _setCritThreshold(e,t,i){if(this._isGroupMode)return this._setGroupCritThreshold(e,t,i);const s={...this.device.crit_threshold_overrides||{}};""===t||null==t?delete s[e]:s[e]={op:i||">",value:Number(t)};try{await et(this.deviceId,{crit_threshold_overrides:s}),this.device={...this.device,crit_threshold_overrides:s}}catch(e){console.error("Failed to set crit threshold:",e)}}_effectiveTransforms(){if(this._isGroupMode)return this.device?.attribute_transforms||{};const e=this.device?.group_policy,t=e?this._groups[e]:null;return{...t?.attribute_transforms||{},...this.device?.attribute_transforms||{}}}_groupTransforms(){if(this._isGroupMode)return{};const e=this.device?.group_policy,t=e?this._groups[e]:null;return t?.attribute_transforms||{}}async _setAttributeTransform(e,t){if(this._isGroupMode)return this._setGroupTransform(e,t);const i={...this.device?.attribute_transforms||{}};t?i[e]=t:delete i[e];try{await et(this.deviceId,{attribute_transforms:i}),this.device={...this.device,attribute_transforms:i}}catch(e){console.error("Failed to update attribute transform:",e)}}async _forceApplyGroup(){const e=this.shadowRoot.querySelector("themed-dialog");if(await e.show({type:"confirm",title:"Force Apply Group Policy",message:"This will clear all device-level overrides for every member and enforce the group policy. Devices can still be customized afterwards.",confirmLabel:"Force Apply",confirmDanger:!0}))try{await ot(this.groupId),await this._loadGroupAggregate()}catch(e){console.error("Failed to force apply:",e)}}async _saveGroupUpdate(e){const t=this._groups?.[this.groupId];if(t)try{const i={...t,...e};await Ue(this.groupId,i),this._groups={...this._groups,[this.groupId]:i};const s=Object.assign({},this.device,e);this.device=s,this.requestUpdate()}catch(e){console.error("Failed to update group:",e)}}async _setGroupThreshold(e,t,i){const s={...this.device.threshold_overrides||{}};""===t||null==t?delete s[e]:s[e]={op:i||">",value:Number(t)},this.device={...this.device,threshold_overrides:s},await this._saveGroupUpdate({thresholds:s})}async _setGroupCritThreshold(e,t,i){const s={...this.device.crit_threshold_overrides||{}};""===t||null==t?delete s[e]:s[e]={op:i||">",value:Number(t)},this.device={...this.device,crit_threshold_overrides:s},await this._saveGroupUpdate({crit_thresholds:s})}async _setGroupInterval(e){this._configInterval=e,await this._saveGroupUpdate({interval:e})}async _saveGroupCommand({name:e,shell:t}){const i=this._groups?.[this.groupId],s={...i?.custom_commands||{},[e]:t};await this._saveGroupUpdate({custom_commands:s}),this._groups={...this._groups,[this.groupId]:{...i,custom_commands:s}},this.requestUpdate()}async _removeGroupCommand(e){const t=this._groups?.[this.groupId],i={...t?.custom_commands||{}};delete i[e],await this._saveGroupUpdate({custom_commands:i}),this._groups={...this._groups,[this.groupId]:{...t,custom_commands:i}},this.requestUpdate()}async _saveGroupSensor({key:e,sensor:t,oldKey:i}){const s={...this._customSensors};if(i&&i!==e){delete s[i];const e={...this.device.attributes};delete e[i],this.device={...this.device,attributes:e}}s[e]=t,this._customSensors={...s};const o={...this.device.attributes};o[e]={value:"--",unit:t.unit||""},this.device={...this.device,attributes:o},await this._saveGroupUpdate({custom_sensors:s}),this.requestUpdate(),setTimeout(()=>this._refreshGroupAggregate(),5e3)}async _removeGroupSensor(e){const t={...this._customSensors};delete t[e],this._customSensors={...t};const i={...this.device.attributes};delete i[e],this.device={...this.device,attributes:i},await this._saveGroupUpdate({custom_sensors:t}),this.requestUpdate()}async _setGroupTransform(e,t){const i={...this.device?.attribute_transforms||{}};t?i[e]=t:delete i[e],this.device={...this.device,attribute_transforms:i},await this._saveGroupUpdate({attribute_transforms:i})}async _toggleCardAttribute({name:e,pinned:t}){const i=[...this.device?.card_attributes||[]];let s;if(s=t?[...i,e]:i.filter(t=>t!==e),this._isGroupMode)return this.device={...this.device,card_attributes:s},void await this._saveGroupUpdate({card_attributes:s});try{await et(this.deviceId,{card_attributes:s}),this.device={...this.device,card_attributes:s}}catch(e){console.error("Failed to update card attributes:",e)}}async _sendCmd(e,t={}){if(!this._isGroupMode)try{this.commandResult=`Sending ${e}...`;const i=(await Ie(this.deviceId,e,t)).request_id;this.commandResult=`Sent ${e}... waiting for response`;const s=Date.now(),o=()=>{const e=(this.device?.command_history||[]).find(e=>e.request_id===i);e?this.commandResult=`${e.status}: ${e.output||"(no output)"}`:Date.now()-s<1e4?setTimeout(o,500):this.commandResult="Command sent (no response received)"};setTimeout(o,500)}catch(e){this.commandResult=`Error: ${e.message}`}}async _hideCommand(e){if(this._isGroupMode){const t=[...this.device.hidden_commands||[]];return t.includes(e)||t.push(e),this.device={...this.device,hidden_commands:t},void await this._saveGroupUpdate({hidden_commands:t})}try{await Ee(this.deviceId,e),await this._loadDevice()}catch(e){console.error("Failed to hide command:",e)}}async _unhideCommand(e){if(this._isGroupMode){const t=(this.device.hidden_commands||[]).filter(t=>t!==e);return this.device={...this.device,hidden_commands:t},void await this._saveGroupUpdate({hidden_commands:t})}try{await Te(this.deviceId,e),await this._loadDevice()}catch(e){console.error("Failed to unhide command:",e)}}async _saveServerCommand({name:e,shell:t}){const{addServerCommand:i}=await Promise.resolve().then(function(){return ct});await i(this.deviceId,e,t),await this._loadDevice()}async _removeServerCommand(e){const{removeServerCommand:t}=await Promise.resolve().then(function(){return ct});await t(this.deviceId,e),await this._loadDevice()}async _saveSensor({key:e,sensor:t,oldKey:i}){const{addServerSensor:s,removeServerSensor:o}=await Promise.resolve().then(function(){return ct});i&&i!==e&&await o(this.deviceId,i),await s(this.deviceId,e,t),await this._loadDevice()}async _removeSensor(e){const{removeServerSensor:t}=await Promise.resolve().then(function(){return ct});await t(this.deviceId,e),await this._loadDevice()}async _onIntervalChange(e){const{setDeviceInterval:t}=await Promise.resolve().then(function(){return ct});await t(this.deviceId,e),await this._loadDevice()}async _deleteDevice(){const e=this.shadowRoot.querySelector("themed-dialog");if(await e.show({type:"confirm",title:"Delete Device",message:`Delete device "${this.device?.device_name||this.deviceId}"? This removes it from the registry. It will reappear if the client agent is still running.`,confirmLabel:"Delete",confirmDanger:!0}))try{await ke(this.deviceId),this.dispatchEvent(new CustomEvent("back"))}catch(e){console.error("Failed to delete device:",e)}}}customElements.define("device-detail",Dn);const An={online:"#04d65c",offline:"#ef5350",warning:"#ffb74d",inferred:"#00D4FF",unknown:"#666"};class zn extends le{static properties={topology:{type:Object},layouts:{type:Object},selectedLayout:{type:String},editMode:{type:Boolean},linkMode:{type:Boolean},selectedNode:{type:String},nodePositions:{type:Object},manualEdges:{type:Array},_dragging:{type:String,state:!0},_linkSource:{type:String,state:!0},_error:{type:String,state:!0},_loading:{type:Boolean,state:!0},_selectedEdge:{type:Number,state:!0},_selectedDeviceData:{type:Object,state:!0},_dirty:{type:Boolean,state:!0},_layoutDropdownOpen:{type:Boolean,state:!0},_showLabelDialog:{type:Boolean,state:!0},_labelEdgeIndex:{type:Number,state:!0},hideAutoEdges:{type:Boolean},_viewBox:{type:Object,state:!0}};static styles=[ce,n`
    :host { display: block; padding: 20px; max-width: 1400px; margin: 0 auto; }
    .toolbar {
      display: flex; justify-content: space-between; align-items: center;
      background: rgba(255,255,255,0.05); padding: 8px 14px; border-radius: 8px;
      margin-bottom: 8px; flex-wrap: wrap; gap: 8px;
    }
    .toolbar-secondary {
      margin-bottom: 12px; justify-content: flex-start;
    }
    .toolbar-left { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
    .toolbar-right { display: none; }
    .status-counts {
      position: absolute; bottom: 12px; left: 12px;
      display: flex; gap: 6px; z-index: 10;
    }
    .status-pill {
      display: flex; align-items: center; gap: 4px;
      font-size: 11px; color: rgba(255,255,255,0.7);
    }
    .status-pill::before {
      content: ''; width: 8px; height: 8px; border-radius: 50%;
    }
    .status-pill.online::before { background: #04d65c; }
    .status-pill.offline::before { background: #ef5350; }
    .status-pill.warning::before { background: #ffb74d; }

    /* Custom layout dropdown */
    .layout-dropdown { position: relative; }
    .layout-trigger {
      background: var(--bg-surface); color: var(--text-primary); border: 1px solid var(--border);
      border-radius: var(--radius-sm); padding: 5px 28px 5px 10px; font-size: 12px;
      cursor: pointer; white-space: nowrap; position: relative; min-width: 120px;
      text-align: left; transition: border-color var(--transition);
    }
    .layout-trigger:hover { border-color: var(--border-hover); }
    .layout-trigger::after {
      content: ''; position: absolute; right: 10px; top: 50%;
      border: 4px solid transparent; border-top-color: var(--text-secondary);
      transform: translateY(-25%);
    }
    .layout-trigger.open::after {
      border-top-color: transparent; border-bottom-color: var(--text-secondary);
      transform: translateY(-75%);
    }
    .layout-menu {
      position: absolute; top: calc(100% + 4px); left: 0; min-width: 200px;
      background: var(--bg-surface); border: 1px solid var(--border);
      border-radius: var(--radius-md); box-shadow: var(--shadow-dropdown);
      z-index: 100; overflow: hidden;
    }
    .layout-option {
      display: flex; align-items: center; gap: 6px;
      padding: 8px 12px; font-size: 12px; color: var(--text-primary);
      cursor: pointer; transition: background var(--transition);
    }
    .layout-option:hover { background: var(--bg-hover); }
    .layout-option.selected { color: var(--accent); }
    .layout-divider {
      height: 1px; background: var(--border); margin: 4px 0;
    }
    .default-badge {
      font-size: 9px; padding: 1px 5px; border-radius: var(--radius-sm);
      background: var(--accent-bg); color: var(--accent); margin-left: auto;
    }
    .layout-option.new-layout { color: var(--accent); }

    .tool-btn {
      background: none; border: none; color: #fff; cursor: pointer;
      font-size: 12px; padding: 4px 10px; border-radius: 4px; transition: all 0.2s;
    }
    .tool-btn:hover { background: rgba(255,255,255,0.05); color: rgba(255,255,255,0.8); }
    .tool-btn.active { color: #00D4FF; background: rgba(0,212,255,0.1); }
    .tool-btn.link-mode { color: #ffb74d; }
    .tool-btn.link-mode.active { color: #0d0d1f; background: #ffb74d; }
    .tool-btn.danger { color: #ef5350; }
    .tool-btn.danger:hover { background: rgba(239,83,80,0.1); }
    .tool-btn.save { color: #04d65c; }
    .tool-btn.save:hover { background: rgba(129,199,132,0.15); color: #a5d6a7; }
    .tool-btn.done {
      color: var(--bg-card); background: var(--success); font-weight: 600;
      border-radius: var(--radius-sm); padding: 5px 14px;
    }
    .tool-btn.done:hover { background: #05e868; }
    .tool-btn.discard {
      color: var(--text-dim); background: none;
    }
    .tool-btn.discard:hover { color: var(--danger); background: var(--danger-bg); }
    .status-dot { font-size: 11px; }
    .separator { color: #666; }
    .canvas-container {
      background: #0d0d1f; border-radius: 8px; border: 1px solid rgba(255,255,255,0.05);
      position: relative; overflow: hidden;
    }
    svg { width: 100%; height: calc(100vh - 200px); display: block; touch-action: none; cursor: grab; }
    svg.panning { cursor: grabbing; }
    svg text, svg foreignObject {
      user-select: none;
      -webkit-user-select: none;
    }
    .zoom-controls {
      position: absolute; bottom: 12px; right: 12px;
      display: flex; flex-direction: column; gap: 4px; z-index: 10;
    }
    .zoom-btn {
      width: 32px; height: 32px; border-radius: var(--radius-md, 8px);
      background: var(--bg-surface, #1a1a2e); border: 1px solid var(--border, rgba(255,255,255,0.1));
      color: var(--text-primary, #fff); font-size: 16px; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      transition: all 0.2s;
    }
    .zoom-btn:hover { background: var(--bg-hover, rgba(255,255,255,0.08)); border-color: var(--border-hover, rgba(255,255,255,0.2)); }
    .zoom-btn.fit { font-size: 14px; }
    .detail-panel {
      background: rgba(255,255,255,0.05); border-radius: 8px; padding: 14px; margin-top: 12px;
    }
    .detail-header {
      display: flex; justify-content: space-between; align-items: center;
      margin-bottom: 10px;
    }
    .detail-name { font-size: 16px; font-weight: 600; }
    .link-hint {
      background: #3a2a1a; border: 1px solid #ffb74d; border-radius: 6px;
      padding: 8px 14px; margin-bottom: 12px; font-size: 12px; color: #ffb74d;
    }
    .edge-panel {
      background: rgba(255,255,255,0.05); border-radius: 8px; padding: 14px; margin-top: 12px;
    }
    .edge-panel-header {
      display: flex; justify-content: space-between; align-items: center;
      margin-bottom: 10px;
    }
    .edge-label-input {
      background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.1); border-radius: 4px;
      color: rgba(255,255,255,0.8); padding: 4px 8px; font-size: 12px; width: 200px;
    }
    .edge-list {
      margin-top: 8px;
    }
    .edge-item {
      display: flex; justify-content: space-between; align-items: center;
      padding: 6px 0; border-bottom: 1px solid rgba(255,255,255,0.1); font-size: 12px; color: #fff;
    }
    .edge-item:last-child { border-bottom: none; }
    .device-panel {
      background: rgba(255,255,255,0.05); border-radius: 8px; padding: 16px; margin-top: 12px;
    }
    .device-header {
      display: flex; justify-content: space-between; align-items: center;
      margin-bottom: 12px;
    }
    .device-title { font-size: 18px; font-weight: 700; }
    .device-type { font-size: 12px; color: #fff; }
    .device-status-badge {
      padding: 3px 10px; border-radius: 10px; font-size: 12px;
    }
    .device-section {
      margin-top: 14px;
    }
    .device-section-title {
      font-size: 11px; color: #fff; text-transform: uppercase;
      letter-spacing: 1px; margin-bottom: 8px;
    }
    .attr-grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
      gap: 8px;
    }
    .attr-item {
      background: #0d0d1f; border-radius: 6px; padding: 10px; text-align: center;
    }
    .attr-label { font-size: 10px; color: #fff; text-transform: uppercase; }
    .attr-val { font-size: 18px; font-weight: 700; color: #00D4FF; margin-top: 2px; }
    .attr-unit { font-size: 11px; color: #fff; }
    .attr-val.warning { color: #ffb74d; }
    .network-grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
      gap: 6px;
    }
    .net-item { font-size: 12px; color: #fff; }
    .net-label { color: #fff; }
    .tags-row { display: flex; gap: 6px; flex-wrap: wrap; }
    .tag-badge {
      font-size: 10px; padding: 2px 8px; border-radius: 4px;
      background: rgba(0,212,255,0.15); color: #00D4FF;
    }
    .tag-badge.server { background: rgba(99,102,241,0.15); color: #6366F1; }
    .commands-row { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 8px; }
    .cmd-btn {
      background: rgba(255,255,255,0.1); border: none; color: rgba(255,255,255,0.8); padding: 6px 14px;
      border-radius: 5px; cursor: pointer; font-size: 12px; transition: all 0.2s;
    }
    .cmd-btn:hover { background: rgba(255,255,255,0.15); }
    .cmd-btn.danger { background: #5a2a2a; color: #ef5350; }
    .cmd-btn.danger:hover { background: #6a3a3a; }
    .cmd-result {
      margin-top: 6px; padding: 6px 10px; background: #0d0d1f;
      border-radius: 4px; font-size: 11px; color: #fff; font-family: monospace;
    }
    .close-btn {
      background: none; border: none; color: #fff; cursor: pointer;
      font-size: 18px; padding: 0 4px; line-height: 1;
    }
    .close-btn:hover { color: rgba(255,255,255,0.8); }
    .save-overlay {
      position: fixed; top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(0,0,0,0.6); display: flex; align-items: center;
      justify-content: center; z-index: 1000;
    }
    .save-dialog-buttons {
      display: flex; gap: 8px; justify-content: flex-end;
    }
    .dialog-btn {
      border: none; padding: 8px 18px; border-radius: 6px; cursor: pointer;
      font-size: 13px; transition: all 0.2s;
    }
    .dialog-btn.save { background: #00D4FF; color: #0d0d1f; font-weight: 600; }
    .dialog-btn.save:hover { background: #33DDFF; }
    .dialog-btn.cancel { background: rgba(255,255,255,0.1); color: #fff; }
    .dialog-btn.cancel:hover { background: rgba(255,255,255,0.15); }
    .dirty-indicator {
      font-size: 11px; color: #ffb74d; margin-left: 4px;
    }
    .label-dialog {
      background: var(--bg-surface, #1a1a2e); border-radius: 12px; padding: 24px;
      min-width: 360px; max-width: 440px; border: 1px solid var(--border-hover, rgba(255,255,255,0.2));
      box-shadow: var(--shadow-modal, 0 20px 60px rgba(0,0,0,0.5));
    }
    .label-dialog h3 { color: #fff; margin-bottom: 4px; font-size: 16px; }
    .label-dialog .subtitle { color: #fff; font-size: 12px; margin-bottom: 16px; }
    .label-field { margin-bottom: 14px; }
    .label-field label {
      display: block; font-size: 11px; color: #fff; text-transform: uppercase;
      letter-spacing: 0.5px; margin-bottom: 4px;
    }
    .label-field input {
      width: 100%; background: #0d0d1f; border: 1px solid rgba(255,255,255,0.1);
      border-radius: 6px; color: #fff; padding: 8px 12px; font-size: 13px;
      box-sizing: border-box;
    }
    .label-field input:focus {
      outline: none; border-color: #00D4FF;
    }
    .label-field .hint {
      font-size: 10px; color: #fff; margin-top: 3px;
    }
    @media (max-width: 768px) {
      .toolbar { flex-direction: column; align-items: stretch; }
      .toolbar-left { flex-wrap: wrap; }
      .toolbar-right { justify-content: center; }
      .separator { display: none; }
      .layout-trigger { width: 100%; box-sizing: border-box; }
      svg { height: 60vh; }
    }
  `];constructor(){super(),this.topology={nodes:[],edges:[]},this.layouts={},this.selectedLayout="",this.editMode=!1,this.linkMode=!1,this.selectedNode=null,this.nodePositions={},this.manualEdges=[],this._dragging=null,this._dragOffset={x:0,y:0},this._linkSource=null,this._error="",this._loading=!0,this._selectedEdge=-1,this._selectedDeviceData=null,this._commandResult="",this._dirty=!1,this._layoutDropdownOpen=!1,this._showLabelDialog=!1,this._labelEdgeIndex=-1,this._savedPositions=null,this._savedManualEdges=null,this.hideAutoEdges=!1,this._viewBox={x:0,y:0,width:900,height:500},this._isPanning=!1,this._panStart=null,this._pinchActive=!1,this._pinchAnchor0=null,this._pinchAnchor1=null,this._pinchPrevDist=0}connectedCallback(){super.connectedCallback(),this._loadTopology(),this._loadLayouts(),this._wsUnsub=pe.onMessage(e=>{"device_update"===e.type&&this._refreshNodeStatuses()}),this._onDocClick=e=>{if(this._layoutDropdownOpen){const t=this.shadowRoot?.querySelector(".layout-dropdown");t&&!e.composedPath().includes(t)&&(this._layoutDropdownOpen=!1)}},document.addEventListener("click",this._onDocClick)}disconnectedCallback(){super.disconnectedCallback(),this._wsUnsub&&this._wsUnsub(),this._onDocClick&&document.removeEventListener("click",this._onDocClick)}async _refreshNodeStatuses(){try{const e=await De();if(!e||!e.nodes)return;const t={};for(const i of e.nodes)t[i.id]=i.status;if(this.topology&&this.topology.nodes){let i=!1;const s=this.topology.nodes.map(e=>t[e.id]&&t[e.id]!==e.status?(i=!0,{...e,status:t[e.id]}):e);for(const t of e.nodes)this.topology.nodes.find(e=>e.id===t.id)||(s.push(t),i=!0);i&&(this.topology={...this.topology,nodes:s})}}catch(e){}}async _loadTopology(){try{this._loading=!0,this._error="";const e=await De();this.topology=e,this._autoLayout(),this._loading=!1}catch(e){console.error("Failed to load topology:",e),this._error=`Failed to load: ${e.message}`,this._loading=!1}}async _loadLayouts(){try{if(this.layouts=await Pe(),!this._layoutsLoaded){this._layoutsLoaded=!0;const e=Object.entries(this.layouts).find(([,e])=>e.isDefault);e&&(this.selectedLayout=e[0],this.nodePositions=e[1].positions||{},this.manualEdges=e[1].manualEdges||[],this.hideAutoEdges=e[1].hideAutoEdges||!1,e[1].viewBox&&(this._viewBox={...e[1].viewBox}))}}catch(e){console.error("Failed to load layouts:",e)}}_autoLayout(){const e=this.topology.nodes;if(!e.length)return;const t={...this.selectedLayout&&this.layouts[this.selectedLayout]&&this.layouts[this.selectedLayout].positions||{}},i=Math.ceil(Math.sqrt(e.length));e.forEach((e,s)=>{if(!t[e.id]){const o=s%i,n=Math.floor(s/i);t[e.id]={x:100+o*(800/(i+1)),y:80+100*n}}}),this.nodePositions=t,this.selectedLayout&&this.layouts[this.selectedLayout]&&(this.manualEdges=this.layouts[this.selectedLayout].manualEdges||[]),this._fitAll()}get _allEdges(){const e=this.hideAutoEdges?[]:this.topology.edges||[],t=this.manualEdges.map(e=>({...e,type:"manual"}));return[...e,...t]}_getNodeName(e){const t=this.topology.nodes.find(t=>t.id===e);return t&&t.name||e}render(){if(this._loading&&!this.topology.nodes.length)return B`<div style="padding: 40px; text-align: center; color: #fff;">Loading topology...</div>`;if(this._error)return B`<div style="padding: 40px; text-align: center; color: #ef5350;">${this._error}</div>`;const e=this.topology.nodes,t=this._allEdges,i=e.filter(e=>"online"===e.status).length,s=e.filter(e=>"offline"===e.status).length,o=e.filter(e=>"warning"===e.status).length;return B`
      <div class="toolbar">
        <div class="toolbar-left">
          ${this._renderLayoutDropdown()}
          ${this.editMode?B`
            <span class="separator">|</span>
            <button class="tool-btn done" @click=${this._doneEditing}>Done Editing</button>
            <button class="tool-btn discard" @click=${this._discardAndExit}>Discard</button>
            <span class="separator">|</span>
            <button class="tool-btn link-mode ${this.linkMode?"active":""}"
              @click=${this._toggleLinkMode}>
              ${this.linkMode?"Cancel Link":"+ Link"}
            </button>
            <button class="tool-btn ${this.hideAutoEdges?"active":""}"
              @click=${()=>{this.hideAutoEdges=!this.hideAutoEdges,this._markDirty()}}>
              ${this.hideAutoEdges?"Show Auto Links":"Auto Links"}
            </button>
            ${this._dirty?B`<span class="dirty-indicator">unsaved changes</span>`:""}
          `:B`
            <button class="tool-btn" @click=${this._enterEditMode}>Edit Mode</button>
          `}
        </div>
        <div class="toolbar-right">
        </div>
      </div>
      ${this.editMode?B`
        <div class="toolbar toolbar-secondary">
          <div class="toolbar-left">
            <button class="tool-btn save" @click=${this._saveAsLayout}>Save As</button>
            ${this.selectedLayout?B`
              <span class="separator">|</span>
              <button class="tool-btn" @click=${this._setAsDefault}>
                ${this.layouts[this.selectedLayout]?.isDefault?"Default":"Set Default"}
              </button>
              <button class="tool-btn danger" @click=${this._deleteCurrentLayout}>Delete</button>
            `:""}
          </div>
        </div>
      `:""}

      ${this.linkMode?B`
        <div class="link-hint">
          ${this._linkSource?`Click a second device to link it to "${this._getNodeName(this._linkSource)}"`:"Click a device to start a link"}
        </div>
      `:""}

      <div class="canvas-container">
        <svg class="${this._isMousePanning?"panning":""}"
          viewBox="${this._viewBox.x} ${this._viewBox.y} ${this._viewBox.width} ${this._viewBox.height}"
          @mousedown=${this._onSvgMouseDown}
          @mousemove=${this._onMouseMove}
          @mouseup=${this._onMouseUp}
          @mouseleave=${this._onMouseUp}
          @wheel=${this._onWheel}
          @touchstart=${this._onTouchStart}
          @touchmove=${this._onTouchMove}
          @touchend=${this._onTouchEnd}>
          ${t.map((e,t)=>this._renderEdgeLine(e,t))}
          ${this._renderLinkPreview()}
          ${e.map(e=>this._renderNode(e))}
          ${t.map((e,t)=>this._renderEdgeLabels(e,t))}
        </svg>
        <div class="zoom-controls">
          <button class="zoom-btn" @click=${this._zoomIn} title="Zoom in">+</button>
          <button class="zoom-btn" @click=${this._zoomOut} title="Zoom out">\u2212</button>
          <button class="zoom-btn fit" @click=${this._fitAll} title="Fit all">\u229E</button>
        </div>
        <div class="status-counts">
          <span class="status-pill online">${i}</span>
          <span class="status-pill offline">${s}</span>
          <span class="status-pill warning">${o}</span>
        </div>
      </div>

      ${this.selectedNode&&!this.linkMode?this._renderDetailPanel():""}
      ${this.editMode&&this.manualEdges.length>0?this._renderManualEdgesList():""}
      ${this._showLabelDialog?this._renderLabelDialog():""}
      <themed-dialog></themed-dialog>
    `}_renderNode(e){const t=this.nodePositions[e.id]||{x:100,y:100},i=An[e.status]||An.unknown,s=this.selectedNode===e.id,o=this._linkSource===e.id,n=s||o?2.5:1.5,r=s?"4,2":o?"2,2":"none",a=o?"#ffb74d":i;if("gateway"===e.type)return H`
        <g transform="translate(${t.x}, ${t.y})"
          @click=${t=>this._onNodeClick(t,e.id)}
          @mousedown=${t=>this.editMode&&!this.linkMode&&this._onMouseDown(t,e.id)}
          @touchstart=${t=>this.editMode&&!this.linkMode&&this._onTouchNodeStart(t,e.id)}
          style="cursor:pointer">
          <circle r="22" fill="#1a1a2e" stroke="${a}" stroke-width="${n}"
            stroke-dasharray="${r}"/>
          <text text-anchor="middle" dy="4" fill="${a}" font-size="10">${e.name.substring(0,12)}</text>
        </g>
      `;const l=bt(e.type),d=(c=e.type,gt[mt(c)]);var c;return H`
      <g transform="translate(${t.x}, ${t.y})"
        @click=${t=>this._onNodeClick(t,e.id)}
        @mousedown=${t=>this.editMode&&!this.linkMode&&this._onMouseDown(t,e.id)}
        @touchstart=${t=>this.editMode&&!this.linkMode&&this._onTouchNodeStart(t,e.id)}
        style="cursor:pointer">
        <rect x="-45" y="-18" width="90" height="36" rx="6"
          fill="#1a1a2e" stroke="${a}" stroke-width="${n}"
          stroke-dasharray="${r}"/>
        <text text-anchor="middle" dy="-2" fill="${a}" font-size="10">
          ${(e.name||e.id).substring(0,12)}
        </text>
        <text text-anchor="middle" dy="10" fill="#666" font-size="8">${e.status}</text>
        ${d?H`
          <rect x="28" y="-24" width="${6*d.length+6}" height="12" rx="3"
            fill="${l}" opacity="0.9"/>
          <text x="${31+3*d.length}" y="-15" text-anchor="middle"
            fill="#0a0a1a" font-size="7" font-weight="700">${d}</text>
        `:""}
      </g>
    `}_edgeGeometry(e){const t=this.nodePositions[e.source],i=this.nodePositions[e.target];if(!t||!i)return null;const s=i.x-t.x,o=i.y-t.y,n=Math.sqrt(s*s+o*o)||1,r=s/n,a=o/n;let l=-a,d=r;d>0&&(l=-l,d=-d);const c=this._boxExitDistance(r,a);return{from:t,to:i,ux:r,uy:a,perpX:l,perpY:d,len:n,srcDist:c+8,tgtDist:c+8}}_boxExitDistance(e,t){if(Math.abs(e)<.001)return 22;if(Math.abs(t)<.001)return 48;const i=48/Math.abs(e),s=22/Math.abs(t);return Math.min(i,s)}_renderEdgeLine(e,t){const i=this._edgeGeometry(e);if(!i)return H``;const s="manual"===e.type,o=s?"#00D4FF":"#555",n=s&&this._selectedEdge===t-(this.topology.edges?.length||0)?2.5:1.5,r=s?"none":"4,2";return H`
      <line x1="${i.from.x}" y1="${i.from.y}" x2="${i.to.x}" y2="${i.to.y}"
        stroke="${o}" stroke-width="${n}"
        stroke-dasharray="${r}"
        @click=${s&&this.editMode?()=>this._selectEdge(t-(this.topology.edges?.length||0)):null}
        style="${s&&this.editMode?"cursor:pointer":""}"/>
    `}_renderEdgeLabels(e,t){if(!e.label&&!e.sourceLabel&&!e.targetLabel)return H``;const i=this._edgeGeometry(e);if(!i)return H``;const{from:s,to:o,ux:n,uy:r,perpX:a,perpY:l,srcDist:d,tgtDist:c}=i,p=s.x+n*d,h=s.y+r*d,u=o.x-n*c,g=o.y-r*c,f=(s.x+o.x)/2+14*a,m=(s.y+o.y)/2+14*l;return H`
      ${e.label?H`
        <rect x="${f-3*e.label.length-3}" y="${m-9}"
          width="${6*e.label.length+6}" height="13" rx="2" fill="#0d0d1f" opacity="0.9"/>
        <text x="${f}" y="${m}" text-anchor="middle"
          fill="#888" font-size="9" style="pointer-events:none">${e.label}</text>
      `:H``}
      ${e.sourceLabel?H`
        <rect x="${p-2.5*e.sourceLabel.length-3}" y="${h-8}"
          width="${5*e.sourceLabel.length+6}" height="12" rx="2" fill="#0d0d1f" opacity="0.9"/>
        <text x="${p}" y="${h}" text-anchor="middle"
          fill="#00D4FF" font-size="8" style="pointer-events:none">${e.sourceLabel}</text>
      `:H``}
      ${e.targetLabel?H`
        <rect x="${u-2.5*e.targetLabel.length-3}" y="${g-8}"
          width="${5*e.targetLabel.length+6}" height="12" rx="2" fill="#0d0d1f" opacity="0.9"/>
        <text x="${u}" y="${g}" text-anchor="middle"
          fill="#00D4FF" font-size="8" style="pointer-events:none">${e.targetLabel}</text>
      `:H``}
    `}_renderLinkPreview(){if(!this._linkSource||!this._mousePos)return H``;const e=this.nodePositions[this._linkSource];return e?H`
      <line x1="${e.x}" y1="${e.y}" x2="${this._mousePos.x}" y2="${this._mousePos.y}"
        stroke="#ffb74d" stroke-width="1.5" stroke-dasharray="6,3" opacity="0.6"/>
    `:H``}_renderDetailPanel(){if(!this.selectedNode)return B``;const e=this.topology.nodes.find(e=>e.id===this.selectedNode);return e&&"gateway"!==e.type?B`
      <device-detail
        .deviceId=${this.selectedNode}
        @back=${()=>{this.selectedNode=null,this._selectedDeviceData=null}}
      ></device-detail>
    `:B`
        <div style="background: rgba(255,255,255,0.05); border-radius: 8px; padding: 14px; margin-top: 12px;">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="font-size: 16px; font-weight: 600; color: #00D4FF;">${e?e.name:this.selectedNode}</span>
            <button class="tool-btn" @click=${()=>{this.selectedNode=null}}>✕</button>
          </div>
          <div style="color: #fff; font-size: 12px; margin-top: 4px;">${e?e.type:"unknown"}</div>
        </div>
      `}_renderManualEdgesList(){return B`
      <div class="edge-panel">
        <div class="edge-panel-header">
          <span style="font-size: 13px; color: rgba(255,255,255,0.8); font-weight: 600;">Manual Links</span>
        </div>
        <div class="edge-list">
          ${this.manualEdges.map((e,t)=>B`
            <div class="edge-item">
              <span>
                ${this._getNodeName(e.source)}
                ${e.sourceLabel?B`<span style="color: #00D4FF; font-size: 10px;"> [${e.sourceLabel}]</span>`:""}
                <span style="color: #fff;"> &#8594; </span>
                ${e.label?B`<span style="color: #fff; font-size: 10px;">(${e.label})</span><span style="color: #fff;"> &#8594; </span>`:""}
                ${e.targetLabel?B`<span style="color: #00D4FF; font-size: 10px;">[${e.targetLabel}] </span>`:""}
                ${this._getNodeName(e.target)}
              </span>
              <span style="display: flex; gap: 4px;">
                <button class="tool-btn" @click=${()=>this._labelEdge(t)}>Label</button>
                <button class="tool-btn danger" @click=${()=>this._removeEdge(t)}>Remove</button>
              </span>
            </div>
          `)}
        </div>
      </div>
    `}_renderLayoutDropdown(){const e=this.selectedLayout&&this.layouts[this.selectedLayout]?this.layouts[this.selectedLayout].name:"Auto Discovery";return B`
      <div class="layout-dropdown">
        <button class="layout-trigger ${this._layoutDropdownOpen?"open":""}"
          @click=${e=>{e.stopPropagation(),this._layoutDropdownOpen=!this._layoutDropdownOpen}}>
          ${e}
        </button>
        ${this._layoutDropdownOpen?B`
          <div class="layout-menu">
            <div class="layout-option ${this.selectedLayout?"":"selected"}"
              @click=${()=>this._selectLayout("")}>Auto Discovery</div>
            ${Object.entries(this.layouts).map(([e,t])=>B`
              <div class="layout-option ${this.selectedLayout===e?"selected":""}"
                @click=${()=>this._selectLayout(e)}>
                ${t.name}
                ${t.isDefault?B`<span class="default-badge">default</span>`:""}
              </div>
            `)}
            <div class="layout-divider"></div>
            <div class="layout-option new-layout" @click=${this._createNewLayout}>+ New Layout</div>
          </div>
        `:""}
      </div>
    `}_renderLabelDialog(){const e=this.manualEdges[this._labelEdgeIndex];if(!e)return B``;const t=this._getNodeName(e.source),i=this._getNodeName(e.target);return B`
      <div class="save-overlay" @click=${this._cancelLabelDialog}>
        <div class="label-dialog" @click=${e=>e.stopPropagation()}>
          <h3>Link Labels</h3>
          <div class="subtitle">${t} &#8594; ${i}</div>

          <div class="label-field">
            <label>Source Interface (${t})</label>
            <input id="source-label" type="text"
              .value=${e.sourceLabel||""}
              placeholder="e.g., eth0, port 24, WAN"
              @keydown=${e=>"Enter"===e.key&&this._saveLabelDialog()}>
            <div class="hint">Shown near the source device</div>
          </div>

          <div class="label-field">
            <label>Link Description</label>
            <input id="link-label" type="text"
              .value=${e.label||""}
              placeholder="e.g., 1Gbps, WiFi, VLAN 10"
              @keydown=${e=>"Enter"===e.key&&this._saveLabelDialog()}>
            <div class="hint">Shown in the middle of the link</div>
          </div>

          <div class="label-field">
            <label>Target Interface (${i})</label>
            <input id="target-label" type="text"
              .value=${e.targetLabel||""}
              placeholder="e.g., eth1, port 1, LAN"
              @keydown=${e=>"Enter"===e.key&&this._saveLabelDialog()}>
            <div class="hint">Shown near the target device</div>
          </div>

          <div class="save-dialog-buttons">
            <button class="dialog-btn cancel" @click=${this._cancelLabelDialog}>Cancel</button>
            <button class="dialog-btn save" @click=${this._saveLabelDialog}>Apply</button>
          </div>
        </div>
      </div>
    `}_onNodeClick(e,t){if(e.stopPropagation(),this.linkMode)this._handleLinkClick(t);else if(this.editMode)this._selectNode(t);else{const e=this.topology?.nodes?.find(e=>e.id===t);e&&"gateway"!==e.type&&this.dispatchEvent(new CustomEvent("device-select",{detail:{deviceId:t},bubbles:!0,composed:!0}))}}_handleLinkClick(e){if(this._linkSource)if(this._linkSource===e)this._linkSource=null;else{const t=this.manualEdges.some(t=>t.source===this._linkSource&&t.target===e||t.source===e&&t.target===this._linkSource);t||(this.manualEdges=[...this.manualEdges,{source:this._linkSource,target:e,sourceLabel:"",label:"",targetLabel:""}],this._markDirty(),this._labelEdgeIndex=this.manualEdges.length-1,this._showLabelDialog=!0),this._linkSource=null}else this._linkSource=e}_enterEditMode(){this.editMode=!0,this._savedPositions=JSON.stringify(this.nodePositions),this._savedManualEdges=JSON.stringify(this.manualEdges),this._dirty=!1}_exitEditMode(){this.editMode=!1,this.linkMode=!1,this._linkSource=null,this._selectedEdge=-1,this._dirty=!1}_markDirty(){this.editMode&&(this._dirty=!0)}async _doneEditing(){if(this.selectedLayout)await this._saveToCurrentLayout(),this._exitEditMode();else{const e=this.shadowRoot.querySelector("themed-dialog"),t=await e.show({type:"prompt",title:"Save Layout",message:"Enter a name for this layout:",placeholder:"My Layout"});if(!t)return;await this._saveNewLayout(t),this._exitEditMode()}}_discardAndExit(){this._savedPositions&&(this.nodePositions=JSON.parse(this._savedPositions)),this._savedManualEdges&&(this.manualEdges=JSON.parse(this._savedManualEdges)),this._exitEditMode()}async _saveAsLayout(){const e=this.shadowRoot.querySelector("themed-dialog"),t=await e.show({type:"prompt",title:"Save As New Layout",message:"Enter a name for the new layout:",placeholder:"Layout copy"});t&&await this._saveNewLayout(t)}async _saveToCurrentLayout(){if(!this.selectedLayout||!this.layouts[this.selectedLayout])return;const e=this.layouts[this.selectedLayout];await Ne({id:this.selectedLayout,name:e.name,positions:this.nodePositions,manualEdges:this.manualEdges,hideAutoEdges:this.hideAutoEdges,viewBox:this._viewBox,isDefault:e.isDefault||!1}),await this._loadLayouts(),this._dirty=!1,this._savedPositions=JSON.stringify(this.nodePositions),this._savedManualEdges=JSON.stringify(this.manualEdges)}async _saveNewLayout(e){const t=await Ne({name:e,positions:this.nodePositions,manualEdges:this.manualEdges,hideAutoEdges:this.hideAutoEdges,viewBox:this._viewBox,isDefault:!1});this.selectedLayout=t.id,await this._loadLayouts(),this._dirty=!1,this._savedPositions=JSON.stringify(this.nodePositions),this._savedManualEdges=JSON.stringify(this.manualEdges)}_selectLayout(e){if(this._layoutDropdownOpen=!1,this.selectedLayout=e,e&&this.layouts[e]){const t=this.layouts[e];this.nodePositions=t.positions||{},this.manualEdges=t.manualEdges||[],this.hideAutoEdges=t.hideAutoEdges||!1,t.viewBox?this._viewBox=this._adaptViewBox(t.viewBox):this._fitAll()}else this.nodePositions={},this.manualEdges=[],this.hideAutoEdges=!1,this._autoLayout()}_createNewLayout(){this._layoutDropdownOpen=!1,this.selectedLayout="",this.nodePositions={},this.manualEdges=[],this.hideAutoEdges=!1,this._autoLayout(),this._enterEditMode()}_toggleLinkMode(){this.linkMode=!this.linkMode,this._linkSource=null,this.linkMode&&(this.selectedNode=null)}async _selectNode(e){if(this.selectedNode===e)return this.selectedNode=null,this._selectedDeviceData=null,void(this._commandResult="");this.selectedNode=e,this._selectedDeviceData=null,this._commandResult="";try{this._selectedDeviceData=await fetchDevice(e)}catch(e){this._selectedDeviceData={status:"inferred",attributes:{},tags:[]}}}async _sendCmd(e){if(this.selectedNode)try{this._commandResult=`Sending ${e}...`;const t=await sendCommand(this.selectedNode,e);this._commandResult=`Sent (request: ${t.request_id})`}catch(e){this._commandResult=`Error: ${e.message}`}}_selectEdge(e){this._selectedEdge=this._selectedEdge===e?-1:e}_labelEdge(e){this._labelEdgeIndex=e,this._showLabelDialog=!0}_saveLabelDialog(){const e=this.shadowRoot.querySelector(".label-dialog"),t=e.querySelector("#source-label").value,i=e.querySelector("#link-label").value,s=e.querySelector("#target-label").value,o=[...this.manualEdges];o[this._labelEdgeIndex]={...o[this._labelEdgeIndex],sourceLabel:t,label:i,targetLabel:s},this.manualEdges=o,this._markDirty(),this._showLabelDialog=!1,this._labelEdgeIndex=-1}_cancelLabelDialog(){this._showLabelDialog=!1,this._labelEdgeIndex=-1}_removeEdge(e){this.manualEdges=this.manualEdges.filter((t,i)=>i!==e),this._selectedEdge=-1,this._markDirty()}_onSvgMouseDown(e){if(!e.target.closest("g[transform]")){if(e.preventDefault(),this.linkMode)return this.linkMode=!1,this._linkSource=null,void(this._mousePos=null);this._isMousePanning=!0,this._mousePanStart={x:e.clientX,y:e.clientY},this._mousePanViewBox={...this._viewBox}}}_onMouseDown(e,t){this._dragging=t;const i=this.shadowRoot.querySelector("svg"),s=i.createSVGPoint();s.x=e.clientX,s.y=e.clientY;const o=s.matrixTransform(i.getScreenCTM().inverse()),n=this.nodePositions[t]||{x:0,y:0};this._dragOffset={x:o.x-n.x,y:o.y-n.y},e.preventDefault(),e.stopPropagation()}_onMouseMove(e){const t=this.shadowRoot.querySelector("svg"),i=t.createSVGPoint();i.x=e.clientX,i.y=e.clientY;const s=i.matrixTransform(t.getScreenCTM().inverse());if(this.linkMode&&this._linkSource&&(this._mousePos={x:s.x,y:s.y},this.requestUpdate()),this._isMousePanning){const i=t.getScreenCTM(),s=(e.clientX-this._mousePanStart.x)/i.a,o=(e.clientY-this._mousePanStart.y)/i.d;return void(this._viewBox={...this._mousePanViewBox,x:this._mousePanViewBox.x-s,y:this._mousePanViewBox.y-o})}this._dragging&&(this.nodePositions={...this.nodePositions,[this._dragging]:{x:s.x-this._dragOffset.x,y:s.y-this._dragOffset.y}})}_onWheel(e){if(!e.ctrlKey)return;e.preventDefault();const t=e.deltaY>0?1.1:.9;this._zoomAt(e.clientX,e.clientY,t)}_zoomAt(e,t,i){const s=this.shadowRoot.querySelector("svg");if(!s)return;const o=s.createSVGPoint();o.x=e,o.y=t;const n=o.matrixTransform(s.getScreenCTM().inverse()),r={...this._viewBox},a=Math.max(300,Math.min(2700,r.width*i)),l=Math.max(167,Math.min(1500,r.height*i)),d=a/r.width,c=l/r.height;r.x=n.x-(n.x-r.x)*d,r.y=n.y-(n.y-r.y)*c,r.width=a,r.height=l,this._viewBox=r}_zoomIn(){const e=this.shadowRoot.querySelector("svg")?.getBoundingClientRect();e&&this._zoomAt(e.left+e.width/2,e.top+e.height/2,.8)}_zoomOut(){const e=this.shadowRoot.querySelector("svg")?.getBoundingClientRect();e&&this._zoomAt(e.left+e.width/2,e.top+e.height/2,1.25)}_adaptViewBox(e){const t=this.shadowRoot?.querySelector(".canvas-container");if(!t||!t.clientWidth||!t.clientHeight)return{...e};const i=t.clientWidth/t.clientHeight,s=e.x+e.width/2,o=e.y+e.height/2,n=e.width*e.height,r=Math.sqrt(n*i),a=r/i;return{x:s-r/2,y:o-a/2,width:r,height:a}}_fitAll(){const e=Object.values(this.nodePositions);if(!e.length)return;const t=e.map(e=>e.x),i=e.map(e=>e.y),s=Math.min(...t)-80,o=Math.min(...i)-80,n=Math.max(...t)-Math.min(...t)+160,r=Math.max(...i)-Math.min(...i)+160,a=this.shadowRoot?.querySelector(".canvas-container");if(a&&a.clientWidth&&a.clientHeight){const e=a.clientWidth/a.clientHeight;let t=n,i=r;n/r<e?t=r*e:i=n/e,this._viewBox={x:s-(t-n)/2,y:o-(i-r)/2,width:t,height:i}}else this._viewBox={x:s,y:o,width:n,height:r}}_clientToSvg(e,t){const i=this.shadowRoot.querySelector("svg");if(!i)return null;const s=i.createSVGPoint();return s.x=e,s.y=t,s.matrixTransform(i.getScreenCTM().inverse())}_onTouchStart(e){if(2===e.touches.length){e.preventDefault();const t=e.touches[0].clientX-e.touches[1].clientX,i=e.touches[0].clientY-e.touches[1].clientY;return this._pinchPrevDist=Math.sqrt(t*t+i*i),this._pinchActive=!0,this._pinchAnchor0=this._clientToSvg(e.touches[0].clientX,e.touches[0].clientY),this._pinchAnchor1=this._clientToSvg(e.touches[1].clientX,e.touches[1].clientY),this._isPanning=!1,void(this._panStart=null)}if(1===e.touches.length){if(this.linkMode&&!e.target.closest("g[transform]"))return this.linkMode=!1,this._linkSource=null,void(this._mousePos=null);const t=e.touches[0];this._isPanning=!0,this._panStart={x:t.clientX,y:t.clientY,vbX:this._viewBox.x,vbY:this._viewBox.y}}}_onTouchMove(e){if(2===e.touches.length&&this._pinchActive){if(e.preventDefault(),!this._pinchAnchor0||!this._pinchAnchor1)return;const t=e.touches[0].clientX-e.touches[1].clientX,i=e.touches[0].clientY-e.touches[1].clientY,s=Math.sqrt(t*t+i*i);if(!this._pinchPrevDist||0===s)return void(this._pinchPrevDist=s);const o=this._pinchPrevDist/s,n=(this._pinchAnchor0.x+this._pinchAnchor1.x)/2,r=(this._pinchAnchor0.y+this._pinchAnchor1.y)/2,a=this._viewBox,l=Math.max(300,Math.min(2700,a.width*o)),d=l/a.width,c=Math.max(167,Math.min(1500,a.height*d));let p=n-(n-a.x)*d,h=r-(r-a.y)*(c/a.height);const u=this.shadowRoot.querySelector("svg");if(u){const t=u.getBoundingClientRect();if(t.width>0&&t.height>0){const i=(e.touches[0].clientX+e.touches[1].clientX)/2,s=(e.touches[0].clientY+e.touches[1].clientY)/2;p=n-(i-t.left)*(l/t.width),h=r-(s-t.top)*(c/t.height)}}if(this._viewBox={x:p,y:h,width:l,height:c},u){const t=u.getBoundingClientRect();if(t.width>0&&t.height>0){const i=e=>p+(e-t.left)*(l/t.width),s=e=>h+(e-t.top)*(c/t.height);this._pinchAnchor0={x:i(e.touches[0].clientX),y:s(e.touches[0].clientY)},this._pinchAnchor1={x:i(e.touches[1].clientX),y:s(e.touches[1].clientY)}}}return void(this._pinchPrevDist=s)}if(1===e.touches.length&&this._dragging){e.preventDefault();const t=e.touches[0],i=this._clientToSvg(t.clientX,t.clientY);if(!i)return;return void(this.nodePositions={...this.nodePositions,[this._dragging]:{x:i.x-this._dragOffset.x,y:i.y-this._dragOffset.y}})}if(1===e.touches.length&&this._isPanning&&this._panStart){const t=e.touches[0],i=this.shadowRoot.querySelector("svg");if(!i)return;const s=i.getScreenCTM(),o=(t.clientX-this._panStart.x)/s.a,n=(t.clientY-this._panStart.y)/s.d;this._viewBox={...this._viewBox,x:this._panStart.vbX-o,y:this._panStart.vbY-n}}}_onTouchEnd(e){if(e.touches.length<2&&(this._pinchActive=!1,this._pinchPrevDist=0,this._pinchAnchor0=null,this._pinchAnchor1=null,1===e.touches.length&&!this._dragging)){const t=e.touches[0];this._isPanning=!0,this._panStart={x:t.clientX,y:t.clientY,vbX:this._viewBox.x,vbY:this._viewBox.y}}0===e.touches.length&&(this._dragging&&this._markDirty(),this._dragging=null,this._isPanning=!1,this._panStart=null)}_onTouchNodeStart(e,t){if(1!==e.touches.length)return;e.stopPropagation(),this._isPanning=!1;const i=e.touches[0],s=this._clientToSvg(i.clientX,i.clientY);if(!s)return;const o=this.nodePositions[t]||{x:0,y:0};this._dragOffset={x:s.x-o.x,y:s.y-o.y},this._dragging=t}_onMouseUp(){this._dragging&&this._markDirty(),this._dragging=null,this._isMousePanning=!1}async _setAsDefault(){if(!this.selectedLayout)return;for(const[e,t]of Object.entries(this.layouts))t.isDefault&&(t.isDefault=!1,await Ne(t));const e=this.layouts[this.selectedLayout];e&&(e.isDefault=!0,await Ne(e)),await this._loadLayouts(),this._layoutsLoaded=!0}async _deleteCurrentLayout(){if(!this.selectedLayout)return;const e=this.layouts[this.selectedLayout]?.name||this.selectedLayout,t=this.shadowRoot.querySelector("themed-dialog");await t.show({type:"confirm",title:"Delete Layout",message:`Delete "${e}"? This cannot be undone.`,confirmLabel:"Delete",confirmDanger:!0})&&(await Oe(this.selectedLayout),this.selectedLayout="",this.nodePositions={},this.manualEdges=[],this.hideAutoEdges=!1,this._dirty=!1,await this._loadLayouts(),this._autoLayout())}}customElements.define("topology-view",zn);const Mn={online:"#04d65c",offline:"#ef5350",warning:"#ffb74d",critical:"#ef5350",unknown:"#666"};class Fn extends le{static properties={device:{type:Object},deviceId:{type:String}};connectedCallback(){super.connectedCallback(),this.setAttribute("role","button"),this.setAttribute("tabindex","0")}static styles=[ce,n`
    :host {
      display: block;
      background: rgba(255,255,255,0.05);
      border-radius: 8px;
      padding: 14px;
      cursor: pointer;
      transition: all 0.2s;
      border-left: 3px solid var(--status-color, #666);
      font-family: var(--font-display);
    }
    :host(:hover) {
      background: rgba(255,255,255,0.08);
      transform: translateY(-1px);
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 4px;
    }
    .name {
      font-size: 14px;
      font-weight: 600;
      color: #fff;
    }
    .status {
      font-size: 11px;
      padding: 2px 8px;
      border-radius: 10px;
    }
    .type {
      font-size: 11px;
      color: rgba(255,255,255,0.5);
      margin-bottom: 8px;
    }
    .name-row { display: flex; align-items: center; gap: 8px; }
    .type-icon { display: flex; align-items: center; }
    .type-badge {
      font-size: 9px; padding: 2px 7px; border-radius: 3px;
      text-transform: uppercase; letter-spacing: 0.04em; font-weight: 500;
      font-family: var(--font-data);
      display: inline-block; margin-bottom: 6px;
    }
    .type-badge.badge-linux { background: rgba(255,183,77,0.15); color: #ffb74d; }
    .type-badge.badge-windows { background: rgba(79,195,247,0.15); color: #4fc3f7; }
    .type-badge.badge-laptop { background: rgba(79,195,247,0.15); color: #4fc3f7; }
    .type-badge.badge-esp32 { background: rgba(4,214,92,0.15); color: #04d65c; }
    .type-badge.badge-server { background: rgba(179,136,255,0.15); color: #b388ff; }
    .type-badge.badge-generic { background: rgba(255,255,255,0.06); color: rgba(255,255,255,0.5); }
    .attrs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4px;
    }
    .attr {
      font-size: 11px;
      color: #fff;
    }
    .attr-value { color: #00D4FF; font-weight: 500; font-family: var(--font-data); }
    .attr-value.warning { color: #ffb74d; }
    .tags {
      display: flex; gap: 4px; margin-top: 8px; flex-wrap: wrap; align-items: center;
    }
    .tag {
      font-size: 9px; color: rgba(0,212,255,0.45);
    }
    .tag-sep {
      font-size: 9px; color: rgba(255,255,255,0.1);
    }
    .group-badge {
      font-size: 9px;
      padding: 2px 7px;
      border-radius: 3px;
      background: rgba(179,136,255,0.12);
      color: #b388ff;
      font-family: var(--font-data);
      letter-spacing: 0.04em;
      display: inline-block;
    }

    @media (max-width: 480px) {
      .attrs { grid-template-columns: 1fr; }
    }
  `];render(){if(!this.device)return B``;const e=this.device,t=Mn[e.status]||Mn.unknown,i=Object.entries(e.attributes||{}),s=e.hidden_attributes||[],o=e.card_attributes||[];let n;n=o.length>0?o.map(e=>i.find(([t])=>t===e)).filter(Boolean):i.filter(([e])=>!s.includes(e)).slice(0,4);const r=e.attribute_transforms||{},a=[...e.tags||[],...e.server_tags||[]],l=e.device_name||this.deviceId;return this.style.setProperty("--status-color",t),this.setAttribute("aria-label",`${l}, ${e.status||"unknown"}`),B`
      <div class="header">
        <div class="name-row">
          <span class="name">${l}</span>
          <span class="type-icon" style="color: ${bt(e.device_type)}">${function(e){const t=mt(e);return ht[t](16)}(e.device_type)}</span>
        </div>
        <span class="status" style="background: ${t}20; color: ${t}">
          ${"online"===e.status||"offline"===e.status?"● ":(e.status,"⚠ ")}${e.status}
        </span>
      </div>
      <div class="type"><span class="type-badge ${d=e.device_type,ft[mt(d)]}">${e.device_type||"unknown"}</span> ${e.group_policy?B`<span class="group-badge">${e.group_policy.replace(/_/g," ")}</span>`:""}</div>
      ${n.length>0?B`
        <div class="attrs">
          ${n.map(([e,t])=>{const i=r[e],s=i?ue(t.value,i):`${t.value}${t.unit||""}`;return B`
              <div class="attr">
                ${e.replace(/_/g," ")}: <span class="attr-value ${this._isWarning(e,t)?"warning":""}">${s}</span>
              </div>
            `})}
        </div>
      `:""}
      ${a.length>0?B`
        <div class="tags">
          ${a.map((e,t)=>B`${t>0?B`<span class="tag-sep">·</span>`:""}<span class="tag">${e}</span>`)}
        </div>
      `:""}
    `;var d}_isWarning(e,t){const i={cpu_usage:90,memory_usage:90,disk_usage:95,cpu_temp:80};return i[e]&&t.value>i[e]}}customElements.define("device-card",Fn);class Pn extends le{static properties={devices:{type:Object},filter:{type:String},selectedTags:{type:Array},viewMode:{type:String},_groups:{type:Object,state:!0},_collapsedGroups:{type:Object,state:!0},_selectedUngrouped:{type:Array,state:!0},_selectedGrouped:{type:Object,state:!0}};static styles=[ce,n`
    :host { display: block; padding: 20px; max-width: 1400px; margin: 0 auto; }

    .filter-bar {
      display: flex; gap: 8px; align-items: center;
      margin-bottom: 12px; flex-wrap: wrap;
    }

    .status-filters {
      display: flex; gap: 6px;
    }
    .filter-btn {
      background: rgba(255,255,255,0.05); border: none; color: #fff; padding: 6px 14px;
      border-radius: 16px; cursor: pointer; font-size: 13px; transition: all 0.2s;
    }
    .filter-btn:hover { background: rgba(255,255,255,0.1); color: rgba(255,255,255,0.8); }
    .filter-btn.active { background: #00D4FF; color: #0d0d1f; }

    .view-toggle {
      margin-left: auto; display: flex; gap: 4px;
      background: rgba(255,255,255,0.05); border-radius: 16px; padding: 3px;
    }
    .view-btn {
      background: none; border: none; color: #fff; padding: 4px 14px;
      border-radius: 13px; cursor: pointer; font-size: 13px; transition: all 0.2s;
    }
    .view-btn.active { background: #00D4FF; color: #0d0d1f; font-weight: 600; }
    .view-btn:not(.active):hover { color: rgba(255,255,255,0.8); }

    .active-tags {
      display: flex; gap: 6px; flex-wrap: wrap; align-items: center;
      margin-bottom: 12px;
    }
    .active-tag {
      display: flex; align-items: center; gap: 4px;
      background: rgba(0,212,255,0.15); color: #00D4FF; padding: 4px 10px;
      border-radius: 12px; font-size: 12px;
    }
    .active-tag .remove {
      cursor: pointer; font-size: 14px; line-height: 1;
      color: #00D4FF; opacity: 0.6; transition: opacity 0.15s;
    }
    .active-tag .remove:hover { opacity: 1; }
    .clear-all {
      background: none; border: none; color: #fff; font-size: 12px;
      cursor: pointer; padding: 4px 8px; transition: color 0.15s;
    }
    .clear-all:hover { color: #ef5350; }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 12px;
    }
    .empty {
      text-align: center; padding: 60px; color: #fff;
    }

    /* By Group view */
    .group-section { margin-bottom: 16px; }
    .group-section-header {
      display: flex; align-items: center; gap: 10px;
      background: rgba(255,255,255,0.05); border-radius: 8px; padding: 10px 16px;
      cursor: pointer; user-select: none; margin-bottom: 8px;
      transition: background 0.15s;
    }
    .group-section-header:hover { background: rgba(255,255,255,0.08); }
    .group-chevron { font-size: 10px; color: #fff; transition: transform 0.2s; }
    .group-chevron.open { transform: rotate(90deg); }
    .group-section-name { font-size: 14px; font-weight: 600; color: #fff; }
    .group-health {
      margin-left: auto; font-size: 12px; color: #fff;
      display: flex; gap: 10px;
    }
    .health-dot { display: flex; align-items: center; gap: 4px; }
    .group-device-count { font-size: 11px; color: #fff; }
    .group-body { padding: 0; }
    .ungrouped-header {
      font-size: 11px; color: #fff; text-transform: uppercase;
      letter-spacing: 1px; margin-bottom: 8px; margin-top: 4px;
    }
    .edit-policy-btn {
      background: rgba(0,212,255,0.1); border: 1px solid rgba(0,212,255,0.2);
      color: #00D4FF; padding: 3px 10px; border-radius: 4px;
      font-size: 11px; cursor: pointer; margin-left: 8px;
    }
    .edit-policy-btn:hover { background: rgba(0,212,255,0.2); }
    .select-toolbar {
      display: flex; gap: 8px; align-items: center; margin-bottom: 10px;
      background: rgba(0,212,255,0.05); border: 1px solid rgba(0,212,255,0.15);
      border-radius: 8px; padding: 8px 12px;
    }
    .select-toolbar span { font-size: 12px; color: rgba(255,255,255,0.7); }
    .select-toolbar button {
      background: #00D4FF; border: none; color: #0d0d1f;
      padding: 4px 10px; border-radius: 4px; font-size: 11px; cursor: pointer; font-weight: 600;
    }
    .select-toolbar select {
      background: #0d0d1f; border: 1px solid rgba(255,255,255,0.1);
      color: #fff; padding: 4px 10px; border-radius: 4px; font-size: 11px; cursor: pointer;
    }
    device-card.selected {
      outline: 2px solid #00D4FF;
      outline-offset: -2px;
    }
    .select-hint { font-size: 10px; color: rgba(255,255,255,0.35); margin-bottom: 6px; }

    @media (max-width: 768px) {
      :host { padding: 12px; }
      .filter-bar { gap: 6px; }
      .grid { grid-template-columns: 1fr; }
    }
  `];constructor(){super(),this.devices={},this.filter="all",this.selectedTags=[],this.viewMode="all",this._groups={},this._collapsedGroups={},this._selectedUngrouped=[],this._selectedGrouped={},this._wsUnsub=null,this._lastFetchTime=0}connectedCallback(){super.connectedCallback(),this._loadDevices(),this._loadGroups(),this._wsUnsub=pe.onMessage(e=>{"device_update"===e.type&&(this.devices={...this.devices,[e.device_id]:e.device},this.requestUpdate())})}disconnectedCallback(){super.disconnectedCallback(),this._wsUnsub&&this._wsUnsub()}async _loadDevices(){try{const e=await we(this._lastFetchTime);e&&Object.keys(e).length>0?this.devices={...this.devices,...e}:0===this._lastFetchTime&&(this.devices=e||{}),this._lastFetchTime=Date.now()/1e3}catch(e){console.error("Failed to load devices:",e)}}async _loadGroups(){try{this._groups=await Le()}catch(e){console.error("Failed to load groups:",e)}}get _filteredDevices(){let e=Object.entries(this.devices);return"all"!==this.filter&&(e="warning"===this.filter?e.filter(([,e])=>"warning"===e.status||"critical"===e.status):e.filter(([,e])=>e.status===this.filter)),this.selectedTags.length>0&&(e=e.filter(([,e])=>{const t=[...e.tags||[],...e.server_tags||[]];return this.selectedTags.some(e=>t.includes(e))})),e}get _counts(){const e=Object.values(this.devices);return{all:e.length,online:e.filter(e=>"online"===e.status).length,offline:e.filter(e=>"offline"===e.status).length,warning:e.filter(e=>"warning"===e.status||"critical"===e.status).length}}_onTagAdd(e){const t=e.detail.tag;this.selectedTags.includes(t)||(this.selectedTags=[...this.selectedTags,t])}_onTagRemove(e){this.selectedTags=this.selectedTags.filter(t=>t!==e.detail.tag)}render(){const e=this._counts;return B`
      <div class="filter-bar">
        <div class="status-filters">
          <button class="filter-btn ${"all"===this.filter?"active":""}"
            @click=${()=>this.filter="all"}>All (${e.all})</button>
          <button class="filter-btn ${"online"===this.filter?"active":""}"
            @click=${()=>this.filter="online"}>Online (${e.online})</button>
          <button class="filter-btn ${"offline"===this.filter?"active":""}"
            @click=${()=>this.filter="offline"}>Offline (${e.offline})</button>
          <button class="filter-btn ${"warning"===this.filter?"active":""}"
            @click=${()=>this.filter="warning"}>Warning (${e.warning})</button>
        </div>

        <tag-picker
          .selectedTags=${this.selectedTags}
          @tag-add=${this._onTagAdd}
          @tag-remove=${this._onTagRemove}
        ></tag-picker>

        <div class="view-toggle">
          <button class="view-btn ${"all"===this.viewMode?"active":""}"
            @click=${()=>this.viewMode="all"}>All</button>
          <button class="view-btn ${"group"===this.viewMode?"active":""}"
            @click=${()=>this.viewMode="group"}>Groups</button>
        </div>

      </div>

      ${this.selectedTags.length>0?B`
        <div class="active-tags">
          ${this.selectedTags.map(e=>B`
            <span class="active-tag">
              #${e}
              <span class="remove" @click=${()=>this.selectedTags=this.selectedTags.filter(t=>t!==e)}>&times;</span>
            </span>
          `)}
          <button class="clear-all" @click=${()=>{this.selectedTags=[],this.filter="all"}}>Clear all</button>
        </div>
      `:""}

      ${"group"===this.viewMode?this._renderByGroup():this._renderAll()}
      <themed-dialog></themed-dialog>
    `}_renderAll(){const e=this._filteredDevices;return 0===e.length?B`<div class="empty">No devices found</div>`:B`
      <div class="grid">
        ${e.map(([e,t])=>B`
          <device-card
            .device=${t}
            .deviceId=${e}
            @click=${()=>this._selectDevice(e)}
          ></device-card>
        `)}
      </div>
    `}_renderByGroup(){const e=this._filteredDevices,t=Object.values(this._groups),i={},s=new Set;t.forEach(t=>{const o=e.filter(([e])=>(t.device_ids||[]).includes(e));i[t.id]=o,o.forEach(([e])=>s.add(e))});const o=e.filter(([e])=>!s.has(e));return B`
      ${t.map(e=>this._renderGroupSection(e,i[e.id]||[]))}
      ${o.length>0?B`
        <div class="group-section">
          <div class="ungrouped-header">Ungrouped (${o.length})</div>
          <div class="select-hint">Ctrl+click to select multiple</div>
          ${this._selectedUngrouped.length>0?B`
            <div class="select-toolbar">
              <span>${this._selectedUngrouped.length} selected</span>
              <select id="group-assign-select">
                ${t.map(e=>B`<option value=${e.id}>${e.name}</option>`)}
              </select>
              <button @click=${this._addSelectedToGroup}>Add to Group</button>
              <button @click=${this._createNewGroupFromSelected}
                style="background: rgba(255,255,255,0.1); color: #fff;">New Group</button>
              <button style="background: rgba(255,255,255,0.1); color: #fff;"
                @click=${()=>{this._selectedUngrouped=[]}}>Cancel</button>
            </div>
          `:""}
          <div class="grid">
            ${o.map(([e,t])=>B`
              <device-card .device=${t} .deviceId=${e}
                class="${this._selectedUngrouped.includes(e)?"selected":""}"
                @click=${t=>{t.ctrlKey||t.metaKey?(t.preventDefault(),this._toggleUngroupedSelection(e)):this._selectDevice(e)}}></device-card>
            `)}
          </div>
        </div>
      `:""}
      ${0===e.length?B`<div class="empty">No devices found</div>`:""}
    `}_renderGroupSection(e,t){const i=!!this._collapsedGroups[e.id],s=Object.entries(this.devices).filter(([t])=>(e.device_ids||[]).includes(t)).map(([,e])=>e),o=s.filter(e=>"online"===e.status).length,n=s.length;return B`
      <div class="group-section">
        <div class="group-section-header"
          @click=${()=>this._toggleGroupCollapse(e.id)}>
          <span class="group-chevron ${i?"":"open"}">&#9658;</span>
          <span class="group-section-name">${e.name}</span>
          <span class="group-device-count">${t.length} device${1!==t.length?"s":""}</span>
          <div class="group-health">
            <span class="health-dot" style="color: #04d65c">
              ${o}/${n} online
            </span>
          </div>
          <button class="edit-policy-btn" @click=${t=>{t.stopPropagation(),this._editGroupPolicy(e.id)}}>Edit Policy</button>
          <button class="edit-policy-btn" style="background: rgba(239,83,80,0.1); border-color: rgba(239,83,80,0.2); color: #ef5350;"
            @click=${t=>{t.stopPropagation(),this._deleteGroup(e.id,e.name)}}>Delete</button>
        </div>
        ${i?"":B`
          <div class="group-body">
            ${this._selectedGrouped[e.id]?.length>0?B`
              <div class="select-toolbar">
                <span>${this._selectedGrouped[e.id].length} selected</span>
                <button @click=${()=>this._removeSelectedFromGroup(e.id)}>Remove from Group</button>
                <button style="background: rgba(255,255,255,0.1); color: #fff;"
                  @click=${()=>{this._selectedGrouped={...this._selectedGrouped,[e.id]:[]}}}>Cancel</button>
              </div>
            `:""}
            ${0===t.length?B`<div style="color: #fff; font-size: 13px; padding: 8px 4px;">No devices match current filters</div>`:B`
                <div class="grid">
                  ${t.map(([t,i])=>B`
                    <device-card .device=${i} .deviceId=${t}
                      class="${(this._selectedGrouped[e.id]||[]).includes(t)?"selected":""}"
                      @click=${i=>{i.ctrlKey||i.metaKey?(i.preventDefault(),this._toggleGroupedSelection(e.id,t)):this._selectDevice(t)}}></device-card>
                  `)}
                </div>
              `}
          </div>
        `}
      </div>
    `}_toggleGroupCollapse(e){this._collapsedGroups={...this._collapsedGroups,[e]:!this._collapsedGroups[e]}}_selectDevice(e){this.dispatchEvent(new CustomEvent("device-select",{detail:{deviceId:e},bubbles:!0,composed:!0}))}_editGroupPolicy(e){this.dispatchEvent(new CustomEvent("group-edit",{detail:{groupId:e},bubbles:!0,composed:!0}))}_toggleUngroupedSelection(e){this._selectedUngrouped.includes(e)?this._selectedUngrouped=this._selectedUngrouped.filter(t=>t!==e):this._selectedUngrouped=[...this._selectedUngrouped,e]}async _createNewGroupFromSelected(){const e=this.shadowRoot.querySelector("themed-dialog"),t=await e.show({type:"prompt",title:"Create Group",message:"Enter group name:",placeholder:"e.g. Infrastructure, IoT Sensors",confirmLabel:"Create"});if(!t)return;const i=t.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"");try{await Ge(i,t,this._selectedUngrouped),this._selectedUngrouped=[],this._loadGroups()}catch(e){console.error("Failed to create group:",e)}}async _deleteGroup(e,t){const i=this.shadowRoot.querySelector("themed-dialog");if(await i.show({type:"confirm",title:"Delete Group",message:`Delete group "${t}"? Devices will be ungrouped.`,confirmLabel:"Delete",confirmDanger:!0}))try{await Re(e),this._loadGroups()}catch(e){console.error("Failed to delete group:",e)}}_toggleGroupedSelection(e,t){const i=this._selectedGrouped[e]||[],s=i.includes(t)?i.filter(e=>e!==t):[...i,t];this._selectedGrouped={...this._selectedGrouped,[e]:s}}async _removeSelectedFromGroup(e){const t=this._groups[e];if(!t)return;const i=this._selectedGrouped[e]||[],s=(t.device_ids||[]).filter(e=>!i.includes(e));try{await Ue(e,{...t,device_ids:s}),this._selectedGrouped={...this._selectedGrouped,[e]:[]},this._loadGroups()}catch(e){console.error("Failed to remove devices from group:",e)}}async _addSelectedToGroup(){const e=this.shadowRoot.querySelector("#group-assign-select");if(!e)return;const t=e.value,i=this._groups[t];if(!i)return;const s=[...new Set([...i.device_ids||[],...this._selectedUngrouped])];try{await Ue(t,{...i,device_ids:s}),this._selectedUngrouped=[],this._loadGroups()}catch(e){console.error("Failed to add devices to group:",e)}}}customElements.define("dashboard-view",Pn);class Nn extends le{static properties={_tags:{type:Array,state:!0},_loading:{type:Boolean,state:!0},_newTagName:{type:String,state:!0},_renamingTag:{type:String,state:!0},_renameValue:{type:String,state:!0},_selectedTags:{type:Object,state:!0}};static styles=[ce,n`
    :host { display: block; }

    .section {
      background: rgba(255,255,255,0.05); border-radius: 8px; padding: 20px;
      margin-bottom: 20px;
    }
    .section-title {
      font-size: 12px; color: #238ecc; text-transform: uppercase;
      letter-spacing: 1px; margin-bottom: 16px; font-weight: 600;
    }

    .tag-grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
      gap: 8px; margin-bottom: 8px;
    }
    .tag-card {
      background: #0d0d1f; border-radius: 8px; padding: 12px;
      border: 1px solid rgba(255,255,255,0.05); cursor: pointer; transition: all 0.15s;
    }
    .tag-card:hover { border-color: rgba(255,255,255,0.1); background: rgba(255,255,255,0.04); }
    .tag-card.selected { border-color: #00D4FF; background: rgba(0,212,255,0.1); }
    .tag-card-top { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; }
    .tag-card-name { font-size: 14px; color: rgba(255,255,255,0.8); font-weight: 600; }
    .tag-card-count { font-size: 11px; color: #fff; margin-bottom: 8px; }
    .tag-card-actions { display: flex; gap: 4px; }
    .icon-btn {
      background: none; border: none; cursor: pointer; font-size: 12px;
      padding: 2px 8px; border-radius: 4px; transition: all 0.15s;
    }
    .icon-btn.delete { color: #fff; }
    .icon-btn.delete:hover { color: #ef5350; background: rgba(239,83,80,0.1); }
    .sensor-btn {
      background: none; border: none; cursor: pointer; font-size: 11px;
      padding: 2px 8px; border-radius: 4px;
    }
    .sensor-btn.edit { color: #00D4FF; }
    .sensor-btn.edit:hover { background: rgba(0,212,255,0.1); }
    .sensor-btn.remove { color: #fff; }
    .sensor-btn.remove:hover { color: #ef5350; background: rgba(239,83,80,0.1); }
    .sensor-form { background: rgba(255,255,255,0.03); border-radius: 6px; padding: 10px; margin-top: 6px; }
    .sensor-form-grid { display: grid; gap: 6px; margin-bottom: 6px; }
    .sensor-form-grid input {
      background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 4px;
      color: #fff; padding: 6px 8px; font-size: 12px;
    }
    .sensor-form-grid input:focus { outline: none; border-color: #00D4FF; }
    .sensor-form-actions { display: flex; gap: 6px; }
    .form-btn { border: none; padding: 5px 12px; border-radius: 4px; cursor: pointer; font-size: 12px; }
    .form-btn.save { background: #00D4FF; color: #0d0d1f; font-weight: 600; }
    .form-btn.cancel { background: rgba(255,255,255,0.1); color: #fff; }
    .small-input {
      background: #0d0d1f; border: 1px solid rgba(255,255,255,0.1); border-radius: 4px;
      color: #fff; padding: 4px 10px; font-size: 12px;
    }
    .small-input:focus { outline: none; border-color: #00D4FF; }
    .small-btn {
      background: #00D4FF; border: none; color: #0d0d1f; padding: 4px 12px;
      border-radius: 4px; cursor: pointer; font-size: 12px; font-weight: 600;
    }
    .small-btn:hover { background: #33DDFF; }
    .small-btn.cancel { background: rgba(255,255,255,0.1); color: #fff; }
    .small-btn.cancel:hover { background: rgba(255,255,255,0.15); }
    .add-row { display: flex; gap: 8px; align-items: center; margin-top: 12px; }

    @media (max-width: 768px) {
      .tag-grid { grid-template-columns: 1fr; }
    }
  `];constructor(){super(),this._tags=[],this._loading=!0,this._newTagName="",this._renamingTag=null,this._renameValue="",this._selectedTags=new Set}connectedCallback(){super.connectedCallback(),this._loadTags()}async _loadTags(){this._loading=!0;try{const e=await Ve().catch(()=>[]);this._tags=Array.isArray(e)?e.map(e=>"string"==typeof e?{tag:e,count:0}:e).sort((e,t)=>e.tag.localeCompare(t.tag)):[]}finally{this._loading=!1}}render(){const e=this._selectedTags?this._selectedTags.size:0;return B`
      <div class="section">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
          <div class="section-title" style="margin-bottom: 0;">Tag Registry</div>
          <span style="font-size: 10px; color: #fff;">Server-managed tags only</span>
        </div>

        ${e>0?B`
          <div style="display: flex; gap: 8px; align-items: center; margin-bottom: 12px; padding: 8px 12px; background: rgba(255,255,255,0.03); border-radius: 6px;">
            <span style="font-size: 12px; color: rgba(255,255,255,0.8);">${e} selected</span>
            <button class="small-btn cancel" style="font-size: 11px; padding: 3px 10px;"
              @click=${this._deleteSelectedTags}>Delete Selected</button>
            <button class="small-btn cancel" style="font-size: 11px; padding: 3px 10px;"
              @click=${()=>this._selectedTags=new Set}>Deselect All</button>
          </div>
        `:""}

        ${this._tags.length>0?B`
          <div class="tag-grid">
            ${this._tags.map(e=>this._renderTagCard(e))}
          </div>
        `:B`<div style="color: #fff; font-size: 13px; margin-bottom: 12px;">No tags created yet</div>`}

        ${this._renamingTag?B`
          <div class="sensor-form" style="margin-top: 12px;">
            <div style="font-size: 11px; color: #fff; margin-bottom: 6px;">Rename "${this._renamingTag}"</div>
            <div class="sensor-form-grid" style="grid-template-columns: 1fr;">
              <input type="text" .value=${this._renameValue}
                @input=${e=>this._renameValue=e.target.value}
                @keydown=${e=>{"Enter"===e.key&&this._saveRename(this._renamingTag),"Escape"===e.key&&this._cancelRename()}}>
            </div>
            <div class="sensor-form-actions">
              <button class="form-btn save" @click=${()=>this._saveRename(this._renamingTag)}>Rename</button>
              <button class="form-btn cancel" @click=${this._cancelRename}>Cancel</button>
            </div>
          </div>
        `:""}

        <div class="add-row" style="margin-top: 12px;">
          <input class="small-input" type="text" placeholder="New tag name..."
            .value=${this._newTagName}
            @input=${e=>this._newTagName=e.target.value}
            @keydown=${e=>"Enter"===e.key&&this._createTag()}>
          <button class="small-btn" @click=${this._createTag}>Create Tag</button>
        </div>
      </div>
    `}_renderTagCard(e){const t=this._selectedTags&&this._selectedTags.has(e.tag),i=e.device_count||e.count||0;return B`
      <div class="tag-card ${t?"selected":""}"
        role="checkbox"
        aria-checked=${t?"true":"false"}
        aria-label="Tag: ${e.tag}, used by ${i} device${1!==i?"s":""}"
        tabindex="0"
        @click=${()=>this._toggleTagSelection(e.tag)}
        @keydown=${t=>("Enter"===t.key||" "===t.key)&&this._toggleTagSelection(e.tag)}>
        <div class="tag-card-top">
          <span class="tag-card-name">${e.tag}</span>
        </div>
        <div class="tag-card-count">${i} device${1!==i?"s":""}</div>
        <div class="tag-card-actions">
          <button class="sensor-btn edit" aria-label="Rename tag ${e.tag}"
            @click=${t=>{t.stopPropagation(),this._startRename(e.tag)}}>Rename</button>
          <button class="sensor-btn remove" aria-label="Delete tag ${e.tag}"
            @click=${t=>{t.stopPropagation(),this._deleteTag(e.tag)}}>Delete</button>
        </div>
      </div>
    `}_toggleTagSelection(e){const t=new Set(this._selectedTags);t.has(e)?t.delete(e):t.add(e),this._selectedTags=t}async _deleteSelectedTags(){const e=[...this._selectedTags];if(confirm(`Delete ${e.length} tag${1!==e.length?"s":""}?`)){for(const t of e)try{await Ye(t)}catch(e){console.error(e)}this._selectedTags=new Set,await this._loadTags()}}_startRename(e){this._renamingTag=e,this._renameValue=e}_cancelRename(){this._renamingTag=null,this._renameValue=""}async _saveRename(e){const t=this._renameValue.trim();if(t&&t!==e){try{await We(e,t),await this._loadTags()}catch(e){console.error("Failed to rename tag:",e)}this._cancelRename()}else this._cancelRename()}async _createTag(){const e=this._newTagName.trim();if(e)try{await qe(e),this._newTagName="",await this._loadTags()}catch(e){console.error("Failed to create tag:",e)}}async _deleteTag(e){const t=this._tags.find(t=>t.tag===e);if(!(t&&t.count>0)||confirm(`"${e}" is used by ${t.count} device(s). Delete anyway?`))try{await Ye(e),await this._loadTags()}catch(e){console.error("Failed to delete tag:",e)}}}customElements.define("tag-registry-settings",Nn);class On extends le{static properties={_settings:{type:Object,state:!0},_loading:{type:Boolean,state:!0},_savingSettings:{type:Boolean,state:!0},_settingsSaved:{type:Boolean,state:!0},_editingTransformIndex:{type:Number,state:!0},_transformError:{type:String,state:!0},_importStatus:{type:String,state:!0},_globalThresholdForm:{type:Object,state:!0},_customTransformForm:{type:Object,state:!0}};static styles=[ce,n`
    :host { display: block; padding: 20px; max-width: 1000px; margin: 0 auto; }

    h2 { font-size: 20px; font-weight: 700; color: #fff; margin-bottom: 16px; margin-top: 0; }

    .section {
      background: rgba(255,255,255,0.05); border-radius: 8px; padding: 20px;
      margin-bottom: 20px;
    }
    .section-title {
      font-size: 12px; color: #238ecc; text-transform: uppercase;
      letter-spacing: 1px; margin-bottom: 16px; font-weight: 600;
    }
    .settings-input {
      width: 100%; background: #0d0d1f; border: 1px solid rgba(255,255,255,0.1);
      border-radius: 4px; color: #fff; padding: 6px 10px;
      font-size: 13px; box-sizing: border-box;
    }
    .settings-input:focus { outline: none; border-color: #00D4FF; }
    .save-btn {
      background: #00D4FF; border: none; color: #0d0d1f; padding: 8px 20px;
      border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 600;
    }
    .save-btn:hover { background: #33DDFF; }
    .save-btn:disabled { opacity: 0.5; cursor: default; }
    .saved-msg { font-size: 12px; color: #04d65c; margin-left: 10px; }
    .small-input {
      background: #0d0d1f; border: 1px solid rgba(255,255,255,0.1); border-radius: 4px;
      color: #fff; padding: 4px 10px; font-size: 12px;
    }
    .small-input:focus { outline: none; border-color: #00D4FF; }
    .small-btn {
      background: #00D4FF; border: none; color: #0d0d1f; padding: 4px 12px;
      border-radius: 4px; cursor: pointer; font-size: 12px; font-weight: 600;
    }
    .small-btn:hover { background: #33DDFF; }
    .icon-btn {
      background: none; border: none; cursor: pointer; font-size: 12px;
      padding: 2px 8px; border-radius: 4px; transition: all 0.15s;
    }
    .icon-btn.delete { color: #fff; }
    .icon-btn.delete:hover { color: #ef5350; background: rgba(239,83,80,0.1); }

    .loading { padding: 40px; text-align: center; color: #fff; }

    @media (max-width: 768px) {
      :host { padding: 12px; }
    }
  `];constructor(){super(),this._settings=null,this._loading=!0,this._savingSettings=!1,this._settingsSaved=!1,this._transformError="",this._editingTransformIndex=-1,this._globalThresholdForm={attr:"",value:""},this._customTransformForm={name:"",expression:""}}connectedCallback(){super.connectedCallback(),this._loadSettings()}async _loadSettings(){this._loading=!0;try{this._settings=await Je().catch(()=>({}))}finally{this._loading=!1}}render(){return this._loading?B`<div class="loading">Loading settings...</div>`:B`
      <h2>Settings</h2>
      ${this._renderThemeSection()}
      <tag-registry-settings></tag-registry-settings>
      ${this._renderCustomTransforms()}
      ${this._renderGlobalDefaults()}
      ${this._renderDeviceManagement()}
      ${this._renderExportImport()}
    `}_renderThemeSection(){return B`
      <div class="section">
        <div class="section-title">Theme</div>
        <div style="display:flex; gap:16px; flex-wrap:wrap;">
          <div style="flex:1; min-width:200px;">
            <label style="font-size:11px; color:rgba(255,255,255,0.5); display:block; margin-bottom:4px;">Display Font</label>
            <select style="width:100%; background:#0d0d1f; border:1px solid rgba(255,255,255,0.1); border-radius:4px; color:#fff; padding:6px 8px; font-size:12px;"
              @change=${e=>this._updateFont("display_font",e.target.value)}>
              ${[{value:"'Outfit', sans-serif",label:"Outfit"},{value:"'IBM Plex Sans', sans-serif",label:"IBM Plex Sans"},{value:"'DM Sans', sans-serif",label:"DM Sans"},{value:"'Nunito Sans', sans-serif",label:"Nunito Sans"},{value:"system-ui, sans-serif",label:"System Default"}].map(e=>B`<option value="${e.value}" ?selected=${this._settings?.display_font===e.value}>${e.label}</option>`)}
            </select>
          </div>
          <div style="flex:1; min-width:200px;">
            <label style="font-size:11px; color:rgba(255,255,255,0.5); display:block; margin-bottom:4px;">Data Font</label>
            <select style="width:100%; background:#0d0d1f; border:1px solid rgba(255,255,255,0.1); border-radius:4px; color:#fff; padding:6px 8px; font-size:12px;"
              @change=${e=>this._updateFont("data_font",e.target.value)}>
              ${[{value:"'JetBrains Mono', monospace",label:"JetBrains Mono"},{value:"'IBM Plex Mono', monospace",label:"IBM Plex Mono"},{value:"'Fira Code', monospace",label:"Fira Code"},{value:"'Source Code Pro', monospace",label:"Source Code Pro"},{value:"monospace",label:"System Default"}].map(e=>B`<option value="${e.value}" ?selected=${this._settings?.data_font===e.value}>${e.label}</option>`)}
            </select>
          </div>
        </div>
      </div>
    `}async _updateFont(e,t){await Xe({[e]:t});const i=document.querySelector("network-monitor-app");"display_font"===e&&i?.style.setProperty("--font-display",t),"data_font"===e&&i?.style.setProperty("--font-data",t)}_renderCustomTransforms(){const e=(this._settings||{}).custom_transforms||[],t=this._customTransformForm;return B`
      <div class="section">
        <div class="section-title">Custom Transforms</div>
        <div style="font-size: 11px; color: rgba(255,255,255,0.5); margin-bottom: 12px;">
          Define JS expressions to transform attribute values. Use <code style="color: #00D4FF;">value</code> as the input variable.
        </div>

        ${e.map((e,t)=>B`
          <div style="display: flex; gap: 6px; align-items: center; margin-bottom: 6px;">
            <span style="font-size: 12px; color: rgba(255,255,255,0.8); min-width: 120px;">${e.name}</span>
            <code style="font-size: 11px; color: rgba(255,255,255,0.5); flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${e.expression}</code>
            <button class="icon-btn" style="color: #00D4FF;"
              @click=${()=>this._editCustomTransform(t)}>Edit</button>
            <button class="icon-btn delete"
              @click=${()=>this._removeCustomTransform(t)}>Remove</button>
          </div>
        `)}

        <div style="display: flex; gap: 6px; align-items: center; margin-top: 8px; flex-wrap: wrap;">
          <input class="small-input" type="text" placeholder="Name (e.g. C to F)"
            style="width: 150px;"
            .value=${t.name}
            @input=${e=>{this._customTransformForm.name=e.target.value,this.requestUpdate()}}>
          <input class="small-input" type="text" placeholder="Expression (e.g. value * 1.8 + 32)"
            style="flex: 1; min-width: 200px;"
            .value=${t.expression}
            @input=${e=>{this._customTransformForm.expression=e.target.value,this.requestUpdate()}}>
          <button class="small-btn" @click=${this._addCustomTransform.bind(this)}>${this._editingTransformIndex>=0?"Save":"Add"}</button>
          ${this._editingTransformIndex>=0?B`<button class="small-btn" style="background: rgba(255,255,255,0.1); color: #fff;" @click=${()=>this._cancelEditTransform()}>Cancel</button>`:""}
        </div>

        ${this._transformError?B`<div style="font-size: 11px; color: #ef5350; margin-top: 6px;">${this._transformError}</div>`:""}
      </div>
    `}_editCustomTransform(e){const t=((this._settings||{}).custom_transforms||[])[e];t&&(this._customTransformForm.name=t.name,this._customTransformForm.expression=t.expression,this._editingTransformIndex=e,this._transformError="",this.requestUpdate())}_cancelEditTransform(){this._customTransformForm.name="",this._customTransformForm.expression="",this._editingTransformIndex=-1,this._transformError="",this.requestUpdate()}_addCustomTransform(){const e=(this._customTransformForm.name||"").trim(),t=(this._customTransformForm.expression||"").trim();if(this._transformError="",!e||!t)return void(this._transformError="Name and expression are required.");try{he(t,0)}catch(e){return void(this._transformError=`Invalid expression: ${e.message}`)}const i=this._settings||{},s=[...i.custom_transforms||[]];if(this._editingTransformIndex>=0)s[this._editingTransformIndex]={...s[this._editingTransformIndex],name:e,expression:t},this._editingTransformIndex=-1;else{const i="custom:"+e.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"");if(s.some(e=>e.id===i))return void(this._transformError="A transform with this name already exists.");s.push({id:i,name:e,expression:t})}this._settings={...i,custom_transforms:s},this._customTransformForm.name="",this._customTransformForm.expression="",this.requestUpdate(),this._saveSettings()}_removeCustomTransform(e){const t=this._settings||{},i=[...t.custom_transforms||[]];i.splice(e,1),this._settings={...t,custom_transforms:i},this._saveSettings()}_renderGlobalDefaults(){const e=(this._settings||{}).default_thresholds||{},t=this._globalThresholdForm;return B`
      <div class="section">
        <div class="section-title">Global Defaults</div>

        <div style="font-size: 11px; color: #fff; margin-bottom: 10px;">Default Warning Thresholds</div>

        ${Object.keys(e).filter(t=>null!=e[t]).map(t=>B`
          <div style="display: flex; gap: 6px; align-items: center; margin-bottom: 6px;">
            <span style="font-size: 12px; color: rgba(255,255,255,0.8); min-width: 140px;">${t}</span>
            <input class="settings-input" type="number" style="width: 90px;"
              .value=${String(e[t])}
              @input=${e=>this._updateDefaultThreshold(t,e.target.value)}>
            <button class="icon-btn delete"
              @click=${()=>this._removeDefaultThreshold(t)}>Remove</button>
          </div>
        `)}

        <div style="display: flex; gap: 6px; align-items: center; margin-top: 8px; margin-bottom: 16px; flex-wrap: wrap;">
          <input class="small-input" type="text" placeholder="Attribute name..."
            style="width: 150px;"
            .value=${t.attr}
            @input=${e=>{this._globalThresholdForm.attr=e.target.value,this.requestUpdate()}}>
          <input class="small-input" type="number" placeholder="Value..."
            style="width: 90px;"
            .value=${t.value}
            @input=${e=>{this._globalThresholdForm.value=e.target.value,this.requestUpdate()}}>
          <button class="small-btn" @click=${this._addDefaultThreshold.bind(this)}>Add threshold</button>
        </div>

        <div style="display: flex; align-items: center; margin-top: 12px; padding-bottom: 4px;">
          <button class="save-btn" ?disabled=${this._savingSettings}
            @click=${this._saveSettings}>
            ${this._savingSettings?"Saving...":"Save Defaults"}
          </button>
          ${this._settingsSaved?B`<span class="saved-msg">Saved!</span>`:""}
        </div>
      </div>
    `}_updateDefaultThreshold(e,t){const i=this._settings||{};this._settings={...i,default_thresholds:{...i.default_thresholds||{},[e]:""===t?null:Number(t)}}}_removeDefaultThreshold(e){const t=this._settings||{},i={...t.default_thresholds||{}};delete i[e],this._settings={...t,default_thresholds:i}}_addDefaultThreshold(){const e=(this._globalThresholdForm.attr||"").trim(),t=(this._globalThresholdForm.value||"").trim();e&&""!==t&&(this._updateDefaultThreshold(e,t),this._globalThresholdForm.attr="",this._globalThresholdForm.value="",this.requestUpdate())}_renderDeviceManagement(){const e=this._settings||{},t=e.device_cleanup_days??0,i=e.alert_cooldown_minutes??30;return B`
      <div class="section">
        <div class="section-title">Device Management</div>

        <div style="display: flex; gap: 12px; align-items: center; margin-bottom: 12px; flex-wrap: wrap;">
          <div style="flex: 1; min-width: 200px;">
            <div style="font-size: 11px; color: #fff; margin-bottom: 6px;">Auto-Cleanup Offline Devices</div>
            <div style="display: flex; gap: 6px; align-items: center;">
              <select class="small-input" style="width: 140px;"
                .value=${String(t)}
                @change=${e=>{this._settings={...this._settings,device_cleanup_days:Number(e.target.value)},this._saveSettings()}}>
                <option value="0">Disabled</option>
                <option value="1">After 1 day</option>
                <option value="3">After 3 days</option>
                <option value="7">After 7 days</option>
                <option value="14">After 14 days</option>
                <option value="30">After 30 days</option>
              </select>
            </div>
            <div style="font-size: 10px; color: rgba(255,255,255,0.3); margin-top: 4px;">
              Automatically remove devices that have been offline longer than this.
            </div>
          </div>

          <div style="flex: 1; min-width: 200px;">
            <div style="font-size: 11px; color: #fff; margin-bottom: 6px;">Alert Cooldown</div>
            <div style="display: flex; gap: 6px; align-items: center;">
              <select class="small-input" style="width: 140px;"
                .value=${String(i)}
                @change=${e=>{this._settings={...this._settings,alert_cooldown_minutes:Number(e.target.value)},this._saveSettings()}}>
                <option value="0">Disabled</option>
                <option value="5">5 minutes</option>
                <option value="15">15 minutes</option>
                <option value="30">30 minutes</option>
                <option value="60">1 hour</option>
                <option value="120">2 hours</option>
                <option value="360">6 hours</option>
              </select>
            </div>
            <div style="font-size: 10px; color: rgba(255,255,255,0.3); margin-top: 4px;">
              HA notification cooldown for critical threshold alerts.
            </div>
          </div>
        </div>
      </div>
    `}_renderExportImport(){return B`
      <div class="section">
        <div class="section-title">Export / Import</div>
        <div style="font-size: 11px; color: rgba(255,255,255,0.5); margin-bottom: 12px;">
          Export or import settings, group policies, and topology layouts as JSON.
        </div>
        <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
          <button class="save-btn" @click=${this._exportSettings}>Export</button>
          <button class="save-btn" style="background: rgba(255,255,255,0.1); color: #fff;"
            @click=${()=>this.shadowRoot.querySelector("#import-file").click()}>Import</button>
          <input id="import-file" type="file" accept=".json" style="display: none;"
            @change=${this._importFile}>
          ${this._importStatus?B`<span style="font-size: 12px; color: ${this._importStatus.startsWith("Error")?"#ef5350":"#04d65c"};">${this._importStatus}</span>`:""}
        </div>
      </div>
    `}async _exportSettings(){try{const e=await Ke(),t=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),i=URL.createObjectURL(t),s=document.createElement("a");s.href=i,s.download=`mqtt-monitor-settings-${(new Date).toISOString().slice(0,10)}.json`,s.click(),URL.revokeObjectURL(i)}catch(e){console.error("Export failed:",e)}}async _importFile(e){const t=e.target.files[0];if(t){this._importStatus="";try{const e=await t.text(),i=JSON.parse(e);if(!i.version)return void(this._importStatus="Error: Invalid export file.");await Ze(i),this._importStatus="Imported successfully!",this._loadSettings(),setTimeout(()=>{this._importStatus=""},3e3)}catch(e){this._importStatus=`Error: ${e.message}`}e.target.value=""}}async _saveSettings(){this._savingSettings=!0,this._settingsSaved=!1;try{await Xe(this._settings),fe(this._settings.custom_transforms||[]),this._settingsSaved=!0,setTimeout(()=>{this._settingsSaved=!1},2e3)}catch(e){console.error("Failed to save settings:",e)}finally{this._savingSettings=!1}}}customElements.define("settings-view",On);class In extends le{static properties={_credentials:{state:!0},_minting:{state:!0},_justMinted:{state:!0},_ttlMinutes:{state:!0},_windowMinutes:{state:!0},_maxUses:{state:!0}};static styles=[ce,n`
    :host {
      display: block;
      max-width: 1000px;
      margin: 0 auto;
      padding: 24px 20px 64px;
      color: #fff;
      font-family: var(--font-display, 'Inter', sans-serif);
    }
    h1 { font-size: 24px; margin: 0 0 8px; font-weight: 700; }
    .subtitle { color: rgba(255,255,255,0.5); margin: 0 0 24px; font-size: 14px; }
    .card {
      background: #0d0d1f;
      border: 1px solid rgba(255,255,255,0.05);
      border-radius: 12px;
      padding: 20px 24px;
      margin-bottom: 20px;
    }
    .card h2 { font-size: 16px; margin: 0 0 4px; font-weight: 600; }
    .card p { color: rgba(255,255,255,0.5); font-size: 13px; margin: 0 0 16px; }
    .row { display: flex; gap: 12px; align-items: flex-end; flex-wrap: wrap; }
    .field { display: flex; flex-direction: column; gap: 4px; }
    .field label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; color: rgba(255,255,255,0.4); }
    .field input {
      background: #1a1a2e;
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 6px;
      color: #fff;
      padding: 8px 12px;
      font-size: 14px;
      width: 100px;
      font-family: inherit;
    }
    button.primary {
      background: var(--accent, #00D4FF);
      color: #000;
      border: none;
      border-radius: 6px;
      padding: 9px 18px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.15s;
    }
    button.primary:hover { background: #33e0ff; }
    button.primary:disabled { opacity: 0.5; cursor: not-allowed; }
    button.ghost {
      background: transparent;
      color: #ff5555;
      border: 1px solid rgba(255,85,85,0.3);
      border-radius: 4px;
      padding: 4px 10px;
      font-size: 12px;
      cursor: pointer;
      font-family: inherit;
    }
    button.ghost:hover { background: rgba(255,85,85,0.1); }

    .mint-result {
      background: rgba(0,212,255,0.08);
      border: 1px solid rgba(0,212,255,0.3);
      border-radius: 8px;
      padding: 16px;
      margin-top: 16px;
    }
    .code {
      font-family: 'SF Mono', 'Consolas', monospace;
      font-size: 22px;
      font-weight: 700;
      color: var(--accent, #00D4FF);
      letter-spacing: 2px;
      user-select: all;
    }
    .hint { font-size: 12px; color: rgba(255,255,255,0.5); margin-top: 6px; }
    .copy-btn {
      margin-left: 12px;
      background: transparent;
      color: var(--accent, #00D4FF);
      border: 1px solid rgba(0,212,255,0.3);
      border-radius: 4px;
      padding: 4px 10px;
      font-size: 12px;
      cursor: pointer;
      font-family: inherit;
      vertical-align: middle;
    }
    .copy-btn:hover { background: rgba(0,212,255,0.1); }

    table { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 13px; }
    th, td { text-align: left; padding: 8px 12px; border-bottom: 1px solid rgba(255,255,255,0.05); }
    th { color: rgba(255,255,255,0.4); text-transform: uppercase; font-size: 11px; letter-spacing: 0.5px; font-weight: 500; }
    td.id { font-family: 'SF Mono', monospace; color: #fff; }
    td.kind { color: rgba(255,255,255,0.6); }
    .empty { color: rgba(255,255,255,0.4); text-align: center; padding: 24px; font-size: 13px; }
    .error { color: #ff5555; margin-top: 8px; font-size: 13px; }

    .install-cmd {
      margin-top: 12px;
      background: #1a1a2e;
      border-radius: 6px;
      padding: 10px 14px;
      font-family: 'SF Mono', monospace;
      font-size: 12px;
      color: rgba(255,255,255,0.7);
      overflow-x: auto;
      white-space: nowrap;
    }
  `];constructor(){super(),this._credentials=[],this._minting=!1,this._justMinted=null,this._ttlMinutes=30,this._windowMinutes=60,this._maxUses=25}connectedCallback(){super.connectedCallback(),this._refresh(),this._refreshInterval=setInterval(()=>this._refresh(),1e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this._refreshInterval)}async _refresh(){try{this._credentials=await Me()}catch(e){}}async _mintToken(){this._minting=!0;try{const e=await Ae(this._ttlMinutes);this._justMinted={kind:"one_shot",code:e.token,expiresIn:e.expires_in_seconds},this._refresh()}finally{this._minting=!1}}async _mintFleet(){this._minting=!0;try{const e=await ze(this._windowMinutes,this._maxUses);this._justMinted={kind:"enrollment",code:e.key,expiresIn:e.expires_in_seconds,maxUses:e.max_uses},this._refresh()}finally{this._minting=!1}}async _revoke(e){confirm(`Revoke credential ${e}? Any pending install using this will fail.`)&&(await Fe(e),this._justMinted&&this._justMinted.code===e&&(this._justMinted=null),this._refresh())}async _copy(e){let t=!1;try{navigator.clipboard?.writeText&&window.isSecureContext&&(await navigator.clipboard.writeText(e),t=!0)}catch(e){}if(!t){const i=document.createElement("textarea");i.value=e,i.setAttribute("readonly",""),i.style.position="fixed",i.style.top="-1000px",document.body.appendChild(i),i.select();try{t=document.execCommand("copy")}catch(e){t=!1}document.body.removeChild(i)}this._copiedAt=t?Date.now():0,this._copiedCode=t?e:null,this.requestUpdate(),t&&setTimeout(()=>{this._copiedCode=null,this.requestUpdate()},1500)}_renderMintedCard(){if(!this._justMinted)return"";const e=this._justMinted,t=Math.round(e.expiresIn/60);return B`
      <div class="mint-result">
        <div style="margin-bottom:6px; font-size:12px; color: rgba(255,255,255,0.5); text-transform: uppercase; letter-spacing:0.5px;">
          ${"one_shot"===e.kind?"One-shot token":"Fleet enrollment key"} — valid ${t} min${"enrollment"===e.kind?`, ${e.maxUses} uses`:""}
        </div>
        <span class="code">${e.code}</span>
        <button class="copy-btn" @click=${()=>this._copy(e.code)}>${this._copiedCode===e.code?"Copied ✓":"Copy"}</button>
        <div class="hint">
          Paste into the installer. CLI equivalent:
        </div>
        <div class="install-cmd">mqtt-network-monitor-setup ${"one_shot"===e.kind?"--token":"--fleet-key"} ${e.code} --ha-host &lt;this-host&gt;</div>
      </div>
    `}_renderCredentialsTable(){if(!this._credentials||0===this._credentials.length)return B`<div class="empty">No active credentials.</div>`;const e=Date.now()/1e3;return B`
      <table>
        <thead>
          <tr>
            <th>Code</th>
            <th>Kind</th>
            <th>Expires</th>
            <th>Usage</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          ${this._credentials.map(t=>{const i=Math.max(0,Math.round((t.expires_at||0)-e)),s=Math.round(i/60),o="enrollment"===t.kind?`${t.used||0} / ${t.max_uses||0}`:t.consumed?"used":"fresh";return B`
              <tr>
                <td class="id">${t.id}</td>
                <td class="kind">${"enrollment"===t.kind?"fleet":"one-shot"}</td>
                <td>${s}m</td>
                <td>${o}</td>
                <td><button class="ghost" @click=${()=>this._revoke(t.id)}>Revoke</button></td>
              </tr>
            `})}
        </tbody>
      </table>
    `}render(){return B`
      <h1>Pairing</h1>
      <p class="subtitle">Generate credentials to pair monitor clients. Each client gets its own certificate during install — there are no shared broker passwords.</p>

      <div class="card">
        <h2>Add a device</h2>
        <p>Mint a one-shot token, then paste it into the installer on the target machine.</p>
        <div class="row">
          <div class="field">
            <label>Valid for</label>
            <input type="number" min="1" max="1440" .value=${this._ttlMinutes} @change=${e=>this._ttlMinutes=Number(e.target.value)||30}>
          </div>
          <div class="field">
            <label>minutes</label>
            <button class="primary" ?disabled=${this._minting} @click=${this._mintToken}>Generate token</button>
          </div>
        </div>
      </div>

      <div class="card">
        <h2>Fleet enrollment</h2>
        <p>Mint a multi-use key for automated/bulk install (GPO, SCCM, Ansible). Valid for a time-window; revoke when the rollout completes.</p>
        <div class="row">
          <div class="field">
            <label>Window</label>
            <input type="number" min="1" max="1440" .value=${this._windowMinutes} @change=${e=>this._windowMinutes=Number(e.target.value)||60}>
          </div>
          <div class="field">
            <label>minutes</label>
          </div>
          <div class="field">
            <label>Max uses</label>
            <input type="number" min="1" max="10000" .value=${this._maxUses} @change=${e=>this._maxUses=Number(e.target.value)||25}>
          </div>
          <div class="field">
            <label>&nbsp;</label>
            <button class="primary" ?disabled=${this._minting} @click=${this._mintFleet}>Generate enrollment key</button>
          </div>
        </div>
      </div>

      ${this._renderMintedCard()}

      <div class="card">
        <h2>Active credentials</h2>
        <p>Credentials expire automatically; revoke sooner if the rollout is done.</p>
        ${this._renderCredentialsTable()}
      </div>
    `}}customElements.define("pairing-view",In);class Ln extends le{static properties={currentView:{type:String},selectedDevice:{type:String},selectedGroup:{type:String}};static styles=[ce,n`
    :host {
      display: block;
      min-height: 100vh;
      background: #0a0a1a;
    }
    @media (max-width: 768px) {
      :host { padding-bottom: 64px; }
    }
    .overlay {
      position: fixed; top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(0, 0, 0, 0.6);
      z-index: 500;
      display: flex;
      justify-content: center;
      align-items: flex-start;
      padding: 40px 20px;
      overflow-y: auto;
    }
    .overlay-content {
      background: #0d0d1f;
      border-radius: 12px;
      border: 1px solid rgba(255,255,255,0.05);
      width: 100%;
      max-width: 1000px;
      max-height: calc(100vh - 80px);
      overflow-y: auto;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
    }
  `];constructor(){super(),this.currentView="dashboard",this.selectedDevice=null,this.selectedGroup=null}connectedCallback(){super.connectedCallback(),pe.connect(),Je().then(e=>{e?.custom_transforms&&fe(e.custom_transforms),e?.display_font&&this.style.setProperty("--font-display",e.display_font),e?.data_font&&this.style.setProperty("--font-data",e.data_font)}).catch(()=>{})}disconnectedCallback(){super.disconnectedCallback(),pe.disconnect()}render(){return B`
      <nav-bar
        .currentView=${this.currentView}
        @view-change=${this._onViewChange}
      ></nav-bar>
      ${this._renderView()}
      ${this.selectedDevice||this.selectedGroup?this._renderOverlay():""}
      <toast-notification></toast-notification>
    `}_renderView(){switch(this.currentView){case"topology":return B`<topology-view @device-select=${this._onDeviceSelect}></topology-view>`;case"settings":return B`<settings-view></settings-view>`;case"pairing":return B`<pairing-view></pairing-view>`;default:return B`<dashboard-view @device-select=${this._onDeviceSelect} @group-edit=${this._onGroupEdit}></dashboard-view>`}}_renderOverlay(){return B`
      <div class="overlay" @click=${this._onOverlayClick}>
        <div class="overlay-content" @click=${e=>e.stopPropagation()}>
          ${this.selectedGroup?B`<device-detail
                .groupId=${this.selectedGroup}
                @back=${()=>this.selectedGroup=null}
              ></device-detail>`:B`<device-detail
                .deviceId=${this.selectedDevice}
                @back=${()=>this.selectedDevice=null}
              ></device-detail>`}
        </div>
      </div>
    `}_onOverlayClick(){this.selectedDevice=null,this.selectedGroup=null}_onViewChange(e){this.currentView=e.detail.view,this.selectedDevice=null,this.selectedGroup=null}_onDeviceSelect(e){this.selectedDevice=e.detail.deviceId}_onGroupEdit(e){this.selectedGroup=e.detail.groupId}}customElements.define("network-monitor-app",Ln);
//# sourceMappingURL=bundle.js.map
