/*!
 * Ears Skin Editor v1.0.0 -- a Blockbench plugin
 * https://github.com/HoodedHacker32/blockbench-ears-skin-editor
 *
 * Bundles ears-common.js, the TeaVM build of the Ears mod's `common` module.
 *   Ears is (c) 2020-2026 Exa Skye and contributors, MIT licensed.
 *   Source: https://git.sleeping.town/exa.mods/Ears
 *   Mirror: https://github.com/exaskye/Ears
 *
 * This plugin is MIT licensed. See LICENSE and vendor/NOTICE.md.
 */
(function () {
"use strict";
// --- vendor: ears-common.js (TeaVM build of Ears common, MIT, Exa Skye) ---
var initCommon;
(function(){function op(){var a=pp;a^=a<<13;a^=a>>17;return pp=a^=a<<5}function Va(a,b){return a>b?1:a<b?-1:a===b?0:1}function bi(a,b){if(a===b)return!0;if(null!==b.$meta.item)return null!==a.$meta.item&&bi(a.$meta.item,b.$meta.item);a=a.$meta.supertypes;for(var c=0;c<a.length;c=c+1|0)if(bi(a[c],b))return!0;return!1}function Oa(a,b){b=Array(b);b.fill(null);return new jd(a,b)}function t(a,b){return new jd(a,b)}function Ib(a,b){return new jd(a,b)}function ob(a){return Ib(qg(),new Uint16Array(a))}function qp(a){var b=
new Uint16Array(a.length);b.set(a);return Ib(qg(),b)}function $a(a){return Ib(ci(),new Int8Array(a))}function di(a){var b=new Int8Array(a.length);b.set(a);return Ib(ci(),b)}function Md(a){return Ib(ei(),new Int16Array(a))}function rp(a){var b=new Int16Array(a.length);b.set(a);return Ib(ei(),b)}function ma(a){return Ib(rg(),new Int32Array(a))}function kd(a){var b=new Int32Array(a.length);b.set(a);return Ib(rg(),b)}function fi(a){var b=new Float32Array(a.length);b.set(a);return Ib(fe(),b)}function wk(a){var b=
a.$array;if(null===b){var c={};b="["+a.$meta.binaryName;c.$meta={item:a,supertypes:[m],primitive:!1,superclass:m,name:b,binaryName:b,enum:!1,simpleName:null,declaringClass:null,enclosingClass:null};c.classObject=null;c.$array=null;b=c;a.$array=c}return b}function ld(a,b){var c={$array:null,classObject:null,$meta:{supertypes:[],superclass:null}};c.$meta.primitive=!0;c.$meta.name=a;c.$meta.binaryName=b;c.$meta.enum=!1;c.$meta.item=null;c.$meta.simpleName=null;c.$meta.declaringClass=null;c.$meta.enclosingClass=
null;return c}function gi(){null===xk&&(xk=ld("boolean","Z"));return xk}function qg(){null===yk&&(yk=ld("char","C"));return yk}function ci(){null===zk&&(zk=ld("byte","B"));return zk}function ei(){null===Ak&&(Ak=ld("short","S"));return Ak}function rg(){null===Bk&&(Bk=ld("int","I"));return Bk}function ge(){null===Ck&&(Ck=ld("long","J"));return Ck}function fe(){null===Dk&&(Dk=ld("float","F"));return Dk}function hi(){null===Ek&&(Ek=ld("double","D"));return Ek}function y(a){throw Fk(a);}function Fk(a){var b=
a.$jsException;b||(b=Error("Java exception thrown"),"function"===typeof Error.captureStackTrace&&Error.captureStackTrace(b),b[sg]=a,a.$jsException=b,sp(b,a));return b}function sp(a,b){if("function"===typeof $rt_decodeStack&&a.stack)for(a=$rt_decodeStack(a.stack),Oa(jl_StackTraceElement,a.length);0<a.length;){a=a[0];vb(a.className);vb(a.methodName);vb(a.fileName);break}}function tp(a){function b(f){10===f?(a(c),c=""):65536>f?c+=String.fromCharCode(f):(f=f-65536|0,c+=String.fromCharCode((f>>10)+55296,
(f&1023)+56320))}var c="",d=0,e=0;return function(f){0===(f&128)?b(f):128===(f&192)?0<d&&(e<<=6,e|=f&63,0===--d&&b(e)):192===(f&224)?(e=f&31,d=1):224===(f&240)?(e=f&15,d=2):240===(f&248)&&(e=f&7,d=3)}}function md(a){for(var b=up,c=0;c<a.length;){var d=a[c++];d.$meta={};var e=d.$meta,f=a[c++];e.name=0!==f?f:null;null!==e.name&&(f=a[c++],0<=f&&(e.name=b[f]+e.name));e.binaryName="L"+e.name+";";f=a[c++];e.superclass=0!==f?f:null;e.supertypes=a[c++];e.superclass?(e.supertypes.push(e.superclass),d.prototype=
Object.create(e.superclass.prototype)):d.prototype={};f=a[c++];e.enum=0!==(f&8);e.flags=f;e.primitive=!1;e.item=null;d.prototype.constructor=d;d.classObject=null;e.accessLevel=a[c++];f=a[c++];if(0===f)e.simpleName=null,e.declaringClass=null,e.enclosingClass=null;else{var h=f[0];e.enclosingClass=0!==h?h:null;h=f[1];e.declaringClass=0!==h?h:null;f=f[2];e.simpleName=0!==f?f:null}e=a[c++];d.$clinit=0!==e?e:function(){};e=a[c++];if(0!==e)for(f=0;f<e.length;f+=2){h=e[f];var n=e[f+1];"string"===typeof h&&
(h=[h]);for(var k=0;k<h.length;++k)d.prototype[h[k]]=n}d.$array=null}}function l(a){return function(){return a(this)}}function q(a){return function(b){return a(this,b)}}function z(a){return function(b,c){return a(this,b,c)}}function x(a){return function(b,c,d){return a(this,b,c,d,d)}}function fa(a){return function(b,c,d,e){return a(this,b,c,d,e)}}function Q(a){return a.$clinit=function(){}}function ya(a){var b=a[sg];b||(b=vp(vb("(JavaScript) "+a.toString())),a[sg]=b,b.$jsException=a,sp(a,b));return b}
function ua(a,b){this.lo=a|0;this.hi=b|0}function Nd(a){return 0!==(a.hi&2147483648)}function r(a){if(0===a)return function(){};void 0===a&&(a=m);return function(){a.call(this)}}function vb(a){if(null===a)return null;for(var b=ob(a.length),c=b.data,d=0;d<a.length;d=d+1|0)c[d]=a.charCodeAt(d)&65535;return Xe(b)}function Pb(a){if(null===a)return null;a=a.$characters.data;for(var b="",c=0;c<a.length;c=c+1|0)b+=String.fromCharCode(a[c]);return b}function m(){this.$monitor=null;this.$id$=0}function wp(a){var b=
0;if(Ec()){a=za;b=a.pop();var c=a.pop();a=a.pop()}a:for(;;)switch(b){case 0:b=c=1;case 1:b:{var d=void 0,e=a,f=c;var h=0;Ec()&&(e=za,h=e.pop(),d=e.pop(),f=e.pop(),e=e.pop());c:for(;;)switch(h){case 0:null===e.$monitor&&Gk(e);null===e.$monitor.$owner&&(e.$monitor.$owner=nd());if(e.$monitor.$owner===nd()){d=e.$monitor;d.$count=d.$count+f|0;break b}h=1;case 1:cB(e,f);if(Aa())break c;break b;default:Fc()}za.push(e,f,d,h)}if(Aa())break a;return;default:Fc()}za.push(a,c,b)}function Gk(a){var b=new xp;yp(b);
a.$monitor=b}function cB(a,b){var c=za,d=nd();if(c.isResuming()){c.status=0;var e=c.attribute;if(e instanceof Error)throw e;return e}var f=function(){};f.$complete=function(h){c.attribute=h;tg(d);c.resume()};f.$error=function(h){c.attribute=Fk(h);tg(d);c.resume()};f=dB(f);return c.suspend(function(){try{var h=f;var n=nd();if(null===a.$monitor){Gk(a);tg(n);var k=a.$monitor;k.$count=k.$count+b|0;h.$complete(null)}else if(null===a.$monitor.$owner)a.$monitor.$owner=n,tg(n),k=a.$monitor,k.$count=k.$count+
b|0,h.$complete(null);else{var p=a.$monitor;null===p.$enteringThreads&&(p.$enteringThreads=[]);var u=p.$enteringThreads,w=new zp;Ap(w,n,a,b,h);u.push(w)}}catch(E){f.$error(Fk(E))}})}function Ye(a,b){if(Ze(a)||a.$monitor.$owner!==nd())y(Bp());else{var c=a.$monitor;c.$count=c.$count-b|0;0<c.$count||(c.$owner=null,null!==c.$enteringThreads&&c.$enteringThreads.length?(b=new Cp,b.$_00=a,eB(b,0)):Ze(a))}}function Ze(a){var b=a.$monitor;if(null===b)return 1;a:{b:if(null===b.$owner){if(null!==b.$enteringThreads){var c=
b.$enteringThreads;if(c.length)break b}if(null===b.$notifyListeners)break a;c=b.$notifyListeners;if(!c.length)break a}return 0}a.$monitor=null;return 1}function Od(a){return ec(a.constructor)}function Dp(a){return H().$append(Od(a).$getName()).$append(g[1]).$append(he(ii(a))).$toString()}function ii(a){if(!a.$id$){var b=op();a.$id$=b}return a.$id$}function M(){m.call(this);this.$negValue=this.$posValue=null}function Ep(){m.call(this);this.$out=this.$in=null;this.$outPosition=this.$inPosition=0}function Fp(a,
b,c){a.$in=b;a.$out=c}function Gp(){Hk.call(this);this.$movesStack=this.$moves=this.$texture=null;this.$emissive=0;this.$val$objects=null}function Hp(a,b){a.$val$objects=b;Wa();a.$texture=Wc;a.$moves=[];a.$movesStack=[];a.$emissive=0}function Ip(a,b,c,d,e,f,h,n,k){var p=d;var u=e;0<n.$grow&&(p+=2*n.$grow,u+=2*n.$grow,a.$push(),a.$translate(-n.$grow,-n.$grow,0));var w={type:"quad"};var E=a.$moves.slice(0);w.moves=E;var A=[];k&&(h=Ik(h));E=a.$texture;ji();var K=e;ji();O();ki(Jk,g[459],b,c,d,K,f,h,E);
var N=E.$width0;var R=E.$height0;E=b/N;e=c/R;b=(b+(f.$transpose?K:d)|0)/N;f.$transpose&&(K=d);c=(c+K|0)/R;f.$transpose&&(T(),h===lb?h=Gc:h===Gc&&(h=lb));T();h!==lb&&h!==$e&&(d=E,E=b,b=d);h!==Gc&&h!==$e&&(d=e,e=c,c=d);d=Jp.$get6();h=d.data;h[0].data[0]=b;h[0].data[1]=e;h[1].data[0]=E;h[1].data[1]=e;h[2].data[0]=E;h[2].data[1]=c;h[3].data[0]=b;h[3].data[1]=c;V();f===X?(f=h[3],h[3]=h[2],h[2]=h[1],h[1]=h[0],h[0]=f):f===li?(f=h[0],h[0]=h[1],h[1]=h[2],h[2]=h[3],h[3]=f):f===af&&(f=h[0],c=h[1],h[0]=h[2],
h[1]=h[3],h[2]=f,h[3]=c);f=d.data;c=f.length;for(d=0;d<c;){b=f[d];e=[];for(h=0;;){E=b.data;if(h>=E.length)break;E=E[h];e.push(E);h=h+1|0}A.push(e);d=d+1|0}w.uvs=A;w.width=p;w.height=u;w.back=!!k;k=Pb(a.$texture.$lowerName0);w.texture=k;k=!!a.$emissive;w.emissive=k;0<n.$grow&&a.$pop();a.$val$objects.push(w)}function ie(){Hc.call(this);this.$value=0}function Qb(){Qb=Q(ie);ec(rg())}function Kk(a){var b=new ie;mi(b,a);return b}function mi(a,b){Qb();a.$value=b}function he(a){Qb();var b;if(a){var c=(((32-
Lk(a)|0)+4|0)-1|0)/4|0;var d=ob(c);c=Jb(c-1|0,4);for(b=0;0<=c;){var e=d.data;var f=b+1|0;e[b]=bf(a>>>c&15,16);c=c-4|0;b=f}a=Xe(d)}else a=g[260];return a}function ni(a,b){var c;Qb();if(2<=b&&36>=b){if(null!==a&&!a.$isEmpty()){a:{var d=c=0;switch(a.$charAt(0)){case 43:d=1;break a;case 45:d=c=1}}var e=0;if(d==a.$length()){var f=new cf;ba(f);y(f)}for(;d<a.$length();){f=d+1|0;d=a.$charAt(d);W();d=Kp(d);0>d&&y(je(H().$append(g[2]).$append(a).$toString()));d>=b&&y(je(H().$append(g[3]).$append1(b).$append(g[4]).$append(a).$toString()));
e=Jb(b,e)+d|0;if(0>e){if(f==a.$length()&&-2147483648==e&&c)return-2147483648;y(je(H().$append(g[5]).$append(a).$toString()))}d=f}c&&(e=-e|0);return e}y(je(g[6]))}y(je(H().$append(g[7]).$append1(b).$toString()))}function Lp(a){Qb();return ni(a,10)}function wb(a){Qb();if(-128<=a&&127>=a){var b;Qb();a:if(null===ug)for(ug=Oa(ie,256),b=0;;){if(b>=ug.data.length)break a;ug.data[b]=Kk(b-128|0);b=b+1|0}return ug.data[a+128|0]}return Kk(a)}function Lk(a){var b;Qb();if(!a)return 32;var c=0;(b=a>>>16)?c=16:
b=a;(a=b>>>8)?c|=8:a=b;(b=a>>>4)?c|=4:b=a;(a=b>>>2)?c|=2:a=b;a>>>1&&(c|=1);return(32-c|0)-1|0}function oi(a){var b;Qb();if(!a)return 32;var c=0;(b=a<<16)?c=16:b=a;(a=b<<8)?c|=8:a=b;(b=a<<4)?c|=4:b=a;(a=b<<2)?c|=2:a=b;a<<1&&(c|=1);return(32-c|0)-1|0}function vg(){vg=Q(Mp);Np=kd([1,10,100,1E3,1E4,1E5,1E6,1E7,1E8,1E9]);Op=Mk([F(1),F(10),F(100),F(1E3),F(1E4),F(1E5),F(1E6),F(1E7),F(1E8),F(1E9),Fa(1410065408,2),Fa(1215752192,23),Fa(3567587328,232),Fa(1316134912,2328),Fa(276447232,23283),Fa(2764472320,232830),
Fa(1874919424,2328306),Fa(1569325056,23283064),Fa(2808348672,232830643)]);pi=Mk([F(1),F(10),F(100),F(1E4),F(1E8),Fa(1874919424,2328306)]);Pp=new Qp;Rp=new Sp}function va(){m.call(this);this.$next=null;this.$isSecondPassVisited=0;this.$index=null;this.$type=0}function wg(){wg=Q(va);df=1}function ta(a){wg();var b=new ie;var c=df;df=c+1|0;mi(b,c);a.$index=b.$toString()}function Nk(a,b){wg();var c=new ie;var d=df;df=d+1|0;mi(c,d);a.$index=c.$toString();a.$next=b}function xg(a,b,c,d){var e;for(e=d.$getRightBound();;){if(b>
e)return-1;if(0<=a.$matches(b,c,d))break;b=b+1|0}return b}function yg(a,b,c,d,e){for(;;){if(c<b)return-1;if(0<=a.$matches(c,d,e))break;c=c+-1|0}return c}function Tp(a){a.$isSecondPassVisited=1;if(null!==a.$next)if(a.$next.$isSecondPassVisited)a.$next instanceof ef&&a.$next.$fSet.$isBackReferenced&&(a.$next=a.$next.$next);else{var b=a.$next.$processBackRefReplacement();null!==b&&(a.$next.$isSecondPassVisited=1,a.$next=b);a.$next.$processSecondPass()}}function Ka(){va.call(this);this.$fSet=this.$children=
null;this.$groupIndex=0}function Rb(a,b,c){ta(a);a.$children=b;a.$fSet=c;a.$groupIndex=c.$getGroupIndex()}function ef(){Ka.call(this);this.$kid=null}function Ok(a,b,c){ta(a);a.$kid=b;a.$fSet=c;a.$groupIndex=c.$getGroupIndex()}function Pk(){m.call(this);this.$timeSliceStart=this.$id=ia;this.$name0=this.$finishedLock=null;this.$alive=0;this.$target=null}function ff(){ff=Q(Pk);var a=g[12],b=new Pk;Up(b,a);zg=fB=b;Qk=1;new Vp}function Up(a,b){ff();Wp(a,null,b)}function Wp(a,b,c){ff();var d=new m;a.$finishedLock=
d;a.$alive=1;a.$name0=c;a.$target=b;b=Qk;Qk=b+1|0;a.$id=F(b)}function tg(a){ff();zg!==a&&(zg=a);zg.$timeSliceStart=Ic((new Date).getTime())}function nd(){ff();return zg}function Xp(a){return fc().$add0(97,122).$add0(65,90)}function Yp(a,b){Ok(a,b.$kid,b.$fSet)}function Zp(a){return fc().$add0(97,122).$add0(65,90).$add0(48,57).$add(95)}function Rk(){m.call(this);this.$dyn_tree=null;this.$max_code=0;this.$stat_desc=null}function qc(){qc=Q(Rk);Sk=kd([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,
5,5,5,0]);qi=kd([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13]);$p=kd([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7]);Tk=di([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]);Uk=di([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,
13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,
23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,
28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29]);Vk=di([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,
22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28]);aq=kd([0,1,2,3,4,5,6,7,8,10,12,14,16,20,
24,28,32,40,48,56,64,80,96,112,128,160,192,224,0]);bq=kd([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576])}function Wk(){var a=new Rk;qc();return a}function cq(a){qc();return 256>a?Uk.data[a]:Uk.data[256+(a>>>7)|0]}function dq(a,b){var c,d;var e=a.$dyn_tree;var f=a.$stat_desc.$static_tree;var h=a.$stat_desc.$extra_bits;var n=a.$stat_desc.$extra_base;var k=a.$stat_desc.$max_length;for(d=c=0;15>=d;)b.$bl_count.data[d]=0,d=d+1|0;e=e.data;
e[(2*b.$heap.data[b.$heap_max]|0)+1|0]=0;for(d=b.$heap_max+1|0;573>d;){var p=b.$heap.data[d];var u=2*p|0;var w=u+1|0;var E=e[(2*e[w]|0)+1|0]+1|0;E>k&&(c=c+1|0,E=k);e[w]=E<<16>>16;if(p<=a.$max_code){var A=b.$bl_count.data;A[E]=(A[E]+1|0)<<16>>16;var K=0;p>=n&&(K=h.data[p-n|0]);p=e[u];b.$opt_len=b.$opt_len+Jb(p,E+K|0)|0;null!==f&&(A=f.data,b.$static_len=b.$static_len+Jb(p,A[w]+K|0)|0)}d=d+1|0}if(c){for(;;){for(w=k-1|0;!b.$bl_count.data[w];)w=w+-1|0;A=b.$bl_count.data;A[w]=(A[w]-1|0)<<16>>16;A=b.$bl_count.data;
w=w+1|0;A[w]=(A[w]+2|0)<<16>>16;A=b.$bl_count.data;A[k]=(A[k]-1|0)<<16>>16;c=c+-2|0;if(0>=c)break}for(;k;){for(p=b.$bl_count.data[k];p;)A=b.$heap.data,d=d+-1|0,f=A[d],f>a.$max_code||(w=2*f|0,E=w+1|0,e[E]!=k&&(b.$opt_len=ka(qa(F(b.$opt_len),wa(gf(F(k),F(e[E])),F(e[w])))),e[E]=k<<16>>16),p=p+-1|0);k=k+-1|0}}}function ri(a,b){var c;var d=a.$dyn_tree;var e=a.$stat_desc.$static_tree;var f=a.$stat_desc.$elems;var h=-1;b.$heap_len=0;b.$heap_max=573;for(c=0;c<f;){var n=d.data;var k=2*c|0;n[k]?(n=b.$heap.data,
k=b.$heap_len+1|0,b.$heap_len=k,n[k]=c,b.$depth.data[c]=0,h=c):n[k+1|0]=0;c=c+1|0}for(;2>b.$heap_len;){n=b.$heap;k=b.$heap_len+1|0;b.$heap_len=k;c=2<=h?0:h=h+1|0;var p=d.data;n.data[k]=c;k=2*c|0;p[k]=1;b.$depth.data[c]=0;b.$opt_len=b.$opt_len-1|0;null!==e&&(n=e.data,b.$static_len=b.$static_len-n[k+1|0]|0)}a.$max_code=h;for(c=b.$heap_len/2|0;1<=c;)si(b,d,c),c=c+-1|0;for(;;){e=d.data;var u=b.$heap.data[1];n=p=b.$heap.data;c=b.$heap_len;b.$heap_len=c-1|0;p[1]=n[c];si(b,d,1);p=b.$heap.data[1];n=b.$heap.data;
k=b.$heap_max-1|0;b.$heap_max=k;n[k]=u;n=b.$heap.data;k=b.$heap_max-1|0;b.$heap_max=k;n[k]=p;k=2*f|0;c=2*u|0;n=e[c];var w=2*p|0;e[k]=(n+e[w]|0)<<16>>16;b.$depth.data[f]=(pb(b.$depth.data[u],b.$depth.data[p])+1|0)<<24>>24;k=c+1|0;c=w+1|0;u=f<<16>>16;e[c]=u;e[k]=u;n=b.$heap.data;k=f+1|0;n[1]=f;si(b,d,1);if(2>b.$heap_len)break;f=k}p=b.$heap.data;k=b.$heap_max-1|0;b.$heap_max=k;p[k]=b.$heap.data[1];dq(a,b);a=h;f=b.$bl_count;b=b.$next_code;qc();b=b.data;h=0;b[0]=0;for(k=1;15>=k;)h=(h+f.data[k-1|0]|0)<<
1<<16>>16,b[k]=h,k=k+1|0;for(f=0;f<=a;){h=d.data;k=2*f|0;if(n=h[k+1|0]){c=b[n];b[n]=(c+1|0)<<16>>16;qc();for(e=0;!(e|=c&1,c>>>=1,e<<=1,n=n+-1|0,0>=n););h[k]=e>>>1<<16>>16}f=f+1|0}}function Pa(){va.call(this);this.$charCount=0}function eq(a,b){Nk(a,b);a.$charCount=1;a.$setType(1)}function Jc(a){ta(a);a.$charCount=1}function fq(){Pa.call(this);this.$string=null}function gq(a,b){Jc(a);a.$string=b.$toString();a.$charCount=b.$length()}function hq(){null===Xk&&(Xk={value:"en_GB"});return Xk}function od(){m.call(this);
this.$cause=this.$message=null;this.$writableStackTrace=this.$suppressionEnabled=0;this.$stackTrace=null}function ba(a){a.$suppressionEnabled=1;a.$writableStackTrace=1;a.$fillInStackTrace()}function Qa(a,b){a.$suppressionEnabled=1;a.$writableStackTrace=1;a.$fillInStackTrace();a.$message=b}function Ag(a,b){a.$suppressionEnabled=1;a.$writableStackTrace=1;a.$fillInStackTrace();a.$cause=b}function vp(a){var b=new Ha;Qa(b,a);return b}function Sb(){var a=new ke;ba(a);return a}function rc(a){var b=new ke;
Qa(b,a);return b}function ti(){var a=new iq;ba(a);return a}function Yk(){Ha.call(this);this.$key=this.$className=null}function jq(a,b,c,d){Qa(a,b);a.$className=c;a.$key=d}function hf(){Ka.call(this);this.$consCounter=this.$referencedGroup=0}function jf(a,b,c){ta(a);a.$referencedGroup=b;a.$consCounter=c}function kq(){hf.call(this);this.$groupIndex0=0}function Zk(){m.call(this);this.$name1=null}function ui(){ui=Q(Zk);lq=mq(g[19]);mq(g[20])}function mq(a){var b=new Zk;ui();b.$name1=a;return b}function $k(){M.call(this);
this.$containsAllSurrogates=this.$mayContainSupplCodepoints0=this.$category=0}function Ba(a,b){var c=new $k;nq(c,a,b);return c}function nq(a,b,c){a.$mayContainSupplCodepoints0=c;a.$category=b}function oq(a,b,c,d){a.$containsAllSurrogates=d;a.$mayContainSupplCodepoints0=c;a.$category=b}function pd(){va.call(this);this.$innerSet=null}function xb(a,b,c,d){Nk(a,c);a.$innerSet=b;a.$setType(d)}function Tb(){va.call(this);this.$groupIndex1=this.$isBackReferenced=0}function Pd(){Pd=Q(Tb);var a=new pq;ta(a);
kf=a}function Xc(a,b){Pd();ta(a);a.$groupIndex1=b}function al(){le.call(this);this.$buf=null;this.$count0=0}function vi(){var a=new al;qq(a);return a}function qq(a){bl(a,32)}function bl(a,b){a.$buf=$a(b)}function rq(a,b){a.$buf.data.length<b&&(b=pb(b,(3*a.$buf.data.length|0)/2|0),a.$buf=wi(a.$buf,b))}function sq(){Ka.call(this);this.$surrChars=null;this.$alt=0}function tq(a,b){ta(a);a.$surrChars=b.$getInstance();a.$alt=b.$alt0}function gB(a,b){var c=0;if(Ec()){a=za;c=a.pop();var d=a.pop();var e=a.pop();
var f=a.pop();var h=a.pop();var n=a.pop();var k=a.pop();var p=a.pop();b=a.pop();a=a.pop()}a:for(;;)switch(c){case 0:O();me(Jk,g[28],a,b);p=b.$isSlim();Yc?Ca(na)?(k=b,h=new uq,h.$delegate=k,k=h):k=b:k=b;b:if(Yc&&Ca(vq))for(n=wq().data,h=n.length,f=0;;){if(f>=h)break b;e=n[f];k.$push();k.$anchorTo(e);k.$renderDebugDot(1,1,1,1);k.$push();k.$translate(xq(e,p),0,0);k.$renderDebugDot(1,0,0,1);k.$pop();k.$push();k.$translate(0,-e.$ySize|0,0);k.$renderDebugDot(0,1,0,1);k.$pop();k.$push();k.$translate(0,0,
e.$zSize);k.$renderDebugDot(0,0,1,1);k.$pop();k.$pop();f=f+1|0}if(null!==a&&a.$enabled||k.$needsSecondaryLayersDrawn()){k.$setUp();d=0;if(4>d){h=0;c=1;continue a}Wa();k.$bind(Wc);k.$tearDown()}return;case 1:yq(a,k,d,h);if(Aa())break a;if(null!==a&&a.$emissive0&&2>d){k.$setEmissive(1);h=1;c=2;continue a}d=d+1|0;if(4<=d){Wa();k.$bind(Wc);k.$tearDown();return}h=0;continue a;case 2:yq(a,k,d,h);if(Aa())break a;k.$setEmissive(0);d=d+1|0;if(4<=d){Wa();k.$bind(Wc);k.$tearDown();return}h=0;c=1;continue a;
default:Fc()}za.push(a,b,p,k,n,h,f,e,d,c)}function yq(a,b,c,d){var e=0;if(Ec()){a=za;e=a.pop();var f=a.pop();var h=a.pop();var n=a.pop();var k=a.pop();var p=a.pop();var u=a.pop();var w=a.pop();var E=a.pop();var A=a.pop();var K=a.pop();var N=a.pop();var R=a.pop();var P=a.pop();var Y=a.pop();var L=a.pop();var La=a.pop();var qb=a.pop();var yb=a.pop();var ab=a.pop();var Kb=a.pop();var Ub=a.pop();var rb=a.pop();var Lb=a.pop();var sc=a.pop();var hb=a.pop();var ca=a.pop();var bb=a.pop();var ib=a.pop();var ha=
a.pop();var Ia=a.pop();var gc=a.pop();var S=a.pop();var Mb=a.pop();var Ua=a.pop();var cb=a.pop();var jb=a.pop();var tc=a.pop();var kb=a.pop();var sb=a.pop();var Qd=a.pop();var uc=a.pop();var Cb=a.pop();var G=a.pop();var sa=a.pop();var Ga=a.pop();var vc=a.pop();var v=a.pop();var qd=a.pop();var Kc=a.pop();d=a.pop();c=a.pop();b=a.pop();a=a.pop()}a:for(;;)switch(e){case 0:Kc=b.$isSlim();qd=b.$getLimbSwing();d?(Wa(),v=xi):(Wa(),v=Wc);b.$bind(v);d&&(b.$push(),ra(),b.$anchorTo(Ra),wc(b,0,0,8,8,8,0),b.$pop(),
b.$push(),b.$anchorTo(Rd),wc(b,16,16,8,12,4,0),b.$pop(),b.$push(),b.$anchorTo(lf),wc(b,32,48,Kc?3:4,12,4,0),b.$pop(),b.$push(),b.$anchorTo(mf),wc(b,40,16,Kc?3:4,12,4,0),b.$pop(),b.$push(),b.$anchorTo(Bg),wc(b,16,48,4,12,4,0),b.$pop(),b.$push(),b.$anchorTo(Cg),wc(b,0,16,4,12,4,0),b.$pop());if(b.$needsSecondaryLayersDrawn()||d)d&&(b.$push(),ra(),b.$anchorTo(Ra),b.$translate(0,1,0),wc(b,32,0,8,8,8,.5),b.$pop()),b.$push(),ra(),b.$anchorTo(Rd),b.$translate(0,.5,0),wc(b,16,32,8,12,4,.25),b.$pop(),b.$push(),
b.$anchorTo(lf),b.$translate(0,.5,0),wc(b,48,48,Kc?3:4,12,4,.25),b.$pop(),b.$push(),b.$anchorTo(mf),b.$translate(0,.5,0),wc(b,40,32,Kc?3:4,12,4,.25),b.$pop(),b.$push(),b.$anchorTo(Bg),b.$translate(0,.5,0),wc(b,0,48,4,12,4,.25),b.$pop(),b.$push(),b.$anchorTo(Cg),b.$translate(0,.5,0),wc(b,0,32,4,12,4,.25),b.$pop();if(null!==a&&a.$enabled){vc=Va(c,1);!vc&&b instanceof zq&&b.$beginTranslucent();d?(Wa(),v=xi):(Wa(),v=Wc);b.$bind(v);if(!c){Ga=a.$earMode;sa=a.$earAnchor;Zc();if(Ga!==$c){Z();v=cl;e=2;continue a}Ga!==
Dg&&Ga!==ne?Ga===Eg?(b.$push(),ra(),b.$anchorTo(Ra),db(),sa===mb?b.$translate(0,0,4):sa===Nb&&b.$translate(0,0,8),b.$translate(-8,-8,0),V(),v=I,T(),G=D,aa(),b.$renderFront(24,0,8,8,v,G,C),b.$renderBack(56,28,8,8,X,D,C),b.$translate(16,0,0),b.$renderFront(32,0,8,8,I,D,C),b.$renderBack(56,36,8,8,X,D,C),b.$pop()):Ga===nf?(b.$push(),ra(),b.$anchorTo(Ra),b.$rotate(90,0,1,0),b.$translate(-16,-8,0),V(),v=I,T(),G=D,aa(),b.$renderFront(24,0,8,8,v,G,C),b.$renderBack(56,28,8,8,X,D,C),b.$rotate(180,0,1,0),b.$translate(-8,
0,-8),b.$renderFront(32,0,8,8,I,D,C),b.$renderBack(56,36,8,8,X,D,C),b.$pop()):Ga===Fg?(b.$push(),ra(),b.$anchorTo(Ra),b.$rotate(90,0,1,0),b.$translate(-8,-7,0),b.$rotate(-30,1,0,0),b.$translate(0,0,0),V(),v=I,T(),G=D,aa(),b.$renderFront(24,0,8,8,v,G,C),b.$renderBack(56,28,8,8,X,D,C),b.$pop(),b.$push(),b.$anchorTo(Ra),b.$rotate(-90,0,1,0),b.$translate(0,-7,-8),b.$rotate(-30,1,0,0),b.$translate(0,0,0),b.$renderFront(32,0,8,8,I,D,C),b.$renderBack(56,36,8,8,X,D,C),b.$pop()):Ga===Gg?(b.$push(),ra(),b.$anchorTo(Ra),
db(),sa===mb?b.$translate(0,0,4):sa===Nb&&b.$translate(0,0,8),b.$translate(4,-16,0),b.$push(),b.$rotate(45,0,1,0),b.$translate(-4,0,0),V(),v=I,T(),G=D,aa(),b.$renderFront(24,0,8,8,v,G,C),b.$renderBack(56,28,8,8,X,D,C),b.$pop(),b.$push(),b.$rotate(-45,0,1,0),b.$translate(-4,0,0),b.$renderFront(32,0,8,8,I,D,C),b.$renderBack(56,36,8,8,X,D,C),b.$pop(),b.$pop()):Ga===Hg?(b.$push(),ra(),b.$anchorTo(Ra),b.$rotate(90,0,1,0),db(),sa===Nb?b.$translate(-16,-8,0):sa===mb?b.$translate(-8,-16,0):sa===Ig&&b.$translate(0,
-8,0),V(),v=I,T(),G=D,aa(),b.$renderFront(24,0,8,8,v,G,C),b.$renderBack(56,28,8,8,X,D,C),b.$rotate(180,0,1,0),b.$translate(-8,0,-8),b.$renderFront(32,0,8,8,I,D,C),b.$renderBack(56,36,8,8,X,D,C),b.$pop()):Ga===Jg?(b.$push(),ra(),b.$anchorTo(Ra),b.$translate(0,-8,0),db(),sa===mb?b.$translate(0,0,4):sa===Nb&&b.$translate(0,0,8),Cb=b.$getCapeX()-b.$getX(),uc=b.$getCapeZ()-b.$getZ(),sb=Qd=b.$getBodyYaw(),kb=Math.sin(3.141592653589793*sb/180),tc=-Math.cos(3.141592653589793*sb/180),jb=25*(Cb*kb+uc*tc),80<
jb&&(jb=80),-80>jb&&(jb=-80),cb=-6-jb,b.$rotate(cb/3,1,0,0),b.$translate(0,-4,0),V(),v=X,T(),G=D,aa(),b.$renderFront(24,0,8,4,v,G,C),b.$renderBack(56,40,8,4,I,D,C),b.$rotate(cb,1,0,0),b.$translate(0,-4,0),b.$renderFront(28,0,8,4,X,D,C),b.$renderBack(56,36,8,4,I,D,C),b.$rotate(cb/2,1,0,0),b.$translate(0,-4,0),b.$renderFront(32,0,8,4,X,D,C),b.$renderBack(56,32,8,4,I,D,C),b.$rotate(cb,1,0,0),b.$translate(0,-4,0),b.$renderFront(36,0,8,4,X,D,C),b.$renderBack(56,28,8,4,I,D,C),b.$pop()):Ga===Kg&&(b.$push(),
ra(),b.$anchorTo(Ra),db(),sa===mb?b.$translate(0,0,4):sa===Nb&&b.$translate(0,0,8),b.$translate(4,-24,0),b.$push(),b.$rotate(45,0,1,0),b.$translate(-4,0,0),V(),v=X,T(),G=D,aa(),b.$renderFront(24,0,8,16,v,G,C),b.$renderBack(56,28,8,16,I,D,C),b.$pop(),b.$push(),b.$rotate(-45,0,1,0),b.$translate(-4,0,0),b.$renderFront(24,0,8,16,X,D,C),b.$renderBack(56,28,8,16,I,D,C),b.$pop(),b.$pop()):(b.$push(),ra(),b.$anchorTo(Ra),db(),sa===mb?b.$translate(0,0,4):sa===Nb&&b.$translate(0,0,8),b.$push(),b.$translate(-4,
-16,0),V(),v=I,T(),G=D,aa(),b.$renderFront(24,0,16,8,v,G,C),b.$renderBack(56,28,16,8,X,D,C),b.$pop(),Ga===ne&&(b.$translate(-4,-8,0),b.$renderFront(36,16,4,8,X,D,C),b.$renderBack(12,16,4,8,X,D,C),b.$translate(12,0,0),b.$renderFront(36,32,4,8,X,D,C),b.$renderBack(12,32,4,8,X,D,C)),b.$pop());Ua=a.$tailMode;ad();if(Ua!==rd){Z();v=yi;e=10;continue a}Mb=a.$claws;S=a.$horn;if(Mb){tb();v=oe;e=11;continue a}if(S){Z();v=pe;e=12;continue a}gc=a.$snoutOffset;Ia=a.$snoutWidth;ha=a.$snoutHeight;ib=a.$snoutDepth;
if(0<Ia&&0<ha&&0<ib){Z();v=Sd;e=18;continue a}}bb=a.$chestSize;if(0<bb){tb();v=Lc;e=1;continue a}if(!c){Z();v=xc;e=3;continue a}if(!d&&!c&&a.$capeEnabled){Z();v=Vb;e=7;continue a}}return;case 1:b:{c:{var da=qe(b,v);if(Aa())break a;if(ca=da)if(Wa(),!b.$canBind(of))break c;d:{if(c){if(vc)break d;if(!b.$isJacketEnabled())break d}Z();v=zi;e=4;continue a}if(2==c)break b;if(3==c&&(Wa(),v=Ai,b.$canBind(v)))break b}if(!c){Z();v=xc;e=3;continue a}if(!d&&!c&&a.$capeEnabled){Z();v=Vb;e=7;continue a}return}v=
Lc;e=8;continue a;case 2:da=Mc(b,v);if(Aa())break a;(ca=da)&&(Ga=$c);Ga!==Dg&&Ga!==ne?Ga===Eg?(b.$push(),ra(),b.$anchorTo(Ra),db(),sa===mb?b.$translate(0,0,4):sa===Nb&&b.$translate(0,0,8),b.$translate(-8,-8,0),V(),v=I,T(),G=D,aa(),b.$renderFront(24,0,8,8,v,G,C),b.$renderBack(56,28,8,8,X,D,C),b.$translate(16,0,0),b.$renderFront(32,0,8,8,I,D,C),b.$renderBack(56,36,8,8,X,D,C),b.$pop()):Ga===nf?(b.$push(),ra(),b.$anchorTo(Ra),b.$rotate(90,0,1,0),b.$translate(-16,-8,0),V(),v=I,T(),G=D,aa(),b.$renderFront(24,
0,8,8,v,G,C),b.$renderBack(56,28,8,8,X,D,C),b.$rotate(180,0,1,0),b.$translate(-8,0,-8),b.$renderFront(32,0,8,8,I,D,C),b.$renderBack(56,36,8,8,X,D,C),b.$pop()):Ga===Fg?(b.$push(),ra(),b.$anchorTo(Ra),b.$rotate(90,0,1,0),b.$translate(-8,-7,0),b.$rotate(-30,1,0,0),b.$translate(0,0,0),V(),v=I,T(),G=D,aa(),b.$renderFront(24,0,8,8,v,G,C),b.$renderBack(56,28,8,8,X,D,C),b.$pop(),b.$push(),b.$anchorTo(Ra),b.$rotate(-90,0,1,0),b.$translate(0,-7,-8),b.$rotate(-30,1,0,0),b.$translate(0,0,0),b.$renderFront(32,
0,8,8,I,D,C),b.$renderBack(56,36,8,8,X,D,C),b.$pop()):Ga===Gg?(b.$push(),ra(),b.$anchorTo(Ra),db(),sa===mb?b.$translate(0,0,4):sa===Nb&&b.$translate(0,0,8),b.$translate(4,-16,0),b.$push(),b.$rotate(45,0,1,0),b.$translate(-4,0,0),V(),v=I,T(),G=D,aa(),b.$renderFront(24,0,8,8,v,G,C),b.$renderBack(56,28,8,8,X,D,C),b.$pop(),b.$push(),b.$rotate(-45,0,1,0),b.$translate(-4,0,0),b.$renderFront(32,0,8,8,I,D,C),b.$renderBack(56,36,8,8,X,D,C),b.$pop(),b.$pop()):Ga===Hg?(b.$push(),ra(),b.$anchorTo(Ra),b.$rotate(90,
0,1,0),db(),sa===Nb?b.$translate(-16,-8,0):sa===mb?b.$translate(-8,-16,0):sa===Ig&&b.$translate(0,-8,0),V(),v=I,T(),G=D,aa(),b.$renderFront(24,0,8,8,v,G,C),b.$renderBack(56,28,8,8,X,D,C),b.$rotate(180,0,1,0),b.$translate(-8,0,-8),b.$renderFront(32,0,8,8,I,D,C),b.$renderBack(56,36,8,8,X,D,C),b.$pop()):Ga===Jg?(b.$push(),ra(),b.$anchorTo(Ra),b.$translate(0,-8,0),db(),sa===mb?b.$translate(0,0,4):sa===Nb&&b.$translate(0,0,8),Cb=b.$getCapeX()-b.$getX(),uc=b.$getCapeZ()-b.$getZ(),sb=Qd=b.$getBodyYaw(),
kb=Math.sin(3.141592653589793*sb/180),tc=-Math.cos(3.141592653589793*sb/180),jb=25*(Cb*kb+uc*tc),80<jb&&(jb=80),-80>jb&&(jb=-80),cb=-6-jb,b.$rotate(cb/3,1,0,0),b.$translate(0,-4,0),V(),v=X,T(),G=D,aa(),b.$renderFront(24,0,8,4,v,G,C),b.$renderBack(56,40,8,4,I,D,C),b.$rotate(cb,1,0,0),b.$translate(0,-4,0),b.$renderFront(28,0,8,4,X,D,C),b.$renderBack(56,36,8,4,I,D,C),b.$rotate(cb/2,1,0,0),b.$translate(0,-4,0),b.$renderFront(32,0,8,4,X,D,C),b.$renderBack(56,32,8,4,I,D,C),b.$rotate(cb,1,0,0),b.$translate(0,
-4,0),b.$renderFront(36,0,8,4,X,D,C),b.$renderBack(56,28,8,4,I,D,C),b.$pop()):Ga===Kg&&(b.$push(),ra(),b.$anchorTo(Ra),db(),sa===mb?b.$translate(0,0,4):sa===Nb&&b.$translate(0,0,8),b.$translate(4,-24,0),b.$push(),b.$rotate(45,0,1,0),b.$translate(-4,0,0),V(),v=X,T(),G=D,aa(),b.$renderFront(24,0,8,16,v,G,C),b.$renderBack(56,28,8,16,I,D,C),b.$pop(),b.$push(),b.$rotate(-45,0,1,0),b.$translate(-4,0,0),b.$renderFront(24,0,8,16,X,D,C),b.$renderBack(56,28,8,16,I,D,C),b.$pop(),b.$pop()):(b.$push(),ra(),b.$anchorTo(Ra),
db(),sa===mb?b.$translate(0,0,4):sa===Nb&&b.$translate(0,0,8),b.$push(),b.$translate(-4,-16,0),V(),v=I,T(),G=D,aa(),b.$renderFront(24,0,16,8,v,G,C),b.$renderBack(56,28,16,8,X,D,C),b.$pop(),Ga===ne&&(b.$translate(-4,-8,0),b.$renderFront(36,16,4,8,X,D,C),b.$renderBack(12,16,4,8,X,D,C),b.$translate(12,0,0),b.$renderFront(36,32,4,8,X,D,C),b.$renderBack(12,32,4,8,X,D,C)),b.$pop());Ua=a.$tailMode;ad();if(Ua!==rd){Z();v=yi;e=10;continue a}Mb=a.$claws;S=a.$horn;if(Mb){tb();v=oe;e=11;continue a}if(S){Z();
v=pe;e=12;continue a}gc=a.$snoutOffset;Ia=a.$snoutWidth;ha=a.$snoutHeight;ib=a.$snoutDepth;if(0<Ia&&0<ha&&0<ib){Z();v=Sd;e=18;continue a}bb=a.$chestSize;if(0<bb){tb();v=Lc;e=1;continue a}if(!c){Z();v=xc;e=3;continue a}if(!d&&!c&&a.$capeEnabled){Z();v=Vb;e=7;continue a}return;case 3:da=Mc(b,v);if(Aa())break a;ca=da;if(!ca&&(hb=a.$wingMode,bd(),hb!==Nc)){tb();v=Lg;e=5;continue a}if(!d&&!c&&a.$capeEnabled){Z();v=Vb;e=7;continue a}return;case 4:da=Mc(b,v);if(Aa())break a;ca=da;ca||(b.$push(),ra(),b.$anchorTo(Rd),
b.$translate(0,-10,0),b.$rotate(45*-bb,1,0,0),ca=Va(c,2),ca?3==c&&(Wa(),b.$bind(Ai)):(Wa(),b.$bind(of)),c?vc?ca&&3!=c||(b.$push(),b.$translate(0,1,-1),V(),v=I,T(),G=D,aa(),b.$renderFront(20,24,8,3,v,G,pf),b.$pop()):(b.$push(),b.$translate(4,2,0),b.$scale(1.0625,1.125,1),b.$translate(-4,-2,0),b.$translate(0,0,-.25),V(),v=I,T(),G=D,aa(),b.$renderDoubleSided(0,48,4,4,v,G,C),b.$translate(4,0,0),b.$renderDoubleSided(12,48,4,4,I,D,C),b.$pop()):(V(),v=I,T(),G=D,aa(),b.$renderDoubleSided(20,22,8,4,v,G,C)),
b.$push(),b.$translate(0,4,0),b.$rotate(90,1,0,0),c?vc?ca&&3!=c||(b.$push(),b.$translate(0,0,-1),V(),v=I,T(),G=D,aa(),b.$renderFront(20,25,8,3,v,G,pf),b.$pop()):(b.$push(),b.$translate(0,0,-.25),V(),v=I,T(),G=D,aa(),b.$renderDoubleSided(28,48,8,4,v,G,Mg),b.$pop()):(V(),v=I,T(),G=D,aa(),b.$renderDoubleSided(56,44,8,4,v,G,C)),b.$pop(),b.$push(),b.$rotate(90,0,1,0),b.$translate(-4,0,.009999999776482582),c?vc?ca&&3!=c||(b.$push(),b.$translate(0,0,-1),V(),v=I,T(),G=D,aa(),b.$renderFront(16,20,4,4,v,G,
pf),b.$pop()):(b.$push(),b.$translate(0,0,-.25),V(),v=I,T(),G=D,aa(),b.$renderDoubleSided(48,48,4,4,v,G,Mg),b.$pop()):(V(),v=I,T(),G=D,aa(),b.$renderDoubleSided(60,48,4,4,v,G,C)),b.$translate(0,0,7.980000019073486),b.$rotate(180,0,1,0),b.$translate(-4,0,0),c?vc?ca&&3!=c||(b.$push(),b.$translate(0,0,-1),V(),v=I,T(),G=D,aa(),b.$renderFront(16,20,4,4,v,G,pf),b.$pop()):(b.$push(),b.$translate(0,0,-.25),V(),v=I,T(),G=lb,aa(),b.$renderDoubleSided(48,48,4,4,v,G,Mg),b.$pop()):(V(),v=I,T(),G=lb,aa(),b.$renderDoubleSided(60,
48,4,4,v,G,C)),b.$pop(),b.$pop());if(!c){Z();v=xc;e=3;continue a}if(!d&&!c&&a.$capeEnabled){Z();v=Vb;e=7;continue a}return;case 5:da=qe(b,v);if(Aa())break a;sc=da;v=Bi;e=6;case 6:da=qe(b,v);if(Aa())break a;Lb=da;b.$push();rb=a.$animateWings?sc?-40:Math.sin((b.$getTime()+8)/(Lb?2:12))*(Lb?20:2)+10*qd:0;ra();b.$anchorTo(Rd);d?(Wa(),v=dl):(Wa(),v=el);b.$bind(v);b.$translate(2,-14,4);if(hb===Ng||hb===Ci)b.$push(),b.$rotate(-120+rb,0,1,0),V(),v=I,T(),G=D,aa(),b.$renderDoubleSided(0,0,20,16,v,G,C),b.$pop();
if(hb===Ng||hb===Di)b.$translate(4,0,0),b.$push(),b.$rotate(-60-rb,0,1,0),V(),v=I,T(),G=D,aa(),b.$renderDoubleSided(0,0,20,16,v,G,C),b.$pop();hb===Ei&&(b.$translate(2,0,0),b.$push(),b.$rotate(-90+rb,0,1,0),V(),v=I,T(),G=D,aa(),b.$renderDoubleSided(0,0,20,16,v,G,C),b.$pop());hb===Fi&&(b.$push(),b.$rotate(-120+rb,0,1,0),V(),v=I,T(),G=D,aa(),b.$renderDoubleSided(0,0,10,16,v,G,C),b.$pop(),b.$translate(4,0,0),b.$push(),b.$rotate(-60-rb,0,1,0),b.$renderDoubleSided(10,0,10,16,I,D,C),b.$pop());hb===Gi&&(b.$translate(-8,
0,.75),b.$push(),V(),v=I,T(),G=D,aa(),b.$renderDoubleSided(0,0,20,16,v,G,C),b.$pop());b.$pop();if(!d&&!c&&a.$capeEnabled){Z();v=Vb;e=7;continue a}return;case 7:da=Mc(b,v);if(Aa())break a;if(ca=da)return;tb();v=Hi;e=9;continue a;case 8:da=qe(b,v);if(Aa())break a;if((ca=da)&&!d&&(Wa(),b.$canBind(of))){Z();v=zi;e=4;continue a}if(!c){Z();v=xc;e=3;continue a}if(!d&&!c&&a.$capeEnabled){Z();v=Vb;e=7;continue a}return;case 9:da=qe(b,v);if(Aa())break a;ca=da;ca||(b.$push(),ra(),b.$anchorTo(Rd),b.$translate(4,
-12,5),Cb=b.$getCapeX()-b.$getX(),Ub=b.$getCapeY()-b.$getY(),uc=b.$getCapeZ()-b.$getZ(),sb=Qd=b.$getBodyYaw(),kb=Math.sin(3.141592653589793*sb/180),tc=-Math.cos(3.141592653589793*sb/180),Kb=10*Ub,cb=fl(gl(Kb,32),-6),jb=100*(Cb*kb+uc*tc),ab=fl(gl(jb,150),0),yb=100*(Cb*tc-uc*kb),qb=fl(gl(yb,20),-20),0>ab&&(ab=0),La=b.$getStride(),cb+=32*Math.sin(6*b.$getHorizontalSpeed())*La,b.$rotate(6+ab/2+cb,1,0,0),cb=qb/2,b.$rotate(cb,0,0,1),b.$rotate(180-cb,0,1,0),Wa(),b.$bind(hl),b.$translate(-5,0,0),V(),G=I,
T(),L=D,aa(),b.$renderDoubleSided(0,0,10,16,G,L,C),b.$push(),b.$translate(10,0,1),b.$rotate(90,0,1,0),b.$renderDoubleSided(9,0,1,16,I,lb,C),b.$translate(0,0,0),b.$rotate(90,0,1,0),b.$renderDoubleSided(10,0,10,16,I,D,C),b.$translate(10,0,1),b.$rotate(90,0,1,0),b.$renderDoubleSided(0,0,1,16,I,lb,C),b.$pop(),b.$rotate(90,1,0,0),b.$renderDoubleSided(0,0,10,1,I,Gc,C),b.$translate(0,0,-16),b.$renderDoubleSided(0,15,10,1,I,Gc,C),b.$bind(Wc),b.$pop());return;case 10:da=Mc(b,v);if(Aa())break a;if(ca=da){Mb=
a.$claws;S=a.$horn;if(Mb){tb();v=oe;e=11;continue a}if(S){Z();v=pe;e=12;continue a}gc=a.$snoutOffset;Ia=a.$snoutWidth;ha=a.$snoutHeight;ib=a.$snoutDepth;if(0<Ia&&0<ha&&0<ib){Z();v=Sd;e=18;continue a}bb=a.$chestSize;if(0<bb){tb();v=Lc;e=1;continue a}if(!c){Z();v=xc;e=3;continue a}if(!d&&!c&&a.$capeEnabled){Z();v=Vb;e=7;continue a}return}P=Y=0;Ua===Ii?(Y=30,P=40):Ua===Ji||Ua===Og||Ua===qf||Ua===Pg||Ua===rf?(Y=0===a.$tailBend0?80:90,P=20):Ua===Ki&&(Y=130,P=-20);R=a.$tailBend0;tb();v=Lg;e=17;continue a;
case 11:da=qe(b,v);if(Aa())break a;if(ca=da){Z();v=Li;e=13;continue a}Z();v=il;e=14;continue a;case 12:da=Mc(b,v);if(Aa())break a;ca=da;ca||(b.$push(),ra(),b.$anchorTo(Ra),b.$translate(0,-8,0),b.$rotate(25,1,0,0),b.$translate(0,-8,0),V(),v=I,T(),G=D,aa(),b.$renderDoubleSided(56,0,8,8,v,G,C),b.$pop());gc=a.$snoutOffset;Ia=a.$snoutWidth;ha=a.$snoutHeight;ib=a.$snoutDepth;if(0<Ia&&0<ha&&0<ib){Z();v=Sd;e=18;continue a}bb=a.$chestSize;if(0<bb){tb();v=Lc;e=1;continue a}if(!c){Z();v=xc;e=3;continue a}if(!d&&
!c&&a.$capeEnabled){Z();v=Vb;e=7;continue a}return;case 13:da=Mc(b,v);if(Aa())break a;ca=da;ca||(b.$push(),ra(),b.$anchorTo(lf),b.$rotate(90,0,1,0),b.$translate(-4,0,Kc?3:4),V(),v=af,T(),G=lb,aa(),b.$renderDoubleSided(44,48,4,4,v,G,C),b.$pop());v=jl;e=15;continue a;case 14:da=Mc(b,v);if(Aa())break a;ca=da;ca||(b.$push(),ra(),b.$anchorTo(Bg),b.$translate(0,0,-4),b.$rotate(90,1,0,0),V(),v=I,T(),G=lb,aa(),b.$renderDoubleSided(16,48,4,4,v,G,C),b.$pop());v=kl;e=16;continue a;case 15:da=Mc(b,v);if(Aa())break a;
ca=da;ca||(b.$push(),ra(),b.$anchorTo(mf),b.$rotate(90,0,1,0),b.$translate(-4,0,0),V(),v=af,T(),G=D,aa(),b.$renderDoubleSided(52,16,4,4,v,G,C),b.$pop());if(S){Z();v=pe;e=12;continue a}gc=a.$snoutOffset;Ia=a.$snoutWidth;ha=a.$snoutHeight;ib=a.$snoutDepth;if(0<Ia&&0<ha&&0<ib){Z();v=Sd;e=18;continue a}bb=a.$chestSize;if(0<bb){tb();v=Lc;e=1;continue a}if(!c){Z();v=xc;e=3;continue a}if(!d&&!c&&a.$capeEnabled){Z();v=Vb;e=7;continue a}return;case 16:da=Mc(b,v);if(Aa())break a;ca=da;ca||(b.$push(),ra(),b.$anchorTo(Cg),
b.$translate(0,0,-4),b.$rotate(90,1,0,0),V(),v=I,T(),G=lb,aa(),b.$renderDoubleSided(0,16,4,4,v,G,C),b.$pop());Z();v=Li;e=13;continue a;case 17:da=qe(b,v);if(Aa())break a;if(ca=da)R=-30,Y=0;b.$push();ra();b.$anchorTo(Rd);b.$translate(0,-2,4);b.$rotate(Y+qd*P+4*Math.sin(b.$getTime()/12),1,0,0);if(N=Ua!==Mi?0:1)b.$translate(4,0,0),b.$rotate(90,0,0,1),ca=Va(R,0),0>ca&&(b.$translate(4,0,0),b.$rotate(R,0,1,0),b.$translate(-4,0,0)),b.$translate(-4,0,0),0<ca&&b.$rotate(R,0,1,0),b.$rotate(90,1,0,0);K=a.$tailSegments;
0>=K&&(K=1);A=Ib(fe(),new Float32Array(4));N&&(R=0);E=A.data;E[0]=R;E[1]=a.$tailBend1;E[2]=a.$tailBend2;E[3]=a.$tailBend3;w=12/K|0;for(u=0;u<K;){p=u?Ua!==qf&&Ua!==rf?0:4:0;b:if(b.$rotate(E[u]*(1-qd/2),1,0,0),k=16+Jb(u,w)|0,V(),v=I,T(),G=lb,aa(),b.$renderDoubleSided(56,k,8,w,v,G,C),Ua===Og||Ua===qf)b.$push(),b.$translate(4,0,0),b.$rotate(90,0,1,0),b.$translate(-4,-p|0,0),b.$renderDoubleSided(56,k-p|0,8,w+p|0,I,lb,C),b.$pop();else if(Ua===Pg||Ua===rf)for(n=0;;){if(3<=n)break b;b.$push();b.$translate(4,
0,0);n=n+1|0;b.$rotate(45*n|0,0,1,0);b.$translate(-4,-p|0,0);b.$renderDoubleSided(56,k-p|0,8,w+p|0,I,lb,C);b.$pop()}b.$translate(0,w,0);u=u+1|0}b.$pop();Mb=a.$claws;S=a.$horn;if(Mb){tb();v=oe;e=11;continue a}if(S){Z();v=pe;e=12;continue a}gc=a.$snoutOffset;Ia=a.$snoutWidth;ha=a.$snoutHeight;ib=a.$snoutDepth;if(0<Ia&&0<ha&&0<ib){Z();v=Sd;e=18;continue a}bb=a.$chestSize;if(0<bb){tb();v=Lc;e=1;continue a}if(!c){Z();v=xc;e=3;continue a}if(!d&&!c&&a.$capeEnabled){Z();v=Vb;e=7;continue a}return;case 18:da=
Mc(b,v);if(Aa())break a;ca=da;if(!ca){b.$push();ra();b.$anchorTo(Ra);b.$translate((8-Ia|0)/2,-(gc+ha|0)|0,-ib|0);V();v=I;T();G=D;aa();b.$renderDoubleSided(0,2,Ia,ha,v,G,C);b.$push();b.$rotate(-90,1,0,0);b.$translate(0,-1,0);b.$renderDoubleSided(0,1,Ia,1,I,D,C);for(u=0;;){h=ib-1|0;if(u>=h)break;b.$translate(0,-1,0);b.$renderDoubleSided(0,0,Ia,1,I,D,C);u=u+1|0}b.$pop();b.$push();b.$translate(0,ha,0);b.$rotate(90,1,0,0);f=2+ha|0;b.$renderDoubleSided(0,f,Ia,1,I,D,C);for(u=0;u<h;)b.$translate(0,1,0),b.$renderDoubleSided(0,
f+1|0,Ia,1,I,D,C),u=u+1|0;b.$pop();b.$push();b.$rotate(90,0,1,0);b.$push();b.$translate(-1,0,0);b.$renderDoubleSided(7,0,1,ha,I,D,C);for(u=0;u<h;)b.$translate(-1,0,0),b.$renderDoubleSided(7,4,1,ha,I,D,C),u=u+1|0;b.$pop();b.$push();b.$translate(-1,0,Ia);b.$renderDoubleSided(7,0,1,ha,I,D,C);for(u=0;u<h;)b.$translate(-1,0,0),b.$renderDoubleSided(7,4,1,ha,I,D,C),u=u+1|0;b.$pop();b.$pop();b.$pop()}bb=a.$chestSize;if(0<bb){tb();v=Lc;e=1;continue a}if(!c){Z();v=xc;e=3;continue a}if(!d&&!c&&a.$capeEnabled){Z();
v=Vb;e=7;continue a}return;default:Fc()}za.push(a,b,c,d,Kc,qd,v,vc,Ga,sa,G,Cb,uc,Qd,sb,kb,tc,jb,cb,Ua,Mb,S,gc,Ia,ha,ib,bb,ca,hb,sc,Lb,rb,Ub,Kb,ab,yb,qb,La,L,Y,P,R,N,K,A,E,w,u,p,k,n,h,f,e)}function wc(a,b,c,d,e,f,h){h*=2;a.$translate(d/2,e/2,f/2);a.$scale((d+h)/d,(e+h)/e,(f+h)/f);h=-e|0;a.$translate((-d|0)/2,1.5*h,(-f|0)/2);var n=b+f|0;var k=c+f|0;V();var p=I;T();var u=D;aa();a.$renderDoubleSided(n,k,d,e,p,u,C);a.$push();a.$translate(d,0,f);a.$rotate(90,0,1,0);p=n+d|0;a.$renderDoubleSided(p,k,f,e,
I,lb,C);a.$translate(0,0,0);a.$rotate(90,0,1,0);a.$renderDoubleSided(p+f|0,k,d,e,I,D,C);a.$translate(d,0,f);a.$rotate(90,0,1,0);a.$renderDoubleSided(b,k,f,e,I,lb,C);a.$pop();a.$rotate(90,1,0,0);a.$renderDoubleSided(n,c,d,f,I,Gc,C);a.$translate(0,0,h);a.$renderDoubleSided(p,c,d,f,I,Gc,C)}function Mc(a,b){var c=0;if(Ec()){a=za;c=a.pop();var d=a.pop();var e=a.pop();b=a.pop();a=a.pop()}a:for(;;)switch(c){case 0:e=a.$getPeer(),c=1;case 1:b:{var f=void 0,h=void 0,n=void 0,k=void 0,p=void 0,u=void 0,w=b,
E=e;var A=0;Ec()&&(w=za,A=w.pop(),h=w.pop(),n=w.pop(),k=w.pop(),p=w.pop(),u=w.pop(),E=w.pop(),w=w.pop());c:for(;;)switch(A){case 0:ll(),u=ml,A=1;case 1:wp(u);if(Aa())break c;d:{e:{try{p=ml.$iterator()}catch(K){k=f=ya(K);break e}f:{try{g:for(;;){if(!p.$hasNext())break f;n=p.$next0();h:{try{if(!n.$getValue().$shouldInhibit(w,E))break h;k=n.$getNamespace();break g}catch(K){if(f=ya(K),f instanceof od)h=f;else throw K;}h.$printStackTrace1();nl().$println1(H().$append(g[262]).$append(n.$getNamespace()).$append(g[263]).$append12(w).$append(g[264]).$append12(E).$toString())}}Ye(u,
1)}catch(K){k=f=ya(K);break e}A=k;break b}try{Ye(u,1);break d}catch(K){k=f=ya(K)}}Ye(u,1);y(k)}A=null;break b;default:Fc()}za.push(w,E,u,p,k,n,h,A);A=void 0}if(Aa())break a;d=A;if(null===d)return 0;O();me(ol,g[29],b,d);return 1;default:Fc()}za.push(a,b,e,d,c)}function qe(a,b){var c=0;if(Ec()){a=za;c=a.pop();var d=a.pop();var e=a.pop();var f=a.pop();b=a.pop();a=a.pop()}a:for(;;)switch(c){case 0:b:switch(f=0,pl(),sd.data[b.$ordinal0]){case 1:f=a.$isFlying();break b;case 2:f=a.$isGliding();break b;case 3:f=
a.$isWearingBoots();break b;case 4:f=a.$isWearingChestplate();break b;case 5:f=a.$isWearingElytra();break b;case 6:f=0;break b;case 7:f=0}e=a.$getPeer();c=1;case 1:b:{var h=void 0,n=void 0,k=void 0,p=void 0,u=void 0,w=void 0,E=void 0,A=b,K=e,N=f;var R=0;Ec()&&(A=za,R=A.pop(),n=A.pop(),k=A.pop(),p=A.pop(),u=A.pop(),w=A.pop(),E=A.pop(),N=A.pop(),K=A.pop(),A=A.pop());c:for(;;)switch(R){case 0:ql(),E=rl,R=1;case 1:wp(E);if(Aa())break c;d:{e:{try{w=rl.$iterator()}catch(L){u=h=ya(L);break e}f:{try{for(;;){if(!w.$hasNext())break f;
p=w.$next0();try{k=p.$getValue().$isActive1(A,K);if(null!==k&&(Qg(),k!==sl)){var P=p.$getNamespace();var Y=re(k!==tl?0:1);u=Aq(P,Y);break}continue}catch(L){if(h=ya(L),h instanceof od)n=h;else throw L;}n.$printStackTrace1();nl().$println1(H().$append(g[534]).$append(p.$getNamespace()).$append(g[263]).$append12(A).$append(g[535]).$append12(K).$toString())}Ye(E,1)}catch(L){u=h=ya(L);break e}P=u;break b}try{Ye(E,1);break d}catch(L){u=h=ya(L)}}Ye(E,1);y(u)}P=re(N);P=Aq(null,P);break b;default:Fc()}za.push(A,
K,N,E,w,u,p,k,n,R);P=void 0}if(Aa())break a;d=P;null!==d.$getNamespace()&&(O(),e=ol,c=g[30],a=d.$getValue(),f=re(f),P=d.$getNamespace(),pa(),Ca(e)&&Ma(e,c,t(m,[b,a,f,P])));return d.$getValue().$booleanValue();default:Fc()}za.push(a,b,f,e,d,c)}function la(){m.call(this);this.$name2=null;this.$ordinal0=0}function zb(a,b,c){a.$name2=b;a.$ordinal0=c}function Qg(){Qg=Q(Rg);sl=ul(g[31],0);Bq=ul(g[32],1);tl=ul(g[33],2);Cq=t(Rg,[sl,Bq,tl])}function ul(a,b){var c=new Rg;Qg();zb(c,a,b);return c}function hB(){Qg();
return Cq.$clone()}function ad(){ad=Q(sf);rd=td(g[34],0);Ii=td(g[35],1);Ji=td(g[36],2);Ki=td(g[37],3);Mi=td(g[38],4);Og=td(g[39],5);qf=td(g[40],6);Pg=td(g[41],7);rf=td(g[42],8);Dq=t(sf,[rd,Ii,Ji,Ki,Mi,Og,qf,Pg,rf])}function td(a,b){var c=new sf;ad();zb(c,a,b);return c}function iB(){ad();return Dq.$clone()}function Eq(a,b,c,d){xb(a,b,c,d);Pd();b.$setNext(kf)}function tf(){m.call(this);this.$buffer=null;this.$length0=0}function Sg(a){Td(a,16)}function Td(a,b){a.$buffer=ob(b)}function Fq(a,b){return a.$insert(a.$length0,
b)}function vl(a,b){return a.$insert0(a.$length0,b)}function wl(a,b,c){var d;if(0<=b&&b<=a.$length0){if(null===c)c=g[43];else if(c.$isEmpty())return a;a.$ensureCapacity(a.$length0+c.$length()|0);for(d=a.$length0-1|0;d>=b;)a.$buffer.data[d+c.$length()|0]=a.$buffer.data[d],d=d+-1|0;a.$length0=a.$length0+c.$length()|0;for(d=0;d<c.$length();){var e=a.$buffer.data;var f=b+1|0;e[b]=c.$charAt(d);d=d+1|0;b=f}return a}y(ti())}function Gq(a,b){return a.$append0(b,10)}function Hq(a,b){return a.$insert2(a.$length0,
b)}function Iq(a,b,c){return a.$insert3(b,c,10)}function Jq(a,b){return a.$insert4(a.$length0,b)}function Kq(a,b,c){var d=Va(c,0);if(!d){eb(a,b,b+3|0);var e=a.$buffer.data;d=b+1|0;e[b]=48;e=a.$buffer.data;e[d]=46;a.$buffer.data[d+1|0]=48;return a}if(!d){eb(a,b,b+4|0);e=a.$buffer.data;d=b+1|0;e[b]=45;e=a.$buffer.data;var f=d+1|0;e[d]=48;e=a.$buffer.data;e[f]=46;a.$buffer.data[f+1|0]=48;return a}if(isNaN(c))return eb(a,b,b+3|0),e=a.$buffer.data,d=b+1|0,e[b]=78,e=a.$buffer.data,e[d]=97,a.$buffer.data[d+
1|0]=78,a;if(!isFinite(c))return 0<d?(eb(a,b,b+8|0),d=b):(eb(a,b,b+9|0),e=a.$buffer.data,d=b+1|0,e[b]=45),e=a.$buffer.data,f=d+1|0,e[d]=73,e=a.$buffer.data,d=f+1|0,e[f]=110,e=a.$buffer.data,f=d+1|0,e[d]=102,e=a.$buffer.data,d=f+1|0,e[f]=105,e=a.$buffer.data,f=d+1|0,e[d]=110,e=a.$buffer.data,d=f+1|0,e[f]=105,e=a.$buffer.data,e[d]=116,a.$buffer.data[d+1|0]=121,a;vg();var h=Rp;Tg();se.setFloat32(0,c);var n=se.getInt32(0);h.$sign=n&-2147483648?1:0;c=n&8388607;e=n>>23&255;if(c||e){d=0;if(e)var k=c|8388608;
else for(k=c<<1;Ab(Da(F(k),F(8388608)),ia);)k<<=1,e=e+-1|0,d=d+1|0;c=Lq(uf,e);0>c&&(c=(-c|0)-2|0);var p=9+(e-uf.data[c]|0)|0;f=F(k);n=ka(fb(wa(f,F(te.data[c])),32-p|0));1E9<=n&&(c=c+1|0,e=e-uf.data[c]|0,p=9+e|0,n=ka(fb(wa(f,F(te.data[c])),32-p|0)));e=(31-p|0)-d|0;e=0<=e?te.data[c]>>>e:te.data[c]<<(-e|0);d=(e+1|0)>>1;e>>=1;4194304==k&&(e>>=2);k=n;Tg();for(f=10;f<=e;)f=10*f|0;(k%f|0)>=(e/2|0)&&(f=f/10|0);e=f;k=n;Tg();for(f=10;f<=d;)f=10*f|0;(f-(k%f|0)|0)>(d/2|0)&&(f=f/10|0);d=f;k=Va(e,d);k=0<k?Jb(n/
e|0,e):0>k?Jb(n/d|0,d)+d|0:Jb((n+(d/2|0)|0)/d|0,d);1E9<=k?(c=c+1|0,k=k/10|0):1E8>k&&(c=c+-1|0,k=10*k|0);h.$mantissa=k;h.$exponent=c-50|0}else h.$mantissa=0,h.$exponent=0;n=h.$mantissa;c=h.$exponent;d=h.$sign;e=h=1;d&&(e=2);k=9;if(n%1E9|0){f=0;var u=1;n%1E8|0||(f=8,u=1E8);p=1E4*u|0;n%p|0?p=u:f|=4;u=100*p|0;n%u|0?u=p:f|=2;n%(10*u|0)|0||(f|=1)}else f=9;0<f&&(k=k-f|0);7>c&&-3<=c&&(0<=c?(h=c+1|0,k=pb(k,h+1|0)):(n=n/Np.data[-c|0]|0,k=k-c|0),c=0);c&&(e=e+2|0,-10<c&&10>c||(e=e+1|0),0>c&&(e=e+1|0));c&&k==
h&&(k=k+1|0);eb(a,b,b+(e+k|0)|0);d?(e=a.$buffer.data,f=b+1|0,e[b]=45):f=b;b=1E8;for(p=0;p<k;)0>=b?u=0:(u=n/b|0,n=n%b|0),e=a.$buffer.data,d=f+1|0,e[f]=(48+u|0)&65535,(h=h+-1|0)?f=d:(e=a.$buffer.data,f=d+1|0,e[d]=46),b=b/10|0,p=p+1|0;c&&(e=a.$buffer.data,d=f+1|0,e[f]=69,0<=c?f=d:(c=-c|0,e=a.$buffer.data,f=d+1|0,e[d]=45),10>c?b=f:(e=a.$buffer.data,b=f+1|0,e[f]=(48+(c/10|0)|0)&65535),a.$buffer.data[b]=(48+(c%10|0)|0)&65535);return a}function Mq(a,b){return a.$insert5(a.$length0,b)}function Nq(a,b,c){var d=
Va(c,0);if(!d){eb(a,b,b+3|0);var e=a.$buffer.data;d=b+1|0;e[b]=48;e=a.$buffer.data;e[d]=46;a.$buffer.data[d+1|0]=48;return a}if(!d)return eb(a,b,b+4|0),e=a.$buffer.data,d=b+1|0,e[b]=45,e=a.$buffer.data,b=d+1|0,e[d]=48,e=a.$buffer.data,e[b]=46,a.$buffer.data[b+1|0]=48,a;if(isNaN(c))return eb(a,b,b+3|0),e=a.$buffer.data,d=b+1|0,e[b]=78,e=a.$buffer.data,e[d]=97,a.$buffer.data[d+1|0]=78,a;if(!isFinite(c))return 0<d?(eb(a,b,b+8|0),d=b):(eb(a,b,b+9|0),e=a.$buffer.data,d=b+1|0,e[b]=45),e=a.$buffer.data,
b=d+1|0,e[d]=73,e=a.$buffer.data,d=b+1|0,e[b]=110,e=a.$buffer.data,b=d+1|0,e[d]=102,e=a.$buffer.data,d=b+1|0,e[b]=105,e=a.$buffer.data,b=d+1|0,e[d]=110,e=a.$buffer.data,d=b+1|0,e[b]=105,e=a.$buffer.data,e[d]=116,a.$buffer.data[d+1|0]=121,a;vg();var f=Pp;vf();var h=jB(c);f.$sign0=Ab(Da(h,Fa(0,2147483648)),ia)?0:1;c=Da(h,Fa(4294967295,1048575));e=ka(Bb(h,52))&2047;if(Ab(c,ia)&&!e)f.$mantissa0=ia,f.$exponent0=0;else{var n=0;if(e)d=Ug(c,Fa(0,1048576));else for(d=yc(c,1);Ab(Da(d,Fa(0,1048576)),ia);)d=
yc(d,1),e=e+-1|0,n=n+1|0;c=Lq(wf,e);0>c&&(c=(-c|0)-2|0);var k=12+(e-wf.data[c]|0)|0;h=Oq(d,xf.data[c],k);Ni(h,Fa(2808348672,232830643))&&(c=c+1|0,e=e-wf.data[c]|0,k=12+e|0,h=Oq(d,xf.data[c],k));e=fb(xf.data[c],(63-k|0)-n|0);n=Bb(qa(e,F(1)),1);e=Bb(e,1);Ab(d,Fa(0,1048576))&&(e=Bb(e,2));d=h;vf();for(k=F(10);ue(k,e);)k=wa(k,F(10));d=Oc(d,k);Ni(d,ub(e,F(2)))&&(k=ub(k,F(10)));d=k;k=h;vf();for(e=F(1);ue(e,n);)e=wa(e,F(10));k=Oc(k,e);Vg(gf(e,k),ub(n,F(2)))&&(e=ub(e,F(10)));n=e;e=Pq(d,n);d=0<e?wa(ub(h,d),
d):0>e?qa(wa(ub(h,n),n),n):wa(ub(qa(h,ub(n,F(2))),n),n);Ni(d,Fa(2808348672,232830643))?(c=c+1|0,d=ub(d,F(10))):yf(d,Fa(1569325056,23283064))&&(c=c+-1|0,d=wa(d,F(10)));f.$mantissa0=d;f.$exponent0=c-330|0}h=f.$mantissa0;c=f.$exponent0;d=f.$sign0;e=f=1;d&&(e=2);n=18;k=h;var p;var u=F(1);var w=0;var E=16;vg();for(p=pi.data.length-1|0;0<=p;)Ab(Oc(k,wa(u,pi.data[p])),ia)&&(w|=E,u=wa(u,pi.data[p])),E>>>=1,p=p+-1|0;k=w;0<k&&(n=n-k|0);7>c&&-3<=c&&(0<=c?(f=c+1|0,n=pb(n,f+1|0)):(h=ub(h,Op.data[-c|0]),n=n-c|
0),c=0);c&&(e=e+2|0,-10<c&&10>c||(e=e+1|0),-100<c&&100>c||(e=e+1|0),0>c&&(e=e+1|0));c&&n==f&&(n=n+1|0);eb(a,b,b+(e+n|0)|0);d?(e=a.$buffer.data,k=b+1|0,e[b]=45):k=b;b=Fa(1569325056,23283064);for(u=0;u<n;)ue(b,ia)?w=0:(w=ka(ub(h,b)),h=Oc(h,b)),e=a.$buffer.data,d=k+1|0,e[k]=(48+w|0)&65535,(f=f+-1|0)?k=d:(e=a.$buffer.data,k=d+1|0,e[d]=46),b=ub(b,F(10)),u=u+1|0;c&&(e=a.$buffer.data,d=k+1|0,e[k]=69,0<=c?b=d:(c=-c|0,e=a.$buffer.data,b=d+1|0,e[d]=45),100<=c?(e=a.$buffer.data,d=b+1|0,e[b]=(48+(c/100|0)|0)&
65535,c=c%100|0,e=a.$buffer.data,k=d+1|0,e[d]=(48+(c/10|0)|0)&65535):10>c?k=b:(e=a.$buffer.data,k=b+1|0,e[b]=(48+(c/10|0)|0)&65535),a.$buffer.data[k]=(48+(c%10|0)|0)&65535);return a}function xl(a,b){return a.$insert6(a.$length0,b)}function yl(a,b,c){eb(a,b,b+1|0);a.$buffer.data[b]=c;return a}function Qq(a,b){if(65536>b)return a.$append2(b&65535);a.$ensureCapacity(a.$length0+2|0);var c=a.$buffer.data;var d=a.$length0;a.$length0=d+1|0;c[d]=Wg(b);c=a.$buffer.data;d=a.$length0;a.$length0=d+1|0;c[d]=Xg(b);
return a}function Rq(a,b,c){return a.$insert0(b,null===c?g[43]:c.$toString())}function Sq(a,b){return a.$insert7(a.$length0,b)}function Tq(a,b,c){return a.$insert0(b,c?g[45]:g[44])}function zl(a,b){a.$buffer.data.length>=b||(b=1073741823<=a.$buffer.data.length?2147483647:pb(b,pb(2*a.$buffer.data.length|0,5)),a.$buffer=Uq(a.$buffer,b))}function Al(a){return Yg(a.$buffer,0,a.$length0)}function Vq(a,b){if(0<=b&&b<a.$length0)return a.$buffer.data[b];y(Sb())}function Wq(a,b,c,d){return a.$insert8(a.$length0,
b,c,d)}function Xq(a,b,c,d,e){if(d<=e&&e<=c.$length()&&0<=d){for(eb(a,b,(b+e|0)-d|0);d<e;){var f=a.$buffer.data;var h=b+1|0;f[b]=c.$charAt(d);d=d+1|0;b=h}return a}y(Sb())}function Yq(a,b){return a.$append3(b,0,b.$length())}function Bl(a,b,c,d){return a.$insert9(a.$length0,b,c,d)}function Cl(a,b,c,d,e){eb(a,b,b+e|0);for(e=e+d|0;d<e;){var f=c.data;var h=a.$buffer.data;var n=b+1|0;var k=d+1|0;h[b]=f[d];b=n;d=k}return a}function Dl(a,b){return a.$append4(b,0,b.data.length)}function Zq(a,b,c,d,e){for(b>
c&&y(rc(g[46]));b<c;){var f=d.data;var h=e+1|0;var n=a.$buffer.data;var k=b+1|0;f[e]=n[b];e=h;b=k}}function $q(a,b){var c;if(0<=b&&b<a.$length0){for(a.$length0=a.$length0-1|0;b<a.$length0;){var d=c=a.$buffer.data;var e=b+1|0;c[b]=d[e];b=e}return a}y(ti())}function ar(a,b,c){var d;var e=Va(b,c);if(0>=e&&b<=a.$length0){if(!e)return a;var f=a.$length0-c|0;a.$length0=a.$length0-(c-b|0)|0;for(d=0;d<f;){var h=a.$buffer.data;e=b+1|0;var n=a.$buffer.data;var k=c+1|0;h[b]=n[c];d=d+1|0;b=e;c=k}return a}y(ti())}
function eb(a,b,c){var d=a.$length0-b|0;a.$ensureCapacity((a.$length0+c|0)-b|0);for(d=d-1|0;0<=d;)a.$buffer.data[c+d|0]=a.$buffer.data[b+d|0],d=d+-1|0;a.$length0=a.$length0+(c-b|0)|0}function br(a,b,c){if(b<=c&&0<=b&&c<=a.$length0)return Yg(a.$buffer,b,c-b|0);y(Sb())}function cr(){var a=new El;Sg(a);return a}function ve(){m.call(this);this.$mark=this.$limit=this.$position=this.$capacity=0}function Oi(a,b){a.$mark=-1;a.$capacity=b;a.$limit=b}function dr(a,b){if(0<=b&&b<=a.$limit)return a.$position=
b,b<a.$mark&&(a.$mark=0),a;y(hc(H().$append(g[47]).$append1(b).$append(g[48]).$append1(a.$limit).$append(g[49]).$toString()))}function er(a){a.$position=0;a.$limit=a.$capacity;a.$mark=-1;return a}function Ud(a){return a.$limit-a.$position|0}function we(a){return a.$position>=a.$limit?0:1}function J(){Zg.call(this);this.$altSurrogates=this.$alt0=0;this.$charClassWithSurrogates=this.$charClassWithoutSurrogates=this.$lowHighSurrogates=null;this.$mayContainSupplCodepoints=0}function zf(){zf=Q(J);var a=
new Fl;$g();fr=a}function ja(a){zf();var b=new Gl;gr(b,2048);a.$lowHighSurrogates=b}function Hl(a,b){zf();return a.$contains(b)}function Pi(a,b){zf();return null!==a.$getBits()&&null!==b.$getBits()?a.$getBits().$intersects(b.$getBits()):1}function hr(a,b){zf();return ir(fr,a).$getValue0(b)}function jr(){J.call(this);this.$this$0=null}function kr(a,b){a.$this$0=b;ja(a)}function $g(){$g=Q(Fl);Il=new Qi;Jl=new Ri;var a=wk(m),b=g[50],c=new lr,d=t(m,[b,c]),e=g[51],f=new mr,h=t(m,[e,f]),n=g[52],k=new nr,
p=t(m,[n,k]),u=g[53],w=new Si,E=t(m,[u,w]),A=t(m,[g[54],Jl]),K=g[55],N=new Ti,R=t(m,[K,N]),P=g[56],Y=new or,L=t(m,[P,Y]),La=g[57],qb=new Ui,yb=t(m,[La,qb]),ab=g[58],Kb=new pr,Ub=t(m,[ab,Kb]),rb=g[59],Lb=new qr,sc=t(m,[rb,Lb]),hb=g[60],ca=new rr,bb=t(m,[hb,ca]),ib=g[61],ha=new sr,Ia=t(m,[ib,ha]),gc=g[62],S=new tr,Mb=t(m,[gc,S]),Ua=g[63],cb=new ur,jb=t(m,[Ua,cb]),tc=g[64],kb=new vr,sb=t(m,[tc,kb]),Qd=g[65],uc=new wr,Cb=t(m,[Qd,uc]),G=g[66],sa=new xr,Ga=t(m,[G,sa]),vc=g[67],v=new yr,qd=t(m,[vc,v]),Kc=
g[68],da=new zr,Kl=t(m,[Kc,da]),Vi=g[69],Ll=new Ar,Ml=t(m,[Vi,Ll]),Nl=g[70],Ol=new Br,Wi=t(m,[Nl,Ol]),Pl=g[71],Ql=new Cr,Rl=t(m,[Pl,Ql]),Sl=g[72],Tl=new Dr,Xi=t(m,[Sl,Tl]),Ul=g[73],Vl=new Er,Wl=t(m,[Ul,Vl]),Xl=g[74],Yl=new Fr,Zl=t(m,[Xl,Yl]),xe=g[75],ud=new Gr,ye=t(m,[xe,ud]),Yi=g[76],Zi=new Hr,$l=t(m,[Yi,Zi]),am=g[77],bm=new Ir,cm=t(m,[am,bm]),dm=t(m,[g[78],Il]),em=g[79],fm=new $i,ah=t(m,[em,fm]),aj=g[80],gm=new Jr,hm=t(m,[aj,gm]),im=t(m,[g[81],Il]),jm=g[82],km=new Kr,lm=t(m,[jm,km]),bh=t(m,[g[83],
Jl]),ic=g[84],Vd=new Lr,bj=t(m,[ic,Vd]),Af=t(m,[g[85],B(0,127)]),ch=t(m,[g[86],B(128,255)]),jc=t(m,[g[87],B(256,383)]),cj=t(m,[g[88],B(384,591)]),oa=t(m,[g[89],B(592,687)]),dh=t(m,[g[90],B(688,767)]),eh=t(m,[g[91],B(768,879)]),Bf=t(m,[g[92],B(880,1023)]),Cf=t(m,[g[93],B(1024,1279)]),fh=t(m,[g[94],B(1280,1327)]),Df=t(m,[g[95],B(1328,1423)]),Ef=t(m,[g[96],B(1424,1535)]),ze=t(m,[g[97],B(1536,1791)]),Ff=t(m,[g[98],B(1792,1871)]),Wd=t(m,[g[99],B(1872,1919)]),Ae=t(m,[g[100],B(1920,1983)]),Be=t(m,[g[101],
B(2304,2431)]),Ce=t(m,[g[102],B(2432,2559)]),Gf=t(m,[g[103],B(2560,2687)]),vd=t(m,[g[104],B(2688,2815)]),Hf=t(m,[g[105],B(2816,2943)]),gh=t(m,[g[106],B(2944,3071)]),hh=t(m,[g[107],B(3072,3199)]),ih=t(m,[g[108],B(3200,3327)]),wd=t(m,[g[109],B(3328,3455)]),jh=t(m,[g[110],B(3456,3583)]),If=t(m,[g[111],B(3584,3711)]),Jf=t(m,[g[112],B(3712,3839)]),kh=t(m,[g[113],B(3840,4095)]),dj=t(m,[g[114],B(4096,4255)]),U=t(m,[g[115],B(4256,4351)]),Ea=t(m,[g[116],B(4352,4607)]),xa=t(m,[g[117],B(4608,4991)]),mm=t(m,
[g[118],B(4992,5023)]),ej=t(m,[g[119],B(5024,5119)]),nm=t(m,[g[120],B(5120,5759)]),om=t(m,[g[121],B(5760,5791)]),pm=t(m,[g[122],B(5792,5887)]),fj=t(m,[g[123],B(5888,5919)]),qm=t(m,[g[124],B(5920,5951)]),rm=t(m,[g[125],B(5952,5983)]),sm=t(m,[g[126],B(5984,6015)]),gj=t(m,[g[127],B(6016,6143)]),De=t(m,[g[128],B(6144,6319)]),hj=t(m,[g[129],B(6400,6479)]),lh=t(m,[g[130],B(6480,6527)]),ij=t(m,[g[131],B(6528,6623)]),tm=t(m,[g[132],B(6624,6655)]),Wb=t(m,[g[133],B(6656,6687)]),kB=t(m,[g[134],B(7424,7551)]),
lB=t(m,[g[135],B(7552,7615)]),mB=t(m,[g[136],B(7616,7679)]),nB=t(m,[g[137],B(7680,7935)]),oB=t(m,[g[138],B(7936,8191)]),pB=t(m,[g[139],B(8192,8303)]),qB=t(m,[g[140],B(8304,8351)]),rB=t(m,[g[141],B(8352,8399)]),sB=t(m,[g[142],B(8400,8447)]),tB=t(m,[g[143],B(8448,8527)]),uB=t(m,[g[144],B(8528,8591)]),vB=t(m,[g[145],B(8592,8703)]),wB=t(m,[g[146],B(8704,8959)]),xB=t(m,[g[147],B(8960,9215)]),yB=t(m,[g[148],B(9216,9279)]),zB=t(m,[g[149],B(9280,9311)]),AB=t(m,[g[150],B(9312,9471)]),BB=t(m,[g[151],B(9472,
9599)]),CB=t(m,[g[152],B(9600,9631)]),DB=t(m,[g[153],B(9632,9727)]),EB=t(m,[g[154],B(9728,9983)]),FB=t(m,[g[155],B(9984,10175)]),GB=t(m,[g[156],B(10176,10223)]),HB=t(m,[g[157],B(10224,10239)]),IB=t(m,[g[158],B(10240,10495)]),JB=t(m,[g[159],B(10496,10623)]),KB=t(m,[g[160],B(10624,10751)]),LB=t(m,[g[161],B(10752,11007)]),MB=t(m,[g[162],B(11008,11263)]),NB=t(m,[g[163],B(11264,11359)]),OB=t(m,[g[164],B(11392,11519)]),PB=t(m,[g[165],B(11520,11567)]),QB=t(m,[g[166],B(11568,11647)]),RB=t(m,[g[167],B(11648,
11743)]),SB=t(m,[g[168],B(11776,11903)]),TB=t(m,[g[169],B(11904,12031)]),UB=t(m,[g[170],B(12032,12255)]),VB=t(m,[g[171],B(12272,12287)]),WB=t(m,[g[172],B(12288,12351)]),XB=t(m,[g[173],B(12352,12447)]),YB=t(m,[g[174],B(12448,12543)]),ZB=t(m,[g[175],B(12544,12591)]),$B=t(m,[g[176],B(12592,12687)]),aC=t(m,[g[177],B(12688,12703)]),bC=t(m,[g[178],B(12704,12735)]),cC=t(m,[g[179],B(12736,12783)]),dC=t(m,[g[180],B(12784,12799)]),eC=t(m,[g[181],B(12800,13055)]),fC=t(m,[g[182],B(13056,13311)]),gC=t(m,[g[183],
B(13312,19893)]),hC=t(m,[g[184],B(19904,19967)]),iC=t(m,[g[185],B(19968,40959)]),jC=t(m,[g[186],B(40960,42127)]),kC=t(m,[g[187],B(42128,42191)]),lC=t(m,[g[188],B(42752,42783)]),mC=t(m,[g[189],B(43008,43055)]),nC=t(m,[g[190],B(44032,55203)]),oC=t(m,[g[191],B(55296,56191)]),pC=t(m,[g[192],B(56192,56319)]),qC=t(m,[g[193],B(56320,57343)]),rC=t(m,[g[194],B(57344,63743)]),sC=t(m,[g[195],B(63744,64255)]),tC=t(m,[g[196],B(64256,64335)]),uC=t(m,[g[197],B(64336,65023)]),vC=t(m,[g[198],B(65024,65039)]),wC=t(m,
[g[199],B(65040,65055)]),xC=t(m,[g[200],B(65056,65071)]),yC=t(m,[g[201],B(65072,65103)]),zC=t(m,[g[202],B(65104,65135)]),AC=t(m,[g[203],B(65136,65279)]),BC=t(m,[g[204],B(65280,65519)]),CC=t(m,[g[205],B(0,1114111)]),DC=g[206],EC=new Mr,FC=t(m,[DC,EC]),GC=t(m,[g[207],Ba(0,1)]),HC=t(m,[g[208],Kf(62,1)]),IC=t(m,[g[209],Ba(1,1)]),JC=t(m,[g[210],Ba(2,1)]),KC=t(m,[g[211],Ba(3,0)]),LC=t(m,[g[212],Ba(4,0)]),MC=t(m,[g[213],Ba(5,1)]),NC=t(m,[g[214],Kf(448,1)]),OC=t(m,[g[215],Ba(6,1)]),PC=t(m,[g[216],Ba(7,0)]),
QC=t(m,[g[217],Ba(8,1)]),RC=t(m,[g[218],Kf(3584,1)]),SC=t(m,[g[219],Ba(9,1)]),TC=t(m,[g[220],Ba(10,1)]),UC=t(m,[g[221],Ba(11,1)]),VC=t(m,[g[222],Kf(28672,0)]),WC=t(m,[g[223],Ba(12,0)]),XC=t(m,[g[224],Ba(13,0)]),YC=t(m,[g[225],Ba(14,0)]),ZC=g[226],Nr=new um;Or(Nr,983040,1,1);var $C=t(m,[ZC,Nr]),aD=t(m,[g[227],Ba(15,0)]),bD=t(m,[g[228],Ba(16,1)]),cD=t(m,[g[229],Ba(18,1)]),dD=g[230],Pr=new $k;oq(Pr,19,0,1);vm=t(a,[d,h,p,E,A,R,L,yb,Ub,sc,bb,Ia,Mb,jb,sb,Cb,Ga,qd,Kl,Ml,Wi,Rl,Xi,Wl,Zl,ye,$l,cm,dm,ah,hm,
im,lm,bh,bj,Af,ch,jc,cj,oa,dh,eh,Bf,Cf,fh,Df,Ef,ze,Ff,Wd,Ae,Be,Ce,Gf,vd,Hf,gh,hh,ih,wd,jh,If,Jf,kh,dj,U,Ea,xa,mm,ej,nm,om,pm,fj,qm,rm,sm,gj,De,hj,lh,ij,tm,Wb,kB,lB,mB,nB,oB,pB,qB,rB,sB,tB,uB,vB,wB,xB,yB,zB,AB,BB,CB,DB,EB,FB,GB,HB,IB,JB,KB,LB,MB,NB,OB,PB,QB,RB,SB,TB,UB,VB,WB,XB,YB,ZB,$B,aC,bC,cC,dC,eC,fC,gC,hC,iC,jC,kC,lC,mC,nC,oC,pC,qC,rC,sC,tC,uC,vC,wC,xC,yC,zC,AC,BC,CC,FC,GC,HC,IC,JC,KC,LC,MC,NC,OC,PC,QC,RC,SC,TC,UC,VC,WC,XC,YC,$C,aD,bD,cD,t(m,[dD,Pr]),t(m,[g[231],Kf(1643118592,1)]),t(m,[g[232],
Ba(20,0)]),t(m,[g[233],Ba(21,0)]),t(m,[g[234],Ba(22,0)]),t(m,[g[235],Ba(23,0)]),t(m,[g[236],Ba(24,1)]),t(m,[g[237],Kf(2113929216,1)]),t(m,[g[238],Ba(25,1)]),t(m,[g[239],Ba(26,0)]),t(m,[g[240],Ba(27,0)]),t(m,[g[241],Ba(28,1)]),t(m,[g[242],Ba(29,0)]),t(m,[g[243],Ba(30,0)])])}function ir(a,b){for(a=0;;){$g();if(a>=vm.data.length){var c=g[14];var d=g[14],e=b,f=new Yk;jq(f,c,d,e);y(f)}c=vm.data[a];c=c.data;if(b.$equals(c[0]))break;a=a+1|0}return c[1]}function Qr(a){return fc().$add0(48,57)}function Ee(){Ka.call(this);
this.$readCharsForCodePoint=0;this.$decomposedChar=this.$decomposedCharUTF16=null;this.$decomposedCharLength=0}function Lf(a,b,c){ta(a);a.$readCharsForCodePoint=1;a.$decomposedChar=b;a.$decomposedCharLength=c}function wm(a){var b;if(null===a.$decomposedCharUTF16){var c=H();for(b=0;b<a.$decomposedCharLength;)c.$append10(Mf(a.$decomposedChar.data[b])),b=b+1|0;a.$decomposedCharUTF16=c.$toString()}return a.$decomposedCharUTF16}function Rr(a){Xc(a,-1)}function Sr(){var a=new jj;ba(a);return a}function Tr(){var a=
new Ur;ba(a);return a}function Vr(a){null!==a&&void 0!==a.constructor.$meta.item||y(xd());return a.data.length}function eD(a,b){if(a.$meta.primitive){if(a==ci())return $a(b);if(a==ei())return Md(b);if(a==qg())return ob(b);if(a==rg())return ma(b);if(a==ge())return xm(b);if(a==fe())return Ib(fe(),new Float32Array(b));if(a==hi())return Ib(hi(),new Float64Array(b));if(a==gi())return Ib(gi(),new Int8Array(b))}else return Oa(a,b)}function Qp(){m.call(this);this.$mantissa0=ia;this.$sign0=this.$exponent0=
0}function mh(){mh=Q(nh);oh=Nf(g[249],0);Of=Nf(g[250],1);ym=Nf(g[251],2);zm=Nf(g[252],3);Am=Nf(g[253],4);Bm=Nf(g[254],5);Wr=t(nh,[oh,Of,ym,zm,Am,Bm])}function Nf(a,b){var c=new nh;mh();zb(c,a,b);return c}function fD(){mh();return Wr.$clone()}function ph(){la.call(this);this.$horn0=this.$claws0=0}function Pf(){Pf=Q(ph);Fe=kj(g[34],0,0,0);lj=kj(g[255],1,1,0);mj=kj(g[256],2,0,1);nj=kj(g[257],3,1,1);Xr=t(ph,[Fe,lj,mj,nj]);var a=Oa(la,10);var b=a.data;Ge();b[0]=zc;b[1]=Fe;b[2]=yd;b[3]=Fe;b[4]=Xd;b[5]=
lj;b[6]=He;b[7]=mj;b[8]=Qf;b[9]=nj;Db();Rf(a)}function kj(a,b,c,d){var e=new ph;Pf();zb(e,a,b);e.$claws0=c;e.$horn0=d;return e}function gD(){Pf();return Xr.$clone()}function Yr(){qh.call(this);this.$buf0=null;this.$count1=this.$mark0=this.$pos=0}function Zr(a){var b=new Yr;$r(b,a);return b}function as(a,b,c,d){a.$buf0=b;a.$pos=c;a.$mark0=c;a.$count1=c+d|0}function $r(a,b){as(a,b,0,b.data.length)}function oj(a,b,c,d){Oi(a,b);a.$position=c;a.$limit=d}function kc(){pd.call(this);this.$leaf=null}function Xb(a,
b,c,d){xb(a,b,c,d);a.$leaf=b}function ll(){ll=Q(bs);ml=pj()}function cs(a,b){var c="jso$functor$"+b;if(!a[c]){var d=function(){return a[b].apply(a,arguments)};a[c]=function(){return d}}return a[c]()}function qj(a,b){if("function"!==typeof a)return a;var c={};c[b]=a;return c}function ds(){J.call(this);this.$this$00=null}function es(a,b){a.$this$00=b;ja(a)}function rj(a){return 92<a?((a-32|0)-2|0)<<24>>24:34>=a?(a-32|0)<<24>>24:((a-32|0)-1|0)<<24>>24}function zp(){m.call(this);this.$_1=this.$_0=null;
this.$_2=0;this.$_3=null}function Ap(a,b,c,d,e){a.$_0=b;a.$_1=c;a.$_2=d;a.$_3=e}function fs(a,b){return a===b?1:null!==a?a.$equals(b):null!==b?0:1}function gs(a){return Xp(a).$add0(48,57)}function hs(a){return gs(a).$add0(33,64).$add0(91,96).$add0(123,126)}function is(){Pa.call(this);this.$rightToLeft=this.$leftToRight=this.$string0=null}function js(a,b){Jc(a);a.$string0=b.$toString();a.$charCount=b.$length();a.$leftToRight=ks(a.$charCount);a.$rightToLeft=ks(a.$charCount);for(b=0;b<(a.$charCount-
1|0);)a.$leftToRight.$put(a.$string0.$charAt(b),(a.$charCount-b|0)-1|0),a.$rightToLeft.$put(a.$string0.$charAt((a.$charCount-b|0)-1|0),(a.$charCount-b|0)-1|0),b=b+1|0}function Cm(){m.call(this);this.$replacement=this.$charset=null;this.$maxBytesPerChar=this.$averageBytesPerChar=0;this.$unmappableAction=this.$malformedAction=null;this.$status=0}function ls(a,b,c,d,e){Sf();a.$malformedAction=Dm;a.$unmappableAction=Dm;a:{var f;if(null!==e&&(f=e.data.length)&&f>=a.$maxBytesPerChar)break a;y(hc(g[267]))}a.$charset=
b;a.$replacement=e.$clone();a.$averageBytesPerChar=c;a.$maxBytesPerChar=d}function ms(a,b,c,d){var e=$a(1);e.data[0]=63;ls(a,b,c,d,e)}function ns(a,b){if(null!==b)return a.$malformedAction=b,a.$implOnMalformedInput(b),a;y(hc(g[268]))}function os(a,b){if(null!==b)return a.$unmappableAction=b,a.$implOnUnmappableCharacter(b),a;y(hc(g[268]))}function ps(a,b,c,d){a:{if(3!=a.$status){if(d)break a;if(2!=a.$status)break a}y(rh())}for(a.$status=d?2:1;;){try{var e=a.$encodeLoop(b,c)}catch(n){var f=ya(n);if(f instanceof
Ha){var h=new qs;Ag(h,f);y(h)}else throw n;}if(e.$isUnderflow()){if(!d)break;f=Ud(b);if(0>=f)break;e=Em(f)}else if(e.$isOverflow())break;f=e.$isUnmappable()?a.$unmappableAction:a.$malformedAction;a:{Sf();if(f!==sj)if(f===rs)break a;else break;if(Ud(c)<a.$replacement.data.length)return Ie;ss(c,a.$replacement)}b.$position0(b.$position+e.$length()|0)}return e}function ts(a,b){2!=a.$status&&4!=a.$status&&y(rh());b=a.$implFlush(b);Yb();b===Tf&&(a.$status=3);return b}function Fm(){var a=new us;ba(a);return a}
function sh(){qh.call(this);this.$in0=null}function vs(){sh.call(this);this.$buff=null}function ws(a,b){a.$in0=b;a.$buff=$a(8)}function xs(a,b,c,d){0>d&&y(Sb());if(d)if(null===a.$in0&&y(Yd()),null===b&&y(Yd()),0<=c&&c<=(b.data.length-d|0))for(;0<d;){var e=a.$in0.$read(b,c,d);0>e&&y(th());c=c+e|0;d=d-e|0}else y(Sb())}function ys(a){var b;a:for(b=0;4>b;){var c=a.$in0.$read(a.$buff,b,4-b|0);if(-1==c){b=c;break a}b=b+c|0}0>b&&y(th());return(a.$buff.data[0]&255)<<24|(a.$buff.data[1]&255)<<16|(a.$buff.data[2]&
255)<<8|a.$buff.data[3]&255}function uh(a){a=a.$in0.$read0();if(0<=a)return a&255;y(th())}function zs(a,b){var c=0;a:for(;;){if(c>=b)break a;var d=a.$in0.$skip(F(b-c|0));if(Ab(d,ia))break;c=ka(qa(F(c),d))}if(0<=c)return c;y(th())}function As(){m.call(this);this.$string1=this.$compQuantCounters=this.$consumers=this.$groupBounds=null;this.$mode=this.$previousMatch=this.$requireEnd=this.$hitEnd=this.$anchoringBounds=this.$transparentBounds=this.$startIndex=this.$rightBound=this.$leftBound=this.$valid=
this.$groupCount=0}function Bs(a,b,c,d,e,f,h){a.$previousMatch=-1;e=e+1|0;a.$groupCount=e;a.$groupBounds=ma(2*e|0);a.$consumers=ma(h);tj(a.$consumers,-1);0<f&&(a.$compQuantCounters=ma(f));tj(a.$groupBounds,-1);a.$reset(b,c,d)}function Cs(a,b){a.$valid||y(rh());0<=b&&b<a.$groupCount||y(rc(Ds(b)))}function Es(){Pa.call(this);this.$chars=null;this.$alt1=0}function Fs(a){var b=new Es;Gs(b,a);return b}function Gs(a,b){Jc(a);a.$chars=b.$getInstance();a.$alt1=b.$alt0}function Hs(){J.call(this);this.$this$01=
null}function Is(a,b){a.$this$01=b;ja(a)}function Js(a,b){if(a===b)return 1;var $supertypes=a.$meta.supertypes;for(a=0;a<$supertypes.length;){if(Js($supertypes[a],b))return 1;a=a+1|0}return 0}function Gm(a){Rg.$$enumConstants$$=hB;sf.$$enumConstants$$=iB;nh.$$enumConstants$$=fD;ph.$$enumConstants$$=gD;vh.$$enumConstants$$=Ks;wh.$$enumConstants$$=hD;xh.$$enumConstants$$=Ls;yh.$$enumConstants$$=uj;Uf.$$enumConstants$$=iD;Vf.$$enumConstants$$=jD;Wf.$$enumConstants$$=kD;zh.$$enumConstants$$=Ms;Xf.$$enumConstants$$=
lD;Ah.$$enumConstants$$=wq;Yf.$$enumConstants$$=mD;Gm=function(b){if(!b.hasOwnProperty("$$enumConstants$$"))return null;"function"===typeof b.$$enumConstants$$&&(b.$$enumConstants$$=b.$$enumConstants$$());return b.$$enumConstants$$};return Gm(a)}function eB(a,b){return setTimeout(function(){a.$run()},b)}function Hm(){m.call(this);this.$aliases=this.$canonicalName=null}function Ns(a,b,c){var d;var e=c.data;Os(b);var f=e.length;for(d=0;d<f;){var h=e[d];Os(h);d=d+1|0}a.$canonicalName=b;a.$aliases=c.$clone()}
function Os(a){var b;a.$isEmpty()&&y(Im(a));Ps(a.$charAt(0))||y(Im(a));for(b=1;b<a.$length();){var c=a.$charAt(b);switch(c){case 43:case 45:case 46:case 58:case 95:break;default:Ps(c)||y(Im(a))}b=b+1|0}}function Ps(a){a:{b:{if(!(48<=a&&57>=a||97<=a&&122>=a)){if(65>a)break b;if(90<a)break b}a=1;break a}a=0}return a}function Jm(){m.call(this);this.$name3=null}function Sf(){Sf=Q(Jm);rs=Km(g[270]);sj=Km(g[271]);Dm=Km(g[272])}function Km(a){var b=new Jm;Qs(b,a);return b}function Qs(a,b){Sf();a.$name3=
b}function Lm(){m.call(this);this.$value0=0}function Bh(){Bh=Q(Lm);Rs=Ss(1);Ts=Ss(0);ec(gi())}function Ss(a){var b=new Lm;Us(b,a);return b}function Us(a,b){Bh();a.$value0=b}function re(a){Bh();return a?Rs:Ts}function xd(){var a=new zd;ba(a);return a}function hc(a){var b=new zd;Qa(b,a);return b}function Vs(){zd.call(this);this.$charsetName=null}function Im(a){var b=new Vs;Ws(b,a);return b}function Ws(a,b){ba(a);a.$charsetName=b}function Xs(){var a=new Ys;ba(a);return a}function Ad(){le.call(this);
this.$out0=null}function Zs(a){a.$out0.$flush()}function $s(){Ad.call(this);this.$errorState=this.$autoFlush=0;this.$charset0=this.$buffer0=this.$sb=null}function at(a,b,c){a.$out0=b;a.$sb=H();a.$buffer0=ob(32);a.$autoFlush=c;vj();a.$charset0=bt}function ct(a,b,c,d){var e=b.data;var f=b.data.length;var h=c+(d-c|0)|0;d=new dt;wj(d,f,c,h);d.$start1=0;d.$readOnly=0;d.$array=b;b=$a(pb(16,Sa(e.length,1024)));e=b.data.length;f=0+b.data.length|0;c=new et;Mm(c,0,e,b,0,f);c.$direct=0;c.$readOnly2=0;e=a.$charset0.$newEncoder();
Sf();f=sj;e=ns(e,f);f=sj;for(e=os(e,f);f=ps(e,d,c,1).$isOverflow(),a.$write0(b,0,c.$position),Nm(c),f;);for(;f=ts(e,c).$isOverflow(),a.$write0(b,0,c.$position),Nm(c),f;);}function Om(a){var b=a.$sb.$length()<=a.$buffer0.data.length?a.$buffer0:ob(a.$sb.$length());a.$sb.$getChars(0,a.$sb.$length(),b,0);ct(a,b,0,a.$sb.$length());a.$sb.$setLength(0)}function Zd(){Zd=Q(ft);Pm=Qm(Rm(t(xj,[nb(8,0,24,8),nb(0,8,8,16),nb(16,8,32,16),nb(4,16,12,20),nb(20,16,36,20),nb(44,16,52,20),nb(0,20,56,32),nb(20,48,28,
52),nb(36,48,44,52),nb(16,52,48,64)])));yj=Qm(Rm(t(Xa,[g[280],g[294],g[295],g[296]])))}function nD(a){var b,c,d,e;Zd();if(64==a.$getWidth()&&64==a.$getHeight()){lc();var f=$d;var h=0;for(b=Pm.$iterator();b.$hasNext();){var n=b.$next0();for(c=n.$x1;c<n.$x2;){for(d=n.$y1;d<n.$y2;){if(e=a.$getARGB(c,d)>>24&255)e=127-(e&127)|0,f=f.$or(Sm(F(e)).$shiftLeft(7*h|0)),h=h+1|0;d=d+1|0}c=c+1|0}}if(f.$equals($d))return O(),Zb(ea,g[289]),Bd(),Je;O();Tm(ea,g[290],h,1!=h?g[81]:g[14]);a:{try{var k=Zr(f.$toByteArray());
Zd();var p,u;Zd();var w=new vs;ws(w,k);zs(w,1);var E=ys(w);if(-367025670!=E)O(),me(ea,g[276],he(-367025670),gt(F(E))),Bd(),b=Je;else{var A=uh(w);O();zj(ea,g[277],A);if(1!=A)Zb(ea,g[278]),Bd(),b=Je;else{var K=$a(255);for(p=Ch();;){var N=uh(w);if(64<=N){var R=H();for(R.$appendCodePoint(N);;){var P=uh(w);if(P&128)break;R.$appendCodePoint(P)}R.$appendCodePoint(P&127);var Y=R.$toString()}else Y=N<yj.$size()?yj.$get(N):H().$append(g[279]).$append1(N).$toString();if(g[280].$equals(Y))break;for(u=vi();;){var L=
uh(w);xs(w,K,0,L);u.$write0(K,0,L);if(255!=L)break}var La=u.$toByteArray();var qb=La.data;var yb=new Dh;var ab=qb.length;Aj(yb,La,0,ab);p.$put1(Y,yb);a=ea;var Kb=g[281];f=Y;var Ub=wb(ab),rb=1!=ab?g[81]:g[14];pa();Ca(a)&&Ma(a,Kb,t(m,[f,Ub,rb]))}Tm(ea,g[282],p.$size(),1!=p.$size()?g[283]:g[284]);b=Um(A,p)}}}catch(Lb){if(b=ya(Lb),b instanceof Eb)break a;else throw Lb;}return b}Cd(ea,g[291],b);Bd();return Je}Bd();return Je}function ht(){pd.call(this);this.$lt=null}function it(a,b,c,d,e){xb(a,b,c,d);a.$lt=
e}function jt(a,b,c,d){for(;;){if(b>=c)return-1;if(a.$lt.$isLineTerminator(d.$charAt(b)))break;b=b+1|0}return b}function Tg(){Tg=Q(kt);var a;te=ma(100);uf=ma(100);var b=2E9;var c=127;var d=0;for(a=b;50>d;){var e=te.data;var f=d+50|0;e[f]=(a>>>0)/20>>>0;uf.data[f]=c;f=(a>>>0)/10>>>0;for(a=(f>>>0)%10>>>0;f<=b&&!(f&-2147483648);)f<<=1,c=c+1|0,a<<=1;a=f+(a/10|0)|0;d=d+1|0}a=127;for(d=0;50>d;){e=0;for(c=b;214748364<c;)c>>=1,e=e+1|0,a=a+-1|0;c=10*c|0;0>=e?b=c:(b=F(b&((1<<e)-1|0)),b=ka(qa(F(c),Bb(wa(b,F(10)),
e))));e=te.data;c=(50-d|0)-1|0;e[c]=(b>>>0)/20>>>0;uf.data[c]=a;d=d+1|0}}function lt(a,b){Xb(a,b.$getInnerSet(),b.$getNext(),b.$getType());a.$innerSet.$setNext(a)}function mt(){m.call(this);this.$platformClass=this.$name4=null}function ec(a){if(null===a)return null;var b=a.classObject;null===b&&(b=new mt,b.$platformClass=a,a.classObject=b);return b}function nt(a){a.$platformClass.$clinit()}function Gl(){m.call(this);this.$data0=null;this.$length1=0}function ot(){var a=new Gl;pt(a);return a}function pt(a){a.$data0=
ma(0)}function gr(a,b){a.$data0=ma(((b+32|0)-1|0)/32|0)}function Bj(a,b){return(a=b%32|0)?-1>>>(32-a|0):0}function Cj(a,b){if(!(a.$data0.data.length>=b)){var c=pb((3*b|0)/2|0,(2*a.$data0.data.length|0)+1|0),d;b=a.$data0.data;var e=ma(c);c=Sa(c,b.length);for(d=0;d<c;)e.data[d]=b[d],d=d+1|0;a.$data0=e}}function Eh(a){var b=(a.$length1+31|0)/32|0;a.$length1=32*b|0;b=b-1|0;a:{for(;;){if(0>b)break a;var c=Lk(a.$data0.data[b]);if(32>c)break;b=b+-1|0;a.$length1=a.$length1-32|0}a.$length1=a.$length1-c|0}}
function qt(){J.call(this);this.$this$02=null}function rt(a,b){a.$this$02=b;ja(a)}function Vm(){Hc.call(this);this.$value1=0}function Fh(){Fh=Q(Vm);ec(fe())}function st(a,b){Fh();a.$value1=b}function Ya(a){Fh();var b=new Vm;st(b,a);return b}function Uq(a,b){var c;a=a.data;var d=ob(b);b=Sa(b,a.length);for(c=0;c<b;)d.data[c]=a[c],c=c+1|0;return d}function wi(a,b){var c;a=a.data;var d=$a(b);b=Sa(b,a.length);for(c=0;c<b;)d.data[c]=a[c],c=c+1|0;return d}function tt(a,b){var c=a.data;a=Od(a).$getComponentType();
null===a&&y(Yd());null===Wm&&(Wm=ld("void","V"));a===ec(Wm)&&y(xd());if(0>b){var d=new ut;ba(d);y(d)}a=eD(a.$getPlatformClass(),b);b=Sa(b,c.length);for(d=0;d<b;)a.data[d]=c[d],d=d+1|0;return a}function tj(a,b){var c=0,d=a.data.length;for(c>d&&y(xd());c<d;){var e=a.data;var f=c+1|0;e[c]=b;c=f}}function Lq(a,b){a:{var c=0,d=a.data.length;var e=Va(c,d);0<e&&y(xd());if(e){for(d=d-1|0;;){var f=a.data;e=(c+d|0)/2|0;f=f[e];if(f==b)break;if(b>=f){if(c=e+1|0,c>d){a=(-e|0)-2|0;break a}}else if(d=e-1|0,d<c){a=
(-e|0)-1|0;break a}}a=e}else a=-1}return a}function Dd(){Pa.call(this);this.$ch=0}function Xm(a){var b=new Dd;vt(b,a);return b}function vt(a,b){Jc(a);a.$ch=b}function wt(){J.call(this);this.$val$curAlt=0;this.$this$03=this.$val$cc=null}function xt(a,b,c,d){a.$this$03=b;a.$val$curAlt=c;a.$val$cc=d;ja(a)}function yt(){J.call(this);this.$val$curAlt0=0;this.$this$04=this.$val$cc0=this.$val$nb=null}function zt(a,b,c,d,e){a.$this$04=b;a.$val$curAlt0=c;a.$val$nb=d;a.$val$cc0=e;ja(a)}function At(){J.call(this);
this.$this$05=this.$val$cc1=null}function Bt(a,b,c){a.$this$05=b;a.$val$cc1=c;ja(a)}function Ct(){J.call(this);this.$val$curAlt1=0;this.$this$06=this.$val$cc2=null}function Dt(a,b,c,d){a.$this$06=b;a.$val$curAlt1=c;a.$val$cc2=d;ja(a)}function Et(){J.call(this);this.$this$07=this.$val$clazz=null}function Ft(a,b,c){a.$this$07=b;a.$val$clazz=c;ja(a)}function Gt(){J.call(this);this.$val$clazz0=null;this.$val$curAlt2=0;this.$this$08=null}function Ht(a,b,c,d){a.$this$08=b;a.$val$clazz0=c;a.$val$curAlt2=
d;ja(a)}function It(){J.call(this);this.$val$curAlt3=0;this.$this$09=this.$val$cc3=this.$val$nb0=null}function Jt(a,b,c,d,e){a.$this$09=b;a.$val$curAlt3=c;a.$val$nb0=d;a.$val$cc3=e;ja(a)}function Kt(){J.call(this);this.$this$010=this.$val$clazz1=null}function Lt(a,b,c){a.$this$010=b;a.$val$clazz1=c;ja(a)}function Ed(){Gh.call(this);this.$modCount=0}function Mt(){Ka.call(this);this.$lt0=null}function Nt(a,b){ta(a);a.$lt0=b}function Ot(){J.call(this);this.$val$clazz2=null;this.$val$curAlt4=0;this.$this$011=
null}function Pt(a,b,c,d){a.$this$011=b;a.$val$clazz2=c;a.$val$curAlt4=d;ja(a)}function W(){W=Q(Ym);ec(qg());Oa(Ym,128)}function Qt(a){W();var b=new Xa;var c=ob(1);c.data[0]=a;Zm(b,c);return b}function $m(a){W();return 65536<=a&&1114111>=a?1:0}function Fb(a){W();return 55296!=(a&64512)?0:1}function $b(a){W();return 56320!=(a&64512)?0:1}function Rt(a){W();return Fb(a)||$b(a)?1:0}function Dj(a,b){W();return Fb(a)&&$b(b)?1:0}function cd(a,b){W();return((a&1023)<<10|b&1023)+65536|0}function Wg(a){W();
return(55296|(a-65536|0)>>10&1023)&65535}function Xg(a){W();return(56320|a&1023)&65535}function ae(a){W();return Zf(a)&65535}function Zf(a){W();return String.fromCharCode(a).toLowerCase().charCodeAt(0)}function be(a){W();return $f(a)&65535}function $f(a){W();return String.fromCharCode(a).toUpperCase().charCodeAt(0)}function Ej(a,b){W();W();2<=b&&36>=b?(a=Kp(a),a>=b&&(a=-1),b=a):b=-1;return b}function Kp(a){var b,c,d;W();W();if(null===an){var e;var f=(null!==St().value?vb(St().value):null).$toCharArray();
var h=new Tt;h.$characters0=f;f=Ut(h);var n=ma(2*f|0);for(e=d=c=b=0;e<f;){var k=n.data;c=c+Vt(h)|0;d=d+Vt(h)|0;var p=b+1|0;k[b]=c;b=p+1|0;k[p]=d;e=e+1|0}an=n}h=an.data;f=0;for(n=(h.length/2|0)-1|0;n>=f;)if(b=(f+n|0)/2|0,c=2*b|0,d=h[c],d=Va(a,d),0<d)f=b+1|0;else{if(0<=d)return h[c+1|0];n=b-1|0}return-1}function bf(a,b){W();return 2<=b&&36>=b&&a<b?10>a?(48+a|0)&65535:((97+a|0)-10|0)&65535:0}function St(){W();null===bn&&(bn={value:"{?*% %%%%%%%%%%%%%%%%%%A%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%=,#%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%_H#T#%%%%%%%%%%%%%%%%%%s+G%%%%%%%%%%%%%%%%%%_1G%%%%%%%%%%%%%%%%%%{CG%%%%%%%%%%%%%%%%%%2+G%%%%%%%%%%%%%%%%%%2+G%%%%%%%%%%%%%%%%%%2+G%%%%%%%%%%%%%%%%%%2+G%%%%%%%%%%%%%%%%%%2+G%%%%%%%%%%%%%%%%%%2+G%%%%%%%%%%%%%%%%%%2+G%%%%%%%%%%%%%%%%%%2+G%%%%%%%%%%%%%%%%%%2+G%%%%%%%%%%%%%%%%%%6)G%%%%%%%%%%%%%%%%%%2+G%%%%%%%%%%%%%%%%%%*'G%%%%%%%%%%%%%%%%%%.9G%%%%%%%%%%%%%%%%%%*'G%%%%%%%%%%%%%%%%%%!i#G%%%%%%%%%%%%%%%%%%c#G%%%%%%%%%%%%%%%%%%*;G%%%%%%%%%%%%%%%%%%Z+G%%%%%%%%%%%%%%%%%%:/G%%%%%%%%%%%%%%%%%%=G%%%%%%%%%%%%%%%%%%{/G%%%%%%%%%%%%%%%%%%k'G%%%%%%%%%%%%%%%%%%s+G%%%%%%%%%%%%%%%%%%=G%%%%%%%%%%%%%%%%%%R@dG%%%%%%%%%%%%%%%%%%R[G%%%%%%%%%%%%%%%%%%c#G%%%%%%%%%%%%%%%%%%_1G%%%%%%%%%%%%%%%%%%!#G%%%%%%%%%%%%%%%%%%k'G%%%%%%%%%%%%%%%%%%cCG%%%%%%%%%%%%%%%%%%o*IG%%%%%%%%%%%%%%%%%%A%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%=,#%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%c:#T#%%%%%%%%%%%%%%%%%%w&%G%%%%%%%%%%%%%%%%%%BhG%%%%%%%%%%%%%%%%%%Z+G%%%%%%%%%%%%%%%%%%_%G%%%%%%%%%%%%%%%%%%>-G%%%%%%%%%%%%%%%%%%.9G%%%%%%%%%%%%%%%%%%w=G%%%%%%%%%%%%%%%%%%2+G%%%%%%%%%%%%%%%%%%>AG%%%%%%%%%%%%%%%%%%N)G%%%%%%%%%%%%%%%%%%N)G%%%%%%%%%%%%%%%%%%FEG%%%%%%%%%%%%%%%%%%slG%%%%%%%%%%%%%%%%%%g5G%%%%%%%%%%%%%%%%%%*'G%%%%%%%%%%%%%%%%%%sTEG%%%%%%%%%%%%%%%%%%&5G%%%%%%%%%%%%%%%%%%28UG%%%%%%%%%%%%%%%%%%%G%%%%%%%%%%%%%%%%%%%G%%%%%%%%%%%%%%%%%%%G%%%%%%%%%%%%%%%%%%%G%%%%%%%%%%%%%%%%%%!8%G%%%%%%%%%%%%%%%%%%FEG%%%%%%%%%%%%%%%%%%VR#G%%%%%%%%%%%%%%%%%%"});
return bn}function Wt(){W();null===cn&&(cn={value:"PA-Y$;Y$679:95Y#J+Y#Z$Y#B;697<8<C;6:7:PB-9[%=9<=&>:1=<=:L#<#Y#<,&?L$9B8:B(C9:C)!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!C#!#!#!#!#!#!#!#!C#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#B##!#!C$B##!#B##B$C#B%#B##B$C$B##B##!#!#B##!C#!#B##B$#!#B#C#&!C$F%!$#!$#!$#!#!#!#!#!#!#!#!C#!#!#!#!#!#!#!#!#!C#!$#!#B$#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!C(B##B#C#!#B%#!#!#!#!Cg&C<E3]%E-]/E&](%<%]2b'Q! !#!#%<!#A#%C$9!A%]#!9B$ ! B##B2 B*CD!C#B$C$!#!#!#!#!#!#!#!#!#!#!#!C&!#:!#B#C#BTCQ!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#=G&H#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#B##!#!#!#!#!#!C#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!# BGA#%Y'CJ95A#^#; GN5'9G#9G#9'A)F<A%F%Y#A,Q'Z$Y#;Y#^#G,91 Y#FA%F+G6J+Y%F#'b&D! 9&G(1=G'E#G#=G%F#J+F$^#&Y/ 1&'F?G<A#b&:! G,&A/J+FBG*E#=Y$%A#'[#F7G%%G*%G$%G&A#Y0 F:G$A#9 F,AVF6 F)A6G01GA)FW')'&I$G)I%'I#&G(F+G#Y#J+9%F0'I# F)A#F#A#F7 F( &A$F%A#'&I$G%A#I#A#I#'&A))A%F# F$G#A#J+F#[#L'=;&9'A#G#) F'A%F#A#F7 F( F# F# F#A#' I$G#A%G#A#G$A$'A(F% &A(J+G#F$'9A+G#) F* F$ F7 F( F# F&A#'&I$G& G#) I#'A#&A0F#G#A#J+9;A(&G' 'I# F)A#F#A#F7 F( F# F&A#'&)')G%A#I#A#I#'A)')A%F# F$G#A#J+=&L'A+'& F'A$F$ F%A$F# & F#A$F#A$F$A$F-A%I#'I#A$I$ I$'A#&A')A/J+L$^';=A&'I$'F) F$ F8 F1A$&G$I% G$ G%A(G# F$A&F#G#A#J+A(9L(=&'I#9F) F$ F8 F+ F&A#'&)'I& 'I# I#G#A(I#A(& F#G#A#J+ F#A.G#I# F) F$ FJG#&I$G% I$ I$'&=A%F$)L(F$G#A#J+L*=F'A#I# F3A$F9 F* &A#F(A$'A%I$G$ ' I)A'J+A#I#9A-FQ'F#G(A%;F'%G)9J+Y#AFF# & F& F9 & F+'F#G*&A#F& % G'A#J+A#F%AA&^$Y0=9^$G#^'J+L+='='='6767I#F) FEA%G/)G&9G#F&G, GE ^)'^' ^#Y&^%Y#AFFLI#G%)G')G#I#G#&J+Y'F'I#G#F%G$&I$F#I(F$G%F.'I#G#I''&)J+I$'^#BG !A&!A#CL9%C$b&*&  F%A#F( & F%A#FJ F%A#FB F%A#F( & F%A#F0 FZ F%A#FeA#G$Y*L5A$F1^+A'b!7! A#C'A#5b&M* =9F2-F;67A$FmY$K$F)A(F. F%G$A,F3G$Y#A*F3G#A-F. F$ G#A-FUG#)G(I)'I#G,Y$%Y$;&'A#J+A'L+A'Y'5Y%G$1 J+A'FD%FVA(F&G#FC'&A&FhA+F@ G$I%G#I$A%I#'I'G$A%=A$Y#J+F?A#F&A,FMA%F;A'J+,A$^CF8G#I#'A#Y#FV)')G( ')'I#G)I'G+A#'J+A'J+A'Y(%Y'A#G/(AcG%)FP')G&)'I&'I#F(A%J+Y(^+G*^*A$G#)F?)G%I#G#)G$F#J+FM')G#I$')G$I#A)Y%FEI)G)I#G#A$Y&J+A$F$J+F?E'Y#C*A(BLA#B$Y)A)G$9G.)G(F%'F''F#)G#&A&CMEaC.%CCEFG[ G&!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!C*!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!C*B)C'A#B'A#C)B)C)B)C'A#B'A#C) ! ! ! !C)B)C/A#C)D)C)D)C)D)C& C#B%$<#]$C$ C#B%$]$C%A#C#B% ]$C)B&]$A#C$ C#B%$]# M,Q&U'Y#>?6_#?6>Y)./Q&-Y*>?Y%X#Y$:67Y,:98Y+-Q& Q+,%A#L'Z$67%L+Z$67 E.A$[AA1G.H%'H$G-A0^#!^%!^##B$C#B$#=!^#:B&^'!=!=!=B%=#B%#F%#^#C#B#Z&!C%=:^##=L1KD!#K%,^#A%Z&^&Z#^%:^#:^#:^(:^@Z#^#:=:^@b:-% ^)6767^5Z#^(67b=2! :^?Z:^IZ'^gA:^,A6L^^pL7b=X# :^*:^WZ)b=P! :b=Y$ 67676767676767L?^MZ&67Z@6767676767Z1b= % b:$# 6767676767676767676767Za6767ZA67b:#% ^QZ6^#Z'^HA#^AA#b=I! BP CP !#B$C#!#!#!#B%#!C#!C'E#B$#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!C#^'!#!#G$!#A&Y%,Y#CG #A&#A#FYA(%9A/'F8A*F( F( F( F( F( F( F( F( GAY#>?>?Y$>?9>?Y*5Y#59>?Y#>?67676767Y&%Y+U#Y%596Y.AQ^; b=:! A-b=7$ A;^-A%-Y$=%&+6767676767^#6767676756W#=K*G%I#5E&^#K$%&9^# b&7! A#G#]#E#&5b&;! 9E$&A&FL b&?!  ^#L%^+F<A&^EA-F1^@ L+^?L)=L0^AL+^HL0b= & &b UG!&A+^b&b   %b O(!&A1F6%b&X2 A$^XA*FIE'Y#b&-% %Y$F1J+F#A5!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#&'H$9G+9%!#!#!#!#!#!#!#!#!#!#!#!#!#!#E#G#FhK+G#Y'A)]8E*]#!#!#!#!#!#!#!C$!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#!#%C)!#!#B##!#!#!#!#%]#!#!#&!#!C$!#!#!#!#!#!#!#!#!#!#B&#B&#!#!#!#!#!#A#!#B$AQ&E##F('F$'F%'F8I#G#)^%A%L'^#;=A'FUY%A)I#FSI1G#A)Y#J+A'G3F'Y$&9F#'J+F=G)Y#F8G,I#A,9F>A$G$)FP'I#G%I#G#I$Y. %J+A%Y#F&'%F*J+F& FJG'I#G#I#G#A*F$'F)')A#J+A#Y%F1%F'^$&)')FS'&G$F#G#F&G#&'&A9F#%Y#F,)G#I#Y#&E#)'A+F'A#F'A#F'A*F( F( CL<E%C)A)b#1! FDI#'I#'I#9)'A#J+A'&b CO#&A-F8A%FRA%4b `. T#b `! T#b `0 43b `D!3b&O& A#b&K! AGC(A-C&A&&'F+:F. F& & F# F# b&M! ]1A2b&L& 76A1FbA#FWAIF-;=A#G1Y(679A'G19U#X#6767676767676767Y#67Y%X$Y$ Y%5676767Y$:5Z$ 9;Y#A%F& b&(# A#1 Y$;Y$679:95Y#J+Y#Z$Y#B;697<8<C;6:7:67967Y#F+%FNE#F@A$F'A#F'A#F'A#F$A$[#:<=[# =Z%^#A+Q$^#A#F- F; F4 F# F0A#F/ACb&]! A&Y$A%LNA$^*KVL%^2L#^$ ^-A%=AP^N'b ## F>A$FRA0'L<A%FAL%A*F5+F)+A&FGG&A&F? 9FEA%F)9K&AKBICIFpA#J+A'BEA%CEA%FIA)FUA,9b 1# b&X% A*F7A+F)b 9# F'A#& FM F#A$&A#F8 9L)F8^#L(F@A)L*AQF4 F#A&L&F7L'A$9F;A&9AbFYA%L#F#L1A#LO&G$ G#A&G%F% F$ F>A#G$A%'L*A(Y*A(F>L#9F>L$AAF)=F=G#A%L&Y(A*FWA$Y(F7A#L)F4A&L)F3A(Y%A-L(b 1! FkAXBTA.CTA(L'FEG%A)J+b G% L@b !# F>L+&A)F7G,L%Y&b '# F8A*)')FVG0Y(A%L5J+A0G$)FNI$G%I#G#Y#1Y%A,1A#F:A(J+A'G$FEG&)G) J+Y%&I#A*FD'Y#&A*G#)FQI$G*I#F%Y%G%9A#J+&9&Y$ L5A,F3 F:I$G$I#')G#Y''AcF( & F% F0 F+9A'FP'I$G)A&J+A'G#I# F)A#F#A#F7 F( F# F& G#&I#'I%A#I#A#I$A#&A')A&F&I#A#G(A$G&b ,# FVI$G)I#G$)'F%Y&J+ 9 9'&AAFQI$G')'I%G#)G#F#9&A)J+b G# FPI$G%A#I%G#)G#Y8F%G#ACFQI$G)I#')G#Y$&A,J+A'Y.A4FL')'I#G')'&A(J+AWF<A#G$I#G%)G&A%J+L#Y$=b  $ FMI$G*)G#9b E! BACAJ+L*A-&b A# F)A#FHI$G%A#G#I%'&9&)A<&G+FIG')&G%Y)'A)&G'I#G$FOG.)G#Y$&Y&A>FZb (% F* FF)G( G')'&Y&A+J+L4A$Y#F?A#G7 )G()G#)G#AkF( F# FGG'A$' G# G(&'A)J+A'F' F# FAI& G# I#')'&A(J+b W% F4G#I#Y#b ($ L6^)[%^2A.9b&;/ b G! b+P!  Y&A,b&%$ b ^K b&P1  Q*b (a b&(* b Z'#b&Z) A(F@ J+A%Y#b A! F?A#G&9A+FQG(Y&^%E%9=A+J+ L( F6A&F4b Q+ BACAL8Y%b F! FmA%'&IXA(G%E.AbE#9%A=&b W@!&A)b&T, b .5#b&@% ARF$A2F%A)b&-' b %E b&L! A&F.A$F*A(F+A#=G#9Q%b =.!b=W$ A+^HA#^^I#G$^$I'Q)G)^#G(^?G%^]A8^dG$=b ;# L5A-b=8! A*L:b (# B;C;B;C( C3B;C;! B#A#!A#B#A#B% B)C% # C( C,B;C;B# B%A#B) B( C;B# B% B& !A$B( C;B;C;B;C;B;C;B;C;B;C;B;C=A#B::C::C'B::C::C'B::C::C'B::C::C'B::C::C'!#A#JSb= ) GX^%GS^)'^/'^#Y&A0G& G0b 16 G( G2A#G( G# G&b 6$ FNA$G(E(A#J+A%&=b Q& FMG%J+A&;b  5 b&&$ A#L*G(AJBCCCG(%A%J+A%Y#b 2- L]=L$;L%AnLN=L0b #$ F% F< F# &A#& F+ F% & &A'&A%& & & F$ F# &A#& & & & & F# &A#F% F( F% F% & F+ F2A&F$ F& F2AUZ#b /% ^MA%b=E! A-^0A#^0 ^0 ^FA+L.A$b=>! A$^_AZ^>A.^MA%^*A(^#A/^'b ;# b=]$ ]&b=7, A+^.A$^,A&b=U! A-b=:! A(^-A5^-A%^YA)^+A'^IA)^?b 3! ^- b=F!  ^%A$^JA#^'A$^>A#b=(# A-^/A#^%A%^$A&^$A.^'b K6 &b   %b   %b 6<#&AJ&b T !&A,&b =$ &A#&b  ;!&A/&b PU!&b @Q b&?) b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b   %b D8 1A?b1A! b  # b'Q$ b   %b   %b   %b 1Y$3b   %b   %b   %b ^a$3A#3b   %b   %b   %b ^a$3"});
return cn}function Mf(a){W();if(65536>a){var b=ob(1);b.data[0]=a&65535;return b}return qp([Wg(a),Xg(a)])}function Fj(a){W();return ac(a)}function ac(a){var b,c;W();W();if(0<a&&65535>=a&&Rt(a&65535))return 19;W();if(null===dn){var d=null!==Wt().value?vb(Wt().value):null;var e,f,h;var n=Oa(en,16384);var k=$a(16384);for(f=c=e=b=0;f<d.$length();){var p=rj(d.$charAt(f));if(64==p){f=f+1|0;p=rj(d.$charAt(f));var u=0;var w=1;for(h=0;3>h;){f=f+1|0;var E=rj(d.$charAt(f));u|=Jb(w,E);w=64*w|0;h=h+1|0}}else 32>
p?u=1:(p=(p-32|0)<<24>>24,f=f+1|0,u=rj(d.$charAt(f)));if(!p&&128<=u){if(0<b){var A=n.data;w=e+1|0;A[e]=Xt(c,c+b|0,wi(k,b));e=w}c=c+(b+u|0)|0;b=0}else{h=k.data;w=b+u|0;w<h.length?E=e:(A=n.data,E=e+1|0,A[e]=Xt(c,c+b|0,wi(k,b)),c=c+w|0,b=0);for(;;){w=u+-1|0;if(0>=u)break;e=b+1|0;h[b]=p;b=e;u=w}e=E}f=f+1|0}dn=tt(n,e)}d=dn.data;n=0;for(k=d.length-1|0;n<=k;)if(b=(n+k|0)/2|0,c=d[b],a>=c.$end1)n=b+1|0;else{if(a>=c.$start0)return c.$data1.data[a-c.$start0|0];k=b-1|0}return 0}function Yt(a){W();return Zt(a)}
function Zt(a){W();a:{switch(ac(a)){case 1:case 2:case 3:case 4:case 5:case 9:break;case 6:case 7:case 8:break a;default:break a}return 1}return 0}function Hh(a){W();a:{if(!(0<=a&&8>=a||14<=a&&27>=a)){if(127>a)break a;if(159<a)break a}return 1}return 16!=ac(a)?0:1}function $t(a){W();switch(ac(a)){case 12:case 13:case 14:break;default:return 0}return 1}function au(a){W();switch(a){case 9:case 10:case 11:case 12:case 13:case 28:case 29:case 30:case 31:break;case 160:case 8199:case 8239:return 0;default:return $t(a)}return 1}
function Ke(){m.call(this);this.$cachedKeySet=null}function bu(){Pa.call(this);this.$supplement=this.$ch0=0}function cu(a){var b=new bu;du(b,a);return b}function du(a,b){Jc(a);a.$ch0=b;a.$supplement=Ih(b)}function Fd(){Pa.call(this);this.$ch1=this.$low=this.$high=0}function eu(a,b){Jc(a);a.$charCount=2;a.$ch1=b;b=Mf(b).data;a.$high=b[0];a.$low=b[1]}function um(){M.call(this);this.$containsAllSurrogates0=this.$mayContainSupplCodepoints1=this.$category0=0}function Kf(a,b){var c=new um;fu(c,a,b);return c}
function fu(a,b,c){a.$mayContainSupplCodepoints1=c;a.$category0=b}function Or(a,b,c,d){a.$containsAllSurrogates0=d;a.$mayContainSupplCodepoints1=c;a.$category0=b}function gu(){Ed.call(this);this.$val$list=null}function fn(a){return a&1?null!==hn?hn:hn=new iu:null!==gn?gn:gn=new hu}function wj(a,b,c,d){Oi(a,b);a.$position=c;a.$limit=d}function dt(){jn.call(this);this.$start1=this.$readOnly=0;this.$array=null}function ju(){J.call(this);this.$this$012=null}function ku(a,b){a.$this$012=b;ja(a)}function lu(){J.call(this);
this.$this$013=null}function mu(a,b){a.$this$013=b;ja(a)}function Dh(){m.call(this);this.$arr=null;this.$len=this.$ofs=0}function ce(){ce=Q(Dh);Jh=kn($a(0))}function kn(a){var b=new Dh;nu(b,a);return b}function nu(a,b){ce();Aj(a,b,0,b.data.length)}function Aj(a,b,c,d){ce();0>c&&y(hc(g[308]));var e=b.data.length;c>e&&y(hc(g[309]));(c+d|0)<=e?(a.$arr=b,a.$ofs=c,a.$len=d):y(hc(g[310]))}function ou(a,b){if(b<a.$len)return a.$arr.data[a.$ofs+b|0];y(rc(H().$append1(b).$append(g[311]).$append1(a.$len).$toString()))}
function pu(a,b,c){var d=a.$arr;a=a.$ofs+b|0;b=new Dh;Aj(b,d,a,c);return b}function qu(a){var b=a.$arr,c=a.$ofs;a=a.$len;ce();var d=$a(a);Pc(b,c,d,0,a);return d}function ru(a,b){b.$write0(a.$arr,a.$ofs,a.$len)}function Gj(a){var b,c;ce();var d=vi();for(c=b=0;c<a.$length();){var e=a.$charAt(c);if(b)93==e?b=0:d.$write(e&255);else if(91==e)b=1;else{c=c+1|0;var f=a.$charAt(c);e=Ej(e,16);f=Ej(f,16);f|=e<<4;d.$write(f)}c=c+1|0}return kn(d.$toByteArray())}function su(){J.call(this);this.$this$014=null}function tu(a,
b){a.$this$014=b;ja(a)}function uu(){va.call(this);this.$consCounter0=0}function vu(a,b){ta(a);a.$consCounter0=b}function wu(){Pa.call(this);this.$ch2=0}function xu(a){var b=new wu;yu(b,a);return b}function yu(a,b){Jc(a);a.$ch2=ae(be(b))}function zu(){m.call(this);this.$os=this.$fhcrc=this.$text=0;this.$comment=this.$name5=this.$extra=null;this.$crc=ia;this.$done=0;this.$mtime=ia}function Au(a){a.$text=0;a.$fhcrc=0;a.$os=255;a.$done=0;a.$mtime=ia}function Bu(){Tb.call(this);this.$index0=0}function Hj(){Ka.call(this);
this.$low0=0}function Cu(a){var b=new Hj;Du(b,a);return b}function Du(a,b){ta(a);a.$low0=b}function Eu(a){var b=new Fu;Gu(b,a);return b}function Gu(a,b){b=Ij(b);Qa(a,b)}function Hu(a,b,c,d){a.$out0=b;null!==b&&null!==c?(0>=d&&y(xd()),a.$def=c,a.$buf1=$a(d)):y(Yd())}function ag(){mc.call(this);this.$quantifier=null;this.$setCounter=0}function bg(a,b,c,d,e,f){xb(a,c,d,e);a.$quantifier=b;a.$setCounter=f}function Iu(){Ed.call(this);this.$array0=null;this.$size0=0}function pj(){var a=new Iu;Ju(a);return a}
function Ju(a){Ku(a,10)}function Ku(a,b){a.$array0=Oa(m,b)}function Bp(){var a=new Lu;ba(a);return a}function tb(){tb=Q(vh);Bi=Le(g[319],0);Lg=Le(g[320],1);Hi=Le(g[321],2);ln=Le(g[322],3);Lc=Le(g[323],4);mn=Le(g[324],5);oe=Le(g[325],6);Mu=t(vh,[Bi,Lg,Hi,ln,Lc,mn,oe])}function Le(a,b){var c=new vh;tb();zb(c,a,b);return c}function Ks(){tb();return Mu.$clone()}function Me(){kc.call(this);this.$quantifier0=null}function cg(a,b,c,d,e){Xb(a,c,d,e);a.$quantifier0=b}function Nu(a,b){var c=b>>5;b&=31;var d=
(a.$numberLength+c|0)+(b?1:0)|0;var e=ma(d);var f=a.$digits;a:if(b){var h=e.data;var n=32-b|0;var k=h.length-1|0;for(h[k]=0;;){if(k<=c)break a;var p=f.data;var u=h[k];var w=(k-c|0)-1|0;h[k]=u|p[w]>>>n;h[k-1|0]=p[w]<<b;k=k+-1|0}}else Pc(f,0,e,c,e.data.length-c|0);for(k=0;k<c;)e.data[k]=0,k=k+1|0;a=Gd(a.$sign1,d,e);de(a);return a}function Ou(a,b){var c=b>>5;b&=31;if(c>=a.$numberLength)return 0<=a.$sign1?(lc(),a=$d):(lc(),a=ee),a;a:{var d=a.$numberLength-c|0;var e=d+1|0;var f=ma(e);var h=a.$digits;var n=
b;var k,p;for(k=0;k<c;)k=k+1|0;if(n){h=h.data;k=32-n|0;for(p=0;p<(d-1|0);){var u=f.data;var w=p+c|0;u[p]=h[w]>>>n|h[w+1|0]<<k;p=p+1|0}f.data[p]=h[p+c|0]>>>n}else Pc(h,c,f,0,d);if(0<=a.$sign1)e=d;else{for(n=0;;){h=Va(n,c);if(0<=h)break;if(a.$digits.data[n])break;n=n+1|0}if(0<=h){if(0>=b){e=d;break a}if(!(a.$digits.data[n]<<(32-b|0))){e=d;break a}}for(b=0;;){c=Va(b,d);if(0<=c)break;n=f.data;if(-1!=n[b])break;n[b]=0;b=b+1|0}c&&(e=d);n=f.data;n[b]=n[b]+1|0}}a=Gd(a.$sign1,e,f);de(a);return a}function Qc(){Ka.call(this);
this.$chars0=null;this.$alt2=0}function Pu(a){var b=new Qc;Jj(b,a);return b}function Jj(a,b){ta(a);a.$chars0=b.$getInstance();a.$alt2=b.$alt0}function Xa(){m.call(this);this.$characters=null;this.$hashCode1=0}function Ne(){Ne=Q(Xa);new Qu}function Xe(a){var b=new Xa;Zm(b,a);return b}function Yg(a,b,c){var d=new Xa;nn(d,a,b,c);return d}function Ru(a,b,c){var d=new Xa;Su(d,a,b,c);return d}function Zm(a,b){var c;Ne();b=b.data;var d=b.length;a.$characters=ob(d);for(c=0;c<d;)a.$characters.data[c]=b[c],
c=c+1|0}function nn(a,b,c,d){var e;Ne();a.$characters=ob(d);for(e=0;e<d;){var f=b.data;a.$characters.data[e]=f[e+c|0];e=e+1|0}}function Su(a,b,c,d){var e,f;Ne();a.$characters=ob(2*d|0);for(f=e=0;f<d;){var h=b.data;var n=c+1|0;c=h[c];if(65536>c){h=a.$characters.data;var k=e+1|0;h[e]=c&65535}else{h=a.$characters.data;var p=e+1|0;h[e]=Wg(c);h=a.$characters.data;k=p+1|0;h[p]=Xg(c)}f=f+1|0;c=n;e=k}e<a.$characters.data.length&&(a.$characters=Uq(a.$characters,e))}function Ij(a){Ne();return null===a?g[43]:
a.$toString()}function Ds(a){Ne();return H().$append1(a).$toString()}function Kj(){Kj=Q(on);var a=new on;Kj();Tu=a}function Uu(){pn.call(this);this.$start2=this.$readOnly1=0;this.$array1=null}function qn(){Cm.call(this);this.$outArray=this.$inArray=null}function Vu(a,b,c,d){ms(a,b,c,d);a.$inArray=ob(512);a.$outArray=$a(512)}function Wu(a,b){Vu(a,b,2,4)}function Kh(){m.call(this);this.$lock=null}function Xu(a){a.$lock=a}function Yu(a,b){null!==b?a.$lock=b:y(Yd())}function Zu(){Kh.call(this);this.$buf2=
null}function $u(a){Xu(a);var b=new El;Td(b,16);a.$buf2=b;a.$lock=a.$buf2}function rn(){m.call(this);this.$next_in=null;this.$avail_in=this.$next_in_index=0;this.$total_in=ia;this.$next_out=null;this.$avail_out=this.$next_out_index=0;this.$total_out=ia;this.$dstate=this.$msg=null;this.$data_type=0;this.$adler=null}function av(a){var b=new bv;cv(b);a.$adler=b}function vj(){vj=Q(sn);var a=new sn;vj();Ns(a,g[328],Oa(Xa,0));bt=a}function dv(){va.call(this);this.$consCounter1=0}function ev(a,b){ta(a);
a.$consCounter1=b}function fv(){m.call(this);this.$out1=this.$dosTmp=this.$crcTmp=this.$tmp=this.$dosRoot=this.$root=this.$img=null}function gv(){gv=Q(fv);Gj(g[330]);Gj(g[331]);Gj(g[332]);Gj(g[333])}function hv(){J.call(this);this.$this$015=null}function iv(a,b){a.$this$015=b;ja(a)}function Lh(){m.call(this);this.$expectedModCount=this.$position3=0;this.$associatedMap=this.$prevEntry=this.$currentEntry=this.$futureEntry=null}function Mh(a,b){a.$associatedMap=b;a.$expectedModCount=b.$modCount0;a.$futureEntry=
null}function jv(a){a.$expectedModCount!=a.$associatedMap.$modCount0&&y(kv())}function tn(a){jv(a);a.$hasNext()||y(Xs());if(null===a.$futureEntry){var b=a.$associatedMap.$elementData.data;var c=a.$position3;a.$position3=c+1|0;a.$currentEntry=b[c];a.$futureEntry=a.$currentEntry.$next1;a.$prevEntry=null}else null!==a.$currentEntry&&(a.$prevEntry=a.$currentEntry),a.$currentEntry=a.$futureEntry,a.$futureEntry=a.$futureEntry.$next1}function oD(a,b){if(b.$sign1&&a.$sign1){lc();if(b.$equals(ee))return a;
if(a.$equals(ee))return b;if(0<a.$sign1){if(0>=b.$sign1)return lv(a,b);var c;var d=Sa(a.$numberLength,b.$numberLength);var e=pb(a.$getFirstNonzeroDigit(),b.$getFirstNonzeroDigit());if(e>=d)a=$d;else{for(c=ma(d);e<d;)c.data[e]=a.$digits.data[e]&b.$digits.data[e],e=e+1|0;a=Gd(1,d,c);de(a)}return a}return 0<b.$sign1?lv(b,a):a.$numberLength<=b.$numberLength?mv(b,a):mv(a,b)}lc();return $d}function lv(a,b){var c=a.$getFirstNonzeroDigit();var d=b.$getFirstNonzeroDigit();if(d>=a.$numberLength)return $d;var e=
a.$numberLength;var f=ma(e);c=pb(c,d);c==d&&(f.data[c]=(-b.$digits.data[c]|0)&a.$digits.data[c],c=c+1|0);for(d=Sa(b.$numberLength,a.$numberLength);c<d;)f.data[c]=(b.$digits.data[c]^-1)&a.$digits.data[c],c=c+1|0;a:if(c>=b.$numberLength)for(;;){if(c>=a.$numberLength)break a;f.data[c]=a.$digits.data[c];c=c+1|0}a=Gd(1,e,f);de(a);return a}function mv(a,b){var c=a.$getFirstNonzeroDigit();var d=b.$getFirstNonzeroDigit();if(c>=b.$numberLength)return a;var e=pb(d,c);var f=Va(d,c);f=0<f?(-b.$digits.data[e]|
0)&(a.$digits.data[e]^-1):0<=f?(-b.$digits.data[e]|0)&(-a.$digits.data[e]|0):(b.$digits.data[e]^-1)&(-a.$digits.data[e]|0);if(!f){e=e+1|0;a:for(;e<b.$numberLength;){if(f=(a.$digits.data[e]|b.$digits.data[e])^-1)break a;e=e+1|0}if(!f){a:for(;e<a.$numberLength;){if(f=a.$digits.data[e]^-1)break a;e=e+1|0}if(!f){c=a.$numberLength+1|0;d=ma(c);var h=d.data;h[c-1|0]=1;return a=Gd(-1,c,d)}}}c=a.$numberLength;d=ma(c);h=d.data;h[e]=-f|0;for(f=e+1|0;f<b.$numberLength;)h[f]=a.$digits.data[f]|b.$digits.data[f],
f=f+1|0;for(;f<a.$numberLength;)h[f]=a.$digits.data[f],f=f+1|0;return a=Gd(-1,c,d)}function nv(a,b){var c;var d=a.$numberLength;var e=ma(d);for(c=Sa(a.$getFirstNonzeroDigit(),b.$getFirstNonzeroDigit());c<b.$numberLength;)e.data[c]=a.$digits.data[c]|b.$digits.data[c],c=c+1|0;for(;c<d;)e.data[c]=a.$digits.data[c],c=c+1|0;return Gd(1,d,e)}function ov(a,b){var c=b.$getFirstNonzeroDigit();var d=a.$getFirstNonzeroDigit();if(d>=b.$numberLength)return b;if(c>=a.$numberLength)return a;var e=Sa(a.$numberLength,
b.$numberLength);var f=ma(e);if(c==d)f.data[d]=-(-a.$digits.data[d]|0|-b.$digits.data[d]|0)|0;else{for(;c<d;)f.data[c]=b.$digits.data[c],c=c+1|0;f.data[c]=b.$digits.data[c]&(a.$digits.data[c]-1|0);d=c}for(c=d+1|0;c<e;)f.data[c]=a.$digits.data[c]&b.$digits.data[c],c=c+1|0;a=Gd(-1,e,f);de(a);return a}function pv(a,b){var c=b.$getFirstNonzeroDigit();var d=a.$getFirstNonzeroDigit();if(d>=b.$numberLength)return b;var e=b.$numberLength;var f=ma(e);if(c<d)for(;c<d;)f.data[c]=b.$digits.data[c],c=c+1|0;else if(d>=
c)f.data[d]=-(-b.$digits.data[d]|0|a.$digits.data[d])|0,c=d+1|0;else{var h=f.data;h[d]=-a.$digits.data[d]|0;var n=Sa(a.$numberLength,c);for(d=d+1|0;d<n;)h[d]=a.$digits.data[d]^-1,d=d+1|0;if(d!=a.$numberLength)h[d]=(-b.$digits.data[d]|0|a.$digits.data[d])^-1;else{for(;d<c;)h[d]=-1,d=d+1|0;h[d]=b.$digits.data[d]-1|0}c=d+1|0}for(n=Sa(b.$numberLength,a.$numberLength);c<n;)f.data[c]=b.$digits.data[c]&(a.$digits.data[c]^-1),c=c+1|0;for(;c<b.$numberLength;)f.data[c]=b.$digits.data[c],c=c+1|0;a=Gd(-1,e,f);
de(a);return a}function qv(a){var b=new un;Qa(b,a);return b}function Yd(){var a=new un;ba(a);return a}function rv(){J.call(this);this.$this$016=null}function sv(a,b){a.$this$016=b;ja(a)}function xp(){m.call(this);this.$owner=this.$notifyListeners=this.$enteringThreads=null;this.$count=0}function yp(a){a.$owner=nd()}function Sa(a,b){a<b&&(b=a);return b}function pb(a,b){a>b&&(b=a);return b}function gl(a,b){a<b&&(b=a);return b}function fl(a,b){a>b&&(b=a);return b}function wh(){la.call(this);this.$grow=
0}function aa(){aa=Q(wh);C=Lj(g[34],0,0);tv=Lj(g[334],1,.5);Mg=Lj(g[335],2,.25);pf=Lj(g[336],3,1);uv=t(wh,[C,tv,Mg,pf])}function Lj(a,b,c){var d=new wh;aa();zb(d,a,b);d.$grow=c;return d}function hD(){aa();return uv.$clone()}function vn(){zd.call(this);this.$pattern=this.$desc=null;this.$index1=0}function Na(a,b,c){var d=new vn;wn(d,a,b,c);return d}function wn(a,b,c,d){ba(a);a.$desc=b;a.$pattern=c;a.$index1=d}function vv(){m.call(this);this.$lexemes=null;this.$flags=0;this.$backRefs=null;this.$consCount=
this.$compCount=this.$globalGroupIndex=this.$needsBackRefReplacement=0;this.$start3=null}function Mj(a){return a.$lexemes.$toString()}function wv(a,b,c,d){var e=pj();var f=a.$flags;var h=0;c!=a.$flags&&(a.$flags=c);a:{switch(b){case -1073741784:c=new xv;d=a.$consCount+1|0;a.$consCount=d;Xc(c,d);break a;case -536870872:case -268435416:break;case -134217688:case -67108824:c=new yv;d=a.$consCount+1|0;a.$consCount=d;Xc(c,d);break a;case -33554392:c=new Bu;d=a.$consCount+1|0;a.$consCount=d;Xc(c,d);break a;
default:a.$globalGroupIndex=a.$globalGroupIndex+1|0;null!==d?(c=a.$globalGroupIndex,d=new Tb,Xc(d,c),c=d):(h=new dg,zv(h),c=h,h=1);if(-1>=a.$globalGroupIndex)break a;if(10<=a.$globalGroupIndex)break a;a.$backRefs.data[a.$globalGroupIndex]=c;break a}c=new Av;Rr(c)}for(;;){if(a.$lexemes.$isLetter()&&-536870788==a.$lexemes.$lookAhead()){var n=a;d=c;var k=gb(n,2);var p=gb(n,64);var u=new Nj;xn(u,k,p);for(p=u;!n.$lexemes.$isEmpty();){k=n.$lexemes;if(!k.$isLetter())break;k=n.$lexemes;if(k.$lookAhead()&&
-536870788!=n.$lexemes.$lookAhead()&&(k=n.$lexemes,-536870871!=k.$lookAhead()))break;p.$add(n.$lexemes.$next2());-536870788==n.$lexemes.$peek()&&n.$lexemes.$next2()}n=yn(n,p);n.$setNext(d);d=n}else-536870788==a.$lexemes.$peek()?(d=eg(c),a.$lexemes.$next2()):(d=Bv(a,c),-536870788==a.$lexemes.$peek()&&a.$lexemes.$next2());null!==d&&e.$add2(d);if(a.$lexemes.$isEmpty())break;if(-536870871==a.$lexemes.$peek())break}-536870788==a.$lexemes.$back()&&e.$add2(eg(c));a.$flags==f||h||(a.$flags=f,a.$lexemes.$restoreFlags(a.$flags));
switch(b){case -1073741784:break;case -536870872:return a=c,b=new Cv,Rb(b,e,a),b;case -268435416:return a=c,b=new Dv,Rb(b,e,a),b;case -134217688:return a=c,b=new Ev,Rb(b,e,a),b;case -67108824:return a=c,b=new Fv,Rb(b,e,a),b;case -33554392:return a=c,b=new dd,Rb(b,e,a),b;default:switch(e.$size()){case 0:break;case 1:return e=e.$get(0),a=c,b=new ef,Ok(b,e,a),b;default:return a=c,b=new Ka,Rb(b,e,a),b}return eg(c)}a=c;b=new Oj;Rb(b,e,a);return b}function pD(a){var b;var c=ma(4);var d=b=-1;!a.$lexemes.$isEmpty()&&
a.$lexemes.$isLetter()&&(d=c.data,b=a.$lexemes.$next2(),d[0]=b,d=b-4352|0);if(0<=d&&19>d){c=ob(3);d=c.data;d[0]=b&65535;var e=a.$lexemes.$peek();b=e-4449|0;return 0<=b&&21>b?(d[1]=e&65535,a.$lexemes.$next2(),b=a.$lexemes.$peek(),e=b-4519|0,0<=e&&28>e?(d[2]=b&65535,a.$lexemes.$next2(),Gv(c,3)):Gv(c,2)):gb(a,2)?gb(a,64)?xu(d[0]):cu(d[0]):Xm(d[0])}for(e=1;4>e&&!a.$lexemes.$isEmpty()&&a.$lexemes.$isLetter();)d=c.data,b=e+1|0,d[e]=a.$lexemes.$next2(),e=b;if(1==e&&(d=c.data,qD.$get0(d[0])==rD))return Hv(a,
d[0]);if(!gb(a,2))return a=e,d=new Ee,Lf(d,c,a),d;if(gb(a,64))return a=e,d=new Iv,Lf(d,c,a),d;a=e;d=new Jv;Lf(d,c,a);return d}function Bv(a,b){if(a.$lexemes.$isLetter()&&!a.$lexemes.$isNextSpecial()&&Pj(a.$lexemes.$lookAhead()))if(gb(a,128)){var c=pD(a);if(!a.$lexemes.$isEmpty()){var d=a.$lexemes;if(-536870871!=d.$peek()||b instanceof dg)d=a.$lexemes,-536870788==d.$peek()||a.$lexemes.$isLetter()||(c=zn(a,b,c))}}else if(a.$lexemes.$isHighSurrogate0()||a.$lexemes.$isLowSurrogate0())c=Kv(a,b),c=zn(a,
b,c);else{for(c=cr();!a.$lexemes.$isEmpty();){d=a.$lexemes;if(!d.$isLetter())break;d=a.$lexemes;if(d.$isHighSurrogate0())break;d=a.$lexemes;if(d.$isLowSurrogate0())break;d=a.$lexemes;if(d.$isNextSpecial()||a.$lexemes.$lookAhead())if(d=a.$lexemes,d.$isNextSpecial()||!Pj(a.$lexemes.$lookAhead()))if(d=a.$lexemes,-536870871!=d.$lookAhead()&&(d=a.$lexemes,-2147483608!=(d.$lookAhead()&-2147418113)&&(d=a.$lexemes,-536870788!=d.$lookAhead()&&(d=a.$lexemes,-536870876!=d.$lookAhead()))))break;d=a.$lexemes.$next2();
$m(d)?c.$append15(Mf(d)):c.$append14(d&65535)}gb(a,2)?gb(a,64)?(d=new Lv,Mv(d,c),c=d):(d=new fq,gq(d,c),c=d):(d=new is,js(d,c),c=d)}else-536870871!=a.$lexemes.$peek()?(c=Kv(a,b),c=zn(a,b,c)):(b instanceof dg&&y(Na(g[14],a.$lexemes.$toString(),a.$lexemes.$getIndex())),c=eg(b));a:{if(!a.$lexemes.$isEmpty()&&(d=a.$lexemes,-536870871!=d.$peek()||b instanceof dg)&&(d=a.$lexemes,-536870788!=d.$peek())){a=Bv(a,b);!(c instanceof kc)||c instanceof Me||c instanceof mc||c instanceof Oe||(d=c,a.$first(d.$getInnerSet())||
(b=d,c=new Nv,lt(c,b)));43!=(a.$getType()&65535)?c.$setNext(a):c.$setNext(a.$getInnerSet());break a}if(null===c)return null;c.$setNext(b)}return 43!=(c.$getType()&65535)?c:c.$getInnerSet()}function zn(a,b,c){var d=a.$lexemes.$peek();if(null!==c&&!(c instanceof Pa)){switch(d){case -2147483606:a.$lexemes.$next2();var e=new Ov;Pv(e,c,b,d);return e;case -2147483605:return a.$lexemes.$next2(),d=new Qv,Eq(d,c,b,-2147483606),d;case -2147483585:return a.$lexemes.$next2(),d=new Rv,Sv(d,c,b,-536870849),d;case -2147483525:d=
new Tv;var f=a.$lexemes.$nextSpecial();e=a.$compCount+1|0;a.$compCount=e;bg(d,f,c,b,-536870849,e);Pd();c.$setNext(kf);return d;case -1073741782:case -1073741781:return a.$lexemes.$next2(),e=new Uv,xb(e,c,b,d),f=e,c.$setNext(f),f;case -1073741761:return a.$lexemes.$next2(),d=new Vv,xb(d,c,b,-536870849),f=d,c.$setNext(b),f;case -1073741701:return f=new Wv,d=a.$lexemes,d=d.$nextSpecial(),e=a.$compCount+1|0,a.$compCount=e,bg(f,d,c,b,-536870849,e),c.$setNext(f),f;case -536870870:case -536870869:return a.$lexemes.$next2(),
-2147483602!=c.$getType()?(e=new mc,xb(e,c,b,d),b=e):gb(a,32)?(e=new Xv,xb(e,c,b,d),b=e):(e=fn(a.$flags),a=new ht,it(a,c,b,d,e),b=a),f=b,c.$setNext(f),f;case -536870849:return a.$lexemes.$next2(),d=new fg,xb(d,c,b,-536870849),f=d,c.$setNext(b),f;case -536870789:return f=new ag,d=a.$lexemes,d=d.$nextSpecial(),e=a.$compCount+1|0,a.$compCount=e,bg(f,d,c,b,-536870849,e),c.$setNext(f),f}return c}e=null;null!==c&&(e=c);switch(d){case -2147483606:case -2147483605:return a.$lexemes.$next2(),c=e,a=new Yv,
Xb(a,c,b,d),f=a,e.$setNext(f),f;case -2147483585:return a.$lexemes.$next2(),c=e,d=new Zv,Xb(d,c,b,-2147483585),d;case -2147483525:return c=a.$lexemes.$nextSpecial(),d=e,e=new $v,cg(e,c,d,b,-2147483525),e;case -1073741782:case -1073741781:return a.$lexemes.$next2(),c=e,a=new aw,Xb(a,c,b,d),f=a,e.$setNext(f),f;case -1073741761:return a.$lexemes.$next2(),c=e,d=new bw,Xb(d,c,b,-1073741761),d;case -1073741701:return c=a.$lexemes.$nextSpecial(),d=e,e=new cw,cg(e,c,d,b,-1073741701),e;case -536870870:case -536870869:return a.$lexemes.$next2(),
c=e,a=new kc,Xb(a,c,b,d),f=a,e.$setNext(f),f;case -536870849:return a.$lexemes.$next2(),c=e,d=new Oe,Xb(d,c,b,-536870849),d;case -536870789:return c=a.$lexemes.$nextSpecial(),d=e,e=new Me,cg(e,c,d,b,-536870789),e}return c}function Kv(a,b){var c;for(c=null;;){a:{var d=a.$lexemes.$peek();if(-2147483608==(d&-2147418113)){a.$lexemes.$next2();var e=(d&16711680)>>16;d&=-16711681;-16777176==d?a.$flags=e:(-1073741784!=d&&(e=a.$flags),c=wv(a,d,e,b),-536870871!=a.$lexemes.$peek()&&y(Na(g[14],a.$lexemes.$toString(),
a.$lexemes.$getIndex())),a.$lexemes.$next2())}else{b:{c:{switch(d){case -2147483599:case -2147483598:case -2147483597:case -2147483596:case -2147483595:case -2147483594:case -2147483593:case -2147483592:case -2147483591:break c;case -2147483583:break;case -2147483582:a.$lexemes.$next2();c=dw(0);break a;case -2147483577:a.$lexemes.$next2();e=new ew;ta(e);c=e;break a;case -2147483558:a.$lexemes.$next2();c=new An;e=a.$consCount+1|0;a.$consCount=e;Bn(c,e);break a;case -2147483550:a.$lexemes.$next2();
c=dw(1);break a;case -2147483526:a.$lexemes.$next2();e=new fw;ta(e);c=e;break a;case -536870876:a.$lexemes.$next2();a.$consCount=a.$consCount+1|0;if(gb(a,8)){if(gb(a,1)){e=a.$consCount;c=new gw;hw(c,e);break a}e=a.$consCount;c=new dv;ev(c,e);break a}if(gb(a,1)){e=a.$consCount;c=new uu;vu(c,e);break a}e=a.$consCount;c=new An;Bn(c,e);break a;case -536870866:a.$lexemes.$next2();if(gb(a,32)){e=new iw;ta(e);c=e;break a}e=fn(a.$flags);c=new Mt;Nt(c,e);break a;case -536870821:a.$lexemes.$next2();var f=0;
-536870818==a.$lexemes.$peek()&&(f=1,a.$lexemes.$next2());c=a;e=b;f=Nh(c,f);c=yn(c,f);c.$setNext(e);-536870819!=a.$lexemes.$peek()&&y(Na(g[14],a.$lexemes.$toString(),a.$lexemes.$getIndex()));a.$lexemes.$setMode(1);a.$lexemes.$next2();break a;case -536870818:a.$lexemes.$next2();a.$consCount=a.$consCount+1|0;if(!gb(a,8)){c=jw();break a}e=fn(a.$flags);c=new kw;lw(c,e);break a;case 0:e=a.$lexemes.$peekSpecial();if(null!==e)c=yn(a,e);else{if(a.$lexemes.$isEmpty()){c=eg(b);break a}c=Xm(d&65535)}a.$lexemes.$next2();
break a;default:break b}a.$lexemes.$next2();c=jw();break a}e=(d&2147483647)-48|0;a.$globalGroupIndex<e&&y(Na(g[14],a.$lexemes.$toString(),a.$lexemes.$getIndex()));a.$lexemes.$next2();a.$consCount=a.$consCount+1|0;if(gb(a,2))if(gb(a,64)){c=e;f=a.$consCount;var h=new kq;jf(h,c,f);c=h}else c=e,f=a.$consCount,h=new hf,jf(h,c,f),c=h;else c=e,f=a.$consCount,h=new mw,jf(h,c,f),c=h;a.$backRefs.data[e].$isBackReferenced=1;a.$needsBackRefReplacement=1;break a}0<=d&&!a.$lexemes.$isSpecial()?(c=Hv(a,d),a.$lexemes.$next2()):
(-536870788!=d&&(-536870871!=d&&(e=new vn,c=a.$lexemes.$isSpecial()?a.$lexemes.$peekSpecial().$toString():Qt(d&65535),f=a.$lexemes,wn(e,c,f.$toString(),a.$lexemes.$getIndex()),y(e)),b instanceof dg&&y(Na(g[14],a.$lexemes.$toString(),a.$lexemes.$getIndex()))),c=eg(b))}}if(-16777176!=d)break}return c}function Nh(a,b){var c=gb(a,2);var d=gb(a,64);var e=new Nj;nw(e,b,c,d);b=e;d=-1;c=e=0;var f=1;a:{b:{c:for(;;){if(a.$lexemes.$isEmpty())break a;c=-536870819!=a.$lexemes.$peek()||f?1:0;if(!c)break a;d:{switch(a.$lexemes.$peek()){case -536870874:0<=
d&&b.$add(d);d=a.$lexemes.$next2();if(-536870874!=a.$lexemes.$peek()){d=38;break d}if(-536870821==a.$lexemes.$lookAhead()){a.$lexemes.$next2();e=1;d=-1;break d}a.$lexemes.$next2();if(f){b=Nh(a,0);break d}if(-536870819==a.$lexemes.$peek())break d;b.$intersection(Nh(a,0));break d;case -536870867:if(!f&&-536870819!=a.$lexemes.$lookAhead()&&(f=a.$lexemes,-536870821!=f.$lookAhead()&&0<=d)){a.$lexemes.$next2();var h=a.$lexemes.$peek();if(a.$lexemes.$isSpecial())break c;if(0>h&&(f=a.$lexemes,-536870819!=
f.$lookAhead()&&(f=a.$lexemes,-536870821!=f.$lookAhead()&&0<=d)))break c;try{Pj(h)||(h&=65535)}catch(n){if(e=ya(n),e instanceof Eb)break b;else throw n;}try{b.$add0(d,h)}catch(n){if(e=ya(n),e instanceof Eb)break b;else throw n;}a.$lexemes.$next2();d=-1;break d}0<=d&&b.$add(d);d=45;a.$lexemes.$next2();break d;case -536870821:0<=d&&(b.$add(d),d=-1);a.$lexemes.$next2();f=0;-536870818==a.$lexemes.$peek()&&(a.$lexemes.$next2(),f=1);e?b.$intersection(Nh(a,f)):b.$union(Nh(a,f));e=0;a.$lexemes.$next2();break d;
case -536870819:0<=d&&b.$add(d);d=93;a.$lexemes.$next2();break d;case -536870818:0<=d&&b.$add(d);d=94;a.$lexemes.$next2();break d;case 0:0<=d&&b.$add(d);d=a.$lexemes.$peekSpecial();null===d?d=0:(b.$add3(d),d=-1);a.$lexemes.$next2();break d}0<=d&&b.$add(d);d=a.$lexemes.$next2()}f=0}y(Na(g[14],Mj(a),a.$lexemes.$getIndex()))}y(Na(g[14],Mj(a),a.$lexemes.$getIndex()))}if(!c)return 0<=d&&b.$add(d),b;y(Na(g[14],Mj(a),a.$lexemes.$getIndex()-1|0))}function Hv(a,b){var c=$m(b);if(gb(a,2)){a:{if(!(97<=b&&122>=
b)){if(65>b)break a;if(90<b)break a}return cu(b&65535)}if(gb(a,64)&&128<b)return c?(a=new ow,pw(a,b),a):57343>=b&&56320<=b?Cu(b&65535):56319>=b&&55296<=b?qw(b&65535):xu(b&65535)}return c?(a=new Fd,eu(a,b),a):57343>=b&&56320<=b?Cu(b&65535):56319>=b&&55296<=b?qw(b&65535):Xm(b&65535)}function yn(a,b){if(!b.$hasLowHighSurrogates())return b.$mayContainSupplCodepoints2()?b.$hasUCI()?rw(b):Pu(b):b.$hasUCI()?Fs(b):sw(b);a=b.$getSurrogates();var c=new sq;tq(c,a);return b.$mayContainSupplCodepoints2()?b.$hasUCI()?
Qj(rw(b.$getWithoutSurrogates()),c):Qj(Pu(b.$getWithoutSurrogates()),c):b.$hasUCI()?Qj(Fs(b.$getWithoutSurrogates()),c):Qj(sw(b.$getWithoutSurrogates()),c)}function tw(a){return a.$compCount+1|0}function uw(a){return a.$consCount+1|0}function Ih(a){97<=a&&122>=a?a=(a-32|0)&65535:65<=a&&90>=a&&(a=(a+32|0)&65535);return a}function gb(a,b){return(a.$flags&b)!=b?0:1}function Sv(a,b,c,d){xb(a,b,c,d);Pd();b.$setNext(kf)}function vw(){Rc.call(this);this.$val$c=null}function ww(){m.call(this);this.$val$c0=
null}function xw(){Ke.call(this);this.$val$m=null}function xh(){la.call(this);this.$transpose=0}function V(){V=Q(xh);I=Rj(g[34],0,0);X=Rj(g[341],1,1);li=Rj(g[342],2,1);af=Rj(g[343],3,0);yw=t(xh,[I,X,li,af])}function Rj(a,b,c){var d=new xh;V();zb(d,a,b);d.$transpose=c;return d}function Ls(){V();return yw.$clone()}function en(){m.call(this);this.$end1=this.$start0=0;this.$data1=null}function Xt(a,b,c){var d=new en;zw(d,a,b,c);return d}function zw(a,b,c,d){a.$start0=b;a.$end1=c;a.$data1=d}function Tt(){m.call(this);
this.$characters0=null;this.$pointer=0}function Hd(){Pa.call(this);this.$chars1=null;this.$alt3=0}function sw(a){var b=new Hd;Aw(b,a);return b}function Aw(a,b){Jc(a);a.$chars1=b.$getInstance();a.$alt3=b.$alt0}function Sj(){J.call(this);this.$category1=0}function Tj(a,b){ja(a);a.$category1=b}function Nj(){J.call(this);this.$hideBits=this.$inverted=this.$invertedSurrogates=this.$hasUCI0=this.$uci=this.$ci=0;this.$nonBitSet=this.$bits=null}function fc(){var a=new Nj;Bw(a);return a}function Bw(a){ja(a);
a.$bits=ot()}function xn(a,b,c){ja(a);a.$bits=ot();a.$ci=b;a.$uci=c}function nw(a,b,c,d){xn(a,c,d);a.$setNegative(b)}function Sp(){m.call(this);this.$sign=this.$exponent=this.$mantissa=0}function Cw(){sh.call(this);this.$index2=this.$data2=0}function Dw(a,b){a.$in0=b;a.$index2=-1}function Cn(){m.call(this);this.$strm=null;this.$status0=0;this.$pending_buf=null;this.$w_mask=this.$w_bits=this.$w_size=this.$last_flush=this.$method=this.$data_type0=this.$wrap3=this.$pending=this.$pending_out=this.$pending_buf_size=
0;this.$window=null;this.$window_size=0;this.$head=this.$prev=null;this.$nice_match=this.$good_match=this.$strategy=this.$level=this.$max_lazy_match=this.$max_chain_length=this.$prev_length=this.$lookahead=this.$match_start=this.$strstart=this.$match_available=this.$prev_match=this.$match_length=this.$block_start=this.$hash_shift=this.$hash_mask=this.$hash_bits=this.$hash_size=this.$ins_h=0;this.$heap=this.$next_code=this.$bl_count=this.$bl_desc=this.$d_desc=this.$l_desc=this.$bl_tree=this.$dyn_dtree=
this.$dyn_ltree=null;this.$heap_max=this.$heap_len=0;this.$l_buf=this.$depth=null;this.$bi_valid=this.$bi_buf=this.$last_eob_len=this.$matches0=this.$static_len=this.$opt_len=this.$d_buf=this.$last_lit=this.$lit_bufsize=0;this.$gheader=null}function ed(){ed=Q(Cn);Gb=Oa(Dn,10);Gb.data[0]=fd(0,0,0,0,0);Gb.data[1]=fd(4,4,8,4,1);Gb.data[2]=fd(4,5,16,8,1);Gb.data[3]=fd(4,6,32,32,1);Gb.data[4]=fd(4,4,16,16,2);Gb.data[5]=fd(8,16,32,32,2);Gb.data[6]=fd(8,16,128,128,2);Gb.data[7]=fd(8,32,128,256,2);Gb.data[8]=
fd(32,128,258,1024,2);Gb.data[9]=fd(32,258,258,4096,2);Oh=t(Xa,[g[348],g[349],g[14],g[350],g[351],g[352],g[353],g[354],g[355],g[14]])}function Ew(a,b){ed();a.$wrap3=1;a.$l_desc=Wk();a.$d_desc=Wk();a.$bl_desc=Wk();a.$bl_count=Md(16);a.$next_code=Md(16);a.$heap=ma(573);a.$depth=$a(573);a.$gheader=null;a.$strm=b;a.$dyn_ltree=Md(1146);a.$dyn_dtree=Md(122);a.$bl_tree=Md(78)}function Fw(a){var b;a.$window_size=2*a.$w_size|0;for(b=a.$head.data[a.$hash_size-1|0]=0;b<(a.$hash_size-1|0);)a.$head.data[b]=0,
b=b+1|0;ed();a.$max_lazy_match=Gb.data[a.$level].$max_lazy;a.$good_match=Gb.data[a.$level].$good_length;a.$nice_match=Gb.data[a.$level].$nice_length;a.$max_chain_length=Gb.data[a.$level].$max_chain;a.$strstart=0;a.$block_start=0;a.$lookahead=0;a.$prev_length=2;a.$match_length=2;a.$match_available=0;a.$ins_h=0}function Gw(a){a.$l_desc.$dyn_tree=a.$dyn_ltree;var b=a.$l_desc;gg();b.$stat_desc=Hw;a.$d_desc.$dyn_tree=a.$dyn_dtree;a.$d_desc.$stat_desc=Iw;a.$bl_desc.$dyn_tree=a.$bl_tree;a.$bl_desc.$stat_desc=
Jw;a.$bi_buf=0;a.$bi_valid=0;a.$last_eob_len=8;En(a)}function En(a){var b;for(b=0;286>b;)a.$dyn_ltree.data[2*b|0]=0,b=b+1|0;for(b=0;30>b;)a.$dyn_dtree.data[2*b|0]=0,b=b+1|0;for(b=0;19>b;)a.$bl_tree.data[2*b|0]=0,b=b+1|0;a.$dyn_ltree.data[512]=1;a.$static_len=0;a.$opt_len=0;a.$matches0=0;a.$last_lit=0}function si(a,b,c){var d=a.$heap.data[c];var e=c<<1;a:for(;;){if(e>a.$heap_len)break a;if(e>=a.$heap_len)var f=e;else{var h=a.$heap.data;f=e+1|0;Kw(b,h[f],a.$heap.data[e],a.$depth)||(f=e)}if(Kw(b,d,a.$heap.data[f],
a.$depth))break;a.$heap.data[c]=a.$heap.data[f];e=f<<1;c=f}a.$heap.data[c]=d}function Kw(a,b,c,d){ed();a:{b:{var e=a.data;a=e[2*b|0];e=e[2*c|0];a=Va(a,e);if(0<=a){if(a)break b;e=d.data;if(e[b]>e[c])break b}a=1;break a}a=0}return a}function Fn(a,b,c){var d;b=b.data;var e=-1;var f=b[1];var h=0;var n=7;var k=4;f||(n=138,k=3);b[(2*(c+1|0)|0)+1|0]=-1;for(d=0;d<=c;){d=d+1|0;var p=b[(2*d|0)+1|0];h=h+1|0;h<n&&f==p||(h<k?(e=a.$bl_tree.data,n=2*f|0,e[n]=(e[n]+h|0)<<16>>16):f?(f!=e&&(e=a.$bl_tree.data,h=2*f|
0,e[h]=(e[h]+1|0)<<16>>16),e=a.$bl_tree.data,e[32]=(e[32]+1|0)<<16>>16):10<h?(e=a.$bl_tree.data,e[36]=(e[36]+1|0)<<16>>16):(e=a.$bl_tree.data,e[34]=(e[34]+1|0)<<16>>16),h=0,p?f!=p?(n=7,k=4):(n=6,k=3):(n=138,k=3),e=f);f=p}}function Lw(a){Fn(a,a.$dyn_ltree,a.$l_desc.$max_code);Fn(a,a.$dyn_dtree,a.$d_desc.$max_code);ri(a.$bl_desc,a);var b=18;a:for(;;){if(3>b)break a;if(a.$bl_tree.data[(2*Tk.data[b]|0)+1|0])break;b=b+-1|0}a.$opt_len=a.$opt_len+((((3*(b+1|0)|0)+5|0)+5|0)+4|0)|0;return b}function Mw(a,
b,c,d){var e;Hb(a,b-257|0,5);c=c-1|0;Hb(a,c,5);Hb(a,d-4|0,4);for(e=0;e<d;){var f=a.$bl_tree.data;qc();Hb(a,f[(2*Tk.data[e]|0)+1|0],3);e=e+1|0}Gn(a,a.$dyn_ltree,b-1|0);Gn(a,a.$dyn_dtree,c)}function Gn(a,b,c){var d;b=b.data;var e=-1;var f=b[1];var h=0;var n=7;var k=4;f||(n=138,k=3);for(d=0;d<=c;){d=d+1|0;var p=b[(2*d|0)+1|0];h=h+1|0;if(!(h<n&&f==p)){if(h<k)for(;Ac(a,f,a.$bl_tree),h=h+-1|0,h;);else f?(f!=e&&(Ac(a,f,a.$bl_tree),h=h+-1|0),Ac(a,16,a.$bl_tree),Hb(a,h-3|0,2)):10<h?(Ac(a,18,a.$bl_tree),Hb(a,
h-11|0,7)):(Ac(a,17,a.$bl_tree),Hb(a,h-3|0,3));h=0;p?f!=p?(n=7,k=4):(n=6,k=3):(n=138,k=3);e=f}f=p}}function Ph(a,b,c,d){Pc(b,c,a.$pending_buf,a.$pending,d);a.$pending=a.$pending+d|0}function Ja(a,b){var c=a.$pending_buf.data;var d=a.$pending;a.$pending=d+1|0;c[d]=b}function Pe(a,b){Ja(a,b<<24>>24);Ja(a,b>>>8<<24>>24)}function hg(a,b){Ja(a,b>>8<<24>>24);Ja(a,b<<24>>24)}function Ac(a,b,c){c=c.data;b=2*b|0;Hb(a,c[b]&65535,c[b+1|0]&65535)}function Hb(a,b,c){a.$bi_valid<=(16-c|0)?(a.$bi_buf=(a.$bi_buf|
b<<a.$bi_valid&65535)<<16>>16,a.$bi_valid=a.$bi_valid+c|0):(a.$bi_buf=(a.$bi_buf|b<<a.$bi_valid&65535)<<16>>16,Pe(a,a.$bi_buf),a.$bi_buf=b>>>(16-a.$bi_valid|0)<<16>>16,a.$bi_valid=a.$bi_valid+(c-16|0)|0)}function Nw(a){Hb(a,2,3);gg();Ac(a,256,Qh);Hn(a);9>(((1+a.$last_eob_len|0)+10|0)-a.$bi_valid|0)&&(Hb(a,2,3),Ac(a,256,Qh),Hn(a));a.$last_eob_len=7}function ig(a,b,c){a.$pending_buf.data[a.$d_buf+(2*a.$last_lit|0)|0]=b>>>8<<24>>24;a.$pending_buf.data[(a.$d_buf+(2*a.$last_lit|0)|0)+1|0]=b<<24>>24;a.$l_buf.data[a.$last_lit]=
c<<24>>24;a.$last_lit=a.$last_lit+1|0;if(b){a.$matches0=a.$matches0+1|0;b=b+-1|0;var d=a.$dyn_ltree.data;qc();c=2*((Vk.data[c]+256|0)+1|0)|0;d[c]=(d[c]+1|0)<<16>>16;d=a.$dyn_dtree.data;b=2*cq(b)|0}else d=a.$dyn_ltree.data,b=2*c|0;d[b]=(d[b]+1|0)<<16>>16;if(!(a.$last_lit&8191)&&2<a.$level){d=8*a.$last_lit|0;c=a.$strstart-a.$block_start|0;for(b=0;30>b;){d=F(d);var e=F(a.$dyn_dtree.data[2*b|0]);qc();d=ka(qa(d,wa(e,qa(F(5),F(qi.data[b])))));b=b+1|0}if(a.$matches0<(a.$last_lit/2|0)&&d>>>3<(c/2|0))return 1}return a.$last_lit!=
(a.$lit_bufsize-1|0)?0:1}function In(a,b,c){a:{var d=0;if(a.$last_lit)for(;;){var e=a.$pending_buf.data;var f=a.$d_buf;var h=2*d|0;f=e[f+h|0]<<8&65280|a.$pending_buf.data[(a.$d_buf+h|0)+1|0]&255;e=a.$l_buf.data[d]&255;d=d+1|0;if(f){qc();var n=Vk.data[e];Ac(a,(n+256|0)+1|0,b);if(h=Sk.data[n])e=e-aq.data[n]|0,Hb(a,e,h);e=f+-1|0;h=cq(e);Ac(a,h,c);if(f=qi.data[h])e=e-bq.data[h]|0,Hb(a,e,f)}else Ac(a,e,b);if(d>=a.$last_lit)break a}}e=b.data;Ac(a,256,b);a.$last_eob_len=e[513]}function Ow(a){var b,c,d;for(d=
c=b=0;7>b;)d=d+a.$dyn_ltree.data[2*b|0]|0,b=b+1|0;for(;128>b;)c=c+a.$dyn_ltree.data[2*b|0]|0,b=b+1|0;for(;256>b;)d=d+a.$dyn_ltree.data[2*b|0]|0,b=b+1|0;a.$data_type0=(d<=c>>>2?1:0)<<24>>24}function Hn(a){16==a.$bi_valid?(Pe(a,a.$bi_buf),a.$bi_buf=0,a.$bi_valid=0):8<=a.$bi_valid&&(Ja(a,a.$bi_buf<<24>>24),a.$bi_buf=a.$bi_buf>>>8<<16>>16,a.$bi_valid=a.$bi_valid-8|0)}function Jn(a){8<a.$bi_valid?Pe(a,a.$bi_buf):0<a.$bi_valid&&Ja(a,a.$bi_buf<<24>>24);a.$bi_buf=0;a.$bi_valid=0}function Pw(a,b,c,d){Jn(a);
a.$last_eob_len=8;d&&(Pe(a,c<<16>>16),Pe(a,(c^-1)<<16>>16));Ph(a,a.$window,b,c)}function Id(a,b){Qw(a,0>a.$block_start?-1:a.$block_start,a.$strstart-a.$block_start|0,b);a.$block_start=a.$strstart;a.$strm.$flush_pending()}function Rw(a,b){var c=65535;for(c>(a.$pending_buf_size-5|0)&&(c=a.$pending_buf_size-5|0);;){if(1>=a.$lookahead){Uj(a);if(!a.$lookahead&&!b)break;if(!a.$lookahead)return b=Va(b,4),Id(a,b?0:1),a.$strm.$avail_out?b?1:3:b?0:2}a.$strstart=a.$strstart+a.$lookahead|0;a.$lookahead=0;var d=
a.$block_start+c|0;if(!(a.$strstart&&a.$strstart<d||(a.$lookahead=a.$strstart-d|0,a.$strstart=d,Id(a,0),a.$strm.$avail_out)))break;if(!((a.$strstart-a.$block_start|0)<(a.$w_size-262|0)||(Id(a,0),a.$strm.$avail_out)))break}return 0}function Kn(a,b,c,d){Hb(a,(d?1:0)|0,3);Pw(a,b,c,1)}function Qw(a,b,c,d){var e;var f=0;if(0>=a.$level)var h=e=c+5|0;else 2==a.$data_type0&&Ow(a),ri(a.$l_desc,a),ri(a.$d_desc,a),f=Lw(a),h=((a.$opt_len+3|0)+7|0)>>>3,e=((a.$static_len+3|0)+7|0)>>>3,e<=h&&(h=e);(c+4|0)<=h&&-1!=
b?Kn(a,b,c,d):e==h?(Hb(a,2+(d?1:0)|0,3),gg(),In(a,Qh,Ln)):(Hb(a,4+(d?1:0)|0,3),Mw(a,a.$l_desc.$max_code+1|0,a.$d_desc.$max_code+1|0,f+1|0),In(a,a.$dyn_ltree,a.$dyn_dtree));En(a);d&&Jn(a)}function Uj(a){for(var b,c,d,e,f;;){b=(a.$window_size-a.$lookahead|0)-a.$strstart|0;if(!b&&!a.$strstart&&!a.$lookahead)b=a.$w_size;else if(-1==b)b=b+-1|0;else if(a.$strstart>=((a.$w_size+a.$w_size|0)-262|0)){Pc(a.$window,a.$w_size,a.$window,0,a.$w_size);a.$match_start=a.$match_start-a.$w_size|0;a.$strstart=a.$strstart-
a.$w_size|0;a.$block_start=a.$block_start-a.$w_size|0;for(d=c=a.$hash_size;e=a.$head.data,d=d+-1|0,f=e[d]&65535,e=a.$head,e.data[d]=f<a.$w_size?0:(f-a.$w_size|0)<<16>>16,c=c+-1|0,c;);for(d=c=a.$w_size;e=a.$prev.data,d=d+-1|0,f=e[d]&65535,e=a.$prev,e.data[d]=f<a.$w_size?0:(f-a.$w_size|0)<<16>>16,c=c+-1|0,c;);b=b+a.$w_size|0}if(!a.$strm.$avail_in)break;c=a.$strm.$read_buf(a.$window,a.$strstart+a.$lookahead|0,b);a.$lookahead=a.$lookahead+c|0;3<=a.$lookahead&&(a.$ins_h=a.$window.data[a.$strstart]&255,
a.$ins_h=(a.$ins_h<<a.$hash_shift^a.$window.data[a.$strstart+1|0]&255)&a.$hash_mask);if(262<=a.$lookahead)break;if(!a.$strm.$avail_in)break}}function Sw(a,b){var c;for(c=0;;){if(262>a.$lookahead){Uj(a);if(262>a.$lookahead&&!b)break;if(!a.$lookahead){var d=Va(b,4);Id(a,d?0:1);if(!a.$strm.$avail_out){if(d)break;return 2}return d?1:3}}3<=a.$lookahead&&(a.$ins_h=(a.$ins_h<<a.$hash_shift^a.$window.data[a.$strstart+2|0]&255)&a.$hash_mask,c=a.$head.data[a.$ins_h]&65535,a.$prev.data[a.$strstart&a.$w_mask]=
a.$head.data[a.$ins_h],a.$head.data[a.$ins_h]=a.$strstart<<16>>16);Vj(F(c),ia)&&((a.$strstart-c|0)&65535)<=(a.$w_size-262|0)&&2!=a.$strategy&&(a.$match_length=Mn(a,c));if(3>a.$match_length){var e=ig(a,0,a.$window.data[a.$strstart]&255);a.$lookahead=a.$lookahead-1|0;a.$strstart=a.$strstart+1|0}else if(e=ig(a,a.$strstart-a.$match_start|0,a.$match_length-3|0),a.$lookahead=a.$lookahead-a.$match_length|0,a.$match_length<=a.$max_lazy_match&&3<=a.$lookahead){for(a.$match_length=a.$match_length-1|0;a.$strstart=
a.$strstart+1|0,a.$ins_h=(a.$ins_h<<a.$hash_shift^a.$window.data[a.$strstart+2|0]&255)&a.$hash_mask,c=a.$head.data[a.$ins_h]&65535,a.$prev.data[a.$strstart&a.$w_mask]=a.$head.data[a.$ins_h],a.$head.data[a.$ins_h]=a.$strstart<<16>>16,d=a.$match_length-1|0,a.$match_length=d,d;);a.$strstart=a.$strstart+1|0}else a.$strstart=a.$strstart+a.$match_length|0,a.$match_length=0,a.$ins_h=a.$window.data[a.$strstart]&255,a.$ins_h=(a.$ins_h<<a.$hash_shift^a.$window.data[a.$strstart+1|0]&255)&a.$hash_mask;if(e&&
(Id(a,0),!a.$strm.$avail_out))break}return 0}function Tw(a,b){var c;for(c=0;;){if(262>a.$lookahead){Uj(a);if(262>a.$lookahead&&!b)break;if(!a.$lookahead){a.$match_available&&(ig(a,0,a.$window.data[a.$strstart-1|0]&255),a.$match_available=0);var d=Va(b,4);Id(a,d?0:1);if(!a.$strm.$avail_out){if(d)break;return 2}return d?1:3}}3<=a.$lookahead&&(a.$ins_h=(a.$ins_h<<a.$hash_shift^a.$window.data[a.$strstart+2|0]&255)&a.$hash_mask,c=a.$head.data[a.$ins_h]&65535,a.$prev.data[a.$strstart&a.$w_mask]=a.$head.data[a.$ins_h],
a.$head.data[a.$ins_h]=a.$strstart<<16>>16);a:if(a.$prev_length=a.$match_length,a.$prev_match=a.$match_start,a.$match_length=2,c&&a.$prev_length<a.$max_lazy_match&&((a.$strstart-c|0)&65535)<=(a.$w_size-262|0)&&(2!=a.$strategy&&(a.$match_length=Mn(a,c)),5>=a.$match_length)){if(1!=a.$strategy){if(3!=a.$match_length)break a;if(4096>=(a.$strstart-a.$match_start|0))break a}a.$match_length=2}if(3<=a.$prev_length&&a.$match_length<=a.$prev_length){var e=(a.$strstart+a.$lookahead|0)-3|0;var f=ig(a,(a.$strstart-
1|0)-a.$prev_match|0,a.$prev_length-3|0);a.$lookahead=a.$lookahead-(a.$prev_length-1|0)|0;for(a.$prev_length=a.$prev_length-2|0;d=a.$strstart+1|0,a.$strstart=d,d<=e&&(a.$ins_h=(a.$ins_h<<a.$hash_shift^a.$window.data[a.$strstart+2|0]&255)&a.$hash_mask,c=a.$head.data[a.$ins_h]&65535,a.$prev.data[a.$strstart&a.$w_mask]=a.$head.data[a.$ins_h],a.$head.data[a.$ins_h]=a.$strstart<<16>>16),d=a.$prev_length-1|0,a.$prev_length=d,d;);a.$match_available=0;a.$match_length=2;a.$strstart=a.$strstart+1|0;if(f&&(Id(a,
0),!a.$strm.$avail_out))break}else if(a.$match_available){if((f=ig(a,0,a.$window.data[a.$strstart-1|0]&255))&&Id(a,0),a.$strstart=a.$strstart+1|0,a.$lookahead=a.$lookahead-1|0,!a.$strm.$avail_out)break}else a.$match_available=1,a.$strstart=a.$strstart+1|0,a.$lookahead=a.$lookahead-1|0}return 0}function Mn(a,b){var c=a.$max_chain_length;var d=a.$strstart;var e=a.$prev_length;var f=a.$strstart<=(a.$w_size-262|0)?0:a.$strstart-(a.$w_size-262|0)|0;var h=a.$nice_match;var n=a.$w_mask;var k=a.$strstart+
258|0;var p=a.$window.data;var u=d+e|0;var w=p[u-1|0];var E=a.$window.data[u];a.$prev_length>=a.$good_match&&(c>>=2);h>a.$lookahead&&(h=a.$lookahead);a:for(;;){p=a.$window.data;var A=b+e|0;if(p[A]==E&&a.$window.data[A-1|0]==w&&a.$window.data[b]==a.$window.data[d]&&(p=a.$window.data,A=b+1|0,p[A]==a.$window.data[d+1|0])){d=d+2|0;u=A+1|0;b:for(;;){p=a.$window.data;d=d+1|0;A=p[d];p=a.$window.data;var K=u+1|0;if(A!=p[K])break;p=a.$window.data;d=d+1|0;u=p[d];p=a.$window.data;A=K+1|0;if(u!=p[A])break b;
p=a.$window.data;d=d+1|0;u=p[d];p=a.$window.data;A=A+1|0;if(u!=p[A])break b;p=a.$window.data;d=d+1|0;u=p[d];p=a.$window.data;A=A+1|0;if(u!=p[A])break b;p=a.$window.data;d=d+1|0;u=p[d];p=a.$window.data;A=A+1|0;if(u!=p[A])break b;p=a.$window.data;d=d+1|0;u=p[d];p=a.$window.data;A=A+1|0;if(u!=p[A])break b;p=a.$window.data;d=d+1|0;u=p[d];p=a.$window.data;A=A+1|0;if(u!=p[A])break b;p=a.$window.data;d=d+1|0;K=p[d];p=a.$window.data;u=A+1|0;if(K!=p[u])break b;if(d>=k)break b}A=258-(k-d|0)|0;d=k-258|0;if(A>
e){a.$match_start=b;if(A>=h)break;p=a.$window.data;u=d+A|0;w=p[u-1|0];E=a.$window.data[u];e=A}}b=a.$prev.data[b&n]&65535;if(b<=f){A=e;break a}c=c+-1|0;if(!c){A=e;break a}}return A<=a.$lookahead?A:a.$lookahead}function Uw(a,b,c){a:{var d=1;a.$strm.$msg=null;-1==b&&(b=6);0>c?(d=0,c=-c|0):15<c&&(d=2,c=c+-16|0,a.$strm.$adler=Vw());if(!(9>c||15<c||0>b||9<b)){a.$strm.$dstate=a;a.$wrap3=d;a.$w_bits=c;a.$w_size=1<<a.$w_bits;a.$w_mask=a.$w_size-1|0;a.$hash_bits=15;a.$hash_size=1<<a.$hash_bits;a.$hash_mask=
a.$hash_size-1|0;a.$hash_shift=((a.$hash_bits+3|0)-1|0)/3|0;a.$window=$a(2*a.$w_size|0);a.$prev=Md(a.$w_size);a.$head=Md(a.$hash_size);a.$lit_bufsize=16384;a.$pending_buf=$a(3*a.$lit_bufsize|0);a.$pending_buf_size=3*a.$lit_bufsize|0;a.$d_buf=a.$lit_bufsize;a.$l_buf=$a(a.$lit_bufsize);a.$level=b;a.$strategy=0;a.$method=8;a=Ww(a);break a}a=-2}return a}function Ww(a){var b=a.$strm;a.$strm.$total_out=ia;b.$total_in=ia;a.$strm.$msg=null;a.$strm.$data_type=2;a.$pending=0;a.$pending_out=0;0>a.$wrap3&&(a.$wrap3=
-a.$wrap3|0);a.$status0=a.$wrap3?42:113;a.$strm.$adler.$reset0();a.$last_flush=0;Gw(a);Fw(a);return 0}function Xw(a,b){var c=Va(b,4);if(0>=c&&0<=b){a:{if(null!==a.$strm.$next_out&&(null!==a.$strm.$next_in||!a.$strm.$avail_in)){if(666!=a.$status0)break a;if(!c)break a}a=a.$strm;ed();a.$msg=Oh.data[4];return-2}if(!a.$strm.$avail_out)return a=a.$strm,ed(),a.$msg=Oh.data[7],-5;var d=a.$last_flush;a.$last_flush=b;if(42==a.$status0){if(2==a.$wrap3)Nn(a).$put3(a),a.$status0=113;else{var e=(8+((a.$w_bits-
8|0)<<4)|0)<<8;var f=((a.$level-1|0)&255)>>1;3<f&&(f=3);e|=f<<6;a.$strstart&&(e|=32);a.$status0=113;hg(a,e+(31-(e%31|0)|0)|0);a.$strstart&&(e=a.$strm.$adler.$getValue1(),hg(a,ka(fb(e,16))),hg(a,ka(Da(e,F(65535)))))}a.$strm.$adler.$reset0()}a:{if(a.$pending){a.$strm.$flush_pending();if(a.$strm.$avail_out)break a;a.$last_flush=-1;return 0}if(!a.$strm.$avail_in&&b<=d&&c)return a=a.$strm,ed(),a.$msg=Oh.data[7],-5}if(666==a.$status0&&a.$strm.$avail_in)return a=a.$strm,ed(),a.$msg=Oh.data[7],-5;a:{if(!a.$strm.$avail_in&&
!a.$lookahead){if(!b)break a;if(666==a.$status0)break a}b:switch(d=-1,ed(),Gb.data[a.$level].$func){case 0:d=Rw(a,b);break b;case 1:d=Sw(a,b);break b;case 2:d=Tw(a,b)}e=Va(d,2);e&&3!=d||(a.$status0=666);if(d&&e){if(1!=d)break a;b:if(1==b)Nw(a);else if(Kn(a,0,0,0),3==b)for(b=0;;){if(b>=a.$hash_size)break b;a.$head.data[b]=0;b=b+1|0}a.$strm.$flush_pending();if(a.$strm.$avail_out)break a;a.$last_flush=-1;return 0}a.$strm.$avail_out||(a.$last_flush=-1);return 0}if(c)return 0;if(0>=a.$wrap3)return 1;2!=
a.$wrap3?(e=a.$strm.$adler.$getValue1(),hg(a,ka(fb(e,16))),hg(a,ka(Da(e,F(65535))))):(e=a.$strm.$adler.$getValue1(),Ja(a,ka(Da(e,F(255)))<<24>>24),Ja(a,ka(Da(Bb(e,8),F(255)))<<24>>24),Ja(a,ka(Da(Bb(e,16),F(255)))<<24>>24),Ja(a,ka(Da(Bb(e,24),F(255)))<<24>>24),Ja(a,ka(Da(a.$strm.$total_in,F(255)))<<24>>24),Ja(a,ka(Da(Bb(a.$strm.$total_in,8),F(255)))<<24>>24),Ja(a,ka(Da(Bb(a.$strm.$total_in,16),F(255)))<<24>>24),Ja(a,ka(Da(Bb(a.$strm.$total_in,24),F(255)))<<24>>24),Nn(a).$setCRC(e));a.$strm.$flush_pending();
0<a.$wrap3&&(a.$wrap3=-a.$wrap3|0);return a.$pending?0:1}return-2}function Nn(a){null===a.$monitor&&Gk(a);if(null===a.$monitor.$owner)a.$monitor.$owner=nd();else if(a.$monitor.$owner!==nd()){var b=g[0];var c=new On;Qa(c,b);y(c)}b=a.$monitor;b.$count=b.$count+1|0;try{if(null===a.$gheader){var d=new zu;Au(d);a.$gheader=d}return a.$gheader}finally{Ze(a)||a.$monitor.$owner!==nd()?y(Bp()):(d=a.$monitor,b=d.$count-1|0,d.$count=b,b||(a.$monitor.$owner=null),Ze(a))}}function Yw(){J.call(this);this.$this$017=
null}function Zw(a,b){a.$this$017=b;ja(a)}function yh(){la.call(this);this.$rgb=0}function Ge(){Ge=Q(yh);var a;jg=Sc(g[357],0,-1);zc=Sc(g[358],1,4137944);Xd=Sc(g[359],2,2349128);yd=Sc(g[360],3,14164816);He=Sc(g[361],4,12133336);Qf=Sc(g[362],5,2349254);kg=Sc(g[363],6,14186531);Rh=Sc(g[364],7,14164919);Sh=Sc(g[365],8,14164991);Wj=Sc(g[366],9,16711154);Xj=Sc(g[367],10,6185050);$w=t(yh,[jg,zc,Xd,yd,He,Qf,kg,Rh,Sh,Wj,Xj]);Pn=Ch();var b=uj().data;var c=b.length;for(a=0;a<c;){var d=b[a];-1!=d.$rgb&&Pn.$put1(wb(d.$rgb),
d);a=a+1|0}a:if(pa(),Yc)for(O(),Zb(ea,g[368]),b=uj().data,c=b.length,a=0;;){if(a>=c)break a;d=b[a];if(d!==jg){var e=ea;var f=d.$rgb;f=lg(f);me(e,g[369],d,f)}a=a+1|0}}function Sc(a,b,c){var d=new yh;Ge();zb(d,a,b);d.$rgb=c;return d}function uj(){Ge();return $w.$clone()}function Yj(a){Ge();a=Pn.$get4(wb(a&16777215));return null!==a?a:jg}function Qn(){Qn=Q(ax);var a,b,c;var d=a=null;a:{try{var e=new bx;ba(e);y(e);nt(void 0);a=b=(void 0).$getField(g[370]).$get4(null);d=c=(void 0).$getField(g[371]).$get4(null);
break a}catch(f){if(b=ya(f),!(b instanceof od))throw f;}b=a;c=d}Rn=b;cx=c}function Th(){m.call(this);this.$extra_bits=this.$static_tree=null;this.$max_length=this.$elems=this.$extra_base=0}function gg(){gg=Q(Th);Qh=rp([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,
198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,
189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,
9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8]);Ln=rp([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5]);var a=new Th;var b=Qh;
qc();Sn(a,b,Sk,257,286,15);Hw=a;a=Ln;b=qi;var c=new Th;Sn(c,a,b,0,30,15);Iw=c;a=$p;b=new Th;Sn(b,null,a,0,19,7);Jw=b}function Sn(a,b,c,d,e,f){gg();a.$static_tree=b;a.$extra_bits=c;a.$extra_base=d;a.$elems=e;a.$max_length=f}function pa(){pa=Q(dx);Yc=window.EarsDebug?1:0;var a;var b=window.EarsDebug instanceof Array?window.EarsDebug:null;if(null===b)Qe=null;else{var c=ex();for(a=0;a<b.length;)c.$add2(vb(b[a])),a=a+1|0;Qe=c}b=g[376];null===b&&y(qv(g[337]));wg();df=1;c=new vv;c.$backRefs=Oa(Tb,10);c.$globalGroupIndex=
-1;c.$compCount=-1;c.$consCount=-1;a=new fx;gx(a,b,16);c.$lexemes=a;c.$flags=16;c.$start3=wv(c,-1,c.$flags,null);c.$lexemes.$isEmpty()?(c.$needsBackRefReplacement&&c.$start3.$processSecondPass(),Tn=c):(y(Na(g[14],c.$lexemes.$toString(),c.$lexemes.$getIndex())),Tn=void 0);hx=Ic(1E6*performance.now());if(Yc){Qn();if(null===Rn)O(),Cd(Re,g[377],g[378]);else{O();b=Re;c=g[379];a=g[378];var d=cx,e=Rn;pa();Ca(b)&&Ma(b,c,t(m,[a,d,e]))}if(null===Qe)O(),Zb(Re,g[380]);else for(O(),Cd(Re,g[381],Qe),b=Qe.$iterator();b.$hasNext();)c=
b.$next0(),O(),Un.$contains0(c)||Cd(Re,g[382],c)}}function Ca(a){pa();a:{b:{if(Yc){O();if(a===Re)break b;if(null===Qe)break b;if(Qe.$contains0(a.$toString()))break b}a=0;break a}a=1}return a}function Ma(a,b,c){var d;pa();if(Ca(a)){var e=cr();b=ix(Tn,b);for(d=0;jx(b);){a:{if(null!==c){var f=c.data;if(d<f.length){f=Ij(f[d]).$replace(g[372],g[373]).$replace(g[374],g[375]);break a}}f=g[376]}kx(b,e,f);d=d+1|0}lx(b,e);d=gf(Ic(1E6*performance.now()),hx);b=ka(ub(d,F(1E9)));d=ka(Oc(ub(d,F(1E6)),F(1E3)));if(null!==
c&&(f=c.data,c=f.length,0<c&&(c=c-1|0,f[c]instanceof od))){var h=new Zu;$u(h);var n=new mx;nx(n,h);f[c].$printStackTrace0(n);n.$flush();console.debug(Pb(h.$toString().$trim()))}f=a.$toString();c=e.$toString();a=console;e=a.debug;f=Pb(f);c=Pb(c);b="[T+"+("000"+b).slice(-3)+"."+("000"+d).slice(-3)+"] ("+f+"): "+c;e.call(a,Pb(vb(b)))}}function Zb(a,b){pa();Ca(a)&&Ma(a,b,Oa(m,0))}function Cd(a,b,c){pa();if(Ca(a)){var d=Oa(m,1);d.data[0]=c;Ma(a,b,d)}}function Uh(a,b,c){pa();if(Ca(a)){var d=Oa(m,1);d.data[0]=
Ya(c);Ma(a,b,d)}}function mg(a,b,c){pa();if(Ca(a)){var d=Oa(m,1);var e=d.data;Vh();var f=new Vn;ox(f,c);e[0]=f;Ma(a,b,d)}}function nc(a,b,c){pa();if(Ca(a)){var d=Oa(m,1);d.data[0]=re(c);Ma(a,b,d)}}function zj(a,b,c){pa();if(Ca(a)){var d=Oa(m,1);d.data[0]=wb(c);Ma(a,b,d)}}function Tm(a,b,c,d){pa();Ca(a)&&Ma(a,b,t(m,[wb(c),d]))}function me(a,b,c,d){pa();Ca(a)&&Ma(a,b,t(m,[c,d]))}function Zj(a,b,c,d,e,f){pa();Ca(a)&&Ma(a,b,t(m,[Ya(c),Ya(d),Ya(e),Ya(f)]))}function ki(a,b,c,d,e,f,h,n,k){pa();Ca(a)&&Ma(a,
b,t(m,[wb(c),wb(d),wb(e),wb(f),h,n,k]))}function Wh(){Wh=Q(px);ec(ge())}function gt(a){Wh();if(Ab(a,ia))a=g[260];else{Wh();if(Ab(a,ia))var b=64;else{b=0;var c=fb(a,32);Vj(c,ia)?b=32:c=a;var d=fb(c,16);Ab(d,ia)?d=c:b|=16;c=fb(d,8);Ab(c,ia)?c=d:b|=8;d=fb(c,4);Ab(d,ia)?d=c:b|=4;c=fb(d,2);Ab(c,ia)?c=d:b|=2;Vj(fb(c,1),ia)&&(b|=1);b=(64-b|0)-1|0}c=(((64-b|0)+4|0)-1|0)/4|0;b=ob(c);c=Jb(c-1|0,4);for(d=0;0<=c;){var e=b.data;var f=d+1|0;e[d]=bf(ka(fb(a,c))&15,16);c=c-4|0;d=f}a=Xe(b)}return a}function Wn(a,
b){return qx(a,b)}function rx(){m.call(this);this.$values1=this.$table=null;this.$size1=this.$mask=0}function ks(a){var b=new rx;sx(b,a);return b}function sx(a,b){for(;b>=a.$mask;)a.$mask=a.$mask<<1|1;a.$mask=a.$mask<<1|1;a.$table=ma(a.$mask+1|0);a.$values1=ma(a.$mask+1|0);a.$size1=b}function Jd(){Hc.call(this);this.$digits=null;this.$firstNonzeroDigit=this.$sign1=this.$numberLength=0}function lc(){lc=Q(Jd);var a;$d=Bc(0,0);tx=Bc(1,1);ux=Bc(1,10);ee=Bc(-1,1);vx=t(Jd,[$d,tx,Bc(1,2),Bc(1,3),Bc(1,4),
Bc(1,5),Bc(1,6),Bc(1,7),Bc(1,8),Bc(1,9),ux]);Xn=Oa(Jd,32);for(a=0;a<Xn.data.length;)Xn.data[a]=Sm(yc(F(1),a)),a=a+1|0}function Bc(a,b){var c=new Jd;wx(c,a,b);return c}function Gd(a,b,c){var d=new Jd;xx(d,a,b,c);return d}function yx(a,b){var c=new Jd;zx(c,a,b);return c}function Ax(a,b,c){var d,e;lc();a.$firstNonzeroDigit=-2;null===c&&y(Yd());if(-1<=b&&1>=b){a:if(!b){var f=c.data;var h=f.length;for(d=0;;){if(d>=h)break a;if(e=f[d])break;d=d+1|0}y(je(g[383]))}if(c.data.length){a.$sign1=b;b=c.data;var n=
b.length;f=n&3;a.$numberLength=(n>>2)+(f?1:0)|0;a.$digits=ma(a.$numberLength);for(c=0;n>f;){h=a.$digits.data;d=c+1|0;e=n+-1|0;n=b[e]&255;var k=e+-1|0;e=n|(b[k]&255)<<8;k=k+-1|0;e|=(b[k]&255)<<16;n=k+-1|0;h[c]=e|(b[n]&255)<<24;c=d}for(f=0;f<n;)a.$digits.data[c]=a.$digits.data[c]<<8|b[f]&255,f=f+1|0;de(a)}else a.$sign1=0,a.$numberLength=1,f=ma(1),f.data[0]=0,a.$digits=f}else y(je(g[384]))}function wx(a,b,c){lc();a.$firstNonzeroDigit=-2;a.$sign1=b;a.$numberLength=1;b=ma(1);b.data[0]=c;a.$digits=b}function xx(a,
b,c,d){lc();a.$firstNonzeroDigit=-2;a.$sign1=b;a.$numberLength=c;a.$digits=d}function zx(a,b,c){lc();a.$firstNonzeroDigit=-2;a.$sign1=b;Ab(Da(c,Fa(0,4294967295)),ia)?(a.$numberLength=1,b=ma(1),b.data[0]=ka(c),a.$digits=b):(a.$numberLength=2,a.$digits=kd([ka(c),Bx(c)]))}function Sm(a){lc();return yf(a,ia)?Ab(a,F(-1))?ee:yx(-1,Cc(a)):Vg(a,F(10))?yx(1,a):vx.data[ka(a)]}function de(a){for(var b,c;0<a.$numberLength&&(b=a.$digits.data,c=a.$numberLength-1|0,a.$numberLength=c,!b[c]););b=a.$digits.data;c=
a.$numberLength;a.$numberLength=c+1|0;b[c]||(a.$sign1=0)}function Cx(){J.call(this);this.$this$018=this.$val$lHS=null}function Dx(a,b,c){a.$this$018=b;a.$val$lHS=c;ja(a)}function Ex(){J.call(this);this.$this$019=this.$val$thisClass=this.$val$lHS0=null}function Fx(a,b,c,d){a.$this$019=b;a.$val$lHS0=c;a.$val$thisClass=d;ja(a)}function Gx(){J.call(this);this.$this$020=null}function Hx(a,b){a.$this$020=b;ja(a)}function Ix(){J.call(this);this.$this$021=this.$val$bs=null}function Jx(a,b,c){a.$this$021=
b;a.$val$bs=c;ja(a)}function Pv(a,b,c,d){xb(a,b,c,d);Pd();b.$setNext(kf)}function Kx(){J.call(this);this.$this$022=this.$val$clazz3=null}function Lx(a,b,c){a.$this$022=b;a.$val$clazz3=c;ja(a)}function Mx(){J.call(this);this.$this$023=this.$val$clazz4=null}function Nx(a,b,c){a.$this$023=b;a.$val$clazz4=c;ja(a)}function Ox(){J.call(this);this.$val$curAlt5=0;this.$this$024=this.$val$clazz5=this.$val$nb1=null}function Px(a,b,c,d,e){a.$this$024=b;a.$val$curAlt5=c;a.$val$nb1=d;a.$val$clazz5=e;ja(a)}function Ut(a){var b;
var c=0;for(b=1;;){var d=a.$characters0.data;var e=a.$pointer;a.$pointer=e+1|0;d=d[e];d=34>d?d-32|0:92<=d?(d-32|0)-2|0:(d-32|0)-1|0;e=1!=(d%2|0)?0:1;c=c+Jb(b,d/2|0)|0;b=46*b|0;if(!e)break}return c}function Vt(a){a=Ut(a);var b=a/2|0;a%2|0&&(b=-b|0);return b}function Qx(){J.call(this);this.$val$curAlt6=0;this.$this$025=this.$val$clazz6=this.$val$nb2=null}function Rx(a,b,c,d,e){a.$this$025=b;a.$val$curAlt6=c;a.$val$nb2=d;a.$val$clazz6=e;ja(a)}function Sx(){J.call(this);this.$val$curAlt7=0;this.$this$026=
this.$val$clazz7=this.$val$nb3=null}function Tx(a,b,c,d,e){a.$this$026=b;a.$val$curAlt7=c;a.$val$nb3=d;a.$val$clazz7=e;ja(a)}function Lv(){Pa.call(this);this.$string2=null}function Mv(a,b){var c;Jc(a);var d=H();for(c=0;c<b.$length();)d.$append11(ae(be(b.$charAt(c)))),c=c+1|0;a.$string2=d.$toString();a.$charCount=d.$length()}function Ux(){J.call(this);this.$val$curAlt8=0;this.$this$027=this.$val$clazz8=this.$val$nb4=null}function Vx(a,b,c,d,e){a.$this$027=b;a.$val$curAlt8=c;a.$val$nb4=d;a.$val$clazz8=
e;ja(a)}function Wx(){J.call(this);this.$val$clazz9=null;this.$val$curAlt9=0;this.$this$028=null}function Xx(a,b,c,d){a.$this$028=b;a.$val$clazz9=c;a.$val$curAlt9=d;ja(a)}function Yx(){J.call(this);this.$this$029=null}function Zx(a,b){a.$this$029=b;ja(a)}function $x(){J.call(this);this.$val$clazz10=null;this.$val$curAlt10=0;this.$this$030=null}function ay(a,b,c,d){a.$this$030=b;a.$val$clazz10=c;a.$val$curAlt10=d;ja(a)}function Yn(a){var b=new ak;Td(b,a);return b}function H(){var a=new ak;Sg(a);return a}
function by(){Ka.call(this);this.$withSurrogates=this.$withoutSurrogates=null}function Qj(a,b){var c=new by;cy(c,a,b);return c}function cy(a,b,c){ta(a);a.$withoutSurrogates=b;a.$withSurrogates=c}function kv(){var a=new dy;ba(a);return a}function zv(a){Xc(a,0)}function eg(a){var b=new ey;fy(b,a);return b}function fy(a,b){eq(a,b);a.$charCount=0}function gy(){var a=new Ob;ba(a);return a}function Zn(a){var b=new Ob;Qa(b,a);return b}function bk(){var a=new hy;ba(a);return a}function iy(){m.call(this);
this.$removeIndex=this.$size2=this.$modCount1=this.$index3=0;this.$this$031=null}function jy(a,b){a.$this$031=b;a.$modCount1=a.$this$031.$modCount;a.$size2=a.$this$031.$size();a.$removeIndex=-1}function ky(){Zg.call(this);this.$max2=this.$min3=0}function ly(a,b,c){a.$min3=b;a.$max2=c}function my(){J.call(this);this.$this$032=null}function ny(a,b){a.$this$032=b;ja(a)}function ck(){m.call(this);this.$enabled=0;this.$earAnchor=this.$earMode=null;this.$horn=this.$claws=0;this.$tailMode=null;this.$chestSize=
this.$snoutDepth=this.$snoutHeight=this.$snoutWidth=this.$snoutOffset=this.$tailBend3=this.$tailBend2=this.$tailBend1=this.$tailBend0=this.$tailSegments=0;this.$wingMode=null;this.$emissive0=this.$capeEnabled=this.$animateWings=0;this.$alfalfa=this.$emissiveWing=this.$emissiveSkin=null}function Kd(){Kd=Q(ck);new oy;var a=new ck;Kd();a.$enabled=0;Zc();a.$earMode=$c;db();a.$earAnchor=mb;a.$claws=0;a.$horn=0;ad();a.$tailMode=rd;a.$tailSegments=0;a.$tailBend0=0;a.$tailBend1=0;a.$tailBend2=0;a.$tailBend3=
0;a.$snoutOffset=0;a.$snoutWidth=0;a.$snoutHeight=0;a.$snoutDepth=0;a.$chestSize=0;bd();a.$wingMode=Nc;a.$animateWings=1;a.$capeEnabled=0;a.$emissive0=0;ce();a.$emissiveSkin=Jh;a.$emissiveWing=Jh;Bd();a.$alfalfa=Je;dk=a}function py(){Kd();return new qy}function ry(a,b,c){Kd();Kd();a.$enabled=1;a.$earMode=b.$earMode0;a.$earAnchor=b.$earAnchor0;a.$claws=b.$claws1;a.$horn=b.$horn1;a.$tailMode=b.$tailMode0;a.$tailSegments=b.$tailSegments0;a.$tailBend0=b.$tailBend00;a.$tailBend1=b.$tailBend10;a.$tailBend2=
b.$tailBend20;a.$tailBend3=b.$tailBend30;a.$snoutOffset=b.$snoutOffset0;a.$snoutWidth=b.$snoutWidth0;a.$snoutHeight=b.$snoutHeight0;a.$snoutDepth=b.$snoutDepth0;a.$chestSize=b.$chestSize0;a.$wingMode=b.$wingMode0;a.$animateWings=b.$animateWings0;a.$capeEnabled=b.$capeEnabled0;a.$emissive0=b.$emissive1;a.$emissiveSkin=b.$emissiveSkin0;a.$emissiveWing=b.$emissiveWing0;a.$alfalfa=b.$alfalfa0}function $n(){m.call(this);this.$initialized=0;this.$value2=null}function sy(a,b,c,d,e){a.$data3=b;a.$width=c;
a.$height=d;a.$swapRedBlue=e}function ek(){m.call(this);this.$variantCode=this.$languageCode=this.$countryCode=null}function oc(){oc=Q(ek);Za(g[414],g[415]);Za(g[416],g[415]);Za(g[417],g[418]);Za(g[417],g[14]);Za(g[414],g[14]);Za(g[416],g[419]);Za(g[416],g[14]);Za(g[420],g[14]);Za(g[420],g[421]);Za(g[422],g[14]);Za(g[422],g[423]);Za(g[424],g[425]);Za(g[424],g[14]);Za(g[426],g[427]);Za(g[426],g[14]);Za(g[417],g[418]);Za(g[417],g[418]);Za(g[417],g[428]);Za(g[417],g[428]);Za(g[414],g[429]);Za(g[414],
g[430]);gd=Za(g[14],g[14]);var a=null!==hq().value?vb(hq().value):null;var b=a.$indexOf3(95);var c=a.$substring(0,b);a=a.$substring0(b+1|0);b=g[14];var d=new ek;ao(d,c,a,b)}function Za(a,b){var c=new ek;ty(c,a,b);return c}function ty(a,b,c){oc();ao(a,b,c,g[14])}function ao(a,b,c,d){oc();null!==b&&null!==c&&null!==d?(b.$length()||c.$length()?(a.$languageCode=b,a.$countryCode=c):(a.$languageCode=g[14],a.$countryCode=g[14]),a.$variantCode=d):y(Yd())}function Zc(){Zc=Q(Uf);$c=hd(g[34],0);Dg=hd(g[431],
1);Eg=hd(g[432],2);nf=hd(g[433],3);ne=hd(g[434],4);Fg=hd(g[435],5);Gg=hd(g[39],6);Hg=hd(g[436],7);Jg=hd(g[437],8);Kg=hd(g[438],9);uy=t(Uf,[$c,Dg,Eg,nf,ne,Fg,Gg,Hg,Jg,Kg])}function hd(a,b){var c=new Uf;Zc();zb(c,a,b);return c}function iD(){Zc();return uy.$clone()}function vy(){J.call(this);this.$this$033=null}function wy(a,b){a.$this$033=b;ja(a)}function xy(){J.call(this);this.$this$034=null}function yy(a,b){a.$this$034=b;ja(a)}function zy(){rn.call(this);this.$finished0=0}function Ay(a,b,c){By(a,
b,15,c)}function By(a,b,c,d){av(a);a.$finished0=0;if(b=bo(a,b,c,d))a=H().$append1(b).$append(g[4]).$append(a.$msg).$toString(),b=new co,Qa(b,a),y(b)}function bo(a,b,c,d){a.$finished0=0;var e=new Cn;Ew(e,a);a.$dstate=e;a=a.$dstate;d&&(c=-c|0);return Uw(a,b,c)}function Cy(a,b){if(null===a.$dstate)return-2;b=Xw(a.$dstate,b);1==b&&(a.$finished0=1);return b}function Dy(a,b,c){a.$flushParm=0;a.$compressLevel=-1;a.$strategy0=0;if(-1<=b&&9>=b){a.$compressLevel=b;try{var d=a.$compressLevel,e=new zy;Ay(e,d,
c);a.$impl0=e}catch(f){if(b=ya(f),!(b instanceof co))throw f;}a.$nowrap=c}else y(xd())}function eo(){m.call(this);this.$value3=this.$key0=null}function Ey(a,b,c){a.$key0=b;a.$value3=c}function fo(){eo.call(this);this.$origKeyHash=0;this.$next1=null}function Fy(a,b,c){Ey(a,b,null);a.$origKeyHash=c}function go(){ve.call(this);this.$start4=0;this.$order=this.$array2=null}function Mm(a,b,c,d,e,f){Oi(a,c);ui();a.$order=lq;a.$start4=b;a.$array2=d;a.$position=e;a.$limit=f}function ss(a,b){return a.$put2(b,
0,b.data.length)}function Nm(a){er(a);return a}function et(){go.call(this);this.$readOnly2=this.$direct=0}function Gy(){Rc.call(this);this.$backingMap=null}function ex(){var a=new Gy;Hy(a);return a}function Hy(a){var b=Ch();a.$backingMap=b}function Vf(){la.call(this);this.$anchor=null}function Z(){Z=Q(Vf);var a=new Vf;mh();var b=g[442],c=oh;Z();zb(a,b,0);a.$anchor=c;cl=a;pe=id(g[256],1,oh);Sd=id(g[443],2,oh);Li=id(g[444],3,ym);jl=id(g[445],4,zm);il=id(g[446],5,Am);kl=id(g[447],6,Bm);yi=id(g[448],
7,Of);xc=id(g[449],8,Of);Vb=id(g[450],9,Of);zi=id(g[451],10,Of);Iy=t(Vf,[cl,pe,Sd,Li,jl,il,kl,yi,xc,Vb,zi])}function id(a,b,c){var d=new Vf;Z();zb(d,a,b);d.$anchor=c;return d}function jD(){Z();return Iy.$clone()}function bd(){bd=Q(Wf);Nc=Se(g[34],0);Ng=Se(g[452],1);Ei=Se(g[453],2);Di=Se(g[454],3);Ci=Se(g[455],4);Fi=Se(g[456],5);Gi=Se(g[457],6);Jy=t(Wf,[Nc,Ng,Ei,Di,Ci,Fi,Gi])}function Se(a,b){var c=new Wf;bd();zb(c,a,b);return c}function kD(){bd();return Jy.$clone()}function kw(){va.call(this);this.$lt1=
null}function lw(a,b){ta(a);a.$lt1=b}function ji(){ji=Q(Ky);Jp=new Ly;Qm(Rm(t(xj,[nb(8,0,24,8),nb(0,8,32,16),nb(4,16,12,20),nb(20,16,36,20),nb(44,16,52,20),nb(0,20,56,32),nb(20,48,28,52),nb(36,48,44,52),nb(16,52,48,64)])))}function My(){m.call(this);this.$value4=this.$key1=null}function Ny(a,b,c){a.$key1=b;a.$value4=c}function Oy(a,b){Ny(a,b.$getKey(),b.$getValue())}function ho(){m.call(this);this.$tag=null}function O(){O=Q(ho);Un=ex();Re=bc(g[460]);bc(g[460]);bc(g[461]);ol=bc(g[462]);ea=bc(g[463]);
bc(g[464]);Jk=bc(g[465]);vq=bc(g[466]);bc(g[467]);bc(g[468]);bc(g[469]);na=bc(g[470]);bc(g[471]);bc(g[472])}function bc(a){var b=new ho;O();b.$tag=a;Un.$add2(a);return b}function T(){T=Q(zh);D=fk(g[34],0);lb=fk(g[474],1);Gc=fk(g[38],2);$e=fk(g[475],3);Py=t(zh,[D,lb,Gc,$e])}function fk(a,b){var c=new zh;T();zb(c,a,b);return c}function Ms(){T();return Py.$clone()}function Ik(a){io();switch(ng.data[a.$ordinal0]){case 1:break;case 2:return T(),D;case 3:return T(),lb;case 4:return T(),$e;default:y(Eu(H().$append(g[473]).$append12(a).$toString()))}T();
return Gc}function bv(){m.call(this);this.$s2=this.$s1=ia}function cv(a){a.$s1=F(1);a.$s2=ia}function ow(){Pa.call(this);this.$ch3=0}function pw(a,b){Jc(a);a.$charCount=2;a.$ch3=Zf($f(b))}function nl(){if(null===jo){var a=new $s;Kj();at(a,Tu,0);jo=a}return jo}function Pc(a,b,c,d,e){var f;if(null!==a&&null!==c){if(0<=b&&0<=d&&0<=e&&(b+e|0)<=Vr(a)&&(d+e|0)<=Vr(c)){a:{b:if(a!==c){var h=Od(a).$getComponentType();var n=Od(c).$getComponentType();if(null!==h&&null!==n){if(h===n)break b;if(!h.$isPrimitive0()&&
!n.$isPrimitive0()){h=0;for(f=b;h<e;){var k=a.data;var p=f+1|0;f=k[f];n.$isInstance0(f)||(ko(a,b,c,d,h),y(Fm()));h=h+1|0;f=p}ko(a,b,c,d,e);return}if(!h.$isPrimitive0())break a;if(n.$isPrimitive0())break b;else break a}y(Fm())}ko(a,b,c,d,e);return}y(Fm())}y(Sb())}y(qv(g[478]))}function ko(a,b,c,d,e){if(a!==c||d<b)for(var f=0;f<e;f=f+1|0)c.data[d++]=a.data[b++];else for(b=b+e|0,d=d+e|0,f=0;f<e;f=f+1|0)c.data[--d]=a.data[--b]}function Qy(){M.call(this);this.$end2=this.$start5=0}function B(a,b){var c=
new Qy;Ry(c,a,b);return c}function Ry(a,b,c){a.$start5=b;a.$end2=c}function io(){io=Q(Sy);ng=ma(Ms().data.length);ng.data[$e.$ordinal0]=1;ng.data[lb.$ordinal0]=2;ng.data[D.$ordinal0]=3;ng.data[Gc.$ordinal0]=4;Xh=ma(Ls().data.length);Xh.data[I.$ordinal0]=1;Xh.data[X.$ordinal0]=2;Xh.data[af.$ordinal0]=3;Xh.data[li.$ordinal0]=4}function Ty(){m.call(this);this.$value5=this.$namespace=null}function Aq(a,b){var c=new Ty;c.$namespace=a;c.$value5=b;return c}function Uy(){m.call(this);this.$matchResult=this.$string3=
this.$start6=this.$pat=null;this.$appendPos=this.$rightBound0=this.$leftBound0=0;this.$replacementParts=this.$processedRepl=this.$replacement0=null}function ix(a,b){var c=new Uy;Vy(c,a,b);return c}function kx(a,b,c){a:{var d,e,f;if(null!==a.$replacement0&&a.$replacement0.$equals(c))if(null===a.$replacementParts)var h=a.$processedRepl;else{h=H();for(d=0;d<a.$replacementParts.$size();)h.$append12(a.$replacementParts.$get(d)),d=d+1|0;h=h.$toString()}else{a.$replacement0=c;c=c.$toCharArray();var n=H();
a.$replacementParts=null;var k=f=e=0;b:{c:for(;;){var p=c.data;var u=p.length;if(e>=u){null!==a.$replacementParts&&f!=n.$length()&&a.$replacementParts.$add2(n.$subSequence(f,n.$length()));h=n.$toString();break a}92!=p[e]||k||(k=1,e=e+1|0);if(k){if(e>=u)break c;n.$append11(p[e]);k=0}else if(36!=p[e])n.$append11(p[e]);else{null===a.$replacementParts&&(a.$replacementParts=pj());try{h=new Xa,e=e+1|0,nn(h,c,e,1),d=Lp(h),f!=n.$length()&&(a.$replacementParts.$add2(n.$subSequence(f,n.$length())),f=n.$length())}catch(N){if(h=
ya(N),h instanceof Eb)break b;else throw N;}try{var w=a.$replacementParts,E=w.$add2;p=a;u=d;var A=new Wy;Xy(A,p,u);E.call(w,A);var K=lo(a,d);f=f+K.$length()|0;n.$append(K)}catch(N){if(h=ya(N),h instanceof Eb)break b;else throw N;}}e=e+1|0}y(Sb())}y(hc(g[14]));h=void 0}}a.$processedRepl=h;b.$append25(a.$string3.$subSequence(a.$appendPos,Yy(a)));b.$append26(a.$processedRepl);a.$appendPos=Zy(a);return a}function lx(a,b){return b.$append25(a.$string3.$subSequence(a.$appendPos,a.$string3.$length()))}function lo(a,
b){return a.$matchResult.$group(b)}function mo(a,b){var c=a.$string3.$length();if(0<=b&&b<=c){a.$matchResult.$reset0();a.$matchResult.$setMode(1);a.$matchResult.$setStartIndex(b);b=a.$start6.$find(b,a.$string3,a.$matchResult);-1==b&&(a.$matchResult.$hitEnd=1);if(0<=b&&a.$matchResult.$isValid())return a.$matchResult.$finalizeMatch(),1;a.$matchResult.$startIndex=-1;return 0}y(rc(Ds(b)))}function jx(a){var b=a.$string3.$length();$y(a)||(b=a.$rightBound0);if(0<=a.$matchResult.$startIndex&&1==a.$matchResult.$mode0()){a.$matchResult.$startIndex=
a.$matchResult.$end0();if(a.$matchResult.$end0()==a.$matchResult.$start7()){var c=a.$matchResult;c.$startIndex=c.$startIndex+1|0}return a.$matchResult.$startIndex<=b&&mo(a,a.$matchResult.$startIndex)?1:0}return mo(a,a.$leftBound0)}function az(a,b){return a.$matchResult.$start(b)}function bz(a,b){return a.$matchResult.$end(b)}function Yy(a){return az(a,0)}function Zy(a){return bz(a,0)}function $y(a){return a.$matchResult.$hasTransparentBounds()}function Vy(a,b,c){a.$rightBound0=-1;a.$pat=b;a.$start6=
b.$start3;a.$string3=c;a.$leftBound0=0;a.$rightBound0=a.$string3.$length();var d=new As;var e=a.$leftBound0;var f=a.$rightBound0;var h=b.$globalGroupIndex;var n=tw(b);Bs(d,c,e,f,h,n,uw(b));a.$matchResult=d}function cz(){Ad.call(this);this.$written=0;this.$buff0=null}function dz(a,b){a.$out0=b;a.$buff0=$a(8)}function Te(a,b){a.$out0.$write(b);a.$written=a.$written+1|0}function ez(a,b){a.$buff0.data[0]=b>>24<<24>>24;a.$buff0.data[1]=b>>16<<24>>24;a.$buff0.data[2]=b>>8<<24>>24;a.$buff0.data[3]=b<<24>>
24;a.$out0.$write0(a.$buff0,0,4);a.$written=a.$written+4|0}function fz(){J.call(this);this.$this$035=null}function gz(a,b){a.$this$035=b;ja(a)}function qy(){m.call(this);this.$earAnchor0=this.$earMode0=null;this.$horn1=this.$claws1=0;this.$tailMode0=null;this.$chestSize0=this.$snoutDepth0=this.$snoutHeight0=this.$snoutWidth0=this.$snoutOffset0=this.$tailBend30=this.$tailBend20=this.$tailBend10=this.$tailBend00=this.$tailSegments0=0;this.$wingMode0=null;this.$emissive1=this.$capeEnabled0=this.$animateWings0=
0;this.$alfalfa0=this.$emissiveWing0=this.$emissiveSkin0=null}function no(a,b,c,d,e){return hz(iz(jz(kz(a,b),c),d),e)}function oo(a,b){a.$earMode0=b;return a}function po(a,b){a.$earAnchor0=b;return a}function qo(a,b){a.$claws1=b;return a}function ro(a,b){a.$horn1=b;return a}function so(a,b){a.$tailMode0=b;return a}function to(a,b){a.$tailSegments0=b;return a}function kz(a,b){a.$tailBend00=b;return a}function jz(a,b){a.$tailBend10=b;return a}function iz(a,b){a.$tailBend20=b;return a}function hz(a,
b){a.$tailBend30=b;return a}function uo(a,b){a.$snoutOffset0=b;return a}function vo(a,b){a.$snoutWidth0=b;return a}function wo(a,b){a.$snoutHeight0=b;return a}function xo(a,b){a.$snoutDepth0=b;return a}function yo(a,b){a.$chestSize0=b;return a}function gk(a,b){a.$wingMode0=b;return a}function zo(a,b){a.$animateWings0=b;return a}function Ao(a,b){a.$capeEnabled0=b;return a}function hk(a,b){a.$emissive1=b;return a}function lz(a,b){a.$emissiveSkin0=b;return a}function mz(a,b){a.$emissiveWing0=b;return a}
function nz(a,b){a.$alfalfa0=b;return a}function oz(a){var b=new ck;ry(b,a,null);return b}function db(){db=Q(Xf);mb=Bo(g[480],0);Ig=Bo(g[481],1);Nb=Bo(g[36],2);pz=t(Xf,[mb,Ig,Nb])}function Bo(a,b){var c=new Xf;db();zb(c,a,b);return c}function lD(){db();return pz.$clone()}function Cp(){m.call(this);this.$_00=null}function rw(a){var b=new qz;Jj(b,a);return b}function mx(){Kh.call(this);this.$out2=null;this.$autoflush=this.$ioError=0}function nx(a,b){rz(a,b,0)}function rz(a,b,c){Yu(a,b);a.$autoflush=
c;a.$out2=b}function Co(){Ka.call(this);this.$decomposedCharUTF160=this.$decomposedChar0=null;this.$decomposedCharLength0=0}function Gv(a,b){var c=new Co;sz(c,a,b);return c}function sz(a,b,c){ta(a);a.$decomposedChar0=b;a.$decomposedCharLength0=c}function Do(a){null===a.$decomposedCharUTF160&&(a.$decomposedCharUTF160=Xe(a.$decomposedChar0));return a.$decomposedCharUTF160}function tz(){m.call(this);this.$dv=this.$img0=null}function uz(a){var b=new tz;vz(b,a);return b}function vz(a,b){a.$img0=b;a.$dv=
new DataView(b.data.buffer)}function Db(){Db=Q(wz);Ge();xz=zc.$rgb;var a=Oa(la,20);var b=a.data;b[0]=yd;Zc();b[1]=$c;b[2]=zc;b[3]=Dg;b[4]=Xd;b[5]=Eg;b[6]=He;b[7]=nf;b[8]=Qf;b[9]=ne;b[10]=kg;b[11]=Fg;b[12]=Rh;b[13]=Gg;b[14]=Sh;b[15]=Hg;b[16]=Wj;b[17]=Jg;b[18]=Xj;b[19]=Kg;yz=Rf(a);a=Oa(la,6);b=a.data;b[0]=zc;db();b[1]=mb;b[2]=Xd;b[3]=Ig;b[4]=yd;b[5]=Nb;zz=Rf(a);a=Oa(la,10);b=a.data;b[0]=zc;Pf();b[1]=Fe;b[2]=yd;b[3]=Fe;b[4]=Xd;b[5]=lj;b[6]=He;b[7]=mj;b[8]=Qf;b[9]=nj;Az=Rf(a);a=Oa(la,18);b=a.data;b[0]=
yd;ad();b[1]=rd;b[2]=zc;b[3]=Ii;b[4]=Xd;b[5]=Ji;b[6]=He;b[7]=Ki;b[8]=kg;b[9]=Mi;b[10]=Rh;b[11]=Og;b[12]=Sh;b[13]=qf;b[14]=Wj;b[15]=Pg;b[16]=Xj;b[17]=rf;Bz=Rf(a);a=Oa(la,16);b=a.data;b[0]=zc;bd();b[1]=Nc;b[2]=yd;b[3]=Nc;b[4]=Rh;b[5]=Ng;b[6]=Xd;b[7]=Ei;b[8]=Qf;b[9]=Di;b[10]=kg;b[11]=Ci;b[12]=He;b[13]=Fi;b[14]=Sh;b[15]=Gi;Cz=Rf(a)}function ik(a){Db();if(!a)return 0;a=a-128|0;0>a&&(a=a+-1|0);0<=a&&(a=a+1|0);return a/128}function Eo(a,b){Db();return a.$getARGB(b%4|0,32+(b/4|0)|0)}function Fo(a,b){Db();
Db();var c=b%4|0;b=32+(b/4|0)|0;var d=a.$getARGB(c,b);d=Yj(d);if(d===jg){O();var e=ea,f=g[500];a=lg(a.$getARGB(0,32));pa();Ca(e)&&Ma(e,f,t(m,[wb(c),wb(b),a]))}return d}function jk(a,b,c,d,e){Db();return Dz(a,b,c,d,e,1)}function Dz(a,b,c,d,e,f){Db();if(!f)return O(),Cd(ea,g[501],e),null;a=Fo(a,b);c=c.$get4(a);if(null!==c)return O(),d=ea,b=g[502],pa(),Ca(d)&&Ma(d,b,t(m,[e,a,e,c])),c;if(null===d)return null;O();c=ea;b=g[503];pa();Ca(c)&&Ma(c,b,t(m,[a,e,d]));return d}function Go(a){Db();pa();Yc?(a=gt(Ug(Da(F(a),
Fa(4294967295,0)),Fa(0,255))).$substring0(2),oc(),a=a.$toUpperCase1(gd)):a=g[14];return a}function lg(a){Db();pa();Yc?(a=he(a|-16777216).$substring0(2),oc(),a=a.$toUpperCase1(gd)):a=g[14];return a}function Rf(a){var b;Db();a=a.data;var c=a.length;c%2|0&&y(hc(g[504]));var d=Ch();for(b=0;b<c;)d.$put1(a[b],a[b+1|0]),b=b+2|0;return Ez(d)}function kk(a,b,c){if(0>b)return c;a=a.$getEnumConstants0().data;return b>=a.length?c:a[b]}function Fz(){va.call(this);this.$positive=0}function dw(a){var b=new Fz;Gz(b,
a);return b}function Gz(a,b){ta(a);a.$positive=b}function Hz(a,b,c,d,e){if(!Yt(b)&&95!=b){a:if(6==Fj(b))for(;;){c=c+-1|0;if(c<d)break a;a=e.$charAt(c);if(Yt(a))return 0;if(6!=Fj(a))break}return 1}return 0}function Iz(a){return fc().$add0(9,13).$add(32)}function Jz(){Rc.call(this);this.$this$036=null}function Vn(){Hc.call(this);this.$value6=0}function Vh(){Vh=Q(Vn);ec(hi())}function ox(a,b){Vh();a.$value6=b}function pl(){pl=Q(Kz);sd=ma(Ks().data.length);sd.data[Bi.$ordinal0]=1;sd.data[Lg.$ordinal0]=
2;sd.data[oe.$ordinal0]=3;sd.data[Lc.$ordinal0]=4;sd.data[Hi.$ordinal0]=5;sd.data[ln.$ordinal0]=6;sd.data[mn.$ordinal0]=7}function Wy(){m.call(this);this.$val$gr=this.$grN=0;this.$this$037=null}function Xy(a,b,c){a.$this$037=b;a.$val$gr=c;a.$grN=a.$val$gr}function Ho(){m.call(this);this.$v=0}function lk(){lk=Q(Ho);var a,b;mk=null;mk=ma(256);for(a=0;256>a;){var c=8;for(b=a;;){c=c+-1|0;if(0>c)break;b=b&1?-306674912^b>>>1:b>>>1}mk.data[a]=b;a=a+1|0}}function Vw(){var a=new Ho;Lz(a);return a}function Lz(a){lk();
a.$v=0}function Io(a,b,c,d){var e;for(e=a.$v^-1;;){d=d+-1|0;if(0>d)break;var f=b.data;lk();var h=mk.data;var n=c+1|0;e=h[(e^f[c])&255]^e>>>8;c=n}a.$v=e^-1}function Mz(a){a.$v=0}function Nz(a){return Da(F(a.$v),Fa(4294967295,0))}function je(a){var b=new cf;Qa(b,a);return b}function xj(){m.call(this);this.$y2=this.$x2=this.$y1=this.$x1=0}function nb(a,b,c,d){var e=new xj;Oz(e,a,b,c,d);return e}function Oz(a,b,c,d,e){a.$x1=b;a.$y1=c;a.$x2=d;a.$y2=e}function rh(){var a=new On;ba(a);return a}function nk(){Ka.call(this);
this.$high0=0}function qw(a){var b=new nk;Pz(b,a);return b}function Pz(a,b){ta(a);a.$high0=b}function jw(){var a=new Qz;ta(a);return a}function Rz(){m.call(this);this.$realAsyncCallback=null}function dB(a){var b=new Rz;b.$realAsyncCallback=a;return b}function Sz(){Rc.call(this);this.$associatedMap0=null}function Ah(){la.call(this);this.$zSize=this.$ySize=this.$xSize=0}function ra(){ra=Q(Ah);Ra=og(g[249],0,8,8,8);Rd=og(g[250],1,8,12,4);lf=og(g[251],2,4,12,4);mf=og(g[252],3,4,12,4);Bg=og(g[253],4,4,
12,4);Cg=og(g[254],5,4,12,4);Tz=t(Ah,[Ra,Rd,lf,mf,Bg,Cg])}function og(a,b,c,d,e){var f=new Ah;ra();zb(f,a,b);f.$xSize=c;f.$ySize=d;f.$zSize=e;return f}function wq(){ra();return Tz.$clone()}function xq(a,b){a:{if(b){ra();if(a===lf)break a;if(a===mf)break a}return a.$xSize}return 3}function th(){var a=new Uz;ba(a);return a}function Dn(){m.call(this);this.$func=this.$max_chain=this.$nice_length=this.$max_lazy=this.$good_length=0}function fd(a,b,c,d,e){var f=new Dn;f.$good_length=a;f.$max_lazy=b;f.$nice_length=
c;f.$max_chain=d;f.$func=e;return f}function Jo(){m.call(this);this.$version=0;this.$data=null}function Bd(){Bd=Q(Jo);Tc();Je=Um(0,Vz)}function Um(a,b){var c=new Jo;Wz(c,a,b);return c}function Wz(a,b,c){Bd();a.$version=b;b=new Ko;Xz(b,c);a.$data=Ez(b)}function ql(){ql=Q(Yz);rl=pj()}function Ko(){Ke.call(this);this.$elementCount=0;this.$elementData=null;this.$threshold=this.$loadFactor=this.$modCount0=0}function Ch(){var a=new Ko;Zz(a);return a}function Zz(a){Lo(a,16)}function Lo(a,b){$z(a,b,.75)}
function Mo(a){if(1073741824<=a)return 1073741824;if(!a)return 16;a=a-1|0;a|=a>>1;a|=a>>2;a|=a>>4;a|=a>>8;return(a|a>>16)+1|0}function $z(a,b,c){0<=b&&0<c?(b=Mo(b),a.$elementCount=0,a.$elementData=a.$newElementArray(b),a.$loadFactor=c,a.$threshold=a.$elementData.data.length*a.$loadFactor|0):y(xd())}function Xz(a,b){Lo(a,Mo(b.$size()));var c=a.$elementCount+b.$size()|0;c>a.$threshold&&a.$rehash0(c);for(b=b.$entrySet().$iterator();b.$hasNext();)c=b.$next0(),a.$putImpl(c.$getKey(),c.$getValue())}function No(a,
b){if(null===b)a=Oo(a);else{var c=b.$hashCode0();var d=c&(a.$elementData.data.length-1|0);a=Po(a,b,d,c)}return a}function Po(a,b,c,d){for(a=a.$elementData.data[c];null!==a&&(a.$origKeyHash!=d||(c=a.$key0,b!==c&&!b.$equals(c)));)a=a.$next1;return a}function Oo(a){for(a=a.$elementData.data[0];null!==a&&null!==a.$key0;)a=a.$next1;return a}function gw(){va.call(this);this.$consCounter2=0}function hw(a,b){ta(a);a.$consCounter2=b}function uq(){m.call(this);this.$delegate=null}function Qo(){m.call(this);
this.$length2=this.$kind=0}function Yb(){Yb=Q(Qo);Tf=Ro(0,0);Ie=Ro(1,0)}function Ro(a,b){var c=new Qo;aA(c,a,b);return c}function aA(a,b,c){Yb();a.$kind=b;a.$length2=c}function Em(a){Yb();return Ro(2,a)}function vf(){vf=Q(bA);var a;xf=xm(660);wf=ma(660);var b=Fa(991952896,1862645149);var c=1023;var d=0;for(a=b;330>d;){var e=xf.data;var f=d+330|0;e[f]=Wn(a,F(80));wf.data[f]=c;a=Wn(a,F(10));var h=F(10);for(e=cA(a,h);ue(a,b)&&Ab(Da(a,Fa(0,2147483648)),ia);)a=yc(a,1),c=c+1|0,e=yc(e,1);a=qa(a,ub(e,F(10)));
d=d+1|0}c=Fa(3435973836,214748364);h=1023;for(d=0;330>d;){f=0;for(a=b;Vg(a,c);)a=Bb(a,1),f=f+1|0,h=h+-1|0;e=wa(a,F(10));0>=f?b=e:(b=Da(b,F((1<<f)-1|0)),b=qa(e,Bb(wa(b,F(10)),f)));e=xf.data;f=(330-d|0)-1|0;e[f]=Wn(b,F(80));wf.data[f]=h;d=d+1|0}}function Oq(a,b,c){vf();var d=Da(a,F(65535));var e=Da(fb(a,16),F(65535));var f=Da(fb(a,32),F(65535));a=Da(fb(a,48),F(65535));var h=Da(b,F(65535));var n=Da(fb(b,16),F(65535));var k=Da(fb(b,32),F(65535));var p=Da(fb(b,48),F(65535));b=qa(qa(wa(k,d),wa(n,e)),wa(h,
f));d=qa(qa(qa(wa(p,d),wa(k,e)),wa(n,f)),wa(h,a));e=qa(qa(wa(p,e),wa(k,f)),wa(n,a));f=qa(wa(p,f),wa(k,a));a=wa(p,a);f=qa(qa(yc(a,32+c|0),yc(f,16+c|0)),yc(e,c));f=16<c?qa(f,yc(d,c-16|0)):qa(f,fb(d,16-c|0));return f=qa(f,fb(b,32-c|0))}function Yf(){la.call(this);this.$height0=this.$width0=0;this.$lowerName0=null;this.$glint=this.$builtin=0;this.$parent=null}function Wa(){Wa=Q(Yf);Wc=Ld(g[571],0,64,64,1);el=Ld(g[572],1,20,16,0);hl=Ld(g[450],2,20,16,0);xi=Ld(g[573],3,64,64,0);dl=Ld(g[574],4,20,16,0);
So=Ld(g[575],5,64,32,1);of=Ld(g[576],6,64,32,1);To=Ld(g[577],7,64,32,1);Uo=Ld(g[578],8,64,32,1);dA=ok(g[579],9,64,32,1,1,So);Ai=ok(g[580],10,64,32,1,1,of);eA=ok(g[581],11,64,32,1,1,To);fA=ok(g[582],12,64,32,1,1,Uo);gA=t(Yf,[Wc,el,hl,xi,dl,So,of,To,Uo,dA,Ai,eA,fA])}function Ld(a,b,c,d,e){var f=new Yf;Wa();hA(f,a,b,c,d,e,0,null);return f}function ok(a,b,c,d,e,f,h){var n=new Yf;hA(n,a,b,c,d,e,f,h);return n}function mD(){Wa();return gA.$clone()}function hA(a,b,c,d,e,f,h,n){Wa();zb(a,b,c);a.$width0=d;
a.$height0=e;b=a.$name2;oc();a.$lowerName0=b.$toLowerCase(gd);a.$builtin=f;a.$glint=h;a.$parent=n}function An(){va.call(this);this.$consCounter3=0}function Bn(a,b){ta(a);a.$consCounter3=b}function fx(){m.call(this);this.$pattern1=null;this.$patternFullLength=this.$lookAhead0=this.$ch4=this.$lookBack=this.$savedMode=this.$mode1=this.$flags0=0;this.$lookAheadST=this.$curST=null;this.$lookAheadToc=this.$curToc=this.$prevNW=this.$index4=0;this.$orig=null}function gx(a,b,c){a.$mode1=1;a.$orig=b;if(0<(c&
16)){var d;var e=H().$append(g[338]);for(d=0;;){var f=b.$indexOf1(g[339],d);if(0>f)break;f=f+2|0;e.$append(b.$substring(d,f)).$append(g[340]);d=f}b=e.$append(b.$substring0(d)).$append(g[339]).$toString()}a.$pattern1=ob(b.$length()+2|0);Pc(b.$toCharArray(),0,a.$pattern1,0,b.$length());a.$pattern1.data[a.$pattern1.data.length-1|0]=0;a.$pattern1.data[a.$pattern1.data.length-2|0]=0;a.$patternFullLength=a.$pattern1.data.length;a.$flags0=c;pg(a);pg(a)}function pg(a){var b;a.$lookBack=a.$ch4;a.$ch4=a.$lookAhead0;
a.$curST=a.$lookAheadST;a.$curToc=a.$lookAheadToc;for(a.$lookAheadToc=a.$index4;;){var c=0;a.$lookAhead0=a.$index4>=a.$pattern1.data.length?0:Vo(a);a.$lookAheadST=null;if(4==a.$mode1){if(92!=a.$lookAhead0)break;a.$lookAhead0=a.$index4>=a.$pattern1.data.length?0:a.$pattern1.data[Ta(a)];switch(a.$lookAhead0){case 69:break;default:a.$lookAhead0=92;a.$index4=a.$prevNW;return}a.$mode1=a.$savedMode;a.$lookAhead0=a.$index4>(a.$pattern1.data.length-2|0)?0:Vo(a)}a:if(92!=a.$lookAhead0)if(1==a.$mode1)switch(a.$lookAhead0){case 36:a.$lookAhead0=
-536870876;break a;case 40:if(63!=a.$pattern1.data[a.$index4]){a.$lookAhead0=-2147483608;break a}Ta(a);var d=a.$pattern1.data[a.$index4];for(b=0;;){b:{if(b){b=0;switch(d){case 33:break;case 61:a.$lookAhead0=-134217688;Ta(a);break b;default:y(Na(g[14],a.$toString(),a.$index4))}a.$lookAhead0=-67108824}else{switch(d){case 33:break;case 60:Ta(a);d=a.$pattern1.data[a.$index4];b=1;break b;case 61:a.$lookAhead0=-536870872;Ta(a);break b;case 62:a.$lookAhead0=-33554392;Ta(a);break b;default:c:{var e=a;var f=
1;var h=e.$flags0;d:for(;;){e.$index4>=e.$pattern1.data.length&&y(Na(g[14],e.$toString(),e.$index4));e:{f:{var n=e.$pattern1.data[e.$index4];switch(n){case 41:Ta(e);n=h|256;break c;case 45:f||y(Na(g[14],e.$toString(),e.$index4));f=0;break e;case 58:break d;case 100:break f;case 105:h=f?h|2:(h^2)&h;break e;case 109:h=f?h|8:(h^8)&h;break e;case 115:h=f?h|32:(h^32)&h;break e;case 117:h=f?h|64:(h^64)&h;break e;case 120:h=f?h|4:(h^4)&h;break e}break e}h=f?h|1:(h^1)&h}Ta(e)}Ta(e);n=h}a.$lookAhead0=n;if(256>
a.$lookAhead0){a.$flags0=a.$lookAhead0;a.$lookAhead0<<=16;a.$lookAhead0|=-1073741784;break b}a.$lookAhead0&=255;a.$flags0=a.$lookAhead0;a.$lookAhead0<<=16;a.$lookAhead0|=-16777176;break b}a.$lookAhead0=-268435416}Ta(a)}if(!b)break}break a;case 41:a.$lookAhead0=-536870871;break a;case 42:case 43:case 63:d=a.$index4>=a.$pattern1.data.length?42:a.$pattern1.data[a.$index4];switch(d){case 43:a.$lookAhead0|=-2147483648;Ta(a);break a;case 63:a.$lookAhead0|=-1073741824;Ta(a);break a}a.$lookAhead0|=-536870912;
break a;case 46:a.$lookAhead0=-536870866;break a;case 91:a.$lookAhead0=-536870821;a.$setMode(2);break a;case 93:if(2!=a.$mode1)break a;a.$lookAhead0=-536870819;break a;case 94:a.$lookAhead0=-536870818;break a;case 123:f=a;e=a.$lookAhead0;h=Yn(4);n=-1;d=2147483647;b:{for(;;){if(f.$index4>=f.$pattern1.data.length)break b;e=f.$pattern1.data[Ta(f)];if(125==e)break b;if(44==e&&0>n)try{n=ni(h.$toString(),10);h.$delete0(0,h.$length());continue}catch(k){if(b=ya(k),b instanceof cf)break;else throw k;}h.$append11(e&
65535)}y(Na(g[14],f.$toString(),f.$index4))}125!=e&&y(Na(g[14],f.$toString(),f.$index4));if(0<h.$length())b:{try{d=ni(h.$toString(),10);if(0<=n)break b;n=d;break b}catch(k){if(b=ya(k),!(b instanceof cf))throw k;}y(Na(g[14],f.$toString(),f.$index4))}else 0>n&&y(Na(g[14],f.$toString(),f.$index4));0>(n|d|d-n|0)&&y(Na(g[14],f.$toString(),f.$index4));b:{switch(f.$index4>=f.$pattern1.data.length?42:f.$pattern1.data[f.$index4]){case 43:f.$lookAhead0=-2147483525;Ta(f);break b;case 63:f.$lookAhead0=-1073741701;
Ta(f);break b}f.$lookAhead0=-536870789}b=n;n=new ky;ly(n,b,d);a.$lookAheadST=n;break a;case 124:a.$lookAhead0=-536870788}else{if(2==a.$mode1)switch(a.$lookAhead0){case 38:a.$lookAhead0=-536870874;break a;case 45:a.$lookAhead0=-536870867;break a;case 91:a.$lookAhead0=-536870821;break a;case 93:a.$lookAhead0=-536870819;break a;case 94:a.$lookAhead0=-536870818}}else{d=a.$index4>=(a.$pattern1.data.length-2|0)?-1:Vo(a);b:{a.$lookAhead0=d;switch(a.$lookAhead0){case -1:y(Na(g[14],a.$toString(),a.$index4));
case 0:case 1:case 2:case 3:case 4:case 5:case 6:case 7:case 8:case 9:case 10:case 11:case 12:case 13:case 14:case 15:case 16:case 17:case 18:case 19:case 20:case 21:case 22:case 23:case 24:case 25:case 26:case 27:case 28:case 29:case 30:case 31:case 32:case 33:case 34:case 35:case 36:case 37:case 38:case 39:case 40:case 41:case 42:case 43:case 44:case 45:case 46:case 47:case 58:case 59:case 60:case 61:case 62:case 63:case 64:case 91:case 92:case 93:case 94:case 95:case 96:case 118:break;case 48:c:{e=
a;f=3;h=1;n=e.$pattern1.data.length-2|0;b=Ej(e.$pattern1.data[e.$index4],8);switch(b){case -1:break;default:3<b&&(f=2);Ta(e);d:for(;;){if(h>=f)break d;if(e.$index4>=n)break d;d=Ej(e.$pattern1.data[e.$index4],8);if(0>d)break;b=(8*b|0)+d|0;Ta(e);h=h+1|0}d=b;break c}y(Na(g[14],e.$toString(),e.$index4));d=void 0}a.$lookAhead0=d;break a;case 49:case 50:case 51:case 52:case 53:case 54:case 55:case 56:case 57:if(1!=a.$mode1)break a;a.$lookAhead0|=-2147483648;break a;case 65:a.$lookAhead0=-2147483583;break a;
case 66:a.$lookAhead0=-2147483582;break a;case 67:case 69:case 70:case 72:case 73:case 74:case 75:case 76:case 77:case 78:case 79:case 82:case 84:case 85:case 86:case 88:case 89:case 103:case 104:case 105:case 106:case 107:case 108:case 109:case 111:case 113:case 121:y(Na(g[14],a.$toString(),a.$index4));case 68:case 83:case 87:case 100:case 115:case 119:a.$lookAheadST=hr(Yg(a.$pattern1,a.$prevNW,1),0);a.$lookAhead0=0;break a;case 71:a.$lookAhead0=-2147483577;break a;case 80:case 112:break b;case 81:a.$savedMode=
a.$mode1;a.$mode1=4;c=1;break a;case 90:a.$lookAhead0=-2147483558;break a;case 97:a.$lookAhead0=7;break a;case 98:a.$lookAhead0=-2147483550;break a;case 99:a.$index4>=(a.$pattern1.data.length-2|0)&&y(Na(g[14],a.$toString(),a.$index4));a.$lookAhead0=a.$pattern1.data[Ta(a)]&31;break a;case 101:a.$lookAhead0=27;break a;case 102:a.$lookAhead0=12;break a;case 110:a.$lookAhead0=10;break a;case 114:a.$lookAhead0=13;break a;case 116:a.$lookAhead0=9;break a;case 117:a.$lookAhead0=iA(a,4);break a;case 120:a.$lookAhead0=
iA(a,2);break a;case 122:a.$lookAhead0=-2147483526;break a}break a}b:{n=a;b=Yn(10);if(n.$index4<(n.$pattern1.data.length-2|0)){if(123!=n.$pattern1.data[n.$index4]){d=H().$append(g[583]).$append(Yg(n.$pattern1,Ta(n),1)).$toString();break b}Ta(n);d=0;c:for(;n.$index4<(n.$pattern1.data.length-2|0);){d=n.$pattern1.data[Ta(n)];if(125==d)break c;b.$append11(d)}125!=d&&y(Na(g[14],n.$toString(),n.$index4))}b.$length()||y(Na(g[14],n.$toString(),n.$index4));d=b.$toString();if(1==d.$length())d=H().$append(g[583]).$append(d).$toString();
else c:{d:{if(3<d.$length()){if(d.$startsWith0(g[583]))break d;if(d.$startsWith0(g[584]))break d}break c}d=d.$substring0(2)}}b=0;80==a.$lookAhead0&&(b=1);try{a.$lookAheadST=hr(d,b)}catch(k){if(d=ya(k),d instanceof Yk)y(Na(g[14],a.$toString(),a.$index4));else throw k;}a.$lookAhead0=0}if(!c)break}}function Pj(a){return 0>a?0:1}function iA(a,b){var c;var d=Yn(b);var e=a.$pattern1.data.length-2|0;for(c=0;;){var f=Va(c,b);if(0<=f)break;if(a.$index4>=e)break;d.$append11(a.$pattern1.data[Ta(a)]);c=c+1|0}if(!f)a:{try{f=
ni(d.$toString(),16)}catch(h){if(b=ya(h),b instanceof cf)break a;else throw h;}return f}y(Na(g[14],a.$toString(),a.$index4))}function Ta(a){a.$prevNW=a.$index4;if(a.$flags0&4){var b=a.$pattern1.data.length-2|0;a.$index4=a.$index4+1|0;a:for(;;){var c;if(c=a.$index4<b)c=a.$pattern1.data[a.$index4],W(),c=au(c);if(c)a.$index4=a.$index4+1|0;else{if(a.$index4>=b)break;if(35!=a.$pattern1.data[a.$index4])break;for(a.$index4=a.$index4+1|0;;){if(a.$index4>=b)continue a;c=a.$pattern1.data[a.$index4];if(10==
c||13==c||133==c||8233==(c|1))continue a;a.$index4=a.$index4+1|0}}}}else a.$index4=a.$index4+1|0;return a.$prevNW}function Vo(a){var b=a.$pattern1.data[Ta(a)];if(Fb(b)){var c=a.$prevNW+1|0;if(c<a.$pattern1.data.length&&(c=a.$pattern1.data[c],$b(c)))return Ta(a),cd(b,c)}return b}function jA(){Ed.call(this);this.$array3=null}function Rm(a){var b=new jA;b.$array3=a;return b}function Tc(){Tc=Q(kA);lA=new mA;Vz=new nA;new oA;pA=new qA;new rA;new sA;new tA}function Qm(a){Tc();var b=new gu;b.$val$list=a;
return b}function Ez(a){Tc();var b=new xw;b.$val$m=a;return b}function jd(a,b){this.$monitor=null;this.$id$=0;this.type=a;this.data=b;this.constructor=wk(a)}function pc(a){this.status=3;this.stack=[];this.suspendCallback=null;this.runner=a;this.completeCallback=this.attribute=null}function Aa(){var a=za;return null!=a&&a.isSuspending()}function Ec(){var a=za;return null!=a&&a.isResuming()}function sD(a,b){(new pc(a)).start(b)}function Fc(){throw Error("Invalid recorded state");}var pp=2463534242;
Array.prototype.fill=Array.prototype.fill||function(a,b,c){var d=this.length;if(!d)return this;b|=0;b=0>b?Math.max(d+b,0):Math.min(b,d);c=void 0===c?d:c|0;for(c=0>c?Math.max(d+c,0):Math.min(c,d);b<c;b++)this[b]=a;return this};if("function"!==typeof BigInt64Array){var xm=function(a){a=Array(a);var b=new jd(ge(),a);a.fill(ia);return b};var Mk=function(a){return new jd(ge(),a)}}else xm=function(a){return Ib(ge(),new BigInt64Array(a))},Mk=function(a){var b=new BigInt64Array(a.length);b.set(a);return Ib(ge(),
b)};var xk=null,yk=null,zk=null,Ak=null,Bk=null,Ck=null,Dk=null,Ek=null,Wm=null,sg=Symbol("javaException");"function"===typeof $rt_putStdoutCustom||"object"===typeof console&&tp(function(a){console.info(a)});var tD="function"===typeof $rt_putStderrCustom?$rt_putStderrCustom:"object"===typeof console?tp(function(a){console.error(a)}):function(){},up=null,g,se=new DataView(new ArrayBuffer(8));var jB="function"!==typeof BigInt?function(a){se.setFloat64(0,a,!0);return new ua(se.getInt32(0,!0),se.getInt32(4,
!0))}:function(a){se.setFloat64(0,a,!0);return se.getBigInt64(0,!0)};ua.prototype.__teavm_class__=function(){return"long"};if("function"!==typeof BigInt){ua.prototype.toString=function(){var a=[],b=this,c=0===(b.hi&2147483648);c||(b=Cc(b));var d=new ua(10,0);do b=Long_divRem(b,d),a.push(String.fromCharCode(48+b[1].lo)),b=b[0];while(0!==b.lo||0!==b.hi);a=a.reverse().join("");return c?a:"-"+a};ua.prototype.valueOf=function(){return Dc(this)};var ia=new ua(0,0);var F=function(a){return new ua(a,-(0>
a)|0)};var Ic=function(a){return 0<=a?new ua(a|0,a/4294967296|0):Cc(new ua(-a|0,-a/4294967296|0))};var Fa=function(a,b){return new ua(a,b)};var Dc=function(a){return 4294967296*a.hi+(a.lo>>>0)};var Bx=function(a){return a.hi};var ka=function(a){return a.lo}}else ia=BigInt(0),Fa=function(a,b){return BigInt.asIntN(64,BigInt(a)|BigInt(b)<<BigInt(32))},F=function(a){return BigInt(a)},Ic=function(a){return BigInt(0<=a?Math.floor(a):Math.ceil(a))},Dc=function(a){return Number(a)},Bx=function(a){return Number(BigInt.asIntN(64,
a>>BigInt(32)))|0},ka=function(a){return Number(BigInt.asIntN(32,a))|0};var Jb=Math.imul||function(a,b){var c=a&65535,d=b&65535;return c*d+((a>>>16&65535)*d+c*(b>>>16&65535)<<16>>>0)|0};Object.create(null);var qr=r(M),rr=r(M),pk=r(0),Hk=r(),cc=r(0),Hc=r(),dc=r(0),ug=null,Uc=r(0),Wo=r(0),Xo=r(),Yo=r(),Mp=r(),Np=null,Op=null,pi=null,Pp=null,Rp=null,df=0,uA=r(0),fB=null,zg=null,Qk=0,Si=r(M),vA=r(ef),uD=r(),$i=r(M),Jr=r($i),Sk=null,qi=null,$p=null,Tk=null,Uk=null,Vk=null,aq=null,bq=null,vD=r(),Xk=null,
qk=r(0),Ue=r(od),Yh=r(Ue),Eb=r(od),Ha=r(Eb),ke=r(Ha),iq=r(ke),wA=r(0),rk=r(0),lq=null,Xv=r(pd),kf=null,yv=r(Tb),xA=r(0),sk=r(0),Zo=r(0),le=r(),mc=r(pd),Uv=r(mc),wD=r(),Rg=r(la),sl=null,Bq=null,tl=null,Cq=null,$o=r(Eb),qs=r(Ue),sf=r(la),rd=null,Ii=null,Ji=null,Ki=null,Mi=null,Og=null,qf=null,Pg=null,rf=null,Dq=null,Qv=r(mc),Zh=r(0),El=r(tf),Zg=r(),fr=null,Fl=r(),Il=null,Jl=null,vm=null,Ri=r(M),Dr=r(M),Jv=r(Ee),Av=r(Tb),Oj=r(Ka),dd=r(Oj),Cv=r(dd),tk=r(0),Qu=r(),Dv=r(dd),ap=r(),xD=r(ap),jj=r(Ha),Ur=
r(jj),yD=r(),nh=r(la),oh=null,Of=null,ym=null,zm=null,Am=null,Bm=null,Wr=null,Fe=null,lj=null,mj=null,nj=null,Xr=null,$h=r(Yh),zD=r($h),yr=r(M),yA=r(0),uk=r(0),Gh=r(),qh=r(),AD=r(),bp=r(ve),Oe=r(kc),Zv=r(Oe),zA=r(0),BD=r(),bs=r(),ml=null,CD=r(),DD=r(),cp=r(0),ED=r(),Ti=r(Si),Ui=r(Ti),pr=r(Ui),Fr=r(M),Ev=r(dd),AA=r(0),us=r(Ha),fg=r(mc),dp=r(0),FD=r(),rs=null,sj=null,Dm=null,Rs=null,Ts=null,zd=r(Ha),Ys=r(Ha),GD=r(),Fv=r(dd),ft=r(),Pm=null,yj=null,mw=r(hf),Br=r(M),kt=r(),te=null,uf=null,Nv=r(kc),ep=
r(0),BA=r(0),Vc=r(0),HD=r(),Ve=r(0),CA=r(0),rA=r(),DA=r(0),vk=r(0),fp=r(Ed),oA=r(fp),qA=r(),Ym=r(),an=null,dn=null,bn=null,cn=null,EA=r(0),Rc=r(Gh),gp=r(Rc),mA=r(gp),FA=r(0),hp=r(Ke),nA=r(hp),ID=r(),ai=r(),hn=null,gn=null,JD=r(0),ip=r(ve),jn=r(ip),Jh=null,GA=r(0),oy=r(),KD=r(0),jp=r(),Fu=r(Ue),Wv=r(ag),Lu=r(Ha),vh=r(la),Bi=null,Lg=null,Hi=null,ln=null,Lc=null,mn=null,oe=null,Mu=null,LD=r(),Vv=r(fg),on=r(le),Tu=null,We=r(0),HA=r(0),pn=r(bp),IA=r(qn),pq=r(va),MD=r(),Tv=r(ag),sn=r(Hm),bt=null,JA=r(0),
bx=r($o),ND=r(),un=r(Ha),OD=r(),C=null,tv=null,Mg=null,pf=null,uv=null,Hr=r(M),xr=r(M),Rv=r(fg),KA=r(Ha),I=null,X=null,li=null,af=null,yw=null,Er=r(M),hu=r(ai),iu=r(ai),PD=r(Yh),Ir=r(M),kp=r(),LA=r(Sj),lp=r(0),MA=r(Ha),Iv=r(Ee),Gb=null,Oh=null,jg=null,zc=null,Xd=null,yd=null,He=null,Qf=null,kg=null,Rh=null,Sh=null,Wj=null,Xj=null,Pn=null,$w=null,Cr=r(M),ax=r(),Rn=null,cx=null,Qh=null,Ln=null,Hw=null,Iw=null,Jw=null,NA=r(Eb),dx=r(),Yc=0,Qe=null,Tn=null,hx=ia,px=r(Hc),mp=r(0),OA=r(),$d=null,tx=null,
ux=null,ee=null,vx=null,Xn=null,Lr=r(Ri),tr=r(M),PA=r(0),$v=r(Me),QA=r(0),RA=r(0),Ov=r(mc),QD=r(),ak=r(tf),dy=r(Ha),dg=r(Tb),ey=r(Pa),RD=r($h),nr=r(M),Ob=r(Eb),hy=r(ke),SD=r(kp),SA=r(0),TD=r(),UD=r(),dk=null,Ly=r($n),Yv=r(kc),gd=null,Uf=r(la),$c=null,Dg=null,Eg=null,nf=null,ne=null,Fg=null,Gg=null,Hg=null,Jg=null,Kg=null,uy=null,TA=r(0),Vp=r(),aw=r(kc),np=r(0),VD=r(),fw=r(va),mr=r(M),UA=r(Lh),cl=null,pe=null,Sd=null,Li=null,jl=null,il=null,kl=null,yi=null,xc=null,Vb=null,zi=null,Iy=null,Wf=r(la),
Nc=null,Ng=null,Ei=null,Di=null,Ci=null,Fi=null,Gi=null,Jy=null,WD=r(),Ky=r(),Jp=null,lr=r(M),VA=r(0),Un=null,Re=null,ol=null,ea=null,Jk=null,vq=null,na=null,Gr=r(M),zh=r(la),D=null,lb=null,Gc=null,$e=null,Py=null,ew=r(va),xv=r(Tb),XD=r(),jo=null,Sy=r(),Xh=null,ng=null,sr=r(M),WA=r(0),iw=r(Ka),Xf=r(la),mb=null,Ig=null,Nb=null,pz=null,qz=r(Qc),ur=r(M),or=r(M),YD=r(),wz=r(),xz=0,yz=null,zz=null,Az=null,Bz=null,Cz=null,ZD=r(),$D=r(),Qi=r(M),XA=r(0),YA=r(0),Kz=r(),sd=null,ZA=r(0),$A=r(),aE=r(),co=r(Ob),
bw=r(Oe),ut=r(Ha),bE=r(),vr=r(M),mk=null,tA=r(),sA=r(),cf=r(zd),cE=r(),wr=r(M),Ar=r(M),On=r(Eb),cw=r(Me),Qz=r(va),Ra=null,Rd=null,lf=null,mf=null,Bg=null,Cg=null,Tz=null,Uz=r(Ob),Je=null,Yz=r(),rl=null,zr=r(M),Tf=null,Ie=null,bA=r(),xf=null,wf=null,Wc=null,el=null,hl=null,xi=null,dl=null,So=null,of=null,To=null,Uo=null,dA=null,Ai=null,eA=null,fA=null,gA=null,qD=null,rD=0,Mr=r(M),Kr=r(Qi),zq=r(jp),aB=r(Lh),kA=r(),lA=null,Vz=null,pA=null;(function(a){for(var b=0,c=Array(a.length),d=0;d<a.length;++d){var e=
a[b++];c[d]=(0<=e?c[e]:"")+a[b++]+"."}up=c})([-1,"com",0,"jcraft",1,"jzlib",0,"unascribed",3,"ears",4,"common",5,"render",4,"api",7,"features",-1,"java",9,"util",10,"regex",9,"nio",12,"charset",9,"io",9,"lang",-1,"org",16,"teavm",17,"classlib",18,"impl",19,"unicode"]);md([m,"Object",15,0,[],0,3,0,0,["$isEmptyMonitor",l(Ze),"$getClass0",l(Od),"$hashCode0",l(function(a){return ii(a)}),"$toString",l(Dp),"$identity",l(ii),"$clone",l(function(a){if(!(null!==a&&a.constructor.$meta&&bi(a.constructor,Vc)||
null!==a.constructor.$meta.item)){var b=new NA;ba(b);y(b)}b=new a.constructor;for(var c in a)a.hasOwnProperty(c)&&(b[c]=a[c]);a=op();b.$id$=a;return b})],M,0,m,[],1,0,0,0,["$_init_0",l(function(a){}),"$getValue0",q(function(a,b){b||null!==a.$posValue?b&&null===a.$negValue&&(a.$negValue=a.$computeValue().$setNegative(1)):a.$posValue=a.$computeValue();return b?a.$negValue:a.$posValue})],qr,0,M,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",l(function(a){return fc().$add(32).$add(9)})],rr,0,
M,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",l(function(a){return fc().$add0(0,31).$add(127)})],Ep,0,m,[],0,3,0,0,["$_init_52",z(Fp),"$hasMoreInput",l(function(a){return we(a.$in)}),"$hasMoreOutput",q(function(a,b){return Ud(a.$out)<b?0:1}),"$setInPosition",q(function(a,b){a.$inPosition=b}),"$setOutPosition",q(function(a,b){a.$outPosition=b})],pk,0,m,[],3,3,0,0,0,Hk,0,m,[pk],1,3,0,0,["$_init_0",l(function(a){}),"$setUp",l(function(a){}),"$tearDown",l(function(a){}),"$getPeer",l(function(a){return null}),
"$getTime",l(function(a){return 0}),"$isFlying",l(function(a){return 0}),"$isGliding",l(function(a){return 0}),"$isWearingElytra",l(function(a){return 0}),"$isWearingChestplate",l(function(a){return 0}),"$isWearingBoots",l(function(a){return 0}),"$needsSecondaryLayersDrawn",l(function(a){return 0}),"$canBind",q(function(a,b){Wa();return b!==Wc&&b.$builtin?0:1}),"$getLimbSwing",l(function(a){return 0}),"$getHorizontalSpeed",l(function(a){return 0}),"$getStride",l(function(a){return 0}),"$getBodyYaw",
l(function(a){return 0}),"$getX",l(function(a){return 0}),"$getY",l(function(a){return 0}),"$getZ",l(function(a){return 0}),"$getCapeX",l(function(a){return 0}),"$getCapeY",l(function(a){return 0}),"$getCapeZ",l(function(a){return 0})],Gp,"EarsJS$3",5,Hk,[],0,0,0,0,["$_init_34",q(Hp),"$bind",q(function(a,b){a.$texture=b}),"$scale",x(function(a,b,c,d){var e={type:"scale"};e.x=b;e.y=c;e.z=d;a.$moves.push(e)}),"$translate",x(function(a,b,c,d){var e={type:"translate"};e.x=b;e.y=c;e.z=d;a.$moves.push(e)}),
"$rotate",fa(function(a,b,c,d,e){var f={type:"rotate"};f.ang=b;f.x=c;f.y=d;f.z=e;a.$moves.push(f)}),"$renderFront",function(a,b,c,d,e,f,h){Ip(this,a,b,c,d,e,f,h,0)},"$renderBack",function(a,b,c,d,e,f,h){Ip(this,a,b,c,d,e,f,h,1)},"$renderDebugDot",fa(function(a,b,c,d,e){var f={type:"point"};f.moves=a.$moves;f.color=(255*e|0)<<24|(255*b|0)<<16|(255*c|0)<<8|255*d|0;a.$val$objects.push(f)}),"$push",l(function(a){a.$movesStack.push(a.$moves);a.$moves=a.$moves.slice(0)}),"$pop",l(function(a){a.$moves=a.$movesStack.pop()}),
"$anchorTo",q(function(a,b){var c={type:"anchor"};b=b.$name2;oc();b=Pb(b.$toLowerCase(gd));c.part=b;a.$moves.push(c)}),"$renderDoubleSided",function(a,b,c,d,e,f,h){this.$renderFront(a,b,c,d,e,f,h);this.$renderBack(a,b,c,d,e,Ik(f),h)},"$isJacketEnabled",l(function(a){return document.getElementById("torso2-enabled").checked?1:0}),"$isSlim",l(function(a){return document.getElementById("slim-enabled").checked?1:0}),"$setEmissive",q(function(a,b){a.$emissive=b})],cc,0,m,[],3,3,0,0,0,Hc,0,m,[cc],1,3,0,
0,["$_init_0",l(function(a){})],dc,0,m,[],3,3,0,0,0,ie,"Integer",15,Hc,[dc],0,3,0,Qb,["$_init_3",q(mi),"$toString",l(function(a){a=a.$value;Qb();var b=10;Qb();2<=b&&36>=b||(b=10);var c=new tf;Td(c,20);return c.$append0(a,b).$toString()}),"$hashCode0",l(function(a){a=a.$value;Qb();return a>>>4^a<<28^a<<8^a>>>24}),"$equals",q(function(a,b){return a===b?1:b instanceof ie&&b.$value==a.$value?1:0})],Uc,0,m,[],3,3,0,0,0,Wo,0,m,[Uc],3,0,0,0,0,Xo,0,m,[Wo],0,0,0,0,["$_init_0",l(function(a){}),"$invoke",l(function(a){var b=
0;if(Ec()){var c=za;b=c.pop();a=c.pop()}a:for(;;)switch(b){case 0:b=1;case 1:b:{var d=void 0,e=void 0,f=void 0,h=void 0,n=void 0,k=void 0,p=void 0,u=void 0,w=void 0,E=void 0,A=void 0,K=void 0,N=void 0,R=void 0,P=void 0;var Y=0;if(Ec()){var L=za;Y=L.pop();d=L.pop();e=L.pop();f=L.pop();h=L.pop();n=L.pop();k=L.pop();p=L.pop();u=L.pop();w=L.pop();E=L.pop();A=L.pop();K=L.pop();N=L.pop();R=L.pop();P=L.pop()}c:for(;;)switch(Y){case 0:P={};R={};N=uj().data;K=N.length;for(A=0;A<K;){E=N[A];if(E!==jg){w=E.$name2;
oc();u=w.$toLowerCase(gd);var La=Da(F(E.$rgb<<8|255),Fa(4294967295,0));Wh();p=H().$append16(La).$toString();k=Pb(u);P[Pb(p)]=k;w=Pb(H().$append(g[273]).$append(he(E.$rgb|-16777216).$substring0(2)).$toString());R[Pb(u)]=w}A=A+1|0}window.magicPixels=P;window.magicPixelValues=R;P=window.document.getElementById("skin");n=P.getContext("2d").getImageData(0,0,64,64);h=uz(n);d:{var qb,yb,ab,Kb,Ub,rb,Lb,sc,hb,ca,bb=void 0,ib=void 0,ha=h,Ia=nD(h);O();me(ea,g[519],ha,Ia);if(64!=ha.$getHeight())Zb(ea,g[520]),
Kd(),f=dk;else{var gc=ha.$getARGB(0,32)&16777215;Db();if(gc==xz){Db();O();Zb(ea,g[484]);var S=yz;Zc();var Mb=jk(ha,1,S,$c,g[485]);var Ua=zz;db();var cb=Dz(ha,2,Ua,mb,g[486],Mb!==$c&&Mb!==nf?1:0);S=Az;Pf();var jb=jk(ha,3,S,Fe,g[487]);S=Bz;ad();var tc=jk(ha,4,S,rd,g[488]);var kb=Eo(ha,5);var sb=Lb=sc=hb=ca=0;if(Yj(kb)===zc)Zb(ea,g[489]);else if(sb=1,ca=90*ik(255-((kb&-16777216)>>>24)|0),hb=90*ik((kb&16711680)>>16),sc=90*ik((kb&65280)>>8),Lb=90*ik((kb&255)>>0),0===hb){var Qd=ea,uc=g[490],Cb=void 0,G=
kb;Db();pa();Yc?(Cb=he(G>>16&65535|16711680).$substring0(2),oc(),Cb=Cb.$toUpperCase1(gd)):Cb=g[14];var sa=Qd,Ga=uc,vc=Cb,v=ca;pa();Ca(sa)&&Ma(sa,Ga,t(m,[vc,Ya(v)]))}else if(sb=2,0===sc){var qd=ea,Kc=g[491],da=void 0,Kl=kb;Db();pa();Yc?(da=he(Kl>>8&16777215|-16777216).$substring0(2),oc(),da=da.$toUpperCase1(gd)):da=g[14];var Vi=qd,Ll=Kc,Ml=da,Nl=ca,Ol=hb;pa();Ca(Vi)&&Ma(Vi,Ll,t(m,[Ml,Ya(Nl),Ya(Ol)]))}else if(sb=3,0===Lb){var Wi=ea,Pl=g[492],Ql=Go(kb),Rl=ca,Sl=hb,Tl=sc;pa();Ca(Wi)&&Ma(Wi,Pl,t(m,[Ql,
Ya(Rl),Ya(Sl),Ya(Tl)]))}else{sb=4;var Xi=ea,Ul=g[493],Vl=Go(kb),Wl=ca,Xl=hb,Yl=sc,Zl=Lb;pa();Ca(Xi)&&Ma(Xi,Ul,t(m,[Vl,Ya(Wl),Ya(Xl),Ya(Yl),Ya(Zl)]))}var xe=Eo(ha,6);var ud=Eo(ha,7);var ye=Kb=Ub=rb=0;if(Yj(xe)===zc)Zb(ea,g[494]);else{var Yi=(ud&65280)>>8;Ub=(xe&16711680)>>16;Kb=(xe&65280)>>8;ye=xe&255;rb=8-Kb|0;Yi<=rb&&(rb=Yi);7<Ub&&(Ub=7);4<Kb&&(Kb=4);8<ye&&(ye=8);var Zi=ea,$l=g[495],am=lg(xe),bm=lg(ud),cm=Ub,dm=Kb,em=ye,fm=rb;pa();Ca(Zi)&&Ma(Zi,$l,t(m,[am,bm,wb(cm),wb(dm),wb(em),wb(fm)]))}var ah=
ab=0;if(Yj(ud)===zc)Zb(ea,g[496]);else{ab=((ud&16711680)>>16)/128;1<ab&&(ab=1);ah=ud&16?1:0;if(0<ab){var aj=ea,gm=g[497],hm=lg(ud),im=100*ab|0;pa();Ca(aj)&&Ma(aj,gm,t(m,[hm,Ya(im)]))}me(ea,g[498],lg(ud),re(ah))}S=Cz;bd();var jm=jk(ha,8,S,Nc,g[499]);var km=Fo(ha,9)===yd?0:1;var lm=Fo(ha,10)!==kg?0:1;S=py();S=oo(S,Mb);S=po(S,cb);var bh=jb.$claws0;S=qo(S,bh);bh=jb.$horn0;S=ro(S,bh);S=so(S,tc);S=to(S,sb);S=no(S,ca,hb,sc,Lb);S=uo(S,rb);S=vo(S,Ub);S=wo(S,Kb);S=xo(S,ye);S=yo(S,ab);S=gk(S,jm);S=zo(S,km);
S=Ao(S,ah);var ic=S=hk(S,lm)}else{if(15344897!=gc){var Vd=ea;ib=Go(ha.$getARGB(0,32));Cd(Vd,g[521],ib);Kd();f=dk;break d}var bj=new al;bl(bj,45);var Af=bj;for(yb=0;4>yb;){for(qb=0;4>qb;){if(qb||yb){var ch=ha.$getARGB(qb,32+yb|0);Af.$write(ch>>16&255);Af.$write(ch>>8&255);Af.$write(ch&255)}qb=qb+1|0}yb=yb+1|0}e:{var jc=void 0,cj=void 0,oa=void 0,dh=void 0,eh=void 0,Bf=void 0,Cf=void 0,fh=void 0,Df=void 0,Ef=void 0,ze=void 0,Ff=void 0,Wd=void 0,Ae=void 0,Be=void 0,Ce=void 0,Gf=void 0,vd=void 0,Hf=void 0,
gh=void 0,hh=void 0,ih=void 0,wd=void 0,jh=void 0,If=void 0,Jf=void 0,kh=void 0,dj=void 0,U=void 0,Ea=void 0,xa=void 0,mm=Zr(Af.$toByteArray());xa=null;f:{g:{try{Ea=xa;Ea=xa=U=new Cw;Dw(U,mm);dj=U.$read4(8);O();zj(ea,g[505],dj);(kh=U.$read4(6))?(xa=Ea=U,jh=kh-1|0,wd=(jh/3|0)+1|0,Zc(),Jf=kk(ec(Uf),wd,$c),wd=jh%3|0,db(),If=kk(ec(Xf),wd,mb)):(xa=Ea=U,Zc(),Jf=$c,db(),If=mb);xa=Ea=U;var ej=ea,nm=g[506],om=Jf,pm=If;pa();Ca(ej)&&Ma(ej,nm,t(m,[wb(kh),om,pm]));ih=U.$readBoolean();nc(ea,g[507],ih);hh=U.$readBoolean();
nc(ea,g[508],hh);gh=U.$read4(3);ad();Hf=kk(ec(sf),gh,rd);Ae=Be=Ce=Gf=vd=0;Tm(ea,g[509],gh,Hf);Hf!==rd&&(xa=Ea=U,vd=U.$read4(2)+1|0,zj(ea,g[510],vd),Gf=90*U.$readSAMUnit(6),1>=vd?(xa=Ea=U,Ce=0):(xa=Ea=U,Ce=90*U.$readSAMUnit(6)),xa=Ea=U,2>=vd?(xa=Ea=U,Be=0):(xa=Ea=U,Be=90*U.$readSAMUnit(6)),xa=Ea=U,3>=vd?(xa=Ea=U,Ae=0):(xa=Ea=U,Ae=90*U.$readSAMUnit(6)),xa=Ea=U,Zj(ea,g[511],Gf,Ce,Be,Ae));xa=Ea=U;Wd=0;Ff=U.$read4(3);Ef=ze=0;0<Ff&&(xa=Ea=U,ze=U.$read4(2)+1|0,Ef=U.$read4(3)+1|0,wd=U.$read4(3),Wd=8-ze|0,
wd<=Wd?Wd=wd:xa=Ea=U);xa=Ea=U;Zj(ea,g[512],Ff,ze,Ef,Wd);Df=U.$readUnit(5);0<Df&&(xa=Ea=U,zj(ea,g[513],100*Df|0));xa=Ea=U;fh=U.$read4(3);bd();Cf=kk(ec(Wf),fh,Nc);Cf!==Nc?(xa=Ea=U,Bf=U.$readBoolean()):(xa=Ea=U,Bf=0);xa=Ea=U;var fj=ea,qm=g[514],rm=Bf;pa();Ca(fj)&&Ma(fj,qm,t(m,[wb(fh),Cf,re(rm)]));eh=U.$readBoolean();nc(ea,g[515],eh);dh=U.$readBoolean();nc(ea,g[516],dh);oa=py();oa=oo(oa,Jf);oa=po(oa,If);oa=qo(oa,ih);oa=ro(oa,hh);oa=so(oa,Hf);oa=to(oa,vd);oa=no(oa,Gf,Ce,Be,Ae);oa=uo(oa,Wd);oa=vo(oa,Ff);
oa=wo(oa,ze);oa=xo(oa,Ef);oa=yo(oa,Df);oa=gk(oa,Cf);oa=zo(oa,Bf);oa=Ao(oa,eh);oa=hk(oa,dh)}catch(Wb){if(jc=ya(Wb),jc instanceof Ob){cj=jc;break g}else{U=jc;break f}}if(null!==U)try{U.$close()}catch(Wb){if(jc=ya(Wb),!(jc instanceof Ob))throw Wb;}ic=oa;break e}try{Ea=xa,Cd(ea,g[517],cj),U=null}catch(Wb){U=jc=ya(Wb);break f}if(null!==xa)try{xa.$close()}catch(Wb){if(jc=ya(Wb),!(jc instanceof Ob))throw Wb;}ic=U;break e}try{null!==Ea&&Ea.$close()}catch(Wb){if(jc=ya(Wb),!(jc instanceof Ob))throw Wb;}y(U);
ic=void 0}}null===ic?(Kd(),f=dk):(Vd=ic.$wingMode0,bd(),Vd===Nc||Ia.$data.$containsKey(g[294])||(Zb(ea,g[522]),gk(ic,Nc)),Ia.$data.$containsKey(g[294]),bb=Ia,ic.$emissive1&&null!==ha&&ha.constructor.$meta&&bi(ha.constructor,rk),hk(ic,0),ce(),lz(ic,Jh),mz(ic,Jh),Vd=nz(ic,bb),f=Vd=oz(Vd))}}var sm=e=[],gj=new Gp;Hp(gj,sm);w=gj;Y=1;case 1:gB(f,w);if(Aa())break c;window.renderObjects=e;R={};P=f.$alfalfa.$version;R.version=P;for(w=f.$alfalfa.$data.$entrySet().$iterator();w.$hasNext();){d=w.$next0();P=d.$getKey();
var De;var hj=qu(d.$getValue()).data;var lh=new ak;var ij=hj.length;Td(lh,ij);for(De=0;De<ij;)lh.$append11(hj[De]&255),De=De+1|0;var tm=lh.$toString();p=Pb(tm);R[Pb(P)]=p}window.alfalfaData=R;break b;default:Fc()}za.push(P,R,N,K,A,E,w,u,p,k,n,h,f,e,d,Y)}if(Aa())break a;return;default:Fc()}za.push(a,b)}),"$invoke$exported$0",l(function(a){var b=0;Ec()&&(a=za,b=a.pop(),a=a.pop());a:for(;;)switch(b){case 0:b=1;case 1:a.$invoke();if(Aa())break a;return;default:Fc()}za.push(a,b)})],Yo,0,m,[Wo],0,0,0,0,
["$_init_0",l(function(a){}),"$invoke",l(function(a){var b;a=window.alfalfaData;var c=Ch();var d=Object.entries(a);for(b=0;b<d.length;){var e=vb(d[b][0]);if(!e.$equals(g[274])){var f=d[b][1];var h=c;var n=h.$put1,k=f;var p=vi();for(f=0;f<k.length;)p.$write(k.charCodeAt(f)),f=f+1|0;f=p.$toByteArray();n.call(h,e,kn(f))}b=b+1|0}h=Um(a.version,c);a=window.document.getElementById("skin");c=a.getContext("2d").getImageData(0,0,64,64);d=uz(c);var u,w,E;Zd();b=vi();a:{Zd();b:{try{if(Zd(),h.$version){1!=h.$version&&
y(Zn(H().$append(g[285]).$append1(h.$version).$toString()));var A=new cz;dz(A,b);ez(A,-367025670);Te(A,h.$version);for(u=h.$data.$entrySet().$iterator();u.$hasNext();){var K=u.$next0();var N=K.$getKey();var R=yj.$indexOf0(N);if(N.$startsWith0(g[279]))Te(A,Lp(N.$substring0(4)));else if(-1!=R)Te(A,R);else for(w=0;w<N.$length();){var P=N.$charAt(w);64>P&&!w&&y(Zn(H().$append(g[286]).$append(K.$getKey()).$append(g[287]).$toString()));127<P&&y(Zn(H().$append(g[286]).$append(K.$getKey()).$append(g[288]).$toString()));
w==(N.$length()-1|0)&&(P=(P|128)&65535);Te(A,P);w=w+1|0}var Y=K.$getValue().$len;for(E=0;;){var L=Sa(255,Y-E|0);Te(A,L);ru(pu(K.$getValue(),E,L),A);E=E+L|0;if(E>=Y)break}}Te(A,0)}}catch(La){if(u=ya(La),u instanceof Ob)break b;else throw La;}break a}y(Eu(u))}N=b.$toByteArray();L=N.data.length;1428<L&&y(hc(H().$append(g[292]).$append1(L).$append(g[293]).$toString()));u=Sm(F(127));K=new Jd;Ax(K,1,N);N=0;for(R=Pm.$iterator();R.$hasNext();)for(w=R.$next0(),P=w.$x1;P<w.$x2;){for(Y=w.$y1;Y<w.$y2;)E=d.$getARGB(P,
Y),(L=E>>24&255)||(E=-16777216),L=K.$shiftRight(7*N|0).$and(u).$intValue(),L=127-L|128,L=E&16777215|(L&255)<<24,d.$setARGB(P,Y,L),N=N+1|0,Y=Y+1|0;P=P+1|0}a.getContext("2d").putImageData(c,0,0,0,0,64,64)}),"$invoke$exported$0",l(function(a){a.$invoke()})],Mp,0,m,[],0,0,0,vg,0,va,0,m,[],1,0,0,wg,["$_init_0",l(ta),"$_init_7",q(Nk),"$find",x(xg),"$findBack",fa(yg),"$setType",q(function(a,b){a.$type=b}),"$getType",l(function(a){return a.$type}),"$getQualifiedName",l(function(a){return H().$append(g[8]).$append(a.$index).$append(g[9]).$append(a.$getName()).$append(g[10]).$toString()}),
"$toString",l(function(a){return a.$getQualifiedName()}),"$getNext",l(function(a){return a.$next}),"$setNext",q(function(a,b){a.$next=b}),"$first",q(function(a,b){return 1}),"$processBackRefReplacement",l(function(a){return null}),"$processSecondPass",l(Tp)],Ka,"JointSet",11,va,[],0,0,0,0,["$_init_0",l(function(a){ta(a)}),"$_init_21",z(Rb),"$matches",x(function(a,b,c,d){var e;if(null===a.$children)return-1;var f=d.$getStart(a.$groupIndex);d.$setStart(a.$groupIndex,b);var h=a.$children.$size();for(e=
0;;){if(e>=h)return d.$setStart(a.$groupIndex,f),-1;var n=a.$children.$get(e);n=n.$matches(b,c,d);if(0<=n)break;e=e+1|0}return n}),"$setNext",q(function(a,b){a.$fSet.$setNext(b)}),"$getName",l(function(a){return g[11]}),"$first",q(function(a,b){a:if(null!==a.$children)for(a=a.$children.$iterator();;){if(!a.$hasNext())break a;if(a.$next0().$first(b))return 1}return 0}),"$hasConsumed",q(function(a,b){a:{if(0<=b.$getEnd(a.$groupIndex)){var c=b.$getStart(a.$groupIndex);a=a.$groupIndex;if(c==b.$getEnd(a)){c=
0;break a}}c=1}return c}),"$processSecondPass",l(function(a){var b;a.$isSecondPassVisited=1;null===a.$fSet||a.$fSet.$isSecondPassVisited||a.$fSet.$processSecondPass();a:if(null!==a.$children){var c=a.$children.$size();for(b=0;;){if(b>=c)break a;var d=a.$children.$get(b);var e=d.$processBackRefReplacement();null===e?e=d:(d.$isSecondPassVisited=1,a.$children.$remove(b),a.$children.$add1(b,e));e.$isSecondPassVisited||e.$processSecondPass();b=b+1|0}}null!==a.$next&&Tp(a)})],ef,"SingleSet",11,Ka,[],0,
0,0,0,["$_init_6",z(Ok),"$matches",x(function(a,b,c,d){var e=d.$getStart(a.$groupIndex);d.$setStart(a.$groupIndex,b);b=a.$kid.$matches(b,c,d);if(0<=b)return b;d.$setStart(a.$groupIndex,e);return-1}),"$find",x(function(a,b,c,d){b=a.$kid.$find(b,c,d);0<=b&&d.$setStart(a.$groupIndex,b);return b}),"$findBack",fa(function(a,b,c,d,e){b=a.$kid.$findBack(b,c,d,e);0<=b&&e.$setStart(a.$groupIndex,b);return b}),"$first",q(function(a,b){return a.$kid.$first(b)}),"$processBackRefReplacement",l(function(a){var b=
new vA;Yp(b,a);return a.$next=b}),"$processSecondPass",l(function(a){a.$isSecondPassVisited=1;null===a.$fSet||a.$fSet.$isSecondPassVisited||a.$fSet.$processSecondPass();if(null!==a.$kid&&!a.$kid.$isSecondPassVisited){var b=a.$kid.$processBackRefReplacement();null!==b&&(a.$kid.$isSecondPassVisited=1,a.$kid=b);a.$kid.$processSecondPass()}})],uA,0,m,[],3,3,0,0,0,Pk,0,m,[uA],0,3,0,ff,["$_init_",q(Up),"$_init_5",z(Wp)],Si,0,M,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",l(Xp)],vA,"BackReferencedSingleSet",
11,ef,[],0,0,0,0,["$_init_4",q(Yp),"$find",x(function(a,b,c,d){var e=0;var f=d.$getRightBound();a:for(;;){if(b>f){b=e;break a}var h=d.$getStart(a.$groupIndex);d.$setStart(a.$groupIndex,b);e=a.$kid.$matches(b,c,d);if(0<=e)break;d.$setStart(a.$groupIndex,h);b=b+1|0}return b}),"$findBack",fa(function(a,b,c,d,e){var f=0;a:for(;;){if(c<b){c=f;break a}var h=e.$getStart(a.$groupIndex);e.$setStart(a.$groupIndex,c);f=a.$kid.$matches(c,d,e);if(0<=f)break;e.$setStart(a.$groupIndex,h);c=c+-1|0}return c}),"$processBackRefReplacement",
l(function(a){return null})],uD,0,m,[Uc],1,3,0,0,0,$i,0,M,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",l(Zp)],Jr,0,$i,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",l(function(a){a=Zp(a).$setNegative(1);a.$mayContainSupplCodepoints=1;return a})],Rk,0,m,[],4,0,0,qc,["$_init_0",l(function(a){qc()}),"$gen_bitlen",q(dq),"$build_tree",q(ri)],Pa,0,va,[],1,0,0,0,["$_init_7",q(eq),"$_init_0",l(Jc),"$matches",x(function(a,b,c,d){if((b+a.$charCount0()|0)>d.$getRightBound())return d.$hitEnd=
1,-1;var e=a.$accepts(b,c);return 0>e?-1:a.$next.$matches(b+e|0,c,d)}),"$charCount0",l(function(a){return a.$charCount}),"$hasConsumed",q(function(a,b){return 1})],fq,"CISequenceSet",11,Pa,[],0,0,0,0,["$_init_65",q(gq),"$accepts",z(function(a,b,c){var d;for(d=0;;){if(d>=a.$string.$length())return a.$string.$length();var e=a.$string.$charAt(d);var f=b+d|0;if(e!=c.$charAt(f)&&(e=a.$string,Ih(e.$charAt(d))!=c.$charAt(f)))break;d=d+1|0}return-1}),"$getName",l(function(a){return H().$append(g[13]).$append(a.$string).$toString()})],
vD,0,m,[],4,3,0,0,0,qk,0,m,[],3,3,0,0,0,od,0,m,[],0,3,0,0,["$fillInStackTrace",l(function(a){return a}),"$getMessage",l(function(a){return a.$message}),"$getLocalizedMessage",l(function(a){return a.$getMessage()}),"$toString",l(function(a){var b=a.$getLocalizedMessage();return H().$append(Od(a).$getName()).$append(null===b?g[14]:H().$append(g[4]).$append(b).$toString()).$toString()}),"$printStackTrace1",l(function(a){a.$printStackTrace(nl())}),"$printStackTrace",q(function(a,b){var c;b.$print(Od(a).$getName());
var d=a.$getLocalizedMessage();null!==d&&b.$print(H().$append(g[4]).$append(d).$toString());a:if(b.$println(),null!==a.$stackTrace){d=a.$stackTrace.data;var e=d.length;for(c=0;;){if(c>=e)break a;var f=d[c];b.$print(g[15]);b.$println0(f);c=c+1|0}}null!==a.$cause&&a.$cause!==a&&(b.$print(g[16]),a.$cause.$printStackTrace(b))}),"$printStackTrace0",q(function(a,b){var c;b.$print(Od(a).$getName());var d=a.$getLocalizedMessage();null!==d&&b.$print(H().$append(g[4]).$append(d).$toString());a:if(b.$println(),
null!==a.$stackTrace){d=a.$stackTrace.data;var e=d.length;for(c=0;;){if(c>=e)break a;var f=d[c];b.$print(g[15]);b.$println0(f);c=c+1|0}}null!==a.$cause&&a.$cause!==a&&(b.$print(g[16]),a.$cause.$printStackTrace0(b))})],Ue,0,od,[],0,3,0,0,["$_init_",q(function(a,b){Qa(a,b)}),"$_init_8",q(function(a,b){Ag(a,b)})],Yh,0,Ue,[],0,3,0,0,["$_init_",q(function(a,b){Qa(a,b)})],Eb,0,od,[],0,3,0,0,["$_init_0",l(function(a){ba(a)}),"$_init_",q(function(a,b){Qa(a,b)}),"$_init_8",q(function(a,b){Ag(a,b)})],Ha,"RuntimeException",
15,Eb,[],0,3,0,0,["$_init_0",l(function(a){ba(a)}),"$_init_",q(function(a,b){Qa(a,b)}),"$_init_8",q(function(a,b){Ag(a,b)})],ke,"IndexOutOfBoundsException",15,Ha,[],0,3,0,0,["$_init_0",l(function(a){ba(a)}),"$_init_",q(function(a,b){Qa(a,b)})],iq,"StringIndexOutOfBoundsException",15,ke,[],0,3,0,0,["$_init_0",l(function(a){ba(a)})],Yk,"MissingResourceException",10,Ha,[],0,3,0,0,["$_init_16",x(jq)],wA,0,m,[],3,3,0,0,0,rk,0,m,[wA],3,3,0,0,0,hf,"CIBackReferenceSet",11,Ka,[],0,0,0,0,["$_init_9",z(jf),
"$matches",x(function(a,b,c,d){var e;var f=a.$getString(d);if(null!==f&&(b+f.$length()|0)<=d.$getRightBound())for(e=0;;){if(e>=f.$length())return d.$setConsumed(a.$consCounter,f.$length()),a.$next.$matches(b+f.$length()|0,c,d);var h=f.$charAt(e);var n=b+e|0;if(h!=c.$charAt(n)&&Ih(f.$charAt(e))!=c.$charAt(n))break;e=e+1|0}return-1}),"$setNext",q(function(a,b){a.$next=b}),"$getString",q(function(a,b){return b.$getGroupNoCheck(a.$referencedGroup)}),"$getName",l(function(a){return H().$append(g[17]).$append1(a.$groupIndex).$toString()}),
"$hasConsumed",q(function(a,b){var c=b.$getConsumed(a.$consCounter)?1:0;b.$setConsumed(a.$consCounter,-1);return c})],kq,"UCIBackReferenceSet",11,hf,[],0,0,0,0,["$_init_9",z(function(a,b,c){jf(a,b,c)}),"$matches",x(function(a,b,c,d){var e;var f=a.$getString(d);if(null!==f&&(b+f.$length()|0)<=d.$getRightBound())for(e=0;;){if(e>=f.$length())return d.$setConsumed(a.$consCounter,f.$length()),a.$next.$matches(b+f.$length()|0,c,d);var h=ae(be(f.$charAt(e)));var n=b+e|0;n=be(c.$charAt(n));if(h!=ae(n))break;
e=e+1|0}return-1}),"$getName",l(function(a){return H().$append(g[18]).$append1(a.$groupIndex0).$toString()})],Zk,0,m,[],4,3,0,ui,0,$k,0,M,[],0,0,0,0,["$_init_17",z(nq),"$_init_18",x(oq),"$computeValue",l(function(a){var b=a.$category,c=new Sj;Tj(c,b);a.$containsAllSurrogates&&c.$lowHighSurrogates.$set(0,2048);c.$mayContainSupplCodepoints=a.$mayContainSupplCodepoints0;return c})],pd,0,va,[],1,0,0,0,["$_init_10",x(xb),"$getInnerSet",l(function(a){return a.$innerSet}),"$first",q(function(a,b){return a.$innerSet.$first(b)||
a.$next.$first(b)?1:0}),"$hasConsumed",q(function(a,b){return 1}),"$processSecondPass",l(function(a){a.$isSecondPassVisited=1;if(null!==a.$next&&!a.$next.$isSecondPassVisited){var b=a.$next.$processBackRefReplacement();null!==b&&(a.$next.$isSecondPassVisited=1,a.$next=b);a.$next.$processSecondPass()}null!==a.$innerSet&&(a.$innerSet.$isSecondPassVisited?a.$innerSet instanceof ef&&a.$innerSet.$fSet.$isBackReferenced&&(a.$innerSet=a.$innerSet.$next):(b=a.$innerSet.$processBackRefReplacement(),null!==
b&&(a.$innerSet.$isSecondPassVisited=1,a.$innerSet=b),a.$innerSet.$processSecondPass()))})],Xv,"DotAllQuantifierSet",11,pd,[],0,0,0,0,["$_init_10",x(function(a,b,c,d){xb(a,b,c,d)}),"$matches",x(function(a,b,c,d){var e=d.$getRightBound();return e>b?a.$next.$findBack(b,e,c,d):a.$next.$matches(b,c,d)}),"$find",x(function(a,b,c,d){var e=d.$getRightBound();return 0<=a.$next.$findBack(b,e,c,d)?b:-1}),"$getName",l(function(a){return g[21]})],Tb,"FSet",11,va,[],0,0,0,Pd,["$_init_3",q(Xc),"$matches",x(function(a,
b,c,d){var e=d.$getEnd(a.$groupIndex1);d.$setEnd(a.$groupIndex1,b);b=a.$next.$matches(b,c,d);0>b&&d.$setEnd(a.$groupIndex1,e);return b}),"$getGroupIndex",l(function(a){return a.$groupIndex1}),"$getName",l(function(a){return g[22]}),"$hasConsumed",q(function(a,b){return 0})],yv,"BehindFSet",11,Tb,[],0,0,0,0,["$_init_3",q(function(a,b){Xc(a,b)}),"$matches",x(function(a,b,c,d){a=a.$getGroupIndex();d.$getConsumed(a)!=b&&(b=-1);return b}),"$getName",l(function(a){return g[23]})]]);md([xA,0,m,[],3,3,0,
0,0,sk,0,m,[xA],3,3,0,0,0,Zo,0,m,[],3,3,0,0,0,le,0,m,[sk,Zo],1,3,0,0,["$_init_0",l(function(a){}),"$write0",x(function(a,b,c,d){var e;for(e=0;e<d;){var f=b.data;var h=c+1|0;a.$write(f[c]);e=e+1|0;c=h}}),"$flush",l(function(a){})],al,0,le,[],0,3,0,0,["$_init_0",l(qq),"$_init_3",q(bl),"$write",q(function(a,b){rq(a,a.$count0+1|0);var c=a.$buf.data;var d=a.$count0;a.$count0=d+1|0;c[d]=b<<24>>24}),"$write0",x(function(a,b,c,d){var e;rq(a,a.$count0+d|0);for(e=0;e<d;){var f=b.data;var h=a.$buf.data;var n=
a.$count0;a.$count0=n+1|0;var k=c+1|0;h[n]=f[c];e=e+1|0;c=k}}),"$toByteArray",l(function(a){return wi(a.$buf,a.$count0)}),"$writeTo",q(function(a,b){b.$write0(a.$buf,0,a.$count0)}),"$reset0",l(function(a){a.$count0=0}),"$size",l(function(a){return a.$count0})],sq,"LowHighSurrogateRangeSet",11,Ka,[],0,0,0,0,["$_init_73",q(tq),"$setNext",q(function(a,b){a.$next=b}),"$matches",x(function(a,b,c,d){var e=d.$getLeftBound();var f=d.$getRightBound();var h=b+1|0;f=Va(h,f);if(0<f)return d.$hitEnd=1,-1;var n=
c.$charAt(b);if(!a.$surrChars.$contains(n))return-1;if(Fb(n)){if(0>f&&(b=c.$charAt(h),$b(b)))return-1}else if($b(n)&&b>e&&(b=c.$charAt(b-1|0),Fb(b)))return-1;return a.$next.$matches(h,c,d)}),"$getName",l(function(a){return H().$append(g[24]).$append(a.$alt?g[26]:g[25]).$append(a.$surrChars.$toString()).$toString()})],mc,"GroupQuantifierSet",11,pd,[],0,0,0,0,["$_init_10",x(function(a,b,c,d){xb(a,b,c,d)}),"$matches",x(function(a,b,c,d){if(!a.$innerSet.$hasConsumed(d))return a.$next.$matches(b,c,d);
var e=a.$innerSet.$matches(b,c,d);return 0<=e?e:a.$next.$matches(b,c,d)}),"$getName",l(function(a){return g[27]})],Uv,"ReluctantGroupQuantifierSet",11,mc,[],0,0,0,0,["$_init_10",x(function(a,b,c,d){xb(a,b,c,d)}),"$matches",x(function(a,b,c,d){if(!a.$innerSet.$hasConsumed(d))return a.$next.$matches(b,c,d);var e=a.$next.$matches(b,c,d);return 0<=e?e:a.$innerSet.$matches(b,c,d)})],wD,0,m,[],0,0,0,0,0,la,0,m,[dc,cc],1,3,0,0,["$_init_12",z(zb),"$name",l(function(a){return a.$name2}),"$ordinal",l(function(a){return a.$ordinal0}),
"$toString",l(function(a){return a.$name2.$toString()}),"$equals",q(function(a,b){return a!==b?0:1}),"$hashCode0",l(function(a){return ii(a)})],Rg,0,la,[],12,3,0,Qg,0,$o,0,Eb,[],0,3,0,0,["$_init_0",l(function(a){ba(a)})],qs,"CoderMalfunctionError",13,Ue,[],0,3,0,0,["$_init_8",q(function(a,b){Ag(a,b)})],sf,"EarsFeatures$TailMode",8,la,[],12,3,0,ad,0,Qv,"PosPlusGroupQuantifierSet",11,mc,[],0,0,0,0,["$_init_10",x(Eq),"$matches",x(function(a,b,c,d){var e=a.$innerSet.$matches(b,c,d);if(0>e)return-1;if(e>
b){for(;;){b=a.$innerSet.$matches(e,c,d);if(b<=e)break;e=b}b=e}return a.$next.$matches(b,c,d)})],tf,0,m,[cc,qk],0,0,0,0,["$_init_0",l(Sg),"$_init_3",q(Td),"$append17",q(Fq),"$append5",q(vl),"$insert0",z(wl),"$append18",q(Gq),"$append0",z(function(a,b,c){return a.$insert1(a.$length0,b,c)}),"$insert1",x(function(a,b,c,d){var e;var f=1;0>c&&(f=0,c=-c|0);a:if(c<d)f?eb(a,b,b+1|0):(eb(a,b,b+2|0),f=a.$buffer.data,f[b]=45,b=b+1|0),a.$buffer.data[b]=bf(c,d);else{var h=e=1;var n=2147483647/d|0;b:for(;;){var k=
Jb(e,d);if(k>c){k=e;break b}h=h+1|0;if(k>n)break;e=k}f||(h=h+1|0);eb(a,b,b+h|0);f?e=b:(f=a.$buffer.data,e=b+1|0,f[b]=45);for(;;){if(0>=k)break a;f=a.$buffer.data;b=e+1|0;f[e]=bf(c/k|0,d);c=c%k|0;k=k/d|0;e=b}}return a}),"$append19",q(Hq),"$insert2",z(Iq),"$insert3",x(function(a,b,c,d){var e;var f=1;yf(c,ia)&&(f=0,c=Cc(c));a:{var h=F(d);if(yf(c,h))f?eb(a,b,b+1|0):(eb(a,b,b+2|0),f=a.$buffer.data,f[b]=45,b=b+1|0),a.$buffer.data[b]=bf(ka(c),d);else{var n=1;for(e=F(1);;){var k=wa(e,h);if(ue(k,e))break;
if(Vg(k,c))break;n=n+1|0;e=k}f||(n=n+1|0);eb(a,b,b+n|0);f?n=b:(f=a.$buffer.data,n=b+1|0,f[b]=45);for(;;){if(ue(e,ia))break a;f=a.$buffer.data;b=n+1|0;f[n]=bf(ka(ub(c,e)),d);c=Oc(c,e);e=ub(e,h);n=b}}}return a}),"$append20",q(Jq),"$insert4",z(Kq),"$append21",q(Mq),"$insert5",z(Nq),"$append2",q(xl),"$insert6",z(yl),"$appendCodePoint0",q(Qq),"$insert",z(Rq),"$append22",q(Sq),"$insert7",z(Tq),"$ensureCapacity",q(zl),"$toString",l(Al),"$length",l(function(a){return a.$length0}),"$charAt",q(Vq),"$append3",
x(Wq),"$insert8",fa(Xq),"$append7",q(Yq),"$append4",x(Bl),"$insert9",fa(Cl),"$append6",q(Dl),"$subSequence",z(function(a,b,c){return a.$substring(b,c)}),"$getChars",fa(Zq),"$setLength",q(function(a,b){a.$length0=b}),"$deleteCharAt0",q($q),"$delete",z(ar),"$substring",z(br)],Zh,0,m,[],3,3,0,0,0,El,0,tf,[Zh],0,3,0,0,["$_init_3",q(function(a,b){Td(a,b)}),"$_init_0",l(function(a){Sg(a)}),"$append26",q(function(a,b){vl(a,b);return a}),"$append14",q(function(a,b){xl(a,b);return a}),"$append8",x(function(a,
b,c,d){Bl(a,b,c,d);return a}),"$append15",q(function(a,b){Dl(a,b);return a}),"$append9",x(function(a,b,c,d){Wq(a,b,c,d);return a}),"$append25",q(function(a,b){Yq(a,b);return a}),"$insert11",fa(function(a,b,c,d,e){Xq(a,b,c,d,e);return a}),"$insert10",fa(function(a,b,c,d,e){Cl(a,b,c,d,e);return a}),"$insert12",z(function(a,b,c){yl(a,b,c);return a}),"$insert13",z(function(a,b,c){wl(a,b,c);return a}),"$insert9",fa(function(a,b,c,d,e){return a.$insert10(b,c,d,e)}),"$append4",x(function(a,b,c,d){return a.$append8(b,
c,d)}),"$insert8",fa(function(a,b,c,d,e){return a.$insert11(b,c,d,e)}),"$append3",x(function(a,b,c,d){return a.$append9(b,c,d)}),"$charAt",q(function(a,b){return Vq(a,b)}),"$length",l(function(a){return a.$length0}),"$toString",l(function(a){return Al(a)}),"$ensureCapacity",q(function(a,b){zl(a,b)}),"$insert6",z(function(a,b,c){return a.$insert12(b,c)}),"$insert0",z(function(a,b,c){return a.$insert13(b,c)})],ve,0,m,[],1,3,0,0,["$_init_3",q(Oi),"$position1",l(function(a){return a.$position}),"$position2",
q(dr),"$clear2",l(er),"$remaining",l(Ud),"$hasRemaining",l(we)],Zg,0,m,[],1,0,0,0,["$_init_0",l(function(a){})],J,0,Zg,[],1,0,0,zf,["$_init_0",l(ja),"$getBits",l(function(a){return null}),"$getLowHighSurrogates",l(function(a){return a.$lowHighSurrogates}),"$hasLowHighSurrogates",l(function(a){return a.$altSurrogates?2048<=a.$lowHighSurrogates.$nextClearBit(0)?0:1:2048<=a.$lowHighSurrogates.$nextSetBit(0)?0:1}),"$mayContainSupplCodepoints2",l(function(a){return a.$mayContainSupplCodepoints}),"$getInstance",
l(function(a){return a}),"$getSurrogates",l(function(a){if(null===a.$charClassWithSurrogates){var b=a.$getLowHighSurrogates();var c=new Cx;Dx(c,a,b);a.$charClassWithSurrogates=c;a.$charClassWithSurrogates.$setNegative(a.$altSurrogates)}return a.$charClassWithSurrogates}),"$getWithoutSurrogates",l(function(a){if(null===a.$charClassWithoutSurrogates){var b=a.$getLowHighSurrogates();var c=new Ex;Fx(c,a,b,a);a.$charClassWithoutSurrogates=c;a.$charClassWithoutSurrogates.$setNegative(a.$isNegative());a.$charClassWithoutSurrogates.$mayContainSupplCodepoints=
a.$mayContainSupplCodepoints}return a.$charClassWithoutSurrogates}),"$hasUCI",l(function(a){return 0}),"$setNegative",q(function(a,b){a.$alt0^b&&(a.$alt0=a.$alt0?0:1,a.$altSurrogates=a.$altSurrogates?0:1);a.$mayContainSupplCodepoints||(a.$mayContainSupplCodepoints=1);return a}),"$isNegative",l(function(a){return a.$alt0})],jr,"AbstractCharClass$LazyJavaUnicodeIdentifierPart$1",11,J,[],0,0,0,0,["$_init_60",q(kr),"$contains",q(function(a,b){a:{W();b:{switch(ac(b)){case 1:case 2:case 3:case 4:case 5:case 6:case 8:case 9:case 10:case 23:break;
case 7:case 11:case 12:case 13:case 14:case 15:case 16:case 17:case 18:case 19:case 20:case 21:case 22:break b;default:break b}a=1;break a}a=Hh(b)}return a})],Fl,0,m,[],4,0,0,$g,["$_init_0",l(function(a){$g()}),"$getObject",q(ir)],Ri,0,M,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",l(Qr)],Dr,0,M,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",l(function(a){var b=new xy;yy(b,a);b.$mayContainSupplCodepoints=1;return b})],Ee,"DecomposedCharSet",11,Ka,[],0,0,0,0,["$_init_20",z(Lf),
"$setNext",q(function(a,b){a.$next=b}),"$matches",x(function(a,b,c,d){var e=ma(4);var f=d.$getRightBound();if(b>=f)return-1;var h=a.$codePointAt(b,c,f);b=b+a.$readCharsForCodePoint|0;var n=null.$get7(h);if(null===n){n=e.data;var k=1;n[0]=h}else k=n.data.length,Pc(n,0,e,0,k),k=0+k|0;a:if(b<f)for(h=a.$codePointAt(b,c,f);4>k;){if((832!=h?0:1)|(833!=h?0:1)|(835!=h?0:1)|(836!=h?0:1))if(n=null.$get7(h).data,2!=n.length){var p=e.data;var u=k+1|0;p[k]=n[0]}else p=e.data,h=k+1|0,p[k]=n[0],u=h+1|0,p[h]=n[1];
else n=e.data,u=k+1|0,n[k]=h;b=b+a.$readCharsForCodePoint|0;if(b>=f){k=u;break a}h=a.$codePointAt(b,c,f);k=u}if(k!=a.$decomposedCharLength)return-1;for(f=0;;){if(f>=k)return a.$next.$matches(b,c,d);if(e.data[f]!=a.$decomposedChar.data[f])break;f=f+1|0}return-1}),"$getName",l(function(a){return H().$append(g[244]).$append(wm(a)).$toString()}),"$codePointAt",x(function(a,b,c,d){a.$readCharsForCodePoint=1;if(b>=(d-1|0))b=c.$charAt(b);else if(d=b+1|0,b=c.$charAt(b),c=c.$charAt(d),Dj(b,c)){c=qp([b,c]);
W();a:{b=c.data.length;W();if(0<(b-1|0)&&(b=c.data,Fb(b[0])&&$b(b[1]))){b=cd(b[0],b[1]);break a}b=c.data[0]}a.$readCharsForCodePoint=2}return b}),"$first",q(function(a,b){a=b instanceof Ee&&!wm(b).$equals(wm(a))?0:1;return a}),"$hasConsumed",q(function(a,b){return 1})],Jv,"CIDecomposedCharSet",11,Ee,[],0,0,0,0,["$_init_20",z(function(a,b,c){Lf(a,b,c)})],Av,"AheadFSet",11,Tb,[],0,0,0,0,["$_init_0",l(Rr),"$matches",x(function(a,b,c,d){return b}),"$getName",l(function(a){return g[245]})],Oj,"NonCapJointSet",
11,Ka,[],0,0,0,0,["$_init_21",z(function(a,b,c){Rb(a,b,c)}),"$matches",x(function(a,b,c,d){var e;var f=d.$getConsumed(a.$groupIndex);d.$setConsumed(a.$groupIndex,b);var h=a.$children.$size();for(e=0;;){if(e>=h)return d.$setConsumed(a.$groupIndex,f),-1;var n=a.$children.$get(e);n=n.$matches(b,c,d);if(0<=n)break;e=e+1|0}return n}),"$getName",l(function(a){return g[246]}),"$hasConsumed",q(function(a,b){return b.$getConsumed(a.$groupIndex)?1:0})],dd,"AtomicJointSet",11,Oj,[],0,0,0,0,["$_init_21",z(function(a,
b,c){Rb(a,b,c)}),"$matches",x(function(a,b,c,d){var e;var f=d.$getConsumed(a.$groupIndex);d.$setConsumed(a.$groupIndex,b);var h=a.$children.$size();for(e=0;e<h;){var n=a.$children.$get(e);n=n.$matches(b,c,d);if(0<=n)return a.$next.$matches(a.$fSet.$getIndex(),c,d);e=e+1|0}d.$setConsumed(a.$groupIndex,f);return-1}),"$setNext",q(function(a,b){a.$next=b}),"$getName",l(function(a){return g[246]})],Cv,"PositiveLookAhead",11,dd,[],0,0,0,0,["$_init_21",z(function(a,b,c){Rb(a,b,c)}),"$matches",x(function(a,
b,c,d){var e;var f=a.$children.$size();for(e=0;e<f;){var h=a.$children.$get(e);h=h.$matches(b,c,d);if(0<=h)return a.$next.$matches(b,c,d);e=e+1|0}return-1}),"$hasConsumed",q(function(a,b){return 0}),"$getName",l(function(a){return g[247]})],tk,0,m,[],3,3,0,0,0,Qu,0,m,[tk],0,3,0,0,["$_init_0",l(function(a){})],Dv,"NegativeLookAhead",11,dd,[],0,0,0,0,["$_init_21",z(function(a,b,c){Rb(a,b,c)}),"$matches",x(function(a,b,c,d){var e;var f=a.$children.$size();for(e=0;;){if(e>=f)return a.$next.$matches(b,
c,d);var h=a.$children.$get(e);if(0<=h.$matches(b,c,d))break;e=e+1|0}return-1}),"$hasConsumed",q(function(a,b){return 0}),"$getName",l(function(a){return g[248]})],ap,0,m,[Uc],1,3,0,0,0,xD,0,ap,[],1,3,0,0,0,jj,"UnsupportedOperationException",15,Ha,[],0,3,0,0,["$_init_0",l(function(a){ba(a)})],Ur,"ReadOnlyBufferException",12,jj,[],0,3,0,0,["$_init_0",l(function(a){ba(a)})],yD,0,m,[],4,3,0,0,0,Qp,0,m,[],0,3,0,0,["$_init_0",l(function(a){})],nh,0,la,[],12,3,0,mh,0,ph,"EarsFeaturesParserV0$Protrusions",
5,la,[],12,3,0,Pf,0,$h,0,Yh,[],0,3,0,0,["$_init_",q(function(a,b){Qa(a,b)})],zD,0,$h,[],0,3,0,0,["$_init_",q(function(a,b){Qa(a,b)})],yr,0,M,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",l(function(a){var b=new hv;iv(b,a);b.$mayContainSupplCodepoints=1;return b})],yA,0,m,[],3,3,0,0,0,uk,0,m,[yA],3,3,0,0,0,Gh,0,m,[uk],1,3,0,0,["$_init_0",l(function(a){}),"$toString",l(function(a){var b=H();b.$append11(91);var c=a.$iterator();if(c.$hasNext()){var d=c.$next0();d===a&&(d=g[258]);b.$append12(d)}for(;c.$hasNext();){d=
c.$next0();var e=b.$append(g[259]);d===a&&(d=g[258]);e.$append12(d)}b.$append11(93);return b.$toString()})],qh,0,m,[sk],1,3,0,0,["$_init_0",l(function(a){})],Yr,0,qh,[],0,3,0,0,["$_init_24",x(as),"$_init_35",q($r),"$read0",l(function(a){if(a.$pos>=a.$count1)a=-1;else{var b=a.$buf0.data;var c=a.$pos;a.$pos=c+1|0;a=b[c]&255}return a}),"$read",x(function(a,b,c,d){var e;d=Sa(d,a.$count1-a.$pos|0);for(e=0;e<d;){var f=b.data;var h=c+1|0;var n=a.$buf0.data;var k=a.$pos;a.$pos=k+1|0;f[c]=n[k];e=e+1|0;c=h}0>=
d&&(d=-1);return d}),"$skip",q(function(a,b){var c=ka,d=F(a.$count1-a.$pos|0);yf(b,d)&&(d=b);b=c(d);a.$pos=a.$pos+b|0;return F(b)}),"$close",l(function(a){})]]);md([AD,0,m,[],4,3,0,0,0,bp,0,ve,[dc],1,3,0,0,["$_init_46",x(oj)],kc,"LeafQuantifierSet",11,pd,[],0,0,0,0,["$_init_27",x(Xb),"$matches",x(function(a,b,c,d){var e=0;a:for(;(b+a.$leaf.$charCount0()|0)<=d.$getRightBound();){var f=a.$leaf.$accepts(b,c);if(0>=f)break a;b=b+f|0;e=e+1|0}for(;;){if(0>e)return-1;f=a.$next.$matches(b,c,d);if(0<=f)break;
b=b-a.$leaf.$charCount0()|0;e=e+-1|0}return f}),"$getName",l(function(a){return g[261]})],Oe,"AltQuantifierSet",11,kc,[],0,0,0,0,["$_init_27",x(function(a,b,c,d){Xb(a,b,c,d)}),"$matches",x(function(a,b,c,d){var e=a.$innerSet.$matches(b,c,d);0>e&&(e=a.$next.$matches(b,c,d));return e}),"$setNext",q(function(a,b){a.$next=b;a.$innerSet.$setNext(b)})],Zv,"PossessiveAltQuantifierSet",11,Oe,[],0,0,0,0,["$_init_27",x(function(a,b,c,d){Xb(a,b,c,d)}),"$matches",x(function(a,b,c,d){if((b+a.$leaf.$charCount0()|
0)<=d.$getRightBound()){var e=a.$leaf.$accepts(b,c);1<=e&&(b=b+e|0)}return a.$next.$matches(b,c,d)})],zA,0,m,[],3,3,0,0,0,BD,0,m,[],4,3,0,0,0,bs,0,m,[],4,3,0,ll,0,CD,0,m,[],4,0,0,0,0,ds,"AbstractCharClass$LazyJavaUnicodeIdentifierStart$1",11,J,[],0,0,0,0,["$_init_78",q(es),"$contains",q(function(a,b){a:{W();b:{switch(ac(b)){case 1:case 2:case 3:case 4:case 5:case 10:break;case 6:case 7:case 8:case 9:break b;default:break b}a=1;break a}a=Hh(b)}return a})],DD,0,m,[],4,3,0,0,0,cp,0,m,[],3,3,0,0,0,zp,
0,m,[cp],0,3,0,0,["$_init_1",fa(Ap),"$run",l(function(a){var b=a.$_0,c=a.$_1,d=a.$_2;a=a.$_3;tg(b);c.$monitor.$owner=b;b=c.$monitor;b.$count=b.$count+d|0;a.$complete(null)})],ED,0,m,[],4,3,0,0,0,Ti,0,Si,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",l(gs)],Ui,0,Ti,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",l(hs)],pr,0,Ui,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",l(function(a){return hs(a).$add(32)})],Fr,0,M,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",
l(function(a){var b=new rv;sv(b,a);return b})],Ev,"PositiveLookBehind",11,dd,[],0,0,0,0,["$_init_21",z(function(a,b,c){Rb(a,b,c)}),"$matches",x(function(a,b,c,d){var e;var f=a.$children.$size();var h=d.$hasTransparentBounds()?0:d.$getLeftBound();a:{var n=a.$next.$matches(b,c,d);if(0<=n)for(d.$setConsumed(a.$groupIndex,b),e=0;;){if(e>=f)break a;var k=a.$children.$get(e);if(0<=k.$findBack(h,b,c,d))return d.$setConsumed(a.$groupIndex,-1),n;e=e+1|0}}return-1}),"$hasConsumed",q(function(a,b){return 0}),
"$getName",l(function(a){return g[265]})],is,"SequenceSet",11,Pa,[],0,0,0,0,["$_init_65",q(js),"$accepts",z(function(a,b,c){return a.$startsWith(c,b)?a.$charCount:-1}),"$find",x(function(a,b,c,d){var e;for(e=d.$getRightBound();;){if(b>e)return-1;b=a.$indexOf(c,b,e);if(0>b)return-1;if(0<=a.$next.$matches(b+a.$charCount|0,c,d))break;b=b+1|0}return b}),"$findBack",fa(function(a,b,c,d,e){for(;;){if(c<b)return-1;c=a.$lastIndexOf(d,b,c);if(0>c)return-1;if(0<=a.$next.$matches(c+a.$charCount|0,d,e))break;
c=c+-1|0}return c}),"$getName",l(function(a){return H().$append(g[266]).$append(a.$string0).$toString()}),"$first",q(function(a,b){if(b instanceof Dd)return b.$getChar()!=a.$string0.$charAt(0)?0:1;if(b instanceof Hd)return 0>=b.$accepts(0,a.$string0.$substring(0,1))?0:1;if(!(b instanceof Qc)){if(!(b instanceof Fd))return 1;a:{if(1<a.$string0.$length()){var c=b.$getCodePoint();var d=a.$string0.$charAt(0);b=a.$string0;a=b.$charAt(1);if(c==cd(d,a)){d=1;break a}}d=0}return d}a:{b:{if(!b.$contains(a.$string0.$charAt(0))){c=
a.$string0;if(1>=c.$length())break b;c=a.$string0;d=cd(c.$charAt(0),a.$string0.$charAt(1));if(!b.$contains(d))break b}d=1;break a}d=0}return d}),"$indexOf",x(function(a,b,c,d){var e;for(e=a.$string0.$charAt(a.$charCount-1|0);;){if(c>(d-a.$charCount|0))return-1;var f=b.$charAt((c+a.$charCount|0)-1|0);if(f==e&&a.$startsWith(b,c))break;c=c+a.$leftToRight.$get0(f)|0}return c}),"$lastIndexOf",x(function(a,b,c,d){var e=a.$string0.$charAt(0);var f=(b.$length()-d|0)-a.$charCount|0;for(0>=f&&(d=d+f|0);;){if(d<
c)return-1;f=b.$charAt(d);if(f==e&&a.$startsWith(b,d))break;d=d-a.$rightToLeft.$get0(f)|0}return d}),"$startsWith",z(function(a,b,c){var d;for(d=0;d<a.$charCount;){if(b.$charAt(d+c|0)!=a.$string0.$charAt(d))return 0;d=d+1|0}return 1})],Cm,0,m,[],1,3,0,0,["$_init_30",fa(ls),"$_init_51",x(ms),"$onMalformedInput",q(ns),"$implOnMalformedInput",q(function(a,b){}),"$onUnmappableCharacter",q(os),"$implOnUnmappableCharacter",q(function(a,b){}),"$encode",x(ps),"$flush0",q(ts),"$implFlush",q(function(a,b){Yb();
return Tf})],AA,0,m,[],3,3,0,0,0,us,"ArrayStoreException",15,Ha,[],0,3,0,0,["$_init_0",l(function(a){ba(a)})],fg,"AltGroupQuantifierSet",11,mc,[],0,0,0,0,["$_init_10",x(function(a,b,c,d){xb(a,b,c,d)}),"$matches",x(function(a,b,c,d){if(!a.$innerSet.$hasConsumed(d))return a.$next.$matches(b,c,d);var e=a.$innerSet.$matches(b,c,d);return 0<=e?e:a.$next.$matches(b,c,d)}),"$setNext",q(function(a,b){a.$next=b;a.$innerSet.$setNext(b)})],sh,0,qh,[],0,3,0,0,["$_init_31",q(function(a,b){a.$in0=b})],vs,0,sh,
[AA],0,3,0,0,["$_init_31",q(ws),"$readFully",x(xs),"$readInt",l(ys),"$readUnsignedByte",l(uh),"$skipBytes",q(zs)],dp,0,m,[],3,3,0,0,0,As,0,m,[dp],0,0,0,0,["$_init_106",function(a,b,c,d,e,f){Bs(this,a,b,c,d,e,f)},"$setConsumed",z(function(a,b,c){a.$consumers.data[b]=c}),"$getConsumed",q(function(a,b){return a.$consumers.data[b]}),"$end0",l(function(a){return a.$end(0)}),"$end",q(function(a,b){Cs(a,b);return a.$groupBounds.data[(2*b|0)+1|0]}),"$setStart",z(function(a,b,c){a.$groupBounds.data[2*b|0]=
c}),"$setEnd",z(function(a,b,c){a.$groupBounds.data[(2*b|0)+1|0]=c}),"$getStart",q(function(a,b){return a.$groupBounds.data[2*b|0]}),"$getEnd",q(function(a,b){return a.$groupBounds.data[(2*b|0)+1|0]}),"$group",q(function(a,b){return 0>a.$start(b)?null:a.$string1.$subSequence(a.$start(b),a.$end(b)).$toString()}),"$getGroupNoCheck",q(function(a,b){var c=a.$getStart(b);b=a.$getEnd(b);return 0<=(b|c|b-c|0)&&b<=a.$string1.$length()?a.$string1.$subSequence(c,b).$toString():null}),"$start7",l(function(a){return a.$start(0)}),
"$start",q(function(a,b){Cs(a,b);return a.$groupBounds.data[2*b|0]}),"$finalizeMatch",l(function(a){-1==a.$groupBounds.data[0]&&(a.$groupBounds.data[0]=a.$startIndex,a.$groupBounds.data[1]=a.$startIndex);a.$previousMatch=a.$end0()}),"$getEnterCounter",q(function(a,b){return a.$compQuantCounters.data[b]}),"$setEnterCounter",z(function(a,b,c){a.$compQuantCounters.data[b]=c}),"$setValid",l(function(a){a.$valid=1}),"$isValid",l(function(a){return a.$valid}),"$reset",x(function(a,b,c,d){a.$valid=0;a.$mode=
2;tj(a.$groupBounds,-1);tj(a.$consumers,-1);null!==b&&(a.$string1=b);0<=c&&(a.$leftBound=c,a.$rightBound=d);a.$startIndex=a.$leftBound}),"$reset0",l(function(a){a.$reset(null,-1,-1)}),"$setStartIndex",q(function(a,b){a.$startIndex=b;0<=a.$previousMatch&&(b=a.$previousMatch);a.$previousMatch=b}),"$getLeftBound",l(function(a){return a.$leftBound}),"$getRightBound",l(function(a){return a.$rightBound}),"$setMode",q(function(a,b){a.$mode=b}),"$mode0",l(function(a){return a.$mode}),"$hasAnchoringBounds",
l(function(a){return a.$anchoringBounds}),"$hasTransparentBounds",l(function(a){return a.$transparentBounds}),"$getPreviousMatchEnd",l(function(a){return a.$previousMatch})],Es,"UCIRangeSet",11,Pa,[],0,0,0,0,["$_init_73",q(Gs),"$accepts",z(function(a,b,c){a=a.$chars;b=be(c.$charAt(b));return a.$contains(ae(b))?1:-1}),"$getName",l(function(a){return H().$append(g[269]).$append(a.$alt1?g[26]:g[25]).$append(a.$chars.$toString()).$toString()})],Hs,"AbstractCharClass$LazyJavaJavaIdentifierPart$1",11,J,
[],0,0,0,0,["$_init_40",q(Is),"$contains",q(function(a,b){a:{W();b:{switch(ac(b)){case 1:case 2:case 3:case 4:case 5:case 6:case 8:case 9:case 10:case 23:case 26:break;case 7:case 11:case 12:case 13:case 14:case 15:case 16:case 17:case 18:case 19:case 20:case 21:case 22:case 24:case 25:break b;default:break b}a=1;break a}a=Hh(b)}return a})],FD,0,m,[],4,3,0,0,0,Hm,0,m,[dc],1,3,0,0,["$_init_54",z(Ns)],Jm,0,m,[],0,3,0,Sf,["$_init_",q(Qs)],Lm,"Boolean",15,m,[cc,dc],0,3,0,Bh,["$_init_32",q(Us),"$booleanValue",
l(function(a){return a.$value0}),"$toString",l(function(a){a=a.$value0;Bh();return a?g[45]:g[44]})],zd,"IllegalArgumentException",15,Ha,[],0,3,0,0,["$_init_0",l(function(a){ba(a)}),"$_init_",q(function(a,b){Qa(a,b)})],Vs,"IllegalCharsetNameException",13,zd,[],0,3,0,0,["$_init_",q(Ws)],Ys,"NoSuchElementException",10,Ha,[],0,3,0,0,["$_init_0",l(function(a){ba(a)})],GD,0,m,[],0,3,0,0,0,Ad,0,le,[],0,3,0,0,["$_init_37",q(function(a,b){a.$out0=b}),"$flush",l(Zs)],$s,0,Ad,[],0,3,0,0,["$_init_103",z(at),
"$write0",x(function(a,b,c,d){null===a.$out0&&(a.$errorState=1);if(!a.$errorState)a:{try{a.$out0.$write0(b,c,d);break a}catch(e){if(b=ya(e),!(b instanceof Ob))throw e;}a.$errorState=1}}),"$print1",q(function(a,b){a.$buffer0.data[0]=b;ct(a,a.$buffer0,0,1)}),"$print",q(function(a,b){a.$sb.$append(b);Om(a)}),"$println1",q(function(a,b){a.$sb.$append(b).$append11(10);Om(a)}),"$println0",q(function(a,b){a.$sb.$append12(b).$append11(10);Om(a)}),"$println",l(function(a){a.$print1(10)})],Fv,"NegativeLookBehind",
11,dd,[],0,0,0,0,["$_init_21",z(function(a,b,c){Rb(a,b,c)}),"$matches",x(function(a,b,c,d){var e;var f=a.$children.$size();d.$setConsumed(a.$groupIndex,b);for(e=0;;){if(e>=f)return a.$next.$matches(b,c,d);var h=a.$children.$get(e);h=h.$findBack(0,b,c,d);if(0<=h)break;e=e+1|0}return-1}),"$hasConsumed",q(function(a,b){return 0}),"$getName",l(function(a){return g[275]})],ft,0,m,[],0,3,0,Zd,0,mw,"BackReferenceSet",11,hf,[],0,0,0,0,["$_init_9",z(function(a,b,c){jf(a,b,c)}),"$matches",x(function(a,b,c,
d){var e=a.$getString(d);if(null!==e&&(b+e.$length()|0)<=d.$getRightBound()){e=c.$toString().$startsWith1(e,b)?e.$length():-1;if(0>e)return-1;d.$setConsumed(a.$consCounter,e);return a.$next.$matches(b+e|0,c,d)}return-1}),"$find",x(function(a,b,c,d){var e;var f=a.$getString(d);var h=d.$getLeftBound();if(null!==f&&(b+f.$length()|0)<=h){for(e=c.$toString();;){if(b>h)return-1;b=e.$indexOf1(f,b);if(0>b)return-1;if(0<=a.$next.$matches(b+f.$length()|0,c,d))break;b=b+1|0}return b}return-1}),"$findBack",fa(function(a,
b,c,d,e){var f=a.$getString(e);if(null===f)return-1;var h=d.$toString();a:{for(;;){if(c<b)return-1;c=h.$lastIndexOf0(f,c);if(0>c)break a;if(c<b)break a;if(0<=a.$next.$matches(c+f.$length()|0,d,e))break;c=c+-1|0}return c}return-1}),"$first",q(function(a,b){return 1}),"$getName",l(function(a){return H().$append(g[297]).$append1(a.$groupIndex).$toString()})],ht,"DotQuantifierSet",11,pd,[],0,0,0,0,["$_init_69",fa(it),"$matches",x(function(a,b,c,d){var e=d.$getRightBound();var f=jt(a,b,e,c);0<=f&&(e=f);
return e>b?a.$next.$findBack(b,e,c,d):a.$next.$matches(b,c,d)}),"$find",x(function(a,b,c,d){var e=d.$getRightBound();var f=a.$next.$find(b,c,d);if(0>f)return-1;var h=jt(a,f,e,c);0<=h&&(e=h);d=a.$next.$findBack(f,e,c,d);d=pb(f,d);if(0<d)a:{f=b;for(e=d-1|0;;){if(e<f){a=-1;break a}if(a.$lt.$isLineTerminator(c.$charAt(e)))break;e=e+-1|0}a=e}else a=d?-1:0;a>=b&&(b=a>=d?a:a+1|0);return b}),"$getName",l(function(a){return g[298]})],Br,0,M,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",l(function(a){var b=
new Hs;Is(b,a);b.$mayContainSupplCodepoints=1;return b})],kt,0,m,[],4,3,0,Tg,0,function(){Ad.call(this);this.$check0=null},0,Ad,[],0,3,0,0,["$_init_57",z(function(a,b,c){a.$out0=b;a.$check0=c}),"$getChecksum",l(function(a){return a.$check0}),"$write",q(function(a,b){a.$out0.$write(b);a.$check0.$update(b)}),"$write0",x(function(a,b,c,d){a.$out0.$write0(b,c,d);a.$check0.$update0(b,c,d)})],Nv,"UnifiedQuantifierSet",11,kc,[],0,0,0,0,["$_init_68",q(lt),"$matches",x(function(a,b,c,d){for(var e;(b+a.$leaf.$charCount0()|
0)<=d.$getRightBound();){e=a.$leaf;if(0>=e.$accepts(b,c))break;b=b+a.$leaf.$charCount0()|0}return a.$next.$matches(b,c,d)}),"$find",x(function(a,b,c,d){var e;d=a.$next.$find(b,c,d);if(0>d)return-1;for(e=d-a.$leaf.$charCount0()|0;e>=b&&0<a.$leaf.$accepts(e,c);){var f=e-a.$leaf.$charCount0()|0;d=e;e=f}return d})],ep,0,m,[],3,3,0,0,0,BA,0,m,[],3,3,0,0,0]);md([mt,0,m,[ep,BA],0,3,0,0,["$getPlatformClass",l(function(a){return a.$platformClass}),"$isInstance0",q(function(a,b){return null!==b&&"undefined"!==
typeof b.constructor.$meta&&Js(b.constructor,a.$platformClass)?1:0}),"$getName",l(function(a){null===a.$name4&&(a.$name4=vb(a.$platformClass.$meta.name));return a.$name4}),"$isPrimitive0",l(function(a){return a.$platformClass.$meta.primitive?1:0}),"$isEnum0",l(function(a){return a.$platformClass.$meta.enum?1:0}),"$getComponentType",l(function(a){return ec(a.$platformClass.$meta.item)}),"$getEnumConstants0",l(function(a){if(!a.$isEnum0())return null;a.$platformClass.$clinit();return Gm(a.$platformClass).$clone()}),
"$initialize",l(nt)],Vc,0,m,[],3,3,0,0,0,Gl,0,m,[Vc,cc],0,3,0,0,["$_init_0",l(pt),"$_init_3",q(gr),"$set0",q(function(a,b){var c=b/32|0;b>=a.$length1&&(Cj(a,c+1|0),a.$length1=b+1|0);a=a.$data0.data;a[c]|=1<<(b%32|0)}),"$set",z(function(a,b,c){b>c&&y(Sb());var d=b/32|0;var e=c/32|0;c>a.$length1&&(Cj(a,e+1|0),a.$length1=c);if(d==e){var f=a.$data0.data;f[d]|=-1<<(b%32|0)&Bj(a,c)}else{f=a.$data0.data;f[d]|=-1<<(b%32|0);for(b=d+1|0;b<e;)a.$data0.data[b]=-1,b=b+1|0;c&31&&(f=a.$data0.data,f[e]|=Bj(a,c))}}),
"$clear0",q(function(a,b){var c=b/32|0;if(c<a.$data0.data.length){var d=a.$data0.data;var e=d[c],f=b%32|0;Qb();f&=31;d[c]=e&(-2<<f|-2>>>(32-f|0));b==(a.$length1-1|0)&&Eh(a)}}),"$clear1",z(function(a,b,c){b>c&&y(Sb());if(!(b>=a.$length1)){c=Sa(a.$length1,c);var d=b/32|0;var e=c/32|0;if(d==e){var f=a.$data0.data;f[d]&=Bj(a,b)|-1<<(c%32|0)}else{f=a.$data0.data;f[d]&=Bj(a,b);for(b=d+1|0;b<e;)a.$data0.data[b]=0,b=b+1|0;c&31&&(f=a.$data0.data,f[e]&=-1<<(c%32|0))}Eh(a)}}),"$get1",q(function(a,b){var c=b/
32|0;return c<a.$data0.data.length&&a.$data0.data[c]&1<<(b%32|0)?1:0}),"$nextSetBit",q(function(a,b){var c;if(b>=a.$length1)return-1;var d=b/32|0;if(c=a.$data0.data[d]>>>(b%32|0))return oi(c)+b|0;b=(a.$length1+31|0)/32|0;for(d=d+1|0;d<b;){if(a.$data0.data[d])return(32*d|0)+oi(a.$data0.data[d])|0;d=d+1|0}return-1}),"$nextClearBit",q(function(a,b){var c;if(b>=a.$length1)return b;var d=b/32|0;if(c=(a.$data0.data[d]^-1)>>>(b%32|0))return oi(c)+b|0;b=(a.$length1+31|0)/32|0;for(d=d+1|0;d<b;){if(-1!=a.$data0.data[d])return(32*
d|0)+oi(a.$data0.data[d]^-1)|0;d=d+1|0}return a.$length1}),"$intersects",q(function(a,b){var c;var d=Sa(a.$data0.data.length,b.$data0.data.length);for(c=0;c<d;){if(a.$data0.data[c]&b.$data0.data[c])return 1;c=c+1|0}return 0}),"$and0",q(function(a,b){var c;var d=Sa(a.$data0.data.length,b.$data0.data.length);for(c=0;c<d;){var e=a.$data0.data;e[c]&=b.$data0.data[c];c=c+1|0}for(;d<a.$data0.data.length;)a.$data0.data[d]=0,d=d+1|0;a.$length1=Sa(a.$length1,b.$length1);Eh(a)}),"$andNot",q(function(a,b){var c;
var d=Sa(a.$data0.data.length,b.$data0.data.length);for(c=0;c<d;){var e=a.$data0.data;e[c]&=b.$data0.data[c]^-1;c=c+1|0}Eh(a)}),"$or0",q(function(a,b){var c;a.$length1=pb(a.$length1,b.$length1);Cj(a,(a.$length1+31|0)/32|0);var d=Sa(a.$data0.data.length,b.$data0.data.length);for(c=0;c<d;){var e=a.$data0.data;e[c]|=b.$data0.data[c];c=c+1|0}}),"$xor",q(function(a,b){var c;a.$length1=pb(a.$length1,b.$length1);Cj(a,(a.$length1+31|0)/32|0);var d=Sa(a.$data0.data.length,b.$data0.data.length);for(c=0;c<d;){var e=
a.$data0.data;e[c]^=b.$data0.data[c];c=c+1|0}Eh(a)}),"$isEmpty",l(function(a){return a.$length1?0:1})],qt,"AbstractCharClass$LazyJavaJavaIdentifierStart$1",11,J,[],0,0,0,0,["$_init_86",q(rt),"$contains",q(function(a,b){a:{W();b:{switch(ac(b)){case 1:case 2:case 3:case 4:case 5:case 10:case 23:case 26:break;case 6:case 7:case 8:case 9:case 11:case 12:case 13:case 14:case 15:case 16:case 17:case 18:case 19:case 20:case 21:case 22:case 24:case 25:break b;default:break b}a=1;break a}a=Hh(b)}return a})],
Vm,"Float",15,Hc,[dc],0,3,0,Fh,["$_init_42",q(st),"$toString",l(function(a){a=a.$value1;Fh();return H().$append13(a).$toString()})],HD,0,m,[],0,3,0,0,0,Dd,"CharSet",11,Pa,[],0,0,0,0,["$_init_67",q(vt),"$charCount0",l(function(a){return 1}),"$accepts",z(function(a,b,c){return a.$ch!=c.$charAt(b)?-1:1}),"$find",x(function(a,b,c,d){var e;if(!(c instanceof Xa))return xg(a,b,c,d);for(e=d.$getRightBound();;){if(b>=e)return-1;var f=c.$indexOf2(a.$ch,b);if(0>f)return-1;var h=a.$next;b=f+1|0;if(0<=h.$matches(b,
c,d))break}return f}),"$findBack",fa(function(a,b,c,d,e){if(!(d instanceof Xa))return yg(a,b,c,d,e);a:{for(;;){if(c<b)return-1;c=d.$lastIndexOf1(a.$ch,c);if(0>c)break a;if(c<b)break a;if(0<=a.$next.$matches(c+1|0,d,e))break;c=c+-1|0}return c}return-1}),"$getName",l(function(a){return H().$append(g[14]).$append11(a.$ch).$toString()}),"$getChar",l(function(a){return a.$ch}),"$first",q(function(a,b){return b instanceof Dd?b.$getChar()!=a.$ch?0:1:b instanceof Hd?0>=b.$accepts(0,Qt(a.$ch))?0:1:b instanceof
Qc?b.$contains(a.$ch):b instanceof Fd?0:1})],wt,0,J,[],0,0,0,0,["$_init_81",x(xt),"$contains",q(function(a,b){return a.$val$curAlt^a.$this$03.$bits.$get1(b)||a.$val$curAlt^a.$this$03.$inverted^a.$val$cc.$contains(b)?1:0})],yt,0,J,[],0,0,0,0,["$_init_79",fa(zt),"$contains",q(function(a,b){return a.$val$curAlt0^(a.$val$nb.$contains(b)||a.$val$cc0.$contains(b)?1:0)?0:1})],At,0,J,[],0,0,0,0,["$_init_80",z(Bt),"$contains",q(function(a,b){return a.$val$cc1.$contains(b)})],Ct,0,J,[],0,0,0,0,["$_init_81",
x(Dt),"$contains",q(function(a,b){return a.$val$curAlt1^a.$this$06.$bits.$get1(b)||a.$val$curAlt1^a.$this$06.$inverted^a.$val$cc2.$contains(b)?0:1})],Et,0,J,[],0,0,0,0,["$_init_80",z(Ft),"$contains",q(function(a,b){return a.$val$clazz.$contains(b)})],Gt,0,J,[],0,0,0,0,["$_init_82",x(Ht),"$contains",q(function(a,b){return a.$val$clazz0.$contains(b)||a.$val$curAlt2^a.$this$08.$bits.$get1(b)?0:1})],It,0,J,[],0,0,0,0,["$_init_79",fa(Jt),"$contains",q(function(a,b){return a.$val$curAlt3^(a.$val$nb0.$contains(b)||
a.$val$cc3.$contains(b)?1:0)})],Kt,0,J,[],0,0,0,0,["$_init_80",z(Lt),"$contains",q(function(a,b){return a.$val$clazz1.$contains(b)?0:1})],Ve,0,m,[],3,3,0,0,0,CA,0,m,[Ve],3,3,0,0,0,rA,0,m,[CA],0,0,0,0,["$_init_0",l(function(a){})],DA,0,m,[uk],3,3,0,0,0,Ed,0,Gh,[DA],1,3,0,0,["$_init_0",l(function(a){}),"$iterator",l(function(a){var b=new iy;jy(b,a);return b}),"$indexOf0",q(function(a,b){var c=a.$size();var d=0;a:{for(;d<c;){b:{var e=a.$get(d);if(null!==b)if(b.$equals(e))break a;else break b;if(null===
e)break a}d=d+1|0}return-1}return d})],vk,0,m,[],3,3,0,0,0,fp,0,Ed,[vk],1,0,0,0,["$_init_0",l(function(a){})],oA,0,fp,[],0,0,0,0,["$_init_0",l(function(a){})],Mt,"DotSet",11,Ka,[],4,0,0,0,["$_init_71",q(Nt),"$matches",x(function(a,b,c,d){var e=d.$getRightBound();var f=b+1|0;if(f>e)return d.$hitEnd=1,-1;var h=c.$charAt(b);return Fb(h)&&(b=b+2|0,b<=e&&(e=c.$charAt(f),Dj(h,e)))?a.$lt0.$isLineTerminator(cd(h,e))?-1:a.$next.$matches(b,c,d):a.$lt0.$isLineTerminator(h)?-1:a.$next.$matches(f,c,d)}),"$getName",
l(function(a){return g[299]}),"$setNext",q(function(a,b){a.$next=b}),"$getType",l(function(a){return-2147483602}),"$hasConsumed",q(function(a,b){return 1})],Ot,0,J,[],0,0,0,0,["$_init_82",x(Pt),"$contains",q(function(a,b){return a.$val$clazz2.$contains(b)||a.$val$curAlt4^a.$this$011.$bits.$get1(b)?1:0})],qA,0,m,[Ve],0,0,0,0,["$_init_0",l(function(a){}),"$hasNext",l(function(a){return 0}),"$next0",l(function(a){y(Xs())})],Ym,0,m,[dc],0,3,0,W,0,EA,0,m,[uk],3,3,0,0,0,Rc,0,Gh,[EA],1,3,0,0,["$_init_0",
l(function(a){})],gp,0,Rc,[],1,0,0,0,["$_init_0",l(function(a){})],mA,0,gp,[],0,0,0,0,["$_init_0",l(function(a){}),"$size",l(function(a){return 0}),"$iterator",l(function(a){Tc();return pA})],FA,0,m,[],3,3,0,0,0,Ke,0,m,[FA],1,3,0,0,["$_init_0",l(function(a){}),"$size",l(function(a){return a.$entrySet().$size()}),"$containsKey",q(function(a,b){for(a=a.$entrySet().$iterator();a.$hasNext();){var c=a.$next0().$getKey();if(fs(b,c))return 1}return 0}),"$get4",q(function(a,b){for(a=a.$entrySet().$iterator();a.$hasNext();){var c=
a.$next0();if(fs(b,c.$getKey()))return c.$getValue()}return null}),"$toString",l(function(a){var b=H();b.$append11(123);var c=a.$entrySet().$iterator();if(c.$hasNext()){var d=c.$next0();b.$append12(d.$getKey()!==a?d.$getKey():g[300]);b.$append11(61);b.$append12(d.$getValue()!==a?d.$getValue():g[300])}for(;c.$hasNext();)b.$append(g[259]),d=c.$next0(),b.$append12(d.$getKey()!==a?d.$getKey():g[300]),b.$append11(61),b.$append12(d.$getValue()!==a?d.$getValue():g[300]);b.$append11(125);return b.$toString()})],
hp,0,Ke,[],1,0,0,0,["$_init_0",l(function(a){})],nA,0,hp,[],0,0,0,0,["$_init_0",l(function(a){}),"$entrySet",l(function(a){Tc();return lA}),"$size",l(function(a){return 0})],bu,"CICharSet",11,Pa,[],0,0,0,0,["$_init_67",q(du),"$accepts",z(function(a,b,c){return a.$ch0!=c.$charAt(b)&&a.$supplement!=c.$charAt(b)?-1:1}),"$getName",l(function(a){return H().$append(g[301]).$append11(a.$ch0).$toString()})],Fd,"SupplCharSet",11,Pa,[],0,0,0,0,["$_init_3",q(eu),"$accepts",z(function(a,b,c){var d=b+1|0;b=c.$charAt(b);
c=c.$charAt(d);return a.$high==b&&a.$low==c?2:-1}),"$find",x(function(a,b,c,d){var e;if(!(c instanceof Xa))return xg(a,b,c,d);for(e=d.$getRightBound();b<e;){b=c.$indexOf2(a.$high,b);if(0>b)break;b=b+1|0;if(!(b>=e)){var f=c.$charAt(b);if(a.$low==f&&0<=a.$next.$matches(b+1|0,c,d))return b+-1|0;b=b+1|0}}return-1}),"$findBack",fa(function(a,b,c,d,e){if(!(d instanceof Xa))return yg(a,b,c,d,e);a:{for(;;){if(c<b)return-1;c=d.$lastIndexOf1(a.$low,c);c=c+-1|0;if(0>c)break a;if(c<b)break a;if(a.$high==d.$charAt(c)&&
0<=a.$next.$matches(c+2|0,d,e))break;c=c+-1|0}return c}return-1}),"$getName",l(function(a){return H().$append(g[14]).$append11(a.$high).$append11(a.$low).$toString()}),"$getCodePoint",l(function(a){return a.$ch1}),"$first",q(function(a,b){return b instanceof Fd?b.$getCodePoint()!=a.$ch1?0:1:b instanceof Qc?b.$contains(a.$ch1):b instanceof Dd?0:b instanceof Hd?0:1})],ID,0,m,[Uc],1,3,0,0,0,um,0,M,[],0,0,0,0,["$_init_17",z(fu),"$_init_18",x(Or),"$computeValue",l(function(a){var b=a.$category0,c=new LA;
Tj(c,b);a.$containsAllSurrogates0&&c.$lowHighSurrogates.$set(0,2048);c.$mayContainSupplCodepoints=a.$mayContainSupplCodepoints1;return c})],gu,0,Ed,[],0,0,0,0,["$_init_124",q(function(a,b){a.$val$list=b}),"$get",q(function(a,b){return a.$val$list.$get(b)}),"$size",l(function(a){return a.$val$list.$size()})],ai,0,m,[],1,0,0,0,["$_init_0",l(function(a){})],JD,0,m,[],3,3,0,0,0,ip,0,ve,[dc,Zh,qk,zA],1,3,0,0,["$_init_46",x(wj),"$get3",x(function(a,b,c,d){var e;if(0<=c){var f=b.data;var h=f.length;if(c<
h){b=c+d|0;b>h&&y(rc(H().$append(g[302]).$append1(b).$append(g[303]).$append1(h).$toString()));Ud(a)<d&&(h=new MA,ba(h),y(h));0>d&&y(rc(H().$append(g[304]).$append1(d).$append(g[305]).$toString()));var n=a.$position;for(e=0;e<d;)b=c+1|0,h=n+1|0,f[c]=a.$getChar0(n),e=e+1|0,c=b,n=h;a.$position=a.$position+d|0;return a}}f=b.data;y(rc(H().$append(g[306]).$append1(c).$append(g[48]).$append1(f.length).$append(g[307]).$toString()))}),"$position0",q(function(a,b){dr(a,b);return a})],jn,0,ip,[],1,0,0,0,["$_init_46",
x(function(a,b,c,d){wj(a,b,c,d)})],dt,0,jn,[],0,0,0,0,["$_init_45",function(a,b,c,d,e,f){wj(this,b,d,e);this.$start1=a;this.$readOnly=f;this.$array=c},"$getChar0",q(function(a,b){return a.$array.data[b+a.$start1|0]})],ju,"AbstractCharClass$LazyJavaTitleCase$1",11,J,[],0,0,0,0,["$_init_102",q(ku),"$contains",q(function(a,b){W();return 3!=ac(b)?0:1})],lu,"AbstractCharClass$LazyJavaMirrored$1",11,J,[],0,0,0,0,["$_init_114",q(mu),"$contains",q(function(a,b){return 0})],Dh,"Slice",7,m,[],4,3,0,ce,["$_init_35",
q(nu),"$_init_24",x(Aj),"$get2",q(ou),"$size",l(function(a){return a.$len}),"$slice",z(pu),"$toByteArray",l(qu),"$writeTo",q(ru),"$toString",l(function(a){var b;if(!a.$len)return g[312];var c=H();var d=H();for(b=0;b<a.$len;){var e=ou(a,b)&255;var f=he(e|3840).$substring0(1);oc();c.$append(f.$toUpperCase1(gd));c.$append(g[25]);d.$append11(32<=e&&127>=e?e&65535:46);b=b+1|0}c.$setLength(c.$length()-1|0);return H().$append(g[313]).$append1(a.$len).$append(g[314]).$append12(c).$append(g[315]).$append12(d).$append(g[49]).$toString()})],
su,"AbstractCharClass$LazyJavaISOControl$1",11,J,[],0,0,0,0,["$_init_115",q(tu),"$contains",q(function(a,b){W();a:{b:{if(!(0<=b&&31>=b)){if(127>b)break b;if(159<b)break b}a=1;break a}a=0}return a})],GA,0,m,[],3,3,0,0,0]);md([oy,0,m,[GA],0,0,0,0,["$_init_0",l(function(a){})],uu,"UEOLSet",11,va,[],4,0,0,0,["$_init_3",q(vu),"$matches",x(function(a,b,c,d){var e=d.$hasAnchoringBounds()?d.$getRightBound():c.$length();return b>=e?(d.$setConsumed(a.$consCounter0,0),a.$next.$matches(b,c,d)):1==(e-b|0)&&10==
c.$charAt(b)?(d.$setConsumed(a.$consCounter0,1),a.$next.$matches(b+1|0,c,d)):-1}),"$hasConsumed",q(function(a,b){var c=b.$getConsumed(a.$consCounter0)?1:0;b.$setConsumed(a.$consCounter0,-1);return c}),"$getName",l(function(a){return g[316]})],wu,"UCICharSet",11,Pa,[],0,0,0,0,["$_init_67",q(yu),"$accepts",z(function(a,b,c){return a.$ch2!=ae(be(c.$charAt(b)))?-1:1}),"$getName",l(function(a){return H().$append(g[317]).$append11(a.$ch2).$toString()})],KD,0,m,[],3,3,0,0,0,zu,0,m,[Vc],0,3,0,0,["$_init_0",
l(Au),"$setCRC",q(function(a,b){a.$crc=b}),"$put3",q(function(a,b){var c=0;a.$text&&(c=1);a.$fhcrc&&(c|=2);null!==a.$extra&&(c|=4);null!==a.$name5&&(c|=8);null!==a.$comment&&(c|=16);var d=0;1==b.$level?d=4:9==b.$level&&(d=2);Pe(b,-29921);Ja(b,8);Ja(b,c<<24>>24);Ja(b,ka(a.$mtime)<<24>>24);Ja(b,ka(Bb(a.$mtime,8))<<24>>24);Ja(b,ka(Bb(a.$mtime,16))<<24>>24);Ja(b,ka(Bb(a.$mtime,24))<<24>>24);Ja(b,d<<24>>24);Ja(b,a.$os<<24>>24);null!==a.$extra&&(Ja(b,a.$extra.data.length<<24>>24),Ja(b,a.$extra.data.length>>
8<<24>>24),Ph(b,a.$extra,0,a.$extra.data.length));null!==a.$name5&&(Ph(b,a.$name5,0,a.$name5.data.length),Ja(b,0));null!==a.$comment&&(Ph(b,a.$comment,0,a.$comment.data.length),Ja(b,0))})],Bu,"AtomicFSet",11,Tb,[],0,0,0,0,["$_init_3",q(function(a,b){Xc(a,b)}),"$matches",x(function(a,b,c,d){c=a.$getGroupIndex();d.$setConsumed(c,b-d.$getConsumed(c)|0);return a.$index0=b}),"$getIndex",l(function(a){return a.$index0}),"$getName",l(function(a){return g[318]}),"$hasConsumed",q(function(a,b){return 0})],
jp,0,m,[pk],1,3,0,0,0,Hj,"LowSurrogateCharSet",11,Ka,[],0,0,0,0,["$_init_67",q(Du),"$setNext",q(function(a,b){a.$next=b}),"$matches",x(function(a,b,c,d){var e=b+1|0;if(e>d.$getRightBound())return d.$hitEnd=1,-1;var f=c.$charAt(b);return b>d.$getLeftBound()&&(b=c.$charAt(b-1|0),Fb(b))?-1:a.$low0!=f?-1:a.$next.$matches(e,c,d)}),"$find",x(function(a,b,c,d){var e;if(!(c instanceof Xa))return xg(a,b,c,d);var f=d.$getLeftBound();for(e=d.$getRightBound();;){if(b>=e)return-1;var h=c.$indexOf2(a.$low0,b);
if(0>h)return-1;if(h>f&&Fb(c.$charAt(h-1|0)))b=h+1|0;else{var n=a.$next;b=h+1|0;if(0<=n.$matches(b,c,d))break}}return h}),"$findBack",fa(function(a,b,c,d,e){if(!(d instanceof Xa))return yg(a,b,c,d,e);var f=e.$getLeftBound();a:{for(;;){if(c<b)return-1;c=d.$lastIndexOf1(a.$low0,c);if(0>c)break a;if(c<b)break a;if(c>f&&Fb(d.$charAt(c-1|0)))c=c+-2|0;else{if(0<=a.$next.$matches(c+1|0,d,e))break;c=c+-1|0}}return c}return-1}),"$getName",l(function(a){return H().$append(g[14]).$append11(a.$low0).$toString()}),
"$first",q(function(a,b){return b instanceof Dd||b instanceof Hd||b instanceof Qc||b instanceof Fd||b instanceof nk?0:b instanceof Hj?b.$low0!=a.$low0?0:1:1}),"$hasConsumed",q(function(a,b){return 1})],Fu,"AssertionError",15,Ue,[],0,3,0,0,["$_init_2",q(Gu)],function(){Ad.call(this);this.$def=this.$buf1=null;this.$done0=0},0,Ad,[],0,3,0,0,["$_init_58",z(function(a,b,c){Hu(a,b,c,512)}),"$_init_47",x(Hu),"$deflate0",l(function(a){for(var b;b=a.$def.$deflate(a.$buf1),a.$out0.$write0(a.$buf1,0,b),!a.$def.$needsInput(););
}),"$finish",l(function(a){if(!a.$done0){for(a.$def.$finish();!a.$def.$finished();){a.$def.$needsInput()&&a.$def.$setInput(a.$buf1,0,0);var b=a.$def.$deflate(a.$buf1);a.$out0.$write0(a.$buf1,0,b)}a.$done0=1}}),"$write",q(function(a,b){b=di([b<<24>>24]);a.$write0(b,0,1)}),"$write0",x(function(a,b,c,d){a.$done0&&y(gy());var e=b.data.length;c<=e&&0<=d&&0<=c&&(e-c|0)>=d?(a.$def.$needsInput()||y(gy()),a.$def.$setInput(b,c,d),a.$deflate0()):y(bk())})],ag,"CompositeGroupQuantifierSet",11,mc,[],0,0,0,0,["$_init_48",
function(a,b,c,d,e){bg(this,a,b,c,d,e)},"$matches",x(function(a,b,c,d){var e=d.$getEnterCounter(a.$setCounter);if(!a.$innerSet.$hasConsumed(d)||e>=a.$quantifier.$max1())return a.$next.$matches(b,c,d);var f=a.$setCounter;e=e+1|0;d.$setEnterCounter(f,e);f=a.$innerSet.$matches(b,c,d);if(0<=f)return d.$setEnterCounter(a.$setCounter,0),f;f=a.$setCounter;e=e+-1|0;d.$setEnterCounter(f,e);if(e>=a.$quantifier.$min2())return a.$next.$matches(b,c,d);d.$setEnterCounter(a.$setCounter,0);return-1}),"$getName",
l(function(a){return a.$quantifier.$toString()})],Wv,"RelCompositeGroupQuantifierSet",11,ag,[],0,0,0,0,["$_init_48",function(a,b,c,d,e){bg(this,a,b,c,d,e)},"$matches",x(function(a,b,c,d){var e=d.$getEnterCounter(a.$setCounter);if(!a.$innerSet.$hasConsumed(d))return a.$next.$matches(b,c,d);if(e>=a.$quantifier.$max1())return d.$setEnterCounter(a.$setCounter,0),a.$next.$matches(b,c,d);if(!(e<a.$quantifier.$min2())){var f=a.$next.$matches(b,c,d);if(0<=f)return d.$setEnterCounter(a.$setCounter,0),f}d.$setEnterCounter(a.$setCounter,
e+1|0);return f=a.$innerSet.$matches(b,c,d)})],Iu,0,Ed,[Vc,cc,vk],0,3,0,0,["$_init_0",l(Ju),"$_init_3",q(Ku),"$ensureCapacity",q(function(a,b){a.$array0.data.length<b&&(b=1073741823<=a.$array0.data.length?2147483647:pb(b,pb(2*a.$array0.data.length|0,5)),a.$array0=tt(a.$array0,b))}),"$get",q(function(a,b){0<=b&&b<a.$size0||y(Sb());return a.$array0.data[b]}),"$size",l(function(a){return a.$size0}),"$add2",q(function(a,b){a.$ensureCapacity(a.$size0+1|0);var c=a.$array0.data;var d=a.$size0;a.$size0=d+
1|0;c[d]=b;a.$modCount=a.$modCount+1|0;return 1}),"$add1",z(function(a,b,c){var d;0<=b&&b<=a.$size0||y(Sb());a.$ensureCapacity(a.$size0+1|0);for(d=a.$size0;d>b;)a.$array0.data[d]=a.$array0.data[d-1|0],d=d+-1|0;a.$array0.data[b]=c;a.$size0=a.$size0+1|0;a.$modCount=a.$modCount+1|0}),"$remove",q(function(a,b){var c;0<=b&&b<a.$size0||y(Sb());var d=a.$array0.data[b];for(a.$size0=a.$size0-1|0;b<a.$size0;){var e=c=a.$array0.data;var f=b+1|0;c[b]=e[f];b=f}a.$array0.data[a.$size0]=null;a.$modCount=a.$modCount+
1|0;return d})],Lu,"IllegalMonitorStateException",15,Ha,[],0,3,0,0,["$_init_0",l(function(a){ba(a)})],vh,"EarsStateType",7,la,[],12,3,0,tb,0,Me,"CompositeQuantifierSet",11,kc,[],0,0,0,0,["$_init_70",fa(cg),"$matches",x(function(a,b,c,d){var e;var f=a.$quantifier0.$min2();var h=a.$quantifier0.$max1();for(e=0;;){if(e>=f){a:for(;e<h;){if((b+a.$leaf.$charCount0()|0)>d.$getRightBound())break a;var n=a.$leaf.$accepts(b,c);if(1>n)break a;b=b+n|0;e=e+1|0}for(;;){if(e<f)return-1;n=a.$next.$matches(b,c,d);
if(0<=n)break;b=b-a.$leaf.$charCount0()|0;e=e+-1|0}return n}if((b+a.$leaf.$charCount0()|0)>d.$getRightBound()){d.$hitEnd=1;break}n=a.$leaf.$accepts(b,c);if(1>n)break;b=b+n|0;e=e+1|0}return-1}),"$getName",l(function(a){return a.$quantifier0.$toString()})],LD,0,m,[],0,0,0,0,0,Qc,"SupplRangeSet",11,Ka,[],0,0,0,0,["$_init_73",q(Jj),"$matches",x(function(a,b,c,d){var e=d.$getRightBound();if(b<e){var f=b+1|0;b=c.$charAt(b);if(a.$contains(b)){var h=a.$next.$matches(f,c,d);if(0<h)return h}if(f<e&&(e=f+1|
0,f=c.$charAt(f),Dj(b,f)&&a.$contains(cd(b,f))))return a.$next.$matches(e,c,d)}return-1}),"$getName",l(function(a){return H().$append(g[24]).$append(a.$alt2?g[26]:g[25]).$append(a.$chars0.$toString()).$toString()}),"$contains",q(function(a,b){return a.$chars0.$contains(b)}),"$first",q(function(a,b){return b instanceof Fd?Hl(a.$chars0,b.$getCodePoint()):b instanceof Dd?Hl(a.$chars0,b.$getChar()):b instanceof Qc?Pi(a.$chars0,b.$chars0):b instanceof Hd?Pi(a.$chars0,b.$getChars0()):1}),"$getChars0",l(function(a){return a.$chars0}),
"$setNext",q(function(a,b){a.$next=b}),"$hasConsumed",q(function(a,b){return 1})],Vv,"RelAltGroupQuantifierSet",11,fg,[],0,0,0,0,["$_init_10",x(function(a,b,c,d){xb(a,b,c,d)}),"$matches",x(function(a,b,c,d){if(!a.$innerSet.$hasConsumed(d))return a.$next.$matches(b,c,d);var e=a.$next.$matches(b,c,d);0>e&&(e=a.$innerSet.$matches(b,c,d));return e})],Xa,"String",15,m,[cc,dc,qk],0,3,0,Ne,["$_init_25",q(Zm),"$_init_13",x(nn),"$_init_50",x(Su),"$charAt",q(function(a,b){if(0<=b&&b<a.$characters.data.length)return a.$characters.data[b];
y(ti())}),"$length",l(function(a){return a.$characters.data.length}),"$isEmpty",l(function(a){return a.$characters.data.length?0:1}),"$startsWith1",z(function(a,b,c){var d;if((c+b.$length()|0)>a.$length())return 0;for(d=0;d<b.$length();){var e=b.$charAt(d);var f=c+1|0;if(e!=a.$charAt(c))return 0;d=d+1|0;c=f}return 1}),"$startsWith0",q(function(a,b){return a===b?1:a.$startsWith1(b,0)}),"$indexOf2",z(function(a,b,c){c=pb(0,c);if(65536>b){for(b&=65535;;){if(c>=a.$characters.data.length)return-1;if(a.$characters.data[c]==
b)break;c=c+1|0}return c}var d=Wg(b);for(b=Xg(b);;){if(c>=(a.$characters.data.length-1|0))return-1;if(a.$characters.data[c]==d&&a.$characters.data[c+1|0]==b)break;c=c+1|0}return c}),"$indexOf3",q(function(a,b){return a.$indexOf2(b,0)}),"$lastIndexOf1",z(function(a,b,c){var d;c=Sa(c,a.$length()-1|0);if(65536>b){for(d=b&65535;;){if(0>c)return-1;if(a.$characters.data[c]==d)break;c=c+-1|0}return c}d=Wg(b);for(b=Xg(b);;){if(1>c)return-1;if(a.$characters.data[c]==b){var e=a.$characters.data;var f=c-1|0;
if(e[f]==d)break}c=c+-1|0}return f}),"$indexOf1",z(function(a,b,c){var d;c=pb(0,c);var e=a.$length()-b.$length()|0;a:for(;;){if(c>e)return-1;for(d=0;;){if(d>=b.$length())break a;if(a.$charAt(c+d|0)!=b.$charAt(d))break;d=d+1|0}c=c+1|0}return c}),"$lastIndexOf0",z(function(a,b,c){var d;c=Sa(c,a.$length()-b.$length()|0);a:for(;;){if(0>c)return-1;for(d=0;;){if(d>=b.$length())break a;if(a.$charAt(c+d|0)!=b.$charAt(d))break;d=d+1|0}c=c+-1|0}return c}),"$substring",z(function(a,b,c){b>c&&y(Sb());return Yg(a.$characters,
b,c-b|0)}),"$substring0",q(function(a,b){return a.$substring(b,a.$length())}),"$subSequence",z(function(a,b,c){return a.$substring(b,c)}),"$replace",z(function(a,b,c){var d;var e=H();var f=a.$length()-b.$length()|0;for(d=0;d<=f;){var h=0;a:{for(;;){if(h>=b.$length()){e.$append12(c);d=d+(b.$length()-1|0)|0;break a}if(a.$charAt(d+h|0)!=b.$charAt(h))break;h=h+1|0}e.$append11(a.$charAt(d))}d=d+1|0}e.$append12(a.$substring0(d));return e.$toString()}),"$trim",l(function(a){var b=0;var c=a.$length()-1|0;
a:for(;b<=c;){if(32<a.$charAt(b))break a;b=b+1|0}for(;b<=c&&32>=a.$charAt(c);)c=c+-1|0;return a.$substring(b,c+1|0)}),"$toString",l(function(a){return a}),"$toCharArray",l(function(a){var b;var c=ob(a.$characters.data.length);for(b=0;;){var d=c.data;if(b>=d.length)break;d[b]=a.$characters.data[b];b=b+1|0}return c}),"$equals",q(function(a,b){var c;if(a===b)return 1;if(!(b instanceof Xa)||b.$length()!=a.$length())return 0;for(c=0;c<b.$length();){if(a.$charAt(c)!=b.$charAt(c))return 0;c=c+1|0}return 1}),
"$hashCode0",l(function(a){var b;a:if(!a.$hashCode1){var c=a.$characters.data;var d=c.length;for(b=0;;){if(b>=d)break a;var e=c[b];a.$hashCode1=(31*a.$hashCode1|0)+e|0;b=b+1|0}}return a.$hashCode1}),"$toLowerCase2",l(function(a){var b,c;if(a.$isEmpty())return a;var d=ma(a.$characters.data.length);for(c=b=0;c<a.$characters.data.length;){a:{if(c!=(a.$characters.data.length-1|0)&&Fb(a.$characters.data[c])){var e=a.$characters.data;var f=c+1|0;e=e[f];if($b(e)){e=d.data;var h=b+1|0;e[b]=Zf(cd(a.$characters.data[c],
a.$characters.data[f]));c=f;break a}}e=d.data;h=b+1|0;e[b]=ae(a.$characters.data[c])}c=c+1|0;b=h}return Ru(d,0,b)}),"$toLowerCase",q(function(a,b){return a.$toLowerCase2()}),"$toUpperCase2",l(function(a){var b,c;if(a.$isEmpty())return a;var d=ma(a.$characters.data.length);for(c=b=0;c<a.$characters.data.length;){a:{if(c!=(a.$characters.data.length-1|0)&&Fb(a.$characters.data[c])){var e=a.$characters.data;var f=c+1|0;e=e[f];if($b(e)){e=d.data;var h=b+1|0;e[b]=$f(cd(a.$characters.data[c],a.$characters.data[f]));
c=f;break a}}e=d.data;h=b+1|0;e[b]=be(a.$characters.data[c])}c=c+1|0;b=h}return Ru(d,0,b)}),"$toUpperCase1",q(function(a,b){return a.$toUpperCase2()})],on,0,le,[],0,3,0,Kj,["$write",q(function(a,b){tD(b)})],We,0,m,[Uc],3,3,0,0,0,HA,0,m,[We],3,3,0,0,0,pn,0,bp,[],1,0,0,0,["$_init_46",x(function(a,b,c,d){oj(a,b,c,d)}),"$get0",q(function(a,b){if(0<=b&&b<a.$limit)return a.$getElement(b);y(rc(H().$append(g[326]).$append1(b).$append(g[48]).$append1(a.$limit).$append(g[307]).$toString()))}),"$put4",z(function(a,
b,c){a.$isReadOnly()&&y(Tr());if(0<=b&&b<a.$limit)return a.$putElement(b,c),a;y(rc(H().$append(g[326]).$append1(b).$append(g[48]).$append1(a.$limit).$append(g[307]).$toString()))}),"$isReadOnly",l(function(a){return a.$readOnly0()})],Uu,0,pn,[],0,0,0,0,["$_init_26",function(a,b,c,d,e,f){oj(this,b,d,e);this.$start2=a;this.$readOnly1=f;this.$array1=c},"$getElement",q(function(a,b){return a.$array1.data[b+a.$start2|0]}),"$putElement",z(function(a,b,c){a.$array1.data[b+a.$start2|0]=c}),"$readOnly0",l(function(a){return a.$readOnly1})],
qn,0,Cm,[],1,3,0,0,["$_init_51",x(Vu),"$encodeLoop",z(function(a,b,c){var d,e;var f=a.$inArray;var h=d=0;var n=a.$outArray;a:for(;;){if((d+32|0)>h&&we(b)){for(e=d;e<h;){var k=f.data;k[e-d|0]=k[e];e=e+1|0}k=f.data;e=h-d|0;h=Sa(Ud(b)+e|0,k.length);b.$get3(f,e,h-e|0);d=0}if(!we(c)){!we(b)&&d>=h?(Yb(),k=Tf):(Yb(),k=Ie);break a}k=n.data;k=Sa(Ud(c),k.length);e=b;var p=c,u=new Ep;Fp(u,e,p);e=u;k=a.$arrayEncode(f,d,h,n,0,k,e);d=e.$inPosition;e=e.$outPosition;null===k&&(!we(b)&&d>=h?(Yb(),k=Tf):!we(c)&&d>=
h&&(Yb(),k=Ie));c.$put2(n,0,e);if(null!==k)break}b.$position0(b.$position-(h-d|0)|0);return k})],IA,0,qn,[],0,3,0,0,["$_init_55",q(Wu),"$arrayEncode",function(a,b,c,d,e,f,h){var n=b;b=null;a:{for(;n<c;){if(e>=f){var k=n;break a}var p=a.data;k=n+1|0;var u=p[n];if(128>u){p=d.data;var w=e+1|0;p[e]=u<<24>>24}else if(2048>u){if((e+2|0)>f){k=k+-1|0;if(h.$hasMoreOutput(2))break a;Yb();b=Ie;break a}p=d.data;n=e+1|0;p[e]=(192|u>>6)<<24>>24;w=n+1|0;p[n]=(128|u&63)<<24>>24}else if(Rt(u)){if(!Fb(u)){b=Em(1);
break a}if(k>=c){if(h.$hasMoreInput())break a;Yb();b=Tf;break a}n=k+1|0;k=p[k];if(!$b(k)){k=n+-2|0;b=Em(1);break a}if((e+4|0)>f){k=n+-2|0;if(h.$hasMoreOutput(4))break a;Yb();b=Ie;break a}p=d.data;u=cd(u,k);k=e+1|0;p[e]=(240|u>>18)<<24>>24;w=k+1|0;p[k]=(128|u>>12&63)<<24>>24;k=w+1|0;p[w]=(128|u>>6&63)<<24>>24;w=k+1|0;p[k]=(128|u&63)<<24>>24;k=n}else{if((e+3|0)>f){k=k+-1|0;if(h.$hasMoreOutput(3))break a;Yb();b=Ie;break a}p=d.data;w=e+1|0;p[e]=(224|u>>12)<<24>>24;n=w+1|0;p[w]=(128|u>>6&63)<<24>>24;w=
n+1|0;p[n]=(128|u&63)<<24>>24}n=k;e=w}k=n}h.$setInPosition(k);h.$setOutPosition(e);return b}],pq,"FSet$PossessiveFSet",11,va,[],0,0,0,0,["$_init_0",l(function(a){ta(a)}),"$matches",x(function(a,b,c,d){return b}),"$getName",l(function(a){return g[327]}),"$hasConsumed",q(function(a,b){return 0})],Kh,0,m,[Zh,sk,Zo],1,3,0,0,["$_init_0",l(Xu),"$_init_2",q(Yu)],Zu,0,Kh,[],0,3,0,0,["$_init_0",l($u),"$flush",l(function(a){}),"$toString",l(function(a){return a.$buf2.$toString()}),"$write6",x(function(a,b,
c,d){if(0<=c){var e=b.data.length;if(c<=e&&0<=d&&d<=(e-c|0)){if(!d)return;a.$buf2.$append8(b,c,d);return}}y(Sb())})],rn,0,m,[],128,3,0,0,["$_init_0",l(av),"$_init_53",q(function(a,b){a.$adler=b}),"$flush_pending",l(function(a){var b=a.$dstate.$pending;b>a.$avail_out&&(b=a.$avail_out);if(b){a.$dstate.$pending_buf.data.length>a.$dstate.$pending_out&&a.$next_out.data.length>a.$next_out_index&&a.$dstate.$pending_buf.data.length>=(a.$dstate.$pending_out+b|0)&&a.$next_out.data.length>=(a.$next_out_index+
b|0);Pc(a.$dstate.$pending_buf,a.$dstate.$pending_out,a.$next_out,a.$next_out_index,b);a.$next_out_index=a.$next_out_index+b|0;var c=a.$dstate;c.$pending_out=c.$pending_out+b|0;a.$total_out=qa(a.$total_out,F(b));a.$avail_out=a.$avail_out-b|0;c=a.$dstate;c.$pending=c.$pending-b|0;a.$dstate.$pending||(a.$dstate.$pending_out=0)}}),"$read_buf",x(function(a,b,c,d){var e=a.$avail_in;e<=d&&(d=e);if(!d)return 0;a.$avail_in=a.$avail_in-d|0;a.$dstate.$wrap3&&a.$adler.$update0(a.$next_in,a.$next_in_index,d);
Pc(a.$next_in,a.$next_in_index,b,c,d);a.$next_in_index=a.$next_in_index+d|0;a.$total_in=qa(a.$total_in,F(d));return d}),"$setOutput",x(function(a,b,c,d){a.$next_out=b;a.$next_out_index=c;a.$avail_out=d}),"$setInput0",fa(function(a,b,c,d,e){0>=d&&e&&null!==a.$next_in||(0<a.$avail_in&&e?(e=$a(a.$avail_in+d|0),Pc(a.$next_in,a.$next_in_index,e,0,a.$avail_in),Pc(b,c,e,a.$avail_in,d),a.$next_in=e,a.$next_in_index=0,a.$avail_in=a.$avail_in+d|0):(a.$next_in=b,a.$next_in_index=c,a.$avail_in=d))})],MD,0,m,
[],0,0,0,0,0,Tv,"PosCompositeGroupQuantifierSet",11,ag,[],0,0,0,0,["$_init_48",function(a,b,c,d,e){bg(this,a,b,c,d,e);Pd();b.$setNext(kf)},"$matches",x(function(a,b,c,d){var e=0;var f=a.$quantifier.$max1();a:for(;;){var h=a.$innerSet.$matches(b,c,d);if(h<=b)break a;if(e>=f)break;e=e+1|0;b=h}return 0>h&&e<a.$quantifier.$min2()?-1:a.$next.$matches(b,c,d)})],sn,0,Hm,[],0,3,0,vj,["$newEncoder",l(function(a){var b=new IA;Wu(b,a);return b})],JA,0,m,[We],3,3,0,0,0,dv,"MultiLineEOLSet",11,va,[],0,0,0,0,["$_init_3",
q(ev),"$matches",x(function(a,b,c,d){var e=d.$hasAnchoringBounds()?d.$getLeftBound()-b|0:c.$length()-b|0;if(!e)return d.$setConsumed(a.$consCounter1,0),a.$next.$matches(b,c,d);if(2>e){e=c.$charAt(b);var f=97}else e=c.$charAt(b),f=c.$charAt(b+1|0);switch(e){case 10:case 133:case 8232:case 8233:return d.$setConsumed(a.$consCounter1,0),a.$next.$matches(b,c,d);case 13:if(10!=f)return d.$setConsumed(a.$consCounter1,0),a.$next.$matches(b,c,d);d.$setConsumed(a.$consCounter1,0);return a.$next.$matches(b,
c,d)}return-1}),"$hasConsumed",q(function(a,b){var c=b.$getConsumed(a.$consCounter1)?1:0;b.$setConsumed(a.$consCounter1,-1);return c}),"$getName",l(function(a){return g[329]})],bx,"ClassNotFoundException",15,$o,[],0,3,0,0,["$_init_0",l(function(a){ba(a)})],fv,0,m,[],0,3,0,gv,0,hv,"AbstractCharClass$LazyJavaDigit$1",11,J,[],0,0,0,0,["$_init_23",q(iv),"$contains",q(function(a,b){W();return 9!=ac(b)?0:1})],Lh,0,m,[],0,0,0,0,["$_init_100",q(Mh),"$hasNext",l(function(a){if(null!==a.$futureEntry)return 1;
for(;a.$position3<a.$associatedMap.$elementData.data.length;){if(null!==a.$associatedMap.$elementData.data[a.$position3])return 1;a.$position3=a.$position3+1|0}return 0}),"$checkConcurrentMod",l(jv),"$makeNext",l(tn)],ND,0,m,[],0,0,0,0,0,un,"NullPointerException",15,Ha,[],0,3,0,0,["$_init_",q(function(a,b){Qa(a,b)}),"$_init_0",l(function(a){ba(a)})],rv,"AbstractCharClass$LazyJavaSpaceChar$1",11,J,[],0,0,0,0,["$_init_29",q(sv),"$contains",q(function(a,b){return $t(b)})],xp,0,m,[],0,0,0,0,["$_init_0",
l(yp)],OD,0,m,[],4,3,0,0,0,wh,"EarsRenderDelegate$QuadGrow",6,la,[],12,3,0,aa,0,Hr,0,M,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",l(function(a){var b=new jr;kr(b,a);b.$mayContainSupplCodepoints=1;return b})],vn,"PatternSyntaxException",11,zd,[],0,3,0,0,["$_init_63",x(wn),"$getMessage",l(function(a){var b=g[14];if(1<=a.$index1){b=ob(a.$index1);var c=0,d=b.data.length;for(c>d&&y(xd());c<d;){var e=b.data;var f=c+1|0;e[c]=32;c=f}b=Xe(b)}return H().$append(a.$desc).$append(null!==a.$pattern&&
a.$pattern.$length()?H().$append1(a.$index1).$append(g[259]).$append(a.$pattern).$append(g[259]).$append(b).$toString():g[14]).$toString()})],xr,0,M,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",l(function(a){var b=new Yx;Zx(b,a);b.$lowHighSurrogates.$set(0,2048);b.$mayContainSupplCodepoints=1;return b})],vv,0,m,[cc],4,3,0,0,["$matcher",q(function(a,b){return ix(a,b)}),"$pattern0",l(Mj),"$groupCount0",l(function(a){return a.$globalGroupIndex}),"$compCount0",l(tw),"$consCount0",l(uw)]]);
md([Rv,"PosAltGroupQuantifierSet",11,fg,[],0,0,0,0,["$_init_10",x(Sv),"$matches",x(function(a,b,c,d){var e=a.$innerSet.$matches(b,c,d);0>=e&&(e=b);return a.$next.$matches(e,c,d)}),"$setNext",q(function(a,b){a.$next=b})],vw,0,Rc,[],0,0,0,0,["$_init_125",q(function(a,b){a.$val$c=b}),"$size",l(function(a){return a.$val$c.$size()}),"$iterator",l(function(a){a=a.$val$c.$iterator();Tc();Tc();var b=new ww;b.$val$c0=a;return b})],ww,0,m,[Ve],0,0,0,0,["$_init_126",q(function(a,b){a.$val$c0=b}),"$hasNext",
l(function(a){return a.$val$c0.$hasNext()}),"$next3",l(function(a){a=a.$val$c0.$next0();var b=new My;Oy(b,a);return b}),"$next0",l(function(a){return a.$next3()})],KA,"BufferOverflowException",12,Ha,[],0,3,0,0,["$_init_0",l(function(a){ba(a)})],xw,"Collections$13",10,Ke,[],0,0,0,0,["$_init_112",q(function(a,b){a.$val$m=b}),"$entrySet",l(function(a){a=a.$val$m.$entrySet();Tc();Tc();var b=new vw;b.$val$c=a;return b})],xh,"EarsRenderDelegate$TexRotation",6,la,[],12,3,0,V,0,Er,0,M,[],0,0,0,0,["$_init_0",
l(function(a){}),"$computeValue",l(function(a){var b=new Gx;Hx(b,a);b.$mayContainSupplCodepoints=1;return b})],en,"UnicodeHelper$Range",20,m,[],0,3,0,0,["$_init_28",x(zw)],hu,0,ai,[],0,0,0,0,["$_init_0",l(function(a){}),"$isLineTerminator",q(function(a,b){return 10!=b&&13!=b&&133!=b&&8233!=(b|1)?0:1}),"$isAfterLineTerminator",z(function(a,b,c){a:{b:{if(10!=b&&133!=b&&8233!=(b|1)){if(13!=b)break b;if(10==c)break b}a=1;break a}a=0}return a})],iu,0,ai,[],0,0,0,0,["$_init_0",l(function(a){}),"$isLineTerminator",
q(function(a,b){return 10!=b?0:1}),"$isAfterLineTerminator",z(function(a,b,c){return 10!=b?0:1})],PD,0,Yh,[],0,3,0,0,0,Ir,0,M,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",l(function(a){var b=new ds;es(b,a);b.$mayContainSupplCodepoints=1;return b})],kp,0,m,[ep],0,3,0,0,0,Tt,0,m,[],0,3,0,0,["$_init_25",q(function(a,b){a.$characters0=b})],Hd,"RangeSet",11,Pa,[],0,0,0,0,["$_init_73",q(Aw),"$accepts",z(function(a,b,c){return a.$chars1.$contains(c.$charAt(b))?1:-1}),"$getName",l(function(a){return H().$append(g[24]).$append(a.$alt3?
g[26]:g[25]).$append(a.$chars1.$toString()).$toString()}),"$first",q(function(a,b){return b instanceof Dd?Hl(a.$chars1,b.$getChar()):b instanceof Hd?Pi(a.$chars1,b.$chars1):b instanceof Qc?Pi(a.$chars1,b.$getChars0()):b instanceof Fd?0:1}),"$getChars0",l(function(a){return a.$chars1})],Sj,"UnicodeCategory",11,J,[],0,0,0,0,["$_init_3",q(Tj),"$contains",q(function(a,b){return a.$alt0^(a.$category1!=Fj(b&65535)?0:1)})],LA,"UnicodeCategoryScope",11,Sj,[],0,0,0,0,["$_init_3",q(function(a,b){Tj(a,b)}),
"$contains",q(function(a,b){return a.$alt0^(a.$category1>>Fj(b&65535)&1?1:0)})],Nj,"CharClass",11,J,[],0,0,0,0,["$_init_0",l(Bw),"$_init_64",z(xn),"$_init_72",x(nw),"$add",q(function(a,b){a:if(a.$ci){b:{if(!(97<=b&&122>=b)){if(65>b)break b;if(90<b)break b}if(a.$inverted){a.$bits.$clear0(Ih(b&65535));break a}a.$bits.$set0(Ih(b&65535));break a}a.$uci&&128<b&&(a.$hasUCI0=1,b=Zf($f(b)))}if(56319>=b&&55296<=b||57343>=b&&56320<=b)a.$invertedSurrogates?a.$lowHighSurrogates.$clear0(b-55296|0):a.$lowHighSurrogates.$set0(b-
55296|0);a.$inverted?a.$bits.$clear0(b):a.$bits.$set0(b);!a.$mayContainSupplCodepoints&&$m(b)&&(a.$mayContainSupplCodepoints=1);return a}),"$add3",q(function(a,b){!a.$mayContainSupplCodepoints&&b.$mayContainSupplCodepoints&&(a.$mayContainSupplCodepoints=1);a.$invertedSurrogates?b.$altSurrogates?a.$lowHighSurrogates.$and0(b.$getLowHighSurrogates()):a.$lowHighSurrogates.$andNot(b.$getLowHighSurrogates()):b.$altSurrogates?(a.$lowHighSurrogates.$xor(b.$getLowHighSurrogates()),a.$lowHighSurrogates.$and0(b.$getLowHighSurrogates()),
a.$altSurrogates=a.$altSurrogates?0:1,a.$invertedSurrogates=1):a.$lowHighSurrogates.$or0(b.$getLowHighSurrogates());if(a.$hideBits||null===b.$getBits()){var c=a.$alt0;if(null!==a.$nonBitSet){var d=a.$nonBitSet;if(c){var e=new yt;zt(e,a,c,d,b);a.$nonBitSet=e}else e=new It,Jt(e,a,c,d,b),a.$nonBitSet=e}else c&&!a.$inverted&&a.$bits.$isEmpty()?(c=new At,Bt(c,a,b),a.$nonBitSet=c):c?(d=new Ct,Dt(d,a,c,b),a.$nonBitSet=d):(d=new wt,xt(d,a,c,b),a.$nonBitSet=d),a.$hideBits=1}else a.$inverted?b.$isNegative()?
a.$bits.$and0(b.$getBits()):a.$bits.$andNot(b.$getBits()):b.$isNegative()?(a.$bits.$xor(b.$getBits()),a.$bits.$and0(b.$getBits()),a.$alt0=a.$alt0?0:1,a.$inverted=1):a.$bits.$or0(b.$getBits());return a}),"$add0",z(function(a,b,c){b>c&&y(xd());a:{b:{if(!a.$ci){if(55296>c)break b;if(57343<b)break b}for(;;){if(b>=(c+1|0))break a;a.$add(b);b=b+1|0}}a.$inverted?a.$bits.$clear1(b,c+1|0):a.$bits.$set(b,c+1|0)}return a}),"$union",q(function(a,b){!a.$mayContainSupplCodepoints&&b.$mayContainSupplCodepoints&&
(a.$mayContainSupplCodepoints=1);b.$hasUCI()&&(a.$hasUCI0=1);a.$altSurrogates^b.$altSurrogates?a.$altSurrogates?a.$lowHighSurrogates.$andNot(b.$getLowHighSurrogates()):(a.$lowHighSurrogates.$xor(b.$getLowHighSurrogates()),a.$lowHighSurrogates.$and0(b.$getLowHighSurrogates()),a.$altSurrogates=1):a.$altSurrogates?a.$lowHighSurrogates.$and0(b.$getLowHighSurrogates()):a.$lowHighSurrogates.$or0(b.$getLowHighSurrogates());if(a.$hideBits||null===b.$getBits()){var c=a.$alt0;if(null!==a.$nonBitSet){var d=
a.$nonBitSet;if(c){var e=new Qx;Rx(e,a,c,d,b);a.$nonBitSet=e}else e=new Ox,Px(e,a,c,d,b),a.$nonBitSet=e}else!a.$inverted&&a.$bits.$isEmpty()?c?(c=new Kt,Lt(c,a,b),a.$nonBitSet=c):(c=new Et,Ft(c,a,b),a.$nonBitSet=c):c?(d=new Gt,Ht(d,a,b,c),a.$nonBitSet=d):(d=new Ot,Pt(d,a,b,c),a.$nonBitSet=d),a.$hideBits=1}else a.$alt0^b.$isNegative()?a.$alt0?a.$bits.$andNot(b.$getBits()):(a.$bits.$xor(b.$getBits()),a.$bits.$and0(b.$getBits()),a.$alt0=1):a.$alt0?a.$bits.$and0(b.$getBits()):a.$bits.$or0(b.$getBits())}),
"$intersection",q(function(a,b){!a.$mayContainSupplCodepoints&&b.$mayContainSupplCodepoints&&(a.$mayContainSupplCodepoints=1);b.$hasUCI()&&(a.$hasUCI0=1);a.$altSurrogates^b.$altSurrogates?a.$altSurrogates?(a.$lowHighSurrogates.$xor(b.$getLowHighSurrogates()),a.$lowHighSurrogates.$and0(b.$getLowHighSurrogates()),a.$altSurrogates=0):a.$lowHighSurrogates.$andNot(b.$getLowHighSurrogates()):a.$altSurrogates?a.$lowHighSurrogates.$or0(b.$getLowHighSurrogates()):a.$lowHighSurrogates.$and0(b.$getLowHighSurrogates());
if(a.$hideBits||null===b.$getBits()){var c=a.$alt0;if(null!==a.$nonBitSet){var d=a.$nonBitSet;if(c){var e=new Ux;Vx(e,a,c,d,b);a.$nonBitSet=e}else e=new Sx,Tx(e,a,c,d,b),a.$nonBitSet=e}else!a.$inverted&&a.$bits.$isEmpty()?c?(c=new Mx,Nx(c,a,b),a.$nonBitSet=c):(c=new Kx,Lx(c,a,b),a.$nonBitSet=c):c?(d=new $x,ay(d,a,b,c),a.$nonBitSet=d):(d=new Wx,Xx(d,a,b,c),a.$nonBitSet=d),a.$hideBits=1}else a.$alt0^b.$isNegative()?a.$alt0?(a.$bits.$xor(b.$getBits()),a.$bits.$and0(b.$getBits()),a.$alt0=0):a.$bits.$andNot(b.$getBits()):
a.$alt0?a.$bits.$or0(b.$getBits()):a.$bits.$and0(b.$getBits())}),"$contains",q(function(a,b){return null!==a.$nonBitSet?a.$alt0^a.$nonBitSet.$contains(b):a.$alt0^a.$bits.$get1(b)}),"$getBits",l(function(a){return a.$hideBits?null:a.$bits}),"$getLowHighSurrogates",l(function(a){return a.$lowHighSurrogates}),"$getInstance",l(function(a){if(null!==a.$nonBitSet)return a;var b=a.$getBits();var c=new Ix;Jx(c,a,b);return c.$setNegative(a.$isNegative())}),"$toString",l(function(a){var b;var c=H();for(b=a.$bits.$nextSetBit(0);0<=
b;)c.$append10(Mf(b)),c.$append11(124),b=a.$bits.$nextSetBit(b+1|0);0<c.$length()&&c.$deleteCharAt(c.$length()-1|0);return c.$toString()}),"$hasUCI",l(function(a){return a.$hasUCI0})],lp,0,m,[],3,0,0,0,0,MA,"BufferUnderflowException",12,Ha,[],0,3,0,0,["$_init_0",l(function(a){ba(a)})],Sp,0,m,[],0,3,0,0,["$_init_0",l(function(a){})],Iv,"UCIDecomposedCharSet",11,Ee,[],0,0,0,0,["$_init_20",z(function(a,b,c){Lf(a,b,c)})],Cw,0,sh,[],0,3,0,0,["$_init_31",q(Dw),"$readBit",l(function(a){if(0<=a.$index2)return a.$index2=
a.$index2-1|0,a.$data2>>(a.$index2+1|0)&1;a.$data2=a.$in0.$read0();0>a.$data2&&y(th());a.$index2=6;return a.$data2>>7&1}),"$readBoolean",l(function(a){return 1!=a.$readBit()?0:1}),"$readL",q(function(a,b){var c;0>b&&y(hc(H().$append(g[344]).$append1(b).$append(g[307]).$toString()));if(!b)return ia;64<b&&y(hc(H().$append(g[345]).$append1(b).$append(g[346]).$toString()));var d=ia;for(c=0;c<b;){var e=a.$readBit();d=yc(d,1);d=Ug(d,F(e));c=c+1|0}return d}),"$read4",q(function(a,b){if(32>=b)return ka(a.$readL(b));
y(hc(H().$append(g[345]).$append1(b).$append(g[347]).$toString()))}),"$readSAMUnit",q(function(a,b){var c=a.$readBoolean();a=a.$read4(b)/((1<<b)-1|0);c&&(a=-a);return a}),"$readUnit",q(function(a,b){return a.$read4(b)/((1<<b)-1|0)}),"$close",l(function(a){a.$in0.$close()})],Cn,0,m,[Vc],4,3,0,ed,["$_init_96",q(Ew),"$lm_init",l(Fw),"$tr_init",l(Gw),"$init_block",l(En),"$pqdownheap",z(si),"$scan_tree",z(Fn),"$build_bl_tree",l(Lw),"$send_all_trees",x(Mw),"$send_tree",z(Gn),"$put_byte0",x(Ph),"$put_byte",
q(Ja),"$put_short",q(Pe),"$putShortMSB",q(hg),"$send_code",z(Ac),"$send_bits",z(Hb),"$_tr_align",l(Nw),"$_tr_tally",z(ig),"$compress_block",z(In),"$set_data_type",l(Ow),"$bi_flush",l(Hn),"$bi_windup",l(Jn),"$copy_block",x(Pw),"$flush_block_only",q(Id),"$deflate_stored",q(Rw),"$_tr_stored_block",x(Kn),"$_tr_flush_block",x(Qw),"$fill_window",l(Uj),"$deflate_fast",q(Sw),"$deflate_slow",q(Tw),"$longest_match",q(Mn),"$deflateInit0",z(Uw),"$deflateReset",l(Ww),"$deflate1",q(Xw),"$getGZIPHeader",l(Nn)],
Yw,"AbstractCharClass$LazyJavaWhitespace$1",11,J,[],0,0,0,0,["$_init_113",q(Zw),"$contains",q(function(a,b){return au(b)})],yh,"EarsFeaturesParserV0$MagicPixel",5,la,[],12,0,0,Ge,["$toString",l(function(a){var b=H().$append(g[356]).$append11(a.$name2.$charAt(0));a=a.$name2.$substring0(1);oc();return b.$append(a.$toLowerCase(gd)).$toString()})],Cr,0,M,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",l(function(a){var b=new qt;rt(b,a);b.$mayContainSupplCodepoints=1;return b})],ax,0,m,[],0,3,
0,Qn,0,Th,0,m,[],4,0,0,gg,0,NA,"CloneNotSupportedException",15,Eb,[],0,3,0,0,["$_init_0",l(function(a){ba(a)})],dx,0,m,[],0,3,0,pa,0,px,0,Hc,[dc],0,3,0,Wh,0,mp,0,m,[Uc],3,3,0,0,0,OA,0,m,[mp],1,3,0,0,["$get$exported$0",q(function(a,b){return a.$get5(b)}),"$getLength$exported$1",l(function(a){return a.$getLength()})],rx,0,m,[],0,0,0,0,["$_init_3",q(sx),"$put",z(function(a,b,c){var d;var e=0;for(d=b&a.$mask;a.$table.data[d]&&a.$table.data[d]!=b;){var f=e+1|0;e=f&a.$mask;f=d+e|0;d=f&a.$mask}a.$table.data[d]=
b;a.$values1.data[d]=c}),"$get0",q(function(a,b){var c;var d=b&a.$mask;for(c=0;;){var e=a.$table.data[d];if(!e)break;if(e==b)return a.$values1.data[d];e=c+1|0;c=e&a.$mask;e=d+c|0;d=e&a.$mask}return a.$size1})],Jd,0,Hc,[dc,cc],0,3,0,lc,["$_init_38",z(Ax),"$_init_9",z(wx),"$_init_49",x(xx),"$_init_89",z(zx),"$toByteArray",l(function(a){var b,c;if(!a.$sign1){var d=$a(1);d.data[0]=0;return d}var e=a.$bitLength();var f=a.$getFirstNonzeroDigit();d=(e>>3)+1|0;e=$a(d);var h=0;var n=4;1!=(d-(a.$numberLength<<
2)|0)?(b=d&3)||(b=4):(e.data[0]=(0<=a.$sign1?0:-1)<<24>>24,b=4,h=1);a:{var k=d-(f<<2)|0;if(0<=a.$sign1)for(;;){if(k<=h)break a;var p=a.$digits.data[f];f=f+1|0;f==a.$numberLength&&(n=b);for(c=0;c<n;)d=e.data,k=k+-1|0,d[k]=p<<24>>24,c=c+1|0,p>>=8}p=-a.$digits.data[f]|0;f=f+1|0;f==a.$numberLength&&(n=b);for(c=0;c<n;)d=e.data,k=k+-1|0,d[k]=p<<24>>24,c=c+1|0,p>>=8;for(;;){if(k<=h)break a;p=a.$digits.data[f]^-1;f=f+1|0;f==a.$numberLength&&(n=b);for(c=0;c<n;)d=e.data,k=k+-1|0,d[k]=p<<24>>24,c=c+1|0,p>>=
8}}return e}),"$shiftRight",q(function(a,b){return b&&a.$sign1?0<b?Ou(a,b):Nu(a,-b|0):a}),"$shiftLeft",q(function(a,b){return b&&a.$sign1?0<b?Nu(a,b):Ou(a,-b|0):a}),"$bitLength",l(function(a){if(a.$sign1){var b=a.$numberLength<<5;var c=a.$digits.data[a.$numberLength-1|0];if(0>a.$sign1){var d=a.$getFirstNonzeroDigit();d==(a.$numberLength-1|0)&&(c=c+-1|0)}a=b-Lk(c)|0}else a=0;return a}),"$and",q(function(a,b){return oD(a,b)}),"$or",q(function(a,b){lc();return b.$equals(ee)||a.$equals(ee)?ee:b.$sign1?
a.$sign1?0>=a.$sign1?0<b.$sign1?pv(b,a):b.$getFirstNonzeroDigit()<=a.$getFirstNonzeroDigit()?ov(a,b):ov(b,a):0>=b.$sign1?pv(a,b):a.$numberLength<=b.$numberLength?nv(b,a):nv(a,b):b:a}),"$intValue",l(function(a){return Jb(a.$sign1,a.$digits.data[0])}),"$equals",q(function(a,b){return a===b?1:b instanceof Jd?a.$sign1==b.$sign1&&a.$numberLength==b.$numberLength&&a.$equalsArrays(b.$digits)?1:0:0}),"$equalsArrays",q(function(a,b){var c;for(c=a.$numberLength-1|0;0<=c;){var d=b.data;if(a.$digits.data[c]!=
d[c])break;c=c+-1|0}return 0<=c?0:1}),"$cutOffLeadingZeroes",l(de),"$getFirstNonzeroDigit",l(function(a){var b;if(-2==a.$firstNonzeroDigit){if(a.$sign1)for(b=0;!a.$digits.data[b];)b=b+1|0;else b=-1;a.$firstNonzeroDigit=b}return a.$firstNonzeroDigit})],Lr,0,Ri,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",l(function(a){a=Qr(a).$setNegative(1);a.$mayContainSupplCodepoints=1;return a})],Cx,"AbstractCharClass$1",11,J,[],0,0,0,0,["$_init_14",z(Dx),"$contains",q(function(a,b){b=b-55296|0;return 0<=
b&&2048>b?a.$altSurrogates^a.$val$lHS.$get1(b):0})],Ex,"AbstractCharClass$2",11,J,[],0,0,0,0,["$_init_15",x(Fx),"$contains",q(function(a,b){var c=b-55296|0;c=0<=c&&2048>c?a.$altSurrogates^a.$val$lHS0.$get1(c):0;return a.$val$thisClass.$contains(b)&&!c?1:0})],tr,0,M,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",l(function(a){var b=new fz;gz(b,a);b.$mayContainSupplCodepoints=1;return b})],PA,0,m,[We],3,3,0,0,0,$v,"PossessiveCompositeQuantifierSet",11,Me,[],0,0,0,0,["$_init_70",fa(function(a,
b,c,d,e){cg(a,b,c,d,e)}),"$matches",x(function(a,b,c,d){var e;var f=a.$quantifier0.$min2();var h=a.$quantifier0.$max1();for(e=0;;){if(e>=f){a:for(;;){if(e>=h)break a;if((b+a.$leaf.$charCount0()|0)>d.$getRightBound())break a;var n=a.$leaf.$accepts(b,c);if(1>n)break;b=b+n|0;e=e+1|0}return a.$next.$matches(b,c,d)}if((b+a.$leaf.$charCount0()|0)>d.$getRightBound()){d.$hitEnd=1;break}n=a.$leaf.$accepts(b,c);if(1>n)break;b=b+n|0;e=e+1|0}return-1})],QA,0,m,[We],3,3,0,0,0,RA,0,m,[],3,3,0,0,0,Gx,"AbstractCharClass$LazyJavaLetterOrDigit$1",
11,J,[],0,0,0,0,["$_init_77",q(Hx),"$contains",q(function(a,b){return Zt(b)})],Ix,"CharClass$18",11,J,[],0,0,0,0,["$_init_83",z(Jx),"$contains",q(function(a,b){return a.$alt0^a.$val$bs.$get1(b)}),"$toString",l(function(a){var b;var c=H();for(b=a.$val$bs.$nextSetBit(0);0<=b;)c.$append10(Mf(b)),c.$append11(124),b=a.$val$bs.$nextSetBit(b+1|0);0<c.$length()&&c.$deleteCharAt(c.$length()-1|0);return c.$toString()})],Ov,"PossessiveGroupQuantifierSet",11,mc,[],0,0,0,0,["$_init_10",x(Pv),"$matches",x(function(a,
b,c,d){for(var e;;){e=a.$innerSet.$matches(b,c,d);if(0>=e)break;b=e}return a.$next.$matches(b,c,d)})],Kx,0,J,[],0,0,0,0,["$_init_80",z(Lx),"$contains",q(function(a,b){return a.$val$clazz3.$contains(b)})],Mx,0,J,[],0,0,0,0,["$_init_80",z(Nx),"$contains",q(function(a,b){return a.$val$clazz4.$contains(b)?0:1})],Ox,0,J,[],0,0,0,0,["$_init_79",fa(Px),"$contains",q(function(a,b){return a.$val$curAlt5^a.$val$nb1.$contains(b)||a.$val$clazz5.$contains(b)?1:0})]]);md([QD,0,m,[],4,3,0,0,0,Qx,0,J,[],0,0,0,0,
["$_init_79",fa(Rx),"$contains",q(function(a,b){return a.$val$curAlt6^a.$val$nb2.$contains(b)||a.$val$clazz6.$contains(b)?0:1})],Sx,0,J,[],0,0,0,0,["$_init_79",fa(Tx),"$contains",q(function(a,b){return a.$val$curAlt7^a.$val$nb3.$contains(b)&&a.$val$clazz7.$contains(b)?1:0})],Lv,"UCISequenceSet",11,Pa,[],0,0,0,0,["$_init_65",q(Mv),"$accepts",z(function(a,b,c){var d;for(d=0;;){if(d>=a.$string2.$length())return a.$string2.$length();if(a.$string2.$charAt(d)!=ae(be(c.$charAt(b+d|0))))break;d=d+1|0}return-1}),
"$getName",l(function(a){return H().$append(g[385]).$append(a.$string2).$toString()})],Ux,0,J,[],0,0,0,0,["$_init_79",fa(Vx),"$contains",q(function(a,b){return a.$val$curAlt8^a.$val$nb4.$contains(b)&&a.$val$clazz8.$contains(b)?0:1})],Wx,0,J,[],0,0,0,0,["$_init_82",x(Xx),"$contains",q(function(a,b){return a.$val$clazz9.$contains(b)&&a.$val$curAlt9^a.$this$028.$bits.$get1(b)?1:0})],Yx,"AbstractCharClass$LazyJavaDefined$1",11,J,[],0,0,0,0,["$_init_61",q(Zx),"$contains",q(function(a,b){W();return ac(b)?
1:0})],$x,0,J,[],0,0,0,0,["$_init_82",x(ay),"$contains",q(function(a,b){return a.$val$clazz10.$contains(b)&&a.$val$curAlt10^a.$this$030.$bits.$get1(b)?0:1})],ak,"StringBuilder",15,tf,[Zh],0,3,0,0,["$_init_3",q(function(a,b){Td(a,b)}),"$_init_0",l(function(a){Sg(a)}),"$append12",q(function(a,b){Fq(a,b);return a}),"$append",q(function(a,b){vl(a,b);return a}),"$append1",q(function(a,b){Gq(a,b);return a}),"$append16",q(function(a,b){Hq(a,b);return a}),"$append13",q(function(a,b){Jq(a,b);return a}),"$append27",
q(function(a,b){Mq(a,b);return a}),"$append11",q(function(a,b){xl(a,b);return a}),"$append23",x(function(a,b,c,d){Bl(a,b,c,d);return a}),"$append10",q(function(a,b){Dl(a,b);return a}),"$appendCodePoint",q(function(a,b){Qq(a,b);return a}),"$append24",q(function(a,b){Sq(a,b);return a}),"$insert20",z(function(a,b,c){Iq(a,b,c);return a}),"$insert19",z(function(a,b,c){Kq(a,b,c);return a}),"$insert18",z(function(a,b,c){Nq(a,b,c);return a}),"$insert14",fa(function(a,b,c,d,e){Cl(a,b,c,d,e);return a}),"$insert16",
z(function(a,b,c){Rq(a,b,c);return a}),"$insert15",z(function(a,b,c){Tq(a,b,c);return a}),"$insert17",z(function(a,b,c){yl(a,b,c);return a}),"$delete0",z(function(a,b,c){ar(a,b,c);return a}),"$deleteCharAt",q(function(a,b){$q(a,b);return a}),"$insert21",z(function(a,b,c){wl(a,b,c);return a}),"$substring",z(function(a,b,c){return br(a,b,c)}),"$setLength",q(function(a,b){a.$length0=b}),"$getChars",fa(function(a,b,c,d,e){Zq(a,b,c,d,e)}),"$subSequence",z(function(a,b,c){return a.$substring(b,c)}),"$insert9",
fa(function(a,b,c,d,e){return a.$insert14(b,c,d,e)}),"$append4",x(function(a,b,c,d){return a.$append23(b,c,d)}),"$length",l(function(a){return a.$length0}),"$toString",l(function(a){return Al(a)}),"$ensureCapacity",q(function(a,b){zl(a,b)}),"$insert7",z(function(a,b,c){return a.$insert15(b,c)}),"$insert",z(function(a,b,c){return a.$insert16(b,c)}),"$insert6",z(function(a,b,c){return a.$insert17(b,c)}),"$append2",q(function(a,b){return a.$append11(b)}),"$insert5",z(function(a,b,c){return a.$insert18(b,
c)}),"$insert4",z(function(a,b,c){return a.$insert19(b,c)}),"$insert2",z(function(a,b,c){return a.$insert20(b,c)}),"$insert0",z(function(a,b,c){return a.$insert21(b,c)})],by,"CompositeRangeSet",11,Ka,[],0,0,0,0,["$_init_74",z(cy),"$matches",x(function(a,b,c,d){var e=a.$withoutSurrogates.$matches(b,c,d);0>e&&(e=a.$withSurrogates.$matches(b,c,d));return 0<=e?e:-1}),"$setNext",q(function(a,b){a.$next=b;a.$withSurrogates.$setNext(b);a.$withoutSurrogates.$setNext(b)}),"$getName",l(function(a){return H().$append(g[386]).$append12(a.$withoutSurrogates).$append(g[387]).$append12(a.$withSurrogates).$toString()}),
"$hasConsumed",q(function(a,b){return 1}),"$first",q(function(a,b){return 1})],dy,"ConcurrentModificationException",10,Ha,[],0,3,0,0,["$_init_0",l(function(a){ba(a)})],dg,"FinalSet",11,Tb,[],0,0,0,0,["$_init_0",l(zv),"$matches",x(function(a,b,c,d){if(1!=d.$mode0()&&b!=d.$getRightBound())return-1;d.$setValid();d.$setEnd(0,b);return b}),"$getName",l(function(a){return g[388]})],ey,"EmptySet",11,Pa,[],0,0,0,0,["$_init_7",q(fy),"$accepts",z(function(a,b,c){return 0}),"$find",x(function(a,b,c,d){var e;
var f=d.$getRightBound();for(e=d.$getLeftBound();;){var h=Va(b,f);if(0<h)return-1;if(0>h&&(h=c.$charAt(b),$b(h)&&b>e&&(h=c.$charAt(b-1|0),Fb(h)))){b=b+1|0;continue}if(0<=a.$next.$matches(b,c,d))break;b=b+1|0}return b}),"$findBack",fa(function(a,b,c,d,e){var f;var h=e.$getRightBound();for(f=e.$getLeftBound();;){if(c<b)return-1;if(c<h){var n=d.$charAt(c);if($b(n)&&c>f&&(n=d.$charAt(c-1|0),Fb(n))){c=c+-1|0;continue}}if(0<=a.$next.$matches(c,d,e))break;c=c+-1|0}return c}),"$getName",l(function(a){return g[389]}),
"$hasConsumed",q(function(a,b){return 0})],RD,0,$h,[],0,3,0,0,["$_init_",q(function(a,b){Qa(a,b)})],nr,0,M,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",l(function(a){return fc().$add0(0,127)})],Ob,"IOException",14,Eb,[],0,3,0,0,["$_init_0",l(function(a){ba(a)}),"$_init_",q(function(a,b){Qa(a,b)})],hy,"ArrayIndexOutOfBoundsException",15,ke,[],0,3,0,0,["$_init_0",l(function(a){ba(a)})],SD,0,kp,[RA],0,3,0,0,0,iy,0,m,[Ve],0,0,0,0,["$_init_44",q(jy),"$hasNext",l(function(a){return a.$index3>=
a.$size2?0:1}),"$next0",l(function(a){a.$modCount1>=a.$this$031.$modCount||y(kv());a.$removeIndex=a.$index3;var b=a.$this$031;var c=a.$index3;a.$index3=c+1|0;return b.$get(c)})],SA,0,m,[],3,3,0,0,0,function(){m.call(this);this.$impl=null;this.$tbytes=ia},0,m,[SA],0,3,0,0,["$_init_0",l(function(a){a.$impl=Vw()}),"$getValue1",l(function(a){return Nz(a.$impl)}),"$reset0",l(function(a){Mz(a.$impl);a.$tbytes=ia}),"$update",q(function(a,b){a=a.$impl;var c=$a(1);c.data[0]=b<<24>>24;Io(a,c,0,1)}),"$update0",
x(function(a,b,c,d){var e=b.data.length;c<=e&&0<=d&&0<=c&&(e-c|0)>=d?(Io(a.$impl,b,c,d),a.$tbytes=qa(a.$tbytes,F(d))):y(bk())})],ky,"Quantifier",11,Zg,[Vc],0,0,0,0,["$_init_9",z(ly),"$min2",l(function(a){return a.$min3}),"$max1",l(function(a){return a.$max2}),"$toString",l(function(a){return H().$append(g[390]).$append1(a.$min3).$append(g[391]).$append(2147483647==a.$max2?g[14]:Kk(a.$max2).$toString()).$append(g[392]).$toString()})],my,"AbstractCharClass$LazyJavaUpperCase$1",11,J,[],0,0,0,0,["$_init_108",
q(ny),"$contains",q(function(a,b){W();return 1!=ac(b)?0:1})],TD,0,m,[],4,0,0,0,0,UD,0,m,[],0,3,0,0,0,ck,"EarsFeatures",8,m,[],0,3,0,Kd,["$toString",l(function(a){var b=H().$append(g[394]).$append12(a.$earMode).$append(g[395]).$append12(a.$earAnchor).$append(g[396]).$append24(a.$claws).$append(g[397]).$append24(a.$horn).$append(g[398]).$append12(a.$tailMode).$append(g[399]).$append1(a.$tailSegments).$append(g[400]).$append13(a.$tailBend0).$append(g[259]).$append13(a.$tailBend1).$append(g[259]).$append13(a.$tailBend2).$append(g[259]).$append13(a.$tailBend3).$append(g[401]).$append1(a.$snoutOffset).$append(g[402]).$append1(a.$snoutWidth).$append(g[403]).$append1(a.$snoutHeight).$append(g[404]).$append1(a.$snoutDepth).$append(g[259]);
var c=0>=a.$chestSize?g[14]:H().$append(g[405]).$append13(a.$chestSize).$append(g[259]).$toString();b=b.$append(c).$append(g[406]).$append12(a.$wingMode).$append(g[407]).$append24(a.$animateWings).$append(g[259]);return b=b.$append(a.$capeEnabled?H().$append(g[408]).$append24(a.$capeEnabled).$append(g[259]).$toString():g[14]).$append(g[409]).$append24(a.$emissive0).$append(g[410]).$append12(a.$emissiveSkin).$append(g[411]).$append12(a.$emissiveWing).$append(g[412]).$append12(a.$alfalfa).$append(g[49]).$toString()}),
"$_init_107",z(ry)],$n,0,m,[],0,3,0,0,["$_init_0",l(function(a){}),"$get6",l(function(a){a.$initialized||(a.$value2=a.$initialValue(),a.$initialized=1);return a.$value2})],Ly,0,$n,[],0,0,0,0,["$_init_0",l(function(a){}),"$initialValue0",l(function(a){return t(wk(fe()),[fi([0,0]),fi([0,0]),fi([0,0]),fi([0,0])])}),"$initialValue",l(function(a){return a.$initialValue0()})],function(){m.call(this);this.$height=this.$width=0;this.$data3=null;this.$swapRedBlue=0},0,m,[rk],0,3,0,0,["$_init_111",fa(function(a,
b,c,d,e){var f=b.data.length,h=0+b.data.length|0,n=new Uu;oj(n,f,0,h);n.$start2=0;n.$readOnly1=0;n.$array1=b;sy(a,n,c,d,e)}),"$_init_93",fa(sy),"$getWidth",l(function(a){return a.$width}),"$getHeight",l(function(a){return a.$height}),"$getARGB",z(function(a,b,c){b=a.$data3.$get0(Jb(c,a.$width)+b|0);return a.$swapRedBlue?b&-16711936|(b&16711680)>>16|(b&255)<<16:b}),"$setARGB",x(function(a,b,c,d){a.$swapRedBlue&&(d=d&-16711936|(d&16711680)>>16|(d&255)<<16);a.$data3.$put4(Jb(c,a.$width)+b|0,d)})],Yv,
"PossessiveQuantifierSet",11,kc,[],0,0,0,0,["$_init_27",x(function(a,b,c,d){Xb(a,b,c,d)}),"$matches",x(function(a,b,c,d){a:for(;;){if((b+a.$leaf.$charCount0()|0)>d.$getRightBound())break a;var e=a.$leaf.$accepts(b,c);if(1>e)break;b=b+e|0}return a.$next.$matches(b,c,d)})],ek,0,m,[Vc,cc],4,3,0,oc,["$_init_94",z(ty),"$_init_16",x(ao)],Uf,"EarsFeatures$EarMode",8,la,[],12,3,0,Zc,0,vy,"AbstractCharClass$LazyJavaIdentifierIgnorable$1",11,J,[],0,0,0,0,["$_init_118",q(wy),"$contains",q(function(a,b){return Hh(b)})],
TA,0,m,[],3,3,0,0,0,Vp,0,m,[TA],0,3,0,0,["$_init_0",l(function(a){})],xy,"AbstractCharClass$LazyJavaLetter$1",11,J,[],0,0,0,0,["$_init_19",q(yy),"$contains",q(function(a,b){a:{W();switch(ac(b)){case 1:case 2:case 3:case 4:case 5:break;default:a=0;break a}a=1}return a})],aw,"ReluctantQuantifierSet",11,kc,[],0,0,0,0,["$_init_27",x(function(a,b,c,d){Xb(a,b,c,d)}),"$matches",x(function(a,b,c,d){for(var e;;){e=a.$next.$matches(b,c,d);if(0<=e)break;(b+a.$leaf.$charCount0()|0)<=d.$getRightBound()&&(e=a.$leaf.$accepts(b,
c),b=b+e|0);if(1>e)return-1}return e})],zy,0,rn,[],4,3,0,0,["$_init_17",z(Ay),"$_init_95",x(By),"$init",x(bo),"$deflate1",q(Cy)],function(){m.call(this);this.$strategy0=this.$compressLevel=this.$finished1=this.$flushParm=0;this.$impl0=null;this.$nowrap=this.$inLength=this.$inRead=0},0,m,[],0,3,0,0,["$_init_3",q(function(a,b){Dy(a,b,0)}),"$_init_17",z(Dy),"$deflate",q(function(a,b){return a.$deflate2(b,0,b.data.length)}),"$deflate2",x(function(a,b,c,d){return a.$deflate3(b,c,d,a.$flushParm)}),"$deflate3",
fa(function(a,b,c,d,e){null===a.$impl0&&y(rh());var f=b.data.length;if(c<=f&&0<=d&&0<=c&&(f-c|0)>=d){a:{f=a.$impl0.$total_in;var h=a.$impl0.$total_out;a.$impl0.$setOutput(b,c,d);b=Cy(a.$impl0,e);switch(b){case 0:break a;case 1:a.$finished1=1;break a}y(vp(H().$append(g[439]).$append1(b).$toString()))}a.$inRead=ka(qa(F(a.$inRead),gf(a.$impl0.$total_in,f)));return ka(gf(a.$impl0.$total_out,h))}y(bk())}),"$finish",l(function(a){a.$flushParm=4}),"$finished",l(function(a){return a.$finished1}),"$needsInput",
l(function(a){return a.$inRead!=a.$inLength?0:1}),"$setInput",x(function(a,b,c,d){null===a.$impl0&&y(rh());var e=b.data.length;c<=e&&0<=d&&0<=c&&(e-c|0)>=d?(a.$inLength=d,a.$inRead=0,null===a.$impl0.$next_in&&bo(a.$impl0,a.$compressLevel,15,a.$nowrap),a.$impl0.$setInput0(b,c,d,0)):y(bk())})],np,0,m,[],3,3,0,0,0,eo,0,m,[np,Vc],0,0,0,0,["$_init_97",z(Ey),"$getKey",l(function(a){return a.$key0}),"$getValue",l(function(a){return a.$value3})],fo,0,eo,[],0,0,0,0,["$_init_120",z(Fy)],VD,0,m,[Uc],4,3,0,0,
0,fw,"EOISet",11,va,[],0,0,0,0,["$_init_0",l(function(a){ta(a)}),"$matches",x(function(a,b,c,d){var e=d.$hasTransparentBounds()?c.$length():d.$getRightBound();if(b<e)return-1;d.$hitEnd=1;d.$requireEnd=1;return a.$next.$matches(b,c,d)}),"$hasConsumed",q(function(a,b){return 0}),"$getName",l(function(a){return g[440]})],mr,0,M,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",l(function(a){return fc().$add0(65,90)})],go,0,ve,[dc],1,3,0,0,["$_init_99",function(a,b,c,d,e){Mm(this,a,b,c,d,e)},"$put2",
x(function(a,b,c,d){var e;if(!d)return a;a.$isReadOnly()&&y(Tr());if(Ud(a)<d){var f=new KA;ba(f);y(f)}if(0<=c){f=b.data;var h=f.length;if(c<h){b=c+d|0;b>h&&y(rc(H().$append(g[441]).$append1(b).$append(g[303]).$append1(h).$toString()));0>d&&y(rc(H().$append(g[304]).$append1(d).$append(g[305]).$toString()));var n=a.$position+a.$start4|0;for(e=0;e<d;){var k=a.$array2.data;b=n+1|0;h=c+1|0;k[n]=f[c];e=e+1|0;n=b;c=h}a.$position=a.$position+d|0;return a}}f=b.data;y(rc(H().$append(g[306]).$append1(c).$append(g[48]).$append1(f.length).$append(g[307]).$toString()))}),
"$put0",q(ss),"$clear",l(Nm)],et,0,go,[],0,0,0,0,["$_init_98",function(a,b,c,d,e,f,h){Mm(this,a,b,c,d,e);this.$direct=f;this.$readOnly2=h},"$isReadOnly",l(function(a){return a.$readOnly2})],UA,0,Lh,[Ve],0,0,0,0,["$_init_100",q(function(a,b){Mh(a,b)}),"$next0",l(function(a){tn(a);return a.$currentEntry.$key0})],Gy,"HashSet",10,Rc,[Vc,cc],0,3,0,0,["$_init_0",l(Hy),"$_init_100",q(function(a,b){a.$backingMap=b}),"$add2",q(function(a,b){return null!==a.$backingMap.$put1(b,a)?0:1}),"$contains0",q(function(a,
b){return a.$backingMap.$containsKey(b)}),"$isEmpty",l(function(a){return a.$backingMap.$isEmpty()}),"$iterator",l(function(a){return a.$backingMap.$keySet().$iterator()}),"$size",l(function(a){return a.$backingMap.$size()})],Vf,"EarsFeatureType",7,la,[],12,3,0,Z,0]);md([Wf,"EarsFeatures$WingMode",8,la,[],12,3,0,bd,0,kw,"MultiLineSOLSet",11,va,[],0,0,0,0,["$_init_71",q(lw),"$matches",x(function(a,b,c,d){a:{if(b!=d.$getRightBound()){if(!b)break a;if(d.$hasAnchoringBounds()&&b==d.$getLeftBound())break a;
var e=a.$lt1;if(e.$isAfterLineTerminator(c.$charAt(b-1|0),c.$charAt(b)))break a}return-1}return a.$next.$matches(b,c,d)}),"$hasConsumed",q(function(a,b){return 0}),"$getName",l(function(a){return g[458]})],WD,0,m,[Uc],1,3,0,0,0,Ky,0,m,[],0,3,0,ji,0,lr,0,M,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",l(function(a){return fc().$add0(97,122)})],VA,0,m,[],3,3,0,0,0,My,0,m,[np,cc],0,3,0,0,["$_init_97",z(Ny),"$_init_75",q(Oy),"$getValue",l(function(a){return a.$value4}),"$getKey",l(function(a){return a.$key1})],
ho,0,m,[],0,3,0,O,["$toString",l(function(a){return a.$tag})],Gr,0,M,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",l(function(a){var b=new ju;ku(b,a);return b})],zh,"EarsRenderDelegate$TexFlip",6,la,[],12,3,0,T,["$flipHorizontally",l(Ik)],ew,"PreviousMatch",11,va,[],0,0,0,0,["$_init_0",l(function(a){ta(a)}),"$matches",x(function(a,b,c,d){return b!=d.$getPreviousMatchEnd()?-1:a.$next.$matches(b,c,d)}),"$hasConsumed",q(function(a,b){return 0}),"$getName",l(function(a){return g[476]})],xv,
"NonCapFSet",11,Tb,[],0,0,0,0,["$_init_3",q(function(a,b){Xc(a,b)}),"$matches",x(function(a,b,c,d){var e=a.$getGroupIndex();d.$setConsumed(e,b-d.$getConsumed(e)|0);return a.$next.$matches(b,c,d)}),"$getName",l(function(a){return g[477]}),"$hasConsumed",q(function(a,b){return 0})],bv,0,m,[lp],4,3,0,0,["$_init_0",l(cv),"$reset0",l(function(a){a.$s1=F(1);a.$s2=ia}),"$getValue1",l(function(a){return Ug(yc(a.$s2,16),a.$s1)}),"$update0",x(function(a,b,c,d){if(1==d){var e=b.data;a.$s1=qa(a.$s1,F(e[c]&255));
a.$s2=qa(a.$s2,a.$s1)}else{var f=d/5552|0;for(d=d%5552|0;;){var h=f+-1|0;if(0>=f)break;for(e=5552;;){f=e+-1|0;if(0>=e)break;e=b.data;var n=a.$s1;var k=c+1|0;a.$s1=qa(n,F(e[c]&255));a.$s2=qa(a.$s2,a.$s1);e=f;c=k}a.$s1=Oc(a.$s1,F(65521));a.$s2=Oc(a.$s2,F(65521));f=h}for(;;){k=d+-1|0;if(0>=d)break;e=b.data;n=a.$s1;h=c+1|0;a.$s1=qa(n,F(e[c]&255));a.$s2=qa(a.$s2,a.$s1);d=k;c=h}}a.$s1=Oc(a.$s1,F(65521));a.$s2=Oc(a.$s2,F(65521))})],ow,"UCISupplCharSet",11,Pa,[],0,0,0,0,["$_init_3",q(pw),"$accepts",z(function(a,
b,c){var d=b+1|0;b=c.$charAt(b);c=c.$charAt(d);return a.$ch3!=Zf($f(cd(b,c)))?-1:2}),"$getName",l(function(a){return H().$append(g[317]).$append(Xe(Mf(a.$ch3))).$toString()})],XD,0,m,[],4,3,0,0,0,Qy,0,M,[],0,0,0,0,["$_init_9",z(Ry),"$computeValue",l(function(a){return fc().$add0(a.$start5,a.$end2)})],Sy,0,m,[],32,0,0,io,0,sr,0,M,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",l(function(a){return fc().$add0(48,57).$add0(97,102).$add0(65,70)})],Ty,0,m,[],0,3,0,0,["$getNamespace",l(function(a){return a.$namespace}),
"$getValue",l(function(a){return a.$value5})],Uy,0,m,[dp],4,3,0,0,["$appendReplacement",z(kx),"$appendTail",q(lx),"$group",q(lo),"$find1",q(mo),"$find0",l(jx),"$start",q(az),"$end",q(bz),"$start7",l(Yy),"$end0",l(Zy),"$hasTransparentBounds",l($y),"$_init_62",z(Vy)],WA,0,m,[],3,3,0,0,0,cz,0,Ad,[WA],0,3,0,0,["$_init_37",q(dz),"$flush",l(function(a){Zs(a)}),"$write0",x(function(a,b,c,d){null===b&&y(Yd());a.$out0.$write0(b,c,d);a.$written=a.$written+d|0}),"$writeByte",q(Te),"$writeInt",q(ez)],iw,"DotAllSet",
11,Ka,[],0,0,0,0,["$_init_0",l(function(a){ta(a)}),"$matches",x(function(a,b,c,d){var e=d.$getRightBound();var f=b+1|0;if(f>e)return d.$hitEnd=1,-1;var h=c.$charAt(b);return Fb(h)&&(b=b+2|0,b<=e&&(e=c.$charAt(f),Dj(h,e)))?a.$next.$matches(b,c,d):a.$next.$matches(f,c,d)}),"$getName",l(function(a){return g[479]}),"$setNext",q(function(a,b){a.$next=b}),"$getType",l(function(a){return-2147483602}),"$hasConsumed",q(function(a,b){return 1})],fz,"AbstractCharClass$LazyJavaLowerCase$1",11,J,[],0,0,0,0,["$_init_90",
q(gz),"$contains",q(function(a,b){W();return 2!=ac(b)?0:1})],qy,0,m,[],4,3,0,0,["$tailBends",fa(no),"$earMode1",q(oo),"$earAnchor1",q(po),"$claws2",q(qo),"$horn2",q(ro),"$tailMode1",q(so),"$tailSegments1",q(to),"$tailBend01",q(kz),"$tailBend11",q(jz),"$tailBend21",q(iz),"$tailBend31",q(hz),"$snoutOffset1",q(uo),"$snoutWidth1",q(vo),"$snoutHeight1",q(wo),"$snoutDepth1",q(xo),"$chestSize1",q(yo),"$wingMode1",q(gk),"$animateWings1",q(zo),"$capeEnabled1",q(Ao),"$emissive2",q(hk),"$emissiveSkin1",q(lz),
"$emissiveWing1",q(mz),"$alfalfa1",q(nz),"$getWingMode",l(function(a){return a.$wingMode0}),"$isEmissive",l(function(a){return a.$emissive1}),"$build",l(oz),"$_init_91",q(function(a,b){})],Xf,"EarsFeatures$EarAnchor",8,la,[],12,3,0,db,0,Cp,0,m,[cp],0,3,0,0,["$_init_2",q(function(a,b){a.$_00=b}),"$run",l(function(a){a=a.$_00;if(!Ze(a)&&null===a.$monitor.$owner&&(a=a.$monitor,null!==a.$enteringThreads&&a.$enteringThreads.length)){var b=a.$enteringThreads;b=b.shift();a.$enteringThreads=null;b.$run()}})],
qz,"UCISupplRangeSet",11,Qc,[],0,0,0,0,["$_init_73",q(function(a,b){Jj(a,b)}),"$contains",q(function(a,b){return a.$chars0.$contains(Zf($f(b)))}),"$getName",l(function(a){return H().$append(g[269]).$append(a.$alt2?g[26]:g[25]).$append(a.$chars0.$toString()).$toString()})],ur,0,M,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",l(function(a){var b=new my;ny(b,a);b.$mayContainSupplCodepoints=1;return b})],mx,0,Kh,[],0,3,0,0,["$_init_88",q(nx),"$_init_109",z(rz),"$flush",l(function(a){a:{if(null!==
a.$out2)try{a.$out2.$flush();break a}catch(c){var b=ya(c);if(!(b instanceof Ob))throw c;}a.$setError()}}),"$print",q(function(a,b){null===b&&(b=Ij(null));a.$write5(b)}),"$println",l(function(a){a.$print(g[482]);a.$autoflush&&a.$flush()}),"$println0",q(function(a,b){a.$println1(Ij(b))}),"$println1",q(function(a,b){a.$print(b);a.$println()}),"$setError",l(function(a){a.$ioError=1}),"$write7",q(function(a,b){a.$write6(b,0,b.data.length)}),"$write6",x(function(a,b,c,d){a:{if(null!==a.$out2)try{a.$out2.$write6(b,
c,d);break a}catch(e){if(b=ya(e),!(b instanceof Ob))throw e;}a.$setError()}}),"$write5",q(function(a,b){a.$write7(b.$toCharArray())})],Co,"HangulDecomposedCharSet",11,Ka,[],0,0,0,0,["$_init_66",z(sz),"$setNext",q(function(a,b){a.$next=b}),"$getName",l(function(a){return H().$append(g[483]).$append(Do(a)).$toString()}),"$matches",x(function(a,b,c,d){var e;var f=d.$getRightBound();var h=ma(3);var n=e=-1;if(b>=f)return-1;var k=b+1|0;b=c.$charAt(b);var p=b-44032|0;if(0<=p&&11172>p){var u=4352+(p/588|
0)|0;var w=4449+((p%588|0)/28|0)|0;u=(p=p%28|0)?kd([u,w,4519+p|0]):kd([u,w])}else u=null;if(null!==u){f=u.data;n=0;if(f.length!=a.$decomposedCharLength0)return-1;for(;;){if(n>=a.$decomposedCharLength0)return a.$next.$matches(k,c,d);if(f[n]!=a.$decomposedChar0.data[n])break;n=n+1|0}return-1}h=h.data;h[0]=b;u=b-4352|0;return 0<=u&&19>u&&(k<f&&(b=c.$charAt(k),e=b-4449|0),0<=e&&21>e)?(k=k+1|0,h[1]=b,k<f&&(b=c.$charAt(k),n=b-4519|0),0<=n&&28>n?(h[2]=b,a=3==a.$decomposedCharLength0&&h[0]==a.$decomposedChar0.data[0]&&
h[1]==a.$decomposedChar0.data[1]&&h[2]==a.$decomposedChar0.data[2]?a.$next.$matches(k+1|0,c,d):-1):a=2==a.$decomposedCharLength0&&h[0]==a.$decomposedChar0.data[0]&&h[1]==a.$decomposedChar0.data[1]?a.$next.$matches(k,c,d):-1):-1}),"$first",q(function(a,b){a=b instanceof Co&&!Do(b).$equals(Do(a))?0:1;return a}),"$hasConsumed",q(function(a,b){return 1})],or,0,M,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",l(function(a){return fc().$add0(33,64).$add0(91,96).$add0(123,126)})],tz,"EarsJS$EarsImageJS",
5,m,[rk],0,3,0,0,["$_init_33",q(vz),"$getWidth",l(function(a){return a.$img0.width}),"$getHeight",l(function(a){return a.$img0.height}),"$getARGB",z(function(a,b,c){a=a.$dv.getUint32(4*((64*c|0)+b|0)|0);return a>>8&16777215|(a&255)<<24}),"$setARGB",x(function(a,b,c,d){a.$dv.setUint32(4*((64*c|0)+b|0)|0,d<<8|d>>24&255)}),"$copy",l(function(a){y(Sr())})],YD,0,m,[],4,3,0,0,0,wz,0,m,[],0,0,0,Db,0,ZD,0,m,[],0,3,0,0,0,$D,0,m,[Uc],1,3,0,0,0,Fz,"WordBoundary",11,va,[],0,0,0,0,["$_init_32",q(Gz),"$matches",
x(function(a,b,c,d){var e=b<d.$getRightBound()?c.$charAt(b):32;var f=b?c.$charAt(b-1|0):32;var h=d.$hasTransparentBounds()?0:d.$getLeftBound();e=32==e||Hz(a,e,b,h,c)?1:0;f=32==f||Hz(a,f,b-1|0,h,c)?1:0;return e^f^a.$positive?-1:a.$next.$matches(b,c,d)}),"$hasConsumed",q(function(a,b){return 0}),"$getName",l(function(a){return g[518]})],Qi,0,M,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",l(Iz)],Jz,0,Rc,[],0,0,0,0,["$_init_100",q(function(a,b){a.$this$036=b}),"$iterator",l(function(a){a=a.$this$036;
var b=new UA;Mh(b,a);return b})],Vn,"Double",15,Hc,[dc],0,3,0,Vh,["$_init_110",q(ox),"$toString",l(function(a){a=a.$value6;Vh();return H().$append27(a).$toString()})],XA,0,m,[We],3,3,0,0,0,YA,0,m,[We,HA,XA,JA,QA,PA],3,3,0,0,0,Kz,0,m,[],32,0,0,pl,0,ZA,0,m,[],3,3,0,0,0,$A,0,m,[Uc,YA,ZA,mp],1,3,0,0,["$addEventListener$exported$0",z(function(a,b,c){a.$addEventListener(vb(b),qj(c,"handleEvent"))}),"$removeEventListener$exported$1",z(function(a,b,c){a.$removeEventListener(vb(b),qj(c,"handleEvent"))}),"$get$exported$2",
q(function(a,b){return a.$get5(b)}),"$removeEventListener$exported$3",x(function(a,b,c,d){a.$removeEventListener0(vb(b),qj(c,"handleEvent"),d?1:0)}),"$dispatchEvent$exported$4",q(function(a,b){return!!a.$dispatchEvent(b)}),"$getLength$exported$5",l(function(a){return a.$getLength()}),"$addEventListener$exported$6",x(function(a,b,c,d){a.$addEventListener0(vb(b),qj(c,"handleEvent"),d?1:0)})],aE,0,m,[],0,0,0,0,0,co,"GZIPException",2,Ob,[],0,3,0,0,["$_init_",q(function(a,b){Qa(a,b)})],bw,"ReluctantAltQuantifierSet",
11,Oe,[],0,0,0,0,["$_init_27",x(function(a,b,c,d){Xb(a,b,c,d)}),"$matches",x(function(a,b,c,d){var e=a.$next.$matches(b,c,d);return 0<=e?e:a.$innerSet.$matches(b,c,d)})],ut,"NegativeArraySizeException",15,Ha,[],0,3,0,0,["$_init_0",l(function(a){ba(a)})]]);md([bE,0,m,[],0,3,0,0,0,vr,0,M,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",l(function(a){var b=new Yw;Zw(b,a);return b})],Wy,"Matcher$1",11,m,[],0,0,0,0,["$_init_105",z(Xy),"$toString",l(function(a){return lo(a.$this$037,a.$grN)})],Ho,
0,m,[lp],4,3,0,lk,["$_init_0",l(Lz),"$update0",x(Io),"$reset0",l(Mz),"$getValue1",l(Nz)],tA,0,m,[tk],0,3,0,0,["$_init_0",l(function(a){})],sA,0,m,[tk],0,3,0,0,["$_init_0",l(function(a){})],cf,"NumberFormatException",15,zd,[],0,3,0,0,["$_init_0",l(function(a){ba(a)}),"$_init_",q(function(a,b){Qa(a,b)})],xj,0,m,[],4,3,0,0,["$_init_39",fa(Oz)],cE,0,m,[],0,0,0,0,0,wr,0,M,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",l(function(a){var b=new lu;mu(b,a);return b})],Ar,0,M,[],0,0,0,0,["$_init_0",
l(function(a){}),"$computeValue",l(function(a){var b=new su;tu(b,a);return b})],On,"IllegalStateException",15,Eb,[],0,3,0,0,["$_init_0",l(function(a){ba(a)}),"$_init_",q(function(a,b){Qa(a,b)})],nk,"HighSurrogateCharSet",11,Ka,[],0,0,0,0,["$_init_67",q(Pz),"$setNext",q(function(a,b){a.$next=b}),"$matches",x(function(a,b,c,d){var e=d.$getRightBound();var f=b+1|0;e=Va(f,e);if(0<e)return d.$hitEnd=1,-1;b=c.$charAt(b);return 0>e&&(e=c.$charAt(f),$b(e))?-1:a.$high0!=b?-1:a.$next.$matches(f,c,d)}),"$find",
x(function(a,b,c,d){var e;if(!(c instanceof Xa))return xg(a,b,c,d);for(e=d.$getRightBound();;){if(b>=e)return-1;var f=c.$indexOf2(a.$high0,b);if(0>f)return-1;b=f+1|0;if(b<e&&$b(c.$charAt(b)))b=f+2|0;else if(0<=a.$next.$matches(b,c,d))break}return f}),"$findBack",fa(function(a,b,c,d,e){if(!(d instanceof Xa))return yg(a,b,c,d,e);var f=e.$getRightBound();a:{for(;;){if(c<b)return-1;c=d.$lastIndexOf1(a.$high0,c);if(0>c)break a;if(c<b)break a;var h=c+1|0;if(!(h<f&&$b(d.$charAt(h)))&&0<=a.$next.$matches(h,
d,e))break;c=c+-1|0}return c}return-1}),"$getName",l(function(a){return H().$append(g[14]).$append11(a.$high0).$toString()}),"$first",q(function(a,b){return b instanceof Dd||b instanceof Hd||b instanceof Qc||b instanceof Fd||b instanceof Hj?0:b instanceof nk?b.$high0!=a.$high0?0:1:1}),"$hasConsumed",q(function(a,b){return 1})],cw,"ReluctantCompositeQuantifierSet",11,Me,[],0,0,0,0,["$_init_70",fa(function(a,b,c,d,e){cg(a,b,c,d,e)}),"$matches",x(function(a,b,c,d){var e;var f=a.$quantifier0.$min2();
var h=a.$quantifier0.$max1();for(e=0;;){if(e>=f){a:{for(;;){f=a.$next.$matches(b,c,d);if(0<=f)break;(b+a.$leaf.$charCount0()|0)<=d.$getRightBound()&&(f=a.$leaf.$accepts(b,c),b=b+f|0,e=e+1|0);if(1>f)break a;if(e>h)break a}return f}break}if((b+a.$leaf.$charCount0()|0)>d.$getRightBound()){d.$hitEnd=1;break}var n=a.$leaf.$accepts(b,c);if(1>n)break;b=b+n|0;e=e+1|0}return-1})],Qz,"SOLSet",11,va,[],4,0,0,0,["$_init_0",l(function(a){ta(a)}),"$matches",x(function(a,b,c,d){return!b||d.$hasAnchoringBounds()&&
b==d.$getLeftBound()?a.$next.$matches(b,c,d):-1}),"$hasConsumed",q(function(a,b){return 0}),"$getName",l(function(a){return g[531]})],Rz,0,m,[VA],0,0,0,0,["$_init_116",q(function(a,b){a.$realAsyncCallback=b}),"$complete",q(function(a,b){a.$realAsyncCallback.$complete(b)}),"$error",q(function(a,b){a.$realAsyncCallback.$error(b)})],Sz,0,Rc,[],0,0,0,0,["$_init_100",q(function(a,b){a.$associatedMap0=b}),"$size",l(function(a){return a.$associatedMap0.$elementCount}),"$iterator",l(function(a){a=a.$associatedMap0;
var b=new aB;Mh(b,a);return b})],Ah,"EarsRenderDelegate$BodyPart",6,la,[],12,3,0,ra,["$getXSize",q(xq),"$getYSize",q(function(a,b){return a.$ySize}),"$getZSize",q(function(a,b){return a.$zSize})],Uz,"EOFException",14,Ob,[],0,3,0,0,["$_init_0",l(function(a){ba(a)})],Dn,0,m,[],0,0,0,0,["$_init_84",function(a,b,c,d,e){this.$good_length=a;this.$max_lazy=b;this.$nice_length=c;this.$max_chain=d;this.$func=e}],Jo,"AlfalfaData",8,m,[],0,3,0,Bd,["$_init_36",z(Wz),"$toString",l(function(a){return H().$append(g[532]).$append1(a.$version).$append(g[533]).$append12(a.$data).$append(g[49]).$toString()})],
Yz,0,m,[],4,3,0,ql,0,zr,0,M,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",l(function(a){var b=new vy;wy(b,a);b.$mayContainSupplCodepoints=1;return b})],Ko,0,Ke,[Vc,cc],0,3,0,0,["$newElementArray",q(function(a,b){return Oa(fo,b)}),"$_init_0",l(Zz),"$_init_3",q(Lo),"$_init_119",z($z),"$_init_112",q(Xz),"$containsKey",q(function(a,b){return null===No(a,b)?0:1}),"$entrySet",l(function(a){var b=new Sz;b.$associatedMap0=a;return b}),"$get4",q(function(a,b){a=No(a,b);return null===a?null:a.$value3}),
"$getEntry",q(No),"$findNonNullKeyEntry",x(Po),"$findNullKeyEntry",l(Oo),"$isEmpty",l(function(a){return a.$elementCount?0:1}),"$keySet",l(function(a){if(null===a.$cachedKeySet){var b=new Jz;b.$this$036=a;a.$cachedKeySet=b}return a.$cachedKeySet}),"$put1",z(function(a,b,c){return a.$putImpl(b,c)}),"$putImpl",z(function(a,b,c){if(null===b){var d=Oo(a);null===d&&(a.$modCount0=a.$modCount0+1|0,d=a.$createHashedEntry(null,0,0),b=a.$elementCount+1|0,a.$elementCount=b,b>a.$threshold&&a.$rehash())}else{var e=
b.$hashCode0();var f=e&(a.$elementData.data.length-1|0);d=Po(a,b,f,e);null===d&&(a.$modCount0=a.$modCount0+1|0,d=a.$createHashedEntry(b,f,e),b=a.$elementCount+1|0,a.$elementCount=b,b>a.$threshold&&a.$rehash())}a=d.$value3;d.$value3=c;return a}),"$createHashedEntry",x(function(a,b,c,d){var e=new fo;Fy(e,b,d);e.$next1=a.$elementData.data[c];return a.$elementData.data[c]=e}),"$rehash0",q(function(a,b){var c;b=Mo(b?b<<1:1);var d=a.$newElementArray(b);for(c=0;c<a.$elementData.data.length;){var e=a.$elementData.data[c];
for(a.$elementData.data[c]=null;null!==e;){var f=d.data;var h=e.$origKeyHash&(b-1|0);var n=e.$next1;e.$next1=f[h];f[h]=e;e=n}c=c+1|0}a.$elementData=d;a.$threshold=a.$elementData.data.length*a.$loadFactor|0}),"$rehash",l(function(a){a.$rehash0(a.$elementData.data.length)}),"$size",l(function(a){return a.$elementCount})],gw,"UMultiLineEOLSet",11,va,[],0,0,0,0,["$_init_3",q(hw),"$matches",x(function(a,b,c,d){if(0>=(d.$hasAnchoringBounds()?d.$getRightBound()-b|0:c.$length()-b|0))return d.$setConsumed(a.$consCounter2,
0),a.$next.$matches(b,c,d);if(10!=c.$charAt(b))return-1;d.$setConsumed(a.$consCounter2,1);return a.$next.$matches(b+1|0,c,d)}),"$hasConsumed",q(function(a,b){var c=b.$getConsumed(a.$consCounter2)?1:0;b.$setConsumed(a.$consCounter2,-1);return c}),"$getName",l(function(a){return g[536]})],uq,0,m,[pk],0,3,0,0,["$_init_11",q(function(a,b){a.$delegate=b}),"$push",l(function(a){O();Zb(na,g[537]);a.$delegate.$push()}),"$pop",l(function(a){O();Zb(na,g[538]);a.$delegate.$pop()}),"$anchorTo",q(function(a,b){O();
Cd(na,g[539],b);a.$delegate.$anchorTo(b)}),"$translate",x(function(a,b,c,d){O();var e=na,f=g[540];pa();Ca(e)&&Ma(e,f,t(m,[Ya(b),Ya(c),Ya(d)]));a.$delegate.$translate(b,c,d)}),"$rotate",fa(function(a,b,c,d,e){O();Zj(na,g[541],b,c,d,e);a.$delegate.$rotate(b,c,d,e)}),"$renderFront",function(a,b,c,d,e,f,h){O();ki(na,g[542],a,b,c,d,e,f,h);this.$delegate.$renderFront(a,b,c,d,e,f,h)},"$renderBack",function(a,b,c,d,e,f,h){O();ki(na,g[543],a,b,c,d,e,f,h);this.$delegate.$renderBack(a,b,c,d,e,f,h)},"$renderDoubleSided",
function(a,b,c,d,e,f,h){O();ki(na,g[544],a,b,c,d,e,f,h);this.$delegate.$renderDoubleSided(a,b,c,d,e,f,h)},"$renderDebugDot",fa(function(a,b,c,d,e){O();Zj(na,g[545],b,c,d,e);a.$delegate.$renderDebugDot(b,c,d,e)}),"$bind",q(function(a,b){O();Cd(na,g[546],b);a.$delegate.$bind(b)}),"$scale",x(function(a,b,c,d){O();var e=na,f=g[547];pa();Ca(e)&&Ma(e,f,t(m,[Ya(b),Ya(c),Ya(d)]));a.$delegate.$scale(b,c,d)}),"$setUp",l(function(a){O();Zb(na,g[548]);a.$delegate.$setUp()}),"$tearDown",l(function(a){O();Zb(na,
g[549]);a.$delegate.$tearDown()}),"$getTime",l(function(a){a=a.$delegate.$getTime();O();Uh(na,g[550],a);return a}),"$isFlying",l(function(a){a=a.$delegate.$isFlying();O();nc(na,g[551],a);return a}),"$isGliding",l(function(a){a=a.$delegate.$isGliding();O();nc(na,g[552],a);return a}),"$isWearingElytra",l(function(a){a=a.$delegate.$isWearingElytra();O();nc(na,g[553],a);return a}),"$isWearingChestplate",l(function(a){a=a.$delegate.$isWearingChestplate();O();nc(na,g[554],a);return a}),"$isWearingBoots",
l(function(a){a=a.$delegate.$isWearingBoots();O();nc(na,g[555],a);return a}),"$isJacketEnabled",l(function(a){a=a.$delegate.$isJacketEnabled();O();nc(na,g[556],a);return a}),"$getPeer",l(function(a){return a.$delegate.$getPeer()}),"$needsSecondaryLayersDrawn",l(function(a){a=a.$delegate.$needsSecondaryLayersDrawn();O();nc(na,g[557],a);return a}),"$getLimbSwing",l(function(a){a=a.$delegate.$getLimbSwing();O();Uh(na,g[558],a);return a}),"$getHorizontalSpeed",l(function(a){a=a.$delegate.$getHorizontalSpeed();
O();Uh(na,g[559],a);return a}),"$getStride",l(function(a){a=a.$delegate.$getStride();O();Uh(na,g[560],a);return a}),"$isSlim",l(function(a){a=a.$delegate.$isSlim();O();nc(na,g[561],a);return a}),"$getBodyYaw",l(function(a){a=a.$delegate.$getBodyYaw();O();Uh(na,g[562],a);return a}),"$getX",l(function(a){a=a.$delegate.$getX();O();mg(na,g[563],a);return a}),"$getY",l(function(a){a=a.$delegate.$getY();O();mg(na,g[564],a);return a}),"$getZ",l(function(a){a=a.$delegate.$getZ();O();mg(na,g[565],a);return a}),
"$getCapeX",l(function(a){a=a.$delegate.$getCapeX();O();mg(na,g[566],a);return a}),"$getCapeY",l(function(a){a=a.$delegate.$getCapeY();O();mg(na,g[567],a);return a}),"$getCapeZ",l(function(a){a=a.$delegate.$getCapeZ();O();mg(na,g[568],a);return a}),"$setEmissive",q(function(a,b){O();nc(na,g[569],b);a.$delegate.$setEmissive(b)}),"$canBind",q(function(a,b){a=a.$delegate.$canBind(b);O();me(na,g[570],b,re(a));return a})],Qo,0,m,[],0,3,0,Yb,["$_init_121",z(aA),"$isUnderflow",l(function(a){return a.$kind?
0:1}),"$isOverflow",l(function(a){return 1!=a.$kind?0:1}),"$isError",l(function(a){return a.$isMalformed()||a.$isUnmappable()?1:0}),"$isMalformed",l(function(a){return 2!=a.$kind?0:1}),"$isUnmappable",l(function(a){return 3!=a.$kind?0:1}),"$length",l(function(a){if(a.$isError())return a.$length2;y(Sr())})],bA,0,m,[],4,3,0,vf,0,Yf,"EarsRenderDelegate$TexSource",6,la,[],12,3,0,Wa,["$lowerName",l(function(a){return a.$lowerName0}),"$getHeight",l(function(a){return a.$height0}),"$getWidth",l(function(a){return a.$width0}),
"$isBuiltIn",l(function(a){return a.$builtin})],An,"EOLSet",11,va,[],4,0,0,0,["$_init_3",q(Bn),"$matches",x(function(a,b,c,d){var e=d.$hasAnchoringBounds()?d.$getRightBound():c.$length();if(b>=e)return d.$setConsumed(a.$consCounter3,0),a.$next.$matches(b,c,d);e=e-b|0;if(2==e&&13==c.$charAt(b)&&10==c.$charAt(b+1|0))return d.$setConsumed(a.$consCounter3,0),a.$next.$matches(b,c,d);a:{if(1==e){e=c.$charAt(b);if(10==e)break a;if(13==e)break a;if(133==e)break a;if(8233==(e|1))break a}return-1}d.$setConsumed(a.$consCounter3,
0);return a.$next.$matches(b,c,d)}),"$hasConsumed",q(function(a,b){var c=b.$getConsumed(a.$consCounter3)?1:0;b.$setConsumed(a.$consCounter3,-1);return c}),"$getName",l(function(a){return g[316]})],fx,0,m,[],0,0,0,0,["$_init_12",z(gx),"$peek",l(function(a){return a.$ch4}),"$setMode",q(function(a,b){0<b&&3>b&&(a.$mode1=b);1==b&&(a.$lookAhead0=a.$ch4,a.$lookAheadST=a.$curST,a.$index4=a.$lookAheadToc,a.$lookAheadToc=a.$curToc,pg(a))}),"$restoreFlags",q(function(a,b){a.$flags0=b;a.$lookAhead0=a.$ch4;a.$lookAheadST=
a.$curST;a.$index4=a.$curToc+1|0;a.$lookAheadToc=a.$curToc;pg(a)}),"$peekSpecial",l(function(a){return a.$curST}),"$isSpecial",l(function(a){return null===a.$curST?0:1}),"$isNextSpecial",l(function(a){return null===a.$lookAheadST?0:1}),"$next2",l(function(a){pg(a);return a.$lookBack}),"$nextSpecial",l(function(a){var b=a.$curST;pg(a);return b}),"$lookAhead",l(function(a){return a.$lookAhead0}),"$back",l(function(a){return a.$lookBack}),"$toString",l(function(a){return a.$orig}),"$isEmpty",l(function(a){return a.$ch4||
a.$lookAhead0||a.$index4!=a.$patternFullLength||a.$isSpecial()?0:1}),"$isLetter",l(function(a){return a.$isEmpty()||a.$isSpecial()||!Pj(a.$ch4)?0:1}),"$isHighSurrogate0",l(function(a){return 56319>=a.$ch4&&55296<=a.$ch4?1:0}),"$isLowSurrogate0",l(function(a){return 57343>=a.$ch4&&56320<=a.$ch4?1:0}),"$getIndex",l(function(a){return a.$curToc})],Mr,0,M,[],0,0,0,0,["$_init_0",l(function(a){}),"$computeValue",l(function(a){return fc().$add0(65279,65279).$add0(65520,65533)})],Kr,0,Qi,[],0,0,0,0,["$_init_0",
l(function(a){}),"$computeValue",l(function(a){a=Iz(a).$setNegative(1);a.$mayContainSupplCodepoints=1;return a})],zq,0,jp,[],1,3,0,0,0,aB,0,Lh,[Ve],0,0,0,0,["$_init_100",q(function(a,b){Mh(a,b)}),"$next3",l(function(a){tn(a);return a.$currentEntry}),"$next0",l(function(a){return a.$next3()})],jA,0,Ed,[vk],0,0,0,0,["$_init_43",q(function(a,b){a.$array3=b}),"$get",q(function(a,b){return a.$array3.data[b]}),"$size",l(function(a){return a.$array3.data.length})],kA,0,m,[],0,3,0,Tc,0]);jd.prototype=Object.create(m.prototype);
jd.prototype.toString=function(){for(var a="[",b=0;b<this.data.length;++b)0<b&&(a+=", "),a+=this.data[b].toString();return a+"]"};(function(a,b){a.$clone=b})(jd.prototype,function(){if("slice"in this.data)var a=this.data.slice();else{a=new this.data.constructor(this.data.length);for(var b=0;b<a.length;++b)a[b]=this.data[b]}return new jd(this.type,a)});(function(a){g=Array(a.length);for(var b=0;b<a.length;++b)g[b]=vb(a[b])})(["Can't enter monitor from another thread synchronously","@","String contains invalid digits: ",
"String contains digits out of radix ",": ","The value is too big for int type: ","String is null or empty","Illegal radix: ","<",":",">","JointSet","main","CI sequence: ","","\tat ","Caused by: ","CI back reference: ","UCI back reference: ","BIG_ENDIAN","LITTLE_ENDIAN","<DotAllQuant>","fSet","BehindFSet","range:"," ","^ ","<GroupQuant>","render({}, {})","Rendering of feature {} is being inhibited by {}","State of {} is being overridden to {} from {} by {}","DEFAULT","FALSE","TRUE","NONE","DOWN",
"BACK","UP","VERTICAL","CROSS","CROSS_OVERLAP","STAR","STAR_OVERLAP","null","false","true","Index out of bounds","New position "," is outside of range [0;","]","Lower","Upper","ASCII","Alpha","Digit","Alnum","Punct","Graph","Print","Blank","Cntrl","XDigit","javaLowerCase","javaUpperCase","javaWhitespace","javaMirrored","javaDefined","javaDigit","javaIdentifierIgnorable","javaISOControl","javaJavaIdentifierPart","javaJavaIdentifierStart","javaLetter","javaLetterOrDigit","javaSpaceChar","javaTitleCase",
"javaUnicodeIdentifierPart","javaUnicodeIdentifierStart","Space","w","W","s","S","d","D","BasicLatin","Latin-1Supplement","LatinExtended-A","LatinExtended-B","IPAExtensions","SpacingModifierLetters","CombiningDiacriticalMarks","Greek","Cyrillic","CyrillicSupplement","Armenian","Hebrew","Arabic","Syriac","ArabicSupplement","Thaana","Devanagari","Bengali","Gurmukhi","Gujarati","Oriya","Tamil","Telugu","Kannada","Malayalam","Sinhala","Thai","Lao","Tibetan","Myanmar","Georgian","HangulJamo","Ethiopic",
"EthiopicSupplement","Cherokee","UnifiedCanadianAboriginalSyllabics","Ogham","Runic","Tagalog","Hanunoo","Buhid","Tagbanwa","Khmer","Mongolian","Limbu","TaiLe","NewTaiLue","KhmerSymbols","Buginese","PhoneticExtensions","PhoneticExtensionsSupplement","CombiningDiacriticalMarksSupplement","LatinExtendedAdditional","GreekExtended","GeneralPunctuation","SuperscriptsandSubscripts","CurrencySymbols","CombiningMarksforSymbols","LetterlikeSymbols","NumberForms","Arrows","MathematicalOperators","MiscellaneousTechnical",
"ControlPictures","OpticalCharacterRecognition","EnclosedAlphanumerics","BoxDrawing","BlockElements","GeometricShapes","MiscellaneousSymbols","Dingbats","MiscellaneousMathematicalSymbols-A","SupplementalArrows-A","BraillePatterns","SupplementalArrows-B","MiscellaneousMathematicalSymbols-B","SupplementalMathematicalOperators","MiscellaneousSymbolsandArrows","Glagolitic","Coptic","GeorgianSupplement","Tifinagh","EthiopicExtended","SupplementalPunctuation","CJKRadicalsSupplement","KangxiRadicals","IdeographicDescriptionCharacters",
"CJKSymbolsandPunctuation","Hiragana","Katakana","Bopomofo","HangulCompatibilityJamo","Kanbun","BopomofoExtended","CJKStrokes","KatakanaPhoneticExtensions","EnclosedCJKLettersandMonths","CJKCompatibility","CJKUnifiedIdeographsExtensionA","YijingHexagramSymbols","CJKUnifiedIdeographs","YiSyllables","YiRadicals","ModifierToneLetters","SylotiNagri","HangulSyllables","HighSurrogates","HighPrivateUseSurrogates","LowSurrogates","PrivateUseArea","CJKCompatibilityIdeographs","AlphabeticPresentationForms",
"ArabicPresentationForms-A","VariationSelectors","VerticalForms","CombiningHalfMarks","CJKCompatibilityForms","SmallFormVariants","ArabicPresentationForms-B","HalfwidthandFullwidthForms","all","Specials","Cn","IsL","Lu","Ll","Lt","Lm","Lo","IsM","Mn","Me","Mc","N","Nd","Nl","No","IsZ","Zs","Zl","Zp","IsC","Cc","Cf","Co","Cs","IsP","Pd","Ps","Pe","Pc","Po","IsS","Sm","Sc","Sk","So","Pi","Pf","decomposed char:","AheadFSet","NonCapJointSet","PosLookaheadJointSet","NegLookaheadJointSet","HEAD","TORSO",
"LEFT_ARM","RIGHT_ARM","LEFT_LEG","RIGHT_LEG","CLAWS","HORN","CLAWS_AND_HORN","(this Collection)",", ","0","<Quant>","[Ears] An inhibitor registered by "," threw an exception while checking if "," should be inhibited for ","PosBehindJointSet","sequence: ","Replacement preconditions do not hold","Action must be non-null","UCI range:","IGNORE","REPLACE","REPORT","#","version","NegBehindJointSet","Alfalfa.read: Magic number does not match. Expected {}, got {}","Alfalfa.read: Discovered Alfalfa v{} data",
"Alfalfa.read: Don't know how to read this version, ignoring","!unk","END","Alfalfa.read: Found entry {} with {} byte{} of data","Alfalfa.read: Found {} entr{}","ies","y","Don't know how to write Alfalfa version ","Cannot write an entry with name "," - it must start with an ASCII character with value 64 (@) or greater"," - it must only contain ASCII characters","Alfalfa.read: Found no data in alpha channel","Alfalfa.read: Read {} ayte{} of data from alpha channel","Alfalfa.read: Exception while reading data",
"Cannot write more than 1428 bytes of data (got "," bytes)","wing","erase","cape","back reference: ","<DotQuant>",".","(this Map)","CI ","The last char in dst "," is outside of array of size ","Length "," must be non-negative","Offset ",")","offset cannot be negative","offset cannot be > length","slice cannot extend past the end of the array"," >= ","Slice[0 bytes]","Slice["," bytes; "," | ","<EOL>","UCI ","AtomicFSet","CREATIVE_FLYING","GLIDING","WEARING_ELYTRA","WEARING_HELMET","WEARING_CHESTPLATE",
"WEARING_LEGGINGS","WEARING_BOOTS","Index ","posFSet","UTF-8","<MultiLine $>","89[PNG\r\n]1A[\n]","[IHDR]","[IDAT]","00000000[IEND]AE426082","HALFPIXEL","QUARTERPIXEL","FULLPIXEL","Patter is null","\\Q","\\E","\\\\E\\Q","CW","CCW","UPSIDE_DOWN","Cannot read negative bits. (","Cannot fit "," into a long."," into an int.","need dictionary","stream end","file error","stream error","data error","insufficient memory","buffer error","incompatible version","Magic ","UNKNOWN","BLUE","GREEN","RED","PURPLE",
"CYAN","ORANGE","PINK","PURPLE2","WHITE","GRAY","All legal magic pixels:","- {}: #{}","VERSION","KIND","\\","\\\\","$","\\$","{}","Hello, World! Ears Common v{}","1.4.7","Hello, World! Ears Common v{}, {} Platform v{}","Debugging is enabled with all tags","Debugging is enabled with allowed tags {}","Tag {} does not exist","signum-magnitude mismatch","Invalid signum value","UCI sequence: ","CompositeRangeSet:  <nonsurrogate> "," <surrogate> ","FinalSet","<Empty set>","{",",","}","INSTANCE","EarsFeatures[earMode=",
", earAnchor=",", claws=",", horn=","tailMode=","tailSegments=","tailBends=[","], snoutOffset=",", snoutWidth=",", snoutHeight=",", snoutDepth=","chestSize=","wingMode=",", animateWings=","capeEnabled=","emissive=",", emissiveSkin=",", emissiveWing=",", alfalfa=","[Ears] Failed to load static feature lookup binder","en","CA","fr","zh","CN","FR","de","DE","it","IT","ja","JP","ko","KR","TW","GB","US","ABOVE","SIDES","BEHIND","AROUND","FLOPPY","OUT","TALL","TALL_CROSS","Error: ","EOI","The last byte in src ",
"EARS","SNOUT","CLAW_LEFT_ARM","CLAW_RIGHT_ARM","CLAW_LEFT_LEG","CLAW_RIGHT_LEG","TAIL","WINGS","CAPE","CHEST","SYMMETRIC_DUAL","SYMMETRIC_SINGLE","ASYMMETRIC_L","ASYMMETRIC_R","ASYMMETRIC_DUAL","FLAT","^","calculateUVs(u={}, v={}, w={}, h={}, rot={}, flip={}, src={})","Common","Common:Agent","Common:Api","Common:Features","Common:Mixin","Common:Renderer","Common:Renderer:Dots","Platform","Platform:Load","Platform:Renderer","Platform:Renderer:Delegate","Platform:Inject","Platform:Inject:Renderer",
"missing case for ","HORIZONTAL","BOTH","PreviousMatch","NonCapFSet","Either src or dest is null","DotAll","CENTER","FRONT","\n","decomposed Hangul syllable:","detect(...): Found v0 (Pixelwise) data.","ear mode","ear anchor","protrusions","tail mode","detect(...): The tail bend pixel is Magic Blue, pretending it's black","detect(...): The tail bend pixel is #{}XXXX - 1 segment with angle {}","detect(...): The tail bend pixel is #{}XX - 2 segments with angles {}, {}","detect(...): The tail bend pixel is #{} - 3 segments with angles {}, {}, {}",
"detect(...): The tail bend pixel is #{} - 4 segments with angles {}, {}, {}, {}","detect(...): The snout pixel is Magic Blue, pretending it's black","detect(...): The snout pixel is #{} and the etc pixel is #{} - snout geometry is {}x{}x{}+0,{}","detect(...): The etc pixel is Magic Blue, pretending it's black","detect(...): The etc pixel is #{} - {}% size","detect(...): The etc pixel is #{} - cape enabled: {}","wing mode","detect(...): Pixel at {}, {} is not a valid magic pixel - it's #{}","detect(...): The {} pixel is not relevant; skipping it",
"detect(...): The {} pixel is {} - setting {} to {}","detect(...): {} is not valid for the {} pixel; pretending it's {}","Must have a multiple of 2 arguments","detect(...): Found v1.{} (Binary) data.","detect(...): Ears 6yte: {} (mode={} anchor={})","detect(...): Claws bit: {}","detect(...): Horn bit: {}","detect(...): Tail 3yte: {} ({})","detect(...): Tail segments: {}","detect(...): Tail bends: {} {} {} {}","detect(...): Snout: {}x{}x{}+0,{}","detect(...): Chest: {}%","detect(...): Wing 3yte: {} (mode={} + animated={})",
"detect(...): Cape: {}","detect(...): Emissive: {}","detect(...): Error while parsing v1 (Binary) data. Disabling","WordBoundary","detect({}, {})","detect(...): Legacy skin, ignoring","detect(...): Could not find v0 (Pixelwise, #3F23D8) or v1 (Binary, #EA2501) data indicator at 0, 32 - found #{} instead. Disabling","detect(...): Wings are enabled, but there's no wing texture in the alfalfa. Disabling","detect(...): Upgrading legacy 12x12 wing to 20x16","detect(...): Unknown wing size {}x{}. Disabling",
"detect(...): Exception while attempting to load wing. Disabling","detect(...): Making #{} an emissive color","detect(...): Found {} color{} in emissive palette","detect(...): Found {} emissive pixel{} in skin","detect(...): Found {} emissive pixel{} in wing","detect(...): Exception while loading wing","<SOL>","AlfalfaData[version=",", data=","[Ears] An overrider registered by "," is equipped on ","<Unix MultiLine $>","push()","pop()","anchorTo(BodyPart.{})","translate({}, {}, {})","rotate({}, {}, {}, {})",
"renderFront({}, {}, {}, {}, {}, {}, {})","renderBack({}, {}, {}, {}, {}, {}, {})","renderDoubleSided({}, {}, {}, {}, {}, {}, {})","renderDebugDot({}, {}, {}, {})","bind({})","scale({}, {}, {})","setUp()","tearDown()","getTime() -> {}","isFlying() -> {}","isGliding() -> {}","isWearingElytra() -> {}","isWearingChestplate() -> {}","isWearingBoots() -> {}","isJacketEnabled() -> {}","needsSecondaryLayersDrawn() -> {}","getLimbSwing() -> {}","getHorizontalSpeed() -> {}","getStride() -> {}","isSlim() -> {}",
"getBodyYaw() -> {}","getX() -> {}","getY() -> {}","getZ() -> {}","getCapeX() -> {}","getCapeY() -> {}","getCapeZ() -> {}","setEmissive({})","canBind({}) -> {}","SKIN","WING","EMISSIVE_SKIN","EMISSIVE_WING","HELMET","CHESTPLATE","LEGGINGS","BOOTS","GLINT_HELMET","GLINT_CHESTPLATE","GLINT_LEGGINGS","GLINT_BOOTS","Is","In"]);Xa.prototype.toString=function(){return Pb(this)};Xa.prototype.valueOf=Xa.prototype.toString;m.prototype.toString=function(){return Pb(Dp(this))};m.prototype.__teavm_class__=function(){for(var a=
this.constructor,b=0;a.$meta&&a.$meta.item;)++b,a=a.$meta.item;for(a=a===gi()?"boolean":a===ci()?"byte":a===ei()?"short":a===qg()?"char":a===rg()?"int":a===ge()?"long":a===fe()?"float":a===hi()?"double":a.$meta?a.$meta.name||"a/"+a.name:"@"+a.name;0<b--;)a+="[]";return a};if("function"!==typeof BigInt){var Ab=function(k,p){return k.hi===p.hi&&k.lo===p.lo};var Vj=function(k,p){return k.hi!==p.hi||k.lo!==p.lo};var Vg=function(k,p){if(k.hi<p.hi)return!1;if(k.hi>p.hi)return!0;var u=k.lo>>>1,w=p.lo>>>
1;return u!==w?u>w:(k.lo&1)>(p.lo&1)};var Ni=function(k,p){if(k.hi<p.hi)return!1;if(k.hi>p.hi)return!0;var u=k.lo>>>1,w=p.lo>>>1;return u!==w?u>=w:(k.lo&1)>=(p.lo&1)};var yf=function(k,p){if(k.hi>p.hi)return!1;if(k.hi<p.hi)return!0;var u=k.lo>>>1,w=p.lo>>>1;return u!==w?u<w:(k.lo&1)<(p.lo&1)};var ue=function(k,p){if(k.hi>p.hi)return!1;if(k.hi<p.hi)return!0;var u=k.lo>>>1,w=p.lo>>>1;return u!==w?u<=w:(k.lo&1)<=(p.lo&1)};var qa=function(k,p){if(k.hi===k.lo>>31&&p.hi===p.lo>>31)return Ic(k.lo+p.lo);
if(262144>Math.abs(k.hi)&&262144>Math.abs(p.hi))return Ic(Dc(k)+Dc(p));var u=(k.lo&65535)+(p.lo&65535)|0,w=(k.lo>>>16)+(p.lo>>>16)+(u>>16)|0,E=(k.hi&65535)+(p.hi&65535)+(w>>16)|0;return new ua(u&65535|(w&65535)<<16,E&65535|(((k.hi>>>16)+(p.hi>>>16)+(E>>16)|0)&65535)<<16)};var bB=function(k){var p=k.lo+1|0;k=k.hi;0===p&&(k=k+1|0);return new ua(p,k)};var Cc=function(k){return bB(new ua(k.lo^4294967295,k.hi^4294967295))};var gf=function(k,p){if(k.hi===k.lo>>31&&p.hi===p.lo>>31)return Ic(k.lo-p.lo);var u=
(k.lo&65535)-(p.lo&65535)|0,w=(k.lo>>>16)-(p.lo>>>16)+(u>>16)|0,E=(k.hi&65535)-(p.hi&65535)+(w>>16)|0;return new ua(u&65535|(w&65535)<<16,E&65535|(((k.hi>>>16)-(p.hi>>>16)+(E>>16)|0)&65535)<<16)};var Pq=function(k,p){var u=k.hi-p.hi;if(0!==u)return u;u=(k.lo>>>1)-(p.lo>>>1);return 0!==u?u:(k.lo&1)-(p.lo&1)};var wa=function(k,p){var u=Nd(k)===Nd(p);Nd(k)&&(k=Cc(k));Nd(p)&&(p=Cc(p));var w=k.lo&65535,E=k.lo>>>16,A=k.hi&65535;k=k.hi>>>16;var K=p.lo&65535,N=p.lo>>>16,R=p.hi&65535;p=p.hi>>>16;var P=w*K|
0;var Y=(P>>>16&65535)+E*K|0;var L=Y>>>16|0;Y=(Y&65535)+w*N|0;L=L+(Y>>>16)|0;var La=L>>>16;L=(L&65535)+A*K|0;La=La+(L>>>16)|0;L=(L&65535)+E*N|0;La=La+(L>>>16)|0;L=(L&65535)+w*R|0;w=new ua(P&65535|Y<<16,L&65535|((La+(L>>>16)|0)+k*K+A*N+E*R+w*p|0)<<16);return u?w:Cc(w)};var ub=function(k,p){return 262144>Math.abs(k.hi)&&262144>Math.abs(p.hi)?Ic(Dc(k)/Dc(p)):a(k,p)[0]};var qx=function(k,p){return 0<=k.hi&&262144>k.hi&&0<=p.hi&&262144>p.hi?Ic(Dc(k)/Dc(p)):b(k,p)[0]};var Oc=function(k,p){return 262144>
Math.abs(k.hi)&&262144>Math.abs(p.hi)?Ic(Dc(k)%Dc(p)):a(k,p)[1]};var cA=function(k,p){return 0<=k.hi&&262144>k.hi&&0<=p.hi&&262144>p.hi?Ic(Dc(k)/Dc(p)):b(k,p)[1]};function a(k,p){if(0===p.lo&&0===p.hi)throw Error("Division by zero");var u=Nd(k)===Nd(p);Nd(k)&&(k=Cc(k));Nd(p)&&(p=Cc(p));k=new c(k.lo,k.hi,0);p=new c(p.lo,p.hi,0);p=n(k,p);k=new ua(k.lo,k.hi);p=new ua(p.lo,p.hi);return u?[p,k]:[Cc(p),Cc(k)]}function b(k,p){if(0===p.lo&&0===p.hi)throw Error("Division by zero");k=new c(k.lo,k.hi,0);p=new c(p.lo,
p.hi,0);p=n(k,p);k=new ua(k.lo,k.hi);p=new ua(p.lo,p.hi);return[p,k]}var Da=function(k,p){return new ua(k.lo&p.lo,k.hi&p.hi)};var Ug=function(k,p){return new ua(k.lo|p.lo,k.hi|p.hi)};var yc=function(k,p){p&=63;return 0===p?k:32>p?new ua(k.lo<<p,k.lo>>>32-p|k.hi<<p):32===p?new ua(0,k.lo):new ua(0,k.lo<<p-32)};var Bb=function(k,p){p&=63;return 0===p?k:32>p?new ua(k.lo>>>p|k.hi<<32-p,k.hi>>p):32===p?new ua(k.hi,k.hi>>31):new ua(k.hi>>p-32,k.hi>>31)};var fb=function(k,p){p&=63;return 0===p?k:32>p?new ua(k.lo>>>
p|k.hi<<32-p,k.hi>>>p):32===p?new ua(k.hi,0):new ua(k.hi>>>p-32,0)};function c(k,p,u){this.lo=k;this.hi=p;this.sup=u}function d(k,p){var u=k.lo&65535,w=k.lo>>>16,E=k.hi&65535,A=k.hi>>>16,K=p.lo>>>16,N=p.hi&65535,R=p.hi>>>16;u=u-(p.lo&65535)|0;w=w-K+(u>>16)|0;E=E-N+(w>>16)|0;A=A-R+(E>>16)|0;p=k.sup-p.sup+(A>>16)|0;k.lo=u&65535|w<<16;k.hi=E&65535|A<<16;k.sup=p}function e(k,p){var u=k.sup-p.sup;if(0!==u)return u;u=(k.hi>>>1)-(p.hi>>>1);if(0!==u)return u;u=(k.hi&1)-(p.hi&1);if(0!==u)return u;u=(k.lo>>>
1)-(p.lo>>>1);return 0!==u?u:(k.lo&1)-(p.lo&1)}function f(k){for(var p=0,u=16;0<u;)0!==k>>>u&&(k>>>=u,p=p+u|0),u=u/2|0;return 31-p}function h(k,p){0!==p&&(32>p?(k.sup=(k.hi>>>32-p|k.sup<<p)&65535,k.hi=k.lo>>>32-p|k.hi<<p,k.lo<<=p):(32===p?(k.sup=k.hi&65535,k.hi=k.lo):64>p?(k.sup=(k.lo>>>64-p|k.hi<<p-32)&65535,k.hi=k.lo<<p):(k.sup=64===p?k.lo&65535:k.lo<<p-64&65535,k.hi=0),k.lo=0))}function n(k,p){var u=0!==p.hi?f(p.hi):f(p.lo)+32,w=1+(u/16|0),E=u%16;h(p,u);h(k,E);for(E=new c(0,0,0);0<w--;){h(E,16);
var A=((k.hi>>>16)+65536*k.sup)/(p.hi>>>16)|0,K=new c(p.lo,p.hi,p.sup),N=K,R=(N.lo&65535)*A|0,P=(N.lo>>>16)*A|0,Y=(N.hi&65535)*A|0,L=(N.hi>>>16)*A|0,La=N.sup*A|0;P=P+(R>>>16)|0;Y=Y+(P>>>16)|0;L=L+(Y>>>16)|0;N.lo=R&65535|P<<16;N.hi=Y&65535|L<<16;N.sup=(La+(L>>>16)|0)&65535;if(0<=e(K,k))for(;0<e(K,k);)d(K,p),--A;else for(;;){R=N=new c(K.lo,K.hi,K.sup);P=R.lo&65535;Y=R.lo>>>16;L=R.hi&65535;La=R.hi>>>16;var qb=p.lo>>>16,yb=p.hi&65535,ab=p.hi>>>16;P=P+(p.lo&65535)|0;Y=Y+qb+(P>>16)|0;L=L+yb+(Y>>16)|0;La=
La+ab+(L>>16)|0;qb=R.sup+p.sup+(La>>16)|0;R.lo=P&65535|Y<<16;R.hi=L&65535|La<<16;R.sup=qb;if(0<e(N,k))break;K=N;++A}d(k,K);E.lo|=A;h(k,16)}p=u+16;0!==p&&(32===p?(k.lo=k.hi,k.hi=k.sup,k.sup=0):32>p?(k.lo=k.lo>>>p|k.hi<<32-p,k.hi=k.hi>>>p|k.sup<<32-p,k.sup>>>=p):(64===p?(k.lo=k.sup,k.hi=0):64>p?(k.lo=k.hi>>>p-32|k.sup<<64-p,k.hi=k.sup>>>p-32):(k.lo=k.sup>>>p-64,k.hi=0),k.sup=0));return E}}else Ab=function(a,b){return a===b},Vj=function(a,b){return a!==b},Vg=function(a,b){return a>b},Ni=function(a,b){return a>=
b},yf=function(a,b){return a<b},ue=function(a,b){return a<=b},qa=function(a,b){return BigInt.asIntN(64,a+b)},bB=function(a){return BigInt.asIntN(64,a+1)},Cc=function(a){return BigInt.asIntN(64,-a)},gf=function(a,b){return BigInt.asIntN(64,a-b)},Pq=function(a,b){return a<b?-1:a>b?1:0},wa=function(a,b){return BigInt.asIntN(64,a*b)},ub=function(a,b){return BigInt.asIntN(64,a/b)},qx=function(a,b){return BigInt.asIntN(64,BigInt.asUintN(64,a)/BigInt.asUintN(64,b))},Oc=function(a,b){return BigInt.asIntN(64,
a%b)},cA=function(a,b){return BigInt.asIntN(64,BigInt.asUintN(64,a)%BigInt.asUintN(64,b))},Da=function(a,b){return BigInt.asIntN(64,a&b)},Ug=function(a,b){return BigInt.asIntN(64,a|b)},yc=function(a,b){return BigInt.asIntN(64,a<<BigInt(b&63))},Bb=function(a,b){return BigInt.asIntN(64,a>>BigInt(b&63))},fb=function(a,b){return BigInt.asIntN(64,BigInt.asUintN(64,a)>>BigInt(b&63))};pc.prototype.push=function(){for(var a=0;a<arguments.length;++a)this.stack.push(arguments[a]);return this};pc.prototype.s=
pc.prototype.push;pc.prototype.pop=function(){return this.stack.pop()};pc.prototype.l=pc.prototype.pop;pc.prototype.isResuming=function(){return 2===this.status};pc.prototype.isSuspending=function(){return 1===this.status};pc.prototype.suspend=function(a){this.suspendCallback=a;this.status=1};pc.prototype.start=function(a){if(3!==this.status)throw Error("Thread already started");if(null!==za)throw Error("Another thread is running");this.status=0;this.completeCallback=a?a:function(b){if(b instanceof
Error)throw b;};this.run()};pc.prototype.resume=function(){if(null!==za)throw Error("Another thread is running");this.status=2;this.run()};pc.prototype.run=function(){za=this;try{var a=this.runner()}catch(c){a=c}finally{za=null}if(null!==this.suspendCallback){var b=this;a=this.suspendCallback;this.suspendCallback=null;a(function(){b.resume()})}else 0===this.status&&this.completeCallback(a)};var za=null;initCommon=function(a){return function(b,c){b||=[];for(var d=Oa(m,b.length),e=0;e<b.length;++e)d.data[e]=
vb(b[e]);sD(function(){a.call(null,d)},c)}}(function(a){window.commonVersion="1.4.7";a=new Xo;window.rebuildQuads=cs(a,"invoke");a=new Yo;window.encodeAlfalfa=cs(a,"invoke")});initCommon.javaException=function(a){return a instanceof Error&&"object"===typeof a[sg]?a[sg]:null};(function(){var a=Xo.prototype;a.invoke=a.$invoke$exported$0;a=Yo.prototype;a.invoke=a.$invoke$exported$0;a=OA.prototype;a.getLength=a.$getLength$exported$1;a.get=a.$get$exported$0;a=$A.prototype;a.dispatchEvent=a.$dispatchEvent$exported$4;
a.addEventListener=a.$addEventListener$exported$0;a.removeEventListener=a.$removeEventListener$exported$1;a.getLength=a.$getLength$exported$5;a.get=a.$get$exported$2;a.addEventListener=a.$addEventListener$exported$6;a.removeEventListener=a.$removeEventListener$exported$3})()})();

// --- plugin ---
(() => {
  // src/bridge.js
  var SHIM_IDS = {
    skin: "canvas",
    "slim-enabled": "slim",
    "torso2-enabled": "jacket"
  };
  var state = {
    ready: false,
    canvas: null,
    slim: { checked: false },
    jacket: { checked: true },
    rebuildQuads: null,
    encodeAlfalfa: null,
    version: null
  };
  function withShim(fn) {
    const original = document.getElementById;
    document.getElementById = function(id) {
      const key = SHIM_IDS[id];
      if (key) return state[key];
      return original.call(this, id);
    };
    try {
      return fn();
    } finally {
      document.getElementById = original;
    }
  }
  function takeGlobal(name) {
    const value = window[name];
    try {
      delete window[name];
    } catch (e) {
      window[name] = void 0;
    }
    return value;
  }
  function init() {
    if (state.ready) return true;
    if (typeof initCommon !== "function") {
      console.error("[Ears] ears-common.js did not load; initCommon is missing");
      return false;
    }
    state.canvas = document.createElement("canvas");
    state.canvas.width = 64;
    state.canvas.height = 64;
    state.ctx = state.canvas.getContext("2d", { willReadFrequently: true });
    withShim(() => initCommon([]));
    state.version = takeGlobal("commonVersion");
    state.rebuildQuads = takeGlobal("rebuildQuads");
    state.encodeAlfalfa = takeGlobal("encodeAlfalfa");
    if (typeof state.rebuildQuads !== "function") {
      console.error("[Ears] ears-common initialised but did not export rebuildQuads");
      return false;
    }
    state.ready = true;
    return true;
  }
  function commonVersion() {
    return state.version;
  }
  function loadSkin(imageData) {
    state.ctx.clearRect(0, 0, 64, 64);
    state.ctx.putImageData(imageData, 0, 0);
  }
  function buildQuads(imageData, { slim = false, jacket = true } = {}) {
    if (!state.ready && !init()) return { objects: [], alfalfa: {} };
    loadSkin(imageData);
    state.slim.checked = !!slim;
    state.jacket.checked = !!jacket;
    withShim(() => state.rebuildQuads());
    const objects = takeGlobal("renderObjects") || [];
    const rawAlfalfa = takeGlobal("alfalfaData") || {};
    takeGlobal("magicPixels");
    takeGlobal("magicPixelValues");
    const alfalfa = { version: rawAlfalfa.version || 0, data: {} };
    for (const [key, value] of Object.entries(rawAlfalfa)) {
      if (key === "version") continue;
      alfalfa.data[key] = binStringToBytes(value);
    }
    return { objects: Array.from(objects), alfalfa };
  }
  function writeAlfalfa(imageData, alfalfa) {
    if (!state.ready && !init()) return imageData;
    loadSkin(imageData);
    const payload = { version: alfalfa.version || 1 };
    for (const [key, bytes] of Object.entries(alfalfa.data || {})) {
      if (!bytes || !bytes.length) continue;
      payload[key] = bytesToBinString(bytes);
    }
    window.alfalfaData = payload;
    try {
      withShim(() => state.encodeAlfalfa());
    } finally {
      takeGlobal("alfalfaData");
    }
    const result = state.ctx.getImageData(0, 0, 64, 64);
    imageData.data.set(result.data);
    return imageData;
  }
  function binStringToBytes(str) {
    const out = new Uint8Array(str.length);
    for (let i = 0; i < str.length; i++) out[i] = str.charCodeAt(i) & 255;
    return out;
  }
  function bytesToBinString(bytes) {
    let out = "";
    for (let i = 0; i < bytes.length; i++) out += String.fromCharCode(bytes[i] & 255);
    return out;
  }

  // src/codec.js
  var MAGIC_V1 = 15344897;
  var MAGIC_V0 = 4137944;
  var EAR_MODES = ["NONE", "ABOVE", "SIDES", "BEHIND", "AROUND", "FLOPPY", "CROSS", "OUT", "TALL", "TALL_CROSS"];
  var EAR_ANCHORS = ["CENTER", "FRONT", "BACK"];
  var TAIL_MODES = ["NONE", "DOWN", "BACK", "UP", "VERTICAL", "CROSS", "CROSS_OVERLAP", "STAR", "STAR_OVERLAP"];
  var WING_MODES = ["NONE", "SYMMETRIC_DUAL", "SYMMETRIC_SINGLE", "ASYMMETRIC_L", "ASYMMETRIC_R", "ASYMMETRIC_DUAL", "FLAT"];
  var BitReader = class {
    constructor(bytes) {
      this.bytes = bytes;
      this.pos = 0;
      this.data = 0;
      this.index = -1;
    }
    readBit() {
      if (this.index < 0) {
        if (this.pos >= this.bytes.length) throw new Error("EOF");
        this.data = this.bytes[this.pos++];
        this.index = 6;
        return this.data >> 7 & 1;
      }
      this.index--;
      return this.data >> this.index + 1 & 1;
    }
    readBoolean() {
      return this.readBit() === 1;
    }
    read(bits) {
      let result = 0;
      for (let i = 0; i < bits; i++) result = result << 1 | this.readBit();
      return result;
    }
    // Sign-and-magnitude unit value, -1..1
    readSAMUnit(bits) {
      const negative = this.readBoolean();
      const v = this.read(bits);
      const f = v / ((1 << bits) - 1);
      return negative ? -f : f;
    }
    readUnit(bits) {
      return this.read(bits) / ((1 << bits) - 1);
    }
  };
  var BitWriter = class {
    constructor() {
      this.out = [];
      this.buffer = 0;
      this.index = 0;
    }
    writeBit(bit) {
      this.buffer = this.buffer << 1 | bit & 1;
      this.index++;
      if (this.index >= 8) {
        this.out.push(this.buffer & 255);
        this.index = 0;
        this.buffer = 0;
      }
    }
    writeBoolean(v) {
      this.writeBit(v ? 1 : 0);
    }
    write(bits, value) {
      for (let i = bits - 1; i >= 0; i--) this.writeBit(value >>> i & 1);
    }
    writeSAMUnit(bits, value) {
      this.writeBoolean(value < 0);
      const max = (1 << bits) - 1;
      this.write(bits, Math.trunc(Math.abs(value * max)));
    }
    writeUnit(bits, value) {
      const max = (1 << bits) - 1;
      this.write(bits, Math.ceil(value * max));
    }
    finish() {
      while (this.index !== 0) this.writeBit(0);
      return Uint8Array.from(this.out);
    }
  };
  function byOrdinalOr(list, ordinal, fallback) {
    if (ordinal < 0 || ordinal >= list.length) return fallback;
    return list[ordinal];
  }
  function defaultFeatures() {
    return {
      enabled: false,
      earMode: "NONE",
      earAnchor: "CENTER",
      claws: false,
      horn: false,
      tailMode: "NONE",
      tailSegments: 1,
      tailBend0: 0,
      tailBend1: 0,
      tailBend2: 0,
      tailBend3: 0,
      snoutWidth: 0,
      snoutHeight: 1,
      snoutDepth: 1,
      snoutOffset: 0,
      chestSize: 0,
      wingMode: "NONE",
      animateWings: true,
      capeEnabled: false,
      emissive: false
    };
  }
  function detectFormat(imageData) {
    const i = (32 * imageData.width + 0) * 4;
    const d = imageData.data;
    const rgb = d[i] << 16 | d[i + 1] << 8 | d[i + 2];
    if (d[i + 3] === 0) return "none";
    if (rgb === MAGIC_V1) return "v1";
    if (rgb === MAGIC_V0) return "v0";
    return "none";
  }
  function readFeatures(imageData) {
    if (detectFormat(imageData) !== "v1") return null;
    const d = imageData.data;
    const bytes = [];
    for (let y = 0; y < 4; y++) {
      for (let x = 0; x < 4; x++) {
        if (x === 0 && y === 0) continue;
        const i = ((32 + y) * imageData.width + x) * 4;
        bytes.push(d[i], d[i + 1], d[i + 2]);
      }
    }
    const r = new BitReader(Uint8Array.from(bytes));
    const f = defaultFeatures();
    f.enabled = true;
    try {
      r.read(8);
      const ears = r.read(6);
      if (ears === 0) {
        f.earMode = "NONE";
        f.earAnchor = "CENTER";
      } else {
        f.earMode = byOrdinalOr(EAR_MODES, Math.floor((ears - 1) / 3) + 1, "NONE");
        f.earAnchor = byOrdinalOr(EAR_ANCHORS, (ears - 1) % 3, "CENTER");
      }
      f.claws = r.readBoolean();
      f.horn = r.readBoolean();
      f.tailMode = byOrdinalOr(TAIL_MODES, r.read(3), "NONE");
      if (f.tailMode !== "NONE") {
        f.tailSegments = r.read(2) + 1;
        f.tailBend0 = r.readSAMUnit(6) * 90;
        f.tailBend1 = f.tailSegments > 1 ? r.readSAMUnit(6) * 90 : 0;
        f.tailBend2 = f.tailSegments > 2 ? r.readSAMUnit(6) * 90 : 0;
        f.tailBend3 = f.tailSegments > 3 ? r.readSAMUnit(6) * 90 : 0;
      }
      f.snoutWidth = r.read(3);
      if (f.snoutWidth > 0) {
        f.snoutHeight = r.read(2) + 1;
        f.snoutDepth = r.read(3) + 1;
        f.snoutOffset = r.read(3);
        if (f.snoutOffset > 8 - f.snoutHeight) f.snoutOffset = 8 - f.snoutHeight;
      }
      f.chestSize = r.readUnit(5);
      f.wingMode = byOrdinalOr(WING_MODES, r.read(3), "NONE");
      f.animateWings = f.wingMode === "NONE" ? false : r.readBoolean();
      f.capeEnabled = r.readBoolean();
      f.emissive = r.readBoolean();
    } catch (e) {
      return null;
    }
    return f;
  }
  function encodeFeatures(f) {
    const w = new BitWriter();
    w.write(8, 0);
    let ears;
    if (f.earMode === "NONE") {
      ears = 0;
    } else {
      ears = (EAR_MODES.indexOf(f.earMode) - 1) * 3 + EAR_ANCHORS.indexOf(f.earAnchor) + 1;
    }
    w.write(6, ears);
    w.writeBoolean(f.claws);
    w.writeBoolean(f.horn);
    w.write(3, TAIL_MODES.indexOf(f.tailMode));
    if (f.tailMode !== "NONE") {
      w.write(2, f.tailSegments - 1);
      w.writeSAMUnit(6, f.tailBend0 / 90);
      if (f.tailSegments > 1) w.writeSAMUnit(6, f.tailBend1 / 90);
      if (f.tailSegments > 2) w.writeSAMUnit(6, f.tailBend2 / 90);
      if (f.tailSegments > 3) w.writeSAMUnit(6, f.tailBend3 / 90);
    }
    if (f.snoutWidth > 0 && f.snoutHeight > 0 && f.snoutDepth > 0) {
      w.write(3, f.snoutWidth);
      w.write(2, f.snoutHeight - 1);
      w.write(3, f.snoutDepth - 1);
      w.write(3, f.snoutOffset);
    } else {
      w.write(3, 0);
    }
    w.writeUnit(5, f.chestSize);
    w.write(3, WING_MODES.indexOf(f.wingMode));
    if (f.wingMode !== "NONE") w.writeBoolean(f.animateWings);
    w.writeBoolean(f.capeEnabled);
    w.writeBoolean(f.emissive);
    const bytes = w.finish();
    if (bytes.length > 45) throw new Error(`Ears v1 payload is ${bytes.length} bytes; only 45 fit`);
    return bytes;
  }
  function writeFeatures(imageData, f) {
    const payload = encodeFeatures(f);
    const d = imageData.data;
    let p = 0;
    for (let y = 0; y < 4; y++) {
      for (let x = 0; x < 4; x++) {
        const i = ((32 + y) * imageData.width + x) * 4;
        if (x === 0 && y === 0) {
          d[i] = MAGIC_V1 >> 16 & 255;
          d[i + 1] = MAGIC_V1 >> 8 & 255;
          d[i + 2] = MAGIC_V1 & 255;
        } else {
          d[i] = payload[p++] || 0;
          d[i + 1] = payload[p++] || 0;
          d[i + 2] = payload[p++] || 0;
        }
        d[i + 3] = 255;
      }
    }
    return imageData;
  }
  function clearFeatures(imageData) {
    const d = imageData.data;
    for (let y = 0; y < 4; y++) {
      for (let x = 0; x < 4; x++) {
        const i = ((32 + y) * imageData.width + x) * 4;
        d[i] = d[i + 1] = d[i + 2] = d[i + 3] = 0;
      }
    }
    return imageData;
  }
  var Enums = { EAR_MODES, EAR_ANCHORS, TAIL_MODES, WING_MODES };

  // src/codec-v0.js
  var MAGIC_PIXELS = {
    blue: 4137944,
    green: 2349128,
    red: 14164816,
    purple: 12133336,
    cyan: 2349254,
    orange: 14186531,
    pink: 14164919,
    purple2: 14164991,
    white: 16711154,
    gray: 6185050
  };
  var BY_RGB = new Map(Object.entries(MAGIC_PIXELS).map(([name, rgb]) => [rgb, name]));
  var EAR_MODE = { red: "NONE", blue: "ABOVE", green: "SIDES", purple2: "OUT", cyan: "AROUND", orange: "FLOPPY", pink: "CROSS", white: "TALL", gray: "TALL_CROSS", purple: "BEHIND" };
  var EAR_ANCHOR = { blue: "CENTER", green: "FRONT", red: "BACK" };
  var PROTRUSIONS = { blue: [false, false], red: [false, false], green: [true, false], purple: [false, true], cyan: [true, true] };
  var TAIL_MODE = { red: "NONE", blue: "DOWN", green: "BACK", purple: "UP", orange: "VERTICAL", pink: "CROSS", purple2: "CROSS_OVERLAP", white: "STAR", gray: "STAR_OVERLAP" };
  var WING_MODE = { blue: "NONE", red: "NONE", pink: "SYMMETRIC_DUAL", green: "SYMMETRIC_SINGLE", cyan: "ASYMMETRIC_L", orange: "ASYMMETRIC_R", purple: "ASYMMETRIC_DUAL", purple2: "FLAT" };
  var invert = (map, preferred) => {
    const out = {};
    for (const [colour, value] of Object.entries(map)) {
      if (out[value] === void 0 || preferred && preferred[value] === colour) out[value] = colour;
    }
    return out;
  };
  var EAR_MODE_TO_COLOUR = invert(EAR_MODE, { NONE: "red" });
  var EAR_ANCHOR_TO_COLOUR = invert(EAR_ANCHOR);
  var TAIL_MODE_TO_COLOUR = invert(TAIL_MODE, { NONE: "red" });
  var WING_MODE_TO_COLOUR = invert(WING_MODE, { NONE: "red" });
  function pixelIndexToXY(idx) {
    return [idx % 4, 32 + Math.floor(idx / 4)];
  }
  function getPixel(imageData, idx) {
    const [x, y] = pixelIndexToXY(idx);
    const i = (y * imageData.width + x) * 4;
    const d = imageData.data;
    return { a: d[i + 3], r: d[i], g: d[i + 1], b: d[i + 2], rgb: d[i] << 16 | d[i + 1] << 8 | d[i + 2] };
  }
  function setPixel(imageData, idx, r, g, b, a = 255) {
    const [x, y] = pixelIndexToXY(idx);
    const i = (y * imageData.width + x) * 4;
    const d = imageData.data;
    d[i] = r;
    d[i + 1] = g;
    d[i + 2] = b;
    d[i + 3] = a;
  }
  function setMagic(imageData, idx, colourName) {
    const rgb = MAGIC_PIXELS[colourName];
    setPixel(imageData, idx, rgb >> 16 & 255, rgb >> 8 & 255, rgb & 255, 255);
  }
  function magicName(imageData, idx) {
    return BY_RGB.get(getPixel(imageData, idx).rgb) || null;
  }
  function pxValToUnit(i) {
    if (i === 0) return 0;
    let j = i - 128;
    if (j < 0) j -= 1;
    if (j >= 0) j += 1;
    return j / 128;
  }
  function degreesToPxVal(deg, allowZero) {
    if (deg === 0 && allowZero) return 0;
    let val = Math.round(deg / 90 * 128);
    if (val < 0) val++;
    if (val > 0) val--;
    val += 128;
    if (val === 216) val--;
    if (val === 0) val = 1;
    return val & 255;
  }
  function readFeaturesV0(imageData) {
    const f = defaultFeatures();
    f.enabled = true;
    f.earMode = EAR_MODE[magicName(imageData, 1)] ?? "NONE";
    f.earAnchor = EAR_ANCHOR[magicName(imageData, 2)] ?? "CENTER";
    const prot = PROTRUSIONS[magicName(imageData, 3)] || [false, false];
    f.claws = prot[0];
    f.horn = prot[1];
    f.tailMode = TAIL_MODE[magicName(imageData, 4)] ?? "NONE";
    const bend = getPixel(imageData, 5);
    if (bend.rgb === MAGIC_PIXELS.blue) {
      f.tailSegments = 0;
    } else {
      f.tailSegments = 1;
      f.tailBend0 = pxValToUnit(255 - bend.a) * 90;
      f.tailBend1 = pxValToUnit(bend.r) * 90;
      f.tailBend2 = pxValToUnit(bend.g) * 90;
      f.tailBend3 = pxValToUnit(bend.b) * 90;
      if (f.tailBend1 !== 0) {
        f.tailSegments++;
        if (f.tailBend2 !== 0) {
          f.tailSegments++;
          if (f.tailBend3 !== 0) f.tailSegments++;
        }
      }
    }
    if (f.tailSegments < 1) f.tailSegments = 1;
    const snout = getPixel(imageData, 6);
    const etc = getPixel(imageData, 7);
    if (snout.rgb !== MAGIC_PIXELS.blue) {
      f.snoutWidth = Math.min(snout.r, 7);
      f.snoutHeight = Math.min(snout.g, 4);
      f.snoutDepth = Math.min(snout.b, 8);
      f.snoutOffset = etc.g;
      if (f.snoutOffset > 8 - f.snoutHeight) f.snoutOffset = 8 - f.snoutHeight;
    }
    if (f.snoutHeight < 1) f.snoutHeight = 1;
    if (f.snoutDepth < 1) f.snoutDepth = 1;
    if (etc.rgb !== MAGIC_PIXELS.blue) {
      f.chestSize = Math.min(etc.r / 128, 1);
      f.capeEnabled = (etc.b & 16) !== 0;
    }
    f.wingMode = WING_MODE[magicName(imageData, 8)] ?? "NONE";
    f.animateWings = magicName(imageData, 9) !== "red";
    f.emissive = magicName(imageData, 10) === "orange";
    return f;
  }
  function writeFeaturesV0(imageData, f) {
    setMagic(imageData, 0, "blue");
    setMagic(imageData, 1, EAR_MODE_TO_COLOUR[f.earMode] || "red");
    setMagic(imageData, 2, EAR_ANCHOR_TO_COLOUR[f.earAnchor] || "blue");
    setMagic(imageData, 3, f.claws && f.horn ? "cyan" : f.claws ? "green" : f.horn ? "purple" : "red");
    setMagic(imageData, 4, TAIL_MODE_TO_COLOUR[f.tailMode] || "red");
    const segments = f.tailMode === "NONE" ? 0 : Math.max(1, Math.min(4, f.tailSegments));
    let bendA = 255;
    const bendRGB = [0, 0, 0];
    for (let i = 0; i < segments; i++) {
      const value = degreesToPxVal([f.tailBend0, f.tailBend1, f.tailBend2, f.tailBend3][i], i === 0);
      if (i === 0) bendA = 255 - value & 255;
      else bendRGB[i - 1] = value;
    }
    setPixel(imageData, 5, bendRGB[0], bendRGB[1], bendRGB[2], bendA);
    const snoutOn = f.snoutWidth > 0;
    const width = snoutOn ? f.snoutWidth : 0;
    const height = snoutOn ? f.snoutHeight : 0;
    const depth = snoutOn ? f.snoutDepth : 0;
    let offset = snoutOn ? f.snoutOffset : 0;
    if (offset > 8 - height) offset = 8 - height;
    setPixel(imageData, 6, width, height, depth, 255);
    setPixel(imageData, 7, Math.round(Math.min(f.chestSize, 1) * 128), offset, f.capeEnabled ? 16 : 0, 255);
    setMagic(imageData, 8, WING_MODE_TO_COLOUR[f.wingMode] || "red");
    setMagic(imageData, 9, f.wingMode !== "NONE" && f.animateWings ? "blue" : "red");
    setMagic(imageData, 10, f.emissive ? "orange" : "blue");
    return imageData;
  }

  // src/layers.js
  var DATA_LAYER = "Ears Data";
  var MASK_LAYER = "Ears Alfalfa";
  function controlledMask(width, height) {
    const set = new Uint8Array(width * height);
    for (let y = 32; y < 36; y++) {
      for (let x = 0; x < 4; x++) set[y * width + x] = 1;
    }
    return set;
  }
  function findLayer(texture, name) {
    return (texture.layers || []).find((l) => l.name === name) || null;
  }
  function ensureLayer(texture, name, blendMode) {
    let layer = findLayer(texture, name);
    if (!layer) {
      layer = new TextureLayer({ name, offset: [0, 0] }, texture);
      layer.setSize(texture.width, texture.height);
      texture.layers.push(layer);
    }
    if (layer.width !== texture.width || layer.height !== texture.height) {
      layer.setSize(texture.width, texture.height);
    }
    layer.blend_mode = blendMode;
    layer.visible = true;
    layer.opacity = 100;
    return layer;
  }
  function raiseManagedLayers(texture) {
    if (!texture || !texture.layers) return false;
    const data = findLayer(texture, DATA_LAYER);
    const mask = findLayer(texture, MASK_LAYER);
    if (!data && !mask) return false;
    let moved = false;
    for (const layer of [data, mask]) {
      if (!layer) continue;
      const at = texture.layers.indexOf(layer);
      if (at !== -1) texture.layers.splice(at, 1);
      texture.layers.push(layer);
      if (at !== texture.layers.length - 1) moved = true;
    }
    return moved;
  }
  function readBaseComposite(texture) {
    const data = findLayer(texture, DATA_LAYER);
    const mask = findLayer(texture, MASK_LAYER);
    const states = [];
    for (const layer of [data, mask]) {
      if (!layer) continue;
      states.push([layer, layer.visible]);
      layer.visible = false;
    }
    texture.updateLayerChanges(false);
    const base = texture.ctx.getImageData(0, 0, texture.width, texture.height);
    for (const [layer, visible] of states) layer.visible = visible;
    return base;
  }
  function writeThroughLayers(texture, mutate) {
    const width = texture.width;
    const height = texture.height;
    const full = texture.ctx.getImageData(0, 0, width, height);
    const base = readBaseComposite(texture);
    texture.updateLayerChanges(false);
    const desired = new ImageData(new Uint8ClampedArray(full.data), width, height);
    mutate(desired);
    const controlled = controlledMask(width, height);
    const data = ensureLayer(texture, DATA_LAYER, "default");
    const mask = ensureLayer(texture, MASK_LAYER, "alpha_mask");
    raiseManagedLayers(texture);
    const dataImg = data.ctx.createImageData(width, height);
    const maskImg = mask.ctx.createImageData(width, height);
    for (let i = 0; i < controlled.length; i++) {
      const p = i * 4;
      maskImg.data[p] = controlled[i] ? desired.data[p + 3] : 255;
      maskImg.data[p + 1] = 0;
      maskImg.data[p + 2] = 0;
      maskImg.data[p + 3] = 255;
      if (!controlled[i]) continue;
      const rgbDiffers = desired.data[p] !== base.data[p] || desired.data[p + 1] !== base.data[p + 1] || desired.data[p + 2] !== base.data[p + 2];
      const needsOpaqueBase = desired.data[p + 3] !== 255 && base.data[p + 3] !== 255;
      if (rgbDiffers || needsOpaqueBase) {
        dataImg.data[p] = desired.data[p];
        dataImg.data[p + 1] = desired.data[p + 1];
        dataImg.data[p + 2] = desired.data[p + 2];
        dataImg.data[p + 3] = 255;
      }
    }
    data.ctx.clearRect(0, 0, width, height);
    data.ctx.putImageData(dataImg, 0, 0);
    mask.ctx.clearRect(0, 0, width, height);
    mask.ctx.putImageData(maskImg, 0, 0);
    texture.updateLayerChanges(true);
    const result = texture.ctx.getImageData(0, 0, width, height);
    let mismatches = 0;
    for (let i = 0; i < controlled.length; i++) {
      if (!controlled[i]) continue;
      const p = i * 4;
      if (result.data[p + 3] !== desired.data[p + 3]) {
        mismatches++;
        continue;
      }
      if (desired.data[p + 3] === 0) continue;
      if (result.data[p] !== desired.data[p] || result.data[p + 1] !== desired.data[p + 1] || result.data[p + 2] !== desired.data[p + 2]) {
        mismatches++;
      }
    }
    return { ok: mismatches === 0, mismatches };
  }

  // src/skin.js
  var WING_TEXTURE_NAME = "ears_wing";
  var CAPE_TEXTURE_NAME = "ears_cape";
  function getSkinTexture() {
    if (!Project || !Project.textures) return null;
    const candidates = Project.textures.filter(
      (t) => !t.ears_role && t.width === 64 && t.height === 64
    );
    if (!candidates.length) return null;
    return candidates.find((t) => t.selected) || candidates[0];
  }
  var AUX_DISPLAY_NAMES = { [WING_TEXTURE_NAME]: "Ears Wing", [CAPE_TEXTURE_NAME]: "Ears Cape" };
  function getAuxTexture(role) {
    if (!Project || !Project.textures) return null;
    const tagged = Project.textures.find((t) => t.ears_role === role);
    if (tagged) return tagged;
    const named = Project.textures.find((t) => t.name === AUX_DISPLAY_NAMES[role] && !t.ears_role);
    if (named) {
      named.ears_role = role;
      return named;
    }
    return null;
  }
  var ENCODE_REGIONS = [
    [8, 0, 24, 8],
    [0, 8, 8, 16],
    [16, 8, 32, 16],
    [4, 16, 12, 20],
    [20, 16, 36, 20],
    [44, 16, 52, 20],
    [0, 20, 56, 32],
    [20, 48, 28, 52],
    [36, 48, 44, 52],
    [16, 52, 48, 64]
  ];
  function stripAlfalfaAlpha(imageData) {
    let cleaned = 0;
    for (const [x1, y1, x2, y2] of ENCODE_REGIONS) {
      for (let y = y1; y < y2; y++) {
        for (let x = x1; x < x2; x++) {
          const i = (y * imageData.width + x) * 4 + 3;
          const a = imageData.data[i];
          if (a >= 128 && a !== 255) {
            imageData.data[i] = 255;
            cleaned++;
          }
        }
      }
    }
    return cleaned;
  }
  function hasAnyPixels(imageData) {
    if (!imageData) return false;
    const d = imageData.data;
    for (let i = 3; i < d.length; i += 4) {
      if (d[i] !== 0) return true;
    }
    return false;
  }
  function isLayered(texture) {
    return !!(texture && texture.layers_enabled && texture.layers && texture.layers.length);
  }
  function readImageData(texture) {
    if (!texture || !texture.ctx) return null;
    try {
      return texture.ctx.getImageData(0, 0, texture.width, texture.height);
    } catch (e) {
      console.error("[Ears] could not read texture pixels", e);
      return null;
    }
  }
  function flattenTexture(texture) {
    if (!texture || !isLayered(texture)) return false;
    texture.updateLayerChanges(true);
    Undo.initEdit({ textures: [texture], bitmap: true });
    texture.layers_enabled = false;
    texture.selected_layer = null;
    texture.layers.empty();
    texture.updateChangesAfterEdit();
    Undo.finishEdit("Flatten texture for Ears data");
    if (typeof UVEditor !== "undefined" && UVEditor.vue) UVEditor.vue.layer = null;
    if (typeof updateInterfacePanels === "function") updateInterfacePanels();
    if (typeof BARS !== "undefined" && BARS.updateConditions) BARS.updateConditions();
    return true;
  }
  function editTexture(texture, fn, undoName) {
    if (!texture) return false;
    if (isLayered(texture)) {
      Undo.initEdit({ textures: [texture], bitmap: true });
      const { ok, mismatches } = writeThroughLayers(texture, fn);
      Undo.finishEdit(undoName);
      if (ok) return true;
      Blockbench.showMessageBox(
        {
          title: "Ears: layers are covering the data",
          message: `The Ears data couldn't be written through "${texture.name}"'s layers \u2014 ${mismatches} pixel(s) came out wrong, which usually means a layer above "Ears Data" / "Ears Alfalfa" is painting over them.

Move those layers back to the top, or flatten the texture.`,
          buttons: ["Flatten now", "Cancel"],
          confirm: 0,
          cancel: 1
        },
        (result) => {
          if (result === 0 && flattenTexture(texture)) {
            Blockbench.showQuickMessage("Layers flattened \u2014 try that again", 2500);
          }
        }
      );
      return false;
    }
    const imageData = readImageData(texture);
    if (!imageData) return false;
    Undo.initEdit({ textures: [texture], bitmap: true });
    fn(imageData);
    texture.ctx.putImageData(imageData, 0, 0);
    texture.updateChangesAfterEdit();
    Undo.finishEdit(undoName);
    return true;
  }
  function cloneToCanvas(texture, existing) {
    if (!texture) return null;
    const canvas = existing || document.createElement("canvas");
    canvas.width = texture.width;
    canvas.height = texture.height;
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(texture.canvas || texture.img, 0, 0);
    return canvas;
  }
  function imageDataToCanvas(imageData, existing) {
    const canvas = existing || document.createElement("canvas");
    canvas.width = imageData.width;
    canvas.height = imageData.height;
    canvas.getContext("2d").putImageData(imageData, 0, 0);
    return canvas;
  }
  function decodePng(bytes) {
    return new Promise((resolve, reject) => {
      if (!bytes || !bytes.length) return resolve(null);
      const blob = new Blob([bytes], { type: "image/png" });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext("2d");
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(img, 0, 0);
        URL.revokeObjectURL(url);
        resolve(canvas);
      };
      img.onerror = (e) => {
        URL.revokeObjectURL(url);
        reject(e);
      };
      img.src = url;
    });
  }
  function encodePng(canvas) {
    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (!blob) return reject(new Error("toBlob returned null"));
        blob.arrayBuffer().then((buf) => resolve(new Uint8Array(buf)), reject);
      }, "image/png");
    });
  }
  async function upsertAuxTexture(role, canvas, displayName) {
    let texture = getAuxTexture(role);
    const dataUrl = canvas.toDataURL("image/png");
    if (!texture) {
      texture = new Texture({ name: displayName, id: role }).fromDataURL(dataUrl).add(false);
      texture.ears_role = role;
    } else {
      texture.fromDataURL(dataUrl);
    }
    texture.uv_width = canvas.width;
    texture.uv_height = canvas.height;
    return texture;
  }
  function removeAuxTexture(role) {
    const texture = getAuxTexture(role);
    if (texture) texture.remove(true);
  }
  function bindCubesToSkin(texture) {
    if (!texture || typeof Cube === "undefined") return 0;
    let changed = 0;
    for (const cube of Cube.all) {
      if (!cube.faces) continue;
      for (const key in cube.faces) {
        const face = cube.faces[key];
        if (face && face.texture !== texture.uuid) {
          face.texture = texture.uuid;
          changed++;
        }
      }
    }
    if (changed && typeof Canvas !== "undefined" && Canvas.updateAllFaces) Canvas.updateAllFaces();
    return changed;
  }

  // src/regions.js
  var TEXTURE_SIZES = {
    skin: [64, 64],
    emissive_skin: [64, 64],
    wing: [20, 16],
    emissive_wing: [20, 16],
    cape: [20, 16]
  };
  function computeRegions(objects) {
    const seen = /* @__PURE__ */ new Map();
    for (const o of objects || []) {
      if (o.type !== "quad" || !o.uvs) continue;
      const size = TEXTURE_SIZES[o.texture];
      if (!size) continue;
      let minU = Infinity, maxU = -Infinity, minV = Infinity, maxV = -Infinity;
      for (const [u, v] of o.uvs) {
        if (u < minU) minU = u;
        if (u > maxU) maxU = u;
        if (v < minV) minV = v;
        if (v > maxV) maxV = v;
      }
      const x = Math.round(minU * size[0]);
      const y = Math.round(minV * size[1]);
      const w = Math.round((maxU - minU) * size[0]);
      const h = Math.round((maxV - minV) * size[1]);
      if (w <= 0 || h <= 0) continue;
      const key = `${o.texture}:${x},${y},${w},${h}`;
      if (!seen.has(key)) seen.set(key, { texture: o.texture, x, y, w, h });
    }
    return [...seen.values()].sort(
      (a, b) => a.texture.localeCompare(b.texture) || a.y - b.y || a.x - b.x
    );
  }
  function countEmpty(imageData, region) {
    let empty = 0;
    for (let y = region.y; y < region.y + region.h; y++) {
      for (let x = region.x; x < region.x + region.w; x++) {
        if (x < 0 || y < 0 || x >= imageData.width || y >= imageData.height) continue;
        if (imageData.data[(y * imageData.width + x) * 4 + 3] === 0) empty++;
      }
    }
    return empty;
  }
  function summarise(regions, imageData) {
    const skin = regions.filter((r) => r.texture === "skin");
    let total = 0;
    let empty = 0;
    for (const r of skin) {
      total += r.w * r.h;
      if (imageData) empty += countEmpty(imageData, r);
    }
    return { count: skin.length, total, empty };
  }
  function fillEmptyRegions(imageData, regions, { onlyEmpty = true } = {}) {
    const skin = regions.filter((r) => r.texture === "skin");
    let painted = 0;
    skin.forEach((region, index) => {
      const hue = index * 47 % 360;
      const [r, g, b] = hslToRgb(hue / 360, 0.6, 0.55);
      for (let y = region.y; y < region.y + region.h; y++) {
        for (let x = region.x; x < region.x + region.w; x++) {
          if (x < 0 || y < 0 || x >= imageData.width || y >= imageData.height) continue;
          const i = (y * imageData.width + x) * 4;
          if (onlyEmpty && imageData.data[i + 3] !== 0) continue;
          const shade = (x + y) % 2 === 0 ? 1 : 0.88;
          imageData.data[i] = Math.round(r * shade);
          imageData.data[i + 1] = Math.round(g * shade);
          imageData.data[i + 2] = Math.round(b * shade);
          imageData.data[i + 3] = 255;
          painted++;
        }
      }
    });
    return painted;
  }
  function hslToRgb(h, s, l) {
    const f = (n) => {
      const k = (n + h * 12) % 12;
      const a = s * Math.min(l, 1 - l);
      return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))));
    };
    return [f(0), f(8), f(4)];
  }

  // src/presets.js
  var HEAD_AND_BODY = `
			{
				"name": "Waist",
				"color": 0,
				"pivot": [0, 12, 0],
				"pose": [0, 0, 0]
			},
			{
				"name": "Head",
				"parent": "Waist",
				"color": 1,
				"pivot": [0, 24, 0],
				"pose": [-6, 5, 0],
				"cubes": [
					{"name": "Head", "origin": [-4, 24, -4], "size": [8, 8, 8], "uv": [0, 0]},
					{"name": "Hat Layer", "visibility": false, "origin": [-4, 24, -4], "size": [8, 8, 8], "uv": [32, 0], "inflate": 0.5, "layer": true}
				]
			},
			{
				"name": "Body",
				"parent": "Waist",
				"color": 3,
				"pivot": [0, 24, 0],
				"cubes": [
					{"name": "Body", "origin": [-4, 12, -2], "size": [8, 12, 4], "uv": [16, 16]},
					{"name": "Body Layer", "visibility": false, "origin": [-4, 12, -2], "size": [8, 12, 4], "uv": [16, 32], "inflate": 0.25, "layer": true}
				]
			}`;
  var LEGS = `
			{
				"name": "Right Leg",
				"color": 6,
				"pivot": [-1.9, 12, 0],
				"pose": [11, 0, 2],
				"cubes": [
					{"name": "Right Leg", "origin": [-3.9, 0, -2], "size": [4, 12, 4], "uv": [0, 16]},
					{"name": "Right Leg Layer", "visibility": false, "origin": [-3.9, 0, -2], "size": [4, 12, 4], "uv": [0, 32], "inflate": 0.25, "layer": true}
				]
			},
			{
				"name": "Left Leg",
				"color": 7,
				"pivot": [1.9, 12, 0],
				"pose": [-10, 0, -2],
				"cubes": [
					{"name": "Left Leg", "origin": [-0.1, 0, -2], "size": [4, 12, 4], "uv": [16, 48]},
					{"name": "Left Leg Layer", "visibility": false, "origin": [-0.1, 0, -2], "size": [4, 12, 4], "uv": [0, 48], "inflate": 0.25, "layer": true}
				]
			}`;
  var arms = (width, rightX, leftX) => `
			{
				"name": "Right Arm",
				"parent": "Waist",
				"color": 5,
				"pivot": [-5, 22, 0],
				"pose": [-10, 0, 0],
				"cubes": [
					{"name": "Right Arm", "origin": [${rightX}, 12, -2], "size": [${width}, 12, 4], "uv": [40, 16]},
					{"name": "Right Arm Layer", "visibility": false, "origin": [${rightX}, 12, -2], "size": [${width}, 12, 4], "uv": [40, 32], "inflate": 0.25, "layer": true}
				]
			},
			{
				"name": "Left Arm",
				"parent": "Waist",
				"color": 0,
				"pivot": [5, 22, 0],
				"pose": [12, 0, 0],
				"cubes": [
					{"name": "Left Arm", "origin": [${leftX}, 12, -2], "size": [${width}, 12, 4], "uv": [32, 48]},
					{"name": "Left Arm Layer", "visibility": false, "origin": [${leftX}, 12, -2], "size": [${width}, 12, 4], "uv": [48, 48], "inflate": 0.25, "layer": true}
				]
			}`;
  var model = (name, armWidth, rightX, leftX) => `{
		"name": "${name}",
		"texturewidth": 64,
		"textureheight": 64,
		"eyes": [[9, 11], [13, 11]],
		"bones": [${HEAD_AND_BODY},${arms(armWidth, rightX, leftX)},${LEGS}
		]
	}`;
  var MODELS = {
    steve: {
      id: "steve",
      display_name: "Player - Wide",
      slim: false,
      model: model("steve", 4, -8, 4)
    },
    alex: {
      id: "alex",
      display_name: "Player - Slim",
      slim: true,
      model: model("alex", 3, -7, 4)
    }
  };
  function getModel(id) {
    return MODELS[id] || MODELS.steve;
  }
  var FEATURE_PRESETS = {
    none: { label: "None (all off)", features: {} },
    fox: {
      label: "Fox",
      features: { earMode: "ABOVE", earAnchor: "CENTER", claws: true, tailMode: "DOWN", tailSegments: 2, tailBend0: 30, tailBend1: -20, snoutWidth: 3, snoutHeight: 2, snoutDepth: 4, snoutOffset: 1 }
    },
    cat: {
      label: "Cat",
      features: { earMode: "ABOVE", earAnchor: "CENTER", claws: true, tailMode: "UP", tailSegments: 3, tailBend0: -20, tailBend1: -20, tailBend2: -20, snoutWidth: 2, snoutHeight: 1, snoutDepth: 2, snoutOffset: 2 }
    },
    bunny: {
      label: "Bunny",
      features: { earMode: "TALL", earAnchor: "CENTER", tailMode: "DOWN", tailSegments: 1, snoutWidth: 2, snoutHeight: 2, snoutDepth: 2, snoutOffset: 2 }
    },
    wolf: {
      label: "Wolf",
      features: { earMode: "CROSS", earAnchor: "CENTER", claws: true, tailMode: "BACK", tailSegments: 2, tailBend0: 15, tailBend1: 15, snoutWidth: 4, snoutHeight: 2, snoutDepth: 5, snoutOffset: 1 }
    },
    deer: {
      label: "Deer",
      features: { earMode: "OUT", earAnchor: "CENTER", horn: true, tailMode: "UP", tailSegments: 1, snoutWidth: 3, snoutHeight: 2, snoutDepth: 3, snoutOffset: 1 }
    },
    floppy: {
      label: "Floppy-eared",
      features: { earMode: "FLOPPY", earAnchor: "CENTER", tailMode: "DOWN", tailSegments: 2, tailBend0: 20, tailBend1: 20 }
    },
    winged: {
      label: "Winged",
      features: { earMode: "ABOVE", earAnchor: "CENTER", wingMode: "SYMMETRIC_DUAL", animateWings: true }
    }
  };

  // src/format.js
  var pendingAlfalfa = null;
  function takePendingAlfalfa() {
    const value = pendingAlfalfa;
    pendingAlfalfa = null;
    return value;
  }
  var FORMAT_ID = "ears_skin";
  var SKIN_ACTIONS = [
    "toggle_skin_layer",
    "convert_minecraft_skin_variant",
    "explode_skin_model",
    "custom_skin_poses",
    "add_custom_skin_pose"
  ];
  var patched = [];
  function patchSkinActions() {
    for (const id of SKIN_ACTIONS) {
      const item = BarItems[id];
      const formats = item && item.condition && item.condition.formats;
      if (!Array.isArray(formats) || formats.includes(FORMAT_ID)) continue;
      formats.push(FORMAT_ID);
      patched.push(formats);
    }
  }
  function unpatchSkinActions() {
    for (const formats of patched) {
      const i = formats.indexOf(FORMAT_ID);
      if (i !== -1) formats.splice(i, 1);
    }
    patched.length = 0;
  }
  var EAR_MODES2 = { NONE: "None", ABOVE: "Above", SIDES: "Sides", OUT: "Out", AROUND: "Around", FLOPPY: "Floppy", CROSS: "Cross", TALL: "Tall", TALL_CROSS: "Tall Cross", BEHIND: "Behind (old)" };
  var EAR_ANCHORS2 = { CENTER: "Center", FRONT: "Front", BACK: "Back" };
  var TAIL_MODES2 = { NONE: "None", DOWN: "Down", BACK: "Back", UP: "Up", VERTICAL: "Vertical", CROSS: "Cross", CROSS_OVERLAP: "Overlapping Cross", STAR: "Star", STAR_OVERLAP: "Overlapping Star" };
  var WING_MODES2 = { NONE: "None", SYMMETRIC_DUAL: "Symmetric Dual", SYMMETRIC_SINGLE: "Symmetric Single", ASYMMETRIC_L: "Asymmetric Single (Left)", ASYMMETRIC_R: "Asymmetric Single (Right)", ASYMMETRIC_DUAL: "Asymmetric Dual", FLAT: "Flat" };
  var PROTRUSIONS2 = { none: "None", claws: "Claws", horn: "Horn", both: "Claws & Horn" };
  var dialog = null;
  var suppressPresetReset = false;
  var lastInspectedFile = null;
  var detectedFeatures = null;
  var importedSkin = null;
  function getFileFieldContent(dlg) {
    const field = dlg && dlg.form && dlg.form.form_data && dlg.form.form_data.texture_file;
    if (!field) return null;
    const content = field.content;
    if (!content) return null;
    return {
      name: field.file && field.file.name || (typeof field.value === "string" ? field.value.split(/[\\/]/).pop() : null) || "skin.png",
      content
    };
  }
  function toDataURL(file) {
    if (!file) return null;
    const content = file.content;
    if (typeof content === "string") {
      return content.startsWith("data:") ? content : `data:image/png;base64,${content}`;
    }
    if (!content) return null;
    const bytes = content instanceof Uint8Array ? content : new Uint8Array(content);
    let binary = "";
    for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
    return `data:image/png;base64,${btoa(binary)}`;
  }
  function decodeToImageData(dataUrl) {
    return new Promise((resolve, reject) => {
      const url = dataUrl;
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(img, 0, 0);
        resolve(ctx.getImageData(0, 0, canvas.width, canvas.height));
      };
      img.onerror = reject;
      img.src = url;
    });
  }
  async function inspectImportedSkin(file, dlg) {
    try {
      const dataUrl = toDataURL(file);
      if (!dataUrl) return;
      const imageData = await decodeToImageData(dataUrl);
      importedSkin = { name: file.name, dataUrl };
      if (imageData.width !== 64 || imageData.height !== 64) {
        importedSkin = null;
        Blockbench.showQuickMessage(
          `That skin is ${imageData.width}x${imageData.height}; Ears needs a 64x64 skin`,
          3500
        );
        return;
      }
      pendingAlfalfa = null;
      try {
        const found = buildQuads(imageData, {}).alfalfa;
        const entries = Object.keys(found.data || {}).filter((k) => found.data[k] && found.data[k].length);
        if (entries.length) {
          const cleaned = new ImageData(
            new Uint8ClampedArray(imageData.data),
            imageData.width,
            imageData.height
          );
          if (stripAlfalfaAlpha(cleaned) > 0) {
            importedSkin = { name: file.name, dataUrl: imageDataToCanvas(cleaned).toDataURL("image/png") };
          }
          pendingAlfalfa = found;
        }
      } catch (e) {
        console.error("[Ears] could not extract embedded wing/cape data", e);
      }
      const version = detectFormat(imageData);
      if (version === "none") {
        detectedFeatures = null;
        return;
      }
      const features = version === "v1" ? readFeatures(imageData) : readFeaturesV0(imageData);
      if (!features) return;
      detectedFeatures = features;
      suppressPresetReset = true;
      dlg.setFormValues({ ...featuresToForm(features), ears_enabled: true, data_format: version }, false);
      suppressPresetReset = false;
      dlg.last_preset = dlg.getFormResult().preset;
      Blockbench.showQuickMessage(`Found Ears ${version} data in that skin \u2014 settings filled in`, 3e3);
    } catch (e) {
      console.error("[Ears] could not inspect the imported skin", e);
    }
  }
  function formToFeatures(form) {
    const f = defaultFeatures();
    f.enabled = form.ears_enabled;
    f.earMode = form.ear_mode;
    f.earAnchor = form.ear_anchor;
    f.claws = form.protrusions === "claws" || form.protrusions === "both";
    f.horn = form.protrusions === "horn" || form.protrusions === "both";
    f.tailMode = form.tail_mode;
    f.tailSegments = form.tail_segments;
    f.snoutWidth = form.snout ? form.snout_width : 0;
    f.snoutHeight = form.snout_height;
    f.snoutDepth = form.snout_depth;
    f.snoutOffset = form.snout_offset;
    f.chestSize = form.chest_size;
    f.wingMode = form.wing_mode;
    f.animateWings = form.animate_wings;
    f.capeEnabled = form.cape;
    f.emissive = form.emissive;
    if (f.snoutOffset > 8 - f.snoutHeight) f.snoutOffset = 8 - f.snoutHeight;
    return f;
  }
  function featuresToForm(features) {
    const protrusions = features.claws && features.horn ? "both" : features.claws ? "claws" : features.horn ? "horn" : "none";
    return {
      ear_mode: features.earMode ?? "NONE",
      ear_anchor: features.earAnchor ?? "CENTER",
      protrusions,
      tail_mode: features.tailMode ?? "NONE",
      tail_segments: features.tailSegments ?? 1,
      snout: (features.snoutWidth ?? 0) > 0,
      snout_width: features.snoutWidth || 3,
      snout_height: features.snoutHeight || 2,
      snout_depth: features.snoutDepth || 3,
      snout_offset: features.snoutOffset ?? 1,
      chest_size: features.chestSize ?? 0,
      wing_mode: features.wingMode ?? "NONE",
      animate_wings: features.animateWings ?? true,
      cape: features.capeEnabled ?? false,
      emissive: features.emissive ?? false
    };
  }
  function buildDialog() {
    const presetOptions = {};
    for (const [id, p] of Object.entries(FEATURE_PRESETS)) presetOptions[id] = p.label;
    const modelOptions = {};
    for (const [id, m] of Object.entries(MODELS)) modelOptions[id] = m.display_name;
    dialog = new Dialog(`${FORMAT_ID}_setup`, {
      title: "New Ears Skin",
      width: 620,
      form: {
        model: { label: "Player model", type: "select", default: "steve", options: modelOptions },
        texture_source: {
          label: "Texture",
          type: "select",
          default: "template",
          options: { template: "UV template", blank: "Blank (transparent)", file: "Import a PNG\u2026" }
        },
        // `readtype: 'image'` is essential -- without it Blockbench defaults to
        // readAsText and a PNG comes back as mangled text, which silently
        // produces a blank texture.
        texture_file: {
          label: "Skin file",
          type: "file",
          extensions: ["png"],
          filetype: "PNG",
          readtype: "image",
          condition: (form) => form.texture_source === "file"
        },
        // Blockbench checkboxes read `value`, not `default`.
        pose: { label: "Start in a natural pose", type: "checkbox", value: true },
        ears_line: "_",
        preset: { label: "Starting preset", type: "select", default: "none", options: presetOptions },
        ears_enabled: { label: "Ears enabled", type: "checkbox", value: true },
        ear_mode: { label: "Ear mode", type: "select", default: "NONE", options: EAR_MODES2, condition: (form) => form.ears_enabled },
        ear_anchor: { label: "Ear anchor", type: "select", default: "CENTER", options: EAR_ANCHORS2, condition: (form) => form.ears_enabled && form.ear_mode !== "NONE" && form.ear_mode !== "BEHIND" },
        protrusions: { label: "Protrusions", type: "select", default: "none", options: PROTRUSIONS2, condition: (form) => form.ears_enabled },
        tail_mode: { label: "Tail", type: "select", default: "NONE", options: TAIL_MODES2, condition: (form) => form.ears_enabled },
        tail_segments: { label: "Tail segments", type: "number", default: 1, min: 1, max: 4, step: 1, condition: (form) => form.ears_enabled && form.tail_mode !== "NONE" },
        snout: { label: "Snout", type: "checkbox", value: false, condition: (form) => form.ears_enabled },
        snout_width: { label: "Snout width", type: "number", default: 3, min: 1, max: 7, step: 1, condition: (form) => form.ears_enabled && form.snout },
        snout_height: { label: "Snout height", type: "number", default: 2, min: 1, max: 4, step: 1, condition: (form) => form.ears_enabled && form.snout },
        snout_depth: { label: "Snout length", type: "number", default: 3, min: 1, max: 8, step: 1, condition: (form) => form.ears_enabled && form.snout },
        snout_offset: { label: "Snout offset", type: "number", default: 1, min: 0, max: 7, step: 1, condition: (form) => form.ears_enabled && form.snout },
        chest_size: { label: "Chest size", type: "number", default: 0, min: 0, max: 1, step: 0.05, condition: (form) => form.ears_enabled },
        wing_mode: { label: "Wings", type: "select", default: "NONE", options: WING_MODES2, condition: (form) => form.ears_enabled },
        animate_wings: { label: "Animate wings", type: "checkbox", value: true, condition: (form) => form.ears_enabled && form.wing_mode !== "NONE" },
        cape: { label: "Cape", type: "checkbox", value: false, condition: (form) => form.ears_enabled },
        emissive: { label: "Emissive palette", type: "checkbox", value: false, condition: (form) => form.ears_enabled },
        format_line: "_",
        data_format: {
          label: "Data format",
          type: "select",
          default: "v0",
          options: { v0: "v0 \u2014 Pixelwise (matches the web tool)", v1: "v1 \u2014 Binary" },
          condition: (form) => form.ears_enabled
        },
        note: {
          type: "info",
          text: "Ears reads its shapes from unused regions of the skin, so turning a feature on gives you geometry with nothing drawn on it yet. The Ears panel shows exactly which pixels each feature uses once the project is open."
        }
      },
      onFormChange(form) {
        if (suppressPresetReset) return;
        const file = form.texture_source === "file" ? getFileFieldContent(this) : null;
        const fileKey = file ? `${file.name}:${String(file.content).length}` : null;
        if (fileKey && fileKey !== lastInspectedFile) {
          lastInspectedFile = fileKey;
          inspectImportedSkin(file, this);
        }
        if (!fileKey) {
          lastInspectedFile = null;
          detectedFeatures = null;
          importedSkin = null;
          pendingAlfalfa = null;
        }
        if (this.last_preset !== form.preset) {
          this.last_preset = form.preset;
          const preset = FEATURE_PRESETS[form.preset];
          if (preset) {
            suppressPresetReset = true;
            this.setFormValues(featuresToForm({ ...defaultFeatures(), ...preset.features }), false);
            suppressPresetReset = false;
            detectedFeatures = null;
          }
        }
      },
      onConfirm(form) {
        dialog.hide();
        createProject(form);
      }
    });
    return dialog;
  }
  function textureArgument(form) {
    if (form.texture_source === "file") {
      if (importedSkin && importedSkin.dataUrl) {
        return { name: importedSkin.name, content: importedSkin.dataUrl };
      }
      Blockbench.showMessageBox({
        title: "Ears Skin",
        message: "That skin couldn't be read, so the project was created with the UV template instead.\n\nPick the file again, or import it afterwards with Texture > Import."
      });
      return true;
    }
    if (form.texture_source === "blank") return false;
    return true;
  }
  function createProject(form) {
    const preset = getModel(form.model);
    if (!newProject(Formats[FORMAT_ID])) return;
    Project.name = "ears_skin";
    Project.skin_model = preset.id;
    Project.skin_slim = preset.slim;
    Project.ears_data_format = form.data_format || "v0";
    Codecs.skin_model.parse(JSON.parse(preset.model), 1, textureArgument(form), form.pose !== false);
    if (form.texture_source === "blank") {
      const canvas = document.createElement("canvas");
      canvas.width = 64;
      canvas.height = 64;
      new Texture({ name: "skin" }).fromDataURL(canvas.toDataURL("image/png")).add(false);
    }
    const features = form.ears_enabled ? formToFeatures(form) : null;
    const unchanged = features && detectedFeatures && JSON.stringify(features) === JSON.stringify(detectedFeatures);
    whenTextureReady((texture) => {
      bindCubesToSkin(texture);
      if (features && !unchanged) {
        applyFeatures(features, Project.ears_data_format, texture);
      } else {
        Blockbench.dispatchEvent("edit_texture", { texture });
      }
      Blockbench.dispatchEvent("ears_project_created", { project: Project });
    });
  }
  function findSkinTexture() {
    if (!Project || !Project.textures) return null;
    return Project.textures.find(
      (t) => !t.ears_role && t.width === 64 && t.height === 64 && t.canvas && t.canvas.width === 64
    ) || null;
  }
  function whenTextureReady(callback, attempts = 80) {
    const texture = findSkinTexture();
    if (texture) {
      callback(texture);
      return;
    }
    if (attempts <= 0) {
      console.warn("[Ears] timed out waiting for the skin texture to load");
      return;
    }
    setTimeout(() => whenTextureReady(callback, attempts - 1), 25);
  }
  function applyFeatures(features, writeFormat = "v0", target = null) {
    const texture = target || findSkinTexture();
    if (!texture || !texture.ctx) return false;
    const imageData = texture.ctx.getImageData(0, 0, 64, 64);
    if (writeFormat === "v1") writeFeatures(imageData, features);
    else writeFeaturesV0(imageData, features);
    texture.ctx.putImageData(imageData, 0, 0);
    texture.updateChangesAfterEdit();
    Blockbench.dispatchEvent("edit_texture", { texture });
    return true;
  }
  var format = null;
  function registerFormat() {
    const existing = Formats[FORMAT_ID];
    if (existing) {
      try {
        existing.delete();
      } catch (e) {
        console.warn("[Ears] could not remove the previous format", e);
      }
    }
    buildDialog();
    format = new ModelFormat({
      id: FORMAT_ID,
      name: "Ears Skin",
      description: "Minecraft skin with live Ears features",
      icon: "pets",
      category: "minecraft",
      target: "Minecraft: Java Edition",
      show_on_start_screen: true,
      confidential: false,
      // Matches the built-in skin format, which is what makes the native skin
      // editing experience -- box UV, one texture, bone rig, centred grid.
      box_uv: true,
      optional_box_uv: false,
      // Not single_texture: the wing and cape are genuinely separate images
      // (whole PNGs smuggled in the skin's alpha channel), and they need their
      // own UV space so their geometry can be painted too.
      single_texture: false,
      per_texture_uv_size: true,
      bone_rig: true,
      centered_grid: true,
      integer_size: true,
      block_size: 16,
      forward_direction: "-z",
      rotate_cubes: false,
      stretch_cubes: false,
      // Ears geometry is built as real Mesh elements so it can be painted in 3D,
      // selected, hidden, moved and deleted like any other part of the model.
      meshes: true,
      locators: false,
      billboards: false,
      bounding_boxes: false,
      texture_meshes: false,
      uv_rotation: false,
      java_face_properties: false,
      cullfaces: false,
      animated_textures: false,
      texture_folder: false,
      can_convert_to: false,
      model_identifier: false,
      // Modes: painting and posing, no animation or display settings -- same as
      // the built-in skin format.
      edit_mode: false,
      paint_mode: true,
      pose_mode: true,
      display_mode: false,
      animation_mode: false,
      format_page: {
        content: [
          { type: "h3", text: "Ears Skin" },
          {
            text: "A Minecraft player skin with [Ears](https://ears.y2k.diy) features previewed as real 3D geometry. Set the ears, tail, snout, horns, claws and wings up front, then paint and pose the skin with Blockbench's normal tools \u2014 the Ears geometry updates as you go.\n\nThe configuration is stored in the skin's own pixels, so exporting the texture is all you need to do; upload it to Mojang and the Ears mod reads it back."
          }
        ]
      },
      new() {
        lastInspectedFile = null;
        detectedFeatures = null;
        importedSkin = null;
        pendingAlfalfa = null;
        dialog.show();
        dialog.last_preset = void 0;
        return true;
      }
    });
    return format;
  }
  function unregisterFormat() {
    if (dialog) dialog.delete();
    if (format) format.delete();
    dialog = null;
    format = null;
  }

  // src/renderer.js
  var PART_ALIASES = {
    head: ["head"],
    torso: ["body", "torso"],
    left_arm: ["left arm", "leftarm", "arm_left"],
    right_arm: ["right arm", "rightarm", "arm_right"],
    left_leg: ["left leg", "leftleg", "leg_left"],
    right_leg: ["right leg", "rightleg", "leg_right"]
  };
  var normalise = (s) => String(s || "").toLowerCase().replace(/[_\-]+/g, " ").trim();
  function isLayerCube(cube) {
    const n = normalise(cube.name);
    return n.includes("layer") || n.includes("hat") || n.includes("jacket") || n.includes("sleeve");
  }
  function resolvePart(partName) {
    const aliases = PART_ALIASES[partName];
    if (!aliases) return null;
    let group = null;
    for (const g of Group.all) {
      if (aliases.includes(normalise(g.name))) {
        group = g;
        break;
      }
    }
    if (!group || !group.mesh) return null;
    const children = group.children ? group.children.filter((c) => c instanceof Cube) : [];
    let cube = children.find((c) => !isLayerCube(c)) || children[0];
    if (!cube) return null;
    return { group, cube };
  }
  function isMirroredOnX() {
    for (const group of Group.all) {
      const name = normalise(group.name);
      if (name === "right arm" || name === "right leg") return group.origin[0] > 0;
      if (name === "left arm" || name === "left leg") return group.origin[0] < 0;
    }
    return false;
  }
  function buildAnchorMatrix(part, mirrored) {
    const [ox, oy, oz] = part.group.origin;
    const anchorX = mirrored ? part.cube.to[0] : part.cube.from[0];
    return new THREE.Matrix4().makeTranslation(anchorX - ox, part.cube.from[1] - oy, part.cube.from[2] - oz).multiply(new THREE.Matrix4().makeScale(mirrored ? -1 : 1, -1, 1));
  }
  function applyMoves(matrix, moves, parts, mirrored) {
    let anchored = null;
    for (const m of moves) {
      switch (m.type) {
        case "anchor": {
          const part = parts.get(m.part) || resolvePart(m.part);
          if (!part) return null;
          parts.set(m.part, part);
          anchored = part;
          matrix.copy(buildAnchorMatrix(part, mirrored));
          break;
        }
        case "translate":
          matrix.multiply(new THREE.Matrix4().makeTranslation(m.x, m.y, m.z));
          break;
        case "scale":
          matrix.multiply(new THREE.Matrix4().makeScale(m.x || 1e-6, m.y || 1e-6, m.z || 1e-6));
          break;
        case "rotate": {
          const axis = new THREE.Vector3(m.x, m.y, m.z);
          if (axis.lengthSq() === 0) break;
          matrix.multiply(new THREE.Matrix4().makeRotationAxis(axis.normalize(), m.ang * Math.PI / 180));
          break;
        }
        default:
          break;
      }
    }
    return anchored;
  }
  function buildQuadGeometry(width, height, uvs) {
    const geom = new THREE.BufferGeometry();
    const positions = new Float32Array([
      0,
      0,
      0,
      0,
      height,
      0,
      width,
      0,
      0,
      width,
      height,
      0
    ]);
    const uv = new Float32Array([
      uvs[3][0],
      1 - uvs[3][1],
      uvs[0][0],
      1 - uvs[0][1],
      uvs[2][0],
      1 - uvs[2][1],
      uvs[1][0],
      1 - uvs[1][1]
    ]);
    geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geom.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    geom.setIndex([0, 1, 2, 2, 1, 3]);
    geom.computeVertexNormals();
    return geom;
  }
  var EarsPreview = class {
    constructor() {
      this.meshes = [];
      this.materials = /* @__PURE__ */ new Map();
      this.textures = /* @__PURE__ */ new Map();
      this.missingParts = /* @__PURE__ */ new Set();
    }
    /** Register/replace a THREE texture for one of ears-common's TexSource names. */
    setTexture(name, canvas) {
      const existing = this.textures.get(name);
      if (existing && existing.image === canvas) {
        existing.needsUpdate = true;
        return;
      }
      if (existing) existing.dispose();
      if (!canvas) {
        this.textures.delete(name);
        return;
      }
      const tex = new THREE.CanvasTexture(canvas);
      tex.magFilter = THREE.NearestFilter;
      tex.minFilter = THREE.NearestFilter;
      tex.generateMipmaps = false;
      this.textures.set(name, tex);
      this.disposeMaterials();
    }
    /** Flag every texture as dirty -- call after painting. */
    refreshTextures() {
      for (const tex of this.textures.values()) tex.needsUpdate = true;
    }
    getMaterial(textureName, side, emissive) {
      const key = `${textureName}|${side}|${emissive}`;
      let mat = this.materials.get(key);
      if (mat) return mat;
      const map = this.textures.get(textureName) || this.textures.get("skin") || null;
      const params = {
        map,
        color: 16777215,
        transparent: true,
        alphaTest: 0.1,
        side,
        fog: false,
        flatShading: true
      };
      mat = emissive ? new THREE.MeshBasicMaterial(params) : new THREE.MeshLambertMaterial({ ...params, reflectivity: -1 });
      mat.name = `ears_${key}`;
      this.materials.set(key, mat);
      return mat;
    }
    disposeMaterials() {
      for (const mat of this.materials.values()) mat.dispose();
      this.materials.clear();
    }
    clear() {
      for (const mesh of this.meshes) {
        if (mesh.parent) mesh.parent.remove(mesh);
        mesh.geometry.dispose();
      }
      this.meshes = [];
      this.missingParts.clear();
    }
    /**
     * Rebuild the preview from a renderObjects list.
     *
     * `accept` optionally filters which quads this path handles -- when the
     * project supports Mesh elements, the skin quads are built as real geometry
     * instead and only the rest (wings, cape) fall through to here.
     */
    build(objects, accept = null) {
      this.clear();
      if (!objects || !objects.length) return;
      const parts = /* @__PURE__ */ new Map();
      const mirrored = isMirroredOnX();
      for (const o of objects) {
        if (o.type !== "quad") continue;
        if (accept && !accept(o)) continue;
        const matrix = new THREE.Matrix4();
        const anchored = applyMoves(matrix, o.moves || [], parts, mirrored);
        if (!anchored) {
          const missing = (o.moves || []).find((m) => m.type === "anchor");
          if (missing) this.missingParts.add(missing.part);
          continue;
        }
        const geom = buildQuadGeometry(o.width, o.height, o.uvs);
        geom.applyMatrix4(matrix);
        geom.computeVertexNormals();
        const flipsWinding = matrix.determinant() < 0;
        const side = o.back !== flipsWinding ? THREE.BackSide : THREE.FrontSide;
        const mesh = new THREE.Mesh(geom, this.getMaterial(o.texture, side, !!o.emissive));
        mesh.name = "ears_quad";
        mesh.renderOrder = 1;
        mesh.isEarsPreview = true;
        mesh.raycast = () => {
        };
        anchored.group.mesh.add(mesh);
        this.meshes.push(mesh);
      }
    }
    dispose() {
      this.clear();
      this.disposeMaterials();
      for (const tex of this.textures.values()) tex.dispose();
      this.textures.clear();
    }
  };

  // src/meshbuilder.js
  var SHEET = 0.01;
  var PART_LABELS = {
    head: "Head",
    torso: "Body",
    left_arm: "Left Arm",
    right_arm: "Right Arm",
    left_leg: "Left Leg",
    right_leg: "Right Leg"
  };
  var GENERATED_KEY = "ears_generated";
  function generatedMeshes() {
    return Mesh.all.filter((m) => m[GENERATED_KEY]);
  }
  function generatedNames() {
    const names = /* @__PURE__ */ new Set();
    for (const label of Object.values(PART_LABELS)) names.add(`Ears ${label}`);
    for (const label of Object.values(GROUP_LABELS)) if (label) names.add(`Ears ${label}`);
    return names;
  }
  function adoptOrphans() {
    const names = generatedNames();
    let adopted = 0;
    for (const mesh of Mesh.all) {
      if (mesh[GENERATED_KEY]) continue;
      if (!names.has(mesh.name)) continue;
      const parentName = mesh.parent && mesh.parent.name ? String(mesh.parent.name).toLowerCase() : "";
      const underBone = ["head", "body", "torso", "left arm", "right arm", "left leg", "right leg"].includes(parentName);
      if (!underBone) continue;
      mesh[GENERATED_KEY] = true;
      adopted++;
    }
    return adopted;
  }
  function clearGenerated() {
    const existing = generatedMeshes();
    for (const mesh of existing) mesh.remove();
    return existing.length;
  }
  var TEXTURE_GROUP = {
    skin: "skin",
    emissive_skin: "skin",
    wing: "wing",
    emissive_wing: "wing",
    cape: "cape"
  };
  var GROUP_LABELS = { skin: "", wing: "Wing", cape: "Cape" };
  function isMeshable(o, textureFor) {
    if (o.type !== "quad") return false;
    const group = TEXTURE_GROUP[o.texture];
    return !!(group && textureFor(group));
  }
  function buildMeshes(objects, textureFor) {
    const selectedNames = new Set(
      (typeof Outliner !== "undefined" && Outliner.selected ? Outliner.selected : []).filter((e) => e[GENERATED_KEY]).map((e) => e.name)
    );
    clearGenerated();
    if (!objects || !objects.length) return { meshes: 0, faces: 0, skipped: 0 };
    const mirrored = isMirroredOnX();
    const parts = /* @__PURE__ */ new Map();
    const buckets = /* @__PURE__ */ new Map();
    let skipped = 0;
    for (const o of objects) {
      if (o.type !== "quad") continue;
      const group = TEXTURE_GROUP[o.texture];
      const texture = group ? textureFor(group) : null;
      if (!texture) {
        skipped++;
        continue;
      }
      const matrix = new THREE.Matrix4();
      const anchored = applyMoves(matrix, o.moves || [], parts, mirrored);
      if (!anchored) {
        skipped++;
        continue;
      }
      const anchor = (o.moves || []).find((m) => m.type === "anchor");
      const partKey = anchor ? anchor.part : "head";
      const key = `${partKey}|${group}`;
      if (!buckets.has(key)) buckets.set(key, { part: anchored, partKey, group, texture, quads: [] });
      buckets.get(key).quads.push({ o, matrix });
    }
    let meshCount = 0;
    let faceCount = 0;
    for (const { part, partKey, group, texture, quads } of buckets.values()) {
      const label = GROUP_LABELS[group] ?? group;
      const mesh = new Mesh({
        name: `Ears ${label || PART_LABELS[partKey] || partKey}`.trim(),
        origin: part.group.origin.slice(),
        vertices: {}
      });
      mesh[GENERATED_KEY] = true;
      for (const { o, matrix } of quads) {
        if (buildFace(mesh, o, matrix, texture)) faceCount++;
      }
      mesh.addTo(part.group);
      mesh.init();
      if (selectedNames.has(mesh.name)) mesh.select({ shiftKey: true }, false);
      meshCount++;
    }
    return { meshes: meshCount, faces: faceCount, skipped };
  }
  function buildFace(mesh, o, matrix, texture) {
    const w = o.width;
    const h = o.height;
    const z = o.back ? SHEET : -SHEET;
    const corners = [
      [0, 0, z],
      [0, h, z],
      [w, h, z],
      [w, 0, z]
    ];
    const uvOrder = [3, 0, 1, 2];
    const positions = corners.map((c) => {
      const v = new THREE.Vector3(c[0], c[1], c[2]).applyMatrix4(matrix);
      return [v.x, v.y, v.z];
    });
    const keys = mesh.addVertices(...positions);
    const uv = {};
    const tw = texture.getUVWidth ? texture.getUVWidth() : Project.texture_width || 64;
    const th = texture.getUVHeight ? texture.getUVHeight() : Project.texture_height || 64;
    keys.forEach((key, i) => {
      const source = o.uvs[uvOrder[i]];
      uv[key] = [source[0] * tw, source[1] * th];
    });
    const face = new MeshFace(mesh, {
      vertices: keys,
      uv,
      texture: texture ? texture.uuid : false
    });
    mesh.addFaces(face);
    return face;
  }

  // src/validate.js
  var MAGIC_BLUE = MAGIC_PIXELS.blue;
  var BY_RGB2 = new Map(Object.entries(MAGIC_PIXELS).map(([name, rgb]) => [rgb, name]));
  var ALLOWED_COLOURS = {
    1: { label: "ear mode", colours: ["red", "blue", "green", "purple2", "cyan", "orange", "pink", "white", "gray", "purple"] },
    2: { label: "ear anchor", colours: ["blue", "green", "red"] },
    3: { label: "protrusions", colours: ["blue", "red", "green", "purple", "cyan"] },
    4: { label: "tail mode", colours: ["red", "blue", "green", "purple", "orange", "pink", "purple2", "white", "gray"] },
    8: { label: "wing mode", colours: ["blue", "red", "pink", "green", "cyan", "orange", "purple", "purple2"] },
    9: { label: "wing animation", colours: ["blue", "red"] },
    10: { label: "emissive", colours: ["blue", "orange"] }
  };
  var NUMERIC_SLOTS = {
    6: { label: "snout", max: [7, 4, 8] },
    7: { label: "chest / snout offset / cape", max: [128, 7, 16] }
  };
  function pixelAt(imageData, idx) {
    const x = idx % 4;
    const y = 32 + Math.floor(idx / 4);
    const i = (y * imageData.width + x) * 4;
    const d = imageData.data;
    return { r: d[i], g: d[i + 1], b: d[i + 2], a: d[i + 3], rgb: d[i] << 16 | d[i + 1] << 8 | d[i + 2] };
  }
  function snapshotBlock(imageData) {
    const out = new Uint8Array(16 * 4);
    let p = 0;
    for (let y = 32; y < 36; y++) {
      for (let x = 0; x < 4; x++) {
        const i = (y * imageData.width + x) * 4;
        out[p++] = imageData.data[i];
        out[p++] = imageData.data[i + 1];
        out[p++] = imageData.data[i + 2];
        out[p++] = imageData.data[i + 3];
      }
    }
    return out;
  }
  function restoreBlock(imageData, snapshot) {
    let p = 0;
    for (let y = 32; y < 36; y++) {
      for (let x = 0; x < 4; x++) {
        const i = (y * imageData.width + x) * 4;
        imageData.data[i] = snapshot[p++];
        imageData.data[i + 1] = snapshot[p++];
        imageData.data[i + 2] = snapshot[p++];
        imageData.data[i + 3] = snapshot[p++];
      }
    }
    return imageData;
  }
  function blocksEqual(a, b) {
    if (!a || !b || a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
  }
  function validate(imageData) {
    const version = detectFormat(imageData);
    if (version === "none") return { ok: true, problems: [] };
    return version === "v1" ? validateV1(imageData) : validateV0(imageData);
  }
  function validateV0(imageData) {
    const problems = [];
    for (const [idx, { label, colours }] of Object.entries(ALLOWED_COLOURS)) {
      const px = pixelAt(imageData, Number(idx));
      const name = BY_RGB2.get(px.rgb);
      if (!name) {
        problems.push(`the ${label} pixel is #${hex(px)}, which isn't one of the Ears magic colours`);
      } else if (!colours.includes(name)) {
        problems.push(`the ${label} pixel is Magic ${cap(name)}, which isn't a valid ${label}`);
      }
    }
    for (const [idx, { label, max }] of Object.entries(NUMERIC_SLOTS)) {
      const px = pixelAt(imageData, Number(idx));
      if (px.rgb === MAGIC_BLUE) continue;
      const channels = [px.r, px.g, px.b];
      for (let c = 0; c < 3; c++) {
        if (channels[c] > max[c]) {
          problems.push(`the ${label} pixel has ${"RGB"[c]}=${channels[c]}, above the maximum of ${max[c]}`);
          break;
        }
      }
    }
    const etc = pixelAt(imageData, 7);
    if (etc.rgb !== MAGIC_BLUE && etc.b !== 0 && etc.b !== 16) {
      problems.push(`the cape flag is ${etc.b}, but only 0 or 16 mean anything`);
    }
    return { ok: problems.length === 0, problems };
  }
  function validateV1(imageData) {
    const problems = [];
    const bytes = [];
    for (let y = 0; y < 4; y++) {
      for (let x = 0; x < 4; x++) {
        if (x === 0 && y === 0) continue;
        const i = ((32 + y) * imageData.width + x) * 4;
        bytes.push(imageData.data[i], imageData.data[i + 1], imageData.data[i + 2]);
      }
    }
    let bit = 8;
    const read = (n) => {
      let v = 0;
      for (let i = 0; i < n; i++) {
        const byte = bytes[bit / 8 | 0] || 0;
        v = v << 1 | byte >> 7 - bit % 8 & 1;
        bit++;
      }
      return v;
    };
    const ears = read(6);
    if (ears > 0) {
      const mode = Math.floor((ears - 1) / 3) + 1;
      if (mode >= Enums.EAR_MODES.length) {
        problems.push(`the ear mode value is ${mode}, but only 0-${Enums.EAR_MODES.length - 1} exist`);
      }
    }
    read(1);
    read(1);
    const tail = read(3);
    if (tail >= Enums.TAIL_MODES.length) {
      problems.push(`the tail mode value is ${tail}, but only 0-${Enums.TAIL_MODES.length - 1} exist`);
    }
    if (tail !== 0) {
      const segments = read(2) + 1;
      read(7);
      for (let i = 1; i < segments; i++) read(7);
    }
    if (read(3) > 0) {
      read(2);
      read(3);
      read(3);
    }
    read(5);
    const wing = read(3);
    if (wing >= Enums.WING_MODES.length) {
      problems.push(`the wing mode value is ${wing}, but only 0-${Enums.WING_MODES.length - 1} exist`);
    }
    return { ok: problems.length === 0, problems };
  }
  var hex = (px) => [px.r, px.g, px.b].map((n) => n.toString(16).padStart(2, "0")).join("").toUpperCase();
  var cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  // src/bedrock-geometry.js
  var HEAD = { x: -4, y: 24, z: -4 };
  var TORSO = { x: -4, y: 12, z: -2 };
  var FAN_MODES = ["BACK", "CROSS", "CROSS_OVERLAP", "STAR", "STAR_OVERLAP"];
  function tailBaseAngle(mode, bend0) {
    if (mode === "DOWN") return 30;
    if (mode === "UP") return 130;
    if (FAN_MODES.includes(mode)) return bend0 !== 0 ? 90 : 80;
    return void 0;
  }
  function tailFan(mode) {
    if (mode === "CROSS" || mode === "CROSS_OVERLAP") return [90];
    if (mode === "STAR" || mode === "STAR_OVERLAP") return [45, 90, 135];
    return [];
  }
  function tailOverlap(mode) {
    return mode === "CROSS_OVERLAP" || mode === "STAR_OVERLAP" ? 4 : 0;
  }
  var SUPPORTED_EAR_MODES = ["NONE", "ABOVE", "SIDES"];
  var SUPPORTED_TAIL_MODES = [
    "NONE",
    "DOWN",
    "BACK",
    "UP",
    "CROSS",
    "CROSS_OVERLAP",
    "STAR",
    "STAR_OVERLAP"
  ];
  var quad = (x, y, z, w, h, u, v) => ({ origin: [x, y, z], size: [w, h, 0], uv: [u, v] });
  var frontQuad = (x, y, z, w, h, u, v) => ({
    origin: [x, y, z],
    size: [w, h, 0],
    uv: { north: { uv: [u, v], uv_size: [w, h] } }
  });
  var BACK_OFFSET = 0.01;
  var earBack = (x, y, z, w, h, u, v) => ({
    origin: [x + (w - h) / 2, y + (h - w) / 2, z + BACK_OFFSET],
    size: [h, w, 0],
    pivot: [x + w / 2, y + h / 2, z + BACK_OFFSET],
    rotation: [0, 0, 90],
    uv: { south: { uv: [u, v], uv_size: [h, w] } }
  });
  function anchorZ(earAnchor) {
    if (earAnchor === "BACK") return 8;
    if (earAnchor === "FRONT") return 0;
    return 4;
  }
  function vanillaBones(slim) {
    const armWidth = slim ? 3 : 4;
    const armY = slim ? 11.5 : 12;
    const armPivotY = slim ? 21.5 : 22;
    const rightArmX = slim ? -7 : -8;
    const capeZ = slim ? -3 : 3;
    return [
      { name: "root", pivot: [0, 0, 0] },
      { name: "waist", parent: "root", pivot: [0, 12, 0] },
      {
        name: "body",
        parent: "waist",
        pivot: [0, 24, 0],
        cubes: [{ origin: [-4, 12, -2], size: [8, 12, 4], uv: [16, 16] }]
      },
      {
        name: "head",
        parent: "body",
        pivot: [0, 24, 0],
        cubes: [{ origin: [-4, 24, -4], size: [8, 8, 8], uv: [0, 0] }]
      },
      { name: "cape", parent: "body", pivot: [0, 24, capeZ] },
      {
        name: "hat",
        parent: "head",
        pivot: [0, 24, 0],
        cubes: [{ origin: [-4, 24, -4], size: [8, 8, 8], uv: [32, 0], inflate: 0.5 }]
      },
      {
        name: "leftArm",
        parent: "body",
        pivot: [5, armPivotY, 0],
        cubes: [{ origin: [4, armY, -2], size: [armWidth, 12, 4], uv: [32, 48] }]
      },
      {
        name: "leftSleeve",
        parent: "leftArm",
        pivot: [5, armPivotY, 0],
        cubes: [{ origin: [4, armY, -2], size: [armWidth, 12, 4], uv: [48, 48], inflate: 0.25 }]
      },
      { name: "leftItem", parent: "leftArm", pivot: [6, 15, 1] },
      {
        name: "rightArm",
        parent: "body",
        pivot: [-5, armPivotY, 0],
        cubes: [{ origin: [rightArmX, armY, -2], size: [armWidth, 12, 4], uv: [40, 16] }]
      },
      {
        name: "rightSleeve",
        parent: "rightArm",
        pivot: [-5, armPivotY, 0],
        cubes: [{ origin: [rightArmX, armY, -2], size: [armWidth, 12, 4], uv: [40, 32], inflate: 0.25 }]
      },
      { name: "rightItem", parent: "rightArm", pivot: [-6, 15, 1] },
      {
        name: "leftLeg",
        parent: "root",
        pivot: [1.9, 12, 0],
        cubes: [{ origin: [-0.1, 0, -2], size: [4, 12, 4], uv: [16, 48] }]
      },
      {
        name: "leftPants",
        parent: "leftLeg",
        pivot: [1.9, 12, 0],
        cubes: [{ origin: [-0.1, 0, -2], size: [4, 12, 4], uv: [0, 48], inflate: 0.25 }]
      },
      {
        name: "rightLeg",
        parent: "root",
        pivot: [-1.9, 12, 0],
        cubes: [{ origin: [-3.9, 0, -2], size: [4, 12, 4], uv: [0, 16] }]
      },
      {
        name: "rightPants",
        parent: "rightLeg",
        pivot: [-1.9, 12, 0],
        cubes: [{ origin: [-3.9, 0, -2], size: [4, 12, 4], uv: [0, 32], inflate: 0.25 }]
      },
      {
        name: "jacket",
        parent: "body",
        pivot: [0, 24, 0],
        cubes: [{ origin: [-4, 12, -2], size: [8, 12, 4], uv: [16, 32], inflate: 0.25 }]
      }
    ];
  }
  function earBones(features) {
    const z = HEAD.z + anchorZ(features.earAnchor);
    if (features.earMode === "ABOVE") {
      return [{
        name: "ears",
        parent: "head",
        pivot: [0, 32, z],
        cubes: [
          frontQuad(HEAD.x - 4, HEAD.y + 8, z, 16, 8, 24, 0),
          earBack(HEAD.x - 4, HEAD.y + 8, z, 16, 8, 56, 28)
        ]
      }];
    }
    if (features.earMode === "SIDES") {
      return [
        {
          name: "ear_right",
          parent: "head",
          pivot: [-8, 28, z],
          cubes: [frontQuad(HEAD.x - 8, HEAD.y, z, 8, 8, 24, 0), earBack(HEAD.x - 8, HEAD.y, z, 8, 8, 56, 28)]
        },
        {
          name: "ear_left",
          parent: "head",
          pivot: [8, 28, z],
          cubes: [frontQuad(HEAD.x + 8, HEAD.y, z, 8, 8, 32, 0), earBack(HEAD.x + 8, HEAD.y, z, 8, 8, 56, 36)]
        }
      ];
    }
    return [];
  }
  function snoutBones(features) {
    const w = features.snoutWidth;
    const h = features.snoutHeight;
    const d = features.snoutDepth;
    const off = features.snoutOffset || 0;
    if (!(w > 0 && h > 0 && d > 0)) return [];
    const x0 = HEAD.x + (8 - w) / 2;
    const y0 = HEAD.y + off;
    const y1 = y0 + h;
    const zBack = HEAD.z;
    const zFront = zBack - d;
    const bones = [
      { name: "snout", parent: "head", pivot: [0, y1, zBack], cubes: [quad(x0, y0, zFront, w, h, 0, 2)] }
    ];
    const top = { name: "snout_top", parent: "snout", pivot: [0, y1, zBack], rotation: [-90, 0, 0], cubes: [] };
    const bottom = { name: "snout_bottom", parent: "snout", pivot: [0, y0, zBack], rotation: [90, 0, 0], cubes: [] };
    const right = { name: "snout_right", parent: "snout", pivot: [x0, 0, zBack], rotation: [0, 90, 0], cubes: [] };
    const left = { name: "snout_left", parent: "snout", pivot: [x0 + w, 0, zBack], rotation: [0, 90, 0], cubes: [] };
    for (let k = 0; k < d; k++) {
      top.cubes.push(quad(x0, y1 + k, zBack, w, 1, 0, k === 0 ? 1 : 0));
      bottom.cubes.push(quad(x0, y0 - k - 1, zBack, w, 1, 0, k === 0 ? 2 + h : 3 + h));
      right.cubes.push(quad(x0 + k, y0, zBack, 1, h, 7, k === 0 ? 0 : 4));
      left.cubes.push(quad(x0 + w + k, y0, zBack, 1, h, 7, k === 0 ? 0 : 4));
    }
    bones.push(top, bottom, right, left);
    return bones;
  }
  function tailBones(features) {
    const bend0 = features.tailBend0 || 0;
    const base = tailBaseAngle(features.tailMode, bend0);
    if (base === void 0) return [];
    const segments = Math.max(1, Math.min(4, features.tailSegments || 1));
    const segHeight = 12 / segments;
    const bends = [bend0, features.tailBend1, features.tailBend2, features.tailBend3];
    const fan = tailFan(features.tailMode);
    const overlap = tailOverlap(features.tailMode);
    const z = TORSO.z + 4;
    const top = TORSO.y + 2;
    const bones = [];
    for (let i = 0; i < segments; i++) {
      const pivotY = top - i * segHeight;
      const rotation = i === 0 ? base + bend0 : bends[i] || 0;
      const ofs = i === 0 ? 0 : overlap;
      const height = segHeight + ofs;
      const bottom = pivotY - segHeight;
      const v = 16 + i * segHeight - ofs;
      const name = i === 0 ? "tail" : `tail_${i}`;
      bones.push({
        name,
        parent: i === 0 ? "body" : i === 1 ? "tail" : `tail_${i - 1}`,
        pivot: [0, pivotY, z],
        rotation: [rotation, 0, 0],
        cubes: [quad(-4, bottom, z, 8, height, 56, v)]
      });
      fan.forEach((angle, n) => {
        bones.push({
          name: `${name}_blade${n + 1}`,
          parent: name,
          pivot: [0, bottom, z],
          rotation: [0, angle, 0],
          cubes: [quad(-4, bottom, z, 8, height, 56, v)]
        });
      });
    }
    return bones;
  }
  function buildGeometry(features, options) {
    const slim = !!(options && options.slim);
    const unsupported = [];
    if (features.enabled) {
      if (features.earMode && !SUPPORTED_EAR_MODES.includes(features.earMode)) {
        unsupported.push(`ear mode ${features.earMode}`);
      }
      if (features.tailMode && !SUPPORTED_TAIL_MODES.includes(features.tailMode)) {
        unsupported.push(`tail mode ${features.tailMode}`);
      }
      if (features.claws) unsupported.push("claws");
      if (features.horn) unsupported.push("horn");
      if (features.wingMode && features.wingMode !== "NONE") unsupported.push("wings");
      if (features.capeEnabled) unsupported.push("cape");
      if (features.chestSize > 0) unsupported.push("chest");
      if (features.emissive) unsupported.push("emissive");
    }
    const bones = vanillaBones(slim);
    if (features.enabled) {
      bones.push(...earBones(features), ...snoutBones(features), ...tailBones(features));
    }
    return { bones, unsupported };
  }
  function geometryEntry(identifier, bones) {
    return {
      description: {
        identifier,
        texture_width: 64,
        texture_height: 64,
        visible_bounds_width: 4,
        visible_bounds_height: 4.5,
        visible_bounds_offset: [0, 1.5, 0]
      },
      bones
    };
  }

  // src/skinpack.js
  function slugify(name, fallback) {
    const slug = String(name || "").replace(/\.png$/i, "").replace(/[^A-Za-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
    return slug || fallback;
  }
  function uuid() {
    if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = Math.random() * 16 | 0;
      return (c === "x" ? r : r & 3 | 8).toString(16);
    });
  }
  function decodeToImageData2(dataUrl) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(img, 0, 0);
        resolve(ctx.getImageData(0, 0, canvas.width, canvas.height));
      };
      img.onerror = reject;
      img.src = dataUrl;
    });
  }
  function toDataURL2(file) {
    const content = file && file.content;
    if (typeof content === "string") {
      return content.startsWith("data:") ? content : `data:image/png;base64,${content}`;
    }
    if (!content) return null;
    const bytes = content instanceof Uint8Array ? content : new Uint8Array(content);
    let binary = "";
    for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
    return `data:image/png;base64,${btoa(binary)}`;
  }
  async function inspectSkin(file) {
    const dataUrl = toDataURL2(file);
    if (!dataUrl) return { name: file.name, error: "could not read the file" };
    let imageData;
    try {
      imageData = await decodeToImageData2(dataUrl);
    } catch (e) {
      return { name: file.name, error: "not a readable PNG" };
    }
    if (imageData.width !== 64 || imageData.height !== 64) {
      return { name: file.name, error: `${imageData.width}x${imageData.height}, needs 64x64` };
    }
    const version = detectFormat(imageData);
    let features = defaultFeatures();
    if (version === "v1") features = readFeatures(imageData) || features;
    else if (version === "v0") features = readFeaturesV0(imageData);
    return { name: file.name, dataUrl, version, features };
  }
  function summarise2(result) {
    const { features, version } = result;
    if (!features || version === "none" || !features.enabled) return "no Ears data (plain skin)";
    const bits = [];
    if (features.earMode !== "NONE") bits.push(`${features.earMode.toLowerCase().replace("_", " ")} ears`);
    if (features.tailMode !== "NONE") {
      bits.push(`${features.tailMode.toLowerCase().replace("_", " ")} tail x${features.tailSegments || 1}`);
    }
    if (features.snoutWidth > 0) {
      bits.push(`snout ${features.snoutWidth}x${features.snoutHeight}x${features.snoutDepth}`);
    }
    if (features.claws) bits.push("claws");
    if (features.horn) bits.push("horn");
    if (features.wingMode && features.wingMode !== "NONE") bits.push("wings");
    return bits.length ? `${version} \u2014 ${bits.join(", ")}` : `${version} \u2014 nothing enabled`;
  }
  async function buildPack(skins, options) {
    const packName = options.packName || "Ears Skins";
    const slug = slugify(packName, "EarsSkins");
    const zip = new JSZip();
    const geometries = [];
    const skinEntries = [];
    const lang = [`pack.name=${packName}`, `pack.description=Ears skins with baked geometry`, `skinpack.${slug}=${packName}`];
    const notes = [];
    const used = /* @__PURE__ */ new Set();
    skins.forEach((skin, index) => {
      let id = slugify(skin.name, `Skin${index + 1}`);
      while (used.has(id)) id = `${id}_${index + 1}`;
      used.add(id);
      const identifier = `geometry.${slug}_${id}`;
      const { bones, unsupported } = buildGeometry(skin.features, { slim: options.slim });
      geometries.push(geometryEntry(identifier, bones));
      const fileName = `${id}.png`;
      zip.file(fileName, skin.dataUrl.split(",")[1], { base64: true });
      skinEntries.push({
        localization_name: id,
        geometry: identifier,
        texture: fileName,
        type: "free"
      });
      lang.push(`skin.${slug}.${id}=${skin.name.replace(/\.png$/i, "")}`);
      if (unsupported.length) notes.push(`${skin.name}: ${unsupported.join(", ")} not represented`);
    });
    zip.file("manifest.json", JSON.stringify({
      format_version: 2,
      header: {
        name: packName,
        uuid: uuid(),
        version: [1, 0, 0]
      },
      modules: [{ type: "skin_pack", uuid: uuid(), version: [1, 0, 0] }]
    }, null, 2));
    zip.file("skins.json", JSON.stringify({
      skins: skinEntries,
      serialize_name: slug,
      localization_name: slug
    }, null, 2));
    zip.file("geometry.json", JSON.stringify({
      format_version: "1.12.0",
      "minecraft:geometry": geometries
    }, null, 2));
    zip.file("texts/en_US.lang", lang.join("\n") + "\n");
    const blob = await zip.generateAsync({ type: "blob", compression: "DEFLATE" });
    return { blob, notes, count: skinEntries.length, slug };
  }

  // src/explode.js
  function explodeFactor(name) {
    return String(name || "").toLowerCase().includes("leg") ? 1 : 0.5;
  }
  function explodeOffset(from, to, name) {
    const k = explodeFactor(name);
    const anchor = [(from[0] + to[0]) / 2, from[1], (from[2] + to[2]) / 2];
    return anchor.map((v) => v * k / (1 + k));
  }
  var subtract = (vec, offset) => vec.map((v, i) => v - offset[i]);
  function unexplodeModel(model2, { isGenerated = () => false, anchorOf = () => null } = {}) {
    if (!model2 || !Array.isArray(model2.elements)) return 0;
    const offsets = /* @__PURE__ */ new Map();
    let moved = 0;
    for (const el of model2.elements) {
      if (el.type && el.type !== "cube") continue;
      if (!Array.isArray(el.from) || !Array.isArray(el.to)) continue;
      const offset = explodeOffset(el.from, el.to, el.name);
      offsets.set(el.uuid, offset);
      el.from = subtract(el.from, offset);
      el.to = subtract(el.to, offset);
      moved++;
    }
    for (const el of model2.elements) {
      if (el.type !== "mesh" || !el.vertices || !isGenerated(el.uuid)) continue;
      const offset = offsets.get(anchorOf(el.uuid));
      if (!offset) continue;
      for (const key of Object.keys(el.vertices)) {
        el.vertices[key] = subtract(el.vertices[key], offset);
      }
      moved++;
    }
    if (model2.editor_state) model2.editor_state.exploded_view = false;
    return moved;
  }

  // src/pose.js
  var SKIN_PROPERTIES = [
    ["Group", ["skin_original_origin"]],
    ["ModelProject", ["skin_model", "skin_pose"]]
  ];
  var patched2 = [];
  function widenFormats(condition, formatId) {
    const formats = condition && condition.formats;
    if (!Array.isArray(formats) || formats.includes(formatId)) return null;
    formats.push(formatId);
    return formats;
  }
  function narrowFormats(lists, formatId) {
    for (const formats of lists) {
      const i = formats.indexOf(formatId);
      if (i !== -1) formats.splice(i, 1);
    }
    lists.length = 0;
  }
  function patchPoseProperties(formatId) {
    for (const [className, names] of SKIN_PROPERTIES) {
      const owner = typeof window !== "undefined" ? window[className] : void 0;
      const properties = owner && owner.properties;
      if (!properties) continue;
      for (const name of names) {
        const property = properties[name];
        const changed = property && widenFormats(property.condition, formatId);
        if (changed) patched2.push(changed);
      }
    }
  }
  function unpatchPoseProperties(formatId) {
    narrowFormats(patched2, formatId);
  }
  function originalOrigins(modelJson) {
    const model2 = typeof modelJson === "string" ? JSON.parse(modelJson) : modelJson;
    const origins = {};
    for (const bone of model2 && model2.bones || []) {
      if (!bone.name || !Array.isArray(bone.pivot)) continue;
      origins[bone.name] = [-bone.pivot[0], bone.pivot[1], bone.pivot[2]];
    }
    return origins;
  }
  var isZero = (vec) => vec.every((v) => v === 0);
  function backfillOriginalOrigins(groups, origins) {
    let filled = 0;
    for (const group of groups) {
      const origin = origins[group.name];
      if (!origin) continue;
      const current = group.skin_original_origin;
      if (Array.isArray(current) && !(isZero(current) && !isZero(origin))) continue;
      group.skin_original_origin = origin.slice();
      filled++;
    }
    return filled;
  }
  function cubeMoves(before, after) {
    const moves = /* @__PURE__ */ new Map();
    for (const [group, from] of before) {
      const now = after.get(group);
      if (!now) continue;
      const delta = now.map((v, i) => v - from[i]);
      if (delta.some((v) => Math.abs(v) > 1e-9)) moves.set(group, delta);
    }
    return moves;
  }
  function baseCube(group) {
    const cubes = (group.children || []).filter((c) => c instanceof Cube);
    return cubes.find((c) => !/layer/i.test(String(c.name || ""))) || cubes[0] || null;
  }
  function snapshotCubes() {
    const snapshot = /* @__PURE__ */ new Map();
    for (const group of Group.all) {
      const cube = baseCube(group);
      if (cube) snapshot.set(group, cube.from.slice());
    }
    return snapshot;
  }
  function followPose(apply) {
    if (!Format || !Format.meshes) return apply();
    const before = snapshotCubes();
    const result = apply();
    const moved = [];
    for (const [group, delta] of cubeMoves(before, snapshotCubes())) {
      for (const child of group.children || []) {
        if (!(child instanceof Mesh)) continue;
        child.origin.V3_add(delta);
        moved.push(child);
      }
    }
    if (moved.length) {
      Canvas.updateView({ elements: moved, element_aspects: { transform: true }, selection: true });
    }
    return result;
  }
  var wrapped = [];
  function wrap(owner, key, makeWrapper) {
    const original = owner && owner[key];
    if (typeof original !== "function") return;
    const hadOwn = Object.prototype.hasOwnProperty.call(owner, key);
    owner[key] = makeWrapper(original);
    wrapped.push(() => {
      if (hadOwn) owner[key] = original;
      else delete owner[key];
    });
  }
  function installPoseFollow() {
    const panel = typeof Panels !== "undefined" ? Panels.skin_pose : null;
    wrap(
      panel && panel.inside_vue,
      "setPose",
      (original) => function(...args) {
        return followPose(() => original.apply(this, args));
      }
    );
    wrap(
      BarItems.custom_skin_poses,
      "children",
      (original) => function(...args) {
        const options = original.apply(this, args);
        for (const option of options || []) {
          if (!option || typeof option !== "object" || typeof option.click !== "function") continue;
          const click = option.click;
          option.click = function(...clickArgs) {
            return followPose(() => click.apply(this, clickArgs));
          };
        }
        return options;
      }
    );
  }
  function uninstallPoseFollow() {
    while (wrapped.length) wrapped.pop()();
  }

  // src/index.js
  var PLUGIN_ID = "ears_skin_editor";
  var FORMATS = ["skin", FORMAT_ID];
  var state2 = {
    preview: null,
    panel: null,
    skinCanvas: null,
    wingCanvas: null,
    capeCanvas: null,
    alfalfa: { version: 1, data: {} },
    suspend: false,
    refreshQueued: false,
    fingerprint: null,
    pixelWaits: 0,
    magicSnapshot: null,
    magicProject: null,
    alfalfaProject: null,
    needsStrip: false,
    stripAttempts: 0
  };
  var vm = {
    available: false,
    format: "none",
    // 'none' | 'v0' | 'v1'
    writeFormat: "v0",
    features: defaultFeatures(),
    slim: false,
    jacket: true,
    missingParts: [],
    hasWing: false,
    hasCape: false,
    editingWing: false,
    editingCape: false,
    commonVersion: "",
    notices: [],
    regions: [],
    regionSummary: { count: 0, total: 0, empty: 0 },
    showRegions: false,
    paintable: false,
    meshStats: null,
    layered: false
  };
  function isSkinProject() {
    return !!(Project && Format && FORMATS.includes(Format.id));
  }
  function detectSlim() {
    for (const group of Group.all) {
      const name = String(group.name || "").toLowerCase();
      if (name === "right arm" || name === "left arm") {
        const cube = (group.children || []).find((c) => c instanceof Cube);
        if (cube) return Math.abs(cube.to[0] - cube.from[0]) < 3.5;
      }
    }
    return false;
  }
  function jacketVisible() {
    for (const cube of Cube.all) {
      if (String(cube.name || "").toLowerCase().includes("body layer")) return cube.visibility !== false;
    }
    return true;
  }
  function hasPayload(alfalfa) {
    return !!(alfalfa && alfalfa.data && Object.keys(alfalfa.data).some((k) => alfalfa.data[k] && alfalfa.data[k].length));
  }
  function composeForEars(imageData) {
    if (!hasPayload(state2.alfalfa)) return imageData;
    const copy = new ImageData(new Uint8ClampedArray(imageData.data), imageData.width, imageData.height);
    return writeAlfalfa(copy, state2.alfalfa);
  }
  function stripAlfalfaIfNeeded(texture, imageData) {
    if (!state2.needsStrip) return false;
    const probe = new ImageData(new Uint8ClampedArray(imageData.data), imageData.width, imageData.height);
    if (stripAlfalfaAlpha(probe) === 0) {
      state2.needsStrip = false;
      state2.stripAttempts = 0;
      return false;
    }
    if (state2.stripAttempts > 20) {
      state2.needsStrip = false;
      return false;
    }
    state2.stripAttempts++;
    if (texture.img && texture.img.complete === false) {
      setTimeout(refresh, 80);
      return true;
    }
    state2.suspend = true;
    let cleaned = 0;
    editTexture(
      texture,
      (data) => {
        cleaned = stripAlfalfaAlpha(data);
      },
      "Extract embedded Ears wing/cape data"
    );
    state2.suspend = false;
    if (cleaned && state2.stripAttempts === 1) {
      Blockbench.showQuickMessage(
        "Wing/cape data lifted out of the skin's alpha \u2014 re-applied on export",
        4e3
      );
    }
    state2.fingerprint = null;
    setTimeout(refresh, 60);
    return true;
  }
  function refresh() {
    state2.refreshQueued = false;
    if (!isSkinProject()) {
      vm.available = false;
      if (state2.preview) state2.preview.clear();
      return;
    }
    if (Format.id === FORMAT_ID) {
      backfillOriginalOrigins(Group.all, originalOrigins(getModel(Project.skin_model).model));
    }
    const texture = getSkinTexture();
    if (!texture) {
      vm.available = false;
      if (state2.preview) state2.preview.clear();
      return;
    }
    vm.available = true;
    if (state2.alfalfaProject !== Project.uuid) {
      state2.alfalfa = { version: 1, data: {} };
      state2.alfalfaProject = Project.uuid;
      state2.needsStrip = false;
      state2.stripAttempts = 0;
      const handed = takePendingAlfalfa();
      if (handed) state2.alfalfa = handed;
    }
    const imageData = readImageData(texture);
    if (!imageData) return;
    if (!hasAnyPixels(imageData)) {
      if (state2.pixelWaits < 40) {
        state2.pixelWaits++;
        setTimeout(refresh, 50);
        return;
      }
    } else {
      state2.pixelWaits = 0;
    }
    if (!state2.suspend && !checkHandEdits(texture, imageData)) return;
    vm.format = detectFormat(imageData);
    if (vm.format === "v1") {
      const parsed = readFeatures(imageData);
      if (parsed) vm.features = parsed;
      vm.writeFormat = "v1";
    } else if (vm.format === "v0") {
      vm.features = readFeaturesV0(imageData);
      vm.writeFormat = "v0";
    } else {
      vm.features.enabled = false;
    }
    vm.slim = detectSlim();
    vm.jacket = jacketVisible();
    vm.layered = isLayered(texture);
    if (vm.layered && !state2.suspend && raiseManagedLayers(texture)) {
      texture.updateLayerChanges(true);
    }
    const previewImage = composeForEars(imageData);
    const { objects, alfalfa } = buildQuads(previewImage, { slim: vm.slim, jacket: vm.jacket });
    if (!hasPayload(state2.alfalfa) && hasPayload(alfalfa)) {
      state2.alfalfa = alfalfa;
      state2.needsStrip = true;
      state2.stripAttempts = 0;
    }
    if (stripAlfalfaIfNeeded(texture, imageData)) return;
    vm.hasWing = !!state2.alfalfa.data.wing;
    vm.hasCape = !!state2.alfalfa.data.cape;
    vm.commonVersion = commonVersion() || "";
    state2.skinCanvas = cloneToCanvas(texture, state2.skinCanvas);
    state2.preview.setTexture("skin", state2.skinCanvas);
    state2.preview.setTexture("emissive_skin", state2.skinCanvas);
    const useMeshes = !!(Format && Format.meshes);
    vm.paintable = useMeshes;
    if (!Format.single_texture) bindCubesToSkin(texture);
    const fingerprint = JSON.stringify([
      Project.uuid,
      !!Project.exploded_view,
      vm.features,
      vm.slim,
      vm.jacket,
      vm.hasWing,
      vm.hasCape,
      useMeshes
    ]);
    const firstPassForProject = state2.fingerprint === null;
    let geometryChanged = fingerprint !== state2.fingerprint;
    state2.fingerprint = fingerprint;
    if (useMeshes) {
      const adopted = adoptOrphans();
      if (adopted && firstPassForProject) geometryChanged = false;
      const textureFor = (group) => {
        if (group === "skin") return texture;
        return getAuxTexture(group === "wing" ? WING_TEXTURE_NAME : CAPE_TEXTURE_NAME);
      };
      state2.preview.build(objects, (o) => !isMeshable(o, textureFor));
      if (geometryChanged) vm.meshStats = buildMeshes(objects, textureFor);
    } else {
      state2.preview.build(objects);
      vm.meshStats = null;
    }
    vm.missingParts = Array.from(state2.preview.missingParts);
    state2.regions = computeRegions(objects);
    vm.regions = state2.regions.filter((r) => r.texture === "skin");
    vm.regionSummary = summarise(state2.regions, imageData);
    updateNotices();
    syncAuxTextures().catch((e) => console.error("[Ears] syncAuxTextures failed", e));
    Canvas.updateView({ elements: [], selection: false });
  }
  function checkHandEdits(texture, imageData) {
    const block = snapshotBlock(imageData);
    if (!state2.magicSnapshot || state2.magicProject !== Project.uuid) {
      state2.magicSnapshot = block;
      state2.magicProject = Project.uuid;
      return true;
    }
    if (blocksEqual(block, state2.magicSnapshot)) return true;
    const { ok, problems } = validate(imageData);
    if (ok) {
      state2.magicSnapshot = block;
      return true;
    }
    const restore = state2.magicSnapshot;
    state2.suspend = true;
    const reverted = editTexture(
      texture,
      (data) => restoreBlock(data, restore),
      "Revert invalid Ears data"
    );
    state2.suspend = false;
    if (!reverted) {
      state2.magicSnapshot = block;
      return true;
    }
    Blockbench.showMessageBox({
      title: "Ears data reverted",
      message: "The Ears magic pixels were edited into something Ears can't read, so the change was undone:\n\n" + problems.map((p) => `\u2022 ${p}`).join("\n") + "\n\nThose pixels at x 0-3, y 32-35 are the Ears configuration. Use the Ears panel to change settings, or Undo to get your edit back."
    });
    queueRefresh();
    return false;
  }
  function queueRefresh() {
    if (state2.suspend || state2.refreshQueued) return;
    state2.refreshQueued = true;
    setTimeout(refresh, 0);
  }
  function commit(undoName = "Edit Ears settings") {
    const texture = getSkinTexture();
    if (!texture) return;
    state2.suspend = true;
    const ok = editTexture(
      texture,
      (imageData) => {
        if (!vm.features.enabled) {
          clearFeatures(imageData);
        } else if (vm.writeFormat === "v1") {
          writeFeatures(imageData, vm.features);
        } else {
          writeFeaturesV0(imageData, vm.features);
        }
      },
      undoName
    );
    state2.suspend = false;
    if (!ok) state2.fingerprint = null;
    refresh();
  }
  function commitAlfalfa() {
    state2.alfalfa.version = state2.alfalfa.version || 1;
    state2.fingerprint = null;
    refresh();
  }
  function fillRegions(onlyEmpty) {
    const texture = getSkinTexture();
    if (!texture || !state2.regions.length) return;
    let painted = 0;
    state2.suspend = true;
    const ok = editTexture(
      texture,
      (imageData) => {
        painted = fillEmptyRegions(imageData, state2.regions, { onlyEmpty });
      },
      onlyEmpty ? "Fill empty Ears regions" : "Fill Ears regions"
    );
    state2.suspend = false;
    if (ok) {
      Blockbench.showQuickMessage(`Painted ${painted} pixel${painted === 1 ? "" : "s"}`, 2e3);
      refresh();
    }
  }
  function rebuildGeometry() {
    state2.fingerprint = null;
    refresh();
    const stats = vm.meshStats;
    if (stats) {
      Blockbench.showQuickMessage(
        `Rebuilt ${stats.faces} face${stats.faces === 1 ? "" : "s"} across ${stats.meshes} mesh${stats.meshes === 1 ? "" : "es"}`,
        2e3
      );
    }
  }
  function exportSkinPng() {
    const texture = getSkinTexture();
    if (!texture) {
      Blockbench.showQuickMessage("No 64x64 skin texture to export", 2e3);
      return;
    }
    if (isLayered(texture)) texture.updateLayerChanges(true);
    const working = readImageData(texture);
    if (!working) {
      Blockbench.showQuickMessage("Could not read the skin texture", 2e3);
      return;
    }
    const composed = composeForEars(working);
    const canvas = imageDataToCanvas(composed);
    const name = (Project.name || "skin").replace(/\.(png|bbmodel)$/i, "") || "skin";
    Blockbench.export({
      type: "PNG",
      extensions: ["png"],
      name: `${name}.png`,
      content: canvas.toDataURL("image/png"),
      savetype: "image"
    });
  }
  function currentSkinAsFile() {
    const texture = getSkinTexture();
    if (!texture || texture.width !== 64 || texture.height !== 64) return null;
    if (isLayered(texture)) texture.updateLayerChanges(true);
    const working = readImageData(texture);
    if (!working) return null;
    const canvas = imageDataToCanvas(composeForEars(working));
    const name = (Project.name || "skin").replace(/\.(png|bbmodel)$/i, "") || "skin";
    return { name: `${name}.png`, content: canvas.toDataURL("image/png") };
  }
  function exportSkinPack() {
    Blockbench.import(
      {
        extensions: ["png"],
        type: "PNG",
        readtype: "image",
        multiple: true,
        title: "Choose the skins to package"
      },
      async (files) => {
        const results = [];
        for (const file of files || []) results.push(await inspectSkin(file));
        const own = currentSkinAsFile();
        if (own) results.unshift(await inspectSkin(own));
        const usable = results.filter((r) => !r.error);
        const rejected = results.filter((r) => r.error);
        if (!usable.length) {
          Blockbench.showMessageBox({
            title: "Nothing to package",
            message: rejected.length ? `None of those could be used:

${rejected.map((r) => `\u2022 ${r.name} \u2014 ${r.error}`).join("\n")}` : "No skins were selected."
          });
          return;
        }
        const summary = usable.map((r) => `\u2022 ${r.name} \u2014 ${summarise2(r)}`).join("\n");
        const skipped = rejected.length ? `

Skipped:
${rejected.map((r) => `\u2022 ${r.name} \u2014 ${r.error}`).join("\n")}` : "";
        const dialog2 = new Dialog("ears_skin_pack", {
          title: "Export Ears Skin Pack",
          width: 560,
          form: {
            pack_name: { label: "Pack name", type: "text", value: "Ears Skins" },
            model: {
              label: "Arm style",
              type: "select",
              default: "wide",
              options: { wide: "Wide (Steve)", slim: "Slim (Alex)" }
            },
            info: {
              type: "info",
              text: `${usable.length} skin${usable.length === 1 ? "" : "s"}:
${summary}${skipped}

Each skin gets geometry built from its own magic pixels. Arm style applies to the whole pack.`
            }
          },
          onConfirm(form) {
            dialog2.hide();
            deliverPack(usable, { packName: form.pack_name, slim: form.model === "slim" });
          }
        });
        dialog2.show();
      }
    );
  }
  async function deliverPack(skins, options) {
    try {
      const { blob, notes, count, slug } = await buildPack(skins, options);
      Blockbench.export({
        type: "Skin Pack",
        extensions: ["mcpack"],
        name: `${slug}.mcpack`,
        content: blob,
        savetype: "zip"
      });
      if (notes.length) {
        Blockbench.showMessageBox({
          title: "Skin pack exported",
          message: `${count} skin${count === 1 ? "" : "s"} packaged.

Bedrock geometry can't express everything Ears does, so these were left out:

` + notes.map((n) => `\u2022 ${n}`).join("\n")
        });
      } else {
        Blockbench.showQuickMessage(`Packaged ${count} skin${count === 1 ? "" : "s"}`, 2500);
      }
    } catch (e) {
      console.error("[Ears] skin pack export failed", e);
      Blockbench.showMessageBox({ title: "Export failed", message: String(e && e.message ? e.message : e) });
    }
  }
  function updateNotices() {
    const notices = [];
    const f = vm.features;
    if (f.enabled) {
      if (f.wingMode !== "NONE" && !vm.hasWing) {
        notices.push("Wings are enabled but no wing texture is stored in this skin, so Ears will disable them. Import a 20x16 wing image below.");
      }
      if (f.capeEnabled && !vm.hasCape) {
        notices.push("The cape flag is set but no cape texture is stored in this skin.");
      }
      if (f.tailMode === "NONE" && f.tailSegments > 1) {
        notices.push("Tail segments only apply when a tail mode is selected.");
      }
    }
    if (vm.missingParts.length) {
      notices.push(`This project has no bone for: ${vm.missingParts.join(", ")}. Those features can't be previewed.`);
    }
    if (vm.features.enabled && vm.regionSummary.empty > 0 && vm.regionSummary.empty === vm.regionSummary.total) {
      notices.push('None of the texture regions these features read from have been drawn yet, so nothing will show in game. Use "Fill empty regions" below to see where to paint.');
    }
    vm.notices = notices;
  }
  var AUX_ROLES = {
    wing: { role: WING_TEXTURE_NAME, label: "Ears Wing" },
    cape: { role: CAPE_TEXTURE_NAME, label: "Ears Cape" }
  };
  async function syncAuxTextures() {
    let added = false;
    let recovered = false;
    for (const [key, { role, label }] of Object.entries(AUX_ROLES)) {
      let bytes = state2.alfalfa.data[key];
      if (!bytes) {
        const surviving = getAuxTexture(role);
        if (surviving) {
          try {
            bytes = await encodePng(cloneToCanvas(surviving));
            state2.alfalfa.version = state2.alfalfa.version || 1;
            state2.alfalfa.data[key] = bytes;
            recovered = true;
          } catch (e) {
            console.error(`[Ears] could not re-encode the surviving ${key} texture`, e);
          }
        }
      }
      if (!bytes) {
        state2.preview.setTexture(key, null);
        state2.preview.setTexture(`emissive_${key}`, null);
        continue;
      }
      try {
        const canvas = await decodePng(bytes);
        if (!canvas) continue;
        if (key === "wing") state2.wingCanvas = canvas;
        else state2.capeCanvas = canvas;
        state2.preview.setTexture(key, canvas);
        state2.preview.setTexture(`emissive_${key}`, canvas);
        const existed = !!getAuxTexture(role);
        if (existed || Format && Format.meshes) {
          await upsertAuxTexture(role, canvas, label);
          if (!existed) added = true;
        }
      } catch (e) {
        console.error(`[Ears] could not decode the ${key} image`, e);
      }
    }
    vm.editingWing = !!getAuxTexture(AUX_ROLES.wing.role);
    vm.editingCape = !!getAuxTexture(AUX_ROLES.cape.role);
    Canvas.updateView({ elements: [], selection: false });
    if (added || recovered) {
      state2.fingerprint = null;
      queueRefresh();
    }
  }
  async function editAuxInProject(key) {
    const bytes = state2.alfalfa.data[key];
    if (!bytes) return;
    const canvas = await decodePng(bytes);
    if (!canvas) return;
    const { role, label } = AUX_ROLES[key];
    const texture = await upsertAuxTexture(role, canvas, label);
    texture.select();
    Blockbench.showQuickMessage(`${label} added to the texture list \u2014 paint it and the skin updates`, 3e3);
    vm[key === "wing" ? "editingWing" : "editingCape"] = true;
  }
  function stopEditingAux(key) {
    removeAuxTexture(AUX_ROLES[key].role);
    vm[key === "wing" ? "editingWing" : "editingCape"] = false;
  }
  async function importAux(key) {
    const expect = key === "wing" ? "20x16 (or a legacy 12x12)" : "any size, 20x16 recommended";
    Blockbench.import(
      { extensions: ["png"], type: "PNG", readtype: "buffer", title: `Import Ears ${key} image (${expect})` },
      async (files) => {
        if (!files.length) return;
        const bytes = new Uint8Array(files[0].content);
        const canvas = await decodePng(bytes).catch(() => null);
        if (!canvas) return Blockbench.showQuickMessage("Could not read that PNG", 2e3);
        if (key === "wing" && !(canvas.width === 20 && canvas.height === 16 || canvas.width === 12 && canvas.height === 12)) {
          return Blockbench.showMessageBox({
            title: "Wrong wing size",
            message: `Ears wings must be 20x16, or 12x12 for legacy skins. That image is ${canvas.width}x${canvas.height}.`
          });
        }
        state2.alfalfa.version = state2.alfalfa.version || 1;
        state2.alfalfa.data[key] = bytes;
        commitAlfalfa(`Import Ears ${key}`);
      }
    );
  }
  function removeAux(key) {
    delete state2.alfalfa.data[key];
    removeAuxTexture(AUX_ROLES[key].role);
    commitAlfalfa(`Remove Ears ${key}`);
  }
  function exportAux(key) {
    const bytes = state2.alfalfa.data[key];
    if (!bytes) return;
    Blockbench.export({
      type: "PNG",
      extensions: ["png"],
      name: `ears_${key}`,
      content: bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength),
      savetype: "buffer"
    });
  }
  async function pushAuxTexture(texture) {
    const key = texture.ears_role === WING_TEXTURE_NAME ? "wing" : "cape";
    const canvas = cloneToCanvas(texture);
    try {
      state2.alfalfa.data[key] = await encodePng(canvas);
      commitAlfalfa(`Update Ears ${key}`);
    } catch (e) {
      console.error("[Ears] could not re-encode the painted image", e);
    }
  }
  var SELECT_OPTIONS = {
    earMode: [
      ["NONE", "None"],
      ["ABOVE", "Above"],
      ["SIDES", "Sides"],
      ["OUT", "Out"],
      ["AROUND", "Around"],
      ["FLOPPY", "Floppy"],
      ["CROSS", "Cross"],
      ["TALL", "Tall"],
      ["TALL_CROSS", "Tall Cross"],
      ["BEHIND", "Behind (old, prefer Out)"]
    ],
    earAnchor: [["CENTER", "Center"], ["FRONT", "Front"], ["BACK", "Back"]],
    tailMode: [
      ["NONE", "None"],
      ["DOWN", "Down"],
      ["BACK", "Back"],
      ["UP", "Up"],
      ["VERTICAL", "Vertical"],
      ["CROSS", "Cross"],
      ["CROSS_OVERLAP", "Overlapping Cross"],
      ["STAR", "Star"],
      ["STAR_OVERLAP", "Overlapping Star"]
    ],
    wingMode: [
      ["NONE", "None"],
      ["SYMMETRIC_DUAL", "Symmetric Dual"],
      ["SYMMETRIC_SINGLE", "Symmetric Single"],
      ["ASYMMETRIC_L", "Asymmetric Single (Left)"],
      ["ASYMMETRIC_R", "Asymmetric Single (Right)"],
      ["ASYMMETRIC_DUAL", "Asymmetric Dual"],
      ["FLAT", "Flat"]
    ]
  };
  function buildPanel() {
    const existing = Panels[PLUGIN_ID];
    if (existing) {
      try {
        existing.delete();
      } catch (e) {
        console.warn("[Ears] could not remove the previous panel", e);
      }
    }
    state2.panel = new Panel(PLUGIN_ID, {
      name: "Ears",
      id: PLUGIN_ID,
      icon: "pets",
      growable: true,
      condition: { formats: FORMATS },
      default_position: { slot: "right_bar", float_position: [0, 0], float_size: [340, 700], height: 560 },
      component: {
        name: "ears-panel",
        data: () => ({ vm, options: SELECT_OPTIONS }),
        methods: {
          commit: (name) => commit(name),
          importAux: (key) => importAux(key),
          removeAux: (key) => removeAux(key),
          exportAux: (key) => exportAux(key),
          editAux: (key) => editAuxInProject(key),
          stopEditingAux: (key) => stopEditingAux(key),
          fillRegions: (onlyEmpty) => fillRegions(onlyEmpty),
          rebuildGeometry: () => rebuildGeometry(),
          flatten() {
            const texture = getSkinTexture();
            if (texture && flattenTexture(texture)) {
              Blockbench.showQuickMessage("Layers flattened", 2e3);
              refresh();
            }
          },
          openManipulator: () => Blockbench.openLink("https://ears.y2k.diy/manipulator/"),
          toggleEnabled() {
            vm.features.enabled = !vm.features.enabled;
            commit(vm.features.enabled ? "Enable Ears" : "Disable Ears");
          },
          setFormat(fmt) {
            vm.writeFormat = fmt;
            commit("Change Ears data format");
          },
          bendLabel: (i) => `Segment ${i + 1}`
        },
        template: `
				<div class="ears_panel">
					<div v-if="!vm.available" class="ears_empty">
						Open a 64x64 Minecraft Skin project to edit Ears data.
					</div>
					<template v-else>
						<div class="ears_row ears_header">
							<label class="ears_check">
								<input type="checkbox" :checked="vm.features.enabled" @change="toggleEnabled()"/>
								<span>Ears enabled</span>
							</label>
							<span class="ears_badge" :title="'Magic pixel format found in this skin'">
								{{ vm.format === 'none' ? 'no data' : vm.format }}
							</span>
						</div>

						<div v-if="vm.layered" class="ears_notice">
							Layers are on, so Ears data is kept in two managed layers
							(<b>Ears Data</b> and <b>Ears Alfalfa</b>) that must stay at the top of the
							stack. Everything else is yours to paint as usual.
							<div class="ears_row ears_buttons">
								<button @click="flatten()">Flatten layers</button>
							</div>
						</div>

						<div v-for="n in vm.notices" class="ears_notice">{{ n }}</div>

						<fieldset :disabled="!vm.features.enabled" class="ears_body">
							<h4>Ears</h4>
							<div class="ears_row">
								<label>Mode</label>
								<select v-model="vm.features.earMode" @change="commit('Change ear mode')">
									<option v-for="o in options.earMode" :value="o[0]">{{ o[1] }}</option>
								</select>
							</div>
							<div class="ears_row" v-if="vm.features.earMode !== 'NONE' && vm.features.earMode !== 'BEHIND'">
								<label>Anchor</label>
								<select v-model="vm.features.earAnchor" @change="commit('Change ear anchor')">
									<option v-for="o in options.earAnchor" :value="o[0]">{{ o[1] }}</option>
								</select>
							</div>

							<h4>Protrusions</h4>
							<div class="ears_row">
								<label class="ears_check">
									<input type="checkbox" v-model="vm.features.claws" @change="commit('Toggle claws')"/> Claws
								</label>
								<label class="ears_check">
									<input type="checkbox" v-model="vm.features.horn" @change="commit('Toggle horn')"/> Horn
								</label>
							</div>

							<h4>Tail</h4>
							<div class="ears_row">
								<label>Mode</label>
								<select v-model="vm.features.tailMode" @change="commit('Change tail mode')">
									<option v-for="o in options.tailMode" :value="o[0]">{{ o[1] }}</option>
								</select>
							</div>
							<template v-if="vm.features.tailMode !== 'NONE'">
								<div class="ears_row">
									<label>Segments</label>
									<input type="range" min="1" max="4" step="1" v-model.number="vm.features.tailSegments" @change="commit('Change tail segments')"/>
									<span class="ears_value">{{ vm.features.tailSegments }}</span>
								</div>
								<div class="ears_row" v-for="i in vm.features.tailSegments">
									<label>{{ bendLabel(i - 1) }}</label>
									<input type="range" min="-90" max="90" step="1"
										v-model.number="vm.features['tailBend' + (i - 1)]"
										@change="commit('Change tail bend')"/>
									<span class="ears_value">{{ Math.round(vm.features['tailBend' + (i - 1)]) }}&deg;</span>
								</div>
							</template>

							<h4>Snout</h4>
							<div class="ears_row">
								<label>Width</label>
								<input type="range" min="0" max="7" step="1" v-model.number="vm.features.snoutWidth" @change="commit('Change snout')"/>
								<span class="ears_value">{{ vm.features.snoutWidth || 'off' }}</span>
							</div>
							<template v-if="vm.features.snoutWidth > 0">
								<div class="ears_row">
									<label>Height</label>
									<input type="range" min="1" max="4" step="1" v-model.number="vm.features.snoutHeight" @change="commit('Change snout')"/>
									<span class="ears_value">{{ vm.features.snoutHeight }}</span>
								</div>
								<div class="ears_row">
									<label>Length</label>
									<input type="range" min="1" max="8" step="1" v-model.number="vm.features.snoutDepth" @change="commit('Change snout')"/>
									<span class="ears_value">{{ vm.features.snoutDepth }}</span>
								</div>
								<div class="ears_row">
									<label>Offset</label>
									<input type="range" min="0" :max="8 - vm.features.snoutHeight" step="1" v-model.number="vm.features.snoutOffset" @change="commit('Change snout')"/>
									<span class="ears_value">{{ vm.features.snoutOffset }}</span>
								</div>
							</template>

							<h4>Chest</h4>
							<div class="ears_row">
								<label>Size</label>
								<input type="range" min="0" max="1" step="0.05" v-model.number="vm.features.chestSize" @change="commit('Change chest size')"/>
								<span class="ears_value">{{ Math.round(vm.features.chestSize * 100) }}%</span>
							</div>

							<h4>Wings</h4>
							<div class="ears_row">
								<label>Mode</label>
								<select v-model="vm.features.wingMode" @change="commit('Change wing mode')">
									<option v-for="o in options.wingMode" :value="o[0]">{{ o[1] }}</option>
								</select>
							</div>
							<div class="ears_row" v-if="vm.features.wingMode !== 'NONE'">
								<label class="ears_check">
									<input type="checkbox" v-model="vm.features.animateWings" @change="commit('Toggle wing animation')"/> Animate wings
								</label>
							</div>
							<div class="ears_row ears_buttons">
								<button @click="importAux('wing')">{{ vm.hasWing ? 'Replace' : 'Import' }}</button>
								<button v-if="vm.hasWing" @click="exportAux('wing')">Export</button>
								<button v-if="vm.hasWing" @click="removeAux('wing')">Remove</button>
							</div>
							<div class="ears_row ears_buttons" v-if="vm.hasWing">
								<button v-if="!vm.editingWing" @click="editAux('wing')">Paint wing in Blockbench</button>
								<button v-else @click="stopEditingAux('wing')">Done painting wing</button>
							</div>

							<h4>Cape</h4>
							<div class="ears_row">
								<label class="ears_check">
									<input type="checkbox" v-model="vm.features.capeEnabled" @change="commit('Toggle cape')"/> Cape enabled
								</label>
							</div>
							<div class="ears_row ears_buttons">
								<button @click="importAux('cape')">{{ vm.hasCape ? 'Replace' : 'Import' }}</button>
								<button v-if="vm.hasCape" @click="exportAux('cape')">Export</button>
								<button v-if="vm.hasCape" @click="removeAux('cape')">Remove</button>
							</div>
							<div class="ears_row ears_buttons" v-if="vm.hasCape">
								<button v-if="!vm.editingCape" @click="editAux('cape')">Paint cape in Blockbench</button>
								<button v-else @click="stopEditingAux('cape')">Done painting cape</button>
							</div>

							<h4>Other</h4>
							<div class="ears_row">
								<label class="ears_check">
									<input type="checkbox" v-model="vm.features.emissive" @change="commit('Toggle emissive')"/> Emissive palette
								</label>
							</div>
							<div class="ears_row">
								<label>Write as</label>
								<select :value="vm.writeFormat" @change="setFormat($event.target.value)">
									<option value="v0">v0 (Pixelwise, matches the web tool)</option>
									<option value="v1">v1 (Binary)</option>
								</select>
							</div>
						</fieldset>

						<template v-if="vm.features.enabled && vm.regions.length">
							<h4 @click="vm.showRegions = !vm.showRegions" class="ears_clickable">
								Texture regions
								<span class="ears_badge">{{ vm.regionSummary.empty }} / {{ vm.regionSummary.total }} px undrawn</span>
							</h4>
							<div class="ears_hint">
								These are the pixels your current features read from \u2014 derived from the
								geometry, so it's exactly what Ears will sample.
							</div>
							<div class="ears_row ears_buttons">
								<button @click="fillRegions(true)" title="Paint a placeholder into regions that are still fully transparent">Fill empty regions</button>
								<button @click="vm.showRegions = !vm.showRegions">{{ vm.showRegions ? 'Hide list' : 'Show list' }}</button>
							</div>
							<ul v-if="vm.showRegions" class="ears_regions">
								<li v-for="r in vm.regions">
									<code>{{ r.x }}, {{ r.y }}</code> &mdash; {{ r.w }}&times;{{ r.h }}
								</li>
							</ul>
						</template>

						<template v-if="vm.features.enabled">
							<h4>Geometry</h4>
							<div class="ears_hint" v-if="vm.paintable">
								Built as real mesh elements, so you can paint them in 3D and select,
								hide, move or delete them like any other part. Changing a setting above
								regenerates them.
							</div>
							<div class="ears_hint" v-else>
								This project's format doesn't allow mesh elements, so the Ears geometry
								is a read-only preview. Create an <b>Ears Skin</b> project to paint it in 3D.
							</div>
							<div class="ears_row ears_buttons" v-if="vm.paintable">
								<button @click="rebuildGeometry()">Rebuild Ears geometry</button>
							</div>
							<div class="ears_hint" v-if="vm.meshStats && vm.meshStats.skipped">
								{{ vm.meshStats.skipped }} wing/cape quad(s) stay as a read-only preview \u2014
								they sample a 20&times;16 texture, which doesn't fit this project's UV space.
							</div>
						</template>

						<div class="ears_footer">
							Geometry by ears-common {{ vm.commonVersion }} &middot;
							<a href="#" @click.prevent="openManipulator()">web manipulator</a>
						</div>
					</template>
				</div>
			`
      }
    });
  }
  var PANEL_CSS = `
	/* Blockbench makes the panel wrapper a flex child with overflow hidden, so the
	   settings simply got clipped when the panel was shorter than its content --
	   which on a 1080p screen is always. min-height:0 is required as well, or a
	   flex item refuses to shrink below its content and never scrolls. */
	.ears_panel {
		padding: 8px;
		font-size: 13px;
		flex-direction: column;
		overflow-y: auto;
		overflow-x: hidden;
		min-height: 0;
	}
	.ears_panel > * { flex-shrink: 0; }
	.ears_panel h4 { margin: 12px 0 4px; padding-bottom: 2px; border-bottom: 1px solid var(--color-border); color: var(--color-light); }
	.ears_panel fieldset { border: none; margin: 0; padding: 0; min-width: 0; }
	.ears_panel fieldset[disabled] { opacity: 0.45; pointer-events: none; }
	.ears_row { display: flex; align-items: center; gap: 6px; margin: 4px 0; }
	.ears_row > label:first-child { flex: 0 0 72px; color: var(--color-text); }
	.ears_row select, .ears_row input[type=range] { flex: 1 1 auto; min-width: 0; }
	.ears_value { flex: 0 0 42px; text-align: right; color: var(--color-subtle_text); font-variant-numeric: tabular-nums; }
	.ears_check { display: flex; align-items: center; gap: 4px; flex: 0 0 auto; }
	.ears_header { justify-content: space-between; border-bottom: 1px solid var(--color-border); padding-bottom: 6px; }
	.ears_badge { background: var(--color-button); border-radius: 3px; padding: 1px 6px; font-size: 11px; color: var(--color-subtle_text); }
	.ears_notice { background: var(--color-back); border-left: 3px solid var(--color-accent); padding: 5px 7px; margin: 6px 0; font-size: 12px; color: var(--color-subtle_text); }
	.ears_warn { border-left-color: var(--color-warning, #e5a03c); }
	.ears_buttons { gap: 4px; }
	.ears_buttons button { flex: 1 1 auto; }
	.ears_empty { padding: 16px; text-align: center; color: var(--color-subtle_text); }
	.ears_clickable { cursor: pointer; display: flex; justify-content: space-between; align-items: baseline; gap: 6px; }
	.ears_hint { font-size: 11px; color: var(--color-subtle_text); margin: 2px 0 6px; }
	.ears_regions { margin: 4px 0 0; padding: 0 0 0 4px; list-style: none; max-height: 160px; overflow-y: auto; font-size: 12px; }
	.ears_regions li { padding: 1px 0; color: var(--color-subtle_text); }
	.ears_regions code { color: var(--color-light); font-variant-numeric: tabular-nums; }
	.ears_footer { margin-top: 12px; padding-top: 6px; border-top: 1px solid var(--color-border); font-size: 11px; color: var(--color-subtle_text); }
`;
  var listeners = {};
  function on(event, handler) {
    listeners[event] = handler;
    Blockbench.on(event, handler);
  }
  function onTextureEdited(data) {
    if (state2.suspend) return;
    const texture = data && (data.texture || data.textures && data.textures[0]);
    if (texture && texture.ears_role) {
      pushAuxTexture(texture);
      return;
    }
    queueRefresh();
  }
  function onSaveProject(data) {
    const model2 = data && data.model;
    if (!model2 || !Project || !Project.exploded_view) return;
    if (!Format || !FORMATS.includes(Format.id)) return;
    const generated = new Set(generatedMeshes().map((m) => m.uuid));
    unexplodeModel(model2, {
      isGenerated: (uuid2) => generated.has(uuid2),
      anchorOf: (uuid2) => {
        const mesh = Mesh.all.find((m) => m.uuid === uuid2);
        const group = mesh && mesh.parent;
        if (!group || !Array.isArray(group.children)) return null;
        const cubes = group.children.filter((c) => c instanceof Cube);
        const cube = cubes.find((c) => !isLayerCube(c)) || cubes[0];
        return cube ? cube.uuid : null;
      }
    });
  }
  Plugin.register(PLUGIN_ID, {
    title: "Ears Skin Editor",
    author: "HoodedHacker",
    description: "Edit a skin's Ears magic pixels and see the ears, tail, snout, horns and wings as live 3D geometry on the player model. Rendering is driven by Ears' own common module, so the preview matches the mod exactly.",
    icon: "pets",
    version: "1.0.0",
    variant: "both",
    tags: ["Minecraft: Java Edition", "Skins", "Ears"],
    min_version: "4.10.0",
    onload() {
      state2.css = Blockbench.addCSS(PANEL_CSS);
      if (!init()) {
        Blockbench.showMessageBox({
          title: "Ears Skin Editor",
          message: "ears-common failed to initialise, so the 3D preview is unavailable. See the dev console for details."
        });
      }
      state2.preview = new EarsPreview();
      registerFormat();
      patchSkinActions();
      patchPoseProperties(FORMAT_ID);
      installPoseFollow();
      buildPanel();
      state2.exportAction = new Action("export_ears_skin", {
        name: "Export Ears Skin",
        description: "Save the skin as a single PNG, with the Ears data baked in",
        icon: "pets",
        category: "file",
        condition: { formats: FORMATS },
        click: () => exportSkinPng()
      });
      MenuBar.addAction(state2.exportAction, "file.export");
      state2.packAction = new Action("export_ears_skin_pack", {
        name: "Export Ears Skin Pack\u2026",
        description: "Package one or more Ears skins as a Bedrock .mcpack, with geometry built from each skin's magic pixels",
        icon: "folder_zip",
        category: "file",
        click: () => exportSkinPack()
      });
      MenuBar.addAction(state2.packAction, "file.export");
      on("select_project", queueRefresh);
      on("load_project", queueRefresh);
      on("new_project", queueRefresh);
      on("finished_edit", queueRefresh);
      on("edit_texture", onTextureEdited);
      on("add_texture", queueRefresh);
      on("update_texture_selection", queueRefresh);
      on("undo", queueRefresh);
      on("redo", queueRefresh);
      on("update_visibility", queueRefresh);
      on("save_project", onSaveProject);
      queueRefresh();
    },
    onunload() {
      for (const [event, handler] of Object.entries(listeners)) Blockbench.removeListener(event, handler);
      unpatchSkinActions();
      uninstallPoseFollow();
      unpatchPoseProperties(FORMAT_ID);
      unregisterFormat();
      if (state2.exportAction) {
        MenuBar.removeAction("file.export.export_ears_skin");
        state2.exportAction.delete();
        state2.exportAction = null;
      }
      if (state2.packAction) {
        MenuBar.removeAction("file.export.export_ears_skin_pack");
        state2.packAction.delete();
        state2.packAction = null;
      }
      if (state2.preview) state2.preview.dispose();
      if (state2.panel) state2.panel.delete();
      if (state2.css && state2.css.delete) state2.css.delete();
      else if (state2.css && state2.css.remove) state2.css.remove();
      state2.preview = null;
      state2.panel = null;
      state2.css = null;
    }
  });
})();

})();
