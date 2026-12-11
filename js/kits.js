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
if(a[b]!==t){A.fh(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.b(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.ck(b)
return new t(c,this)}:function(){if(t===null)t=A.ck(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.ck(a).prototype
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
co(a,b,c,d){return{i:a,p:b,e:c,x:d}},
cl(a){var t,s,r,q,p,o="_$dart_js",n=a[v.dispatchPropertyName]
if(n==null)if($.cm==null){A.f6()
n=a[v.dispatchPropertyName]}if(n!=null){t=n.p
if(!1===t)return n.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return n.i
if(n.e===s)throw A.u(A.cG("Return interceptor for "+A.p(t(a,n))))}r=a.constructor
if(r==null)q=null
else{p=$.bD
if(p==null)p=$.bD=A.bT(o)
q=r[p]}if(q!=null)return q
q=A.fe(a)
if(q!=null)return q
if(typeof a=="function")return B.G
t=Object.getPrototypeOf(a)
if(t==null)return B.v
if(t===Object.prototype)return B.v
if(typeof r=="function"){p=$.bD
if(p==null)p=$.bD=A.bT(o)
Object.defineProperty(r,p,{value:B.p,enumerable:false,writable:true,configurable:true})
return B.p}return B.p},
a1(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.as.prototype
return J.b_.prototype}if(typeof a=="string")return J.a7.prototype
if(a==null)return J.at.prototype
if(typeof a=="boolean")return J.aZ.prototype
if(Array.isArray(a))return J.r.prototype
if(typeof a!="object"){if(typeof a=="function")return J.P.prototype
if(typeof a=="symbol")return J.ax.prototype
if(typeof a=="bigint")return J.av.prototype
return a}if(a instanceof A.o)return a
return J.cl(a)},
db(a){if(typeof a=="string")return J.a7.prototype
if(a==null)return a
if(Array.isArray(a))return J.r.prototype
if(typeof a!="object"){if(typeof a=="function")return J.P.prototype
if(typeof a=="symbol")return J.ax.prototype
if(typeof a=="bigint")return J.av.prototype
return a}if(a instanceof A.o)return a
return J.cl(a)},
f2(a){if(a==null)return a
if(Array.isArray(a))return J.r.prototype
if(typeof a!="object"){if(typeof a=="function")return J.P.prototype
if(typeof a=="symbol")return J.ax.prototype
if(typeof a=="bigint")return J.av.prototype
return a}if(a instanceof A.o)return a
return J.cl(a)},
bk(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.a1(a).u(a,b)},
N(a){return J.a1(a).gj(a)},
c4(a){return J.f2(a).gt(a)},
ct(a){return J.db(a).gn(a)},
dL(a){return J.a1(a).gl(a)},
U(a){return J.a1(a).h(a)},
aX:function aX(){},
aZ:function aZ(){},
at:function at(){},
aw:function aw(){},
Q:function Q(){},
b8:function b8(){},
aJ:function aJ(){},
P:function P(){},
av:function av(){},
ax:function ax(){},
r:function r(a){this.$ti=a},
aY:function aY(){},
bq:function bq(a){this.$ti=a},
ap:function ap(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
au:function au(){},
as:function as(){},
b_:function b_(){},
a7:function a7(){}},A={c5:function c5(){},
R(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
c9(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
cn(a){var t,s
for(t=$.E.length,s=0;s<t;++s)if(a===$.E[s])return!0
return!1},
bt:function bt(a){this.a=a},
by:function by(){},
ar:function ar(){},
aB:function aB(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
W:function W(a,b,c){this.a=a
this.b=b
this.$ti=c},
X:function X(a,b,c){this.a=a
this.b=b
this.$ti=c},
x:function x(){},
dg(a){var t=A.df(a)
if(t!=null)return t
return"minified:"+a},
fT(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.D.b(a)},
p(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.U(a)
return t},
aH(a){var t,s=$.cC
if(s==null)s=$.cC=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
b9(a){var t,s,r,q
if(a instanceof A.o)return A.D(A.aT(a),null)
t=J.a1(a)
if(t===B.E||t===B.H||u.A.b(a)){s=B.q(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.D(A.aT(a),null)},
cD(a){var t,s,r
if(a==null||typeof a=="number"||A.cg(a))return J.U(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.O)return a.h(0)
if(a instanceof A.S)return a.S(!0)
t=$.dE()
for(s=0;s<1;++s){r=t[s].a7(a)
if(r!=null)return r}return"Instance of '"+A.b9(a)+"'"},
B(a,b){if(a==null)J.ct(a)
throw A.u(A.d9(a,b))},
d9(a,b){var t,s="index"
if(!A.d0(b))return new A.ao(!0,b,s,null)
t=J.ct(a)
if(b<0||b>=t)return A.dV(b,t,a,s)
return new A.bw(null,null,!0,b,s,"Value not in range")},
u(a){return A.v(a,new Error())},
v(a,b){var t
if(a==null)a=new A.bz()
b.dartException=a
t=A.fi
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
fi(){return J.U(this.dartException)},
cq(a,b){throw A.v(a,b==null?new Error():b)},
c2(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.cq(A.ey(a,b,c),t)},
ey(a,b,c){var t,s,r,q,p,o,n,m,l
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
return new A.be("'"+t+"': Cannot "+p+" "+m+l+o)},
c1(a){throw A.u(A.aW(a))},
cp(a){if(a==null)return J.N(a)
if(typeof a=="object")return A.aH(a)
return J.N(a)},
f_(a){if(typeof a=="number")return B.u.gj(a)
if(a instanceof A.bg)return A.aH(a)
if(a instanceof A.S)return a.gj(a)
return A.cp(a)},
da(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.B(0,a[t],a[s])}return b},
dS(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.bb().constructor.prototype):Object.create(new A.a4(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.cz(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.dO(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.cz(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
dO(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.u("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.dM)}throw A.u("Error in functionType of tearoff")},
dP(a,b,c,d){var t=A.cy
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
cz(a,b,c,d){if(c)return A.dR(a,b,d)
return A.dP(b.length,d,a,b)},
dQ(a,b,c,d){var t=A.cy,s=A.dN
switch(b?-1:a){case 0:throw A.u(new A.bx("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
dR(a,b,c){var t,s
if($.cw==null)$.cw=A.cv("interceptor")
if($.cx==null)$.cx=A.cv("receiver")
t=b.length
s=A.dQ(t,c,a,b)
return s},
ck(a){return A.dS(a)},
dM(a,b){return A.aR(v.typeUniverse,A.aT(a.a),b)},
cy(a){return a.a},
dN(a){return a.b},
cv(a){var t,s,r,q=new A.a4("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.u(A.cu("Field name "+a+" not found."))},
bT(a){return v.getIsolateTag(a)},
fS(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
fe(a){var t,s,r,q,p,o=A.aS($.dc.$1(a)),n=$.bS[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.bX[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.cW($.d7.$2(a,o))
if(r!=null){n=$.bS[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.bX[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.c0(t)
$.bS[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.bX[o]=t
return t}if(q==="-"){p=A.c0(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.dd(a,t)
if(q==="*")throw A.u(A.cG(o))
if(v.leafTags[o]===true){p=A.c0(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.dd(a,t)},
dd(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.co(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
c0(a){return J.co(a,!1,null,!!a.$iC)},
fg(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.c0(t)
else return J.co(t,c,null,null)},
f6(){if(!0===$.cm)return
$.cm=!0
A.f7()},
f7(){var t,s,r,q,p,o,n,m
$.bS=Object.create(null)
$.bX=Object.create(null)
A.f5()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.de.$1(p)
if(o!=null){n=A.fg(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
f5(){var t,s,r,q,p,o,n=B.x()
n=A.am(B.y,A.am(B.z,A.am(B.r,A.am(B.r,A.am(B.A,A.am(B.B,A.am(B.C(B.q),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.dc=new A.bU(q)
$.d7=new A.bV(p)
$.de=new A.bW(o)},
am(a,b){return a(b)||b},
f0(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
k:function k(a,b){this.a=a
this.b=b},
aq:function aq(){},
K:function K(a,b){this.a=a
this.$ti=b},
aI:function aI(){},
O:function O(){},
aV:function aV(){},
bd:function bd(){},
bb:function bb(){},
a4:function a4(a,b){this.a=a
this.b=b},
bx:function bx(a){this.a=a},
L:function L(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
bu:function bu(a,b){this.a=a
this.b=b
this.c=null},
az:function az(a,b){this.a=a
this.$ti=b},
aA:function aA(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
ay:function ay(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
bU:function bU(a){this.a=a},
bV:function bV(a){this.a=a},
bW:function bW(a){this.a=a},
S:function S(){},
ae:function ae(){},
ab:function ab(){},
aE:function aE(){},
b0:function b0(){},
ad:function ad(){},
aC:function aC(){},
aD:function aD(){},
ac:function ac(){},
b1:function b1(){},
b2:function b2(){},
b3:function b3(){},
b4:function b4(){},
b5:function b5(){},
b6:function b6(){},
aF:function aF(){},
b7:function b7(){},
aK:function aK(){},
aL:function aL(){},
aM:function aM(){},
aN:function aN(){},
c8(a,b){var t=b.c
return t==null?b.c=A.aP(a,"cA",[b.x]):t},
cE(a){var t=a.w
if(t===6||t===7)return A.cE(a.x)
return t===11||t===12},
e4(a){return a.as},
a0(a){return A.bG(v.typeUniverse,a,!1)},
Z(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.Z(a0,t,a2,a3)
if(s===t)return a1
return A.cO(a0,s,!0)
case 7:t=a1.x
s=A.Z(a0,t,a2,a3)
if(s===t)return a1
return A.cN(a0,s,!0)
case 8:r=a1.y
q=A.al(a0,r,a2,a3)
if(q===r)return a1
return A.aP(a0,a1.x,q)
case 9:p=a1.x
o=A.Z(a0,p,a2,a3)
n=a1.y
m=A.al(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.ca(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.al(a0,k,a2,a3)
if(j===k)return a1
return A.cP(a0,l,j)
case 11:i=a1.x
h=A.Z(a0,i,a2,a3)
g=a1.y
f=A.eX(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.cM(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.al(a0,e,a2,a3)
p=a1.x
o=A.Z(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.cb(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.u(A.aU("Attempted to substitute unexpected RTI kind "+a))}},
al(a,b,c,d){var t,s,r,q,p=b.length,o=A.bH(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.Z(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
eY(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.bH(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.Z(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
eX(a,b,c,d){var t,s=b.a,r=A.al(a,s,c,d),q=b.b,p=A.al(a,q,c,d),o=b.c,n=A.eY(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.bf()
t.a=r
t.b=p
t.c=n
return t},
b(a,b){a[v.arrayRti]=b
return a},
d8(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.f4(t)
return a.$S()}return null},
f8(a,b){var t
if(A.cE(b))if(a instanceof A.O){t=A.d8(a)
if(t!=null)return t}return A.aT(a)},
aT(a){if(a instanceof A.o)return A.ai(a)
if(Array.isArray(a))return A.af(a)
return A.cf(J.a1(a))},
af(a){var t=a[v.arrayRti],s=u.b
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
ai(a){var t=a.$ti
return t!=null?t:A.cf(a)},
cf(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.eH(a,t)},
eH(a,b){var t=a instanceof A.O?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.eo(v.typeUniverse,t.name)
b.$ccache=s
return s},
f4(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.bG(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
f3(a){return A.a_(A.ai(a))},
cj(a){var t
if(a instanceof A.S)return A.f1(a.$r,a.R())
t=a instanceof A.O?A.d8(a):null
if(t!=null)return t
if(u.l.b(a))return J.dL(a).a
if(Array.isArray(a))return A.af(a)
return A.aT(a)},
a_(a){var t=a.r
return t==null?a.r=new A.bg(a):t},
f1(a,b){var t,s,r=b,q=r.length
if(q===0)return u.F
if(0>=q)return A.B(r,0)
t=A.aR(v.typeUniverse,A.cj(r[0]),"@<0>")
for(s=1;s<q;++s){if(!(s<r.length))return A.B(r,s)
t=A.cR(v.typeUniverse,t,A.cj(r[s]))}return A.aR(v.typeUniverse,t,a)},
J(a){return A.a_(A.bG(v.typeUniverse,a,!1))},
eG(a){var t=this
t.b=A.eW(t)
return t.b(a)},
eW(a){var t,s,r,q,p
if(a===u.K)return A.eN
if(A.a2(a))return A.eR
t=a.w
if(t===6)return A.eC
if(t===1)return A.d2
if(t===7)return A.eI
s=A.eV(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.a2)){a.f="$i"+r
if(r==="h")return A.eL
if(a===u.m)return A.eK
return A.eQ}}else if(t===10){q=A.f0(a.x,a.y)
p=q==null?A.d2:q
return p==null?A.cV(p):p}return A.eA},
eV(a){if(a.w===8){if(a===u.S)return A.d0
if(a===u.i||a===u.H)return A.eM
if(a===u.N)return A.eP
if(a===u.y)return A.cg}return null},
eF(a){var t=this,s=A.ez
if(A.a2(t))s=A.ew
else if(t===u.K)s=A.cV
else if(A.an(t)){s=A.eB
if(t===u.t)s=A.et
else if(t===u.v)s=A.cW
else if(t===u.u)s=A.er
else if(t===u.n)s=A.cU
else if(t===u.I)s=A.es
else if(t===u.z)s=A.eu}else if(t===u.S)s=A.bJ
else if(t===u.N)s=A.aS
else if(t===u.y)s=A.eq
else if(t===u.H)s=A.ev
else if(t===u.i)s=A.bi
else if(t===u.m)s=A.d
t.a=s
return t.a(a)},
eA(a){var t=this
if(a==null)return A.an(t)
return A.f9(v.typeUniverse,A.f8(a,t),t)},
eC(a){if(a==null)return!0
return this.x.b(a)},
eQ(a){var t,s=this
if(a==null)return A.an(s)
t=s.f
if(a instanceof A.o)return!!a[t]
return!!J.a1(a)[t]},
eL(a){var t,s=this
if(a==null)return A.an(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.o)return!!a[t]
return!!J.a1(a)[t]},
eK(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.o)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
d1(a){if(typeof a=="object"){if(a instanceof A.o)return u.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
ez(a){var t=this
if(a==null){if(A.an(t))return a}else if(t.b(a))return a
throw A.v(A.cY(a,t),new Error())},
eB(a){var t=this
if(a==null||t.b(a))return a
throw A.v(A.cY(a,t),new Error())},
cY(a,b){return new A.bh("TypeError: "+A.cI(a,A.D(b,null)))},
cI(a,b){return A.bo(a)+": type '"+A.D(A.cj(a),null)+"' is not a subtype of type '"+b+"'"},
H(a,b){return new A.bh("TypeError: "+A.cI(a,b))},
eI(a){var t=this
return t.x.b(a)||A.c8(v.typeUniverse,t).b(a)},
eN(a){return a!=null},
cV(a){if(a!=null)return a
throw A.v(A.H(a,"Object"),new Error())},
eR(a){return!0},
ew(a){return a},
d2(a){return!1},
cg(a){return!0===a||!1===a},
eq(a){if(!0===a)return!0
if(!1===a)return!1
throw A.v(A.H(a,"bool"),new Error())},
er(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.v(A.H(a,"bool?"),new Error())},
bi(a){if(typeof a=="number")return a
throw A.v(A.H(a,"double"),new Error())},
es(a){if(typeof a=="number")return a
if(a==null)return a
throw A.v(A.H(a,"double?"),new Error())},
d0(a){return typeof a=="number"&&Math.floor(a)===a},
bJ(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.v(A.H(a,"int"),new Error())},
et(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.v(A.H(a,"int?"),new Error())},
eM(a){return typeof a=="number"},
ev(a){if(typeof a=="number")return a
throw A.v(A.H(a,"num"),new Error())},
cU(a){if(typeof a=="number")return a
if(a==null)return a
throw A.v(A.H(a,"num?"),new Error())},
eP(a){return typeof a=="string"},
aS(a){if(typeof a=="string")return a
throw A.v(A.H(a,"String"),new Error())},
cW(a){if(typeof a=="string")return a
if(a==null)return a
throw A.v(A.H(a,"String?"),new Error())},
d(a){if(A.d1(a))return a
throw A.v(A.H(a,"JSObject"),new Error())},
eu(a){if(a==null)return a
if(A.d1(a))return a
throw A.v(A.H(a,"JSObject?"),new Error())},
d6(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.D(a[r],b)
return t},
eT(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.d6(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.D(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
cZ(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.b([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.f.p(a3,"T"+(s+r))
for(q=u.Q,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.B(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.D(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.D(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.D(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.D(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.D(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
D(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.D(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.D(a.x,b)+">"
if(m===8){q=A.eZ(a.x)
p=a.y
return p.length>0?q+("<"+A.d6(p,b)+">"):q}if(m===10)return A.eT(a,b)
if(m===11)return A.cZ(a,b,null)
if(m===12)return A.cZ(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.B(b,o)
return b[o]}return"?"},
eZ(a){var t=A.df(a)
if(t!=null)return t
return"minified:"+a},
ep(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
eo(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.bG(a,b,!1)
else if(typeof n=="number"){t=n
s=A.aQ(a,5,"#")
r=A.bH(t)
for(q=0;q<t;++q)r[q]=s
p=A.aP(a,b,r)
o[b]=p
return p}else return n},
en(a,b){return A.cS(a.tR,b)},
em(a,b){return A.cS(a.eT,b)},
bG(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.cQ(a,null,b,!1)
s.set(b,t)
return t},
aR(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.cQ(a,b,c,!0)
r.set(c,s)
return s},
cR(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.ca(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
cQ(a,b,c,d){return A.ef(A.e9(a,b,c,d))},
T(a,b){b.a=A.eF
b.b=A.eG
return b},
aQ(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.I(null,null)
t.w=b
t.as=c
s=A.T(a,t)
a.eC.set(c,s)
return s},
cO(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.ek(a,b,s,c)
a.eC.set(s,t)
return t},
ek(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.a2(b))if(!(b===u.P||b===u.T))if(t!==6)s=t===7&&A.an(b.x)
if(s)return b
else if(t===1)return u.P}r=new A.I(null,null)
r.w=6
r.x=b
r.as=c
return A.T(a,r)},
cN(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.ei(a,b,s,c)
a.eC.set(s,t)
return t},
ei(a,b,c,d){var t,s
if(d){t=b.w
if(A.a2(b)||b===u.K)return b
else if(t===1)return A.aP(a,"cA",[b])
else if(b===u.P||b===u.T)return u.Y}s=new A.I(null,null)
s.w=7
s.x=b
s.as=c
return A.T(a,s)},
el(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.I(null,null)
t.w=13
t.x=b
t.as=r
s=A.T(a,t)
a.eC.set(r,s)
return s},
aO(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
eh(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
aP(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.aO(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.I(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.T(a,s)
a.eC.set(q,r)
return r},
ca(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.aO(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.I(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.T(a,p)
a.eC.set(r,o)
return o},
cP(a,b,c){var t,s,r="+"+(b+"("+A.aO(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.I(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.T(a,t)
a.eC.set(r,s)
return s},
cM(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.aO(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.aO(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.eh(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.I(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.T(a,q)
a.eC.set(s,p)
return p},
cb(a,b,c,d){var t,s=b.as+("<"+A.aO(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.ej(a,b,c,s,d)
a.eC.set(s,t)
return t},
ej(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.bH(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.Z(a,b,s,0)
n=A.al(a,c,s,0)
return A.cb(a,o,n,c!==n)}}m=new A.I(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.T(a,m)},
e9(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
ef(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.eb(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.cK(a,s,m,l,!1)
else if(r===46)s=A.cK(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.Y(a.u,a.e,l.pop()))
break
case 94:l.push(A.el(a.u,l.pop()))
break
case 35:l.push(A.aQ(a.u,5,"#"))
break
case 64:l.push(A.aQ(a.u,2,"@"))
break
case 126:l.push(A.aQ(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.ed(a,l)
break
case 38:A.ec(a,l)
break
case 63:q=a.u
l.push(A.cO(q,A.Y(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.cN(q,A.Y(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.ea(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.cL(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.eg(a.u,a.e,p)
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
return A.Y(a.u,a.e,n)},
eb(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
cK(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.ep(t,p.x)[q]
if(o==null)A.cq('No "'+q+'" in "'+A.e4(p)+'"')
d.push(A.aR(t,p,o))}else d.push(q)
return n},
ed(a,b){var t,s=a.u,r=A.cJ(a,b),q=b.pop()
if(typeof q=="string")b.push(A.aP(s,q,r))
else{t=A.Y(s,a.e,q)
switch(t.w){case 11:b.push(A.cb(s,t,r,a.n))
break
default:b.push(A.ca(s,t,r))
break}}},
ea(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.cJ(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.Y(q,a.e,p)
r=new A.bf()
r.a=t
r.b=o
r.c=n
b.push(A.cM(q,s,r))
return
case-4:b.push(A.cP(q,b.pop(),t))
return
default:throw A.u(A.aU("Unexpected state under `()`: "+A.p(p)))}},
ec(a,b){var t=b.pop()
if(0===t){b.push(A.aQ(a.u,1,"0&"))
return}if(1===t){b.push(A.aQ(a.u,4,"1&"))
return}throw A.u(A.aU("Unexpected extended operation "+A.p(t)))},
cJ(a,b){var t=b.splice(a.p)
A.cL(a.u,a.e,t)
a.p=b.pop()
return t},
Y(a,b,c){if(typeof c=="string")return A.aP(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.ee(a,b,c)}else return c},
cL(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.Y(a,b,c[t])},
eg(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.Y(a,b,c[t])},
ee(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.u(A.aU("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.u(A.aU("Bad index "+c+" for "+b.h(0)))},
f9(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.t(a,b,null,c,null)
s.set(c,t)}return t},
t(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.a2(d))return!0
t=b.w
if(t===4)return!0
if(A.a2(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.t(a,c[b.x],c,d,e))return!0
r=d.w
q=u.P
if(b===q||b===u.T){if(r===7)return A.t(a,b,c,d.x,e)
return d===q||d===u.T||r===6}if(d===u.K){if(t===7)return A.t(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.t(a,b.x,c,d,e))return!1
return A.t(a,A.c8(a,b),c,d,e)}if(t===6)return A.t(a,q,c,d,e)&&A.t(a,b.x,c,d,e)
if(r===7){if(A.t(a,b,c,d.x,e))return!0
return A.t(a,b,c,A.c8(a,d),e)}if(r===6)return A.t(a,b,c,q,e)||A.t(a,b,c,d.x,e)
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
if(!A.t(a,k,c,j,e)||!A.t(a,j,e,k,c))return!1}return A.d_(a,b.x,c,d.x,e)}if(r===11){if(b===u.g)return!0
if(q)return!1
return A.d_(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.eJ(a,b,c,d,e)}if(p&&r===10)return A.eO(a,b,c,d,e)
return!1},
d_(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.t(a2,a3.x,a4,a5.x,a6))return!1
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
if(!A.t(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.t(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.t(a2,l[i],a6,h,a4))return!1}g=t.c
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
if(!A.t(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
eJ(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.aR(a,b,s[p])
return A.cT(a,q,null,c,d.y,e)}return A.cT(a,b.y,null,c,d.y,e)},
cT(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.t(a,b[t],d,e[t],f))return!1
return!0},
eO(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.t(a,s[t],c,r[t],e))return!1
return!0},
an(a){var t=a.w,s=!0
if(!(a===u.P||a===u.T))if(!A.a2(a))if(t!==6)s=t===7&&A.an(a.x)
return s},
a2(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.Q},
cS(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
bH(a){return a>0?new Array(a):v.typeUniverse.sEA},
I:function I(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
bf:function bf(){this.c=this.b=this.a=null},
bg:function bg(a){this.a=a},
bC:function bC(){},
bh:function bh(a){this.a=a},
z(a,b,c){return b.i("@<0>").C(c).i("c6<1,2>").a(A.da(a,new A.L(b.i("@<0>").C(c).i("L<1,2>"))))},
e_(a,b){return new A.L(a.i("@<0>").C(b).i("L<1,2>"))},
c7(a){var t,s
if(A.cn(a))return"{...}"
t=new A.bc("")
try{s={}
B.f.p($.E,a)
t.a+="{"
s.a=!0
a.I(0,new A.bv(s,t))
t.a+="}"}finally{if(0>=$.E.length)return A.B($.E,-1)
$.E.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
m:function m(){},
a9:function a9(){},
bv:function bv(a,b){this.a=a
this.b=b},
e1(a,b,c){var t,s,r=A.b([],c.i("r<0>"))
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.c1)(a),++s)B.f.p(r,c.a(a[s]))
r.$flags=1
return r},
n(a,b){var t=A.e0(a,b)
return t},
e0(a,b){var t=A.b(a.slice(0),b.i("r<0>"))
return t},
cF(a,b,c){var t=J.c4(b)
if(!t.k())return a
if(c.length===0){do a+=A.p(t.gm())
while(t.k())}else{a+=A.p(t.gm())
while(t.k())a=a+c+A.p(t.gm())}return a},
bo(a){if(typeof a=="number"||A.cg(a)||a==null)return J.U(a)
if(typeof a=="string")return JSON.stringify(a)
return A.cD(a)},
aU(a){return new A.bl(a)},
cu(a){return new A.ao(!1,null,null,a)},
dV(a,b,c,d){return new A.bp(b,!0,a,d,"Index out of range")},
cH(a){return new A.be(a)},
cG(a){return new A.bA(a)},
aW(a){return new A.bm(a)},
dZ(a,b,c){var t,s
if(A.cn(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.b([],u.s)
B.f.p($.E,a)
try{A.eS(a,t)}finally{if(0>=$.E.length)return A.B($.E,-1)
$.E.pop()}s=A.cF(b,u.V.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
cB(a,b,c){var t,s
if(A.cn(a))return b+"..."+c
t=new A.bc(b)
B.f.p($.E,a)
try{s=t
s.a=A.cF(s.a,a,", ")}finally{if(0>=$.E.length)return A.B($.E,-1)
$.E.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
eS(a,b){var t,s,r,q,p,o,n,m=a.gt(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.k())return
t=A.p(m.gm())
B.f.p(b,t)
l+=t.length+2;++k}if(!m.k()){if(k<=5)return
if(0>=b.length)return A.B(b,-1)
s=b.pop()
if(0>=b.length)return A.B(b,-1)
r=b.pop()}else{q=m.gm();++k
if(!m.k()){if(k<=4){B.f.p(b,A.p(q))
return}s=A.p(q)
if(0>=b.length)return A.B(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gm();++k
for(;m.k();q=p,p=o){o=m.gm();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.B(b,-1)
l-=b.pop().length+2;--k}B.f.p(b,"...")
return}}r=A.p(q)
s=A.p(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.B(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.f.p(b,n)
B.f.p(b,r)
B.f.p(b,s)},
e2(a,b,c,d){var t
if(B.o===c){t=B.j.gj(a)
b=J.N(b)
return A.c9(A.R(A.R($.c3(),t),b))}if(B.o===d){t=B.j.gj(a)
b=J.N(b)
c=J.N(c)
return A.c9(A.R(A.R(A.R($.c3(),t),b),c))}t=B.j.gj(a)
b=J.N(b)
c=J.N(c)
d=J.N(d)
d=A.c9(A.R(A.R(A.R(A.R($.c3(),t),b),c),d))
return d},
bB:function bB(){},
bn:function bn(){},
bl:function bl(a){this.a=a},
bz:function bz(){},
ao:function ao(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bw:function bw(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
bp:function bp(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
be:function be(a){this.a=a},
bA:function bA(a){this.a=a},
bm:function bm(a){this.a=a},
f:function f(){},
aa:function aa(a,b,c){this.a=a
this.b=b
this.$ti=c},
aG:function aG(){},
o:function o(){},
bc:function bc(a){this.a=a},
bE:function bE(){this.b=this.a=0},
e3(a){var t,s
for(t=0;t<7;++t){s=B.X[t]
if(s.c===a)return s}return null},
q(a,b,c,d,e,f,g,h,i,j,k,l){return new A.e(a,h==null?a*1.2:h,k,l,c,e,f,g,j,i,d,b)},
y(a,b,c,d,e,f,g){return new A.F(a,b,c,d,f,e,g)},
ci(a,b){var t
A:{if(a instanceof A.e){t=a.Q
t=t==null?null:u.R.a(A.ci(t,b))
t=A.q(a.d,a.c,a.w,a.b,a.x,a.y,a.z,a.e,a.a*b,t,a.f,a.r)
break A}if(a instanceof A.i){t=a.r
t=t==null?null:u.p.a(A.ci(t,b))
t=new A.i(a.d,a.e,a.f,t,a.a*b,a.b,a.c)
break A}t=null}return t},
fa(a){var t,s,r
for(t=$.cs(),s=0;s<21;++s){r=t[s]
if(r.a===a)return r}return null},
fd(){var t=$.cs(),s=A.af(t)
return new A.W(t,s.i("M(1)").a(new A.bY()),s.i("W<1>"))},
bN(a,b){var t,s,r,q,p=A.e_(u.X,u.k)
for(t=new A.az(a,A.ai(a).i("az<1,2>")).gt(0);t.k();){s=t.d
r=s.a
q=s.b
p.B(0,r,b.$2(q.a,q.b))}return p},
eE(a){return A.b([A.q(220,0.004,0,0.06,null,0,1,null,a,null,0.012,"sine")],u._)},
eU(a){return A.b([new A.i(1000,0.8,"bandpass",null,a*2.6,0.07,0.012)],u._)},
cX(a){var t=u._
return A.z([B.c,A.b([B.ap,B.aY],t),B.a,A.b([B.bi],t),B.d,A.b([B.aZ,B.al],t),B.b,a.$1(0.15),B.h,A.b([B.b8],t),B.e,A.b([B.b5],t),B.i,a.$1(0.09)],u.X,u.k)},
d5(a){var t=null
return A.b([A.q(440,0.004,0,0.35,t,0,1,460,a,t,0.012,"sine"),A.q(880,0.004,0,0.16,t,0,1,900,a*0.3,t,0.012,"sine"),new A.i(900,3,"bandpass",t,a*0.2,0.015,0.002)],u._)},
cd(a){return A.b([A.q(220,0.004,1.12,0.45,null,0,1,240,a,null,0.01,"sine")],u._)},
ch(a){var t=null
return A.b([new A.i(400,1,"bandpass",t,a,0.04,0.002),A.q(200,0.004,0,0.03,t,0,1,t,a*0.5,t,0.012,"sine")],u._)},
bQ(a,b){var t="bandpass"
return A.b([A.q(a,0,0,0.04,t,a,6,a,b*2.2,null,0.012,"triangle"),new A.i(a*2,1.5,t,null,b*0.25,0.03,0)],u._)},
bO(a,b){return new A.i(1000,0.8,"bandpass",null,a*4,Math.max(b,0.05),0.008)},
eD(a,b,c){return new A.i(8000,1,"highpass",A.bO(a,b),a,b,c)},
bM(a){return A.b([A.q(55,0.004,0,0.25,null,0,1,140,a,null,0.05,"sine")],u._)},
ak(a,b){return A.q(a,0.004,0,0.09,"lowpass",1200,0.5,a*1.25,b*0.5,null,0.012,"sine")},
ah(a){return new A.i(8000,1,"highpass",A.bO(a,0.04),a,0.04,0.002)},
ce(a){var t=a*0.8
return new A.i(8000,1,"highpass",A.bO(t,0.06),t,0.06,0.008)},
cc(a){return new A.i(9000,1,"highpass",A.bO(a,0.03),a,0.03,0.002)},
bP(a,b){return A.q(2600,0.002,0,b,null,0,1,2600,a,A.q(1175,0.004,0,b,null,0,1,1175,a*1.6,null,0.012,"sine"),0.012,"sine")},
ag(a,b){return A.q(a,0.001,0,0.015,null,0,1,a,b,null,0.012,"sine")},
bj(a,b,c){var t=null,s="sine",r=a*1.52,q=a*2.4
return A.b([A.q(a,0.004,0,c,t,0,1,a,b,t,0.012,s),A.q(r,0.004,0,c*0.8,t,0,1,r,b*0.5,t,0.012,s),A.q(q,0.004,0,c*0.5,t,0,1,q,b*0.3,t,0.012,s)],u._)},
aj(a,b){var t=null,s=a*4
return A.b([A.q(a,0.004,0,0.45,t,0,1,a,b,t,0.012,"sine"),A.q(s,0.004,0,0.08,t,0,1,s,b*0.12,t,0.012,"sine")],u._)},
G:function G(a,b,c){this.c=a
this.a=b
this.b=c},
V:function V(a,b,c){this.c=a
this.a=b
this.b=c},
A:function A(){},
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
F:function F(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
ba:function ba(){},
bY:function bY(){},
bR:function bR(){},
bK:function bK(){},
bL:function bL(){},
bI:function bI(){},
ff(){var t,s,r,q,p,o,n,m,l,k=A.b([],u.W)
for(t=A.fd(),s=J.c4(t.a),t=new A.X(s,t.b,t.$ti.i("X<1>")),r=u.h,q=u.U,p=u.s;t.k();){o=s.gm()
n={}
n.id=o.a
n.name=o.b
n.family=o.c.c
m=A.b([o.e],p)
o=o.f
if(o.length!==0)B.f.T(m,A.b([o,"The Metronome can play it full."],p))
n.note=new A.W(m,r.a(new A.bZ()),q).a3(0," ")
k.push(n)}t=new A.c_(new A.br())
n={}
n.list=k
if(typeof t=="function")A.cq(A.cu("Attempting to rewrap a JS function."))
l=function(a,b){return function(c,d,e,f,g){return a(b,c,d,e,f,g,arguments.length)}}(A.ex,t)
l[$.cr()]=t
n.play=l
v.G.dsKits=n},
bZ:function bZ(){},
c_:function c_(a){this.a=a},
br:function br(){this.b=this.a=null},
bs:function bs(a,b){this.a=a
this.b=b},
df(a){return v.mangledGlobalNames[a]},
fh(a){throw A.v(new A.bt("Field '"+a+"' has been assigned during initialization."),new Error())},
ex(a,b,c,d,e,f,g){u.Z.a(a)
A.bJ(g)
if(g>=5)return a.$5(b,c,d,e,f)
if(g===4)return a.$4(b,c,d,e)
if(g===3)return a.$3(b,c,d)
if(g===2)return a.$2(b,c)
if(g===1)return a.$1(b)
return a.$0()}},B={}
var w=[A,J,B]
var $={}
A.c5.prototype={}
J.aX.prototype={
u(a,b){return a===b},
gj(a){return A.aH(a)},
h(a){return"Instance of '"+A.b9(a)+"'"},
gl(a){return A.a_(A.cf(this))}}
J.aZ.prototype={
h(a){return String(a)},
gj(a){return a?519018:218159},
gl(a){return A.a_(u.y)},
$ij:1,
$iM:1}
J.at.prototype={
u(a,b){return null==b},
h(a){return"null"},
gj(a){return 0},
$ij:1}
J.aw.prototype={$il:1}
J.Q.prototype={
gj(a){return 0},
h(a){return String(a)}}
J.b8.prototype={}
J.aJ.prototype={}
J.P.prototype={
h(a){var t=a[$.dh()]
if(t==null)t=a[$.cr()]
if(t==null)return this.U(a)
return"JavaScript function for "+J.U(t)},
$ia5:1}
J.av.prototype={
gj(a){return 0},
h(a){return String(a)}}
J.ax.prototype={
gj(a){return 0},
h(a){return String(a)}}
J.r.prototype={
p(a,b){A.af(a).c.a(b)
a.$flags&1&&A.c2(a,29)
a.push(b)},
T(a,b){A.af(a).i("f<1>").a(b)
a.$flags&1&&A.c2(a,"addAll",2)
this.W(a,b)
return},
W(a,b){var t,s
u.b.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.u(A.aW(a))
for(s=0;s<t;++s)a.push(b[s])},
h(a){return A.cB(a,"[","]")},
gt(a){return new J.ap(a,a.length,A.af(a).i("ap<1>"))},
gj(a){return A.aH(a)},
gn(a){return a.length},
B(a,b,c){A.af(a).c.a(c)
a.$flags&2&&A.c2(a)
if(!(b>=0&&b<a.length))throw A.u(A.d9(a,b))
a[b]=c},
$if:1,
$ih:1}
J.aY.prototype={
a7(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.b9(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.bq.prototype={}
J.ap.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.c1(r)
throw A.u(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$ia6:1}
J.au.prototype={
a6(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.u(A.cH(""+a+".round()"))},
h(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gj(a){var t,s,r,q,p=a|0
if(a===p)return p&536870911
t=Math.abs(a)
s=Math.log(t)/0.6931471805599453|0
r=Math.pow(2,s)
q=t<1?t/r:r/t
return((q*9007199254740992|0)+(q*3542243181176521|0))*599197+s*1259&536870911},
q(a,b){return(a|0)===a?a/b|0:this.a_(a,b)},
a_(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.u(A.cH("Result of truncating division is "+A.p(t)+": "+A.p(a)+" ~/ "+b))},
gl(a){return A.a_(u.H)},
$ic:1,
$ia3:1}
J.as.prototype={
gl(a){return A.a_(u.S)},
$ij:1,
$ia:1}
J.b_.prototype={
gl(a){return A.a_(u.i)},
$ij:1}
J.a7.prototype={
h(a){return a},
gj(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
gl(a){return A.a_(u.N)},
gn(a){return a.length},
$ij:1,
$iw:1}
A.bt.prototype={
h(a){return"LateInitializationError: "+this.a}}
A.by.prototype={}
A.ar.prototype={}
A.aB.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=J.db(r),p=q.gn(r)
if(s.b!==p)throw A.u(A.aW(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.a0(r,t);++s.c
return!0},
$ia6:1}
A.W.prototype={
gt(a){return new A.X(J.c4(this.a),this.b,this.$ti.i("X<1>"))}}
A.X.prototype={
k(){var t,s
for(t=this.a,s=this.b;t.k();)if(s.$1(t.gm()))return!0
return!1},
gm(){return this.a.gm()},
$ia6:1}
A.x.prototype={}
A.k.prototype={$r:"+(1,2)",$s:1}
A.aq.prototype={
h(a){return A.c7(this)},
$ia8:1}
A.K.prototype={
F(){var t=this,s=t.$map
if(s==null){s=new A.ay(t.$ti.i("ay<1,2>"))
A.da(t.a,s)
t.$map=s}return s},
v(a,b){return this.F().v(0,b)},
I(a,b){this.$ti.i("~(1,2)").a(b)
this.F().I(0,b)},
gn(a){return this.F().a}}
A.aI.prototype={}
A.O.prototype={
h(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.dg(s==null?"unknown":s)+"'"},
$ia5:1,
ga8(){return this},
$C:"$1",
$R:1,
$D:null}
A.aV.prototype={$C:"$2",$R:2}
A.bd.prototype={}
A.bb.prototype={
h(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.dg(t)+"'"}}
A.a4.prototype={
u(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.a4))return!1
return this.$_target===b.$_target&&this.a===b.a},
gj(a){return(A.cp(this.a)^A.aH(this.$_target))>>>0},
h(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.b9(this.a)+"'")}}
A.bx.prototype={
h(a){return"RuntimeError: "+this.a}}
A.L.prototype={
gn(a){return this.a},
v(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.a2(b)},
a2(a){var t,s,r=this.d
if(r==null)return null
t=r[this.J(a)]
s=this.K(t,a)
if(s<0)return null
return t[s].b},
B(a,b,c){var t,s,r,q,p,o,n=this,m=A.ai(n)
m.c.a(b)
m.y[1].a(c)
if(typeof b=="string"){t=n.b
n.N(t==null?n.b=n.G():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=n.c
n.N(s==null?n.c=n.G():s,b,c)}else{r=n.d
if(r==null)r=n.d=n.G()
q=n.J(b)
p=r[q]
if(p==null)r[q]=[n.H(b,c)]
else{o=n.K(p,b)
if(o>=0)p[o].b=c
else p.push(n.H(b,c))}}},
I(a,b){var t,s,r=this
A.ai(r).i("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.u(A.aW(r))
t=t.c}},
N(a,b,c){var t,s=A.ai(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.H(b,c)
else t.b=c},
H(a,b){var t=this,s=A.ai(t),r=new A.bu(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else t.f=t.f.c=r;++t.a
t.r=t.r+1&1073741823
return r},
J(a){return J.N(a)&1073741823},
K(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.bk(a[s].a,b))return s
return-1},
h(a){return A.c7(this)},
G(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$ic6:1}
A.bu.prototype={}
A.az.prototype={
gn(a){return this.a.a},
gt(a){var t=this.a
return new A.aA(t,t.r,t.e,this.$ti.i("aA<1,2>"))}}
A.aA.prototype={
gm(){var t=this.d
t.toString
return t},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.u(A.aW(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=new A.aa(t.a,t.b,s.$ti.i("aa<1,2>"))
s.c=t.c
return!0}},
$ia6:1}
A.ay.prototype={
J(a){return A.f_(a)&1073741823},
K(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.bk(a[s].a,b))return s
return-1}}
A.bU.prototype={
$1(a){return this.a(a)},
$S:2}
A.bV.prototype={
$2(a,b){return this.a(a,b)},
$S:3}
A.bW.prototype={
$1(a){return this.a(A.aS(a))},
$S:4}
A.S.prototype={
h(a){return this.S(!1)},
S(a){var t,s,r,q,p,o=this.Z(),n=this.R(),m=(a?"Record ":"")+"("
for(t=o.length,s="",r=0;r<t;++r,s=", "){m+=s
q=o[r]
if(typeof q=="string")m=m+q+": "
if(!(r<n.length))return A.B(n,r)
p=n[r]
m=a?m+A.cD(p):m+A.p(p)}m+=")"
return m.charCodeAt(0)==0?m:m},
Z(){var t,s=this.$s
while($.bF.length<=s)B.f.p($.bF,null)
t=$.bF[s]
if(t==null){t=this.Y()
B.f.B($.bF,s,t)}return t},
Y(){var t,s,r,q=this.$r,p=q.indexOf("("),o=q.substring(1,p),n=q.substring(p),m=n==="()"?0:n.replace(/[^,]/g,"").length+1,l=A.b(new Array(m),u.f)
for(t=0;t<m;++t)l[t]=t
if(o!==""){s=o.split(",")
t=s.length
for(r=m;t>0;){--r;--t
B.f.B(l,r,s[t])}}l=A.e1(l,!1,u.K)
l.$flags=3
return l}}
A.ae.prototype={
R(){return[this.a,this.b]},
u(a,b){if(b==null)return!1
return b instanceof A.ae&&this.$s===b.$s&&J.bk(this.a,b.a)&&J.bk(this.b,b.b)},
gj(a){return A.e2(this.$s,this.a,this.b,B.o)}}
A.ab.prototype={
gl(a){return B.bo},
$ij:1}
A.aE.prototype={}
A.b0.prototype={
gl(a){return B.bp},
$ij:1}
A.ad.prototype={
gn(a){return a.length},
$iC:1}
A.aC.prototype={$if:1,$ih:1}
A.aD.prototype={$if:1,$ih:1}
A.ac.prototype={
gl(a){return B.bq},
$ij:1,
$iac:1}
A.b1.prototype={
gl(a){return B.br},
$ij:1}
A.b2.prototype={
gl(a){return B.bs},
$ij:1}
A.b3.prototype={
gl(a){return B.bt},
$ij:1}
A.b4.prototype={
gl(a){return B.bu},
$ij:1}
A.b5.prototype={
gl(a){return B.bw},
$ij:1}
A.b6.prototype={
gl(a){return B.bx},
$ij:1}
A.aF.prototype={
gl(a){return B.by},
gn(a){return a.length},
$ij:1}
A.b7.prototype={
gl(a){return B.bz},
gn(a){return a.length},
$ij:1}
A.aK.prototype={}
A.aL.prototype={}
A.aM.prototype={}
A.aN.prototype={}
A.I.prototype={
i(a){return A.aR(v.typeUniverse,this,a)},
C(a){return A.cR(v.typeUniverse,this,a)}}
A.bf.prototype={}
A.bg.prototype={
h(a){return A.D(this.a,null)}}
A.bC.prototype={
h(a){return this.a}}
A.bh.prototype={}
A.m.prototype={
gt(a){return new A.aB(a,a.length,A.aT(a).i("aB<m.E>"))},
a0(a,b){if(!(b<a.length))return A.B(a,b)
return a[b]},
h(a){return A.cB(a,"[","]")}}
A.a9.prototype={
gn(a){return this.a},
h(a){return A.c7(this)},
$ia8:1}
A.bv.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.p(a)
s.a=(s.a+=t)+": "
t=A.p(b)
s.a+=t},
$S:5}
A.bB.prototype={
h(a){return this.O()}}
A.bn.prototype={}
A.bl.prototype={
h(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.bo(t)
return"Assertion failed"}}
A.bz.prototype={}
A.ao.prototype={
gE(){return"Invalid argument"+(!this.a?"(s)":"")},
gD(){return""},
h(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+q,o=t.gE()+r+p
if(!t.a)return o
return o+t.gD()+": "+A.bo(t.gL())},
gL(){return this.b}}
A.bw.prototype={
gL(){return A.cU(this.b)},
gE(){return"RangeError"},
gD(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.p(r):""
else if(r==null)t=": Not greater than or equal to "+A.p(s)
else if(r>s)t=": Not in inclusive range "+A.p(s)+".."+A.p(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.p(s)
return t}}
A.bp.prototype={
gL(){return A.bJ(this.b)},
gE(){return"RangeError"},
gD(){if(A.bJ(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gn(a){return this.f}}
A.be.prototype={
h(a){return"Unsupported operation: "+this.a}}
A.bA.prototype={
h(a){return"UnimplementedError: "+this.a}}
A.bm.prototype={
h(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.bo(t)+"."}}
A.f.prototype={
a3(a,b){var t,s,r=this.gt(this)
if(!r.k())return""
t=J.U(r.gm())
if(!r.k())return t
if(b.length===0){s=t
do s+=J.U(r.gm())
while(r.k())}else{s=t
do s=s+b+J.U(r.gm())
while(r.k())}return s.charCodeAt(0)==0?s:s},
gn(a){var t,s=this.gt(this)
for(t=0;s.k();)++t
return t},
h(a){return A.dZ(this,"(",")")}}
A.aa.prototype={
h(a){return"MapEntry("+A.p(this.a)+": "+A.p(this.b)+")"}}
A.aG.prototype={
gj(a){return A.o.prototype.gj.call(this,0)},
h(a){return"null"}}
A.o.prototype={$io:1,
u(a,b){return this===b},
gj(a){return A.aH(this)},
h(a){return"Instance of '"+A.b9(this)+"'"},
gl(a){return A.f3(this)},
toString(){return this.h(this)}}
A.bc.prototype={
gn(a){return this.a.length},
h(a){var t=this.a
return t.charCodeAt(0)==0?t:t}}
A.bE.prototype={
V(a){var t,s,r,q,p,o,n,m=this,l=4294967296
do{t=a>>>0
a=B.j.q(a-t,l)
s=a>>>0
a=B.j.q(a-s,l)
r=(~t>>>0)+(t<<21>>>0)
q=r>>>0
s=(~s>>>0)+((s<<21|t>>>11)>>>0)+B.j.q(r-q,l)>>>0
r=((q^(q>>>24|s<<8))>>>0)*265
t=r>>>0
s=((s^s>>>24)>>>0)*265+B.j.q(r-t,l)>>>0
r=((t^(t>>>14|s<<18))>>>0)*21
t=r>>>0
s=((s^s>>>14)>>>0)*21+B.j.q(r-t,l)>>>0
t=(t^(t>>>28|s<<4))>>>0
s=(s^s>>>28)>>>0
r=(t<<31>>>0)+t
q=r>>>0
p=B.j.q(r-q,l)
r=m.a*1037
o=m.a=r>>>0
n=m.b*1037+B.j.q(r-o,l)>>>0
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
t.b=B.j.q(p-o+(r-q)+(n-s),4294967296)>>>0},
a5(){var t,s=this
s.A()
t=s.a
s.A()
return((t&67108863)*134217728+(s.a&134217727))/9007199254740992}}
A.G.prototype={
O(){return"Role."+this.b}}
A.V.prototype={
O(){return"Family."+this.b}}
A.A.prototype={}
A.e.prototype={}
A.i.prototype={}
A.F.prototype={
a4(a){var t,s,r,q=this.d,p=q.v(0,a)
if(p!=null)return p
A:{if(B.h===a||B.e===a){q=q.v(0,B.a)
q.toString
break A}if(B.i===a){t=A.b([],u._)
for(q=q.v(0,B.b),s=q.length,r=0;r<q.length;q.length===s||(0,A.c1)(q),++r)t.push(A.ci(q[r],0.6))
q=t
break A}q=q.v(0,B.a)
q.toString
break A}return q}}
A.ba.prototype={
M(){return A.z(["kit","wood","subKit","","accent",50,"tone",0,"pitch",0,"length",100,"comfort",!0],u.N,u.K)},
u(a,b){if(b==null)return!1
return b instanceof A.ba&&b.M().h(0)===this.M().h(0)},
gj(a){return B.F.gj(this.M().h(0))},
gn(){return 100}}
A.bY.prototype={
$1(a){return u.E.a(a).c!==B.l},
$S:6}
A.bR.prototype={
$2(a,b){return A.b([A.q(a,0.004,0,0.07,null,0,1,a*1.05,b,null,0.012,"triangle"),new A.i(a,6,"bandpass",null,b*0.5,0.02,0.002)],u._)},
$S:0}
A.bK.prototype={
$2(a,b){return A.b([A.q(a,0.004,0,0.09,null,0,1,a*1.02,b,null,0.012,"sine")],u._)},
$S:0}
A.bL.prototype={
$2(a,b){var t="triangle",s=null,r=b<0.1?0.05:0.25,q=a*1.48
return A.b([A.q(a,0.004,0,r,s,0,1,a,b,s,0.012,t),A.q(q,0.004,0,r,s,0,1,q,b*0.7,s,0.012,t)],u._)},
$S:0}
A.bI.prototype={
$2(a,b){var t=null,s=a*2.6
return A.b([A.q(a,0.004,0,0.3,t,0,1,a,b,t,0.012,"triangle"),A.q(s,0.004,0,0.15,t,0,1,s,b*0.25,t,0.012,"sine")],u._)},
$S:0}
A.bZ.prototype={
$1(a){return A.aS(a).length!==0},
$S:7}
A.c_.prototype={
$5(a,b,c,d,e){var t,s
A.d(a)
A.d(b)
A.aS(c)
A.aS(d)
A.bi(e)
t=A.fa(c)
s=A.e3(d)
if(t==null||t.c===B.l||s==null)return
this.a.a1(a,b,t,s,e,B.D)},
$S:8}
A.br.prototype={
a1(a6,a7,a8,a9,b0,b1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=a8.c!==B.l,a5=A.d(a6.createGain())
A.d(a5.gain).value=1
if(a4&&!a8.r)for(t=a5,s=0;s<2;++s){r=A.d(a6.createBiquadFilter())
r.type="lowpass"
A.d(r.frequency).value=1200
A.d(r.Q).value=0.5
t=A.d(t.connect(r))}else t=a5
A.d(t.connect(a7))
q=new A.bs(Math.pow(2,0),A.bi(a6.sampleRate)/2-100)
for(p=a8.a4(a9),o=p.length,n=u.p,m=u.e,l=u.R,k=0;k<p.length;p.length===o||(0,A.c1)(p),++k){j=p[k]
i=j instanceof A.e
h=i?j:null
if(i){if(a4){i=h.Q
if(i==null)i=h}else i=h
l.a(i)
m.a(q)
g=i.b
f=b0+g
e=A.d(a6.createOscillator())
e.type=i.r
d=A.d(e.frequency)
A.d(d.setValueAtTime(q.$1(i.e),b0))
c=i.d
b=b0+i.f
A.d(d.exponentialRampToValueAtTime(q.$1(c),b))
d=i.w
if(d>0)A.d(A.d(e.frequency).exponentialRampToValueAtTime(q.$1(c*d),b+g*0.7))
a=A.d(a6.createGain())
this.P(A.d(a.gain),i,b0,f)
a0=i.x
if(a0!=null){a1=A.d(a6.createBiquadFilter())
a1.type=a0
A.d(a1.frequency).value=q.$1(i.y)
A.d(a1.Q).value=i.z
a2=A.d(e.connect(a1))}else a2=e
A.d(A.d(a2.connect(a)).connect(a5))
e.start(b0)
e.stop(f+0.02)
continue}i=j instanceof A.i
a3=i?j:null
if(i){if(a4){i=a3.r
if(i==null)i=a3}else i=a3
n.a(i)
m.a(q)
f=b0+i.b
a2=A.d(a6.createBufferSource())
a2.buffer=this.X(a6)
a1=A.d(a6.createBiquadFilter())
a1.type=i.f
A.d(a1.frequency).value=q.$1(i.d)
A.d(a1.Q).value=i.e
a=A.d(a6.createGain())
this.P(A.d(a.gain),i,b0,f)
A.d(A.d(A.d(a2.connect(a1)).connect(a)).connect(a5))
a2.start(b0)
a2.stop(f+0.02)}}},
P(a,b,c,d){var t=b.c,s=b.a
if(t>0){A.d(a.setValueAtTime(0,c))
A.d(a.linearRampToValueAtTime(s,c+t))}else A.d(a.setValueAtTime(s,c))
A.d(a.exponentialRampToValueAtTime(0.0001,d))},
X(a){var t,s,r,q,p,o,n,m=this,l=m.a
if(l!=null){t=m.b===a
s=l}else{s=null
t=!1}if(t)return s
r=B.u.a6(A.bi(a.sampleRate)*0.5)
q=A.d(a.createBuffer(1,r,A.bi(a.sampleRate)))
t=u.a.a(q.getChannelData(0))
p=new A.bE()
p.V(7)
for(o=0;o<r;++o){n=p.a5()
t.$flags&2&&A.c2(t)
if(!(o<t.length))return A.B(t,o)
t[o]=n*2-1}m.b=a
return m.a=q}}
A.bs.prototype={
$1(a){return Math.min(a*this.a,this.b)},
$S:9};(function aliases(){var t=J.Q.prototype
t.U=t.h})();(function installTearOffs(){var t=hunkHelpers._static_1
t(A,"fb","eE",1)
t(A,"fc","eU",1)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.o,null)
r(A.o,[A.c5,J.aX,A.aI,J.ap,A.bn,A.by,A.f,A.aB,A.X,A.x,A.S,A.aq,A.O,A.a9,A.bu,A.aA,A.I,A.bf,A.bg,A.m,A.bB,A.aa,A.aG,A.bc,A.bE,A.A,A.F,A.ba,A.br])
r(J.aX,[J.aZ,J.at,J.aw,J.av,J.ax,J.au,J.a7])
r(J.aw,[J.Q,J.r,A.ab,A.aE])
r(J.Q,[J.b8,J.aJ,J.P])
s(J.aY,A.aI)
s(J.bq,J.r)
r(J.au,[J.as,J.b_])
r(A.bn,[A.bt,A.bx,A.bC,A.bl,A.bz,A.ao,A.be,A.bA,A.bm])
r(A.f,[A.ar,A.W])
s(A.ae,A.S)
s(A.k,A.ae)
s(A.K,A.aq)
r(A.O,[A.aV,A.bd,A.bU,A.bW,A.bY,A.bZ,A.c_,A.bs])
r(A.bd,[A.bb,A.a4])
s(A.L,A.a9)
s(A.az,A.ar)
s(A.ay,A.L)
r(A.aV,[A.bV,A.bv,A.bR,A.bK,A.bL,A.bI])
r(A.aE,[A.b0,A.ad])
r(A.ad,[A.aK,A.aM])
s(A.aL,A.aK)
s(A.aC,A.aL)
s(A.aN,A.aM)
s(A.aD,A.aN)
r(A.aC,[A.ac,A.b1])
r(A.aD,[A.b2,A.b3,A.b4,A.b5,A.b6,A.aF,A.b7])
s(A.bh,A.bC)
r(A.ao,[A.bw,A.bp])
r(A.bB,[A.G,A.V])
r(A.A,[A.e,A.i])
t(A.aK,A.m)
t(A.aL,A.x)
t(A.aM,A.m)
t(A.aN,A.x)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{a:"int",c:"double",a3:"num",w:"String",M:"bool",aG:"Null",h:"List",o:"Object",a8:"Map",l:"JSObject"},mangledNames:{},types:["h<A>(c,c)","h<A>(c)","@(@)","@(@,w)","@(w)","~(o?,o?)","M(F)","M(w)","~(l,l,w,w,c)","c(c)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.k&&a.b(c.a)&&b.b(c.b)}}
A.en(v.typeUniverse,JSON.parse('{"b8":"Q","aJ":"Q","P":"Q","fn":"ab","aZ":{"M":[],"j":[]},"at":{"j":[]},"aw":{"l":[]},"Q":{"l":[]},"r":{"h":["1"],"l":[],"f":["1"]},"aY":{"aI":[]},"bq":{"r":["1"],"h":["1"],"l":[],"f":["1"]},"ap":{"a6":["1"]},"au":{"c":[],"a3":[]},"as":{"c":[],"a":[],"a3":[],"j":[]},"b_":{"c":[],"a3":[],"j":[]},"a7":{"w":[],"j":[]},"ar":{"f":["1"]},"aB":{"a6":["1"]},"W":{"f":["1"]},"X":{"a6":["1"]},"k":{"ae":[],"S":[]},"aq":{"a8":["1","2"]},"K":{"aq":["1","2"],"a8":["1","2"]},"O":{"a5":[]},"aV":{"a5":[]},"bd":{"a5":[]},"bb":{"a5":[]},"a4":{"a5":[]},"L":{"a9":["1","2"],"c6":["1","2"],"a8":["1","2"]},"az":{"f":["aa<1,2>"]},"aA":{"a6":["aa<1,2>"]},"ay":{"L":["1","2"],"a9":["1","2"],"c6":["1","2"],"a8":["1","2"]},"ae":{"S":[]},"ac":{"m":["c"],"h":["c"],"C":["c"],"l":[],"f":["c"],"x":["c"],"j":[],"m.E":"c"},"ab":{"l":[],"j":[]},"aE":{"l":[]},"b0":{"l":[],"j":[]},"ad":{"C":["1"],"l":[]},"aC":{"m":["c"],"h":["c"],"C":["c"],"l":[],"f":["c"],"x":["c"]},"aD":{"m":["a"],"h":["a"],"C":["a"],"l":[],"f":["a"],"x":["a"]},"b1":{"m":["c"],"h":["c"],"C":["c"],"l":[],"f":["c"],"x":["c"],"j":[],"m.E":"c"},"b2":{"m":["a"],"h":["a"],"C":["a"],"l":[],"f":["a"],"x":["a"],"j":[],"m.E":"a"},"b3":{"m":["a"],"h":["a"],"C":["a"],"l":[],"f":["a"],"x":["a"],"j":[],"m.E":"a"},"b4":{"m":["a"],"h":["a"],"C":["a"],"l":[],"f":["a"],"x":["a"],"j":[],"m.E":"a"},"b5":{"m":["a"],"h":["a"],"C":["a"],"l":[],"f":["a"],"x":["a"],"j":[],"m.E":"a"},"b6":{"m":["a"],"h":["a"],"C":["a"],"l":[],"f":["a"],"x":["a"],"j":[],"m.E":"a"},"aF":{"m":["a"],"h":["a"],"C":["a"],"l":[],"f":["a"],"x":["a"],"j":[],"m.E":"a"},"b7":{"m":["a"],"h":["a"],"C":["a"],"l":[],"f":["a"],"x":["a"],"j":[],"m.E":"a"},"a9":{"a8":["1","2"]},"c":{"a3":[]},"a":{"a3":[]},"h":{"f":["1"]},"e":{"A":[]},"i":{"A":[]},"dY":{"h":["a"],"f":["a"]},"e8":{"h":["a"],"f":["a"]},"e7":{"h":["a"],"f":["a"]},"dW":{"h":["a"],"f":["a"]},"e5":{"h":["a"],"f":["a"]},"dX":{"h":["a"],"f":["a"]},"e6":{"h":["a"],"f":["a"]},"dT":{"h":["c"],"f":["c"]},"dU":{"h":["c"],"f":["c"]}}'))
A.em(v.typeUniverse,JSON.parse('{"ar":1,"ad":1}'))
var u=(function rtii(){var t=A.a0
return{Z:t("a5"),O:t("K<G,h<A>>"),V:t("f<@>"),W:t("r<l>"),_:t("r<A>"),f:t("r<o>"),s:t("r<w>"),b:t("r<@>"),T:t("at"),m:t("l"),g:t("P"),D:t("C<@>"),E:t("F"),k:t("h<A>"),j:t("h<@>"),a:t("ac"),p:t("i"),P:t("aG"),K:t("o"),L:t("fo"),F:t("+()"),o:t("+(c,c)"),X:t("G"),N:t("w"),R:t("e"),l:t("j"),A:t("aJ"),U:t("W<w>"),y:t("M"),h:t("M(w)"),i:t("c"),e:t("c(c)"),S:t("a"),Y:t("cA<aG>?"),z:t("l?"),Q:t("o?"),v:t("w?"),u:t("M?"),I:t("c?"),t:t("a?"),n:t("a3?"),H:t("a3")}})();(function constants(){var t=hunkHelpers.makeConstList
B.E=J.aX.prototype
B.f=J.r.prototype
B.j=J.as.prototype
B.u=J.au.prototype
B.F=J.a7.prototype
B.G=J.P.prototype
B.H=J.aw.prototype
B.v=J.b8.prototype
B.p=J.aJ.prototype
B.q=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.x=function() {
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
B.C=function(getTagFallback) {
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
B.y=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.B=function(hooks) {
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
B.A=function(hooks) {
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
B.z=function(hooks) {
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

B.o=new A.by()
B.D=new A.ba()
B.t=new A.V("Electronic",4,"electronic")
B.n=new A.V("Drum kit",2,"drumKit")
B.k=new A.V("Hand percussion",1,"hand")
B.l=new A.V("Classic clicks",0,"classic")
B.m=new A.V("Bells and pitched",3,"bells")
B.c=new A.G("a",0,"accent")
B.a=new A.G("n",1,"normal")
B.d=new A.G("g",2,"ghost")
B.b=new A.G("s",3,"sub")
B.b0=new A.e(1760,1760,0.012,"sine",0,null,0,1,null,1,0.05,0)
B.Z=t([B.b0],u._)
B.bj=new A.e(1320,1320,0.012,"sine",0,null,0,1,null,0.6,0.05,0)
B.P=t([B.bj],u._)
B.b3=new A.e(1320,1320,0.012,"sine",0,null,0,1,null,0.24,0.05,0)
B.O=t([B.b3],u._)
B.b_=new A.e(880,880,0.012,"sine",0,null,0,1,null,0.216,0.05,0)
B.N=t([B.b_],u._)
B.af=new A.K([B.c,B.Z,B.a,B.P,B.d,B.O,B.b,B.N],u.O)
B.I=new A.F("beep","Beep",B.l,B.af,"","",!1)
B.h=new A.G("c",4,"countIn")
B.e=new A.G("p",5,"pulse")
B.i=new A.G("q",6,"tick")
B.ak=new A.i(1100,1,"bandpass",null,0.25,0.03,0.002)
B.bf=new A.e(420,500,0.012,"sine",0,null,0,1,null,0.32,0.1,0.004)
B.a7=t([B.ak,B.bf],u._)
B.bb=new A.e(420,470,0.015,"sine",0,null,0,1,null,0.34,0.14,0.004)
B.V=t([B.bb],u._)
B.b9=new A.e(420,504,0.012,"sine",0,null,0,1,null,0.09,0.04,0.004)
B.aa=t([B.b9],u._)
B.bh=new A.e(300,330,0.012,"sine",0,null,0,1,null,0.14,0.08,0.004)
B.a3=t([B.bh],u._)
B.bk=new A.e(300,340,0.012,"sine",0,null,0,1,null,0.3,0.16,0.004)
B.W=t([B.bk],u._)
B.bg=new A.e(280,320,0.012,"sine",0,null,0,1,null,0.36,0.18,0.004)
B.a_=t([B.bg],u._)
B.b1=new A.e(300,360,0.012,"sine",0,null,0,1,null,0.08,0.05,0.004)
B.a5=t([B.b1],u._)
B.ag=new A.K([B.c,B.a7,B.a,B.V,B.d,B.aa,B.b,B.a3,B.h,B.W,B.e,B.a_,B.i,B.a5],u.O)
B.J=new A.F("bongo","Bongos",B.k,B.ag,"","",!1)
B.bc=new A.e(95,160,0.03,"sine",0,null,0,1,null,0.6,0.2,0.004)
B.aj=new A.i(300,1,"bandpass",null,0.12,0.04,0.002)
B.a9=t([B.bc,B.aj],u._)
B.an=new A.i(1600,0.9,"bandpass",null,0.34,0.07,0.002)
B.bn=new A.e(240,288,0.012,"sine",0,null,0,1,null,0.2,0.06,0.004)
B.T=t([B.an,B.bn],u._)
B.ao=new A.i(900,1.2,"bandpass",null,0.1,0.03,0.006)
B.U=t([B.ao],u._)
B.au=new A.i(900,1.2,"bandpass",null,0.13,0.03,0.006)
B.a4=t([B.au],u._)
B.bd=new A.e(110,170,0.03,"sine",0,null,0,1,null,0.45,0.18,0.004)
B.S=t([B.bd],u._)
B.bl=new A.e(95,160,0.03,"sine",0,null,0,1,null,0.55,0.2,0.004)
B.a8=t([B.bl],u._)
B.av=new A.i(900,1.2,"bandpass",null,0.07,0.025,0.006)
B.a1=t([B.av],u._)
B.ah=new A.K([B.c,B.a9,B.a,B.T,B.d,B.U,B.b,B.a4,B.h,B.S,B.e,B.a8,B.i,B.a1],u.O)
B.K=new A.F("cajon","Caj\xf3n",B.k,B.ah,"Bass tone on accents, slap on the other beats.","",!1)
B.b4=new A.e(500,600,0.012,"triangle",0,null,0,1,null,0.4,0.04,0.004)
B.aq=new A.i(1800,2,"bandpass",null,0.32,0.03,0.002)
B.Q=t([B.b4,B.aq],u._)
B.b2=new A.e(500,600,0.012,"triangle",0,null,0,1,null,0.3,0.04,0.004)
B.aw=new A.i(1800,2,"bandpass",null,0.24,0.03,0.002)
B.Y=t([B.b2,B.aw],u._)
B.bm=new A.e(500,560,0.012,"triangle",0,null,0,1,null,0.1,0.03,0.004)
B.a6=t([B.bm],u._)
B.b7=new A.e(440,500,0.012,"triangle",0,null,0,1,null,0.14,0.03,0.004)
B.ad=t([B.b7],u._)
B.b6=new A.e(180,216,0.012,"sine",0,null,0,1,null,0.32,0.12,0.004)
B.ab=t([B.b6],u._)
B.ai=new A.K([B.c,B.Q,B.a,B.Y,B.d,B.a6,B.b,B.ad,B.e,B.ab],u.O)
B.L=new A.F("xstick","Cross-stick",B.n,B.ai,"","",!1)
B.as=new A.i(3200,1.5,"bandpass",null,1.4,0.03,0)
B.a2=t([B.as],u._)
B.ar=new A.i(2500,1.5,"bandpass",null,0.84,0.03,0)
B.R=t([B.ar],u._)
B.at=new A.i(2500,1.5,"bandpass",null,0.336,0.03,0)
B.a0=t([B.at],u._)
B.ax=new A.i(1800,1.5,"bandpass",null,0.3024,0.03,0)
B.ac=t([B.ax],u._)
B.ae=new A.K([B.c,B.a2,B.a,B.R,B.d,B.a0,B.b,B.ac],u.O)
B.M=new A.F("stick","Stick click",B.l,B.ae,"","",!1)
B.X=t([B.c,B.a,B.d,B.b,B.h,B.e,B.i],A.a0("r<G>"))
B.al=new A.i(500,1,"bandpass",null,0.05,0.02,0.002)
B.am=new A.i(2500,1,"bandpass",null,0.12,0.02,0.002)
B.ap=new A.i(900,1,"bandpass",null,0.32,0.05,0.002)
B.ay=new A.k(570,0.2)
B.az=new A.k(587,0.15)
B.aA=new A.k(570,0.08)
B.w=new A.k(570,0.24)
B.aB=new A.k(760,0.3)
B.aC=new A.k(540,0.09)
B.aD=new A.k(880,0.07)
B.aE=new A.k(540,0.18)
B.aF=new A.k(480,0.16)
B.aG=new A.k(760,0.06)
B.aH=new A.k(988,0.08)
B.aI=new A.k(760,0.1)
B.aJ=new A.k(540,0.26)
B.aK=new A.k(932,0.2)
B.aL=new A.k(740,0.1)
B.aM=new A.k(659,0.25)
B.aN=new A.k(540,0.07)
B.aO=new A.k(405,0.18)
B.aP=new A.k(740,0.3)
B.aQ=new A.k(540,0.05)
B.aR=new A.k(988,0.24)
B.aS=new A.k(880,0.42)
B.aT=new A.k(587,0.09)
B.aU=new A.k(880,0.12)
B.aV=new A.k(784,0.2)
B.aW=new A.k(988,0.34)
B.aX=new A.k(494,0.24)
B.aY=new A.e(330,396,0.012,"sine",0,null,0,1,null,0.3,0.08,0.004)
B.aZ=new A.e(330,396,0.012,"sine",0,null,0,1,null,0.1,0.05,0.004)
B.b5=new A.e(220,260,0.02,"sine",0,null,0,1,null,0.4,0.3,0.004)
B.b8=new A.e(247,290,0.02,"sine",0,null,0,1,null,0.34,0.3,0.004)
B.ba=new A.e(800,820,0.012,"square",0,null,0,1,null,0.3,0.035,0.004)
B.be=new A.e(50,160,0.06,"sine",0,null,0,1,null,0.9,0.3,0.004)
B.bi=new A.e(330,380,0.02,"sine",0,null,0,1,null,0.42,0.28,0.004)
B.bo=A.J("fj")
B.bp=A.J("fk")
B.bq=A.J("dT")
B.br=A.J("dU")
B.bs=A.J("dW")
B.bt=A.J("dX")
B.bu=A.J("dY")
B.bv=A.J("o")
B.bw=A.J("e5")
B.bx=A.J("e6")
B.by=A.J("e7")
B.bz=A.J("e8")})();(function staticFields(){$.bD=null
$.E=A.b([],u.f)
$.cC=null
$.cx=null
$.cw=null
$.dc=null
$.d7=null
$.de=null
$.bS=null
$.bX=null
$.cm=null
$.bF=A.b([],A.a0("r<h<o>?>"))
$.d3=A.b([B.be],A.a0("r<e>"))
$.d4=A.b([B.ba,B.am],u._)})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"fm","dh",()=>A.bT("_$dart_dartClosure"))
t($,"fl","cr",()=>A.bT("_$dart_dartClosure_dartJSInterop"))
t($,"fL","dE",()=>A.b([new J.aY()],A.a0("r<aI>")))
t($,"fu","c3",()=>A.cp(B.bv))
t($,"fU","cs",()=>{var s=A.a0("A"),r=u.X,q=u.k,p=A.y("wood","Woodblock (classic)",B.l,A.z([B.c,A.n($.dG(),s),B.a,A.n($.dI(),s),B.d,A.n($.dH(),s),B.b,A.n($.dJ(),s)],r,q),"","",!1),o=u._,n=A.y("soft","Soft tones",B.m,A.z([B.c,A.b([A.ak(880,0.9)],o),B.a,A.b([A.ak(659,0.6)],o),B.d,A.b([A.ak(659,0.2)],o),B.b,A.b([A.ak(440,0.3)],o),B.h,A.b([A.ak(554,0.5)],o),B.e,A.b([A.ak(440,0.45)],o),B.i,A.b([A.ak(440,0.18)],o)],r,q),"","",!0),m=A.y("woodsoft","Woodblock (soft)",B.k,$.dK(),"","",!1),l=A.y("conga","Congas",B.k,$.dk(),"","",!1),k=A.y("congash","Congas + shaker",B.k,$.dl(),"","The shaker plays the subdivisions.",!1),j=A.y("tabla","Tabla",B.k,$.dF(),"","",!1),i=A.y("agogo","Agog\xf4 bells",B.k,$.di(),"","High bell on accents, low bell on the other beats.",!1),h=A.y("hihat","Hi-hat",B.n,A.z([B.c,A.b([A.eD(0.45,0.18,0.002)],o),B.a,A.b([A.ah(0.35)],o),B.d,A.b([A.ah(0.12)],o),B.b,A.b([A.ce(0.2)],o),B.h,A.b([A.ce(0.3)],o),B.e,A.b([A.ah(0.35)],o),B.i,A.b([A.ah(0.08)],o)],r,q),"With the ear-comfort filter on it plays as a soft hiss.","Open on accents, closed on beats, pedal on subdivisions.",!1),g=A.y("ride","Ride bell",B.n,A.z([B.c,A.n($.dz(),s),B.a,A.n($.dB(),s),B.d,A.n($.dA(),s),B.b,A.n($.dD(),s),B.e,A.n($.dC(),s)],r,q),"","",!1),f=A.n($.dn(),s)
f.push(A.ah(0.3))
return A.b([p,B.I,B.M,n,m,l,k,B.J,B.K,j,i,B.L,h,g,A.y("kickhat","Kick and hat",B.n,A.z([B.c,f,B.a,A.n($.dq(),s),B.d,A.n($.dp(),s),B.b,A.b([A.ah(0.3)],o),B.h,A.b([A.ce(0.4)],o),B.e,A.n($.dr(),s),B.i,A.b([A.ah(0.15)],o)],r,q),"","Kick on the beats, hat on the subdivisions.",!1),A.y("claves","Claves",B.m,$.dj(),"","Tuned down and softer than real claves, to stay easy on the ears.",!1),A.y("cowbell","Cowbell",B.m,$.dm(),"","Tuned down and softer than a real cowbell.",!1),A.y("triangle","Triangle",B.m,A.z([B.c,A.b([A.bP(0.25,0.8)],o),B.a,A.b([A.bP(0.17,0.7)],o),B.d,A.b([A.bP(0.06,0.3)],o),B.b,A.b([A.bP(0.08,0.25)],o)],r,q),"A triangle rings above 2 kHz, so with the ear-comfort filter on it plays a softer, lower bell.","",!1),A.y("marimba","Marimba",B.m,A.z([B.c,A.n($.ds(),s),B.a,A.n($.dv(),s),B.d,A.n($.du(),s),B.b,A.n($.dy(),s),B.h,A.n($.dt(),s),B.e,A.n($.dw(),s),B.i,A.n($.dx(),s)],r,q),"","Pitched: G on accents, C on beats, E on subdivisions.",!1),A.y("machine","Drum machine",B.t,A.z([B.c,A.n($.d3,s),B.a,A.n($.d4,s),B.d,A.b([A.cc(0.15)],o),B.b,A.b([A.cc(0.25)],o),B.h,A.n($.d4,s),B.e,A.n($.d3,s),B.i,A.b([A.cc(0.1)],o)],r,q),"","Kick on accents, rim on beats, hat on subdivisions.",!1),A.y("digital","Digital click",B.t,A.z([B.c,A.b([A.ag(1500,0.7)],o),B.a,A.b([A.ag(1000,0.5)],o),B.d,A.b([A.ag(1000,0.16)],o),B.b,A.b([A.ag(750,0.22)],o),B.h,A.b([A.ag(1250,0.4)],o),B.e,A.b([A.ag(500,0.45)],o),B.i,A.b([A.ag(750,0.1)],o)],r,q),"","",!1)],A.a0("r<F>"))})
t($,"fN","dG",()=>A.bQ(1250,1))
t($,"fP","dI",()=>A.bQ(950,0.6))
t($,"fO","dH",()=>A.bQ(950,0.24))
t($,"fQ","dJ",()=>A.bQ(760,0.216))
t($,"fG","dz",()=>A.bj(720,0.3,0.6))
t($,"fI","dB",()=>A.bj(720,0.2,0.5))
t($,"fH","dA",()=>A.bj(720,0.07,0.3))
t($,"fK","dD",()=>A.bj(720,0.1,0.2))
t($,"fJ","dC",()=>A.bj(540,0.22,0.5))
t($,"fv","dn",()=>A.bM(0.75))
t($,"fx","dq",()=>A.bM(0.6))
t($,"fw","dp",()=>A.bM(0.25))
t($,"fy","dr",()=>A.bM(0.7))
t($,"fz","ds",()=>A.aj(784,0.4))
t($,"fC","dv",()=>A.aj(523,0.34))
t($,"fB","du",()=>A.aj(523,0.1))
t($,"fF","dy",()=>A.aj(659,0.14))
t($,"fA","dt",()=>A.aj(587,0.3))
t($,"fD","dw",()=>A.aj(392,0.34))
t($,"fE","dx",()=>A.aj(659,0.07))
t($,"fR","dK",()=>A.bN(A.z([B.c,B.aS,B.a,B.aP,B.d,B.aL,B.b,B.az,B.h,B.aM,B.e,B.aX,B.i,B.aT],u.X,u.o),new A.bR()))
t($,"fr","dk",()=>A.cX(A.fb()))
t($,"fs","dl",()=>A.cX(A.fc()))
t($,"fM","dF",()=>{var s=A.n(A.d5(0.22),A.a0("A"))
B.f.T(s,A.cd(0.22))
return A.z([B.c,s,B.a,A.d5(0.34),B.d,A.ch(0.12),B.b,A.ch(0.16),B.h,A.cd(0.36),B.e,A.cd(0.4),B.i,A.ch(0.09)],u.X,u.k)})
t($,"fq","dj",()=>A.bN(A.z([B.c,B.aW,B.a,B.aR,B.d,B.aH,B.b,B.aU,B.h,B.aK,B.e,B.aV,B.i,B.aD],u.X,u.o),new A.bK()))
t($,"ft","dm",()=>A.bN(A.z([B.c,B.aJ,B.a,B.aE,B.d,B.aN,B.b,B.aC,B.h,B.aF,B.e,B.aO,B.i,B.aQ],u.X,u.o),new A.bL()))
t($,"fp","di",()=>A.bN(A.z([B.c,B.aB,B.a,B.w,B.d,B.aA,B.b,B.aI,B.h,B.ay,B.e,B.w,B.i,B.aG],u.X,u.o),new A.bI()))})();(function nativeSupport(){!function(){var t=function(a){var n={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.ab,SharedArrayBuffer:A.ab,ArrayBufferView:A.aE,DataView:A.b0,Float32Array:A.ac,Float64Array:A.b1,Int16Array:A.b2,Int32Array:A.b3,Int8Array:A.b4,Uint16Array:A.b5,Uint32Array:A.b6,Uint8ClampedArray:A.aF,CanvasPixelArray:A.aF,Uint8Array:A.b7})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.ad.$nativeSuperclassTag="ArrayBufferView"
A.aK.$nativeSuperclassTag="ArrayBufferView"
A.aL.$nativeSuperclassTag="ArrayBufferView"
A.aC.$nativeSuperclassTag="ArrayBufferView"
A.aM.$nativeSuperclassTag="ArrayBufferView"
A.aN.$nativeSuperclassTag="ArrayBufferView"
A.aD.$nativeSuperclassTag="ArrayBufferView"})()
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
var t=A.ff
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()