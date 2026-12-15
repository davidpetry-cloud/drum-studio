(function dartProgram(){function copyProperties(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
b[r]=a[r]}}function mixinPropertiesHard(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
if(!b.hasOwnProperty(r)){b[r]=a[r]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var t=function(){}
t.prototype={p:{}}
var s=new t()
if(!(Object.getPrototypeOf(s)&&Object.getPrototypeOf(s).p===t.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var r=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(r))return true}}catch(q){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var t=Object.create(b.prototype)
copyProperties(a.prototype,t)
a.prototype=t}}function inheritMany(a,b){for(var t=0;t<b.length;t++){inherit(b[t],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){var s=d()
if(a[b]!==t){A.fo(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.a(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.co(b)
return new t(c,this)}:function(){if(t===null)t=A.co(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.co(a).prototype
return t}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var t=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var s=staticTearOffGetter(t)
a[b]=s}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var t=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var s=instanceTearOffGetter(c,t)
a[b]=s}function setOrUpdateInterceptorsByTag(a){var t=v.interceptorsByTag
if(!t){v.interceptorsByTag=a
return}copyProperties(a,t)}function setOrUpdateLeafTags(a){var t=v.leafTags
if(!t){v.leafTags=a
return}copyProperties(a,t)}function updateTypes(a){var t=v.types
var s=t.length
t.push.apply(t,a)
return s}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var t=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},s=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:t(0,0,null,["$0"],0),_instance_1u:t(0,1,null,["$1"],0),_instance_2u:t(0,2,null,["$2"],0),_instance_0i:t(1,0,null,["$0"],0),_instance_1i:t(1,1,null,["$1"],0),_instance_2i:t(1,2,null,["$2"],0),_static_0:s(0,null,["$0"],0),_static_1:s(1,null,["$1"],0),_static_2:s(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
cs(a,b,c,d){return{i:a,p:b,e:c,x:d}},
cp(a){var t,s,r,q,p,o="_$dart_js",n=a[v.dispatchPropertyName]
if(n==null)if($.cq==null){A.fb()
n=a[v.dispatchPropertyName]}if(n!=null){t=n.p
if(!1===t)return n.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return n.i
if(n.e===s)throw A.t(A.cN("Return interceptor for "+A.q(t(a,n))))}r=a.constructor
if(r==null)q=null
else{p=$.bI
if(p==null)p=$.bI=A.c0(o)
q=r[p]}if(q!=null)return q
q=A.fj(a)
if(q!=null)return q
if(typeof a=="function")return B.L
t=Object.getPrototypeOf(a)
if(t==null)return B.z
if(t===Object.prototype)return B.z
if(typeof r=="function"){p=$.bI
if(p==null)p=$.bI=A.c0(o)
Object.defineProperty(r,p,{value:B.p,enumerable:false,writable:true,configurable:true})
return B.p}return B.p},
a5(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.av.prototype
return J.b2.prototype}if(typeof a=="string")return J.ab.prototype
if(a==null)return J.aw.prototype
if(typeof a=="boolean")return J.b1.prototype
if(Array.isArray(a))return J.p.prototype
if(typeof a!="object"){if(typeof a=="function")return J.S.prototype
if(typeof a=="symbol")return J.aA.prototype
if(typeof a=="bigint")return J.ay.prototype
return a}if(a instanceof A.o)return a
return J.cp(a)},
dl(a){if(typeof a=="string")return J.ab.prototype
if(a==null)return a
if(Array.isArray(a))return J.p.prototype
if(typeof a!="object"){if(typeof a=="function")return J.S.prototype
if(typeof a=="symbol")return J.aA.prototype
if(typeof a=="bigint")return J.ay.prototype
return a}if(a instanceof A.o)return a
return J.cp(a)},
f7(a){if(a==null)return a
if(Array.isArray(a))return J.p.prototype
if(typeof a!="object"){if(typeof a=="function")return J.S.prototype
if(typeof a=="symbol")return J.aA.prototype
if(typeof a=="bigint")return J.ay.prototype
return a}if(a instanceof A.o)return a
return J.cp(a)},
bp(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.a5(a).v(a,b)},
Q(a){return J.a5(a).gj(a)},
cc(a){return J.f7(a).gu(a)},
cz(a){return J.dl(a).gn(a)},
dU(a){return J.a5(a).gl(a)},
X(a){return J.a5(a).h(a)},
b_:function b_(){},
b1:function b1(){},
aw:function aw(){},
az:function az(){},
T:function T(){},
bb:function bb(){},
aM:function aM(){},
S:function S(){},
ay:function ay(){},
aA:function aA(){},
p:function p(a){this.$ti=a},
b0:function b0(){},
bv:function bv(a){this.$ti=a},
as:function as(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
ax:function ax(){},
av:function av(){},
b2:function b2(){},
ab:function ab(){}},A={cd:function cd(){},
U(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
ch(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
cr(a){var t,s
for(t=$.F.length,s=0;s<t;++s)if(a===$.F[s])return!0
return!1},
by:function by(a){this.a=a},
bD:function bD(){},
au:function au(){},
aE:function aE(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
Z:function Z(a,b,c){this.a=a
this.b=b
this.$ti=c},
a_:function a_(a,b,c){this.a=a
this.b=b
this.$ti=c},
x:function x(){},
ds(a){var t=A.dr(a)
if(t!=null)return t
return"minified:"+a},
h_(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.D.b(a)},
q(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.X(a)
return t},
aK(a){var t,s=$.cI
if(s==null)s=$.cI=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
bc(a){var t,s,r,q
if(a instanceof A.o)return A.E(A.aW(a),null)
t=J.a5(a)
if(t===B.J||t===B.M||u.A.b(a)){s=B.q(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.E(A.aW(a),null)},
cJ(a){var t,s,r
if(a==null||typeof a=="number"||A.cm(a))return J.X(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.R)return a.h(0)
if(a instanceof A.V)return a.W(!0)
t=$.dO()
for(s=0;s<1;++s){r=t[s].ab(a)
if(r!=null)return r}return"Instance of '"+A.bc(a)+"'"},
B(a,b){if(a==null)J.cz(a)
throw A.t(A.dj(a,b))},
dj(a,b){var t,s="index"
if(!A.da(b))return new A.ar(!0,b,s,null)
t=J.cz(a)
if(b<0||b>=t)return A.e3(b,t,a,s)
return new A.bB(null,null,!0,b,s,"Value not in range")},
t(a){return A.v(a,new Error())},
v(a,b){var t
if(a==null)a=new A.bE()
b.dartException=a
t=A.fp
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
fp(){return J.X(this.dartException)},
dq(a,b){throw A.v(a,b==null?new Error():b)},
ca(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.dq(A.eG(a,b,c),t)},
eG(a,b,c){var t,s,r,q,p,o,n,m,l
if(typeof b=="string")t=b
else{s="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
r=s.length
q=b
if(q>r){c=q/r|0
q%=r}t=s[q]}p=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
o=u.j.b(a)?"list":"ByteData"
n=a.$flags|0
m="a "
if((n&4)!==0)l="constant "
else if((n&2)!==0){l="unmodifiable "
m="an "}else l=(n&1)!==0?"fixed-length ":""
return new A.bh("'"+t+"': Cannot "+p+" "+m+l+o)},
bo(a){throw A.t(A.aZ(a))},
ct(a){if(a==null)return J.Q(a)
if(typeof a=="object")return A.aK(a)
return J.Q(a)},
f4(a){if(typeof a=="number")return B.v.gj(a)
if(a instanceof A.bj)return A.aK(a)
if(a instanceof A.V)return a.gj(a)
return A.ct(a)},
dk(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.B(0,a[t],a[s])}return b},
e0(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.be().constructor.prototype):Object.create(new A.a8(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.cF(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.dX(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.cF(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
dX(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.t("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.dV)}throw A.t("Error in functionType of tearoff")},
dY(a,b,c,d){var t=A.cE
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
cF(a,b,c,d){if(c)return A.e_(a,b,d)
return A.dY(b.length,d,a,b)},
dZ(a,b,c,d){var t=A.cE,s=A.dW
switch(b?-1:a){case 0:throw A.t(new A.bC("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
e_(a,b,c){var t,s
if($.cC==null)$.cC=A.cB("interceptor")
if($.cD==null)$.cD=A.cB("receiver")
t=b.length
s=A.dZ(t,c,a,b)
return s},
co(a){return A.e0(a)},
dV(a,b){return A.aU(v.typeUniverse,A.aW(a.a),b)},
cE(a){return a.a},
dW(a){return a.b},
cB(a){var t,s,r,q=new A.a8("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.t(A.cA("Field name "+a+" not found."))},
c0(a){return v.getIsolateTag(a)},
fZ(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
fj(a){var t,s,r,q,p,o=A.a1($.dm.$1(a)),n=$.c_[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.c4[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.d2($.dh.$2(a,o))
if(r!=null){n=$.c_[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.c4[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.c9(t)
$.c_[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.c4[o]=t
return t}if(q==="-"){p=A.c9(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.dn(a,t)
if(q==="*")throw A.t(A.cN(o))
if(v.leafTags[o]===true){p=A.c9(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.dn(a,t)},
dn(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.cs(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
c9(a){return J.cs(a,!1,null,!!a.$iC)},
fl(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.c9(t)
else return J.cs(t,c,null,null)},
fb(){if(!0===$.cq)return
$.cq=!0
A.fc()},
fc(){var t,s,r,q,p,o,n,m
$.c_=Object.create(null)
$.c4=Object.create(null)
A.fa()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.dp.$1(p)
if(o!=null){n=A.fl(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
fa(){var t,s,r,q,p,o,n=B.D()
n=A.ap(B.E,A.ap(B.F,A.ap(B.r,A.ap(B.r,A.ap(B.G,A.ap(B.H,A.ap(B.I(B.q),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.dm=new A.c1(q)
$.dh=new A.c2(p)
$.dp=new A.c3(o)},
ap(a,b){return a(b)||b},
f5(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
k:function k(a,b){this.a=a
this.b=b},
at:function at(){},
I:function I(a,b){this.a=a
this.$ti=b},
aL:function aL(){},
R:function R(){},
aY:function aY(){},
bg:function bg(){},
be:function be(){},
a8:function a8(a,b){this.a=a
this.b=b},
bC:function bC(a){this.a=a},
N:function N(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
bz:function bz(a,b){this.a=a
this.b=b
this.c=null},
aC:function aC(a,b){this.a=a
this.$ti=b},
aD:function aD(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aB:function aB(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
c1:function c1(a){this.a=a},
c2:function c2(a){this.a=a},
c3:function c3(a){this.a=a},
V:function V(){},
ai:function ai(){},
af:function af(){},
aH:function aH(){},
b3:function b3(){},
ah:function ah(){},
aF:function aF(){},
aG:function aG(){},
ag:function ag(){},
b4:function b4(){},
b5:function b5(){},
b6:function b6(){},
b7:function b7(){},
b8:function b8(){},
b9:function b9(){},
aI:function aI(){},
ba:function ba(){},
aN:function aN(){},
aO:function aO(){},
aP:function aP(){},
aQ:function aQ(){},
cg(a,b){var t=b.c
return t==null?b.c=A.aS(a,"cG",[b.x]):t},
cL(a){var t=a.w
if(t===6||t===7)return A.cL(a.x)
return t===11||t===12},
ec(a){return a.as},
M(a){return A.bL(v.typeUniverse,a,!1)},
a3(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.a3(a0,t,a2,a3)
if(s===t)return a1
return A.cV(a0,s,!0)
case 7:t=a1.x
s=A.a3(a0,t,a2,a3)
if(s===t)return a1
return A.cU(a0,s,!0)
case 8:r=a1.y
q=A.ao(a0,r,a2,a3)
if(q===r)return a1
return A.aS(a0,a1.x,q)
case 9:p=a1.x
o=A.a3(a0,p,a2,a3)
n=a1.y
m=A.ao(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.ci(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.ao(a0,k,a2,a3)
if(j===k)return a1
return A.cW(a0,l,j)
case 11:i=a1.x
h=A.a3(a0,i,a2,a3)
g=a1.y
f=A.f1(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.cT(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.ao(a0,e,a2,a3)
p=a1.x
o=A.a3(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.cj(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.t(A.aX("Attempted to substitute unexpected RTI kind "+a))}},
ao(a,b,c,d){var t,s,r,q,p=b.length,o=A.bM(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.a3(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
f2(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.bM(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.a3(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
f1(a,b,c,d){var t,s=b.a,r=A.ao(a,s,c,d),q=b.b,p=A.ao(a,q,c,d),o=b.c,n=A.f2(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.bi()
t.a=r
t.b=p
t.c=n
return t},
a(a,b){a[v.arrayRti]=b
return a},
di(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.f9(t)
return a.$S()}return null},
fd(a,b){var t
if(A.cL(b))if(a instanceof A.R){t=A.di(a)
if(t!=null)return t}return A.aW(a)},
aW(a){if(a instanceof A.o)return A.al(a)
if(Array.isArray(a))return A.aj(a)
return A.cl(J.a5(a))},
aj(a){var t=a[v.arrayRti],s=u.b
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
al(a){var t=a.$ti
return t!=null?t:A.cl(a)},
cl(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.eN(a,t)},
eN(a,b){var t=a instanceof A.R?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.ew(v.typeUniverse,t.name)
b.$ccache=s
return s},
f9(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.bL(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
f8(a){return A.a4(A.al(a))},
cn(a){var t
if(a instanceof A.V)return A.f6(a.$r,a.U())
t=a instanceof A.R?A.di(a):null
if(t!=null)return t
if(u.l.b(a))return J.dU(a).a
if(Array.isArray(a))return A.aj(a)
return A.aW(a)},
a4(a){var t=a.r
return t==null?a.r=new A.bj(a):t},
f6(a,b){var t,s,r=b,q=r.length
if(q===0)return u.F
if(0>=q)return A.B(r,0)
t=A.aU(v.typeUniverse,A.cn(r[0]),"@<0>")
for(s=1;s<q;++s){if(!(s<r.length))return A.B(r,s)
t=A.cY(v.typeUniverse,t,A.cn(r[s]))}return A.aU(v.typeUniverse,t,a)},
L(a){return A.a4(A.bL(v.typeUniverse,a,!1))},
eM(a){var t=this
t.b=A.f0(t)
return t.b(a)},
f0(a){var t,s,r,q,p
if(a===u.K)return A.eT
if(A.a6(a))return A.eX
t=a.w
if(t===6)return A.eK
if(t===1)return A.dc
if(t===7)return A.eO
s=A.f_(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.a6)){a.f="$i"+r
if(r==="h")return A.eR
if(a===u.m)return A.eQ
return A.eW}}else if(t===10){q=A.f5(a.x,a.y)
p=q==null?A.dc:q
return p==null?A.d1(p):p}return A.eI},
f_(a){if(a.w===8){if(a===u.S)return A.da
if(a===u.i||a===u.H)return A.eS
if(a===u.N)return A.eV
if(a===u.y)return A.cm}return null},
eL(a){var t=this,s=A.eH
if(A.a6(t))s=A.eE
else if(t===u.K)s=A.d1
else if(A.aq(t)){s=A.eJ
if(t===u.t)s=A.eB
else if(t===u.v)s=A.d2
else if(t===u.u)s=A.ez
else if(t===u.n)s=A.d0
else if(t===u.I)s=A.eA
else if(t===u.z)s=A.eC}else if(t===u.S)s=A.bO
else if(t===u.N)s=A.a1
else if(t===u.y)s=A.ey
else if(t===u.H)s=A.eD
else if(t===u.i)s=A.aV
else if(t===u.m)s=A.d
t.a=s
return t.a(a)},
eI(a){var t=this
if(a==null)return A.aq(t)
return A.fe(v.typeUniverse,A.fd(a,t),t)},
eK(a){if(a==null)return!0
return this.x.b(a)},
eW(a){var t,s=this
if(a==null)return A.aq(s)
t=s.f
if(a instanceof A.o)return!!a[t]
return!!J.a5(a)[t]},
eR(a){var t,s=this
if(a==null)return A.aq(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.o)return!!a[t]
return!!J.a5(a)[t]},
eQ(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.o)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
db(a){if(typeof a=="object"){if(a instanceof A.o)return u.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
eH(a){var t=this
if(a==null){if(A.aq(t))return a}else if(t.b(a))return a
throw A.v(A.d4(a,t),new Error())},
eJ(a){var t=this
if(a==null||t.b(a))return a
throw A.v(A.d4(a,t),new Error())},
d4(a,b){return new A.bk("TypeError: "+A.cP(a,A.E(b,null)))},
cP(a,b){return A.bt(a)+": type '"+A.E(A.cn(a),null)+"' is not a subtype of type '"+b+"'"},
H(a,b){return new A.bk("TypeError: "+A.cP(a,b))},
eO(a){var t=this
return t.x.b(a)||A.cg(v.typeUniverse,t).b(a)},
eT(a){return a!=null},
d1(a){if(a!=null)return a
throw A.v(A.H(a,"Object"),new Error())},
eX(a){return!0},
eE(a){return a},
dc(a){return!1},
cm(a){return!0===a||!1===a},
ey(a){if(!0===a)return!0
if(!1===a)return!1
throw A.v(A.H(a,"bool"),new Error())},
ez(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.v(A.H(a,"bool?"),new Error())},
aV(a){if(typeof a=="number")return a
throw A.v(A.H(a,"double"),new Error())},
eA(a){if(typeof a=="number")return a
if(a==null)return a
throw A.v(A.H(a,"double?"),new Error())},
da(a){return typeof a=="number"&&Math.floor(a)===a},
bO(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.v(A.H(a,"int"),new Error())},
eB(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.v(A.H(a,"int?"),new Error())},
eS(a){return typeof a=="number"},
eD(a){if(typeof a=="number")return a
throw A.v(A.H(a,"num"),new Error())},
d0(a){if(typeof a=="number")return a
if(a==null)return a
throw A.v(A.H(a,"num?"),new Error())},
eV(a){return typeof a=="string"},
a1(a){if(typeof a=="string")return a
throw A.v(A.H(a,"String"),new Error())},
d2(a){if(typeof a=="string")return a
if(a==null)return a
throw A.v(A.H(a,"String?"),new Error())},
d(a){if(A.db(a))return a
throw A.v(A.H(a,"JSObject"),new Error())},
eC(a){if(a==null)return a
if(A.db(a))return a
throw A.v(A.H(a,"JSObject?"),new Error())},
df(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.E(a[r],b)
return t},
eZ(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.df(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.E(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
d5(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.a([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.f.p(a3,"T"+(s+r))
for(q=u.Q,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.B(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.E(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.E(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.E(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.E(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.E(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
E(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.E(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.E(a.x,b)+">"
if(m===8){q=A.f3(a.x)
p=a.y
return p.length>0?q+("<"+A.df(p,b)+">"):q}if(m===10)return A.eZ(a,b)
if(m===11)return A.d5(a,b,null)
if(m===12)return A.d5(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.B(b,o)
return b[o]}return"?"},
f3(a){var t=A.dr(a)
if(t!=null)return t
return"minified:"+a},
ex(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
ew(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.bL(a,b,!1)
else if(typeof n=="number"){t=n
s=A.aT(a,5,"#")
r=A.bM(t)
for(q=0;q<t;++q)r[q]=s
p=A.aS(a,b,r)
o[b]=p
return p}else return n},
ev(a,b){return A.cZ(a.tR,b)},
eu(a,b){return A.cZ(a.eT,b)},
bL(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.cX(a,null,b,!1)
s.set(b,t)
return t},
aU(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.cX(a,b,c,!0)
r.set(c,s)
return s},
cY(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.ci(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
cX(a,b,c,d){return A.en(A.eh(a,b,c,d))},
W(a,b){b.a=A.eL
b.b=A.eM
return b},
aT(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.J(null,null)
t.w=b
t.as=c
s=A.W(a,t)
a.eC.set(c,s)
return s},
cV(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.es(a,b,s,c)
a.eC.set(s,t)
return t},
es(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.a6(b))if(!(b===u.P||b===u.T))if(t!==6)s=t===7&&A.aq(b.x)
if(s)return b
else if(t===1)return u.P}r=new A.J(null,null)
r.w=6
r.x=b
r.as=c
return A.W(a,r)},
cU(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.eq(a,b,s,c)
a.eC.set(s,t)
return t},
eq(a,b,c,d){var t,s
if(d){t=b.w
if(A.a6(b)||b===u.K)return b
else if(t===1)return A.aS(a,"cG",[b])
else if(b===u.P||b===u.T)return u.Y}s=new A.J(null,null)
s.w=7
s.x=b
s.as=c
return A.W(a,s)},
et(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.J(null,null)
t.w=13
t.x=b
t.as=r
s=A.W(a,t)
a.eC.set(r,s)
return s},
aR(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
ep(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
aS(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.aR(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.J(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.W(a,s)
a.eC.set(q,r)
return r},
ci(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.aR(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.J(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.W(a,p)
a.eC.set(r,o)
return o},
cW(a,b,c){var t,s,r="+"+(b+"("+A.aR(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.J(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.W(a,t)
a.eC.set(r,s)
return s},
cT(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.aR(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.aR(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.ep(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.J(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.W(a,q)
a.eC.set(s,p)
return p},
cj(a,b,c,d){var t,s=b.as+("<"+A.aR(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.er(a,b,c,s,d)
a.eC.set(s,t)
return t},
er(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.bM(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.a3(a,b,s,0)
n=A.ao(a,c,s,0)
return A.cj(a,o,n,c!==n)}}m=new A.J(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.W(a,m)},
eh(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
en(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.ej(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.cR(a,s,m,l,!1)
else if(r===46)s=A.cR(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.a0(a.u,a.e,l.pop()))
break
case 94:l.push(A.et(a.u,l.pop()))
break
case 35:l.push(A.aT(a.u,5,"#"))
break
case 64:l.push(A.aT(a.u,2,"@"))
break
case 126:l.push(A.aT(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.el(a,l)
break
case 38:A.ek(a,l)
break
case 63:q=a.u
l.push(A.cV(q,A.a0(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.cU(q,A.a0(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.ei(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.cS(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.eo(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-2)
break
case 43:o=m.indexOf("(",s)
l.push(m.substring(s,o))
l.push(-4)
l.push(a.p)
a.p=l.length
s=o+1
break
default:throw"Bad character "+r}}}n=l.pop()
return A.a0(a.u,a.e,n)},
ej(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
cR(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.ex(t,p.x)[q]
if(o==null)A.dq('No "'+q+'" in "'+A.ec(p)+'"')
d.push(A.aU(t,p,o))}else d.push(q)
return n},
el(a,b){var t,s=a.u,r=A.cQ(a,b),q=b.pop()
if(typeof q=="string")b.push(A.aS(s,q,r))
else{t=A.a0(s,a.e,q)
switch(t.w){case 11:b.push(A.cj(s,t,r,a.n))
break
default:b.push(A.ci(s,t,r))
break}}},
ei(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.cQ(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.a0(q,a.e,p)
r=new A.bi()
r.a=t
r.b=o
r.c=n
b.push(A.cT(q,s,r))
return
case-4:b.push(A.cW(q,b.pop(),t))
return
default:throw A.t(A.aX("Unexpected state under `()`: "+A.q(p)))}},
ek(a,b){var t=b.pop()
if(0===t){b.push(A.aT(a.u,1,"0&"))
return}if(1===t){b.push(A.aT(a.u,4,"1&"))
return}throw A.t(A.aX("Unexpected extended operation "+A.q(t)))},
cQ(a,b){var t=b.splice(a.p)
A.cS(a.u,a.e,t)
a.p=b.pop()
return t},
a0(a,b,c){if(typeof c=="string")return A.aS(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.em(a,b,c)}else return c},
cS(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.a0(a,b,c[t])},
eo(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.a0(a,b,c[t])},
em(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.t(A.aX("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.t(A.aX("Bad index "+c+" for "+b.h(0)))},
fe(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.u(a,b,null,c,null)
s.set(c,t)}return t},
u(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.a6(d))return!0
t=b.w
if(t===4)return!0
if(A.a6(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.u(a,c[b.x],c,d,e))return!0
r=d.w
q=u.P
if(b===q||b===u.T){if(r===7)return A.u(a,b,c,d.x,e)
return d===q||d===u.T||r===6}if(d===u.K){if(t===7)return A.u(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.u(a,b.x,c,d,e))return!1
return A.u(a,A.cg(a,b),c,d,e)}if(t===6)return A.u(a,q,c,d,e)&&A.u(a,b.x,c,d,e)
if(r===7){if(A.u(a,b,c,d.x,e))return!0
return A.u(a,b,c,A.cg(a,d),e)}if(r===6)return A.u(a,b,c,q,e)||A.u(a,b,c,d.x,e)
if(s)return!1
q=t!==11
if((!q||t===12)&&d===u.Z)return!0
p=t===10
if(p&&d===u.L)return!0
if(r===12){if(b===u.g)return!0
if(t!==12)return!1
o=b.y
n=d.y
m=o.length
if(m!==n.length)return!1
c=c==null?o:o.concat(c)
e=e==null?n:n.concat(e)
for(l=0;l<m;++l){k=o[l]
j=n[l]
if(!A.u(a,k,c,j,e)||!A.u(a,j,e,k,c))return!1}return A.d9(a,b.x,c,d.x,e)}if(r===11){if(b===u.g)return!0
if(q)return!1
return A.d9(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.eP(a,b,c,d,e)}if(p&&r===10)return A.eU(a,b,c,d,e)
return!1},
d9(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.u(a2,a3.x,a4,a5.x,a6))return!1
t=a3.y
s=a5.y
r=t.a
q=s.a
p=r.length
o=q.length
if(p>o)return!1
n=o-p
m=t.b
l=s.b
k=m.length
j=l.length
if(p+k<o+j)return!1
for(i=0;i<p;++i){h=r[i]
if(!A.u(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.u(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.u(a2,l[i],a6,h,a4))return!1}g=t.c
f=s.c
e=g.length
d=f.length
for(c=0,b=0;b<d;b+=3){a=f[b]
for(;;){if(c>=e)return!1
a0=g[c]
c+=3
if(a<a0)return!1
a1=g[c-2]
if(a0<a){if(a1)return!1
continue}h=f[b+1]
if(a1&&!h)return!1
h=g[c-1]
if(!A.u(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
eP(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.aU(a,b,s[p])
return A.d_(a,q,null,c,d.y,e)}return A.d_(a,b.y,null,c,d.y,e)},
d_(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.u(a,b[t],d,e[t],f))return!1
return!0},
eU(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.u(a,s[t],c,r[t],e))return!1
return!0},
aq(a){var t=a.w,s=!0
if(!(a===u.P||a===u.T))if(!A.a6(a))if(t!==6)s=t===7&&A.aq(a.x)
return s},
a6(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.Q},
cZ(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
bM(a){return a>0?new Array(a):v.typeUniverse.sEA},
J:function J(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
bi:function bi(){this.c=this.b=this.a=null},
bj:function bj(a){this.a=a},
bH:function bH(){},
bk:function bk(a){this.a=a},
A(a,b,c){return b.i("@<0>").E(c).i("ce<1,2>").a(A.dk(a,new A.N(b.i("@<0>").E(c).i("N<1,2>"))))},
e8(a,b){return new A.N(a.i("@<0>").E(b).i("N<1,2>"))},
cf(a){var t,s
if(A.cr(a))return"{...}"
t=new A.bf("")
try{s={}
B.f.p($.F,a)
t.a+="{"
s.a=!0
a.L(0,new A.bA(s,t))
t.a+="}"}finally{if(0>=$.F.length)return A.B($.F,-1)
$.F.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
m:function m(){},
ad:function ad(){},
bA:function bA(a,b){this.a=a
this.b=b},
ea(a,b,c){var t,s,r=A.a([],c.i("p<0>"))
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.bo)(a),++s)B.f.p(r,c.a(a[s]))
r.$flags=1
return r},
n(a,b){var t=A.e9(a,b)
return t},
e9(a,b){var t=A.a(a.slice(0),b.i("p<0>"))
return t},
cM(a,b,c){var t=J.cc(b)
if(!t.k())return a
if(c.length===0){do a+=A.q(t.gm())
while(t.k())}else{a+=A.q(t.gm())
while(t.k())a=a+c+A.q(t.gm())}return a},
bt(a){if(typeof a=="number"||A.cm(a)||a==null)return J.X(a)
if(typeof a=="string")return JSON.stringify(a)
return A.cJ(a)},
aX(a){return new A.bq(a)},
cA(a){return new A.ar(!1,null,null,a)},
e3(a,b,c,d){return new A.bu(b,!0,a,d,"Index out of range")},
cO(a){return new A.bh(a)},
cN(a){return new A.bF(a)},
aZ(a){return new A.br(a)},
e7(a,b,c){var t,s
if(A.cr(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.a([],u.s)
B.f.p($.F,a)
try{A.eY(a,t)}finally{if(0>=$.F.length)return A.B($.F,-1)
$.F.pop()}s=A.cM(b,u.V.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
cH(a,b,c){var t,s
if(A.cr(a))return b+"..."+c
t=new A.bf(b)
B.f.p($.F,a)
try{s=t
s.a=A.cM(s.a,a,", ")}finally{if(0>=$.F.length)return A.B($.F,-1)
$.F.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
eY(a,b){var t,s,r,q,p,o,n,m=a.gu(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.k())return
t=A.q(m.gm())
B.f.p(b,t)
l+=t.length+2;++k}if(!m.k()){if(k<=5)return
if(0>=b.length)return A.B(b,-1)
s=b.pop()
if(0>=b.length)return A.B(b,-1)
r=b.pop()}else{q=m.gm();++k
if(!m.k()){if(k<=4){B.f.p(b,A.q(q))
return}s=A.q(q)
if(0>=b.length)return A.B(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gm();++k
for(;m.k();q=p,p=o){o=m.gm();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.B(b,-1)
l-=b.pop().length+2;--k}B.f.p(b,"...")
return}}r=A.q(q)
s=A.q(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.B(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.f.p(b,n)
B.f.p(b,r)
B.f.p(b,s)},
eb(a,b,c,d){var t
if(B.o===c){t=B.j.gj(a)
b=J.Q(b)
return A.ch(A.U(A.U($.cb(),t),b))}if(B.o===d){t=B.j.gj(a)
b=J.Q(b)
c=J.Q(c)
return A.ch(A.U(A.U(A.U($.cb(),t),b),c))}t=B.j.gj(a)
b=J.Q(b)
c=J.Q(c)
d=J.Q(d)
d=A.ch(A.U(A.U(A.U(A.U($.cb(),t),b),c),d))
return d},
bG:function bG(){},
bs:function bs(){},
bq:function bq(a){this.a=a},
bE:function bE(){},
ar:function ar(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bB:function bB(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
bu:function bu(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
bh:function bh(a){this.a=a},
bF:function bF(a){this.a=a},
br:function br(a){this.a=a},
f:function f(){},
ae:function ae(a,b,c){this.a=a
this.b=b
this.$ti=c},
aJ:function aJ(){},
o:function o(){},
bf:function bf(a){this.a=a},
bJ:function bJ(){this.b=this.a=0},
cK(a){var t,s
for(t=0;t<7;++t){s=B.a3[t]
if(s.c===a)return s}return null},
r(a,b,c,d,e,f,g,h,i,j,k,l){return new A.e(a,h==null?a*1.2:h,k,l,c,e,f,g,j,i,d,b)},
y(a,b,c,d,e,f,g){return new A.G(a,b,c,d,f,e,g)},
bV(a,b){var t
A:{if(a instanceof A.e){t=a.Q
t=t==null?null:u.R.a(A.bV(t,b))
t=A.r(a.d,a.c,a.w,a.b,a.x,a.y,a.z,a.e,a.a*b,t,a.f,a.r)
break A}if(a instanceof A.i){t=a.r
t=t==null?null:u.p.a(A.bV(t,b))
t=new A.i(a.d,a.e,a.f,t,a.a*b,a.b,a.c)
break A}t=null}return t},
ff(a){var t,s,r
for(t=$.cx(),s=0;s<21;++s){r=t[s]
if(r.a===a)return r}return null},
fi(){var t=$.cx(),s=A.aj(t)
return new A.Z(t,s.i("P(1)").a(new A.c5()),s.i("Z<1>"))},
K(a,b,c,d,e){return new A.O(a,b,c,d,e)},
fm(a){var t,s,r
for(t=$.cy(),s=0;s<17;++s){r=t[s]
if(r.a===a)return r}return null},
fn(a,b){var t,s,r,q,p=B.x.q(0,b)
if(p==null)return null
t=A.a([],u._)
for(s=a.e,r=s.length,q=0;q<s.length;s.length===r||(0,A.bo)(s),++q)t.push(A.bV(s[q],p))
return t},
bU(a,b){var t,s,r,q,p=A.e8(u.X,u.k)
for(t=new A.aC(a,A.al(a).i("aC<1,2>")).gu(0);t.k();){s=t.d
r=s.a
q=s.b
p.B(0,r,b.$2(q.a,q.b))}return p},
d8(a){return A.a([A.r(220,0.004,0,0.06,null,0,1,null,a,null,0.012,"sine")],u._)},
dg(a){return A.a([new A.i(1000,0.8,"bandpass",null,a*2.6,0.07,0.012)],u._)},
d3(a){var t=u._
return A.A([B.b,A.a([B.y,B.B],t),B.a,A.a([B.C],t),B.c,A.a([B.ba,B.au],t),B.d,a.$1(0.15),B.h,A.a([B.bl],t),B.e,A.a([B.bi],t),B.i,a.$1(0.09)],u.X,u.k)},
bT(a){var t=null
return A.a([A.r(440,0.004,0,0.35,t,0,1,460,a,t,0.012,"sine"),A.r(880,0.004,0,0.16,t,0,1,900,a*0.3,t,0.012,"sine"),new A.i(900,3,"bandpass",t,a*0.2,0.015,0.002)],u._)},
bl(a){return A.a([A.r(220,0.004,1.12,0.45,null,0,1,240,a,null,0.01,"sine")],u._)},
bS(a){var t=null
return A.a([new A.i(400,1,"bandpass",t,a,0.04,0.002),A.r(200,0.004,0,0.03,t,0,1,t,a*0.5,t,0.012,"sine")],u._)},
bY(a,b){var t="bandpass"
return A.a([A.r(a,0,0,0.04,t,a,6,a,b*2.2,null,0.012,"triangle"),new A.i(a*2,1.5,t,null,b*0.25,0.03,0)],u._)},
bW(a,b){return new A.i(1000,0.8,"bandpass",null,a*4,Math.max(b,0.05),0.008)},
d7(a,b,c){return new A.i(8000,1,"highpass",A.bW(a,b),a,b,c)},
bm(a){return A.a([A.r(55,0.004,0,0.25,null,0,1,140,a,null,0.05,"sine")],u._)},
an(a,b){return A.r(a,0.004,0,0.09,"lowpass",1200,0.5,a*1.25,b*0.5,null,0.012,"sine")},
a2(a){return new A.i(8000,1,"highpass",A.bW(a,0.04),a,0.04,0.002)},
bR(a){var t=a*0.8
return new A.i(8000,1,"highpass",A.bW(t,0.06),t,0.06,0.008)},
ck(a){return new A.i(9000,1,"highpass",A.bW(a,0.03),a,0.03,0.002)},
bX(a,b){return A.r(2600,0.002,0,b,null,0,1,2600,a,A.r(1175,0.004,0,b,null,0,1,1175,a*1.6,null,0.012,"sine"),0.012,"sine")},
ak(a,b){return A.r(a,0.001,0,0.015,null,0,1,a,b,null,0.012,"sine")},
bn(a,b,c){var t=null,s="sine",r=a*1.52,q=a*2.4
return A.a([A.r(a,0.004,0,c,t,0,1,a,b,t,0.012,s),A.r(r,0.004,0,c*0.8,t,0,1,r,b*0.5,t,0.012,s),A.r(q,0.004,0,c*0.5,t,0,1,q,b*0.3,t,0.012,s)],u._)},
am(a,b){var t=null,s=a*4
return A.a([A.r(a,0.004,0,0.45,t,0,1,a,b,t,0.012,"sine"),A.r(s,0.004,0,0.08,t,0,1,s,b*0.12,t,0.012,"sine")],u._)},
D:function D(a,b,c){this.c=a
this.a=b
this.b=c},
Y:function Y(a,b,c){this.c=a
this.a=b
this.b=c},
z:function z(){},
e:function e(a,b,c,d,e,f,g,h,i,j,k,l){var _=this
_.d=a
_.e=b
_.f=c
_.r=d
_.w=e
_.x=f
_.y=g
_.z=h
_.Q=i
_.a=j
_.b=k
_.c=l},
i:function i(a,b,c,d,e,f,g){var _=this
_.d=a
_.e=b
_.f=c
_.r=d
_.a=e
_.b=f
_.c=g},
G:function G(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
bd:function bd(){},
c5:function c5(){},
O:function O(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
bZ:function bZ(){},
bP:function bP(){},
bQ:function bQ(){},
bN:function bN(){},
fk(){var t,s,r,q,p,o,n,m,l,k,j=new A.bw(),i=u.W,h=A.a([],i)
for(t=A.fi(),s=J.cc(t.a),t=new A.a_(s,t.b,t.$ti.i("a_<1>")),r=u.h,q=u.U,p=u.s;t.k();){o=s.gm()
n={}
n.id=o.a
n.name=o.b
n.family=o.c.c
m=A.a([o.e],p)
o=o.f
if(o.length!==0)B.f.J(m,A.a([o,"The Metronome can play it full."],p))
n.note=new A.Z(m,r.a(new A.c6()),q).a7(0," ")
h.push(n)}i=A.a([],i)
for(t=$.cy(),l=0;l<17;++l){k=t[l]
n={}
n.letter=k.a
n.name=k.b
n.short=k.c
n.group=k.d
i.push(n)}n={}
n.list=h
n.play=A.d6(new A.c7(j))
n.strokes=i
n.stroke=A.d6(new A.c8(j))
v.G.dsKits=n},
c6:function c6(){},
c7:function c7(a){this.a=a},
c8:function c8(a){this.a=a},
bw:function bw(){this.b=this.a=null},
bx:function bx(a,b){this.a=a
this.b=b},
dr(a){return v.mangledGlobalNames[a]},
fo(a){throw A.v(new A.by("Field '"+a+"' has been assigned during initialization."),new Error())},
d6(a){var t
if(typeof a=="function")throw A.t(A.cA("Attempting to rewrap a JS function."))
t=function(b,c){return function(d,e,f,g,h){return b(c,d,e,f,g,h,arguments.length)}}(A.eF,a)
t[$.cu()]=a
return t},
eF(a,b,c,d,e,f,g){u.Z.a(a)
A.bO(g)
if(g>=5)return a.$5(b,c,d,e,f)
if(g===4)return a.$4(b,c,d,e)
if(g===3)return a.$3(b,c,d)
if(g===2)return a.$2(b,c)
if(g===1)return a.$1(b)
return a.$0()}},B={}
var w=[A,J,B]
var $={}
A.cd.prototype={}
J.b_.prototype={
v(a,b){return a===b},
gj(a){return A.aK(a)},
h(a){return"Instance of '"+A.bc(a)+"'"},
gl(a){return A.a4(A.cl(this))}}
J.b1.prototype={
h(a){return String(a)},
gj(a){return a?519018:218159},
gl(a){return A.a4(u.y)},
$ij:1,
$iP:1}
J.aw.prototype={
v(a,b){return null==b},
h(a){return"null"},
gj(a){return 0},
$ij:1}
J.az.prototype={$il:1}
J.T.prototype={
gj(a){return 0},
h(a){return String(a)}}
J.bb.prototype={}
J.aM.prototype={}
J.S.prototype={
h(a){var t=a[$.dt()]
if(t==null)t=a[$.cu()]
if(t==null)return this.Y(a)
return"JavaScript function for "+J.X(t)},
$ia9:1}
J.ay.prototype={
gj(a){return 0},
h(a){return String(a)}}
J.aA.prototype={
gj(a){return 0},
h(a){return String(a)}}
J.p.prototype={
p(a,b){A.aj(a).c.a(b)
a.$flags&1&&A.ca(a,29)
a.push(b)},
J(a,b){A.aj(a).i("f<1>").a(b)
a.$flags&1&&A.ca(a,"addAll",2)
this.a_(a,b)
return},
a_(a,b){var t,s
u.b.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.t(A.aZ(a))
for(s=0;s<t;++s)a.push(b[s])},
h(a){return A.cH(a,"[","]")},
gu(a){return new J.as(a,a.length,A.aj(a).i("as<1>"))},
gj(a){return A.aK(a)},
gn(a){return a.length},
B(a,b,c){A.aj(a).c.a(c)
a.$flags&2&&A.ca(a)
if(!(b>=0&&b<a.length))throw A.t(A.dj(a,b))
a[b]=c},
$if:1,
$ih:1}
J.b0.prototype={
ab(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.bc(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.bv.prototype={}
J.as.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.bo(r)
throw A.t(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iaa:1}
J.ax.prototype={
aa(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.t(A.cO(""+a+".round()"))},
h(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gj(a){var t,s,r,q,p=a|0
if(a===p)return p&536870911
t=Math.abs(a)
s=Math.log(t)/0.6931471805599453|0
r=Math.pow(2,s)
q=t<1?t/r:r/t
return((q*9007199254740992|0)+(q*3542243181176521|0))*599197+s*1259&536870911},
t(a,b){return(a|0)===a?a/b|0:this.a3(a,b)},
a3(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.t(A.cO("Result of truncating division is "+A.q(t)+": "+A.q(a)+" ~/ "+b))},
gl(a){return A.a4(u.H)},
$ic:1,
$ia7:1}
J.av.prototype={
gl(a){return A.a4(u.S)},
$ij:1,
$ib:1}
J.b2.prototype={
gl(a){return A.a4(u.i)},
$ij:1}
J.ab.prototype={
h(a){return a},
gj(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
gl(a){return A.a4(u.N)},
gn(a){return a.length},
$ij:1,
$iw:1}
A.by.prototype={
h(a){return"LateInitializationError: "+this.a}}
A.bD.prototype={}
A.au.prototype={}
A.aE.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=J.dl(r),p=q.gn(r)
if(s.b!==p)throw A.t(A.aZ(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.a4(r,t);++s.c
return!0},
$iaa:1}
A.Z.prototype={
gu(a){return new A.a_(J.cc(this.a),this.b,this.$ti.i("a_<1>"))}}
A.a_.prototype={
k(){var t,s
for(t=this.a,s=this.b;t.k();)if(s.$1(t.gm()))return!0
return!1},
gm(){return this.a.gm()},
$iaa:1}
A.x.prototype={}
A.k.prototype={$r:"+(1,2)",$s:1}
A.at.prototype={
h(a){return A.cf(this)},
$iac:1}
A.I.prototype={
C(){var t=this,s=t.$map
if(s==null){s=new A.aB(t.$ti.i("aB<1,2>"))
A.dk(t.a,s)
t.$map=s}return s},
K(a){return this.C().K(a)},
q(a,b){return this.C().q(0,b)},
L(a,b){this.$ti.i("~(1,2)").a(b)
this.C().L(0,b)},
gn(a){return this.C().a}}
A.aL.prototype={}
A.R.prototype={
h(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.ds(s==null?"unknown":s)+"'"},
$ia9:1,
gac(){return this},
$C:"$1",
$R:1,
$D:null}
A.aY.prototype={$C:"$2",$R:2}
A.bg.prototype={}
A.be.prototype={
h(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.ds(t)+"'"}}
A.a8.prototype={
v(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.a8))return!1
return this.$_target===b.$_target&&this.a===b.a},
gj(a){return(A.ct(this.a)^A.aK(this.$_target))>>>0},
h(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.bc(this.a)+"'")}}
A.bC.prototype={
h(a){return"RuntimeError: "+this.a}}
A.N.prototype={
gn(a){return this.a},
K(a){var t=this.a5(a)
return t},
a5(a){var t=this.d
if(t==null)return!1
return this.D(this.T(t,a),a)>=0},
q(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.a6(b)},
a6(a){var t,s,r=this.d
if(r==null)return null
t=this.T(r,a)
s=this.D(t,a)
if(s<0)return null
return t[s].b},
B(a,b,c){var t,s,r,q,p,o,n=this,m=A.al(n)
m.c.a(b)
m.y[1].a(c)
if(typeof b=="string"){t=n.b
n.P(t==null?n.b=n.H():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=n.c
n.P(s==null?n.c=n.H():s,b,c)}else{r=n.d
if(r==null)r=n.d=n.H()
q=n.M(b)
p=r[q]
if(p==null)r[q]=[n.I(b,c)]
else{o=n.D(p,b)
if(o>=0)p[o].b=c
else p.push(n.I(b,c))}}},
L(a,b){var t,s,r=this
A.al(r).i("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.t(A.aZ(r))
t=t.c}},
P(a,b,c){var t,s=A.al(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.I(b,c)
else t.b=c},
I(a,b){var t=this,s=A.al(t),r=new A.bz(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else t.f=t.f.c=r;++t.a
t.r=t.r+1&1073741823
return r},
M(a){return J.Q(a)&1073741823},
T(a,b){return a[this.M(b)]},
D(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.bp(a[s].a,b))return s
return-1},
h(a){return A.cf(this)},
H(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$ice:1}
A.bz.prototype={}
A.aC.prototype={
gn(a){return this.a.a},
gu(a){var t=this.a
return new A.aD(t,t.r,t.e,this.$ti.i("aD<1,2>"))}}
A.aD.prototype={
gm(){var t=this.d
t.toString
return t},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.t(A.aZ(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=new A.ae(t.a,t.b,s.$ti.i("ae<1,2>"))
s.c=t.c
return!0}},
$iaa:1}
A.aB.prototype={
M(a){return A.f4(a)&1073741823},
D(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.bp(a[s].a,b))return s
return-1}}
A.c1.prototype={
$1(a){return this.a(a)},
$S:3}
A.c2.prototype={
$2(a,b){return this.a(a,b)},
$S:4}
A.c3.prototype={
$1(a){return this.a(A.a1(a))},
$S:5}
A.V.prototype={
h(a){return this.W(!1)},
W(a){var t,s,r,q,p,o=this.a2(),n=this.U(),m=(a?"Record ":"")+"("
for(t=o.length,s="",r=0;r<t;++r,s=", "){m+=s
q=o[r]
if(typeof q=="string")m=m+q+": "
if(!(r<n.length))return A.B(n,r)
p=n[r]
m=a?m+A.cJ(p):m+A.q(p)}m+=")"
return m.charCodeAt(0)==0?m:m},
a2(){var t,s=this.$s
while($.bK.length<=s)B.f.p($.bK,null)
t=$.bK[s]
if(t==null){t=this.a1()
B.f.B($.bK,s,t)}return t},
a1(){var t,s,r,q=this.$r,p=q.indexOf("("),o=q.substring(1,p),n=q.substring(p),m=n==="()"?0:n.replace(/[^,]/g,"").length+1,l=A.a(new Array(m),u.f)
for(t=0;t<m;++t)l[t]=t
if(o!==""){s=o.split(",")
t=s.length
for(r=m;t>0;){--r;--t
B.f.B(l,r,s[t])}}l=A.ea(l,!1,u.K)
l.$flags=3
return l}}
A.ai.prototype={
U(){return[this.a,this.b]},
v(a,b){if(b==null)return!1
return b instanceof A.ai&&this.$s===b.$s&&J.bp(this.a,b.a)&&J.bp(this.b,b.b)},
gj(a){return A.eb(this.$s,this.a,this.b,B.o)}}
A.af.prototype={
gl(a){return B.bB},
$ij:1}
A.aH.prototype={}
A.b3.prototype={
gl(a){return B.bC},
$ij:1}
A.ah.prototype={
gn(a){return a.length},
$iC:1}
A.aF.prototype={$if:1,$ih:1}
A.aG.prototype={$if:1,$ih:1}
A.ag.prototype={
gl(a){return B.bD},
$ij:1,
$iag:1}
A.b4.prototype={
gl(a){return B.bE},
$ij:1}
A.b5.prototype={
gl(a){return B.bF},
$ij:1}
A.b6.prototype={
gl(a){return B.bG},
$ij:1}
A.b7.prototype={
gl(a){return B.bH},
$ij:1}
A.b8.prototype={
gl(a){return B.bJ},
$ij:1}
A.b9.prototype={
gl(a){return B.bK},
$ij:1}
A.aI.prototype={
gl(a){return B.bL},
gn(a){return a.length},
$ij:1}
A.ba.prototype={
gl(a){return B.bM},
gn(a){return a.length},
$ij:1}
A.aN.prototype={}
A.aO.prototype={}
A.aP.prototype={}
A.aQ.prototype={}
A.J.prototype={
i(a){return A.aU(v.typeUniverse,this,a)},
E(a){return A.cY(v.typeUniverse,this,a)}}
A.bi.prototype={}
A.bj.prototype={
h(a){return A.E(this.a,null)}}
A.bH.prototype={
h(a){return this.a}}
A.bk.prototype={}
A.m.prototype={
gu(a){return new A.aE(a,a.length,A.aW(a).i("aE<m.E>"))},
a4(a,b){if(!(b<a.length))return A.B(a,b)
return a[b]},
h(a){return A.cH(a,"[","]")}}
A.ad.prototype={
gn(a){return this.a},
h(a){return A.cf(this)},
$iac:1}
A.bA.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.q(a)
s.a=(s.a+=t)+": "
t=A.q(b)
s.a+=t},
$S:6}
A.bG.prototype={
h(a){return this.R()}}
A.bs.prototype={}
A.bq.prototype={
h(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.bt(t)
return"Assertion failed"}}
A.bE.prototype={}
A.ar.prototype={
gG(){return"Invalid argument"+(!this.a?"(s)":"")},
gF(){return""},
h(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+q,o=t.gG()+r+p
if(!t.a)return o
return o+t.gF()+": "+A.bt(t.gN())},
gN(){return this.b}}
A.bB.prototype={
gN(){return A.d0(this.b)},
gG(){return"RangeError"},
gF(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.q(r):""
else if(r==null)t=": Not greater than or equal to "+A.q(s)
else if(r>s)t=": Not in inclusive range "+A.q(s)+".."+A.q(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.q(s)
return t}}
A.bu.prototype={
gN(){return A.bO(this.b)},
gG(){return"RangeError"},
gF(){if(A.bO(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gn(a){return this.f}}
A.bh.prototype={
h(a){return"Unsupported operation: "+this.a}}
A.bF.prototype={
h(a){return"UnimplementedError: "+this.a}}
A.br.prototype={
h(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.bt(t)+"."}}
A.f.prototype={
a7(a,b){var t,s,r=this.gu(this)
if(!r.k())return""
t=J.X(r.gm())
if(!r.k())return t
if(b.length===0){s=t
do s+=J.X(r.gm())
while(r.k())}else{s=t
do s=s+b+J.X(r.gm())
while(r.k())}return s.charCodeAt(0)==0?s:s},
gn(a){var t,s=this.gu(this)
for(t=0;s.k();)++t
return t},
h(a){return A.e7(this,"(",")")}}
A.ae.prototype={
h(a){return"MapEntry("+A.q(this.a)+": "+A.q(this.b)+")"}}
A.aJ.prototype={
gj(a){return A.o.prototype.gj.call(this,0)},
h(a){return"null"}}
A.o.prototype={$io:1,
v(a,b){return this===b},
gj(a){return A.aK(this)},
h(a){return"Instance of '"+A.bc(this)+"'"},
gl(a){return A.f8(this)},
toString(){return this.h(this)}}
A.bf.prototype={
gn(a){return this.a.length},
h(a){var t=this.a
return t.charCodeAt(0)==0?t:t}}
A.bJ.prototype={
Z(a){var t,s,r,q,p,o,n,m=this,l=4294967296
do{t=a>>>0
a=B.j.t(a-t,l)
s=a>>>0
a=B.j.t(a-s,l)
r=(~t>>>0)+(t<<21>>>0)
q=r>>>0
s=(~s>>>0)+((s<<21|t>>>11)>>>0)+B.j.t(r-q,l)>>>0
r=((q^(q>>>24|s<<8))>>>0)*265
t=r>>>0
s=((s^s>>>24)>>>0)*265+B.j.t(r-t,l)>>>0
r=((t^(t>>>14|s<<18))>>>0)*21
t=r>>>0
s=((s^s>>>14)>>>0)*21+B.j.t(r-t,l)>>>0
t=(t^(t>>>28|s<<4))>>>0
s=(s^s>>>28)>>>0
r=(t<<31>>>0)+t
q=r>>>0
p=B.j.t(r-q,l)
r=m.a*1037
o=m.a=r>>>0
n=m.b*1037+B.j.t(r-o,l)>>>0
m.b=n
o=(o^q)>>>0
m.a=o
p=(n^s+((s<<31|t>>>1)>>>0)+p>>>0)>>>0
m.b=p}while(a!==0)
if(p===0&&o===0)m.a=23063
m.A()
m.A()
m.A()
m.A()},
A(){var t=this,s=t.a,r=4294901760*s,q=r>>>0,p=55905*s,o=p>>>0,n=o+q+t.b
s=n>>>0
t.a=s
t.b=B.j.t(p-o+(r-q)+(n-s),4294967296)>>>0},
a9(){var t,s=this
s.A()
t=s.a
s.A()
return((t&67108863)*134217728+(s.a&134217727))/9007199254740992}}
A.D.prototype={
R(){return"Role."+this.b}}
A.Y.prototype={
R(){return"Family."+this.b}}
A.z.prototype={}
A.e.prototype={}
A.i.prototype={}
A.G.prototype={
a8(a){var t,s,r,q=this.d,p=q.q(0,a)
if(p!=null)return p
A:{if(B.h===a||B.e===a){q=q.q(0,B.a)
q.toString
break A}if(B.i===a){t=A.a([],u._)
for(q=q.q(0,B.d),s=q.length,r=0;r<q.length;q.length===s||(0,A.bo)(q),++r)t.push(A.bV(q[r],0.6))
q=t
break A}q=q.q(0,B.a)
q.toString
break A}return q}}
A.bd.prototype={
O(){return A.A(["kit","wood","subKit","","accent",50,"tone",0,"pitch",0,"length",100,"comfort",!0],u.N,u.K)},
v(a,b){if(b==null)return!1
return b instanceof A.bd&&b.O().h(0)===this.O().h(0)},
gj(a){return B.K.gj(this.O().h(0))},
gn(){return 100}}
A.c5.prototype={
$1(a){return u.E.a(a).c!==B.l},
$S:7}
A.O.prototype={}
A.bZ.prototype={
$2(a,b){return A.a([A.r(a,0.004,0,0.07,null,0,1,a*1.05,b,null,0.012,"triangle"),new A.i(a,6,"bandpass",null,b*0.5,0.02,0.002)],u._)},
$S:0}
A.bP.prototype={
$2(a,b){return A.a([A.r(a,0.004,0,0.09,null,0,1,a*1.02,b,null,0.012,"sine")],u._)},
$S:0}
A.bQ.prototype={
$2(a,b){var t="triangle",s=null,r=b<0.1?0.05:0.25,q=a*1.48
return A.a([A.r(a,0.004,0,r,s,0,1,a,b,s,0.012,t),A.r(q,0.004,0,r,s,0,1,q,b*0.7,s,0.012,t)],u._)},
$S:0}
A.bN.prototype={
$2(a,b){var t=null,s=a*2.6
return A.a([A.r(a,0.004,0,0.3,t,0,1,a,b,t,0.012,"triangle"),A.r(s,0.004,0,0.15,t,0,1,s,b*0.25,t,0.012,"sine")],u._)},
$S:0}
A.c6.prototype={
$1(a){return A.a1(a).length!==0},
$S:8}
A.c7.prototype={
$5(a,b,c,d,e){var t,s,r,q
A.d(a)
A.d(b)
A.a1(c)
A.a1(d)
A.aV(e)
t=A.ff(c)
s=A.cK(d)
if(t==null||t.c===B.l||s==null)return
r=t.a8(s)
q=t.c
this.a.V(a,b,r,e,B.t,q!==B.l,1,t.r)},
$S:1}
A.c8.prototype={
$5(a,b,c,d,e){var t,s
A.d(a)
A.d(b)
A.a1(c)
A.a1(d)
A.aV(e)
t=A.fm(c)
s=A.cK(d)
if(t==null||s==null||!B.x.K(s))return
this.a.X(a,b,t,s,e,B.t)},
$S:1}
A.bw.prototype={
X(a,b,c,d,e,f){var t=A.fn(c,d)
if(t==null)return
this.V(a,b,t,e,f,!0,1,!1)},
V(a4,a5,a6,a7,a8,a9,b0,b1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3
u.k.a(a6)
if(b0<0.005)return
t=A.d(a4.createGain())
A.d(t.gain).value=b0
if(a9&&!b1)for(s=t,r=0;r<2;++r){q=A.d(a4.createBiquadFilter())
q.type="lowpass"
A.d(q.frequency).value=1200
A.d(q.Q).value=0.5
s=A.d(s.connect(q))}else s=t
A.d(s.connect(a5))
p=new A.bx(Math.pow(2,0),A.aV(a4.sampleRate)/2-100)
for(o=a6.length,n=u.p,m=u.e,l=u.R,k=0;k<a6.length;a6.length===o||(0,A.bo)(a6),++k){j=a6[k]
i=j instanceof A.e
h=i?j:null
if(i){if(a9){i=h.Q
if(i==null)i=h}else i=h
l.a(i)
m.a(p)
g=i.b
f=a7+g
e=A.d(a4.createOscillator())
e.type=i.r
d=A.d(e.frequency)
A.d(d.setValueAtTime(p.$1(i.e),a7))
c=i.d
b=a7+i.f
A.d(d.exponentialRampToValueAtTime(p.$1(c),b))
d=i.w
if(d>0)A.d(A.d(e.frequency).exponentialRampToValueAtTime(p.$1(c*d),b+g*0.7))
a=A.d(a4.createGain())
this.S(A.d(a.gain),i,a7,f)
a0=i.x
if(a0!=null){a1=A.d(a4.createBiquadFilter())
a1.type=a0
A.d(a1.frequency).value=p.$1(i.y)
A.d(a1.Q).value=i.z
a2=A.d(e.connect(a1))}else a2=e
A.d(A.d(a2.connect(a)).connect(t))
e.start(a7)
e.stop(f+0.02)
continue}i=j instanceof A.i
a3=i?j:null
if(i){if(a9){i=a3.r
if(i==null)i=a3}else i=a3
n.a(i)
m.a(p)
f=a7+i.b
a2=A.d(a4.createBufferSource())
a2.buffer=this.a0(a4)
a1=A.d(a4.createBiquadFilter())
a1.type=i.f
A.d(a1.frequency).value=p.$1(i.d)
A.d(a1.Q).value=i.e
a=A.d(a4.createGain())
this.S(A.d(a.gain),i,a7,f)
A.d(A.d(A.d(a2.connect(a1)).connect(a)).connect(t))
a2.start(a7)
a2.stop(f+0.02)}}},
S(a,b,c,d){var t=b.c,s=b.a
if(t>0){A.d(a.setValueAtTime(0,c))
A.d(a.linearRampToValueAtTime(s,c+t))}else A.d(a.setValueAtTime(s,c))
A.d(a.exponentialRampToValueAtTime(0.0001,d))},
a0(a){var t,s,r,q,p,o,n,m=this,l=m.a
if(l!=null){t=m.b===a
s=l}else{s=null
t=!1}if(t)return s
r=B.v.aa(A.aV(a.sampleRate)*0.5)
q=A.d(a.createBuffer(1,r,A.aV(a.sampleRate)))
t=u.a.a(q.getChannelData(0))
p=new A.bJ()
p.Z(7)
for(o=0;o<r;++o){n=p.a9()
t.$flags&2&&A.ca(t)
if(!(o<t.length))return A.B(t,o)
t[o]=n*2-1}m.b=a
return m.a=q}}
A.bx.prototype={
$1(a){return Math.min(a*this.a,this.b)},
$S:9};(function aliases(){var t=J.T.prototype
t.Y=t.h})();(function installTearOffs(){var t=hunkHelpers._static_1
t(A,"fg","d8",2)
t(A,"fh","dg",2)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.o,null)
r(A.o,[A.cd,J.b_,A.aL,J.as,A.bs,A.bD,A.f,A.aE,A.a_,A.x,A.V,A.at,A.R,A.ad,A.bz,A.aD,A.J,A.bi,A.bj,A.m,A.bG,A.ae,A.aJ,A.bf,A.bJ,A.z,A.G,A.bd,A.O,A.bw])
r(J.b_,[J.b1,J.aw,J.az,J.ay,J.aA,J.ax,J.ab])
r(J.az,[J.T,J.p,A.af,A.aH])
r(J.T,[J.bb,J.aM,J.S])
s(J.b0,A.aL)
s(J.bv,J.p)
r(J.ax,[J.av,J.b2])
r(A.bs,[A.by,A.bC,A.bH,A.bq,A.bE,A.ar,A.bh,A.bF,A.br])
r(A.f,[A.au,A.Z])
s(A.ai,A.V)
s(A.k,A.ai)
s(A.I,A.at)
r(A.R,[A.aY,A.bg,A.c1,A.c3,A.c5,A.c6,A.c7,A.c8,A.bx])
r(A.bg,[A.be,A.a8])
s(A.N,A.ad)
s(A.aC,A.au)
s(A.aB,A.N)
r(A.aY,[A.c2,A.bA,A.bZ,A.bP,A.bQ,A.bN])
r(A.aH,[A.b3,A.ah])
r(A.ah,[A.aN,A.aP])
s(A.aO,A.aN)
s(A.aF,A.aO)
s(A.aQ,A.aP)
s(A.aG,A.aQ)
r(A.aF,[A.ag,A.b4])
r(A.aG,[A.b5,A.b6,A.b7,A.b8,A.b9,A.aI,A.ba])
s(A.bk,A.bH)
r(A.ar,[A.bB,A.bu])
r(A.bG,[A.D,A.Y])
r(A.z,[A.e,A.i])
t(A.aN,A.m)
t(A.aO,A.x)
t(A.aP,A.m)
t(A.aQ,A.x)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{b:"int",c:"double",a7:"num",w:"String",P:"bool",aJ:"Null",h:"List",o:"Object",ac:"Map",l:"JSObject"},mangledNames:{},types:["h<z>(c,c)","~(l,l,w,w,c)","h<z>(c)","@(@)","@(@,w)","@(w)","~(o?,o?)","P(G)","P(w)","c(c)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.k&&a.b(c.a)&&b.b(c.b)}}
A.ev(v.typeUniverse,JSON.parse('{"bb":"T","aM":"T","S":"T","fu":"af","b1":{"P":[],"j":[]},"aw":{"j":[]},"az":{"l":[]},"T":{"l":[]},"p":{"h":["1"],"l":[],"f":["1"]},"b0":{"aL":[]},"bv":{"p":["1"],"h":["1"],"l":[],"f":["1"]},"as":{"aa":["1"]},"ax":{"c":[],"a7":[]},"av":{"c":[],"b":[],"a7":[],"j":[]},"b2":{"c":[],"a7":[],"j":[]},"ab":{"w":[],"j":[]},"au":{"f":["1"]},"aE":{"aa":["1"]},"Z":{"f":["1"]},"a_":{"aa":["1"]},"k":{"ai":[],"V":[]},"at":{"ac":["1","2"]},"I":{"at":["1","2"],"ac":["1","2"]},"R":{"a9":[]},"aY":{"a9":[]},"bg":{"a9":[]},"be":{"a9":[]},"a8":{"a9":[]},"N":{"ad":["1","2"],"ce":["1","2"],"ac":["1","2"]},"aC":{"f":["ae<1,2>"]},"aD":{"aa":["ae<1,2>"]},"aB":{"N":["1","2"],"ad":["1","2"],"ce":["1","2"],"ac":["1","2"]},"ai":{"V":[]},"ag":{"m":["c"],"h":["c"],"C":["c"],"l":[],"f":["c"],"x":["c"],"j":[],"m.E":"c"},"af":{"l":[],"j":[]},"aH":{"l":[]},"b3":{"l":[],"j":[]},"ah":{"C":["1"],"l":[]},"aF":{"m":["c"],"h":["c"],"C":["c"],"l":[],"f":["c"],"x":["c"]},"aG":{"m":["b"],"h":["b"],"C":["b"],"l":[],"f":["b"],"x":["b"]},"b4":{"m":["c"],"h":["c"],"C":["c"],"l":[],"f":["c"],"x":["c"],"j":[],"m.E":"c"},"b5":{"m":["b"],"h":["b"],"C":["b"],"l":[],"f":["b"],"x":["b"],"j":[],"m.E":"b"},"b6":{"m":["b"],"h":["b"],"C":["b"],"l":[],"f":["b"],"x":["b"],"j":[],"m.E":"b"},"b7":{"m":["b"],"h":["b"],"C":["b"],"l":[],"f":["b"],"x":["b"],"j":[],"m.E":"b"},"b8":{"m":["b"],"h":["b"],"C":["b"],"l":[],"f":["b"],"x":["b"],"j":[],"m.E":"b"},"b9":{"m":["b"],"h":["b"],"C":["b"],"l":[],"f":["b"],"x":["b"],"j":[],"m.E":"b"},"aI":{"m":["b"],"h":["b"],"C":["b"],"l":[],"f":["b"],"x":["b"],"j":[],"m.E":"b"},"ba":{"m":["b"],"h":["b"],"C":["b"],"l":[],"f":["b"],"x":["b"],"j":[],"m.E":"b"},"ad":{"ac":["1","2"]},"c":{"a7":[]},"b":{"a7":[]},"h":{"f":["1"]},"e":{"z":[]},"i":{"z":[]},"e6":{"h":["b"],"f":["b"]},"eg":{"h":["b"],"f":["b"]},"ef":{"h":["b"],"f":["b"]},"e4":{"h":["b"],"f":["b"]},"ed":{"h":["b"],"f":["b"]},"e5":{"h":["b"],"f":["b"]},"ee":{"h":["b"],"f":["b"]},"e1":{"h":["c"],"f":["c"]},"e2":{"h":["c"],"f":["c"]}}'))
A.eu(v.typeUniverse,JSON.parse('{"au":1,"ah":1}'))
var u=(function rtii(){var t=A.M
return{Z:t("a9"),O:t("I<D,h<z>>"),V:t("f<@>"),W:t("p<l>"),_:t("p<z>"),f:t("p<o>"),s:t("p<w>"),b:t("p<@>"),T:t("aw"),m:t("l"),g:t("S"),D:t("C<@>"),E:t("G"),k:t("h<z>"),j:t("h<@>"),a:t("ag"),p:t("i"),P:t("aJ"),K:t("o"),L:t("fv"),F:t("+()"),o:t("+(c,c)"),X:t("D"),N:t("w"),R:t("e"),l:t("j"),A:t("aM"),U:t("Z<w>"),y:t("P"),h:t("P(w)"),i:t("c"),e:t("c(c)"),S:t("b"),Y:t("cG<aJ>?"),z:t("l?"),Q:t("o?"),v:t("w?"),u:t("P?"),I:t("c?"),t:t("b?"),n:t("a7?"),H:t("a7")}})();(function constants(){var t=hunkHelpers.makeConstList
B.J=J.b_.prototype
B.f=J.p.prototype
B.j=J.av.prototype
B.v=J.ax.prototype
B.K=J.ab.prototype
B.L=J.S.prototype
B.M=J.az.prototype
B.z=J.bb.prototype
B.p=J.aM.prototype
B.q=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.D=function() {
  var toStringFunction = Object.prototype.toString;
  function getTag(o) {
    var s = toStringFunction.call(o);
    return s.substring(8, s.length - 1);
  }
  function getUnknownTag(object, tag) {
    if (/^HTML[A-Z].*Element$/.test(tag)) {
      var name = toStringFunction.call(object);
      if (name == "[object Object]") return null;
      return "HTMLElement";
    }
  }
  function getUnknownTagGenericBrowser(object, tag) {
    if (object instanceof HTMLElement) return "HTMLElement";
    return getUnknownTag(object, tag);
  }
  function prototypeForTag(tag) {
    if (typeof window == "undefined") return null;
    if (typeof window[tag] == "undefined") return null;
    var constructor = window[tag];
    if (typeof constructor != "function") return null;
    return constructor.prototype;
  }
  function discriminator(tag) { return null; }
  var isBrowser = typeof HTMLElement == "function";
  return {
    getTag: getTag,
    getUnknownTag: isBrowser ? getUnknownTagGenericBrowser : getUnknownTag,
    prototypeForTag: prototypeForTag,
    discriminator: discriminator };
}
B.I=function(getTagFallback) {
  return function(hooks) {
    if (typeof navigator != "object") return hooks;
    var userAgent = navigator.userAgent;
    if (typeof userAgent != "string") return hooks;
    if (userAgent.indexOf("DumpRenderTree") >= 0) return hooks;
    if (userAgent.indexOf("Chrome") >= 0) {
      function confirm(p) {
        return typeof window == "object" && window[p] && window[p].name == p;
      }
      if (confirm("Window") && confirm("HTMLElement")) return hooks;
    }
    hooks.getTag = getTagFallback;
  };
}
B.E=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.H=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Firefox") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "GeoGeolocation": "Geolocation",
    "Location": "!Location",
    "WorkerMessageEvent": "MessageEvent",
    "XMLDocument": "!Document"};
  function getTagFirefox(o) {
    var tag = getTag(o);
    return quickMap[tag] || tag;
  }
  hooks.getTag = getTagFirefox;
}
B.G=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Trident/") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "HTMLDDElement": "HTMLElement",
    "HTMLDTElement": "HTMLElement",
    "HTMLPhraseElement": "HTMLElement",
    "Position": "Geoposition"
  };
  function getTagIE(o) {
    var tag = getTag(o);
    var newTag = quickMap[tag];
    if (newTag) return newTag;
    if (tag == "Object") {
      if (window.DataView && (o instanceof window.DataView)) return "DataView";
    }
    return tag;
  }
  function prototypeForTagIE(tag) {
    var constructor = window[tag];
    if (constructor == null) return null;
    return constructor.prototype;
  }
  hooks.getTag = getTagIE;
  hooks.prototypeForTag = prototypeForTagIE;
}
B.F=function(hooks) {
  var getTag = hooks.getTag;
  var prototypeForTag = hooks.prototypeForTag;
  function getTagFixed(o) {
    var tag = getTag(o);
    if (tag == "Document") {
      if (!!o.xmlVersion) return "!Document";
      return "!HTMLDocument";
    }
    return tag;
  }
  function prototypeForTagFixed(tag) {
    if (tag == "Document") return null;
    return prototypeForTag(tag);
  }
  hooks.getTag = getTagFixed;
  hooks.prototypeForTag = prototypeForTagFixed;
}
B.r=function(hooks) { return hooks; }

B.o=new A.bD()
B.t=new A.bd()
B.u=new A.Y("Electronic",4,"electronic")
B.n=new A.Y("Drum kit",2,"drumKit")
B.k=new A.Y("Hand percussion",1,"hand")
B.l=new A.Y("Classic clicks",0,"classic")
B.m=new A.Y("Bells and pitched",3,"bells")
B.b=new A.D("a",0,"accent")
B.a=new A.D("n",1,"normal")
B.c=new A.D("g",2,"ghost")
B.d=new A.D("s",3,"sub")
B.bc=new A.e(1760,1760,0.012,"sine",0,null,0,1,null,1,0.05,0)
B.a4=t([B.bc],u._)
B.bw=new A.e(1320,1320,0.012,"sine",0,null,0,1,null,0.6,0.05,0)
B.U=t([B.bw],u._)
B.bg=new A.e(1320,1320,0.012,"sine",0,null,0,1,null,0.24,0.05,0)
B.T=t([B.bg],u._)
B.bb=new A.e(880,880,0.012,"sine",0,null,0,1,null,0.216,0.05,0)
B.S=t([B.bb],u._)
B.an=new A.I([B.b,B.a4,B.a,B.U,B.c,B.T,B.d,B.S],u.O)
B.N=new A.G("beep","Beep",B.l,B.an,"","",!1)
B.h=new A.D("c",4,"countIn")
B.e=new A.D("p",5,"pulse")
B.i=new A.D("q",6,"tick")
B.at=new A.i(1100,1,"bandpass",null,0.25,0.03,0.002)
B.bt=new A.e(420,500,0.012,"sine",0,null,0,1,null,0.32,0.1,0.004)
B.ae=t([B.at,B.bt],u._)
B.bp=new A.e(420,470,0.015,"sine",0,null,0,1,null,0.34,0.14,0.004)
B.a1=t([B.bp],u._)
B.bm=new A.e(420,504,0.012,"sine",0,null,0,1,null,0.09,0.04,0.004)
B.ah=t([B.bm],u._)
B.bv=new A.e(300,330,0.012,"sine",0,null,0,1,null,0.14,0.08,0.004)
B.a9=t([B.bv],u._)
B.bx=new A.e(300,340,0.012,"sine",0,null,0,1,null,0.3,0.16,0.004)
B.a2=t([B.bx],u._)
B.bu=new A.e(280,320,0.012,"sine",0,null,0,1,null,0.36,0.18,0.004)
B.a5=t([B.bu],u._)
B.bd=new A.e(300,360,0.012,"sine",0,null,0,1,null,0.08,0.05,0.004)
B.ac=t([B.bd],u._)
B.ao=new A.I([B.b,B.ae,B.a,B.a1,B.c,B.ah,B.d,B.a9,B.h,B.a2,B.e,B.a5,B.i,B.ac],u.O)
B.O=new A.G("bongo","Bongos",B.k,B.ao,"","",!1)
B.bq=new A.e(95,160,0.03,"sine",0,null,0,1,null,0.6,0.2,0.004)
B.ar=new A.i(300,1,"bandpass",null,0.12,0.04,0.002)
B.ag=t([B.bq,B.ar],u._)
B.aw=new A.i(1600,0.9,"bandpass",null,0.34,0.07,0.002)
B.bA=new A.e(240,288,0.012,"sine",0,null,0,1,null,0.2,0.06,0.004)
B.Z=t([B.aw,B.bA],u._)
B.ax=new A.i(900,1.2,"bandpass",null,0.1,0.03,0.006)
B.a0=t([B.ax],u._)
B.aC=new A.i(900,1.2,"bandpass",null,0.13,0.03,0.006)
B.ab=t([B.aC],u._)
B.br=new A.e(110,170,0.03,"sine",0,null,0,1,null,0.45,0.18,0.004)
B.Y=t([B.br],u._)
B.by=new A.e(95,160,0.03,"sine",0,null,0,1,null,0.55,0.2,0.004)
B.af=t([B.by],u._)
B.aD=new A.i(900,1.2,"bandpass",null,0.07,0.025,0.006)
B.a7=t([B.aD],u._)
B.ap=new A.I([B.b,B.ag,B.a,B.Z,B.c,B.a0,B.d,B.ab,B.h,B.Y,B.e,B.af,B.i,B.a7],u.O)
B.P=new A.G("cajon","Caj\xf3n",B.k,B.ap,"Bass tone on accents, slap on the other beats.","",!1)
B.bh=new A.e(500,600,0.012,"triangle",0,null,0,1,null,0.4,0.04,0.004)
B.ay=new A.i(1800,2,"bandpass",null,0.32,0.03,0.002)
B.V=t([B.bh,B.ay],u._)
B.be=new A.e(500,600,0.012,"triangle",0,null,0,1,null,0.3,0.04,0.004)
B.aE=new A.i(1800,2,"bandpass",null,0.24,0.03,0.002)
B.w=t([B.be,B.aE],u._)
B.bz=new A.e(500,560,0.012,"triangle",0,null,0,1,null,0.1,0.03,0.004)
B.ad=t([B.bz],u._)
B.bk=new A.e(440,500,0.012,"triangle",0,null,0,1,null,0.14,0.03,0.004)
B.al=t([B.bk],u._)
B.bj=new A.e(180,216,0.012,"sine",0,null,0,1,null,0.32,0.12,0.004)
B.ai=t([B.bj],u._)
B.aq=new A.I([B.b,B.V,B.a,B.w,B.c,B.ad,B.d,B.al,B.e,B.ai],u.O)
B.Q=new A.G("xstick","Cross-stick",B.n,B.aq,"","",!1)
B.aA=new A.i(3200,1.5,"bandpass",null,1.4,0.03,0)
B.a8=t([B.aA],u._)
B.az=new A.i(2500,1.5,"bandpass",null,0.84,0.03,0)
B.W=t([B.az],u._)
B.aB=new A.i(2500,1.5,"bandpass",null,0.336,0.03,0)
B.a6=t([B.aB],u._)
B.aF=new A.i(1800,1.5,"bandpass",null,0.3024,0.03,0)
B.ak=t([B.aF],u._)
B.am=new A.I([B.b,B.a8,B.a,B.W,B.c,B.a6,B.d,B.ak],u.O)
B.R=new A.G("stick","Stick click",B.l,B.am,"","",!1)
B.a3=t([B.b,B.a,B.c,B.d,B.h,B.e,B.i],A.M("p<D>"))
B.x=new A.I([B.b,1.35,B.a,1,B.c,0.32],A.M("I<D,c>"))
B.au=new A.i(500,1,"bandpass",null,0.05,0.02,0.002)
B.av=new A.i(2500,1,"bandpass",null,0.12,0.02,0.002)
B.y=new A.i(900,1,"bandpass",null,0.32,0.05,0.002)
B.aG=new A.k(570,0.2)
B.aH=new A.k(587,0.15)
B.aI=new A.k(570,0.08)
B.A=new A.k(570,0.24)
B.aJ=new A.k(760,0.3)
B.aK=new A.k(540,0.09)
B.aL=new A.k(880,0.07)
B.aM=new A.k(540,0.18)
B.aN=new A.k(480,0.16)
B.aO=new A.k(760,0.06)
B.aP=new A.k(988,0.08)
B.aQ=new A.k(760,0.1)
B.aR=new A.k(540,0.26)
B.aS=new A.k(932,0.2)
B.aT=new A.k(740,0.1)
B.aU=new A.k(659,0.25)
B.aV=new A.k(540,0.07)
B.aW=new A.k(405,0.18)
B.aX=new A.k(740,0.3)
B.aY=new A.k(540,0.05)
B.aZ=new A.k(988,0.24)
B.b_=new A.k(880,0.42)
B.b0=new A.k(587,0.09)
B.b1=new A.k(880,0.12)
B.b2=new A.k(784,0.2)
B.b3=new A.k(988,0.34)
B.b4=new A.k(494,0.24)
B.B=new A.e(330,396,0.012,"sine",0,null,0,1,null,0.3,0.08,0.004)
B.a_=t([B.y,B.B],u._)
B.b5=new A.O("s","Conga slap","Sl","Congas",B.a_)
B.C=new A.e(330,380,0.02,"sine",0,null,0,1,null,0.42,0.28,0.004)
B.aj=t([B.C],u._)
B.b6=new A.O("o","Conga open tone","Op","Congas",B.aj)
B.bo=new A.e(110,150,0.02,"sine",0,null,0,1,null,0.5,0.16,0.004)
B.X=t([B.bo],u._)
B.b7=new A.O("b","Conga bass tone","Bs","Congas",B.X)
B.b8=new A.O("r","Rim (cross-stick)","Rim","Drum kit",B.w)
B.bf=new A.e(330,396,0.012,"sine",0,null,0,1,null,0.2,0.05,0.004)
B.as=new A.i(500,1,"bandpass",null,0.1,0.02,0.002)
B.aa=t([B.bf,B.as],u._)
B.b9=new A.O("p","Conga tip","Tp","Congas",B.aa)
B.ba=new A.e(330,396,0.012,"sine",0,null,0,1,null,0.1,0.05,0.004)
B.bi=new A.e(220,260,0.02,"sine",0,null,0,1,null,0.4,0.3,0.004)
B.bl=new A.e(247,290,0.02,"sine",0,null,0,1,null,0.34,0.3,0.004)
B.bn=new A.e(800,820,0.012,"square",0,null,0,1,null,0.3,0.035,0.004)
B.bs=new A.e(50,160,0.06,"sine",0,null,0,1,null,0.9,0.3,0.004)
B.bB=A.L("fq")
B.bC=A.L("fr")
B.bD=A.L("e1")
B.bE=A.L("e2")
B.bF=A.L("e4")
B.bG=A.L("e5")
B.bH=A.L("e6")
B.bI=A.L("o")
B.bJ=A.L("ed")
B.bK=A.L("ee")
B.bL=A.L("ef")
B.bM=A.L("eg")})();(function staticFields(){$.bI=null
$.F=A.a([],u.f)
$.cI=null
$.cD=null
$.cC=null
$.dm=null
$.dh=null
$.dp=null
$.c_=null
$.c4=null
$.cq=null
$.bK=A.a([],A.M("p<h<o>?>"))
$.dd=A.a([B.bs],A.M("p<e>"))
$.de=A.a([B.bn,B.av],u._)})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"ft","dt",()=>A.c0("_$dart_dartClosure"))
t($,"fs","cu",()=>A.c0("_$dart_dartClosure_dartJSInterop"))
t($,"fS","dO",()=>A.a([new J.b0()],A.M("p<aL>")))
t($,"fB","cb",()=>A.ct(B.bI))
t($,"h1","cy",()=>{var s,r,q,p,o,n,m,l="Tabla",k="Drum kit",j="Wood and bells",i=A.K("h","Conga heel","Hl","Congas",A.d8(0.3)),h=A.K("n","Tabla Na","Na",l,A.bT(0.34)),g=A.K("e","Tabla Ge","Ge",l,A.bl(0.38)),f=A.n(A.bT(0.22),A.M("z"))
B.f.J(f,A.bl(0.24))
f=A.K("d","Tabla Dha","Dha",l,f)
s=A.K("k","Tabla Ka","Ka",l,A.bS(0.22))
r=A.K("l","Kick","Kik",k,A.bm(0.6))
q=u._
p=A.K("c","Closed hi-hat","Hat",k,A.a([A.a2(0.35)],q))
o=A.K("w","Open hi-hat","OHt",k,A.a([A.d7(0.4,0.18,0.002)],q))
q=A.K("f","Pedal hi-hat","Ped",k,A.a([A.bR(0.3)],q))
n=$.cw().q(0,B.a)
n.toString
n=A.K("y","Woodblock","Wd",j,n)
m=$.cv().q(0,B.a)
m.toString
return A.a([B.b6,B.b5,B.b7,i,B.b9,h,g,f,s,r,B.b8,p,o,q,n,A.K("v","Cowbell","Cb",j,m),A.K("z","Shaker","Sh",j,A.dg(0.12))],A.M("p<O>"))})
t($,"h0","cx",()=>{var s=A.M("z"),r=u.X,q=u.k,p=A.y("wood","Woodblock (classic)",B.l,A.A([B.b,A.n($.dQ(),s),B.a,A.n($.dS(),s),B.c,A.n($.dR(),s),B.d,A.n($.dT(),s)],r,q),"","",!1),o=u._,n=A.y("soft","Soft tones",B.m,A.A([B.b,A.a([A.an(880,0.9)],o),B.a,A.a([A.an(659,0.6)],o),B.c,A.a([A.an(659,0.2)],o),B.d,A.a([A.an(440,0.3)],o),B.h,A.a([A.an(554,0.5)],o),B.e,A.a([A.an(440,0.45)],o),B.i,A.a([A.an(440,0.18)],o)],r,q),"","",!0),m=A.y("woodsoft","Woodblock (soft)",B.k,$.cw(),"","",!1),l=A.y("conga","Congas",B.k,$.dw(),"","",!1),k=A.y("congash","Congas + shaker",B.k,$.dx(),"","The shaker plays the subdivisions.",!1),j=A.y("tabla","Tabla",B.k,$.dP(),"","",!1),i=A.y("agogo","Agog\xf4 bells",B.k,$.du(),"","High bell on accents, low bell on the other beats.",!1),h=A.y("hihat","Hi-hat",B.n,A.A([B.b,A.a([A.d7(0.45,0.18,0.002)],o),B.a,A.a([A.a2(0.35)],o),B.c,A.a([A.a2(0.12)],o),B.d,A.a([A.bR(0.2)],o),B.h,A.a([A.bR(0.3)],o),B.e,A.a([A.a2(0.35)],o),B.i,A.a([A.a2(0.08)],o)],r,q),"With the ear-comfort filter on it plays as a soft hiss.","Open on accents, closed on beats, pedal on subdivisions.",!1),g=A.y("ride","Ride bell",B.n,A.A([B.b,A.n($.dJ(),s),B.a,A.n($.dL(),s),B.c,A.n($.dK(),s),B.d,A.n($.dN(),s),B.e,A.n($.dM(),s)],r,q),"","",!1),f=A.n($.dy(),s)
f.push(A.a2(0.3))
return A.a([p,B.N,B.R,n,m,l,k,B.O,B.P,j,i,B.Q,h,g,A.y("kickhat","Kick and hat",B.n,A.A([B.b,f,B.a,A.n($.dA(),s),B.c,A.n($.dz(),s),B.d,A.a([A.a2(0.3)],o),B.h,A.a([A.bR(0.4)],o),B.e,A.n($.dB(),s),B.i,A.a([A.a2(0.15)],o)],r,q),"","Kick on the beats, hat on the subdivisions.",!1),A.y("claves","Claves",B.m,$.dv(),"","Tuned down and softer than real claves, to stay easy on the ears.",!1),A.y("cowbell","Cowbell",B.m,$.cv(),"","Tuned down and softer than a real cowbell.",!1),A.y("triangle","Triangle",B.m,A.A([B.b,A.a([A.bX(0.25,0.8)],o),B.a,A.a([A.bX(0.17,0.7)],o),B.c,A.a([A.bX(0.06,0.3)],o),B.d,A.a([A.bX(0.08,0.25)],o)],r,q),"A triangle rings above 2 kHz, so with the ear-comfort filter on it plays a softer, lower bell.","",!1),A.y("marimba","Marimba",B.m,A.A([B.b,A.n($.dC(),s),B.a,A.n($.dF(),s),B.c,A.n($.dE(),s),B.d,A.n($.dI(),s),B.h,A.n($.dD(),s),B.e,A.n($.dG(),s),B.i,A.n($.dH(),s)],r,q),"","Pitched: G on accents, C on beats, E on subdivisions.",!1),A.y("machine","Drum machine",B.u,A.A([B.b,A.n($.dd,s),B.a,A.n($.de,s),B.c,A.a([A.ck(0.15)],o),B.d,A.a([A.ck(0.25)],o),B.h,A.n($.de,s),B.e,A.n($.dd,s),B.i,A.a([A.ck(0.1)],o)],r,q),"","Kick on accents, rim on beats, hat on subdivisions.",!1),A.y("digital","Digital click",B.u,A.A([B.b,A.a([A.ak(1500,0.7)],o),B.a,A.a([A.ak(1000,0.5)],o),B.c,A.a([A.ak(1000,0.16)],o),B.d,A.a([A.ak(750,0.22)],o),B.h,A.a([A.ak(1250,0.4)],o),B.e,A.a([A.ak(500,0.45)],o),B.i,A.a([A.ak(750,0.1)],o)],r,q),"","",!1)],A.M("p<G>"))})
t($,"fU","dQ",()=>A.bY(1250,1))
t($,"fW","dS",()=>A.bY(950,0.6))
t($,"fV","dR",()=>A.bY(950,0.24))
t($,"fX","dT",()=>A.bY(760,0.216))
t($,"fN","dJ",()=>A.bn(720,0.3,0.6))
t($,"fP","dL",()=>A.bn(720,0.2,0.5))
t($,"fO","dK",()=>A.bn(720,0.07,0.3))
t($,"fR","dN",()=>A.bn(720,0.1,0.2))
t($,"fQ","dM",()=>A.bn(540,0.22,0.5))
t($,"fC","dy",()=>A.bm(0.75))
t($,"fE","dA",()=>A.bm(0.6))
t($,"fD","dz",()=>A.bm(0.25))
t($,"fF","dB",()=>A.bm(0.7))
t($,"fG","dC",()=>A.am(784,0.4))
t($,"fJ","dF",()=>A.am(523,0.34))
t($,"fI","dE",()=>A.am(523,0.1))
t($,"fM","dI",()=>A.am(659,0.14))
t($,"fH","dD",()=>A.am(587,0.3))
t($,"fK","dG",()=>A.am(392,0.34))
t($,"fL","dH",()=>A.am(659,0.07))
t($,"fY","cw",()=>A.bU(A.A([B.b,B.b_,B.a,B.aX,B.c,B.aT,B.d,B.aH,B.h,B.aU,B.e,B.b4,B.i,B.b0],u.X,u.o),new A.bZ()))
t($,"fy","dw",()=>A.d3(A.fg()))
t($,"fz","dx",()=>A.d3(A.fh()))
t($,"fT","dP",()=>{var s=A.n(A.bT(0.22),A.M("z"))
B.f.J(s,A.bl(0.22))
return A.A([B.b,s,B.a,A.bT(0.34),B.c,A.bS(0.12),B.d,A.bS(0.16),B.h,A.bl(0.36),B.e,A.bl(0.4),B.i,A.bS(0.09)],u.X,u.k)})
t($,"fx","dv",()=>A.bU(A.A([B.b,B.b3,B.a,B.aZ,B.c,B.aP,B.d,B.b1,B.h,B.aS,B.e,B.b2,B.i,B.aL],u.X,u.o),new A.bP()))
t($,"fA","cv",()=>A.bU(A.A([B.b,B.aR,B.a,B.aM,B.c,B.aV,B.d,B.aK,B.h,B.aN,B.e,B.aW,B.i,B.aY],u.X,u.o),new A.bQ()))
t($,"fw","du",()=>A.bU(A.A([B.b,B.aJ,B.a,B.A,B.c,B.aI,B.d,B.aQ,B.h,B.aG,B.e,B.A,B.i,B.aO],u.X,u.o),new A.bN()))})();(function nativeSupport(){!function(){var t=function(a){var n={}
n[a]=1
return Object.keys(hunkHelpers.convertToFastObject(n))[0]}
v.getIsolateTag=function(a){return t("___dart_"+a+v.isolateTag)}
var s="___dart_isolate_tags_"
var r=Object[s]||(Object[s]=Object.create(null))
var q="_ZxYxX"
for(var p=0;;p++){var o=t(q+"_"+p+"_")
if(!(o in r)){r[o]=1
v.isolateTag=o
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.af,SharedArrayBuffer:A.af,ArrayBufferView:A.aH,DataView:A.b3,Float32Array:A.ag,Float64Array:A.b4,Int16Array:A.b5,Int32Array:A.b6,Int8Array:A.b7,Uint16Array:A.b8,Uint32Array:A.b9,Uint8ClampedArray:A.aI,CanvasPixelArray:A.aI,Uint8Array:A.ba})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.ah.$nativeSuperclassTag="ArrayBufferView"
A.aN.$nativeSuperclassTag="ArrayBufferView"
A.aO.$nativeSuperclassTag="ArrayBufferView"
A.aF.$nativeSuperclassTag="ArrayBufferView"
A.aP.$nativeSuperclassTag="ArrayBufferView"
A.aQ.$nativeSuperclassTag="ArrayBufferView"
A.aG.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$0=function(){return this()}
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$5=function(a,b,c,d,e){return this(a,b,c,d,e)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var t=document.scripts
function onLoad(b){for(var r=0;r<t.length;++r){t[r].removeEventListener("load",onLoad,false)}a(b.target)}for(var s=0;s<t.length;++s){t[s].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var t=A.fk
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()