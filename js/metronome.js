(function dartProgram(){function copyProperties(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
b[q]=a[q]}}function mixinPropertiesHard(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
if(!b.hasOwnProperty(q)){b[q]=a[q]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var s=function(){}
s.prototype={p:{}}
var r=new s()
if(!(Object.getPrototypeOf(r)&&Object.getPrototypeOf(r).p===s.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var q=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(q))return true}}catch(p){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var s=Object.create(b.prototype)
copyProperties(a.prototype,s)
a.prototype=s}}function inheritMany(a,b){for(var s=0;s<b.length;s++){inherit(b[s],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){var r=d()
if(a[b]!==s){A.ke(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.f(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.fr(b)
return new s(c,this)}:function(){if(s===null)s=A.fr(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.fr(a).prototype
return s}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var s=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var r=staticTearOffGetter(s)
a[b]=r}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var s=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var r=instanceTearOffGetter(c,s)
a[b]=r}function setOrUpdateInterceptorsByTag(a){var s=v.interceptorsByTag
if(!s){v.interceptorsByTag=a
return}copyProperties(a,s)}function setOrUpdateLeafTags(a){var s=v.leafTags
if(!s){v.leafTags=a
return}copyProperties(a,s)}function updateTypes(a){var s=v.types
var r=s.length
s.push.apply(s,a)
return r}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var s=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},r=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:s(0,0,null,["$0"],0),_instance_1u:s(0,1,null,["$1"],0),_instance_2u:s(0,2,null,["$2"],0),_instance_0i:s(1,0,null,["$0"],0),_instance_1i:s(1,1,null,["$1"],0),_instance_2i:s(1,2,null,["$2"],0),_static_0:r(0,null,["$0"],0),_static_1:r(1,null,["$1"],0),_static_2:r(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
fz(a,b,c,d){return{i:a,p:b,e:c,x:d}},
fu(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.fv==null){A.k2()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.c(A.h3("Return interceptor for "+A.r(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.ee
if(o==null)o=$.ee=A.ez(n)
p=q[o]}if(p!=null)return p
p=A.k7(a)
if(p!=null)return p
if(typeof a=="function")return B.U
s=Object.getPrototypeOf(a)
if(s==null)return B.K
if(s===Object.prototype)return B.K
if(typeof q=="function"){o=$.ee
if(o==null)o=$.ee=A.ez(n)
Object.defineProperty(q,o,{value:B.A,enumerable:false,writable:true,configurable:true})
return B.A}return B.A},
id(a,b){if(a<0||a>4294967295)throw A.c(A.aS(a,0,4294967295,"length",null))
return J.ig(new Array(a),b)},
ie(a,b){if(a<0)throw A.c(A.aJ("Length must be a non-negative integer: "+a,null))
return A.f(new Array(a),b.h("n<0>"))},
ig(a,b){var s=A.f(a,b.h("n<0>"))
s.$flags=1
return s},
fP(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
ih(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.fP(r))break;++b}return b},
ii(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.j(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.fP(q))break}return b},
aG(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.bb.prototype
return J.c5.prototype}if(typeof a=="string")return J.aM.prototype
if(a==null)return J.bc.prototype
if(typeof a=="boolean")return J.c4.prototype
if(Array.isArray(a))return J.n.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aj.prototype
if(typeof a=="symbol")return J.bf.prototype
if(typeof a=="bigint")return J.bd.prototype
return a}if(a instanceof A.i)return a
return J.fu(a)},
fs(a){if(typeof a=="string")return J.aM.prototype
if(a==null)return a
if(Array.isArray(a))return J.n.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aj.prototype
if(typeof a=="symbol")return J.bf.prototype
if(typeof a=="bigint")return J.bd.prototype
return a}if(a instanceof A.i)return a
return J.fu(a)},
ft(a){if(a==null)return a
if(Array.isArray(a))return J.n.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aj.prototype
if(typeof a=="symbol")return J.bf.prototype
if(typeof a=="bigint")return J.bd.prototype
return a}if(a instanceof A.i)return a
return J.fu(a)},
jY(a){if(typeof a=="number")return J.aL.prototype
if(a==null)return a
if(!(a instanceof A.i))return J.aV.prototype
return a},
a7(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.aG(a).M(a,b)},
eZ(a,b,c){return J.jY(a).u(a,b,c)},
hZ(a,b){return J.ft(a).V(a,b)},
a0(a){return J.aG(a).gq(a)},
i_(a){return J.fs(a).gc_(a)},
bP(a){return J.ft(a).gv(a)},
f_(a){return J.fs(a).gl(a)},
i0(a){return J.aG(a).gt(a)},
i1(a,b,c){return J.ft(a).aa(a,b,c)},
bQ(a){return J.aG(a).i(a)},
c2:function c2(){},
c4:function c4(){},
bc:function bc(){},
be:function be(){},
ak:function ak(){},
cj:function cj(){},
aV:function aV(){},
aj:function aj(){},
bd:function bd(){},
bf:function bf(){},
n:function n(a){this.$ti=a},
c3:function c3(){},
cK:function cK(a){this.$ti=a},
aq:function aq(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aL:function aL(){},
bb:function bb(){},
c5:function c5(){},
aM:function aM(){}},A={f4:function f4(){},
fS(a){return new A.c9("Field '"+a+"' has been assigned during initialization.")},
ac(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
dM(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
fq(a,b,c){return a},
fx(a){var s,r
for(s=$.S.length,r=0;r<s;++r)if(a===$.S[r])return!0
return!1},
io(a,b,c,d){if(t.V.b(a))return new A.ar(a,b,c.h("@<0>").k(d).h("ar<1,2>"))
return new A.a9(a,b,c.h("@<0>").k(d).h("a9<1,2>"))},
fN(){return new A.bu("No element")},
c9:function c9(a){this.a=a},
dH:function dH(){},
h:function h(){},
a2:function a2(){},
av:function av(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
a9:function a9(a,b,c){this.a=a
this.b=b
this.$ti=c},
ar:function ar(a,b,c){this.a=a
this.b=b
this.$ti=c},
bj:function bj(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
aa:function aa(a,b,c){this.a=a
this.b=b
this.$ti=c},
dW:function dW(a,b,c){this.a=a
this.b=b
this.$ti=c},
az:function az(a,b,c){this.a=a
this.b=b
this.$ti=c},
L:function L(){},
hM(a){var s=A.hL(a)
if(s!=null)return s
return"minified:"+a},
kE(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.da.b(a)},
r(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.bQ(a)
return s},
ck(a){var s,r=$.fW
if(r==null)r=$.fW=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
fb(a,b){var s,r=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(r==null)return null
if(3>=r.length)return A.j(r,3)
s=r[3]
if(s!=null)return parseInt(a,10)
if(r[2]!=null)return parseInt(a,16)
return null},
iA(a){var s,r
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
s=parseFloat(a)
if(isNaN(s)){r=B.d.ab(a)
if(r==="NaN"||r==="+NaN"||r==="-NaN")return s
return null}return s},
cl(a){var s,r,q,p
if(a instanceof A.i)return A.R(A.b5(a),null)
s=J.aG(a)
if(s===B.T||s===B.V||t.cr.b(a)){r=B.C(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.R(A.b5(a),null)},
fX(a){var s,r,q
if(a==null||typeof a=="number"||A.eu(a))return J.bQ(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.ah)return a.i(0)
if(a instanceof A.ag)return a.bI(!0)
s=$.hY()
for(r=0;r<1;++r){q=s[r].da(a)
if(q!=null)return q}return"Instance of '"+A.cl(a)+"'"},
I(a){var s
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.b.bD(s,10)|55296)>>>0,s&1023|56320)}throw A.c(A.aS(a,0,1114111,null,null))},
aR(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
iz(a){var s=A.aR(a).getUTCFullYear()+0
return s},
ix(a){var s=A.aR(a).getUTCMonth()+1
return s},
it(a){var s=A.aR(a).getUTCDate()+0
return s},
iu(a){var s=A.aR(a).getUTCHours()+0
return s},
iw(a){var s=A.aR(a).getUTCMinutes()+0
return s},
iy(a){var s=A.aR(a).getUTCSeconds()+0
return s},
iv(a){var s=A.aR(a).getUTCMilliseconds()+0
return s},
is(a){var s=a.$thrownJsError
if(s==null)return null
return A.b4(s)},
fY(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.G(a,s)
a.$thrownJsError=s
s.stack=b.i(0)}},
j(a,b){if(a==null)J.f_(a)
throw A.c(A.hF(a,b))},
hF(a,b){var s,r="index"
if(!A.fn(b))return new A.a1(!0,b,r,null)
s=J.f_(a)
if(b<0||b>=s)return A.fM(b,s,a,r)
return A.fc(b,r)},
jO(a){return new A.a1(!0,a,null,null)},
c(a){return A.G(a,new Error())},
G(a,b){var s
if(a==null)a=new A.ad()
b.dartException=a
s=A.kf
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
kf(){return J.bQ(this.dartException)},
eS(a,b){throw A.G(a,b==null?new Error():b)},
b7(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.eS(A.jf(a,b,c),s)},
jf(a,b,c){var s,r,q,p,o,n,m,l,k
if(typeof b=="string")s=b
else{r="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
q=r.length
p=b
if(p>q){c=p/q|0
p%=q}s=r[p]}o=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
n=t.j.b(a)?"list":"ByteData"
m=a.$flags|0
l="a "
if((m&4)!==0)k="constant "
else if((m&2)!==0){k="unmodifiable "
l="an "}else k=(m&1)!==0?"fixed-length ":""
return new A.bv("'"+s+"': Cannot "+o+" "+l+k+n)},
T(a){throw A.c(A.O(a))},
ae(a){var s,r,q,p,o,n
a=A.kb(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.f([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.dO(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
dP(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
h2(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
f5(a,b){var s=b==null,r=s?null:b.method
return new A.c7(a,r,s?null:b.receiver)},
a6(a){var s
if(a==null)return new A.dE(a)
if(a instanceof A.b9){s=a.a
return A.ap(a,s==null?A.bL(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.ap(a,a.dartException)
return A.jN(a)},
ap(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
jN(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.b.bD(r,16)&8191)===10)switch(q){case 438:return A.ap(a,A.f5(A.r(s)+" (Error "+q+")",null))
case 445:case 5007:A.r(s)
return A.ap(a,new A.bq())}}if(a instanceof TypeError){p=$.hO()
o=$.hP()
n=$.hQ()
m=$.hR()
l=$.hU()
k=$.hV()
j=$.hT()
$.hS()
i=$.hX()
h=$.hW()
g=p.K(s)
if(g!=null)return A.ap(a,A.f5(A.t(s),g))
else{g=o.K(s)
if(g!=null){g.method="call"
return A.ap(a,A.f5(A.t(s),g))}else if(n.K(s)!=null||m.K(s)!=null||l.K(s)!=null||k.K(s)!=null||j.K(s)!=null||m.K(s)!=null||i.K(s)!=null||h.K(s)!=null){A.t(s)
return A.ap(a,new A.bq())}}return A.ap(a,new A.cq(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.bt()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.ap(a,new A.a1(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.bt()
return a},
b4(a){var s
if(a instanceof A.b9)return a.b
if(a==null)return new A.bF(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.bF(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
eJ(a){if(a==null)return J.a0(a)
if(typeof a=="object")return A.ck(a)
return J.a0(a)},
jX(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.A(0,a[s],a[r])}return b},
jp(a,b,c,d,e,f){t.Z.a(a)
switch(A.o(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.c(new A.e3("Unsupported number of arguments for wrapped closure"))},
bO(a,b){var s=a.$identity
if(!!s)return s
s=A.jS(a,b)
a.$identity=s
return s},
jS(a,b){var s
switch(b){case 0:s=a.$0
break
case 1:s=a.$1
break
case 2:s=a.$2
break
case 3:s=a.$3
break
case 4:s=a.$4
break
default:s=null}if(s!=null)return s.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.jp)},
i8(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.cn().constructor.prototype):Object.create(new A.aK(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.fK(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.i4(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.fK(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
i4(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.c("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.i2)}throw A.c("Error in functionType of tearoff")},
i5(a,b,c,d){var s=A.fJ
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
fK(a,b,c,d){if(c)return A.i7(a,b,d)
return A.i5(b.length,d,a,b)},
i6(a,b,c,d){var s=A.fJ,r=A.i3
switch(b?-1:a){case 0:throw A.c(new A.cm("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
i7(a,b,c){var s,r
if($.fH==null)$.fH=A.fG("interceptor")
if($.fI==null)$.fI=A.fG("receiver")
s=b.length
r=A.i6(s,c,a,b)
return r},
fr(a){return A.i8(a)},
i2(a,b){return A.bK(v.typeUniverse,A.b5(a.a),b)},
fJ(a){return a.a},
i3(a){return a.b},
fG(a){var s,r,q,p=new A.aK("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.c(A.aJ("Field name "+a+" not found.",null))},
ez(a){return v.getIsolateTag(a)},
kD(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
k7(a){var s,r,q,p,o,n=A.t($.hG.$1(a)),m=$.ey[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.eE[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.eq($.hA.$2(a,n))
if(q!=null){m=$.ey[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.eE[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.eG(s)
$.ey[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.eE[n]=s
return s}if(p==="-"){o=A.eG(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.hI(a,s)
if(p==="*")throw A.c(A.h3(n))
if(v.leafTags[n]===true){o=A.eG(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.hI(a,s)},
hI(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.fz(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
eG(a){return J.fz(a,!1,null,!!a.$iP)},
k9(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.eG(s)
else return J.fz(s,c,null,null)},
k2(){if(!0===$.fv)return
$.fv=!0
A.k3()},
k3(){var s,r,q,p,o,n,m,l
$.ey=Object.create(null)
$.eE=Object.create(null)
A.k1()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.hJ.$1(o)
if(n!=null){m=A.k9(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
k1(){var s,r,q,p,o,n,m=B.N()
m=A.b2(B.O,A.b2(B.P,A.b2(B.D,A.b2(B.D,A.b2(B.Q,A.b2(B.R,A.b2(B.S(B.C),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.hG=new A.eB(p)
$.hA=new A.eC(o)
$.hJ=new A.eD(n)},
b2(a,b){return a(b)||b},
iX(a,b){var s,r
for(s=0;s<a.length;++s){r=a[s]
if(!(s<b.length))return A.j(b,s)
if(!J.a7(r,b[s]))return!1}return!0},
jU(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
fQ(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.c(A.f2("Illegal RegExp pattern ("+String(o)+")",a))},
kd(a,b,c){var s=a.indexOf(b,c)
return s>=0},
jV(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
kb(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
hK(a,b,c){var s,r=b.gcw()
r.lastIndex=0
s=a.replace(r,A.jV(c))
return s},
b_:function b_(a,b){this.a=a
this.b=b},
N:function N(a){this.a=a},
bs:function bs(){},
dO:function dO(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bq:function bq(){},
c7:function c7(a,b,c){this.a=a
this.b=b
this.c=c},
cq:function cq(a){this.a=a},
dE:function dE(a){this.a=a},
b9:function b9(a,b){this.a=a
this.b=b},
bF:function bF(a){this.a=a
this.b=null},
ah:function ah(){},
bU:function bU(){},
bV:function bV(){},
co:function co(){},
cn:function cn(){},
aK:function aK(a,b){this.a=a
this.b=b},
cm:function cm(a){this.a=a},
at:function at(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
cQ:function cQ(a,b){this.a=a
this.b=b
this.c=null},
au:function au(a,b){this.a=a
this.$ti=b},
bh:function bh(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
eB:function eB(a){this.a=a},
eC:function eC(a){this.a=a},
eD:function eD(a){this.a=a},
ag:function ag(){},
aY:function aY(){},
aZ:function aZ(){},
c6:function c6(a,b){var _=this
_.a=a
_.b=b
_.e=_.c=null},
ei:function ei(a){this.b=a},
aO:function aO(){},
bo:function bo(){},
cb:function cb(){},
aQ:function aQ(){},
bm:function bm(){},
bn:function bn(){},
aP:function aP(){},
cc:function cc(){},
cd:function cd(){},
ce:function ce(){},
cf:function cf(){},
cg:function cg(){},
ch:function ch(){},
bp:function bp(){},
ci:function ci(){},
bA:function bA(){},
bB:function bB(){},
bC:function bC(){},
bD:function bD(){},
fd(a,b){var s=b.c
return s==null?b.c=A.bI(a,"a8",[b.x]):s},
fZ(a){var s=a.w
if(s===6||s===7)return A.fZ(a.x)
return s===11||s===12},
iE(a){return a.as},
ka(a,b){var s,r=b.length
for(s=0;s<r;++s)if(!a[s].b(b[s]))return!1
return!0},
b3(a){return A.eo(v.typeUniverse,a,!1)},
aE(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.aE(a1,s,a3,a4)
if(r===s)return a2
return A.hb(a1,r,!0)
case 7:s=a2.x
r=A.aE(a1,s,a3,a4)
if(r===s)return a2
return A.ha(a1,r,!0)
case 8:q=a2.y
p=A.b1(a1,q,a3,a4)
if(p===q)return a2
return A.bI(a1,a2.x,p)
case 9:o=a2.x
n=A.aE(a1,o,a3,a4)
m=a2.y
l=A.b1(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.fj(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.b1(a1,j,a3,a4)
if(i===j)return a2
return A.hc(a1,k,i)
case 11:h=a2.x
g=A.aE(a1,h,a3,a4)
f=a2.y
e=A.jK(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.h9(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.b1(a1,d,a3,a4)
o=a2.x
n=A.aE(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.fk(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.c(A.bT("Attempted to substitute unexpected RTI kind "+a0))}},
b1(a,b,c,d){var s,r,q,p,o=b.length,n=A.ep(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.aE(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
jL(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.ep(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.aE(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
jK(a,b,c,d){var s,r=b.a,q=A.b1(a,r,c,d),p=b.b,o=A.b1(a,p,c,d),n=b.c,m=A.jL(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.cv()
s.a=q
s.b=o
s.c=m
return s},
f(a,b){a[v.arrayRti]=b
return a},
hC(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.k_(s)
return a.$S()}return null},
k4(a,b){var s
if(A.fZ(b))if(a instanceof A.ah){s=A.hC(a)
if(s!=null)return s}return A.b5(a)},
b5(a){if(a instanceof A.i)return A.Z(a)
if(Array.isArray(a))return A.K(a)
return A.fl(J.aG(a))},
K(a){var s=a[v.arrayRti],r=t.p
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
Z(a){var s=a.$ti
return s!=null?s:A.fl(a)},
fl(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.jm(a,s)},
jm(a,b){var s=a instanceof A.ah?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.j5(v.typeUniverse,s.name)
b.$ccache=r
return r},
k_(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.eo(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
jZ(a){return A.aF(A.Z(a))},
fp(a){var s
if(a instanceof A.ag)return A.jW(a.$r,a.aR())
s=a instanceof A.ah?A.hC(a):null
if(s!=null)return s
if(t.bW.b(a))return J.i0(a).a
if(Array.isArray(a))return A.K(a)
return A.b5(a)},
aF(a){var s=a.r
return s==null?a.r=new A.en(a):s},
jW(a,b){var s,r,q=b,p=q.length
if(p===0)return t.cD
if(0>=p)return A.j(q,0)
s=A.bK(v.typeUniverse,A.fp(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.j(q,r)
s=A.he(v.typeUniverse,s,A.fp(q[r]))}return A.bK(v.typeUniverse,s,a)},
a4(a){return A.aF(A.eo(v.typeUniverse,a,!1))},
jl(a){var s=this
s.b=A.jI(s)
return s.b(a)},
jI(a){var s,r,q,p,o
if(a===t.K)return A.jv
if(A.aH(a))return A.jz
s=a.w
if(s===6)return A.jj
if(s===1)return A.hs
if(s===7)return A.jq
r=A.jH(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.aH)){a.f="$i"+q
if(q==="m")return A.jt
if(a===t.m)return A.js
return A.jy}}else if(s===10){p=A.jU(a.x,a.y)
o=p==null?A.hs:p
return o==null?A.bL(o):o}return A.jh},
jH(a){if(a.w===8){if(a===t.S)return A.fn
if(a===t.i||a===t.o)return A.ju
if(a===t.N)return A.jx
if(a===t.y)return A.eu}return null},
jk(a){var s=this,r=A.jg
if(A.aH(s))r=A.ja
else if(s===t.K)r=A.bL
else if(A.b6(s)){r=A.ji
if(s===t.a3)r=A.j8
else if(s===t.aD)r=A.eq
else if(s===t.u)r=A.j7
else if(s===t.ae)r=A.hi
else if(s===t.dd)r=A.hh
else if(s===t.aQ)r=A.X}else if(s===t.S)r=A.o
else if(s===t.N)r=A.t
else if(s===t.y)r=A.C
else if(s===t.o)r=A.j9
else if(s===t.i)r=A.M
else if(s===t.m)r=A.b
s.a=r
return s.a(a)},
jh(a){var s=this
if(a==null)return A.b6(s)
return A.k5(v.typeUniverse,A.k4(a,s),s)},
jj(a){if(a==null)return!0
return this.x.b(a)},
jy(a){var s,r=this
if(a==null)return A.b6(r)
s=r.f
if(a instanceof A.i)return!!a[s]
return!!J.aG(a)[s]},
jt(a){var s,r=this
if(a==null)return A.b6(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.i)return!!a[s]
return!!J.aG(a)[s]},
js(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.i)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
hr(a){if(typeof a=="object"){if(a instanceof A.i)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
jg(a){var s=this
if(a==null){if(A.b6(s))return a}else if(s.b(a))return a
throw A.G(A.ho(a,s),new Error())},
ji(a){var s=this
if(a==null||s.b(a))return a
throw A.G(A.ho(a,s),new Error())},
ho(a,b){return new A.bG("TypeError: "+A.h4(a,A.R(b,null)))},
h4(a,b){return A.c0(a)+": type '"+A.R(A.fp(a),null)+"' is not a subtype of type '"+b+"'"},
W(a,b){return new A.bG("TypeError: "+A.h4(a,b))},
jq(a){var s=this
return s.x.b(a)||A.fd(v.typeUniverse,s).b(a)},
jv(a){return a!=null},
bL(a){if(a!=null)return a
throw A.G(A.W(a,"Object"),new Error())},
jz(a){return!0},
ja(a){return a},
hs(a){return!1},
eu(a){return!0===a||!1===a},
C(a){if(!0===a)return!0
if(!1===a)return!1
throw A.G(A.W(a,"bool"),new Error())},
j7(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.G(A.W(a,"bool?"),new Error())},
M(a){if(typeof a=="number")return a
throw A.G(A.W(a,"double"),new Error())},
hh(a){if(typeof a=="number")return a
if(a==null)return a
throw A.G(A.W(a,"double?"),new Error())},
fn(a){return typeof a=="number"&&Math.floor(a)===a},
o(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.G(A.W(a,"int"),new Error())},
j8(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.G(A.W(a,"int?"),new Error())},
ju(a){return typeof a=="number"},
j9(a){if(typeof a=="number")return a
throw A.G(A.W(a,"num"),new Error())},
hi(a){if(typeof a=="number")return a
if(a==null)return a
throw A.G(A.W(a,"num?"),new Error())},
jx(a){return typeof a=="string"},
t(a){if(typeof a=="string")return a
throw A.G(A.W(a,"String"),new Error())},
eq(a){if(typeof a=="string")return a
if(a==null)return a
throw A.G(A.W(a,"String?"),new Error())},
b(a){if(A.hr(a))return a
throw A.G(A.W(a,"JSObject"),new Error())},
X(a){if(a==null)return a
if(A.hr(a))return a
throw A.G(A.W(a,"JSObject?"),new Error())},
hx(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.R(a[q],b)
return s},
jD(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.hx(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.R(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
hp(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.f([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.a.j(a4,"T"+(r+q))
for(p=t.X,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.j(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.R(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.R(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.R(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.R(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.R(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
R(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.R(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.R(a.x,b)+">"
if(l===8){p=A.jM(a.x)
o=a.y
return o.length>0?p+("<"+A.hx(o,b)+">"):p}if(l===10)return A.jD(a,b)
if(l===11)return A.hp(a,b,null)
if(l===12)return A.hp(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.j(b,n)
return b[n]}return"?"},
jM(a){var s=A.hL(a)
if(s!=null)return s
return"minified:"+a},
j6(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
j5(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.eo(a,b,!1)
else if(typeof m=="number"){s=m
r=A.bJ(a,5,"#")
q=A.ep(s)
for(p=0;p<s;++p)q[p]=r
o=A.bI(a,b,q)
n[b]=o
return o}else return m},
j4(a,b){return A.hf(a.tR,b)},
j3(a,b){return A.hf(a.eT,b)},
eo(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.hd(a,null,b,!1)
r.set(b,s)
return s},
bK(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.hd(a,b,c,!0)
q.set(c,r)
return r},
he(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.fj(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
hd(a,b,c,d){return A.iV(A.iP(a,b,c,d))},
ao(a,b){b.a=A.jk
b.b=A.jl
return b},
bJ(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.a3(null,null)
s.w=b
s.as=c
r=A.ao(a,s)
a.eC.set(c,r)
return r},
hb(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.j1(a,b,r,c)
a.eC.set(r,s)
return s},
j1(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.aH(b))if(!(b===t.P||b===t.T))if(s!==6)r=s===7&&A.b6(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.a3(null,null)
q.w=6
q.x=b
q.as=c
return A.ao(a,q)},
ha(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.j_(a,b,r,c)
a.eC.set(r,s)
return s},
j_(a,b,c,d){var s,r
if(d){s=b.w
if(A.aH(b)||b===t.K)return b
else if(s===1)return A.bI(a,"a8",[b])
else if(b===t.P||b===t.T)return t.bc}r=new A.a3(null,null)
r.w=7
r.x=b
r.as=c
return A.ao(a,r)},
j2(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.a3(null,null)
s.w=13
s.x=b
s.as=q
r=A.ao(a,s)
a.eC.set(q,r)
return r},
bH(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
iZ(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
bI(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.bH(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.a3(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.ao(a,r)
a.eC.set(p,q)
return q},
fj(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.bH(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.a3(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.ao(a,o)
a.eC.set(q,n)
return n},
hc(a,b,c){var s,r,q="+"+(b+"("+A.bH(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.a3(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.ao(a,s)
a.eC.set(q,r)
return r},
h9(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.bH(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.bH(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.iZ(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.a3(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.ao(a,p)
a.eC.set(r,o)
return o},
fk(a,b,c,d){var s,r=b.as+("<"+A.bH(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.j0(a,b,c,r,d)
a.eC.set(r,s)
return s},
j0(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.ep(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.aE(a,b,r,0)
m=A.b1(a,c,r,0)
return A.fk(a,n,m,c!==m)}}l=new A.a3(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.ao(a,l)},
iP(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
iV(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.iR(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.h7(a,r,l,k,!1)
else if(q===46)r=A.h7(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.aC(a.u,a.e,k.pop()))
break
case 94:k.push(A.j2(a.u,k.pop()))
break
case 35:k.push(A.bJ(a.u,5,"#"))
break
case 64:k.push(A.bJ(a.u,2,"@"))
break
case 126:k.push(A.bJ(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.iT(a,k)
break
case 38:A.iS(a,k)
break
case 63:p=a.u
k.push(A.hb(p,A.aC(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.ha(p,A.aC(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.iQ(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.h8(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.iW(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-2)
break
case 43:n=l.indexOf("(",r)
k.push(l.substring(r,n))
k.push(-4)
k.push(a.p)
a.p=k.length
r=n+1
break
default:throw"Bad character "+q}}}m=k.pop()
return A.aC(a.u,a.e,m)},
iR(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
h7(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.j6(s,o.x)[p]
if(n==null)A.eS('No "'+p+'" in "'+A.iE(o)+'"')
d.push(A.bK(s,o,n))}else d.push(p)
return m},
iT(a,b){var s,r=a.u,q=A.h6(a,b),p=b.pop()
if(typeof p=="string")b.push(A.bI(r,p,q))
else{s=A.aC(r,a.e,p)
switch(s.w){case 11:b.push(A.fk(r,s,q,a.n))
break
default:b.push(A.fj(r,s,q))
break}}},
iQ(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.h6(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.aC(p,a.e,o)
q=new A.cv()
q.a=s
q.b=n
q.c=m
b.push(A.h9(p,r,q))
return
case-4:b.push(A.hc(p,b.pop(),s))
return
default:throw A.c(A.bT("Unexpected state under `()`: "+A.r(o)))}},
iS(a,b){var s=b.pop()
if(0===s){b.push(A.bJ(a.u,1,"0&"))
return}if(1===s){b.push(A.bJ(a.u,4,"1&"))
return}throw A.c(A.bT("Unexpected extended operation "+A.r(s)))},
h6(a,b){var s=b.splice(a.p)
A.h8(a.u,a.e,s)
a.p=b.pop()
return s},
aC(a,b,c){if(typeof c=="string")return A.bI(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.iU(a,b,c)}else return c},
h8(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.aC(a,b,c[s])},
iW(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.aC(a,b,c[s])},
iU(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.c(A.bT("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.c(A.bT("Bad index "+c+" for "+b.i(0)))},
k5(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.E(a,b,null,c,null)
r.set(c,s)}return s},
E(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.aH(d))return!0
s=b.w
if(s===4)return!0
if(A.aH(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.E(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.T){if(q===7)return A.E(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.E(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.E(a,b.x,c,d,e))return!1
return A.E(a,A.fd(a,b),c,d,e)}if(s===6)return A.E(a,p,c,d,e)&&A.E(a,b.x,c,d,e)
if(q===7){if(A.E(a,b,c,d.x,e))return!0
return A.E(a,b,c,A.fd(a,d),e)}if(q===6)return A.E(a,b,c,p,e)||A.E(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t.Z)return!0
o=s===10
if(o&&d===t.cY)return!0
if(q===12){if(b===t.g)return!0
if(s!==12)return!1
n=b.y
m=d.y
l=n.length
if(l!==m.length)return!1
c=c==null?n:n.concat(c)
e=e==null?m:m.concat(e)
for(k=0;k<l;++k){j=n[k]
i=m[k]
if(!A.E(a,j,c,i,e)||!A.E(a,i,e,j,c))return!1}return A.hq(a,b.x,c,d.x,e)}if(q===11){if(b===t.g)return!0
if(p)return!1
return A.hq(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.jr(a,b,c,d,e)}if(o&&q===10)return A.jw(a,b,c,d,e)
return!1},
hq(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.E(a3,a4.x,a5,a6.x,a7))return!1
s=a4.y
r=a6.y
q=s.a
p=r.a
o=q.length
n=p.length
if(o>n)return!1
m=n-o
l=s.b
k=r.b
j=l.length
i=k.length
if(o+j<n+i)return!1
for(h=0;h<o;++h){g=q[h]
if(!A.E(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.E(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.E(a3,k[h],a7,g,a5))return!1}f=s.c
e=r.c
d=f.length
c=e.length
for(b=0,a=0;a<c;a+=3){a0=e[a]
for(;;){if(b>=d)return!1
a1=f[b]
b+=3
if(a0<a1)return!1
a2=f[b-2]
if(a1<a0){if(a2)return!1
continue}g=e[a+1]
if(a2&&!g)return!1
g=f[b-1]
if(!A.E(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
jr(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.bK(a,b,r[o])
return A.hg(a,p,null,c,d.y,e)}return A.hg(a,b.y,null,c,d.y,e)},
hg(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.E(a,b[s],d,e[s],f))return!1
return!0},
jw(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.E(a,r[s],c,q[s],e))return!1
return!0},
b6(a){var s=a.w,r=!0
if(!(a===t.P||a===t.T))if(!A.aH(a))if(s!==6)r=s===7&&A.b6(a.x)
return r},
aH(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
hf(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
ep(a){return a>0?new Array(a):v.typeUniverse.sEA},
a3:function a3(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
cv:function cv(){this.c=this.b=this.a=null},
en:function en(a){this.a=a},
cu:function cu(){},
bG:function bG(a){this.a=a},
iI(){var s,r,q
if(self.scheduleImmediate!=null)return A.jP()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.bO(new A.e_(s),1)).observe(r,{childList:true})
return new A.dZ(s,r,q)}else if(self.setImmediate!=null)return A.jQ()
return A.jR()},
iJ(a){self.scheduleImmediate(A.bO(new A.e0(t.M.a(a)),0))},
iK(a){self.setImmediate(A.bO(new A.e1(t.M.a(a)),0))},
iL(a){t.M.a(a)
A.iY(0,a)},
iY(a,b){var s=new A.el()
s.ca(a,b)
return s},
ht(a){return new A.cr(new A.D($.x,a.h("D<0>")),a.h("cr<0>"))},
hm(a,b){a.$2(0,null)
b.b=!0
return b.a},
hj(a,b){A.jb(a,b)},
hl(a,b){b.b0(a)},
hk(a,b){b.b1(A.a6(a),A.b4(a))},
jb(a,b){var s,r,q=new A.er(b),p=new A.es(b)
if(a instanceof A.D)a.bG(q,p,t.z)
else{s=t.z
if(a instanceof A.D)a.c3(q,p,s)
else{r=new A.D($.x,t._)
r.a=8
r.c=a
r.bG(q,p,s)}}},
hz(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.x
return r.bu(r,t.aS.a(new A.ew(s)),t.H,t.S,t.z)},
cC(a){var s
if(t.C.b(a)){s=a.gaj()
if(s!=null)return s}return B.t},
jn(a,b){var s=$.x
if(s===B.m)return null
s.cn(s,a,b)
return null},
jo(a,b){if($.x!==B.m)A.jn(a,b)
if(b==null)if(t.C.b(a)){b=a.gaj()
if(b==null){A.fY(a,B.t)
b=B.t}}else b=B.t
else if(t.C.b(a))A.fY(a,b)
return new A.U(a,b)},
ff(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t._;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.iG()
b.aL(new A.U(new A.a1(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.bs(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.ar()
b.am(n.a)
A.aW(b,p)
return}b.a^=2
o=b.b
o.ad(o,new A.e7(n,b))},
aW(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.n,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.bm(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.aW(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.x
if(h!==i)$.x=i
else h=null
d=d.c
if((d&15)===8)new A.eb(q,e,n).$0()
else if(o){if((d&1)!==0)new A.ea(q,j).$0()}else if((d&2)!==0)new A.e9(e,q).$0()
if(h!=null)$.x=h
d=q.c
if(d instanceof A.D){p=q.a.$ti
p=p.h("a8<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.au(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.ff(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.au(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
hw(a,b){var s=t.Q
if(s.b(a))return b.bu(b,s.a(a),t.z,t.K,t.l)
s=t.v
if(s.b(a))return b.bv(b,s.a(a),t.z,t.K)
throw A.c(A.bR(a,"onError",u.c))},
jB(){var s,r
for(s=$.b0;s!=null;s=$.b0){$.bN=null
r=s.b
$.b0=r
if(r==null)$.bM=null
s.a.$0()}},
jJ(){$.fm=!0
try{A.jB()}finally{$.bN=null
$.fm=!1
if($.b0!=null)$.fE().$1(A.hB())}},
hy(a){var s=new A.cs(a),r=$.bM
if(r==null){$.b0=$.bM=s
if(!$.fm)$.fE().$1(A.hB())}else $.bM=r.b=s},
jG(a){var s,r,q,p=$.b0
if(p==null){A.hy(a)
$.bN=$.bM
return}s=new A.cs(a)
r=$.bN
if(r==null){s.b=p
$.b0=$.bN=s}else{q=r.b
s.b=q
$.bN=r.b=s
if(q==null)$.bM=s}},
ko(a,b){A.fq(a,"stream",t.K)
return new A.cz(b.h("cz<0>"))},
jE(a,b){A.jG(new A.ev(a,b))},
jF(a,b){if(B.m!==a)b=a.cR(b,t.H)
A.hy(b)},
e_:function e_(a){this.a=a},
dZ:function dZ(a,b,c){this.a=a
this.b=b
this.c=c},
e0:function e0(a){this.a=a},
e1:function e1(a){this.a=a},
el:function el(){},
em:function em(a,b){this.a=a
this.b=b},
cr:function cr(a,b){this.a=a
this.b=!1
this.$ti=b},
er:function er(a){this.a=a},
es:function es(a){this.a=a},
ew:function ew(a){this.a=a},
U:function U(a,b){this.a=a
this.b=b},
ct:function ct(){},
bw:function bw(a,b){this.a=a
this.$ti=b},
af:function af(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
D:function D(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
e4:function e4(a,b){this.a=a
this.b=b},
e8:function e8(a,b){this.a=a
this.b=b},
e7:function e7(a,b){this.a=a
this.b=b},
e6:function e6(a,b){this.a=a
this.b=b},
e5:function e5(a,b){this.a=a
this.b=b},
eb:function eb(a,b,c){this.a=a
this.b=b
this.c=c},
ec:function ec(a,b){this.a=a
this.b=b},
ed:function ed(a){this.a=a},
ea:function ea(a,b){this.a=a
this.b=b},
e9:function e9(a,b){this.a=a
this.b=b},
cs:function cs(a){this.a=a
this.b=null},
cz:function cz(a){this.$ti=a},
dX:function dX(){},
dY:function dY(a,b,c){this.a=a
this.b=b
this.c=c},
ev:function ev(a,b){this.a=a
this.b=b},
h5(a,b){var s=a[b]
return s===a?null:s},
fh(a,b,c){if(c==null)a[b]=a
else a[b]=c},
fg(){var s=Object.create(null)
A.fh(s,"<non-identifier-key>",s)
delete s["<non-identifier-key>"]
return s},
f6(a,b,c){return b.h("@<0>").k(c).h("fT<1,2>").a(A.jX(a,new A.at(b.h("@<0>").k(c).h("at<1,2>"))))},
ik(a,b){return new A.at(a.h("@<0>").k(b).h("at<1,2>"))},
il(a){return new A.aA(a.h("aA<0>"))},
f7(a){return new A.aA(a.h("aA<0>"))},
fi(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
iO(a,b,c){var s=new A.aB(a,b,c.h("aB<0>"))
s.c=a.e
return s},
fU(a,b){var s,r,q=A.il(b)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.T)(a),++r)q.j(0,b.a(a[r]))
return q},
fV(a){var s,r
if(A.fx(a))return"{...}"
s=new A.aU("")
try{r={}
B.a.j($.S,a)
s.a+="{"
r.a=!0
a.a9(0,new A.cR(r,s))
s.a+="}"}finally{if(0>=$.S.length)return A.j($.S,-1)
$.S.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
bx:function bx(){},
aX:function aX(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
by:function by(a,b){this.a=a
this.$ti=b},
bz:function bz(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aA:function aA(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
cy:function cy(a){this.a=a
this.b=null},
aB:function aB(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
v:function v(){},
A:function A(){},
cR:function cR(a,b){this.a=a
this.b=b},
aT:function aT(){},
bE:function bE(){},
jC(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.a6(r)
q=A.f2(String(s),null)
throw A.c(q)}q=A.et(p)
return q},
et(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.cw(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.et(a[s])
return a},
fR(a,b,c){return new A.bg(a,b)},
je(a){return a.c4()},
iM(a,b){return new A.ef(a,[],A.jT())},
iN(a,b,c){var s,r=new A.aU(""),q=A.iM(r,b)
q.aI(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
cw:function cw(a,b){this.a=a
this.b=b
this.c=null},
cx:function cx(a){this.a=a},
bW:function bW(){},
bY:function bY(){},
bg:function bg(a,b){this.a=a
this.b=b},
c8:function c8(a,b){this.a=a
this.b=b},
cL:function cL(){},
cN:function cN(a){this.b=a},
cM:function cM(a){this.a=a},
eg:function eg(){},
eh:function eh(a,b){this.a=a
this.b=b},
ef:function ef(a,b,c){this.c=a
this.a=b
this.b=c},
fw(a){var s=A.fb(a,null)
if(s!=null)return s
throw A.c(A.f2(a,null))},
ia(a,b){a=A.G(a,new Error())
if(a==null)a=A.bL(a)
a.stack=b.i(0)
throw a},
aw(a,b,c,d){var s,r=c?J.ie(a,d):J.id(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
im(a,b,c){var s,r=A.f([],c.h("n<0>"))
for(s=J.bP(a);s.m();)B.a.j(r,c.a(s.gn()))
r.$flags=1
return r},
bi(a,b){var s,r
if(Array.isArray(a))return A.f(a.slice(0),b.h("n<0>"))
s=A.f([],b.h("n<0>"))
for(r=J.bP(a);r.m();)B.a.j(s,r.gn())
return s},
f8(a,b){var s=A.im(a,!1,b)
s.$flags=3
return s},
dG(a){return new A.c6(a,A.fQ(a,!1,!0,!1,!1,""))},
h0(a,b,c){var s=J.bP(b)
if(!s.m())return a
if(c.length===0){do a+=A.r(s.gn())
while(s.m())}else{a+=A.r(s.gn())
while(s.m())a=a+c+A.r(s.gn())}return a},
iG(){return A.b4(new Error())},
i9(a){var s=Math.abs(a),r=a<0?"-":""
if(s>=1000)return""+a
if(s>=100)return r+"0"+s
if(s>=10)return r+"00"+s
return r+"000"+s},
fL(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
c_(a){if(a>=10)return""+a
return"0"+a},
c0(a){if(typeof a=="number"||A.eu(a)||a==null)return J.bQ(a)
if(typeof a=="string")return JSON.stringify(a)
return A.fX(a)},
ib(a,b){A.fq(a,"error",t.K)
A.fq(b,"stackTrace",t.l)
A.ia(a,b)},
bT(a){return new A.bS(a)},
aJ(a,b){return new A.a1(!1,null,b,a)},
bR(a,b,c){return new A.a1(!0,a,b,c)},
fc(a,b){return new A.br(null,null,!0,a,b,"Value not in range")},
aS(a,b,c,d,e){return new A.br(b,c,!0,a,d,"Invalid value")},
iC(a,b,c){if(0>a||a>c)throw A.c(A.aS(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.c(A.aS(b,a,c,"end",null))
return b}return c},
iB(a,b){if(a<0)throw A.c(A.aS(a,0,null,b,null))
return a},
fM(a,b,c,d){return new A.c1(b,!0,a,d,"Index out of range")},
fe(a){return new A.bv(a)},
h3(a){return new A.cp(a)},
h_(a){return new A.bu(a)},
O(a){return new A.bX(a)},
f2(a,b){return new A.ba(a,b)},
ic(a,b,c){var s,r
if(A.fx(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.f([],t.s)
B.a.j($.S,a)
try{A.jA(a,s)}finally{if(0>=$.S.length)return A.j($.S,-1)
$.S.pop()}r=A.h0(b,t.R.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
f3(a,b,c){var s,r
if(A.fx(a))return b+"..."+c
s=new A.aU(b)
B.a.j($.S,a)
try{r=s
r.a=A.h0(r.a,a,", ")}finally{if(0>=$.S.length)return A.j($.S,-1)
$.S.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
jA(a,b){var s,r,q,p,o,n,m,l=a.gv(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.m())return
s=A.r(l.gn())
B.a.j(b,s)
k+=s.length+2;++j}if(!l.m()){if(j<=5)return
if(0>=b.length)return A.j(b,-1)
r=b.pop()
if(0>=b.length)return A.j(b,-1)
q=b.pop()}else{p=l.gn();++j
if(!l.m()){if(j<=4){B.a.j(b,A.r(p))
return}r=A.r(p)
if(0>=b.length)return A.j(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gn();++j
for(;l.m();p=o,o=n){n=l.gn();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.j(b,-1)
k-=b.pop().length+2;--j}B.a.j(b,"...")
return}}q=A.r(p)
r=A.r(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.j(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.a.j(b,m)
B.a.j(b,q)
B.a.j(b,r)},
f9(a,b,c,d){var s
if(B.j===c){s=B.b.gq(a)
b=J.a0(b)
return A.dM(A.ac(A.ac($.cB(),s),b))}if(B.j===d){s=B.b.gq(a)
b=J.a0(b)
c=J.a0(c)
return A.dM(A.ac(A.ac(A.ac($.cB(),s),b),c))}s=B.b.gq(a)
b=J.a0(b)
c=J.a0(c)
d=J.a0(d)
d=A.dM(A.ac(A.ac(A.ac(A.ac($.cB(),s),b),c),d))
return d},
iq(a){var s,r,q=$.cB()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.T)(a),++r)q=A.ac(q,J.a0(a[r]))
return A.dM(q)},
bZ:function bZ(a,b,c){this.a=a
this.b=b
this.c=c},
e2:function e2(){},
w:function w(){},
bS:function bS(a){this.a=a},
ad:function ad(){},
a1:function a1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
br:function br(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
c1:function c1(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
bv:function bv(a){this.a=a},
cp:function cp(a){this.a=a},
bu:function bu(a){this.a=a},
bX:function bX(a){this.a=a},
bt:function bt(){},
e3:function e3(a){this.a=a},
ba:function ba(a,b){this.a=a
this.b=b},
e:function e(){},
B:function B(){},
i:function i(){},
cA:function cA(){},
aU:function aU(a){this.a=a},
dD:function dD(a){this.a=a},
aD(a){var s
if(typeof a=="function")throw A.c(A.aJ("Attempting to rewrap a JS function.",null))
s=function(b,c){return function(){return b(c)}}(A.jc,a)
s[$.eY()]=a
return s},
Y(a){var s
if(typeof a=="function")throw A.c(A.aJ("Attempting to rewrap a JS function.",null))
s=function(b,c){return function(d){return b(c,d,arguments.length)}}(A.jd,a)
s[$.eY()]=a
return s},
jc(a){return t.Z.a(a).$0()},
jd(a,b,c){t.Z.a(a)
if(A.o(c)>=1)return a.$1(b)
return a.$0()},
hv(a){return a==null||A.eu(a)||typeof a=="number"||typeof a=="string"||t.G.b(a)||t.bX.b(a)||t.ca.b(a)||t.W.b(a)||t.c0.b(a)||t.k.b(a)||t.bk.b(a)||t.D.b(a)||t.q.b(a)||t.J.b(a)||t.Y.b(a)},
k6(a){if(A.hv(a))return a
return new A.eF(new A.aX(t.A)).$1(a)},
eO(a,b){var s=new A.D($.x,b.h("D<0>")),r=new A.bw(s,b.h("bw<0>"))
a.then(A.bO(new A.eP(r,b),1),A.bO(new A.eQ(r),1))
return s},
hu(a){return a==null||typeof a==="boolean"||typeof a==="number"||typeof a==="string"||a instanceof Int8Array||a instanceof Uint8Array||a instanceof Uint8ClampedArray||a instanceof Int16Array||a instanceof Uint16Array||a instanceof Int32Array||a instanceof Uint32Array||a instanceof Float32Array||a instanceof Float64Array||a instanceof ArrayBuffer||a instanceof DataView},
hD(a){if(A.hu(a))return a
return new A.ex(new A.aX(t.A)).$1(a)},
eF:function eF(a){this.a=a},
eP:function eP(a,b){this.a=a
this.b=b},
eQ:function eQ(a){this.a=a},
ex:function ex(a){this.a=a},
ej:function ej(){this.b=this.a=0},
am(a,b){var s=A.fa(a),r=b.a,q=b.b,p=A.bi(b.c,t.L)
return new A.ab(s,r,q,p,b.d,b.e,b.f)},
ir(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=null
if(!(a instanceof A.A))return g
s=a.p(0,"name")
r=a.p(0,"bpm")
q=a.p(0,"meter")
if(typeof s!="string"||B.d.ab(s).length===0)return g
if(typeof r!="number"||typeof q!="string")return g
p=A.bl(q)
if(p==null)return g
o=a.p(0,"levels")
if(t.j.b(o)){n=A.f([],t.a)
for(m=o.length,l=0;l<o.length;o.length===m||(0,A.T)(o),++l)n.push(A.ij(A.r(o[l])))
k=n}else k=p.a4()
if(k.length!==p.a)k=p.a4()
j=a.p(0,"swing")
n=A.fa(s)
m=B.b.u(B.f.D(r),20,300)
i=A.h1(A.r(a.p(0,"sub")))
h=typeof j=="number"?B.b.u(B.f.D(j),50,75):50
return new A.ab(n,m,p,k,i,h,J.a7(a.p(0,"dotted"),!0)&&p.gX())},
fa(a){var s=B.d.ab(a),r=A.dG("\\s+"),q=A.hK(s,r," ")
return q.length>40?B.d.Z(q,0,40):q},
a5(a){var s,r,q=A.f([],t.x)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.T)(a),++r)q.push(a[r].c4())
return B.r.bR(q,null)},
hE(a){var s,r,q,p,o,n,m
if(a==null||a.length===0)return A.f([],t.e)
s=null
try{s=B.r.bQ(a,null)}catch(r){if(A.a6(r) instanceof A.ba)return A.f([],t.e)
else throw r}if(!t.j.b(s))return A.f([],t.e)
q=A.f([],t.e)
for(p=s,o=p.length,n=0;n<p.length;p.length===o||(0,A.T)(p),++n){m=A.ir(p[n])
if(m!=null)q.push(m)}return q},
kg(a,b){var s,r,q,p,o=A.f([b],t.e)
for(s=a.length,r=b.a,q=0;q<a.length;a.length===s||(0,A.T)(a),++q){p=a[q]
if(p.a.toLowerCase()!==r.toLowerCase())o.push(p)}return o},
ab:function ab(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
H:function H(a,b){this.a=a
this.b=b},
ax:function ax(a,b,c){this.c=a
this.a=b
this.b=c},
l:function l(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
fA(a){return B.a.b4($.fF(),new A.eH(a),new A.eI())},
fC(a){return B.a.d1($.fF(),new A.eM(a),new A.eN())},
ij(a){return B.a.b4(B.z,new A.cO(a),new A.cP())},
h1(a){return B.a.b4(B.J,new A.dK(a),new A.dL())},
al(a,b,c){var s=c==null?A.ip(a,b):c
s=new A.bk(a,b,A.f8(s,t.S))
s.c8(a,b,c)
return s},
ip(a,b){var s
if(b<8||a<5)return A.aw(a,1,!1,t.S)
if(B.b.ac(a,3)===0)return A.aw(B.b.G(a,3),3,!1,t.S)
if((a&1)===1){s=t.S
s=A.bi(A.aw(B.b.G(a-3,2),2,!1,s),s)
s.push(3)
return s}return A.aw(B.b.G(a,2),2,!1,t.S)},
bl(a){var s,r,q,p,o,n,m,l,k,j,i=A.dG("^\\s*(\\d+)\\s*/\\s*(\\d+)\\s*(?::\\s*([\\d+\\s]+))?$").cW(a)
if(i==null)return null
p=i.b
if(1>=p.length)return A.j(p,1)
o=p[1]
o.toString
s=A.fw(o)
if(2>=p.length)return A.j(p,2)
o=p[2]
o.toString
r=A.fw(o)
q=null
if(3>=p.length)return A.j(p,3)
n=p[3]
if(n!=null){p=A.f([],t.t)
for(o=n.split("+"),m=o.length,l=0;l<m;++l){k=A.fb(B.d.ab(o[l]),null)
if(k!=null)p.push(k)}q=p}try{p=A.al(s,r,q)
return p}catch(j){if(A.a6(j) instanceof A.a1)return null
else throw j}},
iF(){return new A.dJ()},
fo(a){var s,r=0
for(;;){s=r+1
if(!(s<10&&a>=B.h[s].a[0]))break
r=s}return r},
eH:function eH(a){this.a=a},
eI:function eI(){},
eM:function eM(a){this.a=a},
eN:function eN(){},
Q:function Q(a,b,c){this.c=a
this.a=b
this.b=c},
cO:function cO(a){this.a=a},
cP:function cP(){},
ay:function ay(a,b){this.a=a
this.b=b},
J:function J(a,b,c,d){var _=this
_.c=a
_.d=b
_.a=c
_.b=d},
dK:function dK(a){this.a=a},
dL:function dL(){},
bk:function bk(a,b,c){this.a=a
this.b=b
this.c=c},
cS:function cS(){},
cT:function cT(){},
cW:function cW(){},
cX:function cX(){},
cU:function cU(){},
cV:function cV(){},
cG:function cG(a,b,c){var _=this
_.a=96
_.b=a
_.c=b
_.d=c
_.e=50
_.f=!1},
dJ:function dJ(){var _=this
_.a=!1
_.c=_.b=4
_.d=140},
cF:function cF(){this.a=!1
this.c=this.b=2},
b8:function b8(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
dI:function dI(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.Q=_.z=_.y=_.x=_.w=_.r=_.f=_.e=0},
dN:function dN(a){this.c=a},
d(a,b){var s=A.X(A.b(v.G.document).getElementById(a))
s.toString
return b.a(s)},
y(a,b,c){var s=A.b(A.b(v.G.document).createElement(a))
if(b!=null)s.className=b
if(c!=null)s.textContent=c
return s},
q(a,b,c){return a.addEventListener(b,A.Y(new A.eL(c)))},
hH(a,b){return A.ai(v.G,"addEventListener",a,A.Y(new A.eK(b)),t.X)},
fy(a){var s,r,q,p,o=null
try{s=A.X(v.G.localStorage)
q=s
r=q==null?o:A.ai(q,"getItem",a,o,t.X)
q=r!=null&&typeof r==="string"?A.t(r):o
return q}catch(p){return o}},
a_(a,b){var s,r,q
try{s=A.X(v.G.localStorage)
r=s
if(r!=null)A.ai(r,"setItem",a,b,t.X)}catch(q){}},
fB(){var s=A.b(v.G.navigator).audioSession
if(t.m.b(s))s.type="playback"},
kh(a){var s
try{A.C(A.b(v.G.navigator).vibrate(a))}catch(s){}},
kc(){var s,r,q,p,o,n=A.b(v.G.navigator).serviceWorker,m=t.m
if(!m.b(n))return
try{s=A.ai(A.b(n),"register","sw.js",null,m)
m=A.eO(s,t.X)
r=new A.eR()
q=m.$ti
p=$.x
if(p!==B.m)r=A.hw(r,p)
m.ak(new A.af(new A.D(p,q),2,null,r,q.h("af<1,1>")))}catch(o){}},
kj(){var s=v.G,r=A.X(A.b(s.document).getElementById("themeToggle")),q=A.b(A.b(s.document).documentElement)
if(r==null)return
s=new A.eX(q,r)
A.q(r,"click",new A.eW(q,s))
s.$0()},
ki(){var s,r,q,p={},o=v.G,n=A.X(A.b(o.document).getElementById("installApp")),m=A.X(A.b(o.document).getElementById("ios-install-tip")),l=A.b(o.navigator)
if(A.C(A.b(o.matchMedia("(display-mode: standalone)")).matches)||J.a7(A.hD(l.standalone),!0))return
p.a=null
if(n!=null){A.ai(o,"addEventListener","beforeinstallprompt",A.Y(new A.eT(p,n)),t.X)
A.q(n,"click",new A.eU(p,n))
A.hH("appinstalled",new A.eV(n))}s=A.t(l.userAgent)
p=A.hh(l.maxTouchPoints)
r=p==null?null:A.o(p)
if(r==null)r=0
p=A.dG("iPhone|iPad|iPod")
if(!p.b.test(s))q=B.d.U(s,"Macintosh")&&r>1
else q=!0
if(m!=null&&q)m.hidden=!1},
eL:function eL(a){this.a=a},
eK:function eK(a){this.a=a},
dU:function dU(){this.a=null
this.b=!1},
dV:function dV(a){this.a=a},
eR:function eR(){},
eX:function eX(a,b){this.a=a
this.b=b},
eW:function eW(a,b){this.a=a
this.b=b},
eT:function eT(a,b){this.a=a
this.b=b},
eU:function eU(a,b){this.a=a
this.b=b},
eV:function eV(a){this.a=a},
k8(){var s,r,q,p,o
A.kj()
A.ki()
A.kc()
s=v.G
r=A.X(A.b(s.document).getElementById("metro"))
if(r==null)return
if(!("AudioContext" in s)){s=A.X(A.b(s.document).getElementById("no-audio"))
if(s!=null)s.hidden=!1
return}s=A.al(4,4,null)
q=A.al(4,4,null)
q=q.a4()
p=t.m
o=new A.ca(new A.cG(s,q,B.c),A.iF(),new A.cF(),A.d("bpm",p),A.d("bpm-range",p),A.d("tempo-unit",p),A.d("tempo-word",p),A.d("start",p),A.d("transport",p),A.d("q-start",p),A.d("q-bpm",p),A.d("flash",p),A.d("position",p),A.d("grid",p),A.d("meter-beats",p),A.d("meter-unit",p),A.d("meter-groups",p),A.d("groups-row",p),A.d("meter-quick",p),A.d("dotted-row",p),A.d("dotted",p),A.d("sub",p),A.d("swing-row",p),A.d("swing",p),A.d("swing-out",p),A.d("sound",p),A.d("volume",p),A.d("sub-volume",p),A.d("vibrate-row",p),A.d("vibrate",p),A.d("big-flash",p),A.d("count-in",p),A.d("tempo-range",p),A.d("tempo-meaning",p),A.d("bpm-prev",p),A.d("bpm-next",p),A.d("status",p),A.d("my-presets",p),A.d("presets-empty",p),A.d("preset-undo",p),A.d("preset-undo-text",p),A.d("preset-undo-btn",p),A.d("speed-progress",p),A.d("starter-presets",p),A.d("preset-name",p),A.f([],t.h),A.f([],t.O),A.f([],t.d),new A.dN(A.f([],t.w)),new A.dU(),A.f([],t.e))
o.de()
r.hidden=!1
o.b9()},
hn(a){var s,r=A.b(a.children),q=A.o(A.M(r.length)),p=A.f([],t.O)
for(s=0;s<q;++s)p.push(A.b(A.fO(r,"item",s,null,null,null)))
return p},
k0(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=A.al(a,b,A.aw(a,1,!1,t.S))
if(b<8||a<4)return A.f([A.al(a,b,null)],t.c)
s=A.f7(t.N)
r=t.t
new A.eA(s).$2(a,A.f([],r))
q=A.al(a,b,null)
p=A.f([q],t.c)
for(o=A.iO(s,s.r,s.$ti.c),n=q.c,m=o.$ti.c;o.m();){l=o.d
if(l==null)l=m.a(l)
if(l!==B.a.L(n,"+")){k=A.f([],r)
for(l=l.split("+"),j=l.length,i=0;i<j;++i)k.push(A.fw(l[i]))
p.push(A.al(a,b,k))}}p.push(h)
return p},
ca:function ca(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1){var _=this
_.a=a
_.b=b
_.c=c
_.d=$
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.y=i
_.z=j
_.Q=k
_.as=l
_.at=m
_.ax=n
_.ay=o
_.ch=p
_.CW=q
_.cx=r
_.cy=s
_.db=a0
_.dx=a1
_.dy=a2
_.fr=a3
_.fx=a4
_.fy=a5
_.go=a6
_.id=a7
_.k1=a8
_.k2=a9
_.k3=b0
_.k4=b1
_.ok=b2
_.p1=b3
_.p2=b4
_.p3=b5
_.p4=b6
_.R8=b7
_.RG=b8
_.rx=b9
_.ry=c0
_.to=c1
_.x1=c2
_.x2=c3
_.xr=c4
_.y1=c5
_.y2="wood"
_.W=0.8
_.ae=0.6
_.ag=_.af=!1
_.O=0
_.bS=_.P=_.J=null
_.H=!1
_.aA=0
_.bT=_.ai=_.aB=_.ah=null
_.a6=c6
_.aC=c7
_.bU=c8
_.aD=null
_.bV=-1
_.cV=c9
_.bX=_.bW=null
_.a7=d0
_.F=d1
_.aE=_.b2=null
_.b3=_.a8=$},
dk:function dk(a){this.a=a},
dl:function dl(a){this.a=a},
dm:function dm(a){this.a=a},
dv:function dv(a){this.a=a},
dw:function dw(a){this.a=a},
dx:function dx(a){this.a=a},
dy:function dy(a){this.a=a},
dz:function dz(a){this.a=a},
dA:function dA(a){this.a=a},
dB:function dB(a){this.a=a},
dC:function dC(a){this.a=a},
dn:function dn(a){this.a=a},
dp:function dp(a){this.a=a},
dq:function dq(a){this.a=a},
dr:function dr(a){this.a=a},
ds:function ds(a){this.a=a},
dt:function dt(a){this.a=a},
du:function du(a){this.a=a},
d_:function d_(a,b){this.a=a
this.b=b},
d8:function d8(a){this.a=a},
d3:function d3(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
d2:function d2(a,b,c){this.a=a
this.b=b
this.c=c},
d1:function d1(a,b,c){this.a=a
this.b=b
this.c=c},
d4:function d4(a){this.a=a},
d5:function d5(){},
d6:function d6(){},
d7:function d7(a,b){this.a=a
this.b=b},
dg:function dg(a){this.a=a},
de:function de(){},
cY:function cY(){},
cZ:function cZ(a,b){this.a=a
this.b=b},
dj:function dj(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
di:function di(a){this.a=a},
dc:function dc(a){this.a=a},
d0:function d0(a){this.a=a},
df:function df(a){this.a=a},
da:function da(a,b){this.a=a
this.b=b},
db:function db(a,b){this.a=a
this.b=b},
dh:function dh(a){this.a=a},
d9:function d9(a){this.a=a},
dd:function dd(a,b){this.a=a
this.b=b},
eA:function eA(a){this.a=a},
hL(a){return v.mangledGlobalNames[a]},
ke(a){throw A.G(A.fS(a),new Error())},
fD(){throw A.G(A.fS(""),new Error())},
fO(a,b,c,d,e,f){var s
if(c==null)return a[b]()
else if(d==null)return a[b](c)
else{s=a[b](c,d)
return s}},
ai(a,b,c,d,e){return e.a(A.fO(a,b,c,d,null,null))}},B={}
var w=[A,J,B]
var $={}
A.f4.prototype={}
J.c2.prototype={
M(a,b){return a===b},
gq(a){return A.ck(a)},
i(a){return"Instance of '"+A.cl(a)+"'"},
gt(a){return A.aF(A.fl(this))}}
J.c4.prototype={
i(a){return String(a)},
gq(a){return a?519018:218159},
gt(a){return A.aF(t.y)},
$ip:1,
$iF:1}
J.bc.prototype={
M(a,b){return null==b},
i(a){return"null"},
gq(a){return 0},
$ip:1}
J.be.prototype={$iu:1}
J.ak.prototype={
gq(a){return 0},
i(a){return String(a)}}
J.cj.prototype={}
J.aV.prototype={}
J.aj.prototype={
i(a){var s=a[$.hN()]
if(s==null)s=a[$.eY()]
if(s==null)return this.c7(a)
return"JavaScript function for "+J.bQ(s)},
$ias:1}
J.bd.prototype={
gq(a){return 0},
i(a){return String(a)}}
J.bf.prototype={
gq(a){return 0},
i(a){return String(a)}}
J.n.prototype={
j(a,b){A.K(a).c.a(b)
a.$flags&1&&A.b7(a,29)
a.push(b)},
aH(a,b){a.$flags&1&&A.b7(a,"removeAt",1)
if(b<0||b>=a.length)throw A.c(A.fc(b,null))
return a.splice(b,1)[0]},
bK(a,b){var s
A.K(a).h("e<1>").a(b)
a.$flags&1&&A.b7(a,"addAll",2)
if(Array.isArray(b)){this.cc(a,b)
return}for(s=J.bP(b);s.m();)a.push(s.gn())},
cc(a,b){var s,r
t.p.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.c(A.O(a))
for(r=0;r<s;++r)a.push(b[r])},
T(a){a.$flags&1&&A.b7(a,"clear","clear")
a.length=0},
aa(a,b,c){var s=A.K(a)
return new A.aa(a,s.k(c).h("1(2)").a(b),s.h("@<1>").k(c).h("aa<1,2>"))},
L(a,b){var s,r=A.aw(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.A(r,s,A.r(a[s]))
return r.join(b)},
cX(a,b,c,d){var s,r,q
d.a(b)
A.K(a).k(d).h("1(1,2)").a(c)
s=a.length
for(r=b,q=0;q<s;++q){r=c.$2(r,a[q])
if(a.length!==s)throw A.c(A.O(a))}return r},
b4(a,b,c){var s,r,q,p=A.K(a)
p.h("F(1)").a(b)
p.h("1()?").a(c)
s=a.length
for(r=0;r<s;++r){q=a[r]
if(b.$1(q))return q
if(a.length!==s)throw A.c(A.O(a))}p=c.$0()
return p},
d1(a,b,c){var s,r,q,p=A.K(a)
p.h("F(1)").a(b)
p.h("1()?").a(c)
s=a.length
for(r=s-1;r>=0;--r){q=a[r]
if(b.$1(q))return q
if(s!==a.length)throw A.c(A.O(a))}p=c.$0()
return p},
V(a,b){if(!(b>=0&&b<a.length))return A.j(a,b)
return a[b]},
gaF(a){if(a.length>0)return a[0]
throw A.c(A.fN())},
gc0(a){var s=a.length
if(s>0)return a[s-1]
throw A.c(A.fN())},
bL(a,b){var s,r
A.K(a).h("F(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.c(A.O(a))}return!1},
a5(a,b){var s,r
A.K(a).h("F(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.c(A.O(a))}return!0},
U(a,b){var s
for(s=0;s<a.length;++s)if(J.a7(a[s],b))return!0
return!1},
gc_(a){return a.length!==0},
i(a){return A.f3(a,"[","]")},
gv(a){return new J.aq(a,a.length,A.K(a).h("aq<1>"))},
gq(a){return A.ck(a)},
gl(a){return a.length},
A(a,b,c){A.K(a).c.a(c)
a.$flags&2&&A.b7(a)
if(!(b>=0&&b<a.length))throw A.c(A.hF(a,b))
a[b]=c},
d_(a,b){var s
A.K(a).h("F(1)").a(b)
if(0>=a.length)return-1
for(s=0;s<a.length;++s)if(b.$1(a[s]))return s
return-1},
$ih:1,
$ie:1,
$im:1}
J.c3.prototype={
da(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.cl(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.cK.prototype={}
J.aq.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.T(q)
throw A.c(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iV:1}
J.aL.prototype={
b_(a,b){var s
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=B.b.gaG(b)
if(this.gaG(a)===s)return 0
if(this.gaG(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gaG(a){return a===0?1/a<0:a<0},
D(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.c(A.fe(""+a+".round()"))},
u(a,b,c){if(B.b.b_(b,c)>0)throw A.c(A.jO(b))
if(this.b_(a,b)<0)return b
if(this.b_(a,c)>0)return c
return a},
d7(a,b){var s
if(b>20)throw A.c(A.aS(b,0,20,"fractionDigits",null))
s=a.toFixed(b)
if(a===0&&this.gaG(a))return"-"+s
return s},
i(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gq(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
ac(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
if(b<0)return s-b
else return s+b},
bc(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.bF(a,b)},
G(a,b){return(a|0)===a?a/b|0:this.bF(a,b)},
bF(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.c(A.fe("Result of truncating division is "+A.r(s)+": "+A.r(a)+" ~/ "+b))},
bD(a,b){var s
if(a>0)s=this.cH(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
cH(a,b){return b>31?0:a>>>b},
gt(a){return A.aF(t.o)},
$ik:1,
$iaI:1}
J.bb.prototype={
gt(a){return A.aF(t.S)},
$ip:1,
$ia:1}
J.c5.prototype={
gt(a){return A.aF(t.i)},
$ip:1}
J.aM.prototype={
Z(a,b,c){return a.substring(b,A.iC(b,c,a.length))},
ab(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.j(p,0)
if(p.charCodeAt(0)===133){s=J.ih(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.j(p,r)
q=p.charCodeAt(r)===133?J.ii(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
U(a,b){return A.kd(a,b,0)},
i(a){return a},
gq(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gt(a){return A.aF(t.N)},
gl(a){return a.length},
$ip:1,
$idF:1,
$iz:1}
A.c9.prototype={
i(a){return"LateInitializationError: "+this.a}}
A.dH.prototype={}
A.h.prototype={}
A.a2.prototype={
gv(a){var s=this
return new A.av(s,s.gl(s),A.Z(s).h("av<a2.E>"))},
gR(a){return this.gl(this)===0},
aa(a,b,c){var s=A.Z(this)
return new A.aa(this,s.k(c).h("1(a2.E)").a(b),s.h("@<a2.E>").k(c).h("aa<1,2>"))}}
A.av.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s,r=this,q=r.a,p=J.fs(q),o=p.gl(q)
if(r.b!==o)throw A.c(A.O(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.V(q,s);++r.c
return!0},
$iV:1}
A.a9.prototype={
gv(a){var s=this.a
return new A.bj(s.gv(s),this.b,A.Z(this).h("bj<1,2>"))},
gl(a){var s=this.a
return s.gl(s)}}
A.ar.prototype={$ih:1}
A.bj.prototype={
m(){var s=this,r=s.b
if(r.m()){s.a=s.c.$1(r.gn())
return!0}s.a=null
return!1},
gn(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iV:1}
A.aa.prototype={
gl(a){return J.f_(this.a)},
V(a,b){return this.b.$1(J.hZ(this.a,b))}}
A.dW.prototype={
gv(a){return new A.az(J.bP(this.a),this.b,this.$ti.h("az<1>"))},
aa(a,b,c){var s=this.$ti
return new A.a9(this,s.k(c).h("1(2)").a(b),s.h("@<1>").k(c).h("a9<1,2>"))}}
A.az.prototype={
m(){var s,r
for(s=this.a,r=this.b;s.m();)if(r.$1(s.gn()))return!0
return!1},
gn(){return this.a.gn()},
$iV:1}
A.L.prototype={}
A.b_.prototype={$r:"+(1,2)",$s:1}
A.N.prototype={$r:"+(1,2,3,4)",$s:2}
A.bs.prototype={}
A.dO.prototype={
K(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
if(p==null)return null
s=Object.create(null)
r=q.b
if(r!==-1)s.arguments=p[r+1]
r=q.c
if(r!==-1)s.argumentsExpr=p[r+1]
r=q.d
if(r!==-1)s.expr=p[r+1]
r=q.e
if(r!==-1)s.method=p[r+1]
r=q.f
if(r!==-1)s.receiver=p[r+1]
return s}}
A.bq.prototype={
i(a){return"Null check operator used on a null value"}}
A.c7.prototype={
i(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.cq.prototype={
i(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.dE.prototype={
i(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.b9.prototype={}
A.bF.prototype={
i(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$ian:1}
A.ah.prototype={
i(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.hM(r==null?"unknown":r)+"'"},
$ias:1,
gdh(){return this},
$C:"$1",
$R:1,
$D:null}
A.bU.prototype={$C:"$0",$R:0}
A.bV.prototype={$C:"$2",$R:2}
A.co.prototype={}
A.cn.prototype={
i(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.hM(s)+"'"}}
A.aK.prototype={
M(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.aK))return!1
return this.$_target===b.$_target&&this.a===b.a},
gq(a){return(A.eJ(this.a)^A.ck(this.$_target))>>>0},
i(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.cl(this.a)+"'")}}
A.cm.prototype={
i(a){return"RuntimeError: "+this.a}}
A.at.prototype={
gl(a){return this.a},
gR(a){return this.a===0},
gS(){return new A.au(this,this.$ti.h("au<1>"))},
p(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.d0(b)},
d0(a){var s,r,q=this.d
if(q==null)return null
s=this.cr(q,a)
r=this.bY(s,a)
if(r<0)return null
return s[r].b},
A(a,b,c){var s,r,q,p,o,n,m=this,l=m.$ti
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"){s=m.b
m.bd(s==null?m.b=m.aS():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=m.c
m.bd(r==null?m.c=m.aS():r,b,c)}else{q=m.d
if(q==null)q=m.d=m.aS()
p=J.a0(b)&1073741823
o=q[p]
if(o==null)q[p]=[m.aK(b,c)]
else{n=m.bY(o,b)
if(n>=0)o[n].b=c
else o.push(m.aK(b,c))}}},
a9(a,b){var s,r,q=this
q.$ti.h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.c(A.O(q))
s=s.c}},
bd(a,b,c){var s,r=this.$ti
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.aK(b,c)
else s.b=c},
aK(a,b){var s=this,r=s.$ti,q=new A.cQ(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else s.f=s.f.c=q;++s.a
s.r=s.r+1&1073741823
return q},
cr(a,b){return a[J.a0(b)&1073741823]},
bY(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.a7(a[r].a,b))return r
return-1},
i(a){return A.fV(this)},
aS(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$ifT:1}
A.cQ.prototype={}
A.au.prototype={
gl(a){return this.a.a},
gR(a){return this.a.a===0},
gv(a){var s=this.a
return new A.bh(s,s.r,s.e,this.$ti.h("bh<1>"))}}
A.bh.prototype={
gn(){return this.d},
m(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.c(A.O(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iV:1}
A.eB.prototype={
$1(a){return this.a(a)},
$S:7}
A.eC.prototype={
$2(a,b){return this.a(a,b)},
$S:14}
A.eD.prototype={
$1(a){return this.a(A.t(a))},
$S:15}
A.ag.prototype={
i(a){return this.bI(!1)},
bI(a){var s,r,q,p,o,n=this.co(),m=this.aR(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.j(m,q)
o=m[q]
l=a?l+A.fX(o):l+A.r(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
co(){var s,r=this.$s
while($.ek.length<=r)B.a.j($.ek,null)
s=$.ek[r]
if(s==null){s=this.cg()
B.a.A($.ek,r,s)}return s},
cg(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=A.f(new Array(l),t.f)
for(s=0;s<l;++s)k[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.A(k,q,r[s])}}return A.f8(k,t.K)}}
A.aY.prototype={
aR(){return[this.a,this.b]},
M(a,b){if(b==null)return!1
return b instanceof A.aY&&this.$s===b.$s&&J.a7(this.a,b.a)&&J.a7(this.b,b.b)},
gq(a){return A.f9(this.$s,this.a,this.b,B.j)}}
A.aZ.prototype={
aR(){return this.a},
M(a,b){if(b==null)return!1
return b instanceof A.aZ&&this.$s===b.$s&&A.iX(this.a,b.a)},
gq(a){return A.f9(this.$s,A.iq(this.a),B.j,B.j)}}
A.c6.prototype={
i(a){return"RegExp/"+this.a+"/"+this.b.flags},
gcw(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.fQ(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
cW(a){var s=this.b.exec(a)
if(s==null)return null
return new A.ei(s)},
$idF:1,
$iiD:1}
A.ei.prototype={}
A.aO.prototype={
gt(a){return B.aQ},
$ip:1,
$if0:1}
A.bo.prototype={}
A.cb.prototype={
gt(a){return B.aR},
$ip:1,
$if1:1}
A.aQ.prototype={
gl(a){return a.length},
$iP:1}
A.bm.prototype={$ih:1,$ie:1,$im:1}
A.bn.prototype={$ih:1,$ie:1,$im:1}
A.aP.prototype={
gt(a){return B.aS},
$ip:1,
$iaP:1,
$icD:1}
A.cc.prototype={
gt(a){return B.aT},
$ip:1,
$icE:1}
A.cd.prototype={
gt(a){return B.aU},
$ip:1,
$icH:1}
A.ce.prototype={
gt(a){return B.aV},
$ip:1,
$icI:1}
A.cf.prototype={
gt(a){return B.aW},
$ip:1,
$icJ:1}
A.cg.prototype={
gt(a){return B.aY},
$ip:1,
$idQ:1}
A.ch.prototype={
gt(a){return B.aZ},
$ip:1,
$idR:1}
A.bp.prototype={
gt(a){return B.b_},
gl(a){return a.length},
$ip:1,
$idS:1}
A.ci.prototype={
gt(a){return B.b0},
gl(a){return a.length},
$ip:1,
$idT:1}
A.bA.prototype={}
A.bB.prototype={}
A.bC.prototype={}
A.bD.prototype={}
A.a3.prototype={
h(a){return A.bK(v.typeUniverse,this,a)},
k(a){return A.he(v.typeUniverse,this,a)}}
A.cv.prototype={}
A.en.prototype={
i(a){return A.R(this.a,null)}}
A.cu.prototype={
i(a){return this.a}}
A.bG.prototype={$iad:1}
A.e_.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:8}
A.dZ.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:16}
A.e0.prototype={
$0(){this.a.$0()},
$S:4}
A.e1.prototype={
$0(){this.a.$0()},
$S:4}
A.el.prototype={
ca(a,b){if(self.setTimeout!=null)self.setTimeout(A.bO(new A.em(this,b),0),a)
else throw A.c(A.fe("`setTimeout()` not found."))}}
A.em.prototype={
$0(){this.b.$0()},
$S:0}
A.cr.prototype={
b0(a){var s,r=this,q=r.$ti
q.h("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.bg(a)
else{s=r.a
if(q.h("a8<1>").b(a))s.bh(a)
else s.bk(a)}},
b1(a,b){var s
if(b==null)b=A.cC(a)
s=this.a
if(this.b)s.aN(new A.U(a,b))
else s.aL(new A.U(a,b))}}
A.er.prototype={
$1(a){return this.a.$2(0,a)},
$S:5}
A.es.prototype={
$2(a,b){this.a.$2(1,new A.b9(a,t.l.a(b)))},
$S:17}
A.ew.prototype={
$2(a,b){this.a(A.o(a),b)},
$S:18}
A.U.prototype={
i(a){return A.r(this.a)},
$iw:1,
gaj(){return this.b}}
A.ct.prototype={
b1(a,b){var s=this.a
if((s.a&30)!==0)throw A.c(A.h_("Future already completed"))
s.aL(A.jo(a,b))},
bO(a){return this.b1(a,null)}}
A.bw.prototype={
b0(a){var s,r=this.$ti
r.h("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.c(A.h_("Future already completed"))
s.bg(r.h("1/").a(a))}}
A.af.prototype={
d2(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.aW(s,t.bG.a(this.d),a.a,t.y,t.K)},
cZ(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.Q.b(q))p=l.cD(l,q,m,a.b,o,n,t.l)
else p=l.aW(l,t.v.a(q),m,o,n)
try{o=r.$ti.h("2/").a(p)
return o}catch(s){if(t.b7.b(A.a6(s))){if((r.c&1)!==0)throw A.c(A.aJ("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.c(A.aJ("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.D.prototype={
c3(a,b,c){var s,r,q,p=this.$ti
p.k(c).h("1/(2)").a(a)
s=$.x
if(s===B.m){if(b!=null&&!t.Q.b(b)&&!t.v.b(b))throw A.c(A.bR(b,"onError",u.c))}else{r=p.c
a=s.bv(s,c.h("@<0/>").k(r).h("1(2)").a(a),c.h("0/"),r)
if(b!=null)b=A.hw(b,s)}q=new A.D(s,c.h("D<0>"))
r=b==null?1:3
this.ak(new A.af(q,r,a,b,p.h("@<1>").k(c).h("af<1,2>")))
return q},
bG(a,b,c){var s,r=this.$ti
r.k(c).h("1/(2)").a(a)
s=new A.D($.x,c.h("D<0>"))
this.ak(new A.af(s,19,a,b,r.h("@<1>").k(c).h("af<1,2>")))
return s},
cF(a){this.a=this.a&1|16
this.c=a},
am(a){this.a=a.a&30|this.a&1
this.c=a.c},
ak(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t._.a(r.c)
if((s.a&24)===0){s.ak(a)
return}r.am(s)}q=r.b
q.ad(q,new A.e4(r,a))}},
bs(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t._.a(m.c)
if((n.a&24)===0){n.bs(a)
return}m.am(n)}l.a=m.au(a)
s=m.b
s.ad(s,new A.e8(l,m))}},
ar(){var s=t.F.a(this.c)
this.c=null
return this.au(s)},
au(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
bk(a){var s,r=this
r.$ti.c.a(a)
s=r.ar()
r.a=8
r.c=a
A.aW(r,s)},
cf(a){var s=this.ar()
this.am(a)
A.aW(this,s)},
aN(a){var s=this.ar()
this.cF(a)
A.aW(this,s)},
bg(a){var s=this.$ti
s.h("1/").a(a)
if(s.h("a8<1>").b(a)){this.bh(a)
return}this.cd(a)},
cd(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.ad(s,new A.e6(r,a))},
bh(a){A.ff(this.$ti.h("a8<1>").a(a),this,!1)
return},
aL(a){var s
this.a^=2
s=this.b
s.ad(s,new A.e5(this,a))},
$ia8:1}
A.e4.prototype={
$0(){A.aW(this.a,this.b)},
$S:0}
A.e8.prototype={
$0(){A.aW(this.b,this.a.a)},
$S:0}
A.e7.prototype={
$0(){A.ff(this.a.a,this.b,!0)},
$S:0}
A.e6.prototype={
$0(){this.a.bk(this.b)},
$S:0}
A.e5.prototype={
$0(){this.a.aN(this.b)},
$S:0}
A.eb.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.bw(p,t.bd.a(q.d),t.z)}catch(o){s=A.a6(o)
r=A.b4(o)
if(k.c&&t.n.a(k.b.a.c).a===s){q=k.a
q.c=t.n.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.cC(q)
n=k.a
n.c=new A.U(q,p)
q=n}q.b=!0
return}if(j instanceof A.D&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.n.a(j.c)
q.b=!0}return}if(j instanceof A.D){m=k.b.a
l=new A.D(m.b,m.$ti)
j.c3(new A.ec(l,m),new A.ed(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:0}
A.ec.prototype={
$1(a){this.a.cf(this.b)},
$S:8}
A.ed.prototype={
$2(a,b){A.bL(a)
t.l.a(b)
this.a.aN(new A.U(a,b))},
$S:19}
A.ea.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.aW(l,o.h("2/(1)").a(p.d),m,o.h("2/"),n)}catch(k){s=A.a6(k)
r=A.b4(k)
q=s
p=r
if(p==null)p=A.cC(q)
o=this.a
o.c=new A.U(q,p)
o.b=!0}},
$S:0}
A.e9.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.n.a(l.a.a.c)
p=l.b
if(p.a.d2(s)&&p.a.e!=null){p.c=p.a.cZ(s)
p.b=!1}}catch(o){r=A.a6(o)
q=A.b4(o)
p=t.n.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.cC(p)
m=l.b
m.c=new A.U(p,n)
p=m}p.b=!0}},
$S:0}
A.cs.prototype={}
A.cz.prototype={}
A.dX.prototype={
cR(a,b){return new A.dY(this,this.cB(this,b.h("0()").a(a),b),b)},
bm(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.jE(b,c)
return}r=s.gba()
q=r.gdi()
p=$.x
try{$.x=q
s.cY(r,r.gaU(),a,b,c)
$.x=p}catch(m){o=A.a6(m)
n=A.b4(m)
$.x=p
l=b===o?c:n
q.bm(r,o,l)}},
bw(a,b,c){var s,r,q
c.h("0()").a(b)
r=$.x
if(r===a)return b.$0()
s=r
$.x=a
try{r=b.$0()
return r}finally{$.x=s}q=null.gba()
return null.dj(q,q.gaU(),a,b)},
aW(a,b,c,d,e){var s,r,q
d.h("@<0>").k(e).h("1(2)").a(b)
e.a(c)
r=$.x
if(r===a)return b.$1(c)
s=r
$.x=a
try{r=b.$1(c)
return r}finally{$.x=s}q=null.gba()
return null.cY(q,q.gaU(),a,b,c)},
cD(a,b,c,d,e,f,g){var s,r,q
e.h("@<0>").k(f).k(g).h("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.x
if(r===a)return b.$2(c,d)
s=r
$.x=a
try{r=b.$2(c,d)
return r}finally{$.x=s}q=null.gba()
return null.dk(q,q.gaU(),a,b,c,d)},
cB(a,b,c){c.h("0()").a(b)
return b},
bv(a,b,c,d){c.h("@<0>").k(d).h("1(2)").a(b)
return b},
bu(a,b,c,d,e){c.h("@<0>").k(d).k(e).h("1(2,3)").a(b)
return b},
cn(a,b,c){return null},
ad(a,b){A.jF(a,t.M.a(b))
return}}
A.dY.prototype={
$0(){var s=this.a
return s.bw(s,this.b,this.c)},
$S(){return this.c.h("0()")}}
A.ev.prototype={
$0(){A.ib(this.a,this.b)},
$S:0}
A.bx.prototype={
gl(a){return this.a},
gR(a){return this.a===0},
gS(){return new A.by(this,this.$ti.h("by<1>"))},
bP(a){var s,r
if(typeof a=="string"&&a!=="__proto__"){s=this.b
return s==null?!1:s[a]!=null}else if(typeof a=="number"&&(a&1073741823)===a){r=this.c
return r==null?!1:r[a]!=null}else return this.cj(a)},
cj(a){var s=this.d
if(s==null)return!1
return this.a_(this.bj(s,a),a)>=0},
p(a,b){var s,r,q
if(typeof b=="string"&&b!=="__proto__"){s=this.b
r=s==null?null:A.h5(s,b)
return r}else if(typeof b=="number"&&(b&1073741823)===b){q=this.c
r=q==null?null:A.h5(q,b)
return r}else return this.cq(b)},
cq(a){var s,r,q=this.d
if(q==null)return null
s=this.bj(q,a)
r=this.a_(s,a)
return r<0?null:s[r+1]},
A(a,b,c){var s,r,q,p,o,n,m=this,l=m.$ti
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"&&b!=="__proto__"){s=m.b
m.bf(s==null?m.b=A.fg():s,b,c)}else if(typeof b=="number"&&(b&1073741823)===b){r=m.c
m.bf(r==null?m.c=A.fg():r,b,c)}else{q=m.d
if(q==null)q=m.d=A.fg()
p=A.eJ(b)&1073741823
o=q[p]
if(o==null){A.fh(q,p,[b,c]);++m.a
m.e=null}else{n=m.a_(o,b)
if(n>=0)o[n+1]=c
else{o.push(b,c);++m.a
m.e=null}}}},
a9(a,b){var s,r,q,p,o,n,m=this,l=m.$ti
l.h("~(1,2)").a(b)
s=m.bi()
for(r=s.length,q=l.c,l=l.y[1],p=0;p<r;++p){o=s[p]
q.a(o)
n=m.p(0,o)
b.$2(o,n==null?l.a(n):n)
if(s!==m.e)throw A.c(A.O(m))}},
bi(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.e
if(h!=null)return h
h=A.aw(i.a,null,!1,t.z)
s=i.b
r=0
if(s!=null){q=Object.getOwnPropertyNames(s)
p=q.length
for(o=0;o<p;++o){h[r]=q[o];++r}}n=i.c
if(n!=null){q=Object.getOwnPropertyNames(n)
p=q.length
for(o=0;o<p;++o){h[r]=+q[o];++r}}m=i.d
if(m!=null){q=Object.getOwnPropertyNames(m)
p=q.length
for(o=0;o<p;++o){l=m[q[o]]
k=l.length
for(j=0;j<k;j+=2){h[r]=l[j];++r}}}return i.e=h},
bf(a,b,c){var s=this.$ti
s.c.a(b)
s.y[1].a(c)
if(a[b]==null){++this.a
this.e=null}A.fh(a,b,c)},
bj(a,b){return a[A.eJ(b)&1073741823]}}
A.aX.prototype={
a_(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;r+=2){q=a[r]
if(q==null?b==null:q===b)return r}return-1}}
A.by.prototype={
gl(a){return this.a.a},
gR(a){return this.a.a===0},
gv(a){var s=this.a
return new A.bz(s,s.bi(),this.$ti.h("bz<1>"))}}
A.bz.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s=this,r=s.b,q=s.c,p=s.a
if(r!==p.e)throw A.c(A.O(p))
else if(q>=r.length){s.d=null
return!1}else{s.d=r[q]
s.c=q+1
return!0}},
$iV:1}
A.aA.prototype={
gv(a){var s=this,r=new A.aB(s,s.r,A.Z(s).h("aB<1>"))
r.c=s.e
return r},
gl(a){return this.a},
U(a,b){var s
if((b&1073741823)===b){s=this.c
if(s==null)return!1
return t.U.a(s[b])!=null}else return this.ci(b)},
ci(a){var s=this.d
if(s==null)return!1
return this.a_(s[this.bl(a)],a)>=0},
j(a,b){var s,r,q=this
A.Z(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.be(s==null?q.b=A.fi():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.be(r==null?q.c=A.fi():r,b)}else return q.cb(b)},
cb(a){var s,r,q,p=this
A.Z(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.fi()
r=p.bl(a)
q=s[r]
if(q==null)s[r]=[p.aT(a)]
else{if(p.a_(q,a)>=0)return!1
q.push(p.aT(a))}return!0},
be(a,b){A.Z(this).c.a(b)
if(t.U.a(a[b])!=null)return!1
a[b]=this.aT(b)
return!0},
aT(a){var s=this,r=new A.cy(A.Z(s).c.a(a))
if(s.e==null)s.e=s.f=r
else s.f=s.f.b=r;++s.a
s.r=s.r+1&1073741823
return r},
bl(a){return J.a0(a)&1073741823},
a_(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.a7(a[r].a,b))return r
return-1}}
A.cy.prototype={}
A.aB.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.c(A.O(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$iV:1}
A.v.prototype={
gv(a){return new A.av(a,a.length,A.b5(a).h("av<v.E>"))},
V(a,b){if(!(b>=0&&b<a.length))return A.j(a,b)
return a[b]},
gc_(a){return a.length!==0},
aa(a,b,c){var s=A.b5(a)
return new A.aa(a,s.k(c).h("1(v.E)").a(b),s.h("@<v.E>").k(c).h("aa<1,2>"))},
i(a){return A.f3(a,"[","]")}}
A.A.prototype={
a9(a,b){var s,r,q,p=A.Z(this)
p.h("~(A.K,A.V)").a(b)
for(s=this.gS(),s=s.gv(s),p=p.h("A.V");s.m();){r=s.gn()
q=this.p(0,r)
b.$2(r,q==null?p.a(q):q)}},
gl(a){var s=this.gS()
return s.gl(s)},
gR(a){var s=this.gS()
return s.gR(s)},
i(a){return A.fV(this)},
$iaN:1}
A.cR.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.r(a)
r.a=(r.a+=s)+": "
s=A.r(b)
r.a+=s},
$S:9}
A.aT.prototype={
aa(a,b,c){var s=A.Z(this)
return new A.ar(this,s.k(c).h("1(2)").a(b),s.h("@<1>").k(c).h("ar<1,2>"))},
i(a){return A.f3(this,"{","}")},
$ih:1,
$ie:1}
A.bE.prototype={}
A.cw.prototype={
p(a,b){var s,r=this.b
if(r==null)return this.c.p(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.cA(b):s}},
gl(a){return this.b==null?this.c.a:this.an().length},
gR(a){return this.gl(0)===0},
gS(){if(this.b==null){var s=this.c
return new A.au(s,s.$ti.h("au<1>"))}return new A.cx(this)},
a9(a,b){var s,r,q,p,o=this
t.cQ.a(b)
if(o.b==null)return o.c.a9(0,b)
s=o.an()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.et(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.c(A.O(o))}},
an(){var s=t.aL.a(this.c)
if(s==null)s=this.c=A.f(Object.keys(this.a),t.s)
return s},
cA(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.et(this.a[a])
return this.b[a]=s}}
A.cx.prototype={
gl(a){return this.a.gl(0)},
V(a,b){var s=this.a
if(s.b==null)s=s.gS().V(0,b)
else{s=s.an()
if(!(b>=0&&b<s.length))return A.j(s,b)
s=s[b]}return s},
gv(a){var s=this.a
if(s.b==null){s=s.gS()
s=s.gv(s)}else{s=s.an()
s=new J.aq(s,s.length,A.K(s).h("aq<1>"))}return s}}
A.bW.prototype={}
A.bY.prototype={}
A.bg.prototype={
i(a){var s=A.c0(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.c8.prototype={
i(a){return"Cyclic error in JSON stringify"}}
A.cL.prototype={
bQ(a,b){var s=A.jC(a,this.gcT().a)
return s},
bR(a,b){var s=A.iN(a,this.gcU().b,null)
return s},
gcU(){return B.X},
gcT(){return B.W}}
A.cN.prototype={}
A.cM.prototype={}
A.eg.prototype={
c6(a){var s,r,q,p,o,n,m=a.length
for(s=this.c,r=0,q=0;q<m;++q){p=a.charCodeAt(q)
if(p>92){if(p>=55296){o=p&64512
if(o===55296){n=q+1
n=!(n<m&&(a.charCodeAt(n)&64512)===56320)}else n=!1
if(!n)if(o===56320){o=q-1
o=!(o>=0&&(a.charCodeAt(o)&64512)===55296)}else o=!1
else o=!0
if(o){if(q>r)s.a+=B.d.Z(a,r,q)
r=q+1
o=A.I(92)
s.a+=o
o=A.I(117)
s.a+=o
o=A.I(100)
s.a+=o
o=p>>>8&15
o=A.I(o<10?48+o:87+o)
s.a+=o
o=p>>>4&15
o=A.I(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.I(o<10?48+o:87+o)
s.a+=o}}continue}if(p<32){if(q>r)s.a+=B.d.Z(a,r,q)
r=q+1
o=A.I(92)
s.a+=o
switch(p){case 8:o=A.I(98)
s.a+=o
break
case 9:o=A.I(116)
s.a+=o
break
case 10:o=A.I(110)
s.a+=o
break
case 12:o=A.I(102)
s.a+=o
break
case 13:o=A.I(114)
s.a+=o
break
default:o=A.I(117)
s.a+=o
o=A.I(48)
s.a=(s.a+=o)+o
o=p>>>4&15
o=A.I(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.I(o<10?48+o:87+o)
s.a+=o
break}}else if(p===34||p===92){if(q>r)s.a+=B.d.Z(a,r,q)
r=q+1
o=A.I(92)
s.a+=o
o=A.I(p)
s.a+=o}}if(r===0)s.a+=a
else if(r<m)s.a+=B.d.Z(a,r,m)},
aM(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.c(new A.c8(a,null))}B.a.j(s,a)},
aI(a){var s,r,q,p,o=this
if(o.c5(a))return
o.aM(a)
try{s=o.b.$1(a)
if(!o.c5(s)){q=A.fR(a,null,o.gbr())
throw A.c(q)}q=o.a
if(0>=q.length)return A.j(q,-1)
q.pop()}catch(p){r=A.a6(p)
q=A.fR(a,r,o.gbr())
throw A.c(q)}},
c5(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.f.i(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.c6(a)
s.a+='"'
return!0}else if(t.j.b(a)){q.aM(a)
q.df(a)
s=q.a
if(0>=s.length)return A.j(s,-1)
s.pop()
return!0}else if(a instanceof A.A){q.aM(a)
r=q.dg(a)
s=q.a
if(0>=s.length)return A.j(s,-1)
s.pop()
return r}else return!1},
df(a){var s,r=this.c
r.a+="["
if(J.i_(a)){if(0>=a.length)return A.j(a,0)
this.aI(a[0])
for(s=1;s<a.length;++s){r.a+=","
this.aI(a[s])}}r.a+="]"},
dg(a){var s,r,q,p,o,n,m=this,l={}
if(a.gR(a)){m.c.a+="{}"
return!0}s=a.gl(a)*2
r=A.aw(s,null,!1,t.X)
q=l.a=0
l.b=!0
a.a9(0,new A.eh(l,r))
if(!l.b)return!1
p=m.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
m.c6(A.t(r[q]))
p.a+='":'
n=q+1
if(!(n<s))return A.j(r,n)
m.aI(r[n])}p.a+="}"
return!0}}
A.eh.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.a.A(s,r.a++,a)
B.a.A(s,r.a++,b)},
$S:9}
A.ef.prototype={
gbr(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.bZ.prototype={
M(a,b){var s
if(b==null)return!1
s=!1
if(b instanceof A.bZ)if(this.a===b.a)s=this.b===b.b
return s},
gq(a){return A.f9(this.a,this.b,B.j,B.j)},
i(a){var s=this,r=A.i9(A.iz(s)),q=A.c_(A.ix(s)),p=A.c_(A.it(s)),o=A.c_(A.iu(s)),n=A.c_(A.iw(s)),m=A.c_(A.iy(s)),l=A.fL(A.iv(s)),k=s.b,j=k===0?"":A.fL(k)
return r+"-"+q+"-"+p+" "+o+":"+n+":"+m+"."+l+j+"Z"}}
A.e2.prototype={
i(a){return this.ao()}}
A.w.prototype={
gaj(){return A.is(this)}}
A.bS.prototype={
i(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.c0(s)
return"Assertion failed"}}
A.ad.prototype={}
A.a1.prototype={
gaQ(){return"Invalid argument"+(!this.a?"(s)":"")},
gaP(){return""},
i(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.r(p),n=s.gaQ()+q+o
if(!s.a)return n
return n+s.gaP()+": "+A.c0(s.gb5())},
gb5(){return this.b}}
A.br.prototype={
gb5(){return A.hi(this.b)},
gaQ(){return"RangeError"},
gaP(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.r(q):""
else if(q==null)s=": Not greater than or equal to "+A.r(r)
else if(q>r)s=": Not in inclusive range "+A.r(r)+".."+A.r(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.r(r)
return s}}
A.c1.prototype={
gb5(){return A.o(this.b)},
gaQ(){return"RangeError"},
gaP(){if(A.o(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gl(a){return this.f}}
A.bv.prototype={
i(a){return"Unsupported operation: "+this.a}}
A.cp.prototype={
i(a){return"UnimplementedError: "+this.a}}
A.bu.prototype={
i(a){return"Bad state: "+this.a}}
A.bX.prototype={
i(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.c0(s)+"."}}
A.bt.prototype={
i(a){return"Stack Overflow"},
gaj(){return null},
$iw:1}
A.e3.prototype={
i(a){return"Exception: "+this.a}}
A.ba.prototype={
i(a){var s=this.a,r=""!==s?"FormatException: "+s:"FormatException",q=this.b
if(typeof q=="string"){if(q.length>78)q=B.d.Z(q,0,75)+"..."
return r+"\n"+q}else return r}}
A.e.prototype={
aa(a,b,c){var s=A.Z(this)
return A.io(this,s.k(c).h("1(e.E)").a(b),s.h("e.E"),c)},
gl(a){var s,r=this.gv(this)
for(s=0;r.m();)++s
return s},
V(a,b){var s,r
A.iB(b,"index")
s=this.gv(this)
for(r=b;s.m();){if(r===0)return s.gn();--r}throw A.c(A.fM(b,b-r,this,"index"))},
i(a){return A.ic(this,"(",")")}}
A.B.prototype={
gq(a){return A.i.prototype.gq.call(this,0)},
i(a){return"null"}}
A.i.prototype={$ii:1,
M(a,b){return this===b},
gq(a){return A.ck(this)},
i(a){return"Instance of '"+A.cl(this)+"'"},
gt(a){return A.jZ(this)},
toString(){return this.i(this)}}
A.cA.prototype={
i(a){return""},
$ian:1}
A.aU.prototype={
gl(a){return this.a.length},
i(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$iiH:1}
A.dD.prototype={
i(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.eF.prototype={
$1(a){var s,r,q,p
if(A.hv(a))return a
s=this.a
if(s.bP(a))return s.p(0,a)
if(a instanceof A.A){r={}
s.A(0,a,r)
for(s=a.gS(),s=s.gv(s);s.m();){q=s.gn()
r[q]=this.$1(a.p(0,q))}return r}else if(t.R.b(a)){p=[]
s.A(0,a,p)
B.a.bK(p,J.i1(a,this,t.z))
return p}else return a},
$S:10}
A.eP.prototype={
$1(a){return this.a.b0(this.b.h("0/?").a(a))},
$S:5}
A.eQ.prototype={
$1(a){if(a==null)return this.a.bO(new A.dD(a===undefined))
return this.a.bO(a)},
$S:5}
A.ex.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(A.hu(a))return a
s=this.a
a.toString
if(s.bP(a))return s.p(0,a)
if(a instanceof Date){r=a.getTime()
if(r<-864e13||r>864e13)A.eS(A.aS(r,-864e13,864e13,"millisecondsSinceEpoch",null))
return new A.bZ(r,0,!0)}if(a instanceof RegExp)throw A.c(A.aJ("structured clone of RegExp",null))
if(a instanceof Promise)return A.eO(a,t.X)
q=Object.getPrototypeOf(a)
if(q===Object.prototype||q===null){p=t.X
o=A.ik(p,p)
s.A(0,a,o)
n=Object.keys(a)
m=[]
for(s=n.length,l=0;l<n.length;n.length===s||(0,A.T)(n),++l)m.push(A.hD(n[l]))
for(k=0;k<n.length;++k){j=n[k]
if(!(k<m.length))return A.j(m,k)
i=m[k]
if(j!=null)o.A(0,i,this.$1(a[j]))}return o}if(a instanceof Array){h=a
o=[]
s.A(0,a,o)
g=A.o(a.length)
for(k=0;k<g;++k){if(!(k<h.length))return A.j(h,k)
o.push(this.$1(h[k]))}return o}return a},
$S:10}
A.ej.prototype={
c9(a){var s,r,q,p,o,n,m,l=this,k=4294967296
do{s=a>>>0
a=B.b.G(a-s,k)
r=a>>>0
a=B.b.G(a-r,k)
q=(~s>>>0)+(s<<21>>>0)
p=q>>>0
r=(~r>>>0)+((r<<21|s>>>11)>>>0)+B.b.G(q-p,k)>>>0
q=((p^(p>>>24|r<<8))>>>0)*265
s=q>>>0
r=((r^r>>>24)>>>0)*265+B.b.G(q-s,k)>>>0
q=((s^(s>>>14|r<<18))>>>0)*21
s=q>>>0
r=((r^r>>>14)>>>0)*21+B.b.G(q-s,k)>>>0
s=(s^(s>>>28|r<<4))>>>0
r=(r^r>>>28)>>>0
q=(s<<31>>>0)+s
p=q>>>0
o=B.b.G(q-p,k)
q=l.a*1037
n=l.a=q>>>0
m=l.b*1037+B.b.G(q-n,k)>>>0
l.b=m
n=(n^p)>>>0
l.a=n
o=(m^r+((r<<31|s>>>1)>>>0)+o>>>0)>>>0
l.b=o}while(a!==0)
if(o===0&&n===0)l.a=23063
l.a0()
l.a0()
l.a0()
l.a0()},
a0(){var s=this,r=s.a,q=4294901760*r,p=q>>>0,o=55905*r,n=o>>>0,m=n+p+s.b
r=m>>>0
s.a=r
s.b=B.b.G(o-n+(q-p)+(m-r),4294967296)>>>0},
d4(){var s,r=this
r.a0()
s=r.a
r.a0()
return((s&67108863)*134217728+(r.a&134217727))/9007199254740992}}
A.ab.prototype={
bM(a){var s,r,q=this
a.a=q.b
s=q.c
a.b=s
r=A.bi(q.d,t.L)
a.sc1(r)
a.d=q.e
a.e=q.f
a.f=q.r&&s.gX()},
gbb(){var s,r,q=this,p=q.r?" (dotted quarter)":""
p=A.f([""+q.b+" BPM"+p,q.c.gY()],t.s)
s=q.e
if(s!==B.c){r=A.dG(" \\(\\d\\)")
p.push(A.hK(s.d,r,""))}if((s.c&1)===0&&q.f>50)p.push("swing "+q.f+"%")
return B.a.L(p," \xb7 ")},
c4(){var s,r,q,p=this,o=p.c.gN(),n=A.f([],t.s)
for(s=p.d,r=s.length,q=0;q<s.length;s.length===r||(0,A.T)(s),++q)n.push(s[q].b)
return A.f6(["name",p.a,"bpm",p.b,"meter",o,"levels",n,"sub",p.e.b,"swing",p.f,"dotted",p.r],t.N,t.K)}}
A.H.prototype={}
A.ax.prototype={
ao(){return"SpotFamily."+this.b}}
A.l.prototype={}
A.eH.prototype={
$1(a){return A.o(a)>this.a},
$S:1}
A.eI.prototype={
$0(){return 300},
$S:11}
A.eM.prototype={
$1(a){return A.o(a)<this.a},
$S:1}
A.eN.prototype={
$0(){return 20},
$S:11}
A.Q.prototype={
ao(){return"Level."+this.b}}
A.cO.prototype={
$1(a){return t.L.a(a).b===this.a},
$S:20}
A.cP.prototype={
$0(){return B.u},
$S:21}
A.ay.prototype={
ao(){return"Voice."+this.b}}
A.J.prototype={
ao(){return"Subdivision."+this.b}}
A.dK.prototype={
$1(a){return t.a2.a(a).b===this.a},
$S:22}
A.dL.prototype={
$0(){return B.c},
$S:23}
A.bk.prototype={
c8(a,b,c){var s,r=this.a
if(r<1||r>32)throw A.c(A.bR(r,"beats","must be 1 to 32"))
s=this.b
if(!B.a.U(B.y,s))throw A.c(A.bR(s,"unit","must be one of "+A.r(B.y)))
s=this.c
if(B.a.bL(s,new A.cS())||B.a.cX(s,0,new A.cT(),t.S)!==r)throw A.c(A.bR(c,"groups","must add up to "+r))},
gX(){if(this.b>=8){var s=this.a
s=B.b.ac(s,3)===0&&s>3&&B.a.a5(this.c,new A.cW())}else s=!1
return s},
gaJ(){var s,r,q,p,o,n=A.f([],t.t)
for(s=this.c,r=s.length,q=0,p=0;p<r;++p){o=s[p]
B.a.j(n,q)
q+=o}return n},
gY(){var s=this,r=s.c,q=B.a.a5(r,new A.cX())||s.gX(),p=""+s.a,o=""+s.b
return q?p+"/"+o:p+"/"+o+" ("+B.a.L(r,"+")+")"},
gN(){var s=this.c,r=""+this.a,q=""+this.b
return B.a.a5(s,new A.cU())?r+"/"+q:r+"/"+q+":"+B.a.L(s,"+")},
a4(){var s,r,q,p,o=this.gaJ(),n=A.fU(o,A.K(o).c)
o=A.f([],t.a)
for(s=this.a,r=this.c,q=0;q<s;++q){if(q===0)p=B.E
else if(n.U(0,q))p=B.u
else p=B.a.a5(r,new A.cV())?B.u:B.F
o.push(p)}return o},
M(a,b){if(b==null)return!1
return b instanceof A.bk&&b.gN()===this.gN()},
gq(a){return B.d.gq(this.gN())}}
A.cS.prototype={
$1(a){return A.o(a)<1},
$S:1}
A.cT.prototype={
$2(a,b){return A.o(a)+A.o(b)},
$S:24}
A.cW.prototype={
$1(a){return A.o(a)===3},
$S:1}
A.cX.prototype={
$1(a){return A.o(a)===1},
$S:1}
A.cU.prototype={
$1(a){return A.o(a)===1},
$S:1}
A.cV.prototype={
$1(a){return A.o(a)===1},
$S:1}
A.cG.prototype={
gbN(){var s=60/this.a
return this.f&&this.b.gX()?s/3:s},
cS(a){var s,r,q=this,p=q.gbN(),o=q.d.c,n=p/o
if((o&1)!==0||q.e===50)return n
s=n*2
r=B.b.u(q.e,50,75)/100
return(a&1)===0?s*r:s*(1-r)},
dd(a,b){var s,r=this.c
if(!(a<r.length))return A.j(r,a)
s=r[a]
if(s===B.G)return B.p
if(b>0)return B.B
switch(s.a){case 0:r=B.o
break
case 1:r=B.x
break
case 2:r=B.M
break
case 3:r=B.p
break
default:r=null}return r},
sc1(a){this.c=t.B.a(a)}}
A.dJ.prototype={
b6(a){var s,r=this,q=!1
if(r.a)if(r.c>=1){s=r.b
if(s!==0){q=r.d
q=s>0?B.b.u(B.b.D(q),20,300)>a:B.b.u(B.b.D(q),20,300)<a}}return q},
b8(a,b){var s,r,q,p=this
if(!p.b6(a))return a
s=B.b.u(B.b.D(p.d),20,300)
r=p.b
q=a+r*B.b.bc(b,p.c)
return B.b.u(B.f.D(r>0?Math.min(q,s):Math.max(q,s)),20,300)},
cQ(a,b){var s,r=this
if(!r.b6(a)||r.b8(a,b)===B.b.u(B.b.D(r.d),20,300))return null
s=r.c
return s-B.b.ac(b,s)},
d5(a,b){var s,r,q,p,o,n,m=this
if(!m.a)return""
if(!m.b6(a)){s=m.b
if(s===0)s="Speed trainer: set a change other than 0 BPM."
else{r=m.d
s=s>0?"not above":"not below"
s="Speed trainer: the target ("+r+" BPM) is "+s+" the current tempo, so the tempo will stay put."}return s}q=m.b8(a,b)
p=m.cQ(a,b)
if(p==null)return"Speed trainer: reached "+m.d+" BPM. Holding here."
s=m.b
o=s>0?"+":"\u2212"
r=m.d
n=p===1?"":"s"
return"Speed trainer: "+q+" \u2192 "+r+" BPM \xb7 next "+o+Math.abs(s)+" in "+A.r(p)+" bar"+n}}
A.cF.prototype={
bZ(a){var s,r=this
if(!r.a||r.c<1||r.b<1)return!1
s=r.b
return B.b.ac(a,s+r.c)>=s}}
A.b8.prototype={
i(a){var s=this
return"Click("+B.f.d7(s.a,3)+", "+s.b.i(0)+", bar "+s.c+", cell "+s.d+"."+s.e+")"}}
A.dI.prototype={
b7(){var s,r,q=this
q.d=q.a.a
s=q.y===0&&q.z===0
r=q.x
q.e=s?r:r+1},
d3(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
if(g.r>0){s=g.a
r=s.b
q=r.c
p=r.gaJ()
r=g.w
o=q.length
n=B.b.ac(r,o)
m=g.Q
l=n===0?B.o:B.x
k=g.f
r=B.b.bc(r,o)
if(!(n<p.length))return A.j(p,n)
j=p[n]
i=s.a
g.Q=m+s.gbN()*q[n];++g.w;--g.r
return new A.b8(m,l,-k+r,j,0,i,!0,n+1,o)}s=g.y
r=g.a
if(s>=r.b.a){s=g.z=g.y=0;++g.x}o=g.z
if(o>=r.d.c)o=g.z=0
if(s===0&&o===0&&g.b.a)r.a=g.b.b8(g.d,g.x-g.e)
h=g.c.bZ(g.x)?B.p:r.dd(g.y,g.z)
s=g.Q
o=g.x
m=g.y
l=g.z
k=r.a
g.Q=s+r.cS(l)
if(++g.z>=r.d.c){g.z=0
if(++g.y>=r.b.a){g.y=0;++g.x}}return new A.b8(s,h,o,m,l,k,!1,0,0)}}
A.dN.prototype={
d6(a){var s=this.c
if(s.length!==0&&a-B.a.gc0(s)>2000)B.a.T(s)
B.a.j(s,a)
if(s.length>5)B.a.aH(s,0)
if(s.length<2)return null
return B.b.u(B.f.D(6e4/((B.a.gc0(s)-B.a.gaF(s))/(s.length-1))),20,300)}}
A.eL.prototype={
$1(a){return this.a.$0()},
$S:3}
A.eK.prototype={
$1(a){return this.a.$0()},
$S:3}
A.dU.prototype={
a3(){var s=0,r=A.ht(t.H),q,p=2,o=[],n=this,m,l,k,j,i
var $async$a3=A.hz(function(a,b){if(a===1){o.push(b)
s=p}for(;;)switch(s){case 0:n.b=!0
m=A.b(v.G.navigator).wakeLock
k=t.m
if(!k.b(m)||n.a!=null){s=1
break}p=4
l=A.ai(A.b(m),"request","screen",null,k)
s=7
return A.hj(A.eO(l,k),$async$a3)
case 7:k=b
n.a=k
k.toString
A.q(k,"release",new A.dV(n))
p=2
s=6
break
case 4:p=3
i=o.pop()
n.a=null
s=6
break
case 3:s=2
break
case 6:case 1:return A.hl(q,r)
case 2:return A.hk(o.at(-1),r)}})
return A.hm($async$a3,r)},
c2(){var s,r
this.b=!1
s=this.a
this.a=null
if(s!=null)try{A.ai(s,"release",null,null,t.X)}catch(r){}}}
A.dV.prototype={
$0(){return this.a.a=null},
$S:0}
A.eR.prototype={
$1(a){A.bL(a)
return null},
$S:25}
A.eX.prototype={
$0(){var s,r=A.eq(this.a.getAttribute("data-theme"))==="light",q=r?"Switch to dark theme":"Switch to light theme",p=this.b
p.setAttribute("aria-label",q)
p.setAttribute("title",q)
s=A.X(p.firstElementChild)
if(s!=null){p=r?"\u263e":"\u2600"
s.textContent=p}},
$S:0}
A.eW.prototype={
$0(){var s=this.a,r=A.eq(s.getAttribute("data-theme"))==="light"?"dark":"light"
s.setAttribute("data-theme",r)
A.a_("ds-theme",r)
this.b.$0()},
$S:0}
A.eT.prototype={
$1(a){A.b(a)
A.ai(a,"preventDefault",null,null,t.X)
this.a.a=a
this.b.hidden=!1},
$S:2}
A.eU.prototype={
$0(){var s=0,r=A.ht(t.H),q,p=2,o=[],n=this,m,l,k,j
var $async$$0=A.hz(function(a,b){if(a===1){o.push(b)
s=p}for(;;)switch(s){case 0:l=n.a
k=l.a
if(k==null){s=1
break}l.a=null
p=4
l=t.X
A.ai(k,"prompt",null,null,l)
s=7
return A.hj(A.eO(A.b(k.userChoice),l),$async$$0)
case 7:p=2
s=6
break
case 4:p=3
j=o.pop()
s=6
break
case 3:s=2
break
case 6:n.b.hidden=!0
case 1:return A.hl(q,r)
case 2:return A.hk(o.at(-1),r)}})
return A.hm($async$$0,r)},
$S:26}
A.eV.prototype={
$0(){this.a.hidden=!0
return!0},
$S:0}
A.ca.prototype={
gI(){var s,r=this,q=r.d
if(q===$){s=r.a
q=r.d=new A.dI(s,r.b,r.c,s.a)}return q},
gaO(){var s,r=this,q=r.b3
if(q===$){s=A.Y(r.gcl())
r.b3!==$&&A.fD()
r.b3=s
q=s}return q},
de(){var s,r,q,p=this,o="input",n="change",m="click"
p.cC()
p.cp()
p.ce()
A.q(p.f,o,new A.dk(p))
s=p.e
A.q(s,o,new A.dl(p))
A.q(s,n,new A.dm(p))
s=t.m
p.ap(A.d("bpm-down",s),-1)
p.ap(A.d("bpm-up",s),1)
A.q(A.d("bpm-prev",s),m,new A.dv(p))
A.q(A.d("bpm-next",s),m,new A.dw(p))
r=p.gd8()
A.q(p.x,m,r)
q=p.gcK()
A.q(A.d("tap",s),m,q)
A.q(p.z,m,r)
A.q(A.d("q-tap",s),m,q)
p.ap(A.d("q-down",s),-1)
p.ap(A.d("q-up",s),1)
q=v.G
A.b(q.document).addEventListener("scroll",A.Y(new A.dx(p)))
A.hH("resize",p.gdc())
r=p.gcu()
A.q(p.ay,n,r)
A.q(p.ch,n,r)
A.q(p.CW,n,new A.dy(p))
A.q(p.dx,n,new A.dz(p))
A.q(A.d("reset-accents",s),m,new A.dA(p))
A.q(p.dy,n,new A.dB(p))
A.q(p.fx,o,new A.dC(p))
A.q(p.go,n,new A.dn(p))
A.q(p.id,o,new A.dp(p))
A.q(p.k1,o,new A.dq(p))
if("vibrate" in A.b(q.navigator)){p.k2.hidden=!1
A.q(p.k3,n,new A.dr(p))}A.q(p.ok,n,new A.ds(p))
A.q(p.k4,n,new A.dt(p))
p.cP()
p.cO()
p.cN()
A.b(q.document).addEventListener("visibilitychange",A.Y(new A.du(p)))
p.bz()},
cp(){var s,r,q,p,o,n,m="option"
for(s=this.ay,r=1;r<=32;++r){q=""+r
p=A.y(m,null,q)
p.setAttribute("value",q)
s.appendChild(p)}for(s=this.ch,o=0;o<4;++o){q=""+B.y[o]
p=A.y(m,null,q)
p.setAttribute("value",q)
s.appendChild(p)}for(s=this.dy,o=0;o<8;++o){n=B.J[o]
q=A.y(m,null,n.d)
q.setAttribute("value",n.b)
s.appendChild(q)}},
ce(){var s,r,q,p,o,n
for(s=["4/4","3/4","2/4","5/4","6/8","7/8","9/8","12/8"],r=s.length,q=this.cy,p=0;p<r;++p){o=s[p]
n=A.y("button","chip",o)
n.setAttribute("type","button")
n.setAttribute("aria-label","Time signature "+o)
A.q(n,"click",new A.d_(this,o))
q.appendChild(n)}},
B(a){var s=B.d.ab(B.d.ab(a)),r=A.fb(s,null)
if(r==null)r=A.iA(s)
return r==null?null:B.f.D(r)},
ap(a,b){var s,r,q,p,o={}
o.a=o.b=null
s=o.c=0
r=new A.d8(o)
a.addEventListener("pointerdown",A.Y(new A.d3(o,this,r,b)))
for(q=["pointerup","pointercancel","pointerleave"],p=q.length;s<p;++s)a.addEventListener(q[s],A.Y(new A.d4(r)))
q=A.Y(new A.d5())
p=A.k6(A.f6(["passive",!1],t.N,t.y))
p.toString
a.addEventListener("touchstart",q,A.b(p))
a.addEventListener("contextmenu",A.Y(new A.d6()))
a.addEventListener("click",A.Y(new A.d7(this,b)))},
by(a,b){var s=this,r=s.a
r.a=B.b.u(B.b.D(a),20,300)
s.gI().b7()
s.bC(b)
if(!s.H)s.az()
A.a_("ds-last",A.a5(A.f([A.am("last",r)],t.e)))},
E(a){return this.by(a,!1)},
bC(a){var s,r,q,p,o,n,m,l=this,k=l.a,j=l.bV=k.a,i=""+j
l.f.value=i
if(!a)l.e.value=i
s=A.fo(j)
if(!(s<10))return A.j(B.h,s)
l.w.textContent=B.h[s].a[1]
s=A.fo(j)
if(!(s<10))return A.j(B.h,s)
s=B.h[s].a
l.p2.textContent=s[2]+" (literally \u201c"+s[3]+"\u201d)"
r=A.fo(j)
s=r+1
q=s<10?B.h[s].a[0]-1:300
if(!(r<10))return A.j(B.h,r)
l.p1.textContent=""+B.h[r].a[0]+"\u2013"+q+" BPM"
p=A.fC(j)
o=A.fA(j)
s=l.p3
n=""+p
s.textContent="\u2039 "+n
s.setAttribute("aria-label","Previous classic metronome mark: "+n+" BPM")
s.disabled=p===j
s=l.p4
n=""+o
s.textContent=n+" \u203a"
s.setAttribute("aria-label","Next classic metronome mark: "+n+" BPM")
s.disabled=o===j
l.Q.textContent=i
if(k.f&&k.b.gX())m="dotted quarter"
else{switch(k.b.b){case 2:k="half note"
break
case 4:k="quarter note"
break
case 8:k="eighth note"
break
default:k="sixteenth note"
break}m=k}l.r.textContent="Beats per minute, counting each "+m},
a2(){return this.bC(!1)},
bE(){var s=this,r=v.G,q=s.cV.d6(A.M(A.b(r.performance).now())),p=s.bW
if(p!=null)r.clearTimeout(p)
if(q==null){s.C("Tap again in time with the beat.")
return}s.E(q)
s.bW=A.o(r.setTimeout(A.aD(new A.dg(s)),900))},
cv(){var s,r=this,q=r.B(A.t(r.ay.value))
if(q==null)q=4
s=r.B(A.t(r.ch.value))
r.aX(A.al(q,s==null?4:s,null))},
aX(a){var s=this,r=s.a,q=a.a===r.b.a&&B.a.L(a.c,"+")===B.a.L(r.b.c,"+")
if(!a.gX())r.f=!1
if(!q)r.c=a.a4()
r.b=a
s.bA()
s.al()
s.a2()
A.a_("ds-last",A.a5(A.f([A.am("last",r)],t.e)))},
bA(){var s,r,q,p,o,n,m,l=this,k=l.a,j=k.b,i=j.a,h=""+i
l.ay.value=h
s=j.b
r=""+s
l.ch.value=r
q=A.k0(i,s)
l.cx.hidden=q.length<2
s=l.CW
s.replaceChildren()
for(i=q.length,p=0;p<q.length;q.length===i||(0,A.T)(q),++p){o=q[p]
n=o.c
n=A.y("option",null,B.a.a5(n,new A.de())?"Every beat":B.a.L(n," + "))
n.setAttribute("value",o.gN())
s.appendChild(n)}s.value=j.gN()
l.db.hidden=!j.gX()
l.dx.checked=k.f
for(k=A.hn(l.cy),i=k.length,r=h+"/"+r,p=0;p<k.length;k.length===i||(0,A.T)(k),++p){m=k[p]
if(A.t(m.textContent)===r){h=j.gN()
s=A.bl(r)
h=h===(s==null?null:s.gN())}else h=!1
m.setAttribute("aria-pressed",""+h)}},
al(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c="span",b=e.ax
b.replaceChildren()
s=e.aC
B.a.T(s)
r=e.bU
B.a.T(r)
e.aD=null
q=e.a
p=q.b.gaJ()
o=A.fU(p,A.K(p).c)
n=!B.a.a5(q.b.c,new A.cY())
for(p=t.O,m=0;m<q.b.a;m=k){l=A.y("button","cell",d)
l.setAttribute("type","button")
if(n&&o.U(0,m)&&m>0)A.b(l.classList).add("group-start")
k=m+1
l.appendChild(A.y(c,"cell-num",""+k))
j=A.y(c,"cell-mark",d)
j.setAttribute("aria-hidden","true")
l.appendChild(j)
l.appendChild(A.y(c,"cell-level",d))
i=A.f([],p)
if(q.d.c>1){h=A.y(c,"cell-subs",d)
h.setAttribute("aria-hidden","true")
for(g=0;g<q.d.c;++g){f=A.y(c,g===0?"tick is-beat":"tick",d)
h.appendChild(f)
B.a.j(i,f)}l.appendChild(h)}B.a.j(r,i)
A.q(l,"click",new A.cZ(e,m))
b.appendChild(l)
B.a.j(s,l)
e.bq(m)}e.aq(d)},
bq(a){var s,r,q,p,o,n=this.a.c
if(!(a<n.length))return A.j(n,a)
s=n[a]
n=this.aC
if(!(a<n.length))return A.j(n,a)
r=n[a]
for(q=0;q<4;++q){p=B.z[q]
A.C(A.b(r.classList).toggle("lv-"+p.b,p===s))}n=A.hn(r)
if(2>=n.length)return A.j(n,2)
o=s.c
n[2].textContent=o
r.setAttribute("aria-label","Beat "+(a+1)+", "+o+". Press to change.")},
aY(){var s,r=this,q=r.a
r.dy.value=q.d.b
r.fr.hidden=(q.d.c&1)!==0
r.fx.value=""+q.e
s=q.e
A:{if(50===s){q="Straight (50%)"
break A}if(s>=66&&s<=68){q="Triplet swing ("+s+"%)"
break A}if(75===s){q="Dotted feel (75%)"
break A}q=""+s+"%"
break A}r.fy.textContent=q},
cP(){var s,r,q=t.m,p=A.d("speed-on",q),o=A.d("speed-step",q),n=A.d("speed-every",q),m=A.d("speed-target",q),l=A.d("gap-on",q),k=A.d("gap-play",q),j=A.d("gap-mute",q),i=new A.dj(this,p,o,n,m,l,k,j)
for(q=[p,o,n,m,l,k,j],s=q.length,r=0;r<s;++r)A.q(q[r],"change",i)
i.$0()},
bB(a){var s,r,q=this,p=q.x2,o=q.b
p.hidden=!o.a
if(!o.a)return
s=a==null
r=s?0:Math.max(0,a.c-q.gI().e)
p.textContent=o.d5(s?q.a.a:q.gI().d,r)},
az(){return this.bB(null)},
cO(){var s=this
s.F=A.hE(A.fy("ds-presets"))
A.d("preset-form",t.m).addEventListener("submit",A.Y(new A.di(s)))
A.q(s.x1,"click",s.gcL())
s.cG()
s.av()},
cE(){var s,r,q=this,p={},o=q.y1,n=A.fa(A.t(o.value))
p.a=n
if(n.length===0){s=q.a
p.a=""+s.a+" BPM "+s.b.gY()}r=B.a.bL(q.F,new A.dc(p))
s=A.kg(q.F,A.am(p.a,q.a))
q.F=s
A.a_("ds-presets",A.a5(s))
o.value=""
q.av()
p=p.a
q.C(r?"Updated \u201c"+p+"\u201d.":"Saved \u201c"+p+"\u201d.")},
av(){var s,r,q,p=this,o=p.RG
o.replaceChildren()
for(s=p.F,r=s.length,q=0;q<s.length;s.length===r||(0,A.T)(s),++q)o.appendChild(p.cz(s[q]))
p.rx.hidden=p.F.length!==0},
ck(a){var s,r,q=this,p=B.a.d_(q.F,new A.d0(a))
if(p<0)return
s=A.bi(q.F,t.b)
B.a.aH(s,p)
q.F=s
A.a_("ds-presets",A.a5(s))
q.av()
q.b2=new A.b_(p,a)
s="Deleted \u201c"+a.a
q.to.textContent=s+"\u201d."
q.ry.hidden=!1
q.x1.focus()
q.C(s+"\u201d. Press Undo to bring it back.")
r=q.aE
if(r!=null)v.G.clearTimeout(r)
q.aE=A.o(v.G.setTimeout(A.aD(q.gcs()),1e4))},
cM(){var s,r,q,p,o=this,n=o.b2
if(n==null)return
s=n.a
r=n.b
q=A.bi(o.F,t.b)
p=A.o(Math.min(s,o.F.length))
A.K(q).c.a(r)
q.$flags&1&&A.b7(q,"insert",2)
if(p<0||p>q.length)A.eS(A.fc(p,null))
q.splice(p,0,r)
o.F=q
A.a_("ds-presets",A.a5(q))
o.av()
o.bn()
o.C("Restored \u201c"+r.a+"\u201d.")},
bn(){var s,r=this
r.b2=null
s=r.aE
if(s!=null)v.G.clearTimeout(s)
r.aE=null
if(A.X(A.b(v.G.document).activeElement)===r.x1)r.y1.focus()
r.ry.hidden=!0},
cG(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=null,a5="spot-group"
for(s=this.xr,r=t.bt,q=t.b5,p=t.s,o=0;o<4;++o){n=B.I[o]
m=A.y("details",a5,a4)
if(n===B.a.gaF(B.I))m.setAttribute("open","")
m.appendChild(A.y("summary",a4,n.c))
l=A.y("ul","presets",a4)
for(k=r.a(new A.df(n)),j=B.a.gv(B.H),k=new A.az(j,k,q);k.m();){i=j.gn()
h=A.bl(i.w)
if(h==null)h=A.al(4,4,a4)
g=i.b
f=i.d
e=h.a4()
d=i.f
c=A.f([""+f+" BPM","usual "+i.c],p)
i=i.r
if(i.length!==0)c.push(i)
l.appendChild(this.bt(new A.ab(g,f,h,e,d,50,!1),!0,B.a.L(c," \xb7 ")))}m.appendChild(l)
s.appendChild(m)}b=A.y("details",a5,a4)
b.appendChild(A.y("summary",a4,"Sources and how to read them"))
b.appendChild(A.y("p","hint","Ranges are quoted from these pages as of 9 December 2026. The Tempo article says its Italian marks are very rough and vary widely between composers and works, and some sources disagree on other styles too, so treat each one as a starting point. \u201cExamples\u201d means the source gives the tempos of example grooves rather than a range. Rock, pop, ballads, contemporary R&B, bossa nova, reggae, ska, cumbia, songo, cha-cha-ch\xe1 and reggaeton are left out until a source states a tempo for them."))
a=A.f7(t.N)
a0=A.y("ul","spot-sources",a4)
r=t.r
q=A.f([],r)
for(o=0;o<27;++o){a1=B.H[o]
p=A.f([a1.e],r)
k=a1.x
if(k!=null)p.push(k)
B.a.bK(q,p)}r=q.length
o=0
for(;o<q.length;q.length===r||(0,A.T)(q),++o){a2=q[o]
p=a2.b
if(!a.j(0,p))continue
a3=A.y("a",a4,a2.a)
a3.setAttribute("href",p)
p=A.y("li",a4,a4)
p.appendChild(a3)
a0.appendChild(p)}b.appendChild(a0)
s.appendChild(b)},
bt(a,b,c){var s,r,q=A.y("li","preset",null),p=A.y("button","preset-load",null)
p.setAttribute("type","button")
s=a.a
p.appendChild(A.y("span","preset-name",s))
p.appendChild(A.y("span","preset-sum",c==null?a.gbb():c))
A.q(p,"click",new A.da(this,a))
q.appendChild(p)
if(!b){r=A.y("button","preset-del","\xd7")
r.setAttribute("type","button")
r.setAttribute("aria-label","Delete \u201c"+s+"\u201d")
A.q(r,"click",new A.db(this,a))
q.appendChild(r)}return q},
cz(a){return this.bt(a,!1,null)},
cC(){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=A.hE(A.fy("ds-last"))
if(g.length!==0)B.a.gaF(g).bM(h.a)
try{j=A.fy("ds-prefs")
s=B.r.bQ(j==null?"{}":j,null)
if(s instanceof A.A){r=s.p(0,"sound")
q=null
if(typeof r=="string"){q=r
j=B.a.U(B.Y,q)}else j=!1
if(j)h.y2=q
p=s.p(0,"volume")
o=null
if(typeof p=="number"){o=p
h.W=J.eZ(o,0,1)}n=s.p(0,"subVolume")
m=null
if(typeof n=="number"){m=n
h.ae=J.eZ(m,0,1)}h.af=J.a7(s.p(0,"haptics"),!0)
h.ag=J.a7(s.p(0,"bigFlash"),!0)
l=s.p(0,"countIn")
k=null
if(A.fn(l)){k=l
h.O=J.eZ(k,0,2)}}}catch(i){if(!(A.a6(i) instanceof A.ba))throw i}},
a1(){var s=this
return A.a_("ds-prefs",B.r.bR(A.f6(["sound",s.y2,"volume",s.W,"subVolume",s.ae,"haptics",s.af,"bigFlash",s.ag,"countIn",s.O],t.N,t.K),null))},
bz(){var s=this
s.bA()
s.al()
s.aY()
s.a2()
s.go.value=s.y2
s.id.value=""+B.f.D(s.W*100)
s.k1.value=""+B.f.D(s.ae*100)
s.k3.checked=s.af
s.k4.checked=s.ag
s.ok.value=""+s.O},
cN(){A.b(v.G.document).addEventListener("keydown",A.Y(new A.dh(this)))},
d9(){var s,r,q,p,o,n,m,l,k,j=this
if(j.H){j.H=!1
s=j.aB
if(s!=null)v.G.clearInterval(s)
r=j.ai
if(r!=null)v.G.cancelAnimationFrame(r)
q=j.P
if(q!=null)q.disconnect()
j.P=null
q=j.J
if(q!=null)A.b(q.suspend())
B.a.T(j.a6)
j.a7.c2()
q=j.a
p=q.a
o=j.b
if(o.a)q.a=j.gI().d
j.aq(null)
j.aw(!1)
j.a2()
j.az()
j.C(o.a?"Stopped. You reached "+p+" BPM.":"Stopped.")}else{n=j.J
if(n==null)n=j.J=A.b(new v.G.AudioContext())
A.fB()
A.b(n.resume())
q=A.b(n.createGain())
A.b(q.connect(A.b(n.destination)))
j.P=q
A.b(q.gain).value=j.W
j.H=!0
q=j.gI()
o=j.O
q.f=o
q.Q=q.x=q.y=q.z=q.e=0
m=q.a
q.d=m.a
q.w=0
q.r=Math.max(0,o)*m.b.c.length
B.a.T(j.a6)
j.ah=null
j.aA=A.M(n.currentTime)+0.08
j.aZ()
m=v.G
l=j.a8
if(l===$){k=A.aD(j.gbH())
j.a8!==$&&A.fD()
j.a8=k
l=k}j.aB=A.o(m.setInterval(l,25))
j.ai=A.o(m.requestAnimationFrame(j.gaO()))
j.aw(!0)
j.a7.a3()
q=j.O
if(q>0){o=q===1?"":"s"
m=j.a
m="Counting in "+q+" bar"+o+", then playing at "+m.a+" BPM, "+m.b.gY()+"."
q=m}else{q=j.a
q="Playing at "+q.a+" BPM, "+q.b.gY()+"."}j.C(q)}return null},
cI(){var s,r,q,p,o,n=this,m=n.J
if(m==null)m=n.J=A.b(new v.G.AudioContext())
A.fB()
A.b(m.resume())
s=A.b(m.createGain())
A.b(s.connect(A.b(m.destination)))
n.P=s
A.b(s.gain).value=n.W
n.H=!0
s=n.gI()
r=n.O
s.f=r
s.Q=s.x=s.y=s.z=s.e=0
q=s.a
s.d=q.a
s.w=0
s.r=Math.max(0,r)*q.b.c.length
B.a.T(n.a6)
n.ah=null
n.aA=A.M(m.currentTime)+0.08
n.aZ()
q=v.G
p=n.a8
if(p===$){o=A.aD(n.gbH())
n.a8!==$&&A.fD()
n.a8=o
p=o}n.aB=A.o(q.setInterval(p,25))
n.ai=A.o(q.requestAnimationFrame(n.gaO()))
n.aw(!0)
n.a7.a3()
s=n.O
if(s>0){r=s===1?"":"s"
q=n.a
q="Counting in "+s+" bar"+r+", then playing at "+q.a+" BPM, "+q.b.gY()+"."
s=q}else{s=n.a
s="Playing at "+s.a+" BPM, "+s.b.gY()+"."}n.C(s)},
cJ(){var s,r,q,p,o,n=this
n.H=!1
s=n.aB
if(s!=null)v.G.clearInterval(s)
r=n.ai
if(r!=null)v.G.cancelAnimationFrame(r)
q=n.P
if(q!=null)q.disconnect()
n.P=null
q=n.J
if(q!=null)A.b(q.suspend())
B.a.T(n.a6)
n.a7.c2()
q=n.a
p=q.a
o=n.b
if(o.a)q.a=n.gI().d
n.aq(null)
n.aw(!1)
n.a2()
n.az()
n.C(o.a?"Stopped. You reached "+p+" BPM.":"Stopped.")},
aw(a){var s,r,q,p,o,n
for(s=[this.x,this.z],r=s.length,q=""+a,p=0;p<r;++p){o=s[p]
n=a?"Stop":"Start"
o.textContent=n
o.setAttribute("aria-pressed",q)
A.C(A.b(o.classList).toggle("is-running",a))}},
b9(){var s=A.b(this.x.getBoundingClientRect()),r=A.M(s.bottom)>0&&A.M(s.top)<A.M(v.G.innerHeight),q=this.y
if(A.C(q.hidden)===r)return
q.hidden=r
A.C(A.b(A.b(A.b(v.G.document).body).classList).toggle("has-transport",!r))},
aZ(){var s,r,q,p,o,n,m=this,l=m.J,k=m.P
if(!m.H||l==null||k==null)return
s=A.C(A.b(v.G.document).hidden)?1.5:0.12
for(r=m.a6;;){q=m.ah
if(q==null)q=m.gI().d3()
p=m.aA
o=q.a
n=p+o
if(n<A.M(l.currentTime)){p+=A.M(l.currentTime)+0.05-n
m.aA=p
n=p+o}if(n>=A.M(l.currentTime)+s){m.ah=q
break}m.ah=null
m.aV(l,k,q.b,n)
B.a.j(r,new A.b_(n,q))}while(r.length>128)B.a.aH(r,0)},
aV(a,b,c,d){var s,r,q,p,o,n,m=this
switch(c.a){case 0:s=1
break
case 1:s=0.6
break
case 2:s=0.24
break
case 3:s=0.36*m.ae
break
case 4:s=0
break
default:s=null}if(s<0.005)return
r=c===B.o
q=c===B.B
switch(m.y2){case"beep":if(r)p=1760
else p=q?880:1320
m.bJ(a,b,"sine",p,s,d,0.05)
break
case"stick":if(r)p=3200
else p=q?1800:2500
m.bp(a,b,p,s*1.4,d)
break
default:if(r)o=1250
else o=q?760:950
n=A.b(a.createBiquadFilter())
n.type="bandpass"
A.b(n.connect(b))
A.b(n.frequency).value=o
A.b(n.Q).value=6
m.bJ(a,n,"triangle",o,s*2.2,d,0.04)
m.bp(a,b,o*2,s*0.25,d)}},
bJ(a,b,c,d,e,f,g){var s,r,q,p=A.b(a.createOscillator())
p.type=c
s=A.b(a.createGain())
A.b(p.frequency).value=d
r=A.b(s.gain)
A.b(r.setValueAtTime(e,f))
q=f+g
A.b(r.exponentialRampToValueAtTime(0.0001,q))
A.b(A.b(p.connect(s)).connect(b))
p.start(f)
p.stop(q+0.01)},
bp(a,b,c,d,e){var s,r,q,p,o=this.bS
if(o==null)o=this.bS=this.ct(a)
s=A.b(a.createBufferSource())
s.buffer=o
r=A.b(a.createBiquadFilter())
r.type="bandpass"
A.b(r.frequency).value=c
A.b(r.Q).value=1.5
q=A.b(a.createGain())
p=A.b(q.gain)
A.b(p.setValueAtTime(d,e))
A.b(p.exponentialRampToValueAtTime(0.0001,e+0.03))
A.b(A.b(A.b(s.connect(r)).connect(q)).connect(b))
s.start(e)
s.stop(e+0.04)},
ct(a){var s,r,q=B.f.D(A.M(a.sampleRate)*0.05),p=A.b(a.createBuffer(1,q,A.M(a.sampleRate))),o=t.E.a(p.getChannelData(0)),n=new A.ej()
n.c9(7)
for(s=0;s<q;++s){r=n.d4()
o.$flags&2&&A.b7(o)
if(!(s<o.length))return A.j(o,s)
o[s]=r*2-1}return p},
cm(a){var s,r,q,p,o,n=this
A.M(a)
s=n.J
if(!n.H||s==null)return
r=n.a6
q=null
p=null
for(;;){if(!(r.length!==0&&B.a.gaF(r).a<=A.M(s.currentTime)))break
o=B.a.aH(r,0).b
if(o.e===0)q=o
p=o}if(q!=null)n.aq(q)
if(p!=null)n.bo(p)
n.ai=A.o(v.G.requestAnimationFrame(n.gaO()))},
aq(a){var s,r,q,p,o,n,m,l,k,j=this,i=a==null,h=i?null:a.d
if(h==null)h=-1
if(i){for(i=j.aC,s=i.length,r=0;r<i.length;i.length===s||(0,A.T)(i),++r)A.C(A.b(i[r].classList).toggle("is-on",!1))
j.bo(null)
j.as.className="flash"
j.at.textContent="Not playing"
return}for(i=j.aC,s=a.r,q=!s,p=0;p<i.length;++p){o=A.b(i[p].classList)
n=q&&p===h
A.C(o.toggle("is-on",n))}m=q&&j.c.bZ(a.c)
if(s)i="Count-in \xb7 "+a.w+" of "+a.x
else{i=a.c+1
i=m?"Bar "+i+" \xb7 silent: keep the time going":"Bar "+i+" \xb7 Beat "+(h+1)+" of "+j.a.b.a}j.at.textContent=i
l=a.b
A:{if(B.o===l){i="is-accent"
break A}if(B.x===l||B.B===l){i="is-normal"
break A}if(B.M===l){i="is-ghost"
break A}if(B.p===l){i="is-silent"
break A}i=null}s=j.ag&&l!==B.p?" is-big":""
j.as.className="flash "+i+s
k=j.bT
if(k!=null)v.G.clearTimeout(k)
i=v.G
j.bT=A.o(i.setTimeout(A.aD(new A.d9(j)),90))
if(j.af&&l!==B.p)A.kh(l===B.o?45:20)
if(j.b.a&&a.d===0&&q)j.bB(a)
if(a.f!==j.bV&&A.X(A.b(i.document).activeElement)!==j.e)j.a2()},
bo(a){var s,r,q,p=this,o=p.aD
if(o!=null)A.b(o.classList).remove("is-on")
p.aD=null
if(a==null||a.r)return
o=a.d
s=p.bU
r=s.length
if(o>=r)return
if(!(o>=0))return A.j(s,o)
q=s[o]
o=a.e
if(o>=q.length)return
o=q[o]
A.b(o.classList).add("is-on")
p.aD=o},
C(a){this.R8.textContent=a
return a},
bx(a){var s=this.bX
if(s!=null)v.G.clearTimeout(s)
this.bX=A.o(v.G.setTimeout(A.aD(new A.dd(this,a)),600))}}
A.dk.prototype={
$0(){var s=this.a,r=s.B(A.t(s.f.value))
return s.E(r==null?s.a.a:r)},
$S:0}
A.dl.prototype={
$0(){var s=this.a,r=s.B(A.t(s.e.value))
if(r!=null&&r>=20&&r<=300)s.by(r,!0)},
$S:0}
A.dm.prototype={
$0(){var s=this.a,r=s.B(A.t(s.e.value))
return s.E(r==null?s.a.a:r)},
$S:0}
A.dv.prototype={
$0(){var s=this.a
return s.E(A.fC(s.a.a))},
$S:0}
A.dw.prototype={
$0(){var s=this.a
return s.E(A.fA(s.a.a))},
$S:0}
A.dx.prototype={
$1(a){return this.a.b9()},
$S:3}
A.dy.prototype={
$0(){var s=this.a,r=A.bl(A.t(s.CW.value))
if(r!=null)s.aX(r)},
$S:0}
A.dz.prototype={
$0(){var s=this.a,r=s.a
r.f=A.C(s.dx.checked)
s.a2()
A.a_("ds-last",A.a5(A.f([A.am("last",r)],t.e)))},
$S:0}
A.dA.prototype={
$0(){var s=this.a,r=s.a
r.sc1(r.b.a4())
s.al()
A.a_("ds-last",A.a5(A.f([A.am("last",r)],t.e)))
s.C("Accents reset.")},
$S:0}
A.dB.prototype={
$0(){var s=this.a,r=s.a
r.d=A.h1(A.t(s.dy.value))
s.aY()
s.al()
A.a_("ds-last",A.a5(A.f([A.am("last",r)],t.e)))},
$S:0}
A.dC.prototype={
$0(){var s=this.a,r=s.a,q=s.B(A.t(s.fx.value))
r.e=q==null?50:q
s.aY()
A.a_("ds-last",A.a5(A.f([A.am("last",r)],t.e)))},
$S:0}
A.dn.prototype={
$0(){var s,r,q,p=this.a
p.y2=A.t(p.go.value)
p.a1()
if(!p.H){s=p.J
if(s==null)s=p.J=A.b(new v.G.AudioContext())
A.fB()
A.b(s.resume())
r=A.b(s.createGain())
A.b(r.connect(A.b(s.destination)))
A.b(r.gain).value=p.W
q=A.M(s.currentTime)+0.05
p.aV(s,r,B.o,q)
p.aV(s,r,B.x,q+0.25)}},
$S:0}
A.dp.prototype={
$0(){var s,r=this.a,q=r.B(A.t(r.id.value))
q=(q==null?80:q)/100
r.W=q
s=r.P
if(s!=null)A.b(s.gain).value=q
r.a1()},
$S:0}
A.dq.prototype={
$0(){var s=this.a,r=s.B(A.t(s.k1.value))
s.ae=(r==null?60:r)/100
s.a1()},
$S:0}
A.dr.prototype={
$0(){var s=this.a
s.af=A.C(s.k3.checked)
s.a1()},
$S:0}
A.ds.prototype={
$0(){var s=this.a,r=s.B(A.t(s.ok.value))
s.O=B.b.u(r==null?0:r,0,2)
s.a1()},
$S:0}
A.dt.prototype={
$0(){var s=this.a
s.ag=A.C(s.k4.checked)
s.a1()},
$S:0}
A.du.prototype={
$1(a){var s
if(!A.C(A.b(v.G.document).hidden)){s=this.a
s=s.H&&s.a7.b}else s=!1
if(s)this.a.a7.a3()},
$S:28}
A.d_.prototype={
$0(){var s=this.a,r=this.b,q=A.bl(r)
q.toString
s.aX(q)
s.C("Time signature "+A.bl(r).gY()+".")},
$S:0}
A.d8.prototype={
$0(){var s,r=this.a,q=r.b
if(q!=null)v.G.clearTimeout(q)
s=r.a
if(s!=null)v.G.clearInterval(s)
r.b=r.a=null},
$S:0}
A.d3.prototype={
$1(a){var s,r,q,p=this
if(A.o(A.b(a).button)!==0)return
p.c.$0()
s=p.b
r=p.d
s.E(s.a.a+r)
q=p.a
q.c=0
q.b=A.o(v.G.setTimeout(A.aD(new A.d2(q,s,r)),450))},
$S:2}
A.d2.prototype={
$0(){var s=this.a
s.a=A.o(v.G.setInterval(A.aD(new A.d1(s,this.b,this.c)),90))},
$S:4}
A.d1.prototype={
$0(){var s=this.b,r=++this.a.c>10?2:1
return s.E(s.a.a+this.c*r)},
$S:0}
A.d4.prototype={
$1(a){return this.a.$0()},
$S:3}
A.d5.prototype={
$1(a){return A.b(a).preventDefault()},
$S:12}
A.d6.prototype={
$1(a){return A.b(a).preventDefault()},
$S:12}
A.d7.prototype={
$1(a){var s
if(A.o(A.b(a).detail)===0){s=this.a
s.E(s.a.a+this.b)}},
$S:2}
A.dg.prototype={
$0(){var s=this.a
return s.C("Tempo set to "+s.a.a+" BPM.")},
$S:0}
A.de.prototype={
$1(a){return A.o(a)===1},
$S:1}
A.cY.prototype={
$1(a){return A.o(a)===1},
$S:1}
A.cZ.prototype={
$0(){var s=this.a,r=s.a,q=r.c,p=this.b
if(!(p<q.length))return A.j(q,p)
B.a.A(q,p,B.z[(q[p].a+1)%4])
s.bq(p)
A.a_("ds-last",A.a5(A.f([A.am("last",r)],t.e)))
r=r.c
if(!(p<r.length))return A.j(r,p)
s.C("Beat "+(p+1)+": "+r[p].c+".")},
$S:0}
A.dj.prototype={
$0(){var s,r=this,q=r.a,p=q.b
p.a=A.C(r.b.checked)
s=q.B(A.t(r.c.value))
p.b=B.b.u(s==null?4:s,-50,50)
s=q.B(A.t(r.d.value))
p.c=B.b.u(s==null?4:s,1,64)
s=q.B(A.t(r.e.value))
p.d=B.b.u(B.b.D(s==null?140:s),20,300)
p=q.c
p.a=A.C(r.f.checked)
s=q.B(A.t(r.r.value))
p.b=B.b.u(s==null?2:s,1,64)
s=q.B(A.t(r.w.value))
p.c=B.b.u(s==null?2:s,1,64)
q.gI().b7()
q.az()},
$S:0}
A.di.prototype={
$1(a){A.b(a).preventDefault()
this.a.cE()},
$S:2}
A.dc.prototype={
$1(a){return t.b.a(a).a.toLowerCase()===this.a.a.toLowerCase()},
$S:13}
A.d0.prototype={
$1(a){return t.b.a(a).a===this.a.a},
$S:13}
A.df.prototype={
$1(a){return t.I.a(a).a===this.a},
$S:29}
A.da.prototype={
$0(){var s=this.b,r=this.a,q=r.a
s.bM(q)
r.gI().b7()
r.bz()
A.a_("ds-last",A.a5(A.f([A.am("last",q)],t.e)))
r.C("Loaded \u201c"+s.a+"\u201d: "+s.gbb()+".")},
$S:0}
A.db.prototype={
$0(){return this.a.ck(this.b)},
$S:0}
A.dh.prototype={
$1(a){var s,r,q,p,o,n=this
A.b(a)
if(A.C(a.ctrlKey)||A.C(a.metaKey)||A.C(a.altKey))return
s=A.X(a.target)
r=s==null?null:A.t(s.tagName)
if(r==null)r=""
s=!(r==="INPUT"||r==="SELECT"||r==="TEXTAREA")
q=!s||r==="BUTTON"||r==="A"||r==="SUMMARY"
A:{p=A.t(a.key)
if(" "===p&&!q){a.preventDefault()
s=n.a
if(s.H)s.cJ()
else s.cI()
break A}if("ArrowUp"===p&&s){a.preventDefault()
s=n.a
o=s.a
if(A.C(a.shiftKey))s.E(A.fA(o.a))
else s.E(o.a+1)
s.bx(""+o.a+" BPM")
break A}if("ArrowDown"===p&&s){a.preventDefault()
s=n.a
o=s.a
if(A.C(a.shiftKey))s.E(A.fC(o.a))
else s.E(o.a+-1)
s.bx(""+o.a+" BPM")
break A}if(("t"===p||"T"===p)&&s&&!A.C(a.repeat))n.a.bE()}},
$S:2}
A.d9.prototype={
$0(){return A.b(this.a.as.classList).add("is-fading")},
$S:0}
A.dd.prototype={
$0(){return this.a.C(this.b)},
$S:0}
A.eA.prototype={
$2(a,b){var s,r,q,p,o,n
t.aH.a(b)
s=this.a
if(s.a>=12)return
if(a===0){s.j(0,B.a.L(b,"+"))
return}for(s=[2,3],r=s.length,q=t.S,p=0;p<r;++p){o=s[p]
if(o<=a&&a-o!==1){n=A.bi(b,q)
n.push(o)
this.$2(a-o,n)}}},
$S:30};(function aliases(){var s=J.ak.prototype
s.c7=s.i})();(function installTearOffs(){var s=hunkHelpers._static_1,r=hunkHelpers._static_0,q=hunkHelpers._instance_0u,p=hunkHelpers._instance_1u
s(A,"jP","iJ",6)
s(A,"jQ","iK",6)
s(A,"jR","iL",6)
r(A,"hB","jJ",0)
s(A,"jT","je",7)
var o
q(o=A.ca.prototype,"gcK","bE",0)
q(o,"gcu","cv",0)
q(o,"gcL","cM",0)
q(o,"gcs","bn",0)
q(o,"gd8","d9",0)
q(o,"gdc","b9",0)
q(o,"gbH","aZ",0)
p(o,"gcl","cm",27)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.i,null)
q(A.i,[A.f4,J.c2,A.bs,J.aq,A.w,A.dH,A.e,A.av,A.bj,A.az,A.L,A.ag,A.dO,A.dE,A.b9,A.bF,A.ah,A.A,A.cQ,A.bh,A.c6,A.ei,A.a3,A.cv,A.en,A.el,A.cr,A.U,A.ct,A.af,A.D,A.cs,A.cz,A.dX,A.bz,A.aT,A.cy,A.aB,A.v,A.bW,A.bY,A.eg,A.bZ,A.e2,A.bt,A.e3,A.ba,A.B,A.cA,A.aU,A.dD,A.ej,A.ab,A.H,A.l,A.bk,A.cG,A.dJ,A.cF,A.b8,A.dI,A.dN,A.dU,A.ca])
q(J.c2,[J.c4,J.bc,J.be,J.bd,J.bf,J.aL,J.aM])
q(J.be,[J.ak,J.n,A.aO,A.bo])
q(J.ak,[J.cj,J.aV,J.aj])
r(J.c3,A.bs)
r(J.cK,J.n)
q(J.aL,[J.bb,J.c5])
q(A.w,[A.c9,A.ad,A.c7,A.cq,A.cm,A.cu,A.bg,A.bS,A.a1,A.bv,A.cp,A.bu,A.bX])
q(A.e,[A.h,A.a9,A.dW])
q(A.h,[A.a2,A.au,A.by])
r(A.ar,A.a9)
q(A.a2,[A.aa,A.cx])
q(A.ag,[A.aY,A.aZ])
r(A.b_,A.aY)
r(A.N,A.aZ)
r(A.bq,A.ad)
q(A.ah,[A.bU,A.bV,A.co,A.eB,A.eD,A.e_,A.dZ,A.er,A.ec,A.eF,A.eP,A.eQ,A.ex,A.eH,A.eM,A.cO,A.dK,A.cS,A.cW,A.cX,A.cU,A.cV,A.eL,A.eK,A.eR,A.eT,A.dx,A.du,A.d3,A.d4,A.d5,A.d6,A.d7,A.de,A.cY,A.di,A.dc,A.d0,A.df,A.dh])
q(A.co,[A.cn,A.aK])
q(A.A,[A.at,A.bx,A.cw])
q(A.bV,[A.eC,A.es,A.ew,A.ed,A.cR,A.eh,A.cT,A.eA])
q(A.bo,[A.cb,A.aQ])
q(A.aQ,[A.bA,A.bC])
r(A.bB,A.bA)
r(A.bm,A.bB)
r(A.bD,A.bC)
r(A.bn,A.bD)
q(A.bm,[A.aP,A.cc])
q(A.bn,[A.cd,A.ce,A.cf,A.cg,A.ch,A.bp,A.ci])
r(A.bG,A.cu)
q(A.bU,[A.e0,A.e1,A.em,A.e4,A.e8,A.e7,A.e6,A.e5,A.eb,A.ea,A.e9,A.dY,A.ev,A.eI,A.eN,A.cP,A.dL,A.dV,A.eX,A.eW,A.eU,A.eV,A.dk,A.dl,A.dm,A.dv,A.dw,A.dy,A.dz,A.dA,A.dB,A.dC,A.dn,A.dp,A.dq,A.dr,A.ds,A.dt,A.d_,A.d8,A.d2,A.d1,A.dg,A.cZ,A.dj,A.da,A.db,A.d9,A.dd])
r(A.bw,A.ct)
r(A.aX,A.bx)
r(A.bE,A.aT)
r(A.aA,A.bE)
r(A.c8,A.bg)
r(A.cL,A.bW)
q(A.bY,[A.cN,A.cM])
r(A.ef,A.eg)
q(A.a1,[A.br,A.c1])
q(A.e2,[A.ax,A.Q,A.ay,A.J])
s(A.bA,A.v)
s(A.bB,A.L)
s(A.bC,A.v)
s(A.bD,A.L)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{a:"int",k:"double",aI:"num",z:"String",F:"bool",B:"Null",m:"List",i:"Object",aN:"Map",u:"JSObject"},mangledNames:{},types:["~()","F(a)","B(u)","~(i?)","B()","~(@)","~(~())","@(@)","B(@)","~(i?,i?)","i?(i?)","a()","~(u)","F(ab)","@(@,z)","@(z)","B(~())","B(@,an)","~(a,@)","B(i,an)","F(Q)","Q()","F(J)","J()","a(a,a)","B(i)","a8<~>()","~(k)","B(i?)","F(l)","~(a,m<a>)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.b_&&a.b(c.a)&&b.b(c.b),"4;":a=>b=>b instanceof A.N&&A.ka(a,b.a)}}
A.j4(v.typeUniverse,JSON.parse('{"cj":"ak","aV":"ak","aj":"ak","km":"aO","c4":{"F":[],"p":[]},"bc":{"p":[]},"be":{"u":[]},"ak":{"u":[]},"n":{"m":["1"],"h":["1"],"u":[],"e":["1"]},"c3":{"bs":[]},"cK":{"n":["1"],"m":["1"],"h":["1"],"u":[],"e":["1"]},"aq":{"V":["1"]},"aL":{"k":[],"aI":[]},"bb":{"k":[],"a":[],"aI":[],"p":[]},"c5":{"k":[],"aI":[],"p":[]},"aM":{"z":[],"dF":[],"p":[]},"c9":{"w":[]},"h":{"e":["1"]},"a2":{"h":["1"],"e":["1"]},"av":{"V":["1"]},"a9":{"e":["2"],"e.E":"2"},"ar":{"a9":["1","2"],"h":["2"],"e":["2"],"e.E":"2"},"bj":{"V":["2"]},"aa":{"a2":["2"],"h":["2"],"e":["2"],"a2.E":"2","e.E":"2"},"dW":{"e":["1"],"e.E":"1"},"az":{"V":["1"]},"b_":{"aY":[],"ag":[]},"N":{"aZ":[],"ag":[]},"bq":{"ad":[],"w":[]},"c7":{"w":[]},"cq":{"w":[]},"bF":{"an":[]},"ah":{"as":[]},"bU":{"as":[]},"bV":{"as":[]},"co":{"as":[]},"cn":{"as":[]},"aK":{"as":[]},"cm":{"w":[]},"at":{"A":["1","2"],"fT":["1","2"],"aN":["1","2"],"A.K":"1","A.V":"2"},"au":{"h":["1"],"e":["1"],"e.E":"1"},"bh":{"V":["1"]},"aY":{"ag":[]},"aZ":{"ag":[]},"c6":{"iD":[],"dF":[]},"aP":{"cD":[],"v":["k"],"m":["k"],"P":["k"],"h":["k"],"u":[],"e":["k"],"L":["k"],"p":[],"v.E":"k"},"aO":{"u":[],"f0":[],"p":[]},"bo":{"u":[]},"cb":{"f1":[],"u":[],"p":[]},"aQ":{"P":["1"],"u":[]},"bm":{"v":["k"],"m":["k"],"P":["k"],"h":["k"],"u":[],"e":["k"],"L":["k"]},"bn":{"v":["a"],"m":["a"],"P":["a"],"h":["a"],"u":[],"e":["a"],"L":["a"]},"cc":{"cE":[],"v":["k"],"m":["k"],"P":["k"],"h":["k"],"u":[],"e":["k"],"L":["k"],"p":[],"v.E":"k"},"cd":{"cH":[],"v":["a"],"m":["a"],"P":["a"],"h":["a"],"u":[],"e":["a"],"L":["a"],"p":[],"v.E":"a"},"ce":{"cI":[],"v":["a"],"m":["a"],"P":["a"],"h":["a"],"u":[],"e":["a"],"L":["a"],"p":[],"v.E":"a"},"cf":{"cJ":[],"v":["a"],"m":["a"],"P":["a"],"h":["a"],"u":[],"e":["a"],"L":["a"],"p":[],"v.E":"a"},"cg":{"dQ":[],"v":["a"],"m":["a"],"P":["a"],"h":["a"],"u":[],"e":["a"],"L":["a"],"p":[],"v.E":"a"},"ch":{"dR":[],"v":["a"],"m":["a"],"P":["a"],"h":["a"],"u":[],"e":["a"],"L":["a"],"p":[],"v.E":"a"},"bp":{"dS":[],"v":["a"],"m":["a"],"P":["a"],"h":["a"],"u":[],"e":["a"],"L":["a"],"p":[],"v.E":"a"},"ci":{"dT":[],"v":["a"],"m":["a"],"P":["a"],"h":["a"],"u":[],"e":["a"],"L":["a"],"p":[],"v.E":"a"},"cu":{"w":[]},"bG":{"ad":[],"w":[]},"U":{"w":[]},"bw":{"ct":["1"]},"D":{"a8":["1"]},"bx":{"A":["1","2"],"aN":["1","2"]},"aX":{"bx":["1","2"],"A":["1","2"],"aN":["1","2"],"A.K":"1","A.V":"2"},"by":{"h":["1"],"e":["1"],"e.E":"1"},"bz":{"V":["1"]},"aA":{"aT":["1"],"h":["1"],"e":["1"]},"aB":{"V":["1"]},"A":{"aN":["1","2"]},"aT":{"h":["1"],"e":["1"]},"bE":{"aT":["1"],"h":["1"],"e":["1"]},"cw":{"A":["z","@"],"aN":["z","@"],"A.K":"z","A.V":"@"},"cx":{"a2":["z"],"h":["z"],"e":["z"],"a2.E":"z","e.E":"z"},"bg":{"w":[]},"c8":{"w":[]},"k":{"aI":[]},"a":{"aI":[]},"m":{"h":["1"],"e":["1"]},"z":{"dF":[]},"bS":{"w":[]},"ad":{"w":[]},"a1":{"w":[]},"br":{"w":[]},"c1":{"w":[]},"bv":{"w":[]},"cp":{"w":[]},"bu":{"w":[]},"bX":{"w":[]},"bt":{"w":[]},"cA":{"an":[]},"aU":{"iH":[]},"cJ":{"m":["a"],"h":["a"],"e":["a"]},"dT":{"m":["a"],"h":["a"],"e":["a"]},"dS":{"m":["a"],"h":["a"],"e":["a"]},"cH":{"m":["a"],"h":["a"],"e":["a"]},"dQ":{"m":["a"],"h":["a"],"e":["a"]},"cI":{"m":["a"],"h":["a"],"e":["a"]},"dR":{"m":["a"],"h":["a"],"e":["a"]},"cD":{"m":["k"],"h":["k"],"e":["k"]},"cE":{"m":["k"],"h":["k"],"e":["k"]}}'))
A.j3(v.typeUniverse,JSON.parse('{"h":1,"aQ":1,"bE":1,"bW":2,"bY":2}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type"}
var t=(function rtii(){var s=A.b3
return{n:s("U"),J:s("f0"),Y:s("f1"),V:s("h<@>"),C:s("w"),D:s("cD"),q:s("cE"),Z:s("as"),W:s("cH"),k:s("cI"),G:s("cJ"),R:s("e<@>"),O:s("n<u>"),a:s("n<Q>"),d:s("n<m<u>>"),x:s("n<aN<z,i>>"),c:s("n<bk>"),f:s("n<i>"),e:s("n<ab>"),h:s("n<+(k,b8)>"),s:s("n<z>"),r:s("n<H>"),w:s("n<k>"),p:s("n<@>"),t:s("n<a>"),T:s("bc"),m:s("u"),g:s("aj"),da:s("P<@>"),L:s("Q"),B:s("m<Q>"),j:s("m<@>"),aH:s("m<a>"),E:s("aP"),P:s("B"),K:s("i"),b:s("ab"),cY:s("kn"),cD:s("+()"),l:s("an"),N:s("z"),a2:s("J"),I:s("l"),bW:s("p"),b7:s("ad"),c0:s("dQ"),bk:s("dR"),ca:s("dS"),bX:s("dT"),cr:s("aV"),b5:s("az<l>"),_:s("D<@>"),A:s("aX<i?,i?>"),y:s("F"),bG:s("F(i)"),bt:s("F(l)"),i:s("k"),z:s("@"),bd:s("@()"),v:s("@(i)"),Q:s("@(i,an)"),S:s("a"),bc:s("a8<B>?"),aQ:s("u?"),aL:s("m<@>?"),X:s("i?"),aD:s("z?"),F:s("af<@,@>?"),U:s("cy?"),u:s("F?"),dd:s("k?"),a3:s("a?"),ae:s("aI?"),o:s("aI"),H:s("~"),M:s("~()"),cQ:s("~(z,@)"),aS:s("~(a,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.T=J.c2.prototype
B.a=J.n.prototype
B.b=J.bb.prototype
B.f=J.aL.prototype
B.d=J.aM.prototype
B.U=J.aj.prototype
B.V=J.be.prototype
B.K=J.cj.prototype
B.A=J.aV.prototype
B.C=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.N=function() {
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
B.S=function(getTagFallback) {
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
B.O=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.R=function(hooks) {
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
B.Q=function(hooks) {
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
B.P=function(hooks) {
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
B.D=function(hooks) { return hooks; }

B.r=new A.cL()
B.j=new A.dH()
B.m=new A.dX()
B.t=new A.cA()
B.W=new A.cM(null)
B.X=new A.cN(null)
B.E=new A.Q("Accent",0,"accent")
B.F=new A.Q("Ghost",2,"ghost")
B.G=new A.Q("Mute",3,"mute")
B.u=new A.Q("Normal",1,"normal")
B.e=new A.ax("Rock, funk, soul and hip-hop",0,"popSoul")
B.L=new A.H("A drummer\u2019s guide to punk, Drumeo","https://www.drumeo.com/beat/a-drummers-guide-to-punk/")
B.c=new A.J(1,"None (beats only)",0,"none")
B.ak=new A.l(B.e,"Punk rock","examples 142\u2013168",155,B.L,B.c,"","4/4",null)
B.aA=new A.l(B.e,"Pop punk","examples 180\u2013200",190,B.L,B.c,"","4/4",null)
B.q=new A.H("The ultimate guide to soul and funk drumming, Drumeo","https://www.drumeo.com/beat/the-ultimate-guide-to-soul-and-funk-drumming/")
B.w=new A.J(4,"Sixteenth notes (4)",3,"sixteenths")
B.aj=new A.l(B.e,"Funk","examples 98\u2013115",106,B.q,B.w,"","4/4",null)
B.ai=new A.l(B.e,"New Orleans funk","examples 88\u2013100",94,B.q,B.w,"","4/4",null)
B.aB=new A.l(B.e,"Motown","examples 128\u2013171",128,B.q,B.c,"the classic Motown groove at 128","4/4",null)
B.ar=new A.l(B.e,"Neo-soul","examples 70\u201380",75,B.q,B.c,"medium to slow","4/4",null)
B.aD=new A.l(B.e,"Gospel shout","about 150",150,B.q,B.c,"gospel overall: examples 75\u2013163","4/4",null)
B.n=new A.H("Tempo and genre, Ableton Learning Music","https://learningmusic.ableton.com/make-beats/tempo-and-genre.html")
B.ao=new A.l(B.e,"Hip-hop","60\u2013100",80,B.n,B.c,"","4/4",null)
B.l=new A.H("Tempo, Wikipedia","https://en.wikipedia.org/wiki/Tempo")
B.az=new A.l(B.e,"Soul","75\u201390",82,B.l,B.c,"","4/4",null)
B.aG=new A.H("Northern soul, Wikipedia","https://en.wikipedia.org/wiki/Northern_soul")
B.av=new A.l(B.e,"Northern soul","100 and up",104,B.aG,B.c,"","4/4",null)
B.aI=new A.H("Trap music, Wikipedia","https://en.wikipedia.org/wiki/Trap_music")
B.ae=new A.l(B.e,"Trap","50\u201388 half-time",70,B.aI,B.w,"140 counted in full","4/4",null)
B.v=new A.ax("Latin and world",1,"latin")
B.aF=new A.H("Salsa music, Wikipedia","https://en.wikipedia.org/wiki/Salsa_music")
B.an=new A.l(B.v,"Salsa","160\u2013220",190,B.aF,B.c,"","4/4",null)
B.aN=new A.H("Samba (ballroom dance), Wikipedia","https://en.wikipedia.org/wiki/Samba_(ballroom_dance)")
B.at=new A.l(B.v,"Samba (ballroom)","100\u2013104",102,B.aN,B.c,"50\u201352 bars a minute in 2/4","2/4",null)
B.aJ=new A.H("Afrobeats, Wikipedia","https://en.wikipedia.org/wiki/Afrobeats")
B.ay=new A.l(B.v,"Afrobeats","average 114 in 2025",114,B.aJ,B.c,"was 119 in 2015","4/4",null)
B.i=new A.ax("Electronic",2,"electronic")
B.aK=new A.H("House music, Wikipedia","https://en.wikipedia.org/wiki/House_music")
B.ag=new A.l(B.i,"House","115\u2013130",122,B.aK,B.c,"four on the floor","4/4",B.n)
B.aM=new A.H("Techno, Wikipedia","https://en.wikipedia.org/wiki/Techno")
B.aq=new A.l(B.i,"Techno","120\u2013150",132,B.aM,B.c,"Ableton: 120\u2013140","4/4",B.n)
B.aO=new A.H("Trance music, Wikipedia","https://en.wikipedia.org/wiki/Trance_music")
B.af=new A.l(B.i,"Trance","120\u2013150",135,B.aO,B.c,"recent styles 120\u2013135","4/4",null)
B.aP=new A.H("Dubstep, Wikipedia","https://en.wikipedia.org/wiki/Dubstep")
B.al=new A.l(B.i,"Dubstep","132\u2013142",140,B.aP,B.c,"most at 140, half-time feel; Ableton: 135\u2013145","4/4",B.n)
B.aH=new A.H("Drum and bass, Wikipedia","https://en.wikipedia.org/wiki/Drum_and_bass")
B.au=new A.l(B.i,"Drum and bass","160\u2013180",174,B.aH,B.c,"mostly 170\u2013180 since 1996","4/4",B.n)
B.aE=new A.l(B.i,"Dub","60\u201390",75,B.n,B.c,"","4/4",null)
B.aL=new A.H("Downtempo, Wikipedia","https://en.wikipedia.org/wiki/Downtempo")
B.ap=new A.l(B.i,"Downtempo","about 90",90,B.aL,B.c,"","4/4",null)
B.k=new A.ax("Scoring: Italian tempo marks",3,"scoring")
B.as=new A.l(B.k,"Largo","40\u201366",53,B.l,B.c,"","4/4",null)
B.ax=new A.l(B.k,"Adagio","44\u201376",60,B.l,B.c,"","4/4",null)
B.ah=new A.l(B.k,"Andante","56\u2013108",82,B.l,B.c,"","4/4",null)
B.aw=new A.l(B.k,"Moderato","108\u2013120",114,B.l,B.c,"","4/4",null)
B.am=new A.l(B.k,"Allegro","120\u2013156",138,B.l,B.c,"","4/4",null)
B.aC=new A.l(B.k,"Presto","168\u2013200",184,B.l,B.c,"","4/4",null)
B.H=s([B.ak,B.aA,B.aj,B.ai,B.aB,B.ar,B.aD,B.ao,B.az,B.av,B.ae,B.an,B.at,B.ay,B.ag,B.aq,B.af,B.al,B.au,B.aE,B.ap,B.as,B.ax,B.ah,B.aw,B.am,B.aC],A.b3("n<l>"))
B.y=s([2,4,8,16],t.t)
B.I=s([B.e,B.v,B.i,B.k],A.b3("n<ax>"))
B.ac=new A.J(2,"Eighth notes (2)",1,"eighths")
B.ad=new A.J(3,"Triplets (3)",2,"triplets")
B.ab=new A.J(5,"Quintuplets (5)",4,"quintuplets")
B.aa=new A.J(6,"Sextuplets (6)",5,"sextuplets")
B.a9=new A.J(7,"Septuplets (7)",6,"septuplets")
B.a8=new A.J(8,"32nd notes (8)",7,"thirtySeconds")
B.J=s([B.c,B.ac,B.ad,B.w,B.ab,B.aa,B.a9,B.a8],A.b3("n<J>"))
B.Z=new A.N([20,"Grave","slow and solemn","serious, heavy"])
B.a4=new A.N([40,"Largo","slowly and broadly","broad"])
B.a2=new A.N([60,"Larghetto","fairly slowly and broadly","a little broad"])
B.a1=new A.N([66,"Adagio","slowly","at ease"])
B.a_=new A.N([76,"Andante","at a walking pace","walking"])
B.a0=new A.N([108,"Moderato","at a moderate speed","moderate"])
B.a7=new A.N([120,"Allegro","fast and bright","cheerful"])
B.a3=new A.N([156,"Vivace","lively and fast","lively"])
B.a6=new A.N([176,"Presto","very fast","quickly"])
B.a5=new A.N([200,"Prestissimo","as fast as possible","very quickly"])
B.h=s([B.Z,B.a4,B.a2,B.a1,B.a_,B.a0,B.a7,B.a3,B.a6,B.a5],A.b3("n<+(a,z,z,z)>"))
B.Y=s(["wood","beep","stick"],t.s)
B.z=s([B.E,B.u,B.F,B.G],t.a)
B.aQ=A.a4("f0")
B.aR=A.a4("f1")
B.aS=A.a4("cD")
B.aT=A.a4("cE")
B.aU=A.a4("cH")
B.aV=A.a4("cI")
B.aW=A.a4("cJ")
B.aX=A.a4("i")
B.aY=A.a4("dQ")
B.aZ=A.a4("dR")
B.b_=A.a4("dS")
B.b0=A.a4("dT")
B.o=new A.ay(0,"accent")
B.x=new A.ay(1,"normal")
B.M=new A.ay(2,"ghost")
B.B=new A.ay(3,"sub")
B.p=new A.ay(4,"silent")})();(function staticFields(){$.ee=null
$.S=A.f([],t.f)
$.fW=null
$.fI=null
$.fH=null
$.hG=null
$.hA=null
$.hJ=null
$.ey=null
$.eE=null
$.fv=null
$.ek=A.f([],A.b3("n<m<i>?>"))
$.b0=null
$.bM=null
$.bN=null
$.fm=!1
$.x=B.m})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"kl","hN",()=>A.ez("_$dart_dartClosure"))
s($,"kk","eY",()=>A.ez("_$dart_dartClosure_dartJSInterop"))
s($,"kB","hY",()=>A.f([new J.c3()],A.b3("n<bs>")))
s($,"kp","hO",()=>A.ae(A.dP({
toString:function(){return"$receiver$"}})))
s($,"kq","hP",()=>A.ae(A.dP({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"kr","hQ",()=>A.ae(A.dP(null)))
s($,"ks","hR",()=>A.ae(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"kv","hU",()=>A.ae(A.dP(void 0)))
s($,"kw","hV",()=>A.ae(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"ku","hT",()=>A.ae(A.h2(null)))
s($,"kt","hS",()=>A.ae(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"ky","hX",()=>A.ae(A.h2(void 0)))
s($,"kx","hW",()=>A.ae(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"kz","fE",()=>A.iI())
s($,"kA","cB",()=>A.eJ(B.aX))
s($,"kC","fF",()=>{var r,q=t.S,p=A.f7(q)
for(r=20;r<60;r+=2)p.j(0,r)
for(r=60;r<72;r+=3)p.j(0,r)
for(r=72;r<120;r+=4)p.j(0,r)
for(r=120;r<144;r+=6)p.j(0,r)
for(r=144;r<=300;r+=8)p.j(0,r)
p.j(0,300)
return A.f8(p,q)})})();(function nativeSupport(){!function(){var s=function(a){var m={}
m[a]=1
return Object.keys(hunkHelpers.convertToFastObject(m))[0]}
v.getIsolateTag=function(a){return s("___dart_"+a+v.isolateTag)}
var r="___dart_isolate_tags_"
var q=Object[r]||(Object[r]=Object.create(null))
var p="_ZxYxX"
for(var o=0;;o++){var n=s(p+"_"+o+"_")
if(!(n in q)){q[n]=1
v.isolateTag=n
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.aO,SharedArrayBuffer:A.aO,ArrayBufferView:A.bo,DataView:A.cb,Float32Array:A.aP,Float64Array:A.cc,Int16Array:A.cd,Int32Array:A.ce,Int8Array:A.cf,Uint16Array:A.cg,Uint32Array:A.ch,Uint8ClampedArray:A.bp,CanvasPixelArray:A.bp,Uint8Array:A.ci})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.aQ.$nativeSuperclassTag="ArrayBufferView"
A.bA.$nativeSuperclassTag="ArrayBufferView"
A.bB.$nativeSuperclassTag="ArrayBufferView"
A.bm.$nativeSuperclassTag="ArrayBufferView"
A.bC.$nativeSuperclassTag="ArrayBufferView"
A.bD.$nativeSuperclassTag="ArrayBufferView"
A.bn.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$0=function(){return this()}
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$5=function(a,b,c,d,e){return this(a,b,c,d,e)}
Function.prototype.$6=function(a,b,c,d,e,f){return this(a,b,c,d,e,f)}
Function.prototype.$1$1=function(a){return this(a)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.k8
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()