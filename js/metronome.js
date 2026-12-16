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
if(a[b]!==s){A.lH(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.c(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.hk(b)
return new s(c,this)}:function(){if(s===null)s=A.hk(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.hk(a).prototype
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
hs(a,b,c,d){return{i:a,p:b,e:c,x:d}},
hn(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.ho==null){A.lt()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.e(A.hV("Return interceptor for "+A.v(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.eT
if(o==null)o=$.eT=A.fk(n)
p=q[o]}if(p!=null)return p
p=A.lA(a)
if(p!=null)return p
if(typeof a=="function")return B.a7
s=Object.getPrototypeOf(a)
if(s==null)return B.X
if(s===Object.prototype)return B.X
if(typeof q=="function"){o=$.eT
if(o==null)o=$.eT=A.fk(n)
Object.defineProperty(q,o,{value:B.M,enumerable:false,writable:true,configurable:true})
return B.M}return B.M},
jE(a,b){if(a<0||a>4294967295)throw A.e(A.b6(a,0,4294967295,"length",null))
return J.jG(new Array(a),b)},
jF(a,b){if(a<0)throw A.e(A.aY("Length must be a non-negative integer: "+a,null))
return A.c(new Array(a),b.h("n<0>"))},
jG(a,b){var s=A.c(a,b.h("n<0>"))
s.$flags=1
return s},
hI(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
jH(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.hI(r))break;++b}return b},
jI(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.k(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.hI(q))break}return b},
aV(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.bu.prototype
return J.cr.prototype}if(typeof a=="string")return J.b0.prototype
if(a==null)return J.bv.prototype
if(typeof a=="boolean")return J.cq.prototype
if(Array.isArray(a))return J.n.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aA.prototype
if(typeof a=="symbol")return J.by.prototype
if(typeof a=="bigint")return J.bw.prototype
return a}if(a instanceof A.j)return a
return J.hn(a)},
hl(a){if(typeof a=="string")return J.b0.prototype
if(a==null)return a
if(Array.isArray(a))return J.n.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aA.prototype
if(typeof a=="symbol")return J.by.prototype
if(typeof a=="bigint")return J.bw.prototype
return a}if(a instanceof A.j)return a
return J.hn(a)},
hm(a){if(a==null)return a
if(Array.isArray(a))return J.n.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aA.prototype
if(typeof a=="symbol")return J.by.prototype
if(typeof a=="bigint")return J.bw.prototype
return a}if(a instanceof A.j)return a
return J.hn(a)},
iE(a){if(typeof a=="number")return J.b_.prototype
if(a==null)return a
if(!(a instanceof A.j))return J.ba.prototype
return a},
ab(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.aV(a).L(a,b)},
fL(a,b,c){return J.iE(a).C(a,b,c)},
jo(a,b){return J.hm(a).a_(a,b)},
ai(a){return J.aV(a).gu(a)},
jp(a){return J.hl(a).gca(a)},
ca(a){return J.hm(a).gv(a)},
fM(a){return J.hl(a).gn(a)},
jq(a){return J.aV(a).gD(a)},
jr(a,b,c){return J.hm(a).af(a,b,c)},
js(a){return J.iE(a).F(a)},
cb(a){return J.aV(a).i(a)},
co:function co(){},
cq:function cq(){},
bv:function bv(){},
bx:function bx(){},
aB:function aB(){},
cF:function cF(){},
ba:function ba(){},
aA:function aA(){},
bw:function bw(){},
by:function by(){},
n:function n(a){this.$ti=a},
cp:function cp(){},
d8:function d8(a){this.$ti=a},
aJ:function aJ(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
b_:function b_(){},
bu:function bu(){},
cr:function cr(){},
b0:function b0(){}},A={fR:function fR(){},
hL(a){return new A.cv("Field '"+a+"' has been assigned during initialization.")},
as(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
eq(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
hj(a,b,c){return a},
hq(a){var s,r
for(s=$.a2.length,r=0;r<s;++r)if(a===$.a2[r])return!0
return!1},
jN(a,b,c,d){if(t.w.b(a))return new A.aK(a,b,c.h("@<0>").p(d).h("aK<1,2>"))
return new A.ap(a,b,c.h("@<0>").p(d).h("ap<1,2>"))},
hG(){return new A.bQ("No element")},
cv:function cv(a){this.a=a},
ej:function ej(){},
i:function i(){},
ae:function ae(){},
aM:function aM(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
ap:function ap(a,b,c){this.a=a
this.b=b
this.$ti=c},
aK:function aK(a,b,c){this.a=a
this.b=b
this.$ti=c},
bE:function bE(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
aq:function aq(a,b,c){this.a=a
this.b=b
this.$ti=c},
eA:function eA(a,b,c){this.a=a
this.b=b
this.$ti=c},
av:function av(a,b,c){this.a=a
this.b=b
this.$ti=c},
T:function T(){},
iL(a){var s=A.iK(a)
if(s!=null)return s
return"minified:"+a},
mx(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
v(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.cb(a)
return s},
bM(a){var s,r=$.hN
if(r==null)r=$.hN=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
h_(a,b){var s,r=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(r==null)return null
if(3>=r.length)return A.k(r,3)
s=r[3]
if(s!=null)return parseInt(a,10)
if(r[2]!=null)return parseInt(a,16)
return null},
jZ(a){var s,r
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
s=parseFloat(a)
if(isNaN(s)){r=B.j.ag(a)
if(r==="NaN"||r==="+NaN"||r==="-NaN")return s
return null}return s},
cG(a){var s,r,q,p
if(a instanceof A.j)return A.a1(A.bn(a),null)
s=J.aV(a)
if(s===B.a6||s===B.a8||t.ak.b(a)){r=B.P(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.a1(A.bn(a),null)},
hO(a){var s,r,q
if(a==null||typeof a=="number"||A.f9(a))return J.cb(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.ax)return a.i(0)
if(a instanceof A.aj)return a.bV(!0)
s=$.jh()
for(r=0;r<1;++r){q=s[r].dK(a)
if(q!=null)return q}return"Instance of '"+A.cG(a)+"'"},
P(a){var s
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.b.bQ(s,10)|55296)>>>0,s&1023|56320)}throw A.e(A.b6(a,0,1114111,null,null))},
b5(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
jY(a){var s=A.b5(a).getUTCFullYear()+0
return s},
jW(a){var s=A.b5(a).getUTCMonth()+1
return s},
jS(a){var s=A.b5(a).getUTCDate()+0
return s},
jT(a){var s=A.b5(a).getUTCHours()+0
return s},
jV(a){var s=A.b5(a).getUTCMinutes()+0
return s},
jX(a){var s=A.b5(a).getUTCSeconds()+0
return s},
jU(a){var s=A.b5(a).getUTCMilliseconds()+0
return s},
jR(a){var s=a.$thrownJsError
if(s==null)return null
return A.bm(s)},
hP(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.M(a,s)
a.$thrownJsError=s
s.stack=b.i(0)}},
k(a,b){if(a==null)J.fM(a)
throw A.e(A.iC(a,b))},
iC(a,b){var s,r="index"
if(!A.he(b))return new A.ac(!0,b,r,null)
s=J.fM(a)
if(b<0||b>=s)return A.hF(b,s,a,r)
return A.h0(b,r)},
lf(a){return new A.ac(!0,a,null,null)},
e(a){return A.M(a,new Error())},
M(a,b){var s
if(a==null)a=new A.at()
b.dartException=a
s=A.lI
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
lI(){return J.cb(this.dartException)},
fD(a,b){throw A.M(a,b==null?new Error():b)},
bp(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.fD(A.kE(a,b,c),s)},
kE(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.bR("'"+s+"': Cannot "+o+" "+l+k+n)},
V(a){throw A.e(A.W(a))},
au(a){var s,r,q,p,o,n
a=A.lE(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.c([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.es(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
et(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
hU(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
fS(a,b){var s=b==null,r=s?null:b.method
return new A.ct(a,r,s?null:b.receiver)},
al(a){var s
if(a==null)return new A.eg(a)
if(a instanceof A.bs){s=a.a
return A.aI(a,s==null?A.c6(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.aI(a,a.dartException)
return A.le(a)},
aI(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
le(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.b.bQ(r,16)&8191)===10)switch(q){case 438:return A.aI(a,A.fS(A.v(s)+" (Error "+q+")",null))
case 445:case 5007:A.v(s)
return A.aI(a,new A.bL())}}if(a instanceof TypeError){p=$.iN()
o=$.iO()
n=$.iP()
m=$.iQ()
l=$.iT()
k=$.iU()
j=$.iS()
$.iR()
i=$.iW()
h=$.iV()
g=p.N(s)
if(g!=null)return A.aI(a,A.fS(A.r(s),g))
else{g=o.N(s)
if(g!=null){g.method="call"
return A.aI(a,A.fS(A.r(s),g))}else if(n.N(s)!=null||m.N(s)!=null||l.N(s)!=null||k.N(s)!=null||j.N(s)!=null||m.N(s)!=null||i.N(s)!=null||h.N(s)!=null){A.r(s)
return A.aI(a,new A.bL())}}return A.aI(a,new A.cL(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.bP()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.aI(a,new A.ac(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.bP()
return a},
bm(a){var s
if(a instanceof A.bs)return a.b
if(a==null)return new A.c0(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.c0(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
cZ(a){if(a==null)return J.ai(a)
if(typeof a=="object")return A.bM(a)
return J.ai(a)},
lj(a){if(typeof a=="number")return B.n.gu(a)
if(a instanceof A.cW)return A.bM(a)
if(a instanceof A.aj)return a.gu(a)
return A.cZ(a)},
iD(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.l(0,a[s],a[r])}return b},
kQ(a,b,c,d,e,f){t.Z.a(a)
switch(A.t(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.e(new A.eI("Unsupported number of arguments for wrapped closure"))},
c9(a,b){var s=a.$identity
if(!!s)return s
s=A.lk(a,b)
a.$identity=s
return s},
lk(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.kQ)},
jz(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.cI().constructor.prototype):Object.create(new A.aZ(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.hD(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.jv(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.hD(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
jv(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.e("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.jt)}throw A.e("Error in functionType of tearoff")},
jw(a,b,c,d){var s=A.hC
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
hD(a,b,c,d){if(c)return A.jy(a,b,d)
return A.jw(b.length,d,a,b)},
jx(a,b,c,d){var s=A.hC,r=A.ju
switch(b?-1:a){case 0:throw A.e(new A.cH("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
jy(a,b,c){var s,r
if($.hA==null)$.hA=A.hz("interceptor")
if($.hB==null)$.hB=A.hz("receiver")
s=b.length
r=A.jx(s,c,a,b)
return r},
hk(a){return A.jz(a)},
jt(a,b){return A.c5(v.typeUniverse,A.bn(a.a),b)},
hC(a){return a.a},
ju(a){return a.b},
hz(a){var s,r,q,p=new A.aZ("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.e(A.aY("Field name "+a+" not found.",null))},
fk(a){return v.getIsolateTag(a)},
mw(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
lA(a){var s,r,q,p,o,n=A.r($.iF.$1(a)),m=$.fj[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.fp[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.cX($.ix.$2(a,n))
if(q!=null){m=$.fj[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.fp[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.fs(s)
$.fj[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.fp[n]=s
return s}if(p==="-"){o=A.fs(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.iH(a,s)
if(p==="*")throw A.e(A.hV(n))
if(v.leafTags[n]===true){o=A.fs(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.iH(a,s)},
iH(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.hs(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
fs(a){return J.hs(a,!1,null,!!a.$ia_)},
lC(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.fs(s)
else return J.hs(s,c,null,null)},
lt(){if(!0===$.ho)return
$.ho=!0
A.lu()},
lu(){var s,r,q,p,o,n,m,l
$.fj=Object.create(null)
$.fp=Object.create(null)
A.ls()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.iI.$1(o)
if(n!=null){m=A.lC(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
ls(){var s,r,q,p,o,n,m=B.a0()
m=A.bl(B.a1,A.bl(B.a2,A.bl(B.Q,A.bl(B.Q,A.bl(B.a3,A.bl(B.a4,A.bl(B.a5(B.P),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.iF=new A.fm(p)
$.ix=new A.fn(o)
$.iI=new A.fo(n)},
bl(a,b){return a(b)||b},
kl(a,b){var s,r
for(s=0;s<a.length;++s){r=a[s]
if(!(s<b.length))return A.k(b,s)
if(!J.ab(r,b[s]))return!1}return!0},
lm(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
hJ(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.e(A.fP("Illegal RegExp pattern ("+String(o)+")",a))},
lG(a,b,c){var s=a.indexOf(b,c)
return s>=0},
ln(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
lE(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
iJ(a,b,c){var s,r=b.gcI()
r.lastIndex=0
s=a.replace(r,A.ln(c))
return s},
o:function o(a,b){this.a=a
this.b=b},
Z:function Z(a){this.a=a},
br:function br(){},
an:function an(a,b){this.a=a
this.$ti=b},
bO:function bO(){},
es:function es(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bL:function bL(){},
ct:function ct(a,b,c){this.a=a
this.b=b
this.c=c},
cL:function cL(a){this.a=a},
eg:function eg(a){this.a=a},
bs:function bs(a,b){this.a=a
this.b=b},
c0:function c0(a){this.a=a
this.b=null},
ax:function ax(){},
cf:function cf(){},
cg:function cg(){},
cJ:function cJ(){},
cI:function cI(){},
aZ:function aZ(a,b){this.a=a
this.b=b},
cH:function cH(a){this.a=a},
ad:function ad(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
d9:function d9(a){this.a=a},
dh:function dh(a,b){this.a=a
this.b=b
this.c=null},
ao:function ao(a,b){this.a=a
this.$ti=b},
bD:function bD(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bB:function bB(a,b){this.a=a
this.$ti=b},
bC:function bC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bz:function bz(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
fm:function fm(a){this.a=a},
fn:function fn(a){this.a=a},
fo:function fo(a){this.a=a},
aj:function aj(){},
bd:function bd(){},
be:function be(){},
cs:function cs(a,b){var _=this
_.a=a
_.b=b
_.e=_.c=null},
eX:function eX(a){this.b=a},
b2:function b2(){},
bJ:function bJ(){},
cx:function cx(){},
b4:function b4(){},
bH:function bH(){},
bI:function bI(){},
b3:function b3(){},
cy:function cy(){},
cz:function cz(){},
cA:function cA(){},
cB:function cB(){},
cC:function cC(){},
cD:function cD(){},
bK:function bK(){},
cE:function cE(){},
bW:function bW(){},
bX:function bX(){},
bY:function bY(){},
bZ:function bZ(){},
h1(a,b){var s=b.c
return s==null?b.c=A.c3(a,"am",[b.x]):s},
hQ(a){var s=a.w
if(s===6||s===7)return A.hQ(a.x)
return s===11||s===12},
k2(a){return a.as},
lD(a,b){var s,r=b.length
for(s=0;s<r;++s)if(!a[s].b(b[s]))return!1
return!0},
a9(a){return A.f1(v.typeUniverse,a,!1)},
aT(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.aT(a1,s,a3,a4)
if(r===s)return a2
return A.i2(a1,r,!0)
case 7:s=a2.x
r=A.aT(a1,s,a3,a4)
if(r===s)return a2
return A.i1(a1,r,!0)
case 8:q=a2.y
p=A.bk(a1,q,a3,a4)
if(p===q)return a2
return A.c3(a1,a2.x,p)
case 9:o=a2.x
n=A.aT(a1,o,a3,a4)
m=a2.y
l=A.bk(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.h7(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.bk(a1,j,a3,a4)
if(i===j)return a2
return A.i3(a1,k,i)
case 11:h=a2.x
g=A.aT(a1,h,a3,a4)
f=a2.y
e=A.lb(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.i0(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.bk(a1,d,a3,a4)
o=a2.x
n=A.aT(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.h8(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.e(A.ce("Attempted to substitute unexpected RTI kind "+a0))}},
bk(a,b,c,d){var s,r,q,p,o=b.length,n=A.f2(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.aT(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
lc(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.f2(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.aT(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
lb(a,b,c,d){var s,r=b.a,q=A.bk(a,r,c,d),p=b.b,o=A.bk(a,p,c,d),n=b.c,m=A.lc(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.cQ()
s.a=q
s.b=o
s.c=m
return s},
c(a,b){a[v.arrayRti]=b
return a},
iz(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.lq(s)
return a.$S()}return null},
lv(a,b){var s
if(A.hQ(b))if(a instanceof A.ax){s=A.iz(a)
if(s!=null)return s}return A.bn(a)},
bn(a){if(a instanceof A.j)return A.E(a)
if(Array.isArray(a))return A.Q(a)
return A.hc(J.aV(a))},
Q(a){var s=a[v.arrayRti],r=t.q
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
E(a){var s=a.$ti
return s!=null?s:A.hc(a)},
hc(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.kN(a,s)},
kN(a,b){var s=a instanceof A.ax?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.ku(v.typeUniverse,s.name)
b.$ccache=r
return r},
lq(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.f1(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
lp(a){return A.aU(A.E(a))},
hi(a){var s
if(a instanceof A.aj)return A.lo(a.$r,a.aV())
s=a instanceof A.ax?A.iz(a):null
if(s!=null)return s
if(t.dm.b(a))return J.jq(a).a
if(Array.isArray(a))return A.Q(a)
return A.bn(a)},
aU(a){var s=a.r
return s==null?a.r=new A.cW(a):s},
lo(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.k(q,0)
s=A.c5(v.typeUniverse,A.hi(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.k(q,r)
s=A.i5(v.typeUniverse,s,A.hi(q[r]))}return A.c5(v.typeUniverse,s,a)},
ah(a){return A.aU(A.f1(v.typeUniverse,a,!1))},
kM(a){var s=this
s.b=A.l9(s)
return s.b(a)},
l9(a){var s,r,q,p,o
if(a===t.K)return A.kW
if(A.aW(a))return A.l_
s=a.w
if(s===6)return A.kI
if(s===1)return A.il
if(s===7)return A.kR
r=A.l8(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.aW)){a.f="$i"+q
if(q==="l")return A.kU
if(a===t.m)return A.kT
return A.kZ}}else if(s===10){p=A.lm(a.x,a.y)
o=p==null?A.il:p
return o==null?A.c6(o):o}return A.kG},
l8(a){if(a.w===8){if(a===t.S)return A.he
if(a===t.i||a===t.p)return A.kV
if(a===t.N)return A.kY
if(a===t.y)return A.f9}return null},
kL(a){var s=this,r=A.kF
if(A.aW(s))r=A.kz
else if(s===t.K)r=A.c6
else if(A.bo(s)){r=A.kH
if(s===t.h6)r=A.kx
else if(s===t.dk)r=A.cX
else if(s===t.u)r=A.kw
else if(s===t.cg)r=A.i9
else if(s===t.cD)r=A.i8
else if(s===t.bX)r=A.a7}else if(s===t.S)r=A.t
else if(s===t.N)r=A.r
else if(s===t.y)r=A.F
else if(s===t.p)r=A.ky
else if(s===t.i)r=A.S
else if(s===t.m)r=A.a
s.a=r
return s.a(a)},
kG(a){var s=this
if(a==null)return A.bo(s)
return A.lw(v.typeUniverse,A.lv(a,s),s)},
kI(a){if(a==null)return!0
return this.x.b(a)},
kZ(a){var s,r=this
if(a==null)return A.bo(r)
s=r.f
if(a instanceof A.j)return!!a[s]
return!!J.aV(a)[s]},
kU(a){var s,r=this
if(a==null)return A.bo(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.j)return!!a[s]
return!!J.aV(a)[s]},
kT(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.j)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
ik(a){if(typeof a=="object"){if(a instanceof A.j)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
kF(a){var s=this
if(a==null){if(A.bo(s))return a}else if(s.b(a))return a
throw A.M(A.ih(a,s),new Error())},
kH(a){var s=this
if(a==null||s.b(a))return a
throw A.M(A.ih(a,s),new Error())},
ih(a,b){return new A.c1("TypeError: "+A.hW(a,A.a1(b,null)))},
hW(a,b){return A.cm(a)+": type '"+A.a1(A.hi(a),null)+"' is not a subtype of type '"+b+"'"},
a6(a,b){return new A.c1("TypeError: "+A.hW(a,b))},
kR(a){var s=this
return s.x.b(a)||A.h1(v.typeUniverse,s).b(a)},
kW(a){return a!=null},
c6(a){if(a!=null)return a
throw A.M(A.a6(a,"Object"),new Error())},
l_(a){return!0},
kz(a){return a},
il(a){return!1},
f9(a){return!0===a||!1===a},
F(a){if(!0===a)return!0
if(!1===a)return!1
throw A.M(A.a6(a,"bool"),new Error())},
kw(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.M(A.a6(a,"bool?"),new Error())},
S(a){if(typeof a=="number")return a
throw A.M(A.a6(a,"double"),new Error())},
i8(a){if(typeof a=="number")return a
if(a==null)return a
throw A.M(A.a6(a,"double?"),new Error())},
he(a){return typeof a=="number"&&Math.floor(a)===a},
t(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.M(A.a6(a,"int"),new Error())},
kx(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.M(A.a6(a,"int?"),new Error())},
kV(a){return typeof a=="number"},
ky(a){if(typeof a=="number")return a
throw A.M(A.a6(a,"num"),new Error())},
i9(a){if(typeof a=="number")return a
if(a==null)return a
throw A.M(A.a6(a,"num?"),new Error())},
kY(a){return typeof a=="string"},
r(a){if(typeof a=="string")return a
throw A.M(A.a6(a,"String"),new Error())},
cX(a){if(typeof a=="string")return a
if(a==null)return a
throw A.M(A.a6(a,"String?"),new Error())},
a(a){if(A.ik(a))return a
throw A.M(A.a6(a,"JSObject"),new Error())},
a7(a){if(a==null)return a
if(A.ik(a))return a
throw A.M(A.a6(a,"JSObject?"),new Error())},
iu(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.a1(a[q],b)
return s},
l3(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.iu(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.a1(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
ii(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.c([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.a.m(a4,"T"+(r+q))
for(p=t.X,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.k(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.a1(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.a1(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.a1(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.a1(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.a1(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
a1(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.a1(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.a1(a.x,b)+">"
if(l===8){p=A.ld(a.x)
o=a.y
return o.length>0?p+("<"+A.iu(o,b)+">"):p}if(l===10)return A.l3(a,b)
if(l===11)return A.ii(a,b,null)
if(l===12)return A.ii(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.k(b,n)
return b[n]}return"?"},
ld(a){var s=A.iK(a)
if(s!=null)return s
return"minified:"+a},
kv(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
ku(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.f1(a,b,!1)
else if(typeof m=="number"){s=m
r=A.c4(a,5,"#")
q=A.f2(s)
for(p=0;p<s;++p)q[p]=r
o=A.c3(a,b,q)
n[b]=o
return o}else return m},
kt(a,b){return A.i6(a.tR,b)},
ks(a,b){return A.i6(a.eT,b)},
f1(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.i4(a,null,b,!1)
r.set(b,s)
return s},
c5(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.i4(a,b,c,!0)
q.set(c,r)
return r},
i5(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.h7(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
i4(a,b,c,d){return A.kj(A.kd(a,b,c,d))},
aH(a,b){b.a=A.kL
b.b=A.kM
return b},
c4(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.ag(null,null)
s.w=b
s.as=c
r=A.aH(a,s)
a.eC.set(c,r)
return r},
i2(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.kq(a,b,r,c)
a.eC.set(r,s)
return s},
kq(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.aW(b))if(!(b===t.P||b===t.T))if(s!==6)r=s===7&&A.bo(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.ag(null,null)
q.w=6
q.x=b
q.as=c
return A.aH(a,q)},
i1(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.ko(a,b,r,c)
a.eC.set(r,s)
return s},
ko(a,b,c,d){var s,r
if(d){s=b.w
if(A.aW(b)||b===t.K)return b
else if(s===1)return A.c3(a,"am",[b])
else if(b===t.P||b===t.T)return t.eH}r=new A.ag(null,null)
r.w=7
r.x=b
r.as=c
return A.aH(a,r)},
kr(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.ag(null,null)
s.w=13
s.x=b
s.as=q
r=A.aH(a,s)
a.eC.set(q,r)
return r},
c2(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
kn(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
c3(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.c2(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.ag(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.aH(a,r)
a.eC.set(p,q)
return q},
h7(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.c2(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.ag(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.aH(a,o)
a.eC.set(q,n)
return n},
i3(a,b,c){var s,r,q="+"+(b+"("+A.c2(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.ag(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.aH(a,s)
a.eC.set(q,r)
return r},
i0(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.c2(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.c2(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.kn(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.ag(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.aH(a,p)
a.eC.set(r,o)
return o},
h8(a,b,c,d){var s,r=b.as+("<"+A.c2(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.kp(a,b,c,r,d)
a.eC.set(r,s)
return s},
kp(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.f2(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.aT(a,b,r,0)
m=A.bk(a,c,r,0)
return A.h8(a,n,m,c!==m)}}l=new A.ag(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.aH(a,l)},
kd(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
kj(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.kf(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.hZ(a,r,l,k,!1)
else if(q===46)r=A.hZ(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.aR(a.u,a.e,k.pop()))
break
case 94:k.push(A.kr(a.u,k.pop()))
break
case 35:k.push(A.c4(a.u,5,"#"))
break
case 64:k.push(A.c4(a.u,2,"@"))
break
case 126:k.push(A.c4(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.kh(a,k)
break
case 38:A.kg(a,k)
break
case 63:p=a.u
k.push(A.i2(p,A.aR(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.i1(p,A.aR(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.ke(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.i_(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.kk(a.u,a.e,o)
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
return A.aR(a.u,a.e,m)},
kf(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
hZ(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.kv(s,o.x)[p]
if(n==null)A.fD('No "'+p+'" in "'+A.k2(o)+'"')
d.push(A.c5(s,o,n))}else d.push(p)
return m},
kh(a,b){var s,r=a.u,q=A.hY(a,b),p=b.pop()
if(typeof p=="string")b.push(A.c3(r,p,q))
else{s=A.aR(r,a.e,p)
switch(s.w){case 11:b.push(A.h8(r,s,q,a.n))
break
default:b.push(A.h7(r,s,q))
break}}},
ke(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.hY(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.aR(p,a.e,o)
q=new A.cQ()
q.a=s
q.b=n
q.c=m
b.push(A.i0(p,r,q))
return
case-4:b.push(A.i3(p,b.pop(),s))
return
default:throw A.e(A.ce("Unexpected state under `()`: "+A.v(o)))}},
kg(a,b){var s=b.pop()
if(0===s){b.push(A.c4(a.u,1,"0&"))
return}if(1===s){b.push(A.c4(a.u,4,"1&"))
return}throw A.e(A.ce("Unexpected extended operation "+A.v(s)))},
hY(a,b){var s=b.splice(a.p)
A.i_(a.u,a.e,s)
a.p=b.pop()
return s},
aR(a,b,c){if(typeof c=="string")return A.c3(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.ki(a,b,c)}else return c},
i_(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.aR(a,b,c[s])},
kk(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.aR(a,b,c[s])},
ki(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.e(A.ce("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.e(A.ce("Bad index "+c+" for "+b.i(0)))},
lw(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.L(a,b,null,c,null)
r.set(c,s)}return s},
L(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.aW(d))return!0
s=b.w
if(s===4)return!0
if(A.aW(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.L(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.T){if(q===7)return A.L(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.L(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.L(a,b.x,c,d,e))return!1
return A.L(a,A.h1(a,b),c,d,e)}if(s===6)return A.L(a,p,c,d,e)&&A.L(a,b.x,c,d,e)
if(q===7){if(A.L(a,b,c,d.x,e))return!0
return A.L(a,b,c,A.h1(a,d),e)}if(q===6)return A.L(a,b,c,p,e)||A.L(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t.Z)return!0
o=s===10
if(o&&d===t.gT)return!0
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
if(!A.L(a,j,c,i,e)||!A.L(a,i,e,j,c))return!1}return A.ij(a,b.x,c,d.x,e)}if(q===11){if(b===t.g)return!0
if(p)return!1
return A.ij(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.kS(a,b,c,d,e)}if(o&&q===10)return A.kX(a,b,c,d,e)
return!1},
ij(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.L(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.L(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.L(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.L(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.L(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
kS(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.c5(a,b,r[o])
return A.i7(a,p,null,c,d.y,e)}return A.i7(a,b.y,null,c,d.y,e)},
i7(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.L(a,b[s],d,e[s],f))return!1
return!0},
kX(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.L(a,r[s],c,q[s],e))return!1
return!0},
bo(a){var s=a.w,r=!0
if(!(a===t.P||a===t.T))if(!A.aW(a))if(s!==6)r=s===7&&A.bo(a.x)
return r},
aW(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
i6(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
f2(a){return a>0?new Array(a):v.typeUniverse.sEA},
ag:function ag(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
cQ:function cQ(){this.c=this.b=this.a=null},
cW:function cW(a){this.a=a},
cP:function cP(){},
c1:function c1(a){this.a=a},
k6(){var s,r,q
if(self.scheduleImmediate!=null)return A.lg()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.c9(new A.eE(s),1)).observe(r,{childList:true})
return new A.eD(s,r,q)}else if(self.setImmediate!=null)return A.lh()
return A.li()},
k7(a){self.scheduleImmediate(A.c9(new A.eF(t.M.a(a)),0))},
k8(a){self.setImmediate(A.c9(new A.eG(t.M.a(a)),0))},
k9(a){t.M.a(a)
A.km(0,a)},
km(a,b){var s=new A.f_()
s.ck(a,b)
return s},
ip(a){return new A.cM(new A.K($.D,a.h("K<0>")),a.h("cM<0>"))},
id(a,b){a.$2(0,null)
b.b=!0
return b.a},
ia(a,b){A.kA(a,b)},
ic(a,b){b.b8(a)},
ib(a,b){b.b9(A.al(a),A.bm(a))},
kA(a,b){var s,r,q=new A.f4(b),p=new A.f5(b)
if(a instanceof A.K)a.bT(q,p,t.z)
else{s=t.z
if(a instanceof A.K)a.cd(q,p,s)
else{r=new A.K($.D,t.c)
r.a=8
r.c=a
r.bT(q,p,s)}}},
iw(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.D
return r.bH(r,t.as.a(new A.fh(s)),t.H,t.S,t.z)},
d0(a){var s
if(t.C.b(a)){s=a.gar()
if(s!=null)return s}return B.F},
kO(a,b){var s=$.D
if(s===B.v)return null
s.cz(s,a,b)
return null},
kP(a,b){if($.D!==B.v)A.kO(a,b)
if(b==null)if(t.C.b(a)){b=a.gar()
if(b==null){A.hP(a,B.F)
b=B.F}}else b=B.F
else if(t.C.b(a))A.hP(a,b)
return new A.a3(a,b)},
h3(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t.c;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.k4()
b.aO(new A.a3(new A.ac(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.bF(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.aC()
b.aw(n.a)
A.bb(b,p)
return}b.a^=2
o=b.b
o.ai(o,new A.eM(n,b))},
bb(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.n,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.bA(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.bb(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.D
if(h!==i)$.D=i
else h=null
d=d.c
if((d&15)===8)new A.eQ(q,e,n).$0()
else if(o){if((d&1)!==0)new A.eP(q,j).$0()}else if((d&2)!==0)new A.eO(e,q).$0()
if(h!=null)$.D=h
d=q.c
if(d instanceof A.K){p=q.a.$ti
p=p.h("am<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.aD(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.h3(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.aD(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
it(a,b){var s=t.Q
if(s.b(a))return b.bH(b,s.a(a),t.z,t.K,t.l)
s=t.v
if(s.b(a))return b.bI(b,s.a(a),t.z,t.K)
throw A.e(A.cc(a,"onError",u.c))},
l1(){var s,r
for(s=$.bi;s!=null;s=$.bi){$.c8=null
r=s.b
$.bi=r
if(r==null)$.c7=null
s.a.$0()}},
la(){$.hd=!0
try{A.l1()}finally{$.c8=null
$.hd=!1
if($.bi!=null)$.hx().$1(A.iy())}},
iv(a){var s=new A.cN(a),r=$.c7
if(r==null){$.bi=$.c7=s
if(!$.hd)$.hx().$1(A.iy())}else $.c7=r.b=s},
l6(a){var s,r,q,p=$.bi
if(p==null){A.iv(a)
$.c8=$.c7
return}s=new A.cN(a)
r=$.c8
if(r==null){s.b=p
$.bi=$.c8=s}else{q=r.b
s.b=q
$.c8=r.b=s
if(q==null)$.c7=s}},
lR(a,b){A.hj(a,"stream",t.K)
return new A.cU(b.h("cU<0>"))},
l4(a,b){A.l6(new A.fc(a,b))},
l5(a,b){if(B.v!==a)b=a.d1(b,t.H)
A.iv(b)},
eE:function eE(a){this.a=a},
eD:function eD(a,b,c){this.a=a
this.b=b
this.c=c},
eF:function eF(a){this.a=a},
eG:function eG(a){this.a=a},
f_:function f_(){},
f0:function f0(a,b){this.a=a
this.b=b},
cM:function cM(a,b){this.a=a
this.b=!1
this.$ti=b},
f4:function f4(a){this.a=a},
f5:function f5(a){this.a=a},
fh:function fh(a){this.a=a},
a3:function a3(a,b){this.a=a
this.b=b},
cO:function cO(){},
bS:function bS(a,b){this.a=a
this.$ti=b},
aw:function aw(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
K:function K(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
eJ:function eJ(a,b){this.a=a
this.b=b},
eN:function eN(a,b){this.a=a
this.b=b},
eM:function eM(a,b){this.a=a
this.b=b},
eL:function eL(a,b){this.a=a
this.b=b},
eK:function eK(a,b){this.a=a
this.b=b},
eQ:function eQ(a,b,c){this.a=a
this.b=b
this.c=c},
eR:function eR(a,b){this.a=a
this.b=b},
eS:function eS(a){this.a=a},
eP:function eP(a,b){this.a=a
this.b=b},
eO:function eO(a,b){this.a=a
this.b=b},
cN:function cN(a){this.a=a
this.b=null},
cU:function cU(a){this.$ti=a},
eB:function eB(){},
eC:function eC(a,b,c){this.a=a
this.b=b
this.c=c},
fc:function fc(a,b){this.a=a
this.b=b},
hX(a,b){var s=a[b]
return s===a?null:s},
h5(a,b,c){if(c==null)a[b]=a
else a[b]=c},
h4(){var s=Object.create(null)
A.h5(s,"<non-identifier-key>",s)
delete s["<non-identifier-key>"]
return s},
jK(a,b){return new A.ad(a.h("@<0>").p(b).h("ad<1,2>"))},
N(a,b,c){return b.h("@<0>").p(c).h("fT<1,2>").a(A.iD(a,new A.ad(b.h("@<0>").p(c).h("ad<1,2>"))))},
fU(a,b){return new A.ad(a.h("@<0>").p(b).h("ad<1,2>"))},
jL(a){return new A.aP(a.h("aP<0>"))},
fV(a){return new A.aP(a.h("aP<0>"))},
h6(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
kc(a,b,c){var s=new A.aQ(a,b,c.h("aQ<0>"))
s.c=a.e
return s},
hM(a,b){var s,r,q=A.jL(b)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.V)(a),++r)q.m(0,b.a(a[r]))
return q},
fX(a){var s,r
if(A.hq(a))return"{...}"
s=new A.b9("")
try{r={}
B.a.m($.a2,a)
s.a+="{"
r.a=!0
a.R(0,new A.di(r,s))
s.a+="}"}finally{if(0>=$.a2.length)return A.k($.a2,-1)
$.a2.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
bT:function bT(){},
bc:function bc(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
bU:function bU(a,b){this.a=a
this.$ti=b},
bV:function bV(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aP:function aP(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
cT:function cT(a){this.a=a
this.b=null},
aQ:function aQ(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
z:function z(){},
J:function J(){},
di:function di(a,b){this.a=a
this.b=b},
b7:function b7(){},
c_:function c_(){},
l2(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.al(r)
q=A.fP(String(s),null)
throw A.e(q)}q=A.f7(p)
return q},
f7(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.cR(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.f7(a[s])
return a},
hK(a,b,c){return new A.bA(a,b)},
kD(a){return a.V()},
ka(a,b){return new A.eU(a,[],A.ll())},
kb(a,b,c){var s,r=new A.b9(""),q=A.ka(r,b)
q.aM(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
cR:function cR(a,b){this.a=a
this.b=b
this.c=null},
cS:function cS(a){this.a=a},
ch:function ch(){},
cj:function cj(){},
bA:function bA(a,b){this.a=a
this.b=b},
cu:function cu(a,b){this.a=a
this.b=b},
da:function da(){},
dc:function dc(a){this.b=a},
db:function db(a){this.a=a},
eV:function eV(){},
eW:function eW(a,b){this.a=a
this.b=b},
eU:function eU(a,b,c){this.c=a
this.a=b
this.b=c},
hp(a){var s=A.h_(a,null)
if(s!=null)return s
throw A.e(A.fP(a,null))},
jB(a,b){a=A.M(a,new Error())
if(a==null)a=A.c6(a)
a.stack=b.i(0)
throw a},
aN(a,b,c,d){var s,r=c?J.jF(a,d):J.jE(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
jM(a,b,c){var s,r=A.c([],c.h("n<0>"))
for(s=J.ca(a);s.q();)B.a.m(r,c.a(s.gt()))
r.$flags=1
return r},
B(a,b,c){var s=A.b1(a,c)
return s},
b1(a,b){var s,r
if(Array.isArray(a))return A.c(a.slice(0),b.h("n<0>"))
s=A.c([],b.h("n<0>"))
for(r=J.ca(a);r.q();)B.a.m(s,r.gt())
return s},
fW(a,b){var s=A.jM(a,!1,b)
s.$flags=3
return s},
ei(a){return new A.cs(a,A.hJ(a,!1,!0,!1,!1,""))},
hS(a,b,c){var s=J.ca(b)
if(!s.q())return a
if(c.length===0){do a+=A.v(s.gt())
while(s.q())}else{a+=A.v(s.gt())
while(s.q())a=a+c+A.v(s.gt())}return a},
k4(){return A.bm(new Error())},
jA(a){var s=Math.abs(a),r=a<0?"-":""
if(s>=1000)return""+a
if(s>=100)return r+"0"+s
if(s>=10)return r+"00"+s
return r+"000"+s},
hE(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
cl(a){if(a>=10)return""+a
return"0"+a},
cm(a){if(typeof a=="number"||A.f9(a)||a==null)return J.cb(a)
if(typeof a=="string")return JSON.stringify(a)
return A.hO(a)},
jC(a,b){A.hj(a,"error",t.K)
A.hj(b,"stackTrace",t.l)
A.jB(a,b)},
ce(a){return new A.cd(a)},
aY(a,b){return new A.ac(!1,null,b,a)},
cc(a,b,c){return new A.ac(!0,a,b,c)},
h0(a,b){return new A.bN(null,null,!0,a,b,"Value not in range")},
b6(a,b,c,d,e){return new A.bN(b,c,!0,a,d,"Invalid value")},
k0(a,b,c){if(0>a||a>c)throw A.e(A.b6(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.e(A.b6(b,a,c,"end",null))
return b}return c},
k_(a,b){if(a<0)throw A.e(A.b6(a,0,null,b,null))
return a},
hF(a,b,c,d){return new A.cn(b,!0,a,d,"Index out of range")},
h2(a){return new A.bR(a)},
hV(a){return new A.cK(a)},
hR(a){return new A.bQ(a)},
W(a){return new A.ci(a)},
fP(a,b){return new A.bt(a,b)},
jD(a,b,c){var s,r
if(A.hq(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.c([],t.s)
B.a.m($.a2,a)
try{A.l0(a,s)}finally{if(0>=$.a2.length)return A.k($.a2,-1)
$.a2.pop()}r=A.hS(b,t.R.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
fQ(a,b,c){var s,r
if(A.hq(a))return b+"..."+c
s=new A.b9(b)
B.a.m($.a2,a)
try{r=s
r.a=A.hS(r.a,a,", ")}finally{if(0>=$.a2.length)return A.k($.a2,-1)
$.a2.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
l0(a,b){var s,r,q,p,o,n,m,l=a.gv(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.q())return
s=A.v(l.gt())
B.a.m(b,s)
k+=s.length+2;++j}if(!l.q()){if(j<=5)return
if(0>=b.length)return A.k(b,-1)
r=b.pop()
if(0>=b.length)return A.k(b,-1)
q=b.pop()}else{p=l.gt();++j
if(!l.q()){if(j<=4){B.a.m(b,A.v(p))
return}r=A.v(p)
if(0>=b.length)return A.k(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gt();++j
for(;l.q();p=o,o=n){n=l.gt();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.k(b,-1)
k-=b.pop().length+2;--j}B.a.m(b,"...")
return}}q=A.v(p)
r=A.v(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.k(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.a.m(b,m)
B.a.m(b,q)
B.a.m(b,r)},
fY(a,b,c,d){var s
if(B.r===c){s=B.b.gu(a)
b=J.ai(b)
return A.eq(A.as(A.as($.d_(),s),b))}if(B.r===d){s=B.b.gu(a)
b=J.ai(b)
c=J.ai(c)
return A.eq(A.as(A.as(A.as($.d_(),s),b),c))}s=B.b.gu(a)
b=J.ai(b)
c=J.ai(c)
d=J.ai(d)
d=A.eq(A.as(A.as(A.as(A.as($.d_(),s),b),c),d))
return d},
jP(a){var s,r,q=$.d_()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.V)(a),++r)q=A.as(q,J.ai(a[r]))
return A.eq(q)},
ck:function ck(a,b,c){this.a=a
this.b=b
this.c=c},
eH:function eH(){},
A:function A(){},
cd:function cd(a){this.a=a},
at:function at(){},
ac:function ac(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bN:function bN(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
cn:function cn(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
bR:function bR(a){this.a=a},
cK:function cK(a){this.a=a},
bQ:function bQ(a){this.a=a},
ci:function ci(a){this.a=a},
bP:function bP(){},
eI:function eI(a){this.a=a},
bt:function bt(a,b){this.a=a
this.b=b},
f:function f(){},
aC:function aC(a,b,c){this.a=a
this.b=b
this.$ti=c},
I:function I(){},
j:function j(){},
cV:function cV(){},
b9:function b9(a){this.a=a},
ef:function ef(a){this.a=a},
aS(a){var s
if(typeof a=="function")throw A.e(A.aY("Attempting to rewrap a JS function.",null))
s=function(b,c){return function(){return b(c)}}(A.kB,a)
s[$.fJ()]=a
return s},
a8(a){var s
if(typeof a=="function")throw A.e(A.aY("Attempting to rewrap a JS function.",null))
s=function(b,c){return function(d){return b(c,d,arguments.length)}}(A.kC,a)
s[$.fJ()]=a
return s},
kB(a){return t.Z.a(a).$0()},
kC(a,b,c){t.Z.a(a)
if(A.t(c)>=1)return a.$1(b)
return a.$0()},
is(a){return a==null||A.f9(a)||typeof a=="number"||typeof a=="string"||t.gj.b(a)||t.gc.b(a)||t.go.b(a)||t.dQ.b(a)||t.h7.b(a)||t.an.b(a)||t.bv.b(a)||t.D.b(a)||t.x.b(a)||t.J.b(a)||t.h.b(a)},
lx(a){if(A.is(a))return a
return new A.fq(new A.bc(t.A)).$1(a)},
fz(a,b){var s=new A.K($.D,b.h("K<0>")),r=new A.bS(s,b.h("bS<0>"))
a.then(A.c9(new A.fA(r,b),1),A.c9(new A.fB(r),1))
return s},
ir(a){return a==null||typeof a==="boolean"||typeof a==="number"||typeof a==="string"||a instanceof Int8Array||a instanceof Uint8Array||a instanceof Uint8ClampedArray||a instanceof Int16Array||a instanceof Uint16Array||a instanceof Int32Array||a instanceof Uint32Array||a instanceof Float32Array||a instanceof Float64Array||a instanceof ArrayBuffer||a instanceof DataView},
iA(a){if(A.ir(a))return a
return new A.fi(new A.bc(t.A)).$1(a)},
fq:function fq(a){this.a=a},
fA:function fA(a,b){this.a=a
this.b=b},
fB:function fB(a){this.a=a},
fi:function fi(a){this.a=a},
eY:function eY(){this.b=this.a=0},
H(a,b,c,d,e,f,g,h,i,j,k,l){return new A.q(a,h==null?a*1.2:h,k,l,c,e,f,g,j,i,d,b)},
U(a,b,c,d,e,f,g){return new A.a4(a,b,c,d,f,e,g)},
hh(a,b){var s
A:{if(a instanceof A.q){s=a.Q
s=s==null?null:t.U.a(A.hh(s,b))
s=A.H(a.d,a.c,a.w,a.b,a.x,a.y,a.z,a.e,a.a*b,s,a.f,a.r)
break A}if(a instanceof A.u){s=a.r
s=s==null?null:t.r.a(A.hh(s,b))
s=new A.u(a.d,a.e,a.f,s,a.a*b,a.b,a.c)
break A}s=null}return s},
el(a){var s,r,q,p,o
if(!t.f.b(a))return B.Z
s=new A.em(a)
r=a.k(0,"kit")
q=a.k(0,"subKit")
p=typeof r=="string"&&A.fr(r)!=null?r:"wood"
o=typeof q=="string"&&A.fr(q)!=null?q:""
return new A.b8(p,o,s.$4("accent",0,100,50),s.$4("tone",-100,100,0),s.$4("pitch",-12,12,0),s.$4("length",50,200,100),!J.ab(a.k(0,"comfort"),!1))},
fr(a){var s,r,q
for(s=$.fK(),r=0;r<21;++r){q=s[r]
if(q.a===a)return q}return null},
fb(a,b){var s,r,q,p,o=A.fU(t.O,t.k)
for(s=new A.bB(a,A.E(a).h("bB<1,2>")).gv(0);s.q();){r=s.d
q=r.a
p=r.b
o.l(0,q,b.$2(p.a,p.b))}return o},
kK(a){return A.c([A.H(220,0.004,0,0.06,null,0,1,null,a,null,0.012,"sine")],t._)},
l7(a){return A.c([new A.u(1000,0.8,"bandpass",null,a*2.6,0.07,0.012)],t._)},
ig(a){var s=t._
return A.N([B.f,A.c([B.aU,B.cj],s),B.d,A.c([B.cE],s),B.h,A.c([B.ck,B.aQ],s),B.e,a.$1(0.15),B.k,A.c([B.cu],s),B.i,A.c([B.cr],s),B.l,a.$1(0.09)],t.O,t.k)},
iq(a){var s=null
return A.c([A.H(440,0.004,0,0.35,s,0,1,460,a,s,0.012,"sine"),A.H(880,0.004,0,0.16,s,0,1,900,a*0.3,s,0.012,"sine"),new A.u(900,3,"bandpass",s,a*0.2,0.015,0.002)],t._)},
ha(a){return A.c([A.H(220,0.004,1.12,0.45,null,0,1,240,a,null,0.01,"sine")],t._)},
hf(a){var s=null
return A.c([new A.u(400,1,"bandpass",s,a,0.04,0.002),A.H(200,0.004,0,0.03,s,0,1,s,a*0.5,s,0.012,"sine")],t._)},
ff(a,b){var s="bandpass"
return A.c([A.H(a,0,0,0.04,s,a,6,a,b*2.2,null,0.012,"triangle"),new A.u(a*2,1.5,s,null,b*0.25,0.03,0)],t._)},
fd(a,b){return new A.u(1000,0.8,"bandpass",null,a*4,Math.max(b,0.05),0.008)},
kJ(a,b,c){return new A.u(8000,1,"highpass",A.fd(a,b),a,b,c)},
fa(a){return A.c([A.H(55,0.004,0,0.25,null,0,1,140,a,null,0.05,"sine")],t._)},
bj(a,b){return A.H(a,0.004,0,0.09,"lowpass",1200,0.5,a*1.25,b*0.5,null,0.012,"sine")},
bg(a){return new A.u(8000,1,"highpass",A.fd(a,0.04),a,0.04,0.002)},
hb(a){var s=a*0.8
return new A.u(8000,1,"highpass",A.fd(s,0.06),s,0.06,0.008)},
h9(a){return new A.u(9000,1,"highpass",A.fd(a,0.03),a,0.03,0.002)},
fe(a,b){return A.H(2600,0.002,0,b,null,0,1,2600,a,A.H(1175,0.004,0,b,null,0,1,1175,a*1.6,null,0.012,"sine"),0.012,"sine")},
bf(a,b){return A.H(a,0.001,0,0.015,null,0,1,a,b,null,0.012,"sine")},
cY(a,b,c){var s=null,r="sine",q=a*1.52,p=a*2.4
return A.c([A.H(a,0.004,0,c,s,0,1,a,b,s,0.012,r),A.H(q,0.004,0,c*0.8,s,0,1,q,b*0.5,s,0.012,r),A.H(p,0.004,0,c*0.5,s,0,1,p,b*0.3,s,0.012,r)],t._)},
bh(a,b){var s=null,r=a*4
return A.c([A.H(a,0.004,0,0.45,s,0,1,a,b,s,0.012,"sine"),A.H(r,0.004,0,0.08,s,0,1,r,b*0.12,s,0.012,"sine")],t._)},
af:function af(a,b){this.a=a
this.b=b},
ay:function ay(a,b,c){this.c=a
this.a=b
this.b=c},
Y:function Y(){},
q:function q(a,b,c,d,e,f,g,h,i,j,k,l){var _=this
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
u:function u(a,b,c,d,e,f,g){var _=this
_.d=a
_.e=b
_.f=c
_.r=d
_.a=e
_.b=f
_.c=g},
a4:function a4(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
b8:function b8(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
em:function em(a){this.a=a},
fg:function fg(){},
f6:function f6(){},
f8:function f8(){},
f3:function f3(){},
aE(a,b,c){var s=A.fZ(a),r=b.a,q=b.b,p=A.b1(b.c,t.L)
return new A.ar(s,r,q,p,b.d,b.e,b.f,c)},
jQ(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=t.f
if(!e.b(a))return f
s=a.k(0,"name")
r=a.k(0,"bpm")
q=a.k(0,"meter")
if(typeof s!="string"||B.j.ag(s).length===0)return f
if(typeof r!="number"||typeof q!="string")return f
p=A.bG(q)
if(p==null)return f
o=a.k(0,"levels")
if(t.j.b(o)){n=A.c([],t.a)
for(m=o.length,l=0;l<o.length;o.length===m||(0,A.V)(o),++l)n.push(A.jJ(A.v(o[l])))
k=n}else k=p.ac()
if(k.length!==p.a)k=p.ac()
j=a.k(0,"swing")
n=A.fZ(s)
m=B.b.C(B.n.F(r),20,300)
i=A.hT(A.v(a.k(0,"sub")))
h=typeof j=="number"?B.b.C(B.n.F(j),50,75):50
g=J.ab(a.k(0,"dotted"),!0)&&p.ga2()
return new A.ar(n,m,p,k,i,h,g,e.b(a.k(0,"sound"))?A.el(a.k(0,"sound")):f)},
fZ(a){var s=B.j.ag(a),r=A.ei("\\s+"),q=A.iJ(s,r," ")
return q.length>40?B.j.a4(q,0,40):q},
ak(a){var s,r,q=A.c([],t.ez)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.V)(a),++r)q.push(a[r].V())
return B.E.c1(q,null)},
iB(a){var s,r,q,p,o,n,m
if(a==null||a.length===0)return A.c([],t.e)
s=null
try{s=B.E.c0(a,null)}catch(r){if(A.al(r) instanceof A.bt)return A.c([],t.e)
else throw r}if(!t.j.b(s))return A.c([],t.e)
q=A.c([],t.e)
for(p=s,o=p.length,n=0;n<p.length;p.length===o||(0,A.V)(p),++n){m=A.jQ(p[n])
if(m!=null)q.push(m)}return q},
lJ(a,b){var s,r,q,p,o=A.c([b],t.e)
for(s=a.length,r=b.a,q=0;q<a.length;a.length===s||(0,A.V)(a),++q){p=a[q]
if(p.a.toLowerCase()!==r.toLowerCase())o.push(p)}return o},
ar:function ar(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
O:function O(a,b){this.a=a
this.b=b},
aO:function aO(a,b,c){this.c=a
this.a=b
this.b=c},
p:function p(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
ht(a){return B.a.be($.hy(),new A.ft(a),new A.fu())},
hv(a){return B.a.dz($.hy(),new A.fx(a),new A.fy())},
jJ(a){return B.a.be(B.L,new A.df(a),new A.dg())},
hT(a){return B.a.be(B.W,new A.eo(a),new A.ep())},
aD(a,b,c){var s=c==null?A.jO(a,b):c
s=new A.bF(a,b,A.fW(s,t.S))
s.ci(a,b,c)
return s},
jO(a,b){var s
if(b<8||a<5)return A.aN(a,1,!1,t.S)
if(B.b.ah(a,3)===0)return A.aN(B.b.J(a,3),3,!1,t.S)
if((a&1)===1){s=t.S
s=A.b1(A.aN(B.b.J(a-3,2),2,!1,s),s)
s.push(3)
return s}return A.aN(B.b.J(a,2),2,!1,t.S)},
bG(a){var s,r,q,p,o,n,m,l,k,j,i=A.ei("^\\s*(\\d+)\\s*/\\s*(\\d+)\\s*(?::\\s*([\\d+\\s]+))?$").dq(a)
if(i==null)return null
p=i.b
if(1>=p.length)return A.k(p,1)
o=p[1]
o.toString
s=A.hp(o)
if(2>=p.length)return A.k(p,2)
o=p[2]
o.toString
r=A.hp(o)
q=null
if(3>=p.length)return A.k(p,3)
n=p[3]
if(n!=null){p=A.c([],t.t)
for(o=n.split("+"),m=o.length,l=0;l<m;++l){k=A.h_(B.j.ag(o[l]),null)
if(k!=null)p.push(k)}q=p}try{p=A.aD(s,r,q)
return p}catch(j){if(A.al(j) instanceof A.ac)return null
else throw j}},
lr(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=b>=8&&a>=4,e=b<8&&a>=5
if(!f&&!e)return A.c([A.aD(a,b,null)],t.d)
s=A.aD(a,b,A.aN(a,1,!1,t.S))
r=A.fV(t.N)
q=t.t
new A.fl(r).$2(a,A.c([],q))
p=A.aD(a,b,null)
o=t.d
n=A.c([],o)
for(m=A.kc(r,r.r,r.$ti.c),l=p.c,k=m.$ti.c;m.q();){j=m.d
if(j==null)j=k.a(j)
if(j!==B.a.K(l,"+")){i=A.c([],q)
for(j=j.split("+"),h=j.length,g=0;g<h;++g)i.push(A.hp(j[g]))
n.push(A.aD(a,b,i))}}if(f){q=A.c([p],o)
B.a.Y(q,n)
if(!p.L(0,s))q.push(s)}else{q=A.c([s],o)
B.a.Y(q,n)}return q},
k3(){return new A.en()},
hg(a){var s,r=0
for(;;){s=r+1
if(!(s<10&&a>=B.p[s].a[0]))break
r=s}return r},
ft:function ft(a){this.a=a},
fu:function fu(){},
fx:function fx(a){this.a=a},
fy:function fy(){},
a0:function a0(a,b,c){this.c=a
this.a=b
this.b=c},
df:function df(a){this.a=a},
dg:function dg(){},
aG:function aG(a,b){this.a=a
this.b=b},
R:function R(a,b,c,d){var _=this
_.c=a
_.d=b
_.a=c
_.b=d},
eo:function eo(a){this.a=a},
ep:function ep(){},
bF:function bF(a,b,c){this.a=a
this.b=b
this.c=c},
dj:function dj(){},
dk:function dk(){},
dn:function dn(){},
dp:function dp(){},
dl:function dl(){},
dm:function dm(){},
fl:function fl(a){this.a=a},
d4:function d4(a,b,c){var _=this
_.a=80
_.b=a
_.c=b
_.d=c
_.e=50
_.f=!1},
en:function en(){var _=this
_.a=!1
_.c=_.b=4
_.d=140},
d3:function d3(){this.a=!1
this.c=this.b=2},
bq:function bq(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
ek:function ek(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.Q=_.z=_.y=_.x=_.w=_.r=_.f=_.e=0},
er:function er(a){this.c=a},
d(a,b){var s=A.a7(A.a(v.G.document).getElementById(a))
s.toString
return b.a(s)},
y(a,b,c){var s=A.a(A.a(v.G.document).createElement(a))
if(b!=null)s.className=b
if(c!=null)s.textContent=c
return s},
m(a,b,c){return a.addEventListener(b,A.a8(new A.fw(c)))},
iG(a,b){return A.az(v.G,"addEventListener",a,A.a8(new A.fv(b)),t.X)},
hr(a){var s,r,q,p,o=null
try{s=A.a7(v.G.localStorage)
q=s
r=q==null?o:A.az(q,"getItem",a,o,t.X)
q=r!=null&&typeof r==="string"?A.r(r):o
return q}catch(p){return o}},
aa(a,b){var s,r,q
try{s=A.a7(v.G.localStorage)
r=s
if(r!=null)A.az(r,"setItem",a,b,t.X)}catch(q){}},
hu(){var s=A.a(v.G.navigator).audioSession
if(t.m.b(s))s.type="playback"},
lK(a){var s
try{A.F(A.a(v.G.navigator).vibrate(a))}catch(s){}},
lF(){var s,r,q,p,o,n=A.a(v.G.navigator).serviceWorker,m=t.m
if(!m.b(n))return
try{s=A.az(A.a(n),"register","sw.js",null,m)
m=A.fz(s,t.X)
r=new A.fC()
q=m.$ti
p=$.D
if(p!==B.v)r=A.it(r,p)
m.au(new A.aw(new A.K(p,q),2,null,r,q.h("aw<1,1>")))}catch(o){}},
lM(){var s=v.G,r=A.a7(A.a(s.document).getElementById("themeToggle")),q=A.a(A.a(s.document).documentElement)
if(r==null)return
s=new A.fI(q,r)
A.m(r,"click",new A.fH(q,s))
s.$0()},
lL(){var s,r,q,p={},o=v.G,n=A.a7(A.a(o.document).getElementById("installApp")),m=A.a7(A.a(o.document).getElementById("ios-install-tip")),l=A.a(o.navigator)
if(A.F(A.a(o.matchMedia("(display-mode: standalone)")).matches)||J.ab(A.iA(l.standalone),!0))return
p.a=null
if(n!=null){A.az(o,"addEventListener","beforeinstallprompt",A.a8(new A.fE(p,n)),t.X)
A.m(n,"click",new A.fF(p,n))
A.iG("appinstalled",new A.fG(n))}s=A.r(l.userAgent)
p=A.i8(l.maxTouchPoints)
r=p==null?null:A.t(p)
if(r==null)r=0
p=A.ei("iPhone|iPad|iPod")
if(!p.b.test(s))q=B.j.ab(s,"Macintosh")&&r>1
else q=!0
if(m!=null&&q)m.hidden=!1},
fw:function fw(a){this.a=a},
fv:function fv(a){this.a=a},
ey:function ey(){this.a=null
this.b=!1},
ez:function ez(a){this.a=a},
fC:function fC(){},
fI:function fI(a,b){this.a=a
this.b=b},
fH:function fH(a,b){this.a=a
this.b=b},
fE:function fE(a,b){this.a=a
this.b=b},
fF:function fF(a,b){this.a=a
this.b=b},
fG:function fG(a){this.a=a},
lB(){var s,r,q,p,o
A.lM()
A.lL()
A.lF()
s=v.G
r=A.a7(A.a(s.document).getElementById("metro"))
if(r==null)return
if(!("AudioContext" in s)){s=A.a7(A.a(s.document).getElementById("no-audio"))
if(s!=null)s.hidden=!1
return}s=A.aD(4,4,null)
q=A.aD(4,4,null)
q=q.ac()
p=t.m
o=new A.cw(new A.d4(s,q,B.c),A.k3(),new A.d3(),A.d("bpm",p),A.d("bpm-range",p),A.d("tempo-unit",p),A.d("tempo-word",p),A.d("start",p),A.d("transport",p),A.d("q-start",p),A.d("q-bpm",p),A.d("flash",p),A.d("position",p),A.d("grid",p),A.d("meter-beats",p),A.d("meter-unit",p),A.d("meter-groups",p),A.d("groups-row",p),A.d("meter-quick",p),A.d("dotted-row",p),A.d("dotted",p),A.d("sub",p),A.d("swing-row",p),A.d("swing",p),A.d("swing-out",p),A.d("sound",p),A.d("sub-sound",p),A.d("kit-note",p),A.d("accent-strength",p),A.d("tone",p),A.d("pitch",p),A.d("length",p),A.d("accent-out",p),A.d("tone-out",p),A.d("pitch-out",p),A.d("length-out",p),A.d("comfort",p),A.d("hear-kit",p),A.d("reset-feel",p),A.d("volume",p),A.d("sub-volume",p),A.d("vibrate-row",p),A.d("vibrate",p),A.d("big-flash",p),A.d("count-in",p),A.d("tempo-range",p),A.d("tempo-meaning",p),A.d("bpm-prev",p),A.d("bpm-next",p),A.d("status",p),A.d("my-presets",p),A.d("presets-empty",p),A.d("preset-undo",p),A.d("preset-undo-text",p),A.d("preset-undo-btn",p),A.d("speed-progress",p),A.d("starter-presets",p),A.d("preset-name",p),B.Z,new A.dd(),A.c([],t.fK),A.c([],t.Y),A.c([],t.bZ),new A.er(A.c([],t.eQ)),new A.ey(),A.c([],t.e))
o.dN()
r.hidden=!1
o.bl()},
ie(a){var s,r=A.a(a.children),q=A.t(A.S(r.length)),p=A.c([],t.Y)
for(s=0;s<q;++s)p.push(A.a(A.hH(r,"item",s,null,null,null)))
return p},
cw:function cw(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6){var _=this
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
_.y2=c6
_.dd=c7
_.de=c8
_.df=c9
_.dg=d0
_.dh=d1
_.di=d2
_.c2=d3
_.dj=d4
_.ba=d5
_.dk=d6
_.dl=d7
_.c3=d8
_.j=d9
_.a1=0.8
_.ak=0.6
_.am=_.al=!1
_.X=0
_.ad=_.P=null
_.dm=e0
_.E=!1
_.aF=0
_.c4=_.aG=_.bb=_.an=null
_.ao=e1
_.aH=e2
_.c5=e3
_.aI=null
_.c6=-1
_.dn=e4
_.c8=_.c7=null
_.ap=e5
_.I=e6
_.aJ=_.bc=null
_.bd=_.ae=$},
dQ:function dQ(a){this.a=a},
dR:function dR(a){this.a=a},
dS:function dS(a){this.a=a},
e2:function e2(a){this.a=a},
e8:function e8(a){this.a=a},
e9:function e9(a){this.a=a},
ea:function ea(a){this.a=a},
dP:function dP(){},
eb:function eb(a){this.a=a},
ec:function ec(a){this.a=a},
ed:function ed(a){this.a=a},
ee:function ee(a){this.a=a},
dT:function dT(a){this.a=a},
dU:function dU(a){this.a=a},
dV:function dV(a){this.a=a},
dW:function dW(a){this.a=a},
dX:function dX(a){this.a=a},
dY:function dY(a){this.a=a},
dZ:function dZ(a){this.a=a},
e_:function e_(a){this.a=a},
e0:function e0(a){this.a=a},
e1:function e1(a){this.a=a},
e3:function e3(a){this.a=a},
e4:function e4(a){this.a=a},
e5:function e5(a){this.a=a},
e6:function e6(a){this.a=a},
e7:function e7(a){this.a=a},
ds:function ds(a,b){this.a=a
this.b=b},
dD:function dD(a){this.a=a},
dy:function dy(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dx:function dx(a,b,c){this.a=a
this.b=b
this.c=c},
dw:function dw(a,b,c){this.a=a
this.b=b
this.c=c},
dz:function dz(a){this.a=a},
dA:function dA(){},
dB:function dB(){},
dC:function dC(a,b){this.a=a
this.b=b},
dL:function dL(a){this.a=a},
dJ:function dJ(){},
dq:function dq(){},
dr:function dr(a,b){this.a=a
this.b=b},
dO:function dO(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
dN:function dN(a){this.a=a},
dH:function dH(a){this.a=a},
dt:function dt(a){this.a=a},
dK:function dK(a){this.a=a},
dF:function dF(a,b){this.a=a
this.b=b},
dG:function dG(a,b){this.a=a
this.b=b},
dM:function dM(a){this.a=a},
dv:function dv(a){this.a=a},
du:function du(a){this.a=a},
dE:function dE(a){this.a=a},
dI:function dI(a,b){this.a=a
this.b=b},
dd:function dd(){this.b=this.a=null},
de:function de(a,b){this.a=a
this.b=b},
iK(a){return v.mangledGlobalNames[a]},
lH(a){throw A.M(A.hL(a),new Error())},
hw(){throw A.M(A.hL(""),new Error())},
hH(a,b,c,d,e,f){var s
if(c==null)return a[b]()
else if(d==null)return a[b](c)
else{s=a[b](c,d)
return s}},
az(a,b,c,d,e){return e.a(A.hH(a,b,c,d,null,null))}},B={}
var w=[A,J,B]
var $={}
A.fR.prototype={}
J.co.prototype={
L(a,b){return a===b},
gu(a){return A.bM(a)},
i(a){return"Instance of '"+A.cG(a)+"'"},
gD(a){return A.aU(A.hc(this))}}
J.cq.prototype={
i(a){return String(a)},
gu(a){return a?519018:218159},
gD(a){return A.aU(t.y)},
$iw:1,
$iG:1}
J.bv.prototype={
L(a,b){return null==b},
i(a){return"null"},
gu(a){return 0},
$iw:1}
J.bx.prototype={$ix:1}
J.aB.prototype={
gu(a){return 0},
i(a){return String(a)}}
J.cF.prototype={}
J.ba.prototype={}
J.aA.prototype={
i(a){var s=a[$.iM()]
if(s==null)s=a[$.fJ()]
if(s==null)return this.cg(a)
return"JavaScript function for "+J.cb(s)},
$iaL:1}
J.bw.prototype={
gu(a){return 0},
i(a){return String(a)}}
J.by.prototype={
gu(a){return 0},
i(a){return String(a)}}
J.n.prototype={
m(a,b){A.Q(a).c.a(b)
a.$flags&1&&A.bp(a,29)
a.push(b)},
aL(a,b){a.$flags&1&&A.bp(a,"removeAt",1)
if(b<0||b>=a.length)throw A.e(A.h0(b,null))
return a.splice(b,1)[0]},
Y(a,b){var s
A.Q(a).h("f<1>").a(b)
a.$flags&1&&A.bp(a,"addAll",2)
if(Array.isArray(b)){this.cm(a,b)
return}for(s=J.ca(b);s.q();)a.push(s.gt())},
cm(a,b){var s,r
t.q.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.e(A.W(a))
for(r=0;r<s;++r)a.push(b[r])},
aa(a){a.$flags&1&&A.bp(a,"clear","clear")
a.length=0},
af(a,b,c){var s=A.Q(a)
return new A.aq(a,s.p(c).h("1(2)").a(b),s.h("@<1>").p(c).h("aq<1,2>"))},
K(a,b){var s,r=A.aN(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.l(r,s,A.v(a[s]))
return r.join(b)},
dr(a,b,c,d){var s,r,q
d.a(b)
A.Q(a).p(d).h("1(1,2)").a(c)
s=a.length
for(r=b,q=0;q<s;++q){r=c.$2(r,a[q])
if(a.length!==s)throw A.e(A.W(a))}return r},
be(a,b,c){var s,r,q,p=A.Q(a)
p.h("G(1)").a(b)
p.h("1()?").a(c)
s=a.length
for(r=0;r<s;++r){q=a[r]
if(b.$1(q))return q
if(a.length!==s)throw A.e(A.W(a))}p=c.$0()
return p},
dz(a,b,c){var s,r,q,p=A.Q(a)
p.h("G(1)").a(b)
p.h("1()?").a(c)
s=a.length
for(r=s-1;r>=0;--r){q=a[r]
if(b.$1(q))return q
if(s!==a.length)throw A.e(A.W(a))}p=c.$0()
return p},
a_(a,b){if(!(b>=0&&b<a.length))return A.k(a,b)
return a[b]},
gaq(a){if(a.length>0)return a[0]
throw A.e(A.hG())},
gcb(a){var s=a.length
if(s>0)return a[s-1]
throw A.e(A.hG())},
bW(a,b){var s,r
A.Q(a).h("G(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.e(A.W(a))}return!1},
a0(a,b){var s,r
A.Q(a).h("G(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.e(A.W(a))}return!0},
ab(a,b){var s
for(s=0;s<a.length;++s)if(J.ab(a[s],b))return!0
return!1},
gca(a){return a.length!==0},
i(a){return A.fQ(a,"[","]")},
gv(a){return new J.aJ(a,a.length,A.Q(a).h("aJ<1>"))},
gu(a){return A.bM(a)},
gn(a){return a.length},
l(a,b,c){A.Q(a).c.a(c)
a.$flags&2&&A.bp(a)
if(!(b>=0&&b<a.length))throw A.e(A.iC(a,b))
a[b]=c},
du(a,b){var s
A.Q(a).h("G(1)").a(b)
if(0>=a.length)return-1
for(s=0;s<a.length;++s)if(b.$1(a[s]))return s
return-1},
$ii:1,
$if:1,
$il:1}
J.cp.prototype={
dK(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.cG(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.d8.prototype={}
J.aJ.prototype={
gt(){var s=this.d
return s==null?this.$ti.c.a(s):s},
q(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.V(q)
throw A.e(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iX:1}
J.b_.prototype={
b7(a,b){var s
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=B.b.gaK(b)
if(this.gaK(a)===s)return 0
if(this.gaK(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gaK(a){return a===0?1/a<0:a<0},
F(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.e(A.h2(""+a+".round()"))},
C(a,b,c){if(B.b.b7(b,c)>0)throw A.e(A.lf(b))
if(this.b7(a,b)<0)return b
if(this.b7(a,c)>0)return c
return a},
dH(a,b){var s
if(b>20)throw A.e(A.b6(b,0,20,"fractionDigits",null))
s=a.toFixed(b)
if(a===0&&this.gaK(a))return"-"+s
return s},
i(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gu(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
ah(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
if(b<0)return s-b
else return s+b},
bp(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.bS(a,b)},
J(a,b){return(a|0)===a?a/b|0:this.bS(a,b)},
bS(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.e(A.h2("Result of truncating division is "+A.v(s)+": "+A.v(a)+" ~/ "+b))},
bQ(a,b){var s
if(a>0)s=this.cS(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
cS(a,b){return b>31?0:a>>>b},
gD(a){return A.aU(t.p)},
$ih:1,
$iaX:1}
J.bu.prototype={
gD(a){return A.aU(t.S)},
$iw:1,
$ib:1}
J.cr.prototype={
gD(a){return A.aU(t.i)},
$iw:1}
J.b0.prototype={
a4(a,b,c){return a.substring(b,A.k0(b,c,a.length))},
ag(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.k(p,0)
if(p.charCodeAt(0)===133){s=J.jH(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.k(p,r)
q=p.charCodeAt(r)===133?J.jI(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
ab(a,b){return A.lG(a,b,0)},
i(a){return a},
gu(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gD(a){return A.aU(t.N)},
gn(a){return a.length},
$iw:1,
$ieh:1,
$iC:1}
A.cv.prototype={
i(a){return"LateInitializationError: "+this.a}}
A.ej.prototype={}
A.i.prototype={}
A.ae.prototype={
gv(a){var s=this
return new A.aM(s,s.gn(s),A.E(s).h("aM<ae.E>"))},
gS(a){return this.gn(this)===0},
af(a,b,c){var s=A.E(this)
return new A.aq(this,s.p(c).h("1(ae.E)").a(b),s.h("@<ae.E>").p(c).h("aq<1,2>"))}}
A.aM.prototype={
gt(){var s=this.d
return s==null?this.$ti.c.a(s):s},
q(){var s,r=this,q=r.a,p=J.hl(q),o=p.gn(q)
if(r.b!==o)throw A.e(A.W(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.a_(q,s);++r.c
return!0},
$iX:1}
A.ap.prototype={
gv(a){var s=this.a
return new A.bE(s.gv(s),this.b,A.E(this).h("bE<1,2>"))},
gn(a){var s=this.a
return s.gn(s)}}
A.aK.prototype={$ii:1}
A.bE.prototype={
q(){var s=this,r=s.b
if(r.q()){s.a=s.c.$1(r.gt())
return!0}s.a=null
return!1},
gt(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iX:1}
A.aq.prototype={
gn(a){return J.fM(this.a)},
a_(a,b){return this.b.$1(J.jo(this.a,b))}}
A.eA.prototype={
gv(a){return new A.av(J.ca(this.a),this.b,this.$ti.h("av<1>"))},
af(a,b,c){var s=this.$ti
return new A.ap(this,s.p(c).h("1(2)").a(b),s.h("@<1>").p(c).h("ap<1,2>"))}}
A.av.prototype={
q(){var s,r
for(s=this.a,r=this.b;s.q();)if(r.$1(s.gt()))return!0
return!1},
gt(){return this.a.gt()},
$iX:1}
A.T.prototype={}
A.o.prototype={$r:"+(1,2)",$s:1}
A.Z.prototype={$r:"+(1,2,3,4)",$s:2}
A.br.prototype={
gS(a){return this.gn(this)===0},
i(a){return A.fX(this)},
$ia5:1}
A.an.prototype={
aA(){var s=this,r=s.$map
if(r==null){r=new A.bz(s.$ti.h("bz<1,2>"))
A.iD(s.a,r)
s.$map=r}return r},
k(a,b){return this.aA().k(0,b)},
R(a,b){this.$ti.h("~(1,2)").a(b)
this.aA().R(0,b)},
gT(){var s=this.aA()
return new A.ao(s,A.E(s).h("ao<1>"))},
gn(a){return this.aA().a}}
A.bO.prototype={}
A.es.prototype={
N(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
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
A.bL.prototype={
i(a){return"Null check operator used on a null value"}}
A.ct.prototype={
i(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.cL.prototype={
i(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.eg.prototype={
i(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.bs.prototype={}
A.c0.prototype={
i(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$iaF:1}
A.ax.prototype={
i(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.iL(r==null?"unknown":r)+"'"},
$iaL:1,
gdQ(){return this},
$C:"$1",
$R:1,
$D:null}
A.cf.prototype={$C:"$0",$R:0}
A.cg.prototype={$C:"$2",$R:2}
A.cJ.prototype={}
A.cI.prototype={
i(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.iL(s)+"'"}}
A.aZ.prototype={
L(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.aZ))return!1
return this.$_target===b.$_target&&this.a===b.a},
gu(a){return(A.cZ(this.a)^A.bM(this.$_target))>>>0},
i(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.cG(this.a)+"'")}}
A.cH.prototype={
i(a){return"RuntimeError: "+this.a}}
A.ad.prototype={
gn(a){return this.a},
gS(a){return this.a===0},
gT(){return new A.ao(this,A.E(this).h("ao<1>"))},
Y(a,b){A.E(this).h("a5<1,2>").a(b).R(0,new A.d9(this))},
k(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.dv(b)},
dv(a){var s,r,q=this.d
if(q==null)return null
s=this.cE(q,a)
r=this.bg(s,a)
if(r<0)return null
return s[r].b},
l(a,b,c){var s,r,q=this,p=A.E(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.bq(s==null?q.b=q.aX():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.bq(r==null?q.c=q.aX():r,b,c)}else q.dw(b,c)},
dw(a,b){var s,r,q,p,o=this,n=A.E(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.aX()
r=o.bf(a)
q=s[r]
if(q==null)s[r]=[o.aY(a,b)]
else{p=o.bg(q,a)
if(p>=0)q[p].b=b
else q.push(o.aY(a,b))}},
R(a,b){var s,r,q=this
A.E(q).h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.e(A.W(q))
s=s.c}},
bq(a,b,c){var s,r=A.E(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.aY(b,c)
else s.b=c},
aY(a,b){var s=this,r=A.E(s),q=new A.dh(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else s.f=s.f.c=q;++s.a
s.r=s.r+1&1073741823
return q},
bf(a){return J.ai(a)&1073741823},
cE(a,b){return a[this.bf(b)]},
bg(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.ab(a[r].a,b))return r
return-1},
i(a){return A.fX(this)},
aX(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$ifT:1}
A.d9.prototype={
$2(a,b){var s=this.a,r=A.E(s)
s.l(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.E(this.a).h("~(1,2)")}}
A.dh.prototype={}
A.ao.prototype={
gn(a){return this.a.a},
gS(a){return this.a.a===0},
gv(a){var s=this.a
return new A.bD(s,s.r,s.e,this.$ti.h("bD<1>"))}}
A.bD.prototype={
gt(){return this.d},
q(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.W(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iX:1}
A.bB.prototype={
gn(a){return this.a.a},
gv(a){var s=this.a
return new A.bC(s,s.r,s.e,this.$ti.h("bC<1,2>"))}}
A.bC.prototype={
gt(){var s=this.d
s.toString
return s},
q(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.W(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.aC(s.a,s.b,r.$ti.h("aC<1,2>"))
r.c=s.c
return!0}},
$iX:1}
A.bz.prototype={
bf(a){return A.lj(a)&1073741823},
bg(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.ab(a[r].a,b))return r
return-1}}
A.fm.prototype={
$1(a){return this.a(a)},
$S:10}
A.fn.prototype={
$2(a,b){return this.a(a,b)},
$S:20}
A.fo.prototype={
$1(a){return this.a(A.r(a))},
$S:26}
A.aj.prototype={
i(a){return this.bV(!1)},
bV(a){var s,r,q,p,o,n=this.cA(),m=this.aV(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.k(m,q)
o=m[q]
l=a?l+A.hO(o):l+A.v(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
cA(){var s,r=this.$s
while($.eZ.length<=r)B.a.m($.eZ,null)
s=$.eZ[r]
if(s==null){s=this.cr()
B.a.l($.eZ,r,s)}return s},
cr(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=A.c(new Array(l),t.G)
for(s=0;s<l;++s)k[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.l(k,q,r[s])}}return A.fW(k,t.K)}}
A.bd.prototype={
aV(){return[this.a,this.b]},
L(a,b){if(b==null)return!1
return b instanceof A.bd&&this.$s===b.$s&&J.ab(this.a,b.a)&&J.ab(this.b,b.b)},
gu(a){return A.fY(this.$s,this.a,this.b,B.r)}}
A.be.prototype={
aV(){return this.a},
L(a,b){if(b==null)return!1
return b instanceof A.be&&this.$s===b.$s&&A.kl(this.a,b.a)},
gu(a){return A.fY(this.$s,A.jP(this.a),B.r,B.r)}}
A.cs.prototype={
i(a){return"RegExp/"+this.a+"/"+this.b.flags},
gcI(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.hJ(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
dq(a){var s=this.b.exec(a)
if(s==null)return null
return new A.eX(s)},
$ieh:1,
$ik1:1}
A.eX.prototype={}
A.b2.prototype={
gD(a){return B.cK},
$iw:1,
$ifN:1}
A.bJ.prototype={}
A.cx.prototype={
gD(a){return B.cL},
$iw:1,
$ifO:1}
A.b4.prototype={
gn(a){return a.length},
$ia_:1}
A.bH.prototype={$ii:1,$if:1,$il:1}
A.bI.prototype={$ii:1,$if:1,$il:1}
A.b3.prototype={
gD(a){return B.cM},
$iw:1,
$ib3:1,
$id1:1}
A.cy.prototype={
gD(a){return B.cN},
$iw:1,
$id2:1}
A.cz.prototype={
gD(a){return B.cO},
$iw:1,
$id5:1}
A.cA.prototype={
gD(a){return B.cP},
$iw:1,
$id6:1}
A.cB.prototype={
gD(a){return B.cQ},
$iw:1,
$id7:1}
A.cC.prototype={
gD(a){return B.cS},
$iw:1,
$ieu:1}
A.cD.prototype={
gD(a){return B.cT},
$iw:1,
$iev:1}
A.bK.prototype={
gD(a){return B.cU},
gn(a){return a.length},
$iw:1,
$iew:1}
A.cE.prototype={
gD(a){return B.cV},
gn(a){return a.length},
$iw:1,
$iex:1}
A.bW.prototype={}
A.bX.prototype={}
A.bY.prototype={}
A.bZ.prototype={}
A.ag.prototype={
h(a){return A.c5(v.typeUniverse,this,a)},
p(a){return A.i5(v.typeUniverse,this,a)}}
A.cQ.prototype={}
A.cW.prototype={
i(a){return A.a1(this.a,null)}}
A.cP.prototype={
i(a){return this.a}}
A.c1.prototype={$iat:1}
A.eE.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:14}
A.eD.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:19}
A.eF.prototype={
$0(){this.a.$0()},
$S:6}
A.eG.prototype={
$0(){this.a.$0()},
$S:6}
A.f_.prototype={
ck(a,b){if(self.setTimeout!=null)self.setTimeout(A.c9(new A.f0(this,b),0),a)
else throw A.e(A.h2("`setTimeout()` not found."))}}
A.f0.prototype={
$0(){this.b.$0()},
$S:0}
A.cM.prototype={
b8(a){var s,r=this,q=r.$ti
q.h("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.br(a)
else{s=r.a
if(q.h("am<1>").b(a))s.bs(a)
else s.bx(a)}},
b9(a,b){var s
if(b==null)b=A.d0(a)
s=this.a
if(this.b)s.aR(new A.a3(a,b))
else s.aO(new A.a3(a,b))}}
A.f4.prototype={
$1(a){return this.a.$2(0,a)},
$S:7}
A.f5.prototype={
$2(a,b){this.a.$2(1,new A.bs(a,t.l.a(b)))},
$S:35}
A.fh.prototype={
$2(a,b){this.a(A.t(a),b)},
$S:16}
A.a3.prototype={
i(a){return A.v(this.a)},
$iA:1,
gar(){return this.b}}
A.cO.prototype={
b9(a,b){var s=this.a
if((s.a&30)!==0)throw A.e(A.hR("Future already completed"))
s.aO(A.kP(a,b))},
bZ(a){return this.b9(a,null)}}
A.bS.prototype={
b8(a){var s,r=this.$ti
r.h("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.e(A.hR("Future already completed"))
s.br(r.h("1/").a(a))}}
A.aw.prototype={
dB(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.b0(s,t.bN.a(this.d),a.a,t.y,t.K)},
dt(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.Q.b(q))p=l.cO(l,q,m,a.b,o,n,t.l)
else p=l.b0(l,t.v.a(q),m,o,n)
try{o=r.$ti.h("2/").a(p)
return o}catch(s){if(t.eK.b(A.al(s))){if((r.c&1)!==0)throw A.e(A.aY("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.e(A.aY("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.K.prototype={
cd(a,b,c){var s,r,q,p=this.$ti
p.p(c).h("1/(2)").a(a)
s=$.D
if(s===B.v){if(b!=null&&!t.Q.b(b)&&!t.v.b(b))throw A.e(A.cc(b,"onError",u.c))}else{r=p.c
a=s.bI(s,c.h("@<0/>").p(r).h("1(2)").a(a),c.h("0/"),r)
if(b!=null)b=A.it(b,s)}q=new A.K(s,c.h("K<0>"))
r=b==null?1:3
this.au(new A.aw(q,r,a,b,p.h("@<1>").p(c).h("aw<1,2>")))
return q},
bT(a,b,c){var s,r=this.$ti
r.p(c).h("1/(2)").a(a)
s=new A.K($.D,c.h("K<0>"))
this.au(new A.aw(s,19,a,b,r.h("@<1>").p(c).h("aw<1,2>")))
return s},
cQ(a){this.a=this.a&1|16
this.c=a},
aw(a){this.a=a.a&30|this.a&1
this.c=a.c},
au(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t.c.a(r.c)
if((s.a&24)===0){s.au(a)
return}r.aw(s)}q=r.b
q.ai(q,new A.eJ(r,a))}},
bF(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t.c.a(m.c)
if((n.a&24)===0){n.bF(a)
return}m.aw(n)}l.a=m.aD(a)
s=m.b
s.ai(s,new A.eN(l,m))}},
aC(){var s=t.F.a(this.c)
this.c=null
return this.aD(s)},
aD(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
bx(a){var s,r=this
r.$ti.c.a(a)
s=r.aC()
r.a=8
r.c=a
A.bb(r,s)},
cq(a){var s=this.aC()
this.aw(a)
A.bb(this,s)},
aR(a){var s=this.aC()
this.cQ(a)
A.bb(this,s)},
br(a){var s=this.$ti
s.h("1/").a(a)
if(s.h("am<1>").b(a)){this.bs(a)
return}this.cn(a)},
cn(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.ai(s,new A.eL(r,a))},
bs(a){A.h3(this.$ti.h("am<1>").a(a),this,!1)
return},
aO(a){var s
this.a^=2
s=this.b
s.ai(s,new A.eK(this,a))},
$iam:1}
A.eJ.prototype={
$0(){A.bb(this.a,this.b)},
$S:0}
A.eN.prototype={
$0(){A.bb(this.b,this.a.a)},
$S:0}
A.eM.prototype={
$0(){A.h3(this.a.a,this.b,!0)},
$S:0}
A.eL.prototype={
$0(){this.a.bx(this.b)},
$S:0}
A.eK.prototype={
$0(){this.a.aR(this.b)},
$S:0}
A.eQ.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.bJ(p,t.fO.a(q.d),t.z)}catch(o){s=A.al(o)
r=A.bm(o)
if(k.c&&t.n.a(k.b.a.c).a===s){q=k.a
q.c=t.n.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.d0(q)
n=k.a
n.c=new A.a3(q,p)
q=n}q.b=!0
return}if(j instanceof A.K&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.n.a(j.c)
q.b=!0}return}if(j instanceof A.K){m=k.b.a
l=new A.K(m.b,m.$ti)
j.cd(new A.eR(l,m),new A.eS(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:0}
A.eR.prototype={
$1(a){this.a.cq(this.b)},
$S:14}
A.eS.prototype={
$2(a,b){A.c6(a)
t.l.a(b)
this.a.aR(new A.a3(a,b))},
$S:17}
A.eP.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.b0(l,o.h("2/(1)").a(p.d),m,o.h("2/"),n)}catch(k){s=A.al(k)
r=A.bm(k)
q=s
p=r
if(p==null)p=A.d0(q)
o=this.a
o.c=new A.a3(q,p)
o.b=!0}},
$S:0}
A.eO.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.n.a(l.a.a.c)
p=l.b
if(p.a.dB(s)&&p.a.e!=null){p.c=p.a.dt(s)
p.b=!1}}catch(o){r=A.al(o)
q=A.bm(o)
p=t.n.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.d0(p)
m=l.b
m.c=new A.a3(p,n)
p=m}p.b=!0}},
$S:0}
A.cN.prototype={}
A.cU.prototype={}
A.eB.prototype={
d1(a,b){return new A.eC(this,this.cM(this,b.h("0()").a(a),b),b)},
bA(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.l4(b,c)
return}r=s.gbm()
q=r.gdR()
p=$.D
try{$.D=q
s.ds(r,r.gaZ(),a,b,c)
$.D=p}catch(m){o=A.al(m)
n=A.bm(m)
$.D=p
l=b===o?c:n
q.bA(r,o,l)}},
bJ(a,b,c){var s,r,q
c.h("0()").a(b)
r=$.D
if(r===a)return b.$0()
s=r
$.D=a
try{r=b.$0()
return r}finally{$.D=s}q=null.gbm()
return null.dS(q,q.gaZ(),a,b)},
b0(a,b,c,d,e){var s,r,q
d.h("@<0>").p(e).h("1(2)").a(b)
e.a(c)
r=$.D
if(r===a)return b.$1(c)
s=r
$.D=a
try{r=b.$1(c)
return r}finally{$.D=s}q=null.gbm()
return null.ds(q,q.gaZ(),a,b,c)},
cO(a,b,c,d,e,f,g){var s,r,q
e.h("@<0>").p(f).p(g).h("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.D
if(r===a)return b.$2(c,d)
s=r
$.D=a
try{r=b.$2(c,d)
return r}finally{$.D=s}q=null.gbm()
return null.dT(q,q.gaZ(),a,b,c,d)},
cM(a,b,c){c.h("0()").a(b)
return b},
bI(a,b,c,d){c.h("@<0>").p(d).h("1(2)").a(b)
return b},
bH(a,b,c,d,e){c.h("@<0>").p(d).p(e).h("1(2,3)").a(b)
return b},
cz(a,b,c){return null},
ai(a,b){A.l5(a,t.M.a(b))
return}}
A.eC.prototype={
$0(){var s=this.a
return s.bJ(s,this.b,this.c)},
$S(){return this.c.h("0()")}}
A.fc.prototype={
$0(){A.jC(this.a,this.b)},
$S:0}
A.bT.prototype={
gn(a){return this.a},
gS(a){return this.a===0},
gT(){return new A.bU(this,this.$ti.h("bU<1>"))},
c_(a){var s,r
if(typeof a=="string"&&a!=="__proto__"){s=this.b
return s==null?!1:s[a]!=null}else if(typeof a=="number"&&(a&1073741823)===a){r=this.c
return r==null?!1:r[a]!=null}else return this.ct(a)},
ct(a){var s=this.d
if(s==null)return!1
return this.a6(this.bw(s,a),a)>=0},
k(a,b){var s,r,q
if(typeof b=="string"&&b!=="__proto__"){s=this.b
r=s==null?null:A.hX(s,b)
return r}else if(typeof b=="number"&&(b&1073741823)===b){q=this.c
r=q==null?null:A.hX(q,b)
return r}else return this.cD(b)},
cD(a){var s,r,q=this.d
if(q==null)return null
s=this.bw(q,a)
r=this.a6(s,a)
return r<0?null:s[r+1]},
l(a,b,c){var s,r,q,p,o,n,m=this,l=m.$ti
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"&&b!=="__proto__"){s=m.b
m.bu(s==null?m.b=A.h4():s,b,c)}else if(typeof b=="number"&&(b&1073741823)===b){r=m.c
m.bu(r==null?m.c=A.h4():r,b,c)}else{q=m.d
if(q==null)q=m.d=A.h4()
p=A.cZ(b)&1073741823
o=q[p]
if(o==null){A.h5(q,p,[b,c]);++m.a
m.e=null}else{n=m.a6(o,b)
if(n>=0)o[n+1]=c
else{o.push(b,c);++m.a
m.e=null}}}},
R(a,b){var s,r,q,p,o,n,m=this,l=m.$ti
l.h("~(1,2)").a(b)
s=m.bv()
for(r=s.length,q=l.c,l=l.y[1],p=0;p<r;++p){o=s[p]
q.a(o)
n=m.k(0,o)
b.$2(o,n==null?l.a(n):n)
if(s!==m.e)throw A.e(A.W(m))}},
bv(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.e
if(h!=null)return h
h=A.aN(i.a,null,!1,t.z)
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
bu(a,b,c){var s=this.$ti
s.c.a(b)
s.y[1].a(c)
if(a[b]==null){++this.a
this.e=null}A.h5(a,b,c)},
bw(a,b){return a[A.cZ(b)&1073741823]}}
A.bc.prototype={
a6(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;r+=2){q=a[r]
if(q==null?b==null:q===b)return r}return-1}}
A.bU.prototype={
gn(a){return this.a.a},
gS(a){return this.a.a===0},
gv(a){var s=this.a
return new A.bV(s,s.bv(),this.$ti.h("bV<1>"))}}
A.bV.prototype={
gt(){var s=this.d
return s==null?this.$ti.c.a(s):s},
q(){var s=this,r=s.b,q=s.c,p=s.a
if(r!==p.e)throw A.e(A.W(p))
else if(q>=r.length){s.d=null
return!1}else{s.d=r[q]
s.c=q+1
return!0}},
$iX:1}
A.aP.prototype={
gv(a){var s=this,r=new A.aQ(s,s.r,A.E(s).h("aQ<1>"))
r.c=s.e
return r},
gn(a){return this.a},
ab(a,b){var s
if((b&1073741823)===b){s=this.c
if(s==null)return!1
return t.V.a(s[b])!=null}else return this.cs(b)},
cs(a){var s=this.d
if(s==null)return!1
return this.a6(s[this.by(a)],a)>=0},
m(a,b){var s,r,q=this
A.E(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.bt(s==null?q.b=A.h6():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.bt(r==null?q.c=A.h6():r,b)}else return q.cl(b)},
cl(a){var s,r,q,p=this
A.E(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.h6()
r=p.by(a)
q=s[r]
if(q==null)s[r]=[p.aQ(a)]
else{if(p.a6(q,a)>=0)return!1
q.push(p.aQ(a))}return!0},
bt(a,b){A.E(this).c.a(b)
if(t.V.a(a[b])!=null)return!1
a[b]=this.aQ(b)
return!0},
aQ(a){var s=this,r=new A.cT(A.E(s).c.a(a))
if(s.e==null)s.e=s.f=r
else s.f=s.f.b=r;++s.a
s.r=s.r+1&1073741823
return r},
by(a){return J.ai(a)&1073741823},
a6(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.ab(a[r].a,b))return r
return-1}}
A.cT.prototype={}
A.aQ.prototype={
gt(){var s=this.d
return s==null?this.$ti.c.a(s):s},
q(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.e(A.W(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$iX:1}
A.z.prototype={
gv(a){return new A.aM(a,a.length,A.bn(a).h("aM<z.E>"))},
a_(a,b){if(!(b>=0&&b<a.length))return A.k(a,b)
return a[b]},
gca(a){return a.length!==0},
af(a,b,c){var s=A.bn(a)
return new A.aq(a,s.p(c).h("1(z.E)").a(b),s.h("@<z.E>").p(c).h("aq<1,2>"))},
i(a){return A.fQ(a,"[","]")}}
A.J.prototype={
R(a,b){var s,r,q,p=A.E(this)
p.h("~(J.K,J.V)").a(b)
for(s=this.gT(),s=s.gv(s),p=p.h("J.V");s.q();){r=s.gt()
q=this.k(0,r)
b.$2(r,q==null?p.a(q):q)}},
gn(a){var s=this.gT()
return s.gn(s)},
gS(a){var s=this.gT()
return s.gS(s)},
i(a){return A.fX(this)},
$ia5:1}
A.di.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.v(a)
r.a=(r.a+=s)+": "
s=A.v(b)
r.a+=s},
$S:9}
A.b7.prototype={
af(a,b,c){var s=A.E(this)
return new A.aK(this,s.p(c).h("1(2)").a(b),s.h("@<1>").p(c).h("aK<1,2>"))},
i(a){return A.fQ(this,"{","}")},
$ii:1,
$if:1}
A.c_.prototype={}
A.cR.prototype={
k(a,b){var s,r=this.b
if(r==null)return this.c.k(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.cL(b):s}},
gn(a){return this.b==null?this.c.a:this.az().length},
gS(a){return this.gn(0)===0},
gT(){if(this.b==null){var s=this.c
return new A.ao(s,A.E(s).h("ao<1>"))}return new A.cS(this)},
R(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.R(0,b)
s=o.az()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.f7(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.e(A.W(o))}},
az(){var s=t.bM.a(this.c)
if(s==null)s=this.c=A.c(Object.keys(this.a),t.s)
return s},
cL(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.f7(this.a[a])
return this.b[a]=s}}
A.cS.prototype={
gn(a){return this.a.gn(0)},
a_(a,b){var s=this.a
if(s.b==null)s=s.gT().a_(0,b)
else{s=s.az()
if(!(b>=0&&b<s.length))return A.k(s,b)
s=s[b]}return s},
gv(a){var s=this.a
if(s.b==null){s=s.gT()
s=s.gv(s)}else{s=s.az()
s=new J.aJ(s,s.length,A.Q(s).h("aJ<1>"))}return s}}
A.ch.prototype={}
A.cj.prototype={}
A.bA.prototype={
i(a){var s=A.cm(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.cu.prototype={
i(a){return"Cyclic error in JSON stringify"}}
A.da.prototype={
c0(a,b){var s=A.l2(a,this.gda().a)
return s},
c1(a,b){var s=A.kb(a,this.gdc().b,null)
return s},
gdc(){return B.aa},
gda(){return B.a9}}
A.dc.prototype={}
A.db.prototype={}
A.eV.prototype={
cf(a){var s,r,q,p,o,n,m=a.length
for(s=this.c,r=0,q=0;q<m;++q){p=a.charCodeAt(q)
if(p>92){if(p>=55296){o=p&64512
if(o===55296){n=q+1
n=!(n<m&&(a.charCodeAt(n)&64512)===56320)}else n=!1
if(!n)if(o===56320){o=q-1
o=!(o>=0&&(a.charCodeAt(o)&64512)===55296)}else o=!1
else o=!0
if(o){if(q>r)s.a+=B.j.a4(a,r,q)
r=q+1
o=A.P(92)
s.a+=o
o=A.P(117)
s.a+=o
o=A.P(100)
s.a+=o
o=p>>>8&15
o=A.P(o<10?48+o:87+o)
s.a+=o
o=p>>>4&15
o=A.P(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.P(o<10?48+o:87+o)
s.a+=o}}continue}if(p<32){if(q>r)s.a+=B.j.a4(a,r,q)
r=q+1
o=A.P(92)
s.a+=o
switch(p){case 8:o=A.P(98)
s.a+=o
break
case 9:o=A.P(116)
s.a+=o
break
case 10:o=A.P(110)
s.a+=o
break
case 12:o=A.P(102)
s.a+=o
break
case 13:o=A.P(114)
s.a+=o
break
default:o=A.P(117)
s.a+=o
o=A.P(48)
s.a=(s.a+=o)+o
o=p>>>4&15
o=A.P(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.P(o<10?48+o:87+o)
s.a+=o
break}}else if(p===34||p===92){if(q>r)s.a+=B.j.a4(a,r,q)
r=q+1
o=A.P(92)
s.a+=o
o=A.P(p)
s.a+=o}}if(r===0)s.a+=a
else if(r<m)s.a+=B.j.a4(a,r,m)},
aP(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.e(new A.cu(a,null))}B.a.m(s,a)},
aM(a){var s,r,q,p,o=this
if(o.ce(a))return
o.aP(a)
try{s=o.b.$1(a)
if(!o.ce(s)){q=A.hK(a,null,o.gbE())
throw A.e(q)}q=o.a
if(0>=q.length)return A.k(q,-1)
q.pop()}catch(p){r=A.al(p)
q=A.hK(a,r,o.gbE())
throw A.e(q)}},
ce(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.n.i(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.cf(a)
s.a+='"'
return!0}else if(t.j.b(a)){q.aP(a)
q.dO(a)
s=q.a
if(0>=s.length)return A.k(s,-1)
s.pop()
return!0}else if(t.f.b(a)){q.aP(a)
r=q.dP(a)
s=q.a
if(0>=s.length)return A.k(s,-1)
s.pop()
return r}else return!1},
dO(a){var s,r=this.c
r.a+="["
if(J.jp(a)){if(0>=a.length)return A.k(a,0)
this.aM(a[0])
for(s=1;s<a.length;++s){r.a+=","
this.aM(a[s])}}r.a+="]"},
dP(a){var s,r,q,p,o,n,m=this,l={}
if(a.gS(a)){m.c.a+="{}"
return!0}s=a.gn(a)*2
r=A.aN(s,null,!1,t.X)
q=l.a=0
l.b=!0
a.R(0,new A.eW(l,r))
if(!l.b)return!1
p=m.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
m.cf(A.r(r[q]))
p.a+='":'
n=q+1
if(!(n<s))return A.k(r,n)
m.aM(r[n])}p.a+="}"
return!0}}
A.eW.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.a.l(s,r.a++,a)
B.a.l(s,r.a++,b)},
$S:9}
A.eU.prototype={
gbE(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.ck.prototype={
L(a,b){var s
if(b==null)return!1
s=!1
if(b instanceof A.ck)if(this.a===b.a)s=this.b===b.b
return s},
gu(a){return A.fY(this.a,this.b,B.r,B.r)},
i(a){var s=this,r=A.jA(A.jY(s)),q=A.cl(A.jW(s)),p=A.cl(A.jS(s)),o=A.cl(A.jT(s)),n=A.cl(A.jV(s)),m=A.cl(A.jX(s)),l=A.hE(A.jU(s)),k=s.b,j=k===0?"":A.hE(k)
return r+"-"+q+"-"+p+" "+o+":"+n+":"+m+"."+l+j+"Z"}}
A.eH.prototype={
i(a){return this.a5()}}
A.A.prototype={
gar(){return A.jR(this)}}
A.cd.prototype={
i(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.cm(s)
return"Assertion failed"}}
A.at.prototype={}
A.ac.prototype={
gaU(){return"Invalid argument"+(!this.a?"(s)":"")},
gaT(){return""},
i(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.v(p),n=s.gaU()+q+o
if(!s.a)return n
return n+s.gaT()+": "+A.cm(s.gbh())},
gbh(){return this.b}}
A.bN.prototype={
gbh(){return A.i9(this.b)},
gaU(){return"RangeError"},
gaT(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.v(q):""
else if(q==null)s=": Not greater than or equal to "+A.v(r)
else if(q>r)s=": Not in inclusive range "+A.v(r)+".."+A.v(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.v(r)
return s}}
A.cn.prototype={
gbh(){return A.t(this.b)},
gaU(){return"RangeError"},
gaT(){if(A.t(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gn(a){return this.f}}
A.bR.prototype={
i(a){return"Unsupported operation: "+this.a}}
A.cK.prototype={
i(a){return"UnimplementedError: "+this.a}}
A.bQ.prototype={
i(a){return"Bad state: "+this.a}}
A.ci.prototype={
i(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.cm(s)+"."}}
A.bP.prototype={
i(a){return"Stack Overflow"},
gar(){return null},
$iA:1}
A.eI.prototype={
i(a){return"Exception: "+this.a}}
A.bt.prototype={
i(a){var s=this.a,r=""!==s?"FormatException: "+s:"FormatException",q=this.b
if(typeof q=="string"){if(q.length>78)q=B.j.a4(q,0,75)+"..."
return r+"\n"+q}else return r}}
A.f.prototype={
af(a,b,c){var s=A.E(this)
return A.jN(this,s.p(c).h("1(f.E)").a(b),s.h("f.E"),c)},
gn(a){var s,r=this.gv(this)
for(s=0;r.q();)++s
return s},
a_(a,b){var s,r
A.k_(b,"index")
s=this.gv(this)
for(r=b;s.q();){if(r===0)return s.gt();--r}throw A.e(A.hF(b,b-r,this,"index"))},
i(a){return A.jD(this,"(",")")}}
A.aC.prototype={
i(a){return"MapEntry("+A.v(this.a)+": "+A.v(this.b)+")"}}
A.I.prototype={
gu(a){return A.j.prototype.gu.call(this,0)},
i(a){return"null"}}
A.j.prototype={$ij:1,
L(a,b){return this===b},
gu(a){return A.bM(this)},
i(a){return"Instance of '"+A.cG(this)+"'"},
gD(a){return A.lp(this)},
toString(){return this.i(this)}}
A.cV.prototype={
i(a){return""},
$iaF:1}
A.b9.prototype={
gn(a){return this.a.length},
i(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$ik5:1}
A.ef.prototype={
i(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.fq.prototype={
$1(a){var s,r,q,p
if(A.is(a))return a
s=this.a
if(s.c_(a))return s.k(0,a)
if(t.f.b(a)){r={}
s.l(0,a,r)
for(s=a.gT(),s=s.gv(s);s.q();){q=s.gt()
r[q]=this.$1(a.k(0,q))}return r}else if(t.R.b(a)){p=[]
s.l(0,a,p)
B.a.Y(p,J.jr(a,this,t.z))
return p}else return a},
$S:8}
A.fA.prototype={
$1(a){return this.a.b8(this.b.h("0/?").a(a))},
$S:7}
A.fB.prototype={
$1(a){if(a==null)return this.a.bZ(new A.ef(a===undefined))
return this.a.bZ(a)},
$S:7}
A.fi.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(A.ir(a))return a
s=this.a
a.toString
if(s.c_(a))return s.k(0,a)
if(a instanceof Date){r=a.getTime()
if(r<-864e13||r>864e13)A.fD(A.b6(r,-864e13,864e13,"millisecondsSinceEpoch",null))
return new A.ck(r,0,!0)}if(a instanceof RegExp)throw A.e(A.aY("structured clone of RegExp",null))
if(a instanceof Promise)return A.fz(a,t.X)
q=Object.getPrototypeOf(a)
if(q===Object.prototype||q===null){p=t.X
o=A.fU(p,p)
s.l(0,a,o)
n=Object.keys(a)
m=[]
for(s=n.length,l=0;l<n.length;n.length===s||(0,A.V)(n),++l)m.push(A.iA(n[l]))
for(k=0;k<n.length;++k){j=n[k]
if(!(k<m.length))return A.k(m,k)
i=m[k]
if(j!=null)o.l(0,i,this.$1(a[j]))}return o}if(a instanceof Array){h=a
o=[]
s.l(0,a,o)
g=A.t(a.length)
for(k=0;k<g;++k){if(!(k<h.length))return A.k(h,k)
o.push(this.$1(h[k]))}return o}return a},
$S:8}
A.eY.prototype={
cj(a){var s,r,q,p,o,n,m,l=this,k=4294967296
do{s=a>>>0
a=B.b.J(a-s,k)
r=a>>>0
a=B.b.J(a-r,k)
q=(~s>>>0)+(s<<21>>>0)
p=q>>>0
r=(~r>>>0)+((r<<21|s>>>11)>>>0)+B.b.J(q-p,k)>>>0
q=((p^(p>>>24|r<<8))>>>0)*265
s=q>>>0
r=((r^r>>>24)>>>0)*265+B.b.J(q-s,k)>>>0
q=((s^(s>>>14|r<<18))>>>0)*21
s=q>>>0
r=((r^r>>>14)>>>0)*21+B.b.J(q-s,k)>>>0
s=(s^(s>>>28|r<<4))>>>0
r=(r^r>>>28)>>>0
q=(s<<31>>>0)+s
p=q>>>0
o=B.b.J(q-p,k)
q=l.a*1037
n=l.a=q>>>0
m=l.b*1037+B.b.J(q-n,k)>>>0
l.b=m
n=(n^p)>>>0
l.a=n
o=(m^r+((r<<31|s>>>1)>>>0)+o>>>0)>>>0
l.b=o}while(a!==0)
if(o===0&&n===0)l.a=23063
l.a7()
l.a7()
l.a7()
l.a7()},
a7(){var s=this,r=s.a,q=4294901760*r,p=q>>>0,o=55905*r,n=o>>>0,m=n+p+s.b
r=m>>>0
s.a=r
s.b=B.b.J(o-n+(q-p)+(m-r),4294967296)>>>0},
dD(){var s,r=this
r.a7()
s=r.a
r.a7()
return((s&67108863)*134217728+(r.a&134217727))/9007199254740992}}
A.af.prototype={
a5(){return"Role."+this.b}}
A.ay.prototype={
a5(){return"Family."+this.b}}
A.Y.prototype={}
A.q.prototype={}
A.u.prototype={}
A.a4.prototype={
dA(a){var s,r,q,p=this.d,o=p.k(0,a)
if(o!=null)return o
A:{if(B.k===a||B.i===a){p=p.k(0,B.d)
p.toString
break A}if(B.l===a){s=A.c([],t._)
for(p=p.k(0,B.e),r=p.length,q=0;q<p.length;p.length===r||(0,A.V)(p),++q)s.push(A.hh(p[q],0.6))
p=s
break A}p=p.k(0,B.d)
p.toString
break A}return p}}
A.b8.prototype={
gU(){var s=A.fr(this.a)
return s==null?B.a.gaq($.fK()):s},
gbn(){var s=A.fr(this.b)
return s==null?this.gU():s},
Z(a,b,c,d,e,f,g){var s=this.V(),r=A.jK(t.N,t.K)
r.Y(0,s)
if(c!=null)r.l(0,"kit",c)
if(f!=null)r.l(0,"subKit",f)
if(a!=null)r.l(0,"accent",a)
if(g!=null)r.l(0,"tone",g)
if(e!=null)r.l(0,"pitch",e)
if(d!=null)r.l(0,"length",d)
if(b!=null)r.l(0,"comfort",b)
return A.el(r)},
d4(a){var s=null
return this.Z(s,a,s,s,s,s,s)},
d6(a){var s=null
return this.Z(s,s,s,a,s,s,s)},
d7(a){var s=null
return this.Z(s,s,s,s,a,s,s)},
d9(a){var s=null
return this.Z(s,s,s,s,s,s,a)},
d3(a){var s=null
return this.Z(a,s,s,s,s,s,s)},
d8(a){var s=null
return this.Z(s,s,s,s,s,a,s)},
d5(a){var s=null
return this.Z(s,s,a,s,s,s,s)},
V(){var s=this
return A.N(["kit",s.a,"subKit",s.b,"accent",s.c,"tone",s.d,"pitch",s.e,"length",s.f,"comfort",s.r],t.N,t.K)},
L(a,b){if(b==null)return!1
return b instanceof A.b8&&b.V().i(0)===this.V().i(0)},
gu(a){return B.j.gu(this.V().i(0))},
gn(a){return this.f}}
A.em.prototype={
$4(a,b,c,d){var s,r,q=this.a.k(0,a)
A:{if(typeof q=="number"){s=isFinite(q)
r=q}else{r=null
s=!1}if(s){s=B.b.C(J.js(r),b,c)
break A}s=d
break A}return s},
$S:18}
A.fg.prototype={
$2(a,b){return A.c([A.H(a,0.004,0,0.07,null,0,1,a*1.05,b,null,0.012,"triangle"),new A.u(a,6,"bandpass",null,b*0.5,0.02,0.002)],t._)},
$S:3}
A.f6.prototype={
$2(a,b){return A.c([A.H(a,0.004,0,0.09,null,0,1,a*1.02,b,null,0.012,"sine")],t._)},
$S:3}
A.f8.prototype={
$2(a,b){var s="triangle",r=null,q=b<0.1?0.05:0.25,p=a*1.48
return A.c([A.H(a,0.004,0,q,r,0,1,a,b,r,0.012,s),A.H(p,0.004,0,q,r,0,1,p,b*0.7,r,0.012,s)],t._)},
$S:3}
A.f3.prototype={
$2(a,b){var s=null,r=a*2.6
return A.c([A.H(a,0.004,0,0.3,s,0,1,a,b,s,0.012,"triangle"),A.H(r,0.004,0,0.15,s,0,1,r,b*0.25,s,0.012,"sine")],t._)},
$S:3}
A.ar.prototype={
bX(a){var s,r,q=this
a.a=q.b
s=q.c
a.b=s
r=A.b1(q.d,t.L)
a.scc(r)
a.d=q.e
a.e=q.f
a.f=q.r&&s.ga2()},
gbo(){var s,r,q=this,p=q.r?" (dotted quarter)":""
p=A.c([""+q.b+" BPM"+p,q.c.ga3()],t.s)
s=q.e
if(s!==B.c){r=A.ei(" \\(\\d\\)")
p.push(A.iJ(s.d,r,""))}if((s.c&1)===0&&q.f>50)p.push("swing "+q.f+"%")
s=q.w
s=s==null?null:s.gU().b
if(s!=null)p.push(s)
return B.a.K(p," \xb7 ")},
V(){var s,r,q,p,o,n=this,m=A.fU(t.N,t.K)
m.l(0,"name",n.a)
m.l(0,"bpm",n.b)
m.l(0,"meter",n.c.gW())
s=A.c([],t.s)
for(r=n.d,q=r.length,p=0;p<r.length;r.length===q||(0,A.V)(r),++p)s.push(r[p].b)
m.l(0,"levels",s)
m.l(0,"sub",n.e.b)
m.l(0,"swing",n.f)
m.l(0,"dotted",n.r)
o=n.w
if(o!=null)m.l(0,"sound",o.V())
return m}}
A.O.prototype={}
A.aO.prototype={
a5(){return"SpotFamily."+this.b}}
A.p.prototype={}
A.ft.prototype={
$1(a){return A.t(a)>this.a},
$S:1}
A.fu.prototype={
$0(){return 300},
$S:11}
A.fx.prototype={
$1(a){return A.t(a)<this.a},
$S:1}
A.fy.prototype={
$0(){return 20},
$S:11}
A.a0.prototype={
a5(){return"Level."+this.b}}
A.df.prototype={
$1(a){return t.L.a(a).b===this.a},
$S:21}
A.dg.prototype={
$0(){return B.G},
$S:36}
A.aG.prototype={
a5(){return"Voice."+this.b}}
A.R.prototype={
a5(){return"Subdivision."+this.b}}
A.eo.prototype={
$1(a){return t.gz.a(a).b===this.a},
$S:22}
A.ep.prototype={
$0(){return B.c},
$S:23}
A.bF.prototype={
ci(a,b,c){var s,r=this.a
if(r<1||r>32)throw A.e(A.cc(r,"beats","must be 1 to 32"))
s=this.b
if(!B.a.ab(B.K,s))throw A.e(A.cc(s,"unit","must be one of "+A.v(B.K)))
s=this.c
if(B.a.bW(s,new A.dj())||B.a.dr(s,0,new A.dk(),t.S)!==r)throw A.e(A.cc(c,"groups","must add up to "+r))},
ga2(){if(this.b>=8){var s=this.a
s=B.b.ah(s,3)===0&&s>3&&B.a.a0(this.c,new A.dn())}else s=!1
return s},
gaN(){var s,r,q,p,o,n=A.c([],t.t)
for(s=this.c,r=s.length,q=0,p=0;p<r;++p){o=s[p]
B.a.m(n,q)
q+=o}return n},
ga3(){var s=this,r=s.c,q=B.a.a0(r,new A.dp())||s.ga2(),p=""+s.a,o=""+s.b
return q?p+"/"+o:p+"/"+o+" ("+B.a.K(r,"+")+")"},
gW(){var s=this.c,r=""+this.a,q=""+this.b
return B.a.a0(s,new A.dl())?r+"/"+q:r+"/"+q+":"+B.a.K(s,"+")},
ac(){var s,r,q,p,o=this.gaN(),n=A.hM(o,A.Q(o).c)
o=A.c([],t.a)
for(s=this.a,r=this.c,q=0;q<s;++q){if(q===0)p=B.R
else if(n.ab(0,q))p=B.G
else p=B.a.a0(r,new A.dm())?B.G:B.S
o.push(p)}return o},
L(a,b){if(b==null)return!1
return b instanceof A.bF&&b.gW()===this.gW()},
gu(a){return B.j.gu(this.gW())}}
A.dj.prototype={
$1(a){return A.t(a)<1},
$S:1}
A.dk.prototype={
$2(a,b){return A.t(a)+A.t(b)},
$S:24}
A.dn.prototype={
$1(a){return A.t(a)===3},
$S:1}
A.dp.prototype={
$1(a){return A.t(a)===1},
$S:1}
A.dl.prototype={
$1(a){return A.t(a)===1},
$S:1}
A.dm.prototype={
$1(a){return A.t(a)===1},
$S:1}
A.fl.prototype={
$2(a,b){var s,r,q,p,o,n
t.bW.a(b)
s=this.a
if(s.a>=12)return
if(a===0){s.m(0,B.a.K(b,"+"))
return}for(s=[2,3],r=s.length,q=t.S,p=0;p<r;++p){o=s[p]
if(o<=a&&a-o!==1){n=A.b1(b,q)
n.push(o)
this.$2(a-o,n)}}},
$S:25}
A.d4.prototype={
gbY(){var s=60/this.a
return this.f&&this.b.ga2()?s/3:s},
d2(a){var s,r,q=this,p=q.gbY(),o=q.d.c,n=p/o
if((o&1)!==0||q.e===50)return n
s=n*2
r=B.b.C(q.e,50,75)/100
return(a&1)===0?s*r:s*(1-r)},
dM(a,b){var s,r=this.c
if(!(a<r.length))return A.k(r,a)
s=r[a]
if(s===B.T)return B.z
if(b>0)return B.O
switch(s.a){case 0:r=B.C
break
case 1:r=B.D
break
case 2:r=B.N
break
case 3:r=B.z
break
default:r=null}return r},
scc(a){this.c=t.B.a(a)}}
A.en.prototype={
bi(a){var s,r=this,q=!1
if(r.a)if(r.c>=1){s=r.b
if(s!==0){q=r.d
q=s>0?B.b.C(B.b.F(q),20,300)>a:B.b.C(B.b.F(q),20,300)<a}}return q},
bk(a,b){var s,r,q,p=this
if(!p.bi(a))return a
s=B.b.C(B.b.F(p.d),20,300)
r=p.b
q=a+r*B.b.bp(b,p.c)
return B.b.C(B.n.F(r>0?Math.min(q,s):Math.max(q,s)),20,300)},
d0(a,b){var s,r=this
if(!r.bi(a)||r.bk(a,b)===B.b.C(B.b.F(r.d),20,300))return null
s=r.c
return s-B.b.ah(b,s)},
dE(a,b){var s,r,q,p,o,n,m=this
if(!m.a)return""
if(!m.bi(a)){s=m.b
if(s===0)s="Speed trainer: set a change other than 0 BPM."
else{r=m.d
s=s>0?"not above":"not below"
s="Speed trainer: the target ("+r+" BPM) is "+s+" the current tempo, so the tempo will stay put."}return s}q=m.bk(a,b)
p=m.d0(a,b)
if(p==null)return"Speed trainer: reached "+m.d+" BPM. Holding here."
s=m.b
o=s>0?"+":"\u2212"
r=m.d
n=p===1?"":"s"
return"Speed trainer: "+q+" \u2192 "+r+" BPM \xb7 next "+o+Math.abs(s)+" in "+A.v(p)+" bar"+n}}
A.d3.prototype={
c9(a){var s,r=this
if(!r.a||r.c<1||r.b<1)return!1
s=r.b
return B.b.ah(a,s+r.c)>=s}}
A.bq.prototype={
i(a){var s=this
return"Click("+B.n.dH(s.a,3)+", "+s.b.i(0)+", bar "+s.c+", cell "+s.d+"."+s.e+")"}}
A.ek.prototype={
bj(){var s,r,q=this
q.d=q.a.a
s=q.y===0&&q.z===0
r=q.x
q.e=s?r:r+1},
dC(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
if(g.r>0){s=g.a
r=s.b
q=r.c
p=r.gaN()
r=g.w
o=q.length
n=B.b.ah(r,o)
m=g.Q
l=n===0?B.C:B.D
k=g.f
r=B.b.bp(r,o)
if(!(n<p.length))return A.k(p,n)
j=p[n]
i=s.a
g.Q=m+s.gbY()*q[n];++g.w;--g.r
return new A.bq(m,l,-k+r,j,0,i,!0,n+1,o)}s=g.y
r=g.a
if(s>=r.b.a){s=g.z=g.y=0;++g.x}o=g.z
if(o>=r.d.c)o=g.z=0
if(s===0&&o===0&&g.b.a)r.a=g.b.bk(g.d,g.x-g.e)
h=g.c.c9(g.x)?B.z:r.dM(g.y,g.z)
s=g.Q
o=g.x
m=g.y
l=g.z
k=r.a
g.Q=s+r.d2(l)
if(++g.z>=r.d.c){g.z=0
if(++g.y>=r.b.a){g.y=0;++g.x}}return new A.bq(s,h,o,m,l,k,!1,0,0)}}
A.er.prototype={
dG(a){var s=this.c
if(s.length!==0&&a-B.a.gcb(s)>2000)B.a.aa(s)
B.a.m(s,a)
if(s.length>5)B.a.aL(s,0)
if(s.length<2)return null
return B.b.C(B.n.F(6e4/((B.a.gcb(s)-B.a.gaq(s))/(s.length-1))),20,300)}}
A.fw.prototype={
$1(a){return this.a.$0()},
$S:4}
A.fv.prototype={
$1(a){return this.a.$0()},
$S:4}
A.ey.prototype={
a9(){var s=0,r=A.ip(t.H),q,p=2,o=[],n=this,m,l,k,j,i
var $async$a9=A.iw(function(a,b){if(a===1){o.push(b)
s=p}for(;;)switch(s){case 0:n.b=!0
m=A.a(v.G.navigator).wakeLock
k=t.m
if(!k.b(m)||n.a!=null){s=1
break}p=4
l=A.az(A.a(m),"request","screen",null,k)
s=7
return A.ia(A.fz(l,k),$async$a9)
case 7:k=b
n.a=k
k.toString
A.m(k,"release",new A.ez(n))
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
case 6:case 1:return A.ic(q,r)
case 2:return A.ib(o.at(-1),r)}})
return A.id($async$a9,r)},
dF(){var s,r
this.b=!1
s=this.a
this.a=null
if(s!=null)try{A.az(s,"release",null,null,t.X)}catch(r){}}}
A.ez.prototype={
$0(){return this.a.a=null},
$S:0}
A.fC.prototype={
$1(a){A.c6(a)
return null},
$S:30}
A.fI.prototype={
$0(){var s,r=A.cX(this.a.getAttribute("data-theme"))==="light",q=r?"Switch to dark theme":"Switch to light theme",p=this.b
p.setAttribute("aria-label",q)
p.setAttribute("title",q)
s=A.a7(p.firstElementChild)
if(s!=null){p=r?"\u263e":"\u2600"
s.textContent=p}},
$S:0}
A.fH.prototype={
$0(){var s=this.a,r=A.cX(s.getAttribute("data-theme"))==="light"?"dark":"light"
s.setAttribute("data-theme",r)
A.aa("ds-theme",r)
this.b.$0()},
$S:0}
A.fE.prototype={
$1(a){A.a(a)
A.az(a,"preventDefault",null,null,t.X)
this.a.a=a
this.b.hidden=!1},
$S:2}
A.fF.prototype={
$0(){var s=0,r=A.ip(t.H),q,p=2,o=[],n=this,m,l,k,j
var $async$$0=A.iw(function(a,b){if(a===1){o.push(b)
s=p}for(;;)switch(s){case 0:l=n.a
k=l.a
if(k==null){s=1
break}l.a=null
p=4
l=t.X
A.az(k,"prompt",null,null,l)
s=7
return A.ia(A.fz(A.a(k.userChoice),l),$async$$0)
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
case 1:return A.ic(q,r)
case 2:return A.ib(o.at(-1),r)}})
return A.id($async$$0,r)},
$S:27}
A.fG.prototype={
$0(){this.a.hidden=!0
return!0},
$S:0}
A.cw.prototype={
gO(){var s,r=this,q=r.d
if(q===$){s=r.a
q=r.d=new A.ek(s,r.b,r.c,s.a)}return q},
gaS(){var s,r=this,q=r.bd
if(q===$){s=A.a8(r.gcv())
r.bd!==$&&A.hw()
r.bd=s
q=s}return q},
dN(){var s,r,q,p,o,n,m=this,l="input",k="change",j="click"
m.cN()
m.cC()
m.cp()
A.m(m.f,l,new A.dQ(m))
s=m.e
A.m(s,l,new A.dR(m))
A.m(s,k,new A.dS(m))
s=t.m
m.aB(A.d("bpm-down",s),-1)
m.aB(A.d("bpm-up",s),1)
A.m(A.d("bpm-prev",s),j,new A.e2(m))
A.m(A.d("bpm-next",s),j,new A.e8(m))
r=m.gdI()
A.m(m.x,j,r)
q=m.gcV()
A.m(A.d("tap",s),j,q)
A.m(m.z,j,r)
A.m(A.d("q-tap",s),j,q)
m.aB(A.d("q-down",s),-1)
m.aB(A.d("q-up",s),1)
q=v.G
A.a(q.document).addEventListener("scroll",A.a8(new A.e9(m)))
A.iG("resize",m.gdL())
r=m.gcG()
A.m(m.ay,k,r)
A.m(m.ch,k,r)
A.m(m.CW,k,new A.ea(m))
A.m(m.dx,k,new A.eb(m))
A.m(A.d("reset-accents",s),j,new A.ec(m))
A.m(m.dy,k,new A.ed(m))
A.m(m.fx,l,new A.ee(m))
m.cB()
A.m(m.go,k,new A.dT(m))
A.m(m.id,k,new A.dU(m))
s=m.k2
A.m(s,l,new A.dV(m))
r=m.k3
A.m(r,l,new A.dW(m))
p=m.k4
A.m(p,l,new A.dX(m))
o=m.ok
A.m(o,l,new A.dY(m))
for(s=[s,r,p,o],r=s.length,n=0;n<r;++n)A.m(s[n],k,new A.dZ(m))
A.m(m.R8,k,new A.e_(m))
A.m(m.RG,j,m.gcK())
A.m(m.rx,j,new A.e0(m))
A.m(m.ry,l,new A.e1(m))
A.m(m.to,l,new A.e3(m))
if("vibrate" in A.a(q.navigator)){m.x1.hidden=!1
A.m(m.x2,k,new A.e4(m))}A.m(m.y1,k,new A.e5(m))
A.m(m.xr,k,new A.e6(m))
m.d_()
m.cZ()
m.cY()
A.a(q.document).addEventListener("visibilitychange",A.a8(new A.e7(m)))
m.bM()},
cC(){var s,r,q,p,o,n,m="option"
for(s=this.ay,r=1;r<=32;++r){q=""+r
p=A.y(m,null,q)
p.setAttribute("value",q)
s.appendChild(p)}for(s=this.ch,o=0;o<4;++o){q=""+B.K[o]
p=A.y(m,null,q)
p.setAttribute("value",q)
s.appendChild(p)}for(s=this.dy,o=0;o<8;++o){n=B.W[o]
q=A.y(m,null,n.d)
q.setAttribute("value",n.b)
s.appendChild(q)}},
cp(){var s,r,q,p,o,n
for(s=["4/4","3/4","2/4","5/4","5/8","6/8","7/8","9/8","10/8","12/8"],r=s.length,q=this.cy,p=0;p<r;++p){o=s[p]
n=A.y("button","chip",o)
n.setAttribute("type","button")
n.setAttribute("aria-label","Time signature "+o)
A.m(n,"click",new A.ds(this,o))
q.appendChild(n)}},
A(a){var s=B.j.ag(B.j.ag(a)),r=A.h_(s,null)
if(r==null)r=A.jZ(s)
return r==null?null:B.n.F(r)},
aB(a,b){var s,r,q,p,o={}
o.a=o.b=null
s=o.c=0
r=new A.dD(o)
a.addEventListener("pointerdown",A.a8(new A.dy(o,this,r,b)))
for(q=["pointerup","pointercancel","pointerleave"],p=q.length;s<p;++s)a.addEventListener(q[s],A.a8(new A.dz(r)))
q=A.a8(new A.dA())
p=A.lx(A.N(["passive",!1],t.N,t.y))
p.toString
a.addEventListener("touchstart",q,A.a(p))
a.addEventListener("contextmenu",A.a8(new A.dB()))
a.addEventListener("click",A.a8(new A.dC(this,b)))},
bL(a,b){var s=this,r=s.a
r.a=B.b.C(B.b.F(a),20,300)
s.gO().bj()
s.bP(b)
if(!s.E)s.b3()
A.aa("ds-last",A.ak(A.c([A.aE("last",r,null)],t.e)))},
H(a){return this.bL(a,!1)},
bP(a){var s,r,q,p,o,n,m,l=this,k=l.a,j=l.c6=k.a,i=""+j
l.f.value=i
if(!a)l.e.value=i
s=A.hg(j)
if(!(s<10))return A.k(B.p,s)
l.w.textContent=B.p[s].a[1]
s=A.hg(j)
if(!(s<10))return A.k(B.p,s)
s=B.p[s].a
l.dd.textContent=s[2]+" (literally \u201c"+s[3]+"\u201d)"
r=A.hg(j)
s=r+1
q=s<10?B.p[s].a[0]-1:300
if(!(r<10))return A.k(B.p,r)
l.y2.textContent=""+B.p[r].a[0]+"\u2013"+q+" BPM"
p=A.hv(j)
o=A.ht(j)
s=l.de
n=""+p
s.textContent="\u2039 "+n
s.setAttribute("aria-label","Previous classic metronome mark: "+n+" BPM")
s.disabled=p===j
s=l.df
n=""+o
s.textContent=n+" \u203a"
s.setAttribute("aria-label","Next classic metronome mark: "+n+" BPM")
s.disabled=o===j
l.Q.textContent=i
if(k.f&&k.b.ga2())m="dotted quarter"
else{switch(k.b.b){case 2:k="half note"
break
case 4:k="quarter note"
break
case 8:k="eighth note"
break
default:k="sixteenth note"
break}m=k}l.r.textContent="Beats per minute, counting each "+m},
aj(){return this.bP(!1)},
bR(){var s=this,r=v.G,q=s.dn.dG(A.S(A.a(r.performance).now())),p=s.c7
if(p!=null)r.clearTimeout(p)
if(q==null){s.B("Tap again in time with the beat.")
return}s.H(q)
s.c7=A.t(r.setTimeout(A.aS(new A.dL(s)),900))},
cH(){var s,r=this,q=r.A(A.r(r.ay.value))
if(q==null)q=4
s=r.A(A.r(r.ch.value))
r.b1(A.aD(q,s==null?4:s,null))},
b1(a){var s=this,r=s.a,q=a.a===r.b.a&&B.a.K(a.c,"+")===B.a.K(r.b.c,"+")
if(!a.ga2())r.f=!1
if(!q)r.c=a.ac()
r.b=a
s.bN()
s.av()
s.aj()
A.aa("ds-last",A.ak(A.c([A.aE("last",r,null)],t.e)))},
bN(){var s,r,q,p,o,n,m,l=this,k=l.a,j=k.b,i=j.a,h=""+i
l.ay.value=h
s=j.b
r=""+s
l.ch.value=r
q=A.lr(i,s)
l.cx.hidden=q.length<2
s=l.CW
s.replaceChildren()
for(i=q.length,p=0;p<q.length;q.length===i||(0,A.V)(q),++p){o=q[p]
n=o.c
n=A.y("option",null,B.a.a0(n,new A.dJ())?"Every beat":B.a.K(n," + "))
n.setAttribute("value",o.gW())
s.appendChild(n)}s.value=j.gW()
l.db.hidden=!j.ga2()
l.dx.checked=k.f
for(k=A.ie(l.cy),i=k.length,r=h+"/"+r,p=0;p<k.length;k.length===i||(0,A.V)(k),++p){m=k[p]
if(A.r(m.textContent)===r){h=j.gW()
s=A.bG(r)
h=h===(s==null?null:s.gW())}else h=!1
m.setAttribute("aria-pressed",""+h)}},
av(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c="span",b=e.ax
b.replaceChildren()
s=e.aH
B.a.aa(s)
r=e.c5
B.a.aa(r)
e.aI=null
q=e.a
p=q.b.gaN()
o=A.hM(p,A.Q(p).c)
n=!B.a.a0(q.b.c,new A.dq())
for(p=t.Y,m=0;m<q.b.a;m=k){l=A.y("button","cell",d)
l.setAttribute("type","button")
if(n&&o.ab(0,m)&&m>0)A.a(l.classList).add("group-start")
k=m+1
l.appendChild(A.y(c,"cell-num",""+k))
j=A.y(c,"cell-mark",d)
j.setAttribute("aria-hidden","true")
l.appendChild(j)
l.appendChild(A.y(c,"cell-level",d))
i=A.c([],p)
if(q.d.c>1){h=A.y(c,"cell-subs",d)
h.setAttribute("aria-hidden","true")
for(g=0;g<q.d.c;++g){f=A.y(c,g===0?"tick is-beat":"tick",d)
h.appendChild(f)
B.a.m(i,f)}l.appendChild(h)}B.a.m(r,i)
A.m(l,"click",new A.dr(e,m))
b.appendChild(l)
B.a.m(s,l)
e.bD(m)}e.aW(d)},
bD(a){var s,r,q,p,o,n=this.a.c
if(!(a<n.length))return A.k(n,a)
s=n[a]
n=this.aH
if(!(a<n.length))return A.k(n,a)
r=n[a]
for(q=0;q<4;++q){p=B.L[q]
A.F(A.a(r.classList).toggle("lv-"+p.b,p===s))}n=A.ie(r)
if(2>=n.length)return A.k(n,2)
o=s.c
n[2].textContent=o
r.setAttribute("aria-label","Beat "+(a+1)+", "+o+". Press to change.")},
b4(){var s,r=this,q=r.a
r.dy.value=q.d.b
r.fr.hidden=(q.d.c&1)!==0
r.fx.value=""+q.e
s=q.e
A:{if(50===s){q="Straight (50%)"
break A}if(s>=66&&s<=68){q="Triplet swing ("+s+"%)"
break A}if(75===s){q="Dotted feel (75%)"
break A}q=""+s+"%"
break A}r.fy.textContent=q},
d_(){var s,r,q=t.m,p=A.d("speed-on",q),o=A.d("speed-step",q),n=A.d("speed-every",q),m=A.d("speed-target",q),l=A.d("gap-on",q),k=A.d("gap-play",q),j=A.d("gap-mute",q),i=new A.dO(this,p,o,n,m,l,k,j)
for(q=[p,o,n,m,l,k,j],s=q.length,r=0;r<s;++r)A.m(q[r],"change",i)
i.$0()},
bO(a){var s,r,q=this,p=q.dk,o=q.b
p.hidden=!o.a
if(!o.a)return
s=a==null
r=s?0:Math.max(0,a.c-q.gO().e)
p.textContent=o.dE(s?q.a.a:q.gO().d,r)},
b3(){return this.bO(null)},
cZ(){var s=this
s.I=A.iB(A.hr("ds-presets"))
A.d("preset-form",t.m).addEventListener("submit",A.a8(new A.dN(s)))
A.m(s.ba,"click",s.gcW())
s.cR()
s.aE()},
cP(){var s,r,q=this,p={},o=q.c3,n=A.fZ(A.r(o.value))
p.a=n
if(n.length===0){s=q.a
p.a=""+s.a+" BPM "+s.b.ga3()}r=B.a.bW(q.I,new A.dH(p))
s=A.lJ(q.I,A.aE(p.a,q.a,q.j))
q.I=s
A.aa("ds-presets",A.ak(s))
o.value=""
q.aE()
p=p.a
q.B(r?"Updated \u201c"+p+"\u201d.":"Saved \u201c"+p+"\u201d.")},
aE(){var s,r,q,p=this,o=p.dh
o.replaceChildren()
for(s=p.I,r=s.length,q=0;q<s.length;s.length===r||(0,A.V)(s),++q)o.appendChild(p.cJ(s[q]))
p.di.hidden=p.I.length!==0},
cu(a){var s,r,q=this,p=B.a.du(q.I,new A.dt(a))
if(p<0)return
s=A.b1(q.I,t.b)
B.a.aL(s,p)
q.I=s
A.aa("ds-presets",A.ak(s))
q.aE()
q.bc=new A.o(p,a)
s="Deleted \u201c"+a.a
q.dj.textContent=s+"\u201d."
q.c2.hidden=!1
q.ba.focus()
q.B(s+"\u201d. Press Undo to bring it back.")
r=q.aJ
if(r!=null)v.G.clearTimeout(r)
q.aJ=A.t(v.G.setTimeout(A.aS(q.gcF()),1e4))},
cX(){var s,r,q,p,o=this,n=o.bc
if(n==null)return
s=n.a
r=n.b
q=A.b1(o.I,t.b)
p=A.t(Math.min(s,o.I.length))
A.Q(q).c.a(r)
q.$flags&1&&A.bp(q,"insert",2)
if(p<0||p>q.length)A.fD(A.h0(p,null))
q.splice(p,0,r)
o.I=q
A.aa("ds-presets",A.ak(q))
o.aE()
o.bB()
o.B("Restored \u201c"+r.a+"\u201d.")},
bB(){var s,r=this
r.bc=null
s=r.aJ
if(s!=null)v.G.clearTimeout(s)
r.aJ=null
if(A.a7(A.a(v.G.document).activeElement)===r.ba)r.c3.focus()
r.c2.hidden=!0},
cR(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=null,a5="spot-group"
for(s=this.dl,r=t.aP,q=t.gN,p=t.s,o=0;o<4;++o){n=B.V[o]
m=A.y("details",a5,a4)
if(n===B.a.gaq(B.V))m.setAttribute("open","")
m.appendChild(A.y("summary",a4,n.c))
l=A.y("ul","presets",a4)
for(k=r.a(new A.dK(n)),j=B.a.gv(B.U),k=new A.av(j,k,q);k.q();){i=j.gt()
h=A.bG(i.w)
if(h==null)h=A.aD(4,4,a4)
g=i.b
f=i.d
e=h.ac()
d=i.f
c=A.c([""+f+" BPM","usual "+i.c],p)
i=i.r
if(i.length!==0)c.push(i)
l.appendChild(this.bG(new A.ar(g,f,h,e,d,50,!1,a4),!0,B.a.K(c," \xb7 ")))}m.appendChild(l)
s.appendChild(m)}b=A.y("details",a5,a4)
b.appendChild(A.y("summary",a4,"Sources and how to read them"))
b.appendChild(A.y("p","hint","Ranges are quoted from these pages as of 9 December 2026. The Tempo article says its Italian marks are very rough and vary widely between composers and works, and some sources disagree on other styles too, so treat each one as a starting point. \u201cExamples\u201d means the source gives the tempos of example grooves rather than a range. Rock, pop, ballads, contemporary R&B, bossa nova, reggae, ska, cumbia, songo, cha-cha-ch\xe1 and reggaeton are left out until a source states a tempo for them."))
a=A.fV(t.N)
a0=A.y("ul","spot-sources",a4)
r=t.eG
q=A.c([],r)
for(o=0;o<27;++o){a1=B.U[o]
p=A.c([a1.e],r)
k=a1.x
if(k!=null)p.push(k)
B.a.Y(q,p)}r=q.length
o=0
for(;o<q.length;q.length===r||(0,A.V)(q),++o){a2=q[o]
p=a2.b
if(!a.m(0,p))continue
a3=A.y("a",a4,a2.a)
a3.setAttribute("href",p)
p=A.y("li",a4,a4)
p.appendChild(a3)
a0.appendChild(p)}b.appendChild(a0)
s.appendChild(b)},
bG(a,b,c){var s,r,q=A.y("li","preset",null),p=A.y("button","preset-load",null)
p.setAttribute("type","button")
s=a.a
p.appendChild(A.y("span","preset-name",s))
p.appendChild(A.y("span","preset-sum",c==null?a.gbo():c))
A.m(p,"click",new A.dF(this,a))
q.appendChild(p)
if(!b){r=A.y("button","preset-del","\xd7")
r.setAttribute("type","button")
r.setAttribute("aria-label","Delete \u201c"+s+"\u201d")
A.m(r,"click",new A.dG(this,a))
q.appendChild(r)}return q},
cJ(a){return this.bG(a,!1,null)},
cN(){var s,r,q,p,o,n,m,l,k,j=this,i=A.iB(A.hr("ds-last"))
if(i.length!==0)B.a.gaq(i).bX(j.a)
try{l=A.hr("ds-prefs")
s=B.E.c0(l==null?"{}":l,null)
l=t.f
if(l.b(s)){j.j=l.b(s.k(0,"feel"))?A.el(s.k(0,"feel")):A.el(A.N(["kit",s.k(0,"sound")],t.N,t.z))
r=s.k(0,"volume")
q=null
if(typeof r=="number"){q=r
j.a1=J.fL(q,0,1)}p=s.k(0,"subVolume")
o=null
if(typeof p=="number"){o=p
j.ak=J.fL(o,0,1)}j.al=J.ab(s.k(0,"haptics"),!0)
j.am=J.ab(s.k(0,"bigFlash"),!0)
n=s.k(0,"countIn")
m=null
if(A.he(n)){m=n
j.X=J.fL(m,0,2)}}}catch(k){if(!(A.al(k) instanceof A.bt))throw k}},
G(){var s=this
return A.aa("ds-prefs",B.E.c1(A.N(["feel",s.j.V(),"volume",s.a1,"subVolume",s.ak,"haptics",s.al,"bigFlash",s.am,"countIn",s.X],t.N,t.K),null))},
bM(){var s=this
s.bN()
s.av()
s.b4()
s.aj()
s.M()
s.ry.value=""+B.n.F(s.a1*100)
s.to.value=""+B.n.F(s.ak*100)
s.x2.checked=s.al
s.xr.checked=s.am
s.y1.value=""+s.X},
cY(){A.a(v.G.document).addEventListener("keydown",A.a8(new A.dM(this)))},
dJ(){var s,r,q,p,o,n,m,l=this
if(l.E)s=l.b5()
else{r=l.P
if(r==null)r=l.P=A.a(new v.G.AudioContext())
A.hu()
A.a(r.resume())
s=A.a(r.createGain())
A.a(s.connect(A.a(r.destination)))
l.ad=s
A.a(s.gain).value=l.a1
l.E=!0
s=l.gO()
q=l.X
s.f=q
s.Q=s.x=s.y=s.z=s.e=0
p=s.a
s.d=p.a
s.w=0
s.r=Math.max(0,q)*p.b.c.length
B.a.aa(l.ao)
p=l.an=null
l.aF=A.S(r.currentTime)+0.08
l.b6()
q=v.G
o=l.ae
if(o===$){n=A.aS(l.gbU())
l.ae!==$&&A.hw()
l.ae=n
o=n}l.bb=A.t(q.setInterval(o,25))
l.aG=A.t(q.requestAnimationFrame(l.gaS()))
l.b2(!0)
l.ap.a9()
s=l.X
if(s>0){q=s===1?"":"s"
m=l.a
m="Counting in "+s+" bar"+q+", then playing at "+m.a+" BPM, "+m.b.ga3()+"."
s=m}else{s=l.a
s="Playing at "+s.a+" BPM, "+s.b.ga3()+"."}l.B(s)
s=p}return s},
cU(){var s,r,q,p,o,n=this,m=n.P
if(m==null)m=n.P=A.a(new v.G.AudioContext())
A.hu()
A.a(m.resume())
s=A.a(m.createGain())
A.a(s.connect(A.a(m.destination)))
n.ad=s
A.a(s.gain).value=n.a1
n.E=!0
s=n.gO()
r=n.X
s.f=r
s.Q=s.x=s.y=s.z=s.e=0
q=s.a
s.d=q.a
s.w=0
s.r=Math.max(0,r)*q.b.c.length
B.a.aa(n.ao)
n.an=null
n.aF=A.S(m.currentTime)+0.08
n.b6()
q=v.G
p=n.ae
if(p===$){o=A.aS(n.gbU())
n.ae!==$&&A.hw()
n.ae=o
p=o}n.bb=A.t(q.setInterval(p,25))
n.aG=A.t(q.requestAnimationFrame(n.gaS()))
n.b2(!0)
n.ap.a9()
s=n.X
if(s>0){r=s===1?"":"s"
q=n.a
q="Counting in "+s+" bar"+r+", then playing at "+q.a+" BPM, "+q.b.ga3()+"."
s=q}else{s=n.a
s="Playing at "+s.a+" BPM, "+s.b.ga3()+"."}n.B(s)},
b5(){var s,r,q,p,o,n=this
n.E=!1
s=n.bb
if(s!=null)v.G.clearInterval(s)
r=n.aG
if(r!=null)v.G.cancelAnimationFrame(r)
q=n.ad
if(q!=null)q.disconnect()
n.ad=null
q=n.P
if(q!=null)A.a(q.suspend())
B.a.aa(n.ao)
n.ap.dF()
q=n.a
p=q.a
o=n.b
if(o.a)q.a=n.gO().d
n.aW(null)
n.b2(!1)
n.aj()
n.b3()
n.B(o.a?"Stopped. You reached "+p+" BPM.":"Stopped.")},
b2(a){var s,r,q,p,o,n
for(s=[this.x,this.z],r=s.length,q=""+a,p=0;p<r;++p){o=s[p]
n=a?"Stop":"Start"
o.textContent=n
o.setAttribute("aria-pressed",q)
A.F(A.a(o.classList).toggle("is-running",a))}},
bl(){var s=A.a(this.x.getBoundingClientRect()),r=A.S(s.bottom)>0&&A.S(s.top)<A.S(v.G.innerHeight),q=this.y
if(A.F(q.hidden)===r)return
q.hidden=r
A.F(A.a(A.a(A.a(v.G.document).body).classList).toggle("has-transport",!r))},
b6(){var s,r,q,p,o,n,m=this,l=m.P,k=m.ad
if(!m.E||l==null||k==null)return
s=A.F(A.a(v.G.document).hidden)?1.5:0.12
for(r=m.ao;;){q=m.an
if(q==null)q=m.gO().dC()
p=m.aF
o=q.a
n=p+o
if(n<A.S(l.currentTime)){p+=A.S(l.currentTime)+0.05-n
m.aF=p
n=p+o}if(n>=A.S(l.currentTime)+s){m.an=q
break}m.an=null
m.b_(l,k,q.b,n)
B.a.m(r,new A.o(n,q))}while(r.length>128)B.a.aL(r,0)},
a8(){var s,r,q,p,o=this,n=v.G
if(!("AudioContext" in n))return
s=o.P
if(s==null)s=o.P=A.a(new n.AudioContext())
A.hu()
A.a(s.resume())
r=A.a(s.createGain())
A.a(r.connect(A.a(s.destination)))
A.a(r.gain).value=o.a1
q=A.S(s.currentTime)+0.05
for(p=0;p<4;++p){n=q+p*0.3
o.b_(s,r,B.av[p],n)
o.b_(s,r,B.O,n+0.15)}},
b_(a,b,c,d){var s,r,q,p,o,n,m=this,l=null
switch(c.a){case 0:l=B.f
break
case 1:l=B.d
break
case 2:l=B.h
break
case 3:l=B.e
break
case 4:break}if(l==null)return
s=l===B.e
r=m.j
q=s?r.gbn():r.gU()
s=s?m.ak/0.6:1
r=q.c===B.w
p=r?1:1.25
o=m.j
n=l===B.f?0.5+o.c/100:1
l=q.dA(l)
r=o.r&&!r
m.dm.cT(a,b,l,d,o,r,s*p*n,q.r)},
cB(){var s,r,q,p,o,n,m,l,k,j,i,h="option",g=this.id
g.replaceChildren()
s=A.y(h,null,"Same as the beat")
s.setAttribute("value","")
g.appendChild(s)
s=this.go
s.replaceChildren()
for(r=0;r<5;++r){q=B.ay[r]
p=new A.dv(q)
o=p.$0()
n=p.$0()
for(m=$.fK(),l=A.Q(m),k=l.h("G(1)").a(new A.du(q)),m=B.a.gv(m),l=new A.av(m,k,l.h("av<1>"));l.q();){k=m.gt()
j=k.b
i=A.y(h,null,j)
k=k.a
i.setAttribute("value",k)
o.appendChild(i)
j=A.y(h,null,j)
j.setAttribute("value",k)
n.appendChild(j)}s.appendChild(o)
g.appendChild(n)}},
M(){var s,r,q,p,o,n,m,l,k,j,i,h=this,g="As designed"
h.go.value=h.j.a
h.id.value=h.j.b
s=h.k2
s.value=""+h.j.c
r=h.k3
r.value=""+h.j.d
q=h.k4
q.value=""+h.j.e
p=h.ok
p.value=""+h.j.f
h.R8.checked=h.j.r
o=h.p1
n=h.j.c
if(n===50)n=g
else{m=""+n
n=n<50?"Softer ("+m+")":"Stronger ("+m+")"}o.textContent=n
n=h.p2
m=h.j.d
if(m===0)m="Neutral"
else{l=""+m
m=m<0?"Darker ("+l+")":"Brighter (+"+l+")"}n.textContent=m
m=h.p3
l=h.j.e
if(l===0)l=g
else{k=l>0?"+":"\u2212"
l=Math.abs(l)
j=l===1?"":"s"
j=k+l+" semitone"+j
l=j}m.textContent=l
l=h.p4
k=h.j.f
if(k===100)k=g
else{j=""+k
k=k<100?"Shorter ("+j+"%)":"Longer ("+j+"%)"}l.textContent=k
for(s=[new A.o(s,o),new A.o(r,n),new A.o(q,m),new A.o(p,l)],r=s.length,i=0;i<r;++i){q=s[i]
q.a.setAttribute("aria-valuetext",A.r(q.b.textContent))}s=A.c([],t.s)
if(h.j.gU().e.length!==0)s.push(h.j.gU().e)
r=h.j
if(r.r&&r.gU().f.length!==0)s.push(h.j.gU().f+" Turn the filter off to hear it full.")
if(h.j.gU().c===B.w)s.push("Classic clicks are never changed by the comfort filter.")
r=h.k1
r.textContent=B.a.K(s," ")
r.hidden=s.length===0},
cw(a){var s,r,q,p,o,n=this
A.S(a)
s=n.P
if(!n.E||s==null)return
r=n.ao
q=null
p=null
for(;;){if(!(r.length!==0&&B.a.gaq(r).a<=A.S(s.currentTime)))break
o=B.a.aL(r,0).b
if(o.e===0)q=o
p=o}if(q!=null)n.aW(q)
if(p!=null)n.bC(p)
n.aG=A.t(v.G.requestAnimationFrame(n.gaS()))},
aW(a){var s,r,q,p,o,n,m,l,k,j=this,i=a==null,h=i?null:a.d
if(h==null)h=-1
if(i){for(i=j.aH,s=i.length,r=0;r<i.length;i.length===s||(0,A.V)(i),++r)A.F(A.a(i[r].classList).toggle("is-on",!1))
j.bC(null)
j.as.className="flash"
j.at.textContent="Not playing"
return}for(i=j.aH,s=a.r,q=!s,p=0;p<i.length;++p){o=A.a(i[p].classList)
n=q&&p===h
A.F(o.toggle("is-on",n))}m=q&&j.c.c9(a.c)
if(s)i="Count-in \xb7 "+a.w+" of "+a.x
else{i=a.c+1
i=m?"Bar "+i+" \xb7 silent: keep the time going":"Bar "+i+" \xb7 Beat "+(h+1)+" of "+j.a.b.a}j.at.textContent=i
l=a.b
A:{if(B.C===l){i="is-accent"
break A}if(B.D===l||B.O===l){i="is-normal"
break A}if(B.N===l){i="is-ghost"
break A}if(B.z===l){i="is-silent"
break A}i=null}s=j.am&&l!==B.z?" is-big":""
j.as.className="flash "+i+s
k=j.c4
if(k!=null)v.G.clearTimeout(k)
i=v.G
j.c4=A.t(i.setTimeout(A.aS(new A.dE(j)),90))
if(j.al&&l!==B.z)A.lK(l===B.C?45:20)
if(j.b.a&&a.d===0&&q)j.bO(a)
if(a.f!==j.c6&&A.a7(A.a(i.document).activeElement)!==j.e)j.aj()},
bC(a){var s,r,q,p=this,o=p.aI
if(o!=null)A.a(o.classList).remove("is-on")
p.aI=null
if(a==null||a.r)return
o=a.d
s=p.c5
r=s.length
if(o>=r)return
if(!(o>=0))return A.k(s,o)
q=s[o]
o=a.e
if(o>=q.length)return
o=q[o]
A.a(o.classList).add("is-on")
p.aI=o},
B(a){this.dg.textContent=a
return a},
bK(a){var s=this.c8
if(s!=null)v.G.clearTimeout(s)
this.c8=A.t(v.G.setTimeout(A.aS(new A.dI(this,a)),600))}}
A.dQ.prototype={
$0(){var s=this.a,r=s.A(A.r(s.f.value))
return s.H(r==null?s.a.a:r)},
$S:0}
A.dR.prototype={
$0(){var s=this.a,r=s.A(A.r(s.e.value))
if(r!=null&&r>=20&&r<=300)s.bL(r,!0)},
$S:0}
A.dS.prototype={
$0(){var s=this.a,r=s.A(A.r(s.e.value))
return s.H(r==null?s.a.a:r)},
$S:0}
A.e2.prototype={
$0(){var s=this.a
return s.H(A.hv(s.a.a))},
$S:0}
A.e8.prototype={
$0(){var s=this.a
return s.H(A.ht(s.a.a))},
$S:0}
A.e9.prototype={
$1(a){return this.a.bl()},
$S:4}
A.ea.prototype={
$0(){var s,r,q,p,o=this.a,n=A.bG(A.r(o.CW.value))
if(n==null)return
o.b1(n)
s=n.c
r=B.a.a0(s,new A.dP())
q=""+n.a
p=""+n.b
o.B(r?"Time signature "+(q+"/"+p)+", every beat even.":"Time signature "+(q+"/"+p)+", grouped "+B.a.K(s," + ")+".")},
$S:0}
A.dP.prototype={
$1(a){return A.t(a)===1},
$S:1}
A.eb.prototype={
$0(){var s=this.a,r=s.a
r.f=A.F(s.dx.checked)
s.aj()
A.aa("ds-last",A.ak(A.c([A.aE("last",r,null)],t.e)))},
$S:0}
A.ec.prototype={
$0(){var s=this.a,r=s.a
r.scc(r.b.ac())
s.av()
A.aa("ds-last",A.ak(A.c([A.aE("last",r,null)],t.e)))
s.B("Accents reset.")},
$S:0}
A.ed.prototype={
$0(){var s=this.a,r=s.a
r.d=A.hT(A.r(s.dy.value))
s.b4()
s.av()
A.aa("ds-last",A.ak(A.c([A.aE("last",r,null)],t.e)))},
$S:0}
A.ee.prototype={
$0(){var s=this.a,r=s.a,q=s.A(A.r(s.fx.value))
r.e=q==null?50:q
s.b4()
A.aa("ds-last",A.ak(A.c([A.aE("last",r,null)],t.e)))},
$S:0}
A.dT.prototype={
$0(){var s=this.a
s.j=s.j.d5(A.r(s.go.value))
s.M()
s.G()
s.B("Sound: "+s.j.gU().b+".")
if(!s.E)s.a8()},
$S:0}
A.dU.prototype={
$0(){var s,r=this.a
r.j=r.j.d8(A.r(r.id.value))
r.M()
r.G()
s=r.j
r.B("Subdivision sound: "+(s.b.length===0?"same as the beat":s.gbn().b)+".")
if(!r.E)r.a8()},
$S:0}
A.dV.prototype={
$0(){var s=this.a
s.j=s.j.d3(s.A(A.r(s.k2.value)))
s.M()
s.G()
return null},
$S:0}
A.dW.prototype={
$0(){var s=this.a
s.j=s.j.d9(s.A(A.r(s.k3.value)))
s.M()
s.G()
return null},
$S:0}
A.dX.prototype={
$0(){var s=this.a
s.j=s.j.d7(s.A(A.r(s.k4.value)))
s.M()
s.G()
return null},
$S:0}
A.dY.prototype={
$0(){var s=this.a
s.j=s.j.d6(s.A(A.r(s.ok.value)))
s.M()
s.G()
return null},
$S:0}
A.dZ.prototype={
$0(){var s=this.a
if(!s.E)s.a8()},
$S:0}
A.e_.prototype={
$0(){var s=this.a
s.j=s.j.d4(A.F(s.R8.checked))
s.M()
s.G()
s.B(s.j.r?"Ear-comfort filter on: bright sounds are softened.":"Bright: the comfort filter is off, so bright sounds play full.")
if(!s.E)s.a8()},
$S:0}
A.e0.prototype={
$0(){var s=this.a
s.j=new A.b8(s.j.a,"",50,0,0,100,!0)
s.M()
s.G()
s.B("Feel reset: accent, tone, pitch and length back to the kit as designed, comfort filter on.")
if(!s.E)s.a8()},
$S:0}
A.e1.prototype={
$0(){var s,r=this.a,q=r.A(A.r(r.ry.value))
q=(q==null?80:q)/100
r.a1=q
s=r.ad
if(s!=null)A.a(s.gain).value=q
r.G()},
$S:0}
A.e3.prototype={
$0(){var s=this.a,r=s.A(A.r(s.to.value))
s.ak=(r==null?60:r)/100
s.G()},
$S:0}
A.e4.prototype={
$0(){var s=this.a
s.al=A.F(s.x2.checked)
s.G()},
$S:0}
A.e5.prototype={
$0(){var s=this.a,r=s.A(A.r(s.y1.value))
s.X=B.b.C(r==null?0:r,0,2)
s.G()},
$S:0}
A.e6.prototype={
$0(){var s=this.a
s.am=A.F(s.xr.checked)
s.G()},
$S:0}
A.e7.prototype={
$1(a){var s
if(!A.F(A.a(v.G.document).hidden)){s=this.a
s=s.E&&s.ap.b}else s=!1
if(s)this.a.ap.a9()},
$S:29}
A.ds.prototype={
$0(){var s=this.a,r=this.b,q=A.bG(r)
q.toString
s.b1(q)
s.B("Time signature "+A.bG(r).ga3()+".")},
$S:0}
A.dD.prototype={
$0(){var s,r=this.a,q=r.b
if(q!=null)v.G.clearTimeout(q)
s=r.a
if(s!=null)v.G.clearInterval(s)
r.b=r.a=null},
$S:0}
A.dy.prototype={
$1(a){var s,r,q,p=this
if(A.t(A.a(a).button)!==0)return
p.c.$0()
s=p.b
r=p.d
s.H(s.a.a+r)
q=p.a
q.c=0
q.b=A.t(v.G.setTimeout(A.aS(new A.dx(q,s,r)),450))},
$S:2}
A.dx.prototype={
$0(){var s=this.a
s.a=A.t(v.G.setInterval(A.aS(new A.dw(s,this.b,this.c)),90))},
$S:6}
A.dw.prototype={
$0(){var s=this.b,r=++this.a.c>10?2:1
return s.H(s.a.a+this.c*r)},
$S:0}
A.dz.prototype={
$1(a){return this.a.$0()},
$S:4}
A.dA.prototype={
$1(a){return A.a(a).preventDefault()},
$S:15}
A.dB.prototype={
$1(a){return A.a(a).preventDefault()},
$S:15}
A.dC.prototype={
$1(a){var s
if(A.t(A.a(a).detail)===0){s=this.a
s.H(s.a.a+this.b)}},
$S:2}
A.dL.prototype={
$0(){var s=this.a
return s.B("Tempo set to "+s.a.a+" BPM.")},
$S:0}
A.dJ.prototype={
$1(a){return A.t(a)===1},
$S:1}
A.dq.prototype={
$1(a){return A.t(a)===1},
$S:1}
A.dr.prototype={
$0(){var s=this.a,r=s.a,q=r.c,p=this.b
if(!(p<q.length))return A.k(q,p)
B.a.l(q,p,B.L[(q[p].a+1)%4])
s.bD(p)
A.aa("ds-last",A.ak(A.c([A.aE("last",r,null)],t.e)))
r=r.c
if(!(p<r.length))return A.k(r,p)
s.B("Beat "+(p+1)+": "+r[p].c+".")},
$S:0}
A.dO.prototype={
$0(){var s,r=this,q=r.a,p=q.b
p.a=A.F(r.b.checked)
s=q.A(A.r(r.c.value))
p.b=B.b.C(s==null?4:s,-50,50)
s=q.A(A.r(r.d.value))
p.c=B.b.C(s==null?4:s,1,64)
s=q.A(A.r(r.e.value))
p.d=B.b.C(B.b.F(s==null?140:s),20,300)
p=q.c
p.a=A.F(r.f.checked)
s=q.A(A.r(r.r.value))
p.b=B.b.C(s==null?2:s,1,64)
s=q.A(A.r(r.w.value))
p.c=B.b.C(s==null?2:s,1,64)
q.gO().bj()
q.b3()},
$S:0}
A.dN.prototype={
$1(a){A.a(a).preventDefault()
this.a.cP()},
$S:2}
A.dH.prototype={
$1(a){return t.b.a(a).a.toLowerCase()===this.a.a.toLowerCase()},
$S:12}
A.dt.prototype={
$1(a){return t.b.a(a).a===this.a.a},
$S:12}
A.dK.prototype={
$1(a){return t.I.a(a).a===this.a},
$S:31}
A.dF.prototype={
$0(){var s,r=this.b,q=this.a,p=q.a
r.bX(p)
s=r.w
if(s!=null){q.j=s
q.M()
q.G()}q.gO().bj()
q.bM()
A.aa("ds-last",A.ak(A.c([A.aE("last",p,null)],t.e)))
q.B("Loaded \u201c"+r.a+"\u201d: "+r.gbo()+".")},
$S:0}
A.dG.prototype={
$0(){return this.a.cu(this.b)},
$S:0}
A.dM.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=this
A.a(a)
if(A.F(a.ctrlKey)||A.F(a.metaKey)||A.F(a.altKey))return
s=A.a7(a.target)
r=s==null
q=r?null:A.r(s.tagName)
if(q==null)q=""
p=q==="INPUT"
if(p){r=r?null:A.cX(s.getAttribute("type"))
if(r==null)r="text"
o=r.toLowerCase()}else o=""
n=!0
if(q!=="SELECT")if(q!=="TEXTAREA"){r=p&&o!=="range"
n=r}r=!n
m=!r||o==="checkbox"||o==="radio"||q==="SUMMARY"
A:{l=A.r(a.key)
if(" "===l&&!m){a.preventDefault()
if(!A.F(a.repeat)){r=k.a
if(r.E)r.b5()
else r.cU()}break A}if("Escape"===l&&k.a.E){k.a.b5()
break A}if("ArrowUp"===l&&r){a.preventDefault()
r=k.a
p=r.a
if(A.F(a.shiftKey))r.H(A.ht(p.a))
else r.H(p.a+1)
r.bK(""+p.a+" BPM")
break A}if("ArrowDown"===l&&r){a.preventDefault()
r=k.a
p=r.a
if(A.F(a.shiftKey))r.H(A.hv(p.a))
else r.H(p.a+-1)
r.bK(""+p.a+" BPM")
break A}if(("t"===l||"T"===l)&&r&&!A.F(a.repeat))k.a.bR()}},
$S:2}
A.dv.prototype={
$0(){var s=A.y("optgroup",null,null)
s.setAttribute("label",this.a.c)
return s},
$S:32}
A.du.prototype={
$1(a){return t.E.a(a).c===this.a},
$S:33}
A.dE.prototype={
$0(){return A.a(this.a.as.classList).add("is-fading")},
$S:0}
A.dI.prototype={
$0(){return this.a.B(this.b)},
$S:0}
A.dd.prototype={
cT(a7,a8,a9,b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6
t.k.a(a9)
if(b3<0.005)return
s=A.a(a7.createGain())
A.a(s.gain).value=b3
r=b1.d
if(r!==0){q=A.a(a7.createBiquadFilter())
q.type="highshelf"
A.a(q.frequency).value=1000
A.a(q.gain).value=r/100*9
p=A.a(s.connect(q))}else p=s
if(b2&&!b4)for(o=0;o<2;++o){n=A.a(a7.createBiquadFilter())
n.type="lowpass"
A.a(n.frequency).value=1200
A.a(n.Q).value=0.5
p=A.a(p.connect(n))}A.a(p.connect(a8))
m=b1.f/100
l=new A.de(Math.pow(2,b1.e/12),A.S(a7.sampleRate)/2-100)
for(r=a9.length,k=t.r,j=t.ao,i=t.U,h=0;h<a9.length;a9.length===r||(0,A.V)(a9),++h){g=a9[h]
f=g instanceof A.q
e=f?g:null
if(f){if(b2){f=e.Q
if(f==null)f=e}else f=e
i.a(f)
j.a(l)
d=f.b*m
c=b0+d
b=A.a(a7.createOscillator())
b.type=f.r
a=A.a(b.frequency)
A.a(a.setValueAtTime(l.$1(f.e),b0))
a0=f.d
a1=b0+f.f
A.a(a.exponentialRampToValueAtTime(l.$1(a0),a1))
a=f.w
if(a>0)A.a(A.a(b.frequency).exponentialRampToValueAtTime(l.$1(a0*a),a1+d*0.7))
a2=A.a(a7.createGain())
this.bz(A.a(a2.gain),f,b0,c)
a3=f.x
if(a3!=null){a4=A.a(a7.createBiquadFilter())
a4.type=a3
A.a(a4.frequency).value=l.$1(f.y)
A.a(a4.Q).value=f.z
a5=A.a(b.connect(a4))}else a5=b
A.a(A.a(a5.connect(a2)).connect(s))
b.start(b0)
b.stop(c+0.02)
continue}f=g instanceof A.u
a6=f?g:null
if(f){if(b2){f=a6.r
if(f==null)f=a6}else f=a6
k.a(f)
j.a(l)
c=b0+f.b*m
a5=A.a(a7.createBufferSource())
a5.buffer=this.co(a7)
a4=A.a(a7.createBiquadFilter())
a4.type=f.f
A.a(a4.frequency).value=l.$1(f.d)
A.a(a4.Q).value=f.e
a2=A.a(a7.createGain())
this.bz(A.a(a2.gain),f,b0,c)
A.a(A.a(A.a(a5.connect(a4)).connect(a2)).connect(s))
a5.start(b0)
a5.stop(c+0.02)}}},
bz(a,b,c,d){var s=b.c,r=b.a
if(s>0){A.a(a.setValueAtTime(0,c))
A.a(a.linearRampToValueAtTime(r,c+s))}else A.a(a.setValueAtTime(r,c))
A.a(a.exponentialRampToValueAtTime(0.0001,d))},
co(a){var s,r,q,p,o,n,m,l=this,k=l.a
if(k!=null){s=l.b===a
r=k}else{r=null
s=!1}if(s)return r
q=B.n.F(A.S(a.sampleRate)*0.5)
p=A.a(a.createBuffer(1,q,A.S(a.sampleRate)))
s=t.al.a(p.getChannelData(0))
o=new A.eY()
o.cj(7)
for(n=0;n<q;++n){m=o.dD()
s.$flags&2&&A.bp(s)
if(!(n<s.length))return A.k(s,n)
s[n]=m*2-1}l.b=a
return l.a=p}}
A.de.prototype={
$1(a){return Math.min(a*this.a,this.b)},
$S:34};(function aliases(){var s=J.aB.prototype
s.cg=s.i})();(function installTearOffs(){var s=hunkHelpers._static_1,r=hunkHelpers._static_0,q=hunkHelpers._instance_0u,p=hunkHelpers._instance_1u
s(A,"lg","k7",5)
s(A,"lh","k8",5)
s(A,"li","k9",5)
r(A,"iy","la",0)
s(A,"ll","kD",10)
s(A,"ly","kK",13)
s(A,"lz","l7",13)
var o
q(o=A.cw.prototype,"gcV","bR",0)
q(o,"gcG","cH",0)
q(o,"gcW","cX",0)
q(o,"gcF","bB",0)
q(o,"gdI","dJ",0)
q(o,"gdL","bl",0)
q(o,"gbU","b6",0)
q(o,"gcK","a8",0)
p(o,"gcv","cw",28)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.j,null)
q(A.j,[A.fR,J.co,A.bO,J.aJ,A.A,A.ej,A.f,A.aM,A.bE,A.av,A.T,A.aj,A.br,A.es,A.eg,A.bs,A.c0,A.ax,A.J,A.dh,A.bD,A.bC,A.cs,A.eX,A.ag,A.cQ,A.cW,A.f_,A.cM,A.a3,A.cO,A.aw,A.K,A.cN,A.cU,A.eB,A.bV,A.b7,A.cT,A.aQ,A.z,A.ch,A.cj,A.eV,A.ck,A.eH,A.bP,A.eI,A.bt,A.aC,A.I,A.cV,A.b9,A.ef,A.eY,A.Y,A.a4,A.b8,A.ar,A.O,A.p,A.bF,A.d4,A.en,A.d3,A.bq,A.ek,A.er,A.ey,A.cw,A.dd])
q(J.co,[J.cq,J.bv,J.bx,J.bw,J.by,J.b_,J.b0])
q(J.bx,[J.aB,J.n,A.b2,A.bJ])
q(J.aB,[J.cF,J.ba,J.aA])
r(J.cp,A.bO)
r(J.d8,J.n)
q(J.b_,[J.bu,J.cr])
q(A.A,[A.cv,A.at,A.ct,A.cL,A.cH,A.cP,A.bA,A.cd,A.ac,A.bR,A.cK,A.bQ,A.ci])
q(A.f,[A.i,A.ap,A.eA])
q(A.i,[A.ae,A.ao,A.bB,A.bU])
r(A.aK,A.ap)
q(A.ae,[A.aq,A.cS])
q(A.aj,[A.bd,A.be])
r(A.o,A.bd)
r(A.Z,A.be)
r(A.an,A.br)
r(A.bL,A.at)
q(A.ax,[A.cf,A.cg,A.cJ,A.fm,A.fo,A.eE,A.eD,A.f4,A.eR,A.fq,A.fA,A.fB,A.fi,A.em,A.ft,A.fx,A.df,A.eo,A.dj,A.dn,A.dp,A.dl,A.dm,A.fw,A.fv,A.fC,A.fE,A.e9,A.dP,A.e7,A.dy,A.dz,A.dA,A.dB,A.dC,A.dJ,A.dq,A.dN,A.dH,A.dt,A.dK,A.dM,A.du,A.de])
q(A.cJ,[A.cI,A.aZ])
q(A.J,[A.ad,A.bT,A.cR])
q(A.cg,[A.d9,A.fn,A.f5,A.fh,A.eS,A.di,A.eW,A.fg,A.f6,A.f8,A.f3,A.dk,A.fl])
r(A.bz,A.ad)
q(A.bJ,[A.cx,A.b4])
q(A.b4,[A.bW,A.bY])
r(A.bX,A.bW)
r(A.bH,A.bX)
r(A.bZ,A.bY)
r(A.bI,A.bZ)
q(A.bH,[A.b3,A.cy])
q(A.bI,[A.cz,A.cA,A.cB,A.cC,A.cD,A.bK,A.cE])
r(A.c1,A.cP)
q(A.cf,[A.eF,A.eG,A.f0,A.eJ,A.eN,A.eM,A.eL,A.eK,A.eQ,A.eP,A.eO,A.eC,A.fc,A.fu,A.fy,A.dg,A.ep,A.ez,A.fI,A.fH,A.fF,A.fG,A.dQ,A.dR,A.dS,A.e2,A.e8,A.ea,A.eb,A.ec,A.ed,A.ee,A.dT,A.dU,A.dV,A.dW,A.dX,A.dY,A.dZ,A.e_,A.e0,A.e1,A.e3,A.e4,A.e5,A.e6,A.ds,A.dD,A.dx,A.dw,A.dL,A.dr,A.dO,A.dF,A.dG,A.dv,A.dE,A.dI])
r(A.bS,A.cO)
r(A.bc,A.bT)
r(A.c_,A.b7)
r(A.aP,A.c_)
r(A.cu,A.bA)
r(A.da,A.ch)
q(A.cj,[A.dc,A.db])
r(A.eU,A.eV)
q(A.ac,[A.bN,A.cn])
q(A.eH,[A.af,A.ay,A.aO,A.a0,A.aG,A.R])
q(A.Y,[A.q,A.u])
s(A.bW,A.z)
s(A.bX,A.T)
s(A.bY,A.z)
s(A.bZ,A.T)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{b:"int",h:"double",aX:"num",C:"String",G:"bool",I:"Null",l:"List",j:"Object",a5:"Map",x:"JSObject"},mangledNames:{},types:["~()","G(b)","I(x)","l<Y>(h,h)","~(j?)","~(~())","I()","~(@)","j?(j?)","~(j?,j?)","@(@)","b()","G(ar)","l<Y>(h)","I(@)","~(x)","~(b,@)","I(j,aF)","b(C,b,b,b)","I(~())","@(@,C)","G(a0)","G(R)","R()","b(b,b)","~(b,l<b>)","@(C)","am<~>()","~(h)","I(j?)","I(j)","G(p)","x()","G(a4)","h(h)","I(@,aF)","a0()"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.o&&a.b(c.a)&&b.b(c.b),"4;":a=>b=>b instanceof A.Z&&A.lD(a,b.a)}}
A.kt(v.typeUniverse,JSON.parse('{"cF":"aB","ba":"aB","aA":"aB","lP":"b2","cq":{"G":[],"w":[]},"bv":{"w":[]},"bx":{"x":[]},"aB":{"x":[]},"n":{"l":["1"],"i":["1"],"x":[],"f":["1"]},"cp":{"bO":[]},"d8":{"n":["1"],"l":["1"],"i":["1"],"x":[],"f":["1"]},"aJ":{"X":["1"]},"b_":{"h":[],"aX":[]},"bu":{"h":[],"b":[],"aX":[],"w":[]},"cr":{"h":[],"aX":[],"w":[]},"b0":{"C":[],"eh":[],"w":[]},"cv":{"A":[]},"i":{"f":["1"]},"ae":{"i":["1"],"f":["1"]},"aM":{"X":["1"]},"ap":{"f":["2"],"f.E":"2"},"aK":{"ap":["1","2"],"i":["2"],"f":["2"],"f.E":"2"},"bE":{"X":["2"]},"aq":{"ae":["2"],"i":["2"],"f":["2"],"ae.E":"2","f.E":"2"},"eA":{"f":["1"],"f.E":"1"},"av":{"X":["1"]},"o":{"bd":[],"aj":[]},"Z":{"be":[],"aj":[]},"br":{"a5":["1","2"]},"an":{"br":["1","2"],"a5":["1","2"]},"bL":{"at":[],"A":[]},"ct":{"A":[]},"cL":{"A":[]},"c0":{"aF":[]},"ax":{"aL":[]},"cf":{"aL":[]},"cg":{"aL":[]},"cJ":{"aL":[]},"cI":{"aL":[]},"aZ":{"aL":[]},"cH":{"A":[]},"ad":{"J":["1","2"],"fT":["1","2"],"a5":["1","2"],"J.K":"1","J.V":"2"},"ao":{"i":["1"],"f":["1"],"f.E":"1"},"bD":{"X":["1"]},"bB":{"i":["aC<1,2>"],"f":["aC<1,2>"],"f.E":"aC<1,2>"},"bC":{"X":["aC<1,2>"]},"bz":{"ad":["1","2"],"J":["1","2"],"fT":["1","2"],"a5":["1","2"],"J.K":"1","J.V":"2"},"bd":{"aj":[]},"be":{"aj":[]},"cs":{"k1":[],"eh":[]},"b3":{"d1":[],"z":["h"],"l":["h"],"a_":["h"],"i":["h"],"x":[],"f":["h"],"T":["h"],"w":[],"z.E":"h"},"b2":{"x":[],"fN":[],"w":[]},"bJ":{"x":[]},"cx":{"fO":[],"x":[],"w":[]},"b4":{"a_":["1"],"x":[]},"bH":{"z":["h"],"l":["h"],"a_":["h"],"i":["h"],"x":[],"f":["h"],"T":["h"]},"bI":{"z":["b"],"l":["b"],"a_":["b"],"i":["b"],"x":[],"f":["b"],"T":["b"]},"cy":{"d2":[],"z":["h"],"l":["h"],"a_":["h"],"i":["h"],"x":[],"f":["h"],"T":["h"],"w":[],"z.E":"h"},"cz":{"d5":[],"z":["b"],"l":["b"],"a_":["b"],"i":["b"],"x":[],"f":["b"],"T":["b"],"w":[],"z.E":"b"},"cA":{"d6":[],"z":["b"],"l":["b"],"a_":["b"],"i":["b"],"x":[],"f":["b"],"T":["b"],"w":[],"z.E":"b"},"cB":{"d7":[],"z":["b"],"l":["b"],"a_":["b"],"i":["b"],"x":[],"f":["b"],"T":["b"],"w":[],"z.E":"b"},"cC":{"eu":[],"z":["b"],"l":["b"],"a_":["b"],"i":["b"],"x":[],"f":["b"],"T":["b"],"w":[],"z.E":"b"},"cD":{"ev":[],"z":["b"],"l":["b"],"a_":["b"],"i":["b"],"x":[],"f":["b"],"T":["b"],"w":[],"z.E":"b"},"bK":{"ew":[],"z":["b"],"l":["b"],"a_":["b"],"i":["b"],"x":[],"f":["b"],"T":["b"],"w":[],"z.E":"b"},"cE":{"ex":[],"z":["b"],"l":["b"],"a_":["b"],"i":["b"],"x":[],"f":["b"],"T":["b"],"w":[],"z.E":"b"},"cP":{"A":[]},"c1":{"at":[],"A":[]},"a3":{"A":[]},"bS":{"cO":["1"]},"K":{"am":["1"]},"bT":{"J":["1","2"],"a5":["1","2"]},"bc":{"bT":["1","2"],"J":["1","2"],"a5":["1","2"],"J.K":"1","J.V":"2"},"bU":{"i":["1"],"f":["1"],"f.E":"1"},"bV":{"X":["1"]},"aP":{"b7":["1"],"i":["1"],"f":["1"]},"aQ":{"X":["1"]},"J":{"a5":["1","2"]},"b7":{"i":["1"],"f":["1"]},"c_":{"b7":["1"],"i":["1"],"f":["1"]},"cR":{"J":["C","@"],"a5":["C","@"],"J.K":"C","J.V":"@"},"cS":{"ae":["C"],"i":["C"],"f":["C"],"ae.E":"C","f.E":"C"},"bA":{"A":[]},"cu":{"A":[]},"h":{"aX":[]},"b":{"aX":[]},"l":{"i":["1"],"f":["1"]},"C":{"eh":[]},"cd":{"A":[]},"at":{"A":[]},"ac":{"A":[]},"bN":{"A":[]},"cn":{"A":[]},"bR":{"A":[]},"cK":{"A":[]},"bQ":{"A":[]},"ci":{"A":[]},"bP":{"A":[]},"cV":{"aF":[]},"b9":{"k5":[]},"q":{"Y":[]},"u":{"Y":[]},"d7":{"l":["b"],"i":["b"],"f":["b"]},"ex":{"l":["b"],"i":["b"],"f":["b"]},"ew":{"l":["b"],"i":["b"],"f":["b"]},"d5":{"l":["b"],"i":["b"],"f":["b"]},"eu":{"l":["b"],"i":["b"],"f":["b"]},"d6":{"l":["b"],"i":["b"],"f":["b"]},"ev":{"l":["b"],"i":["b"],"f":["b"]},"d1":{"l":["h"],"i":["h"],"f":["h"]},"d2":{"l":["h"],"i":["h"],"f":["h"]}}'))
A.ks(v.typeUniverse,JSON.parse('{"i":1,"b4":1,"c_":1,"ch":2,"cj":2}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type"}
var t=(function rtii(){var s=A.a9
return{n:s("a3"),J:s("fN"),h:s("fO"),w:s("i<@>"),C:s("A"),D:s("d1"),x:s("d2"),Z:s("aL"),W:s("an<af,l<Y>>"),dQ:s("d5"),an:s("d6"),gj:s("d7"),R:s("f<@>"),Y:s("n<x>"),_:s("n<Y>"),a:s("n<a0>"),bZ:s("n<l<x>>"),ez:s("n<a5<C,j>>"),d:s("n<bF>"),G:s("n<j>"),e:s("n<ar>"),fK:s("n<+(h,bq)>"),s:s("n<C>"),eG:s("n<O>"),eQ:s("n<h>"),q:s("n<@>"),t:s("n<b>"),T:s("bv"),m:s("x"),g:s("aA"),aU:s("a_<@>"),E:s("a4"),L:s("a0"),k:s("l<Y>"),B:s("l<a0>"),j:s("l<@>"),bW:s("l<b>"),f:s("a5<@,@>"),al:s("b3"),r:s("u"),P:s("I"),K:s("j"),b:s("ar"),gT:s("lQ"),bQ:s("+()"),o:s("+(h,h)"),O:s("af"),l:s("aF"),N:s("C"),gz:s("R"),I:s("p"),U:s("q"),dm:s("w"),eK:s("at"),h7:s("eu"),bv:s("ev"),go:s("ew"),gc:s("ex"),ak:s("ba"),gN:s("av<p>"),c:s("K<@>"),A:s("bc<j?,j?>"),y:s("G"),bN:s("G(j)"),aP:s("G(p)"),i:s("h"),ao:s("h(h)"),z:s("@"),fO:s("@()"),v:s("@(j)"),Q:s("@(j,aF)"),S:s("b"),eH:s("am<I>?"),bX:s("x?"),bM:s("l<@>?"),X:s("j?"),dk:s("C?"),F:s("aw<@,@>?"),V:s("cT?"),u:s("G?"),cD:s("h?"),h6:s("b?"),cg:s("aX?"),p:s("aX"),H:s("~"),M:s("~()"),cA:s("~(C,@)"),as:s("~(b,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.a6=J.co.prototype
B.a=J.n.prototype
B.b=J.bu.prototype
B.n=J.b_.prototype
B.j=J.b0.prototype
B.a7=J.aA.prototype
B.a8=J.bx.prototype
B.X=J.cF.prototype
B.M=J.ba.prototype
B.P=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.a0=function() {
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
B.a5=function(getTagFallback) {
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
B.a1=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.a4=function(hooks) {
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
B.a3=function(hooks) {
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
B.a2=function(hooks) {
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
B.Q=function(hooks) { return hooks; }

B.E=new A.da()
B.r=new A.ej()
B.v=new A.eB()
B.F=new A.cV()
B.J=new A.ay("Electronic",4,"electronic")
B.A=new A.ay("Drum kit",2,"drumKit")
B.o=new A.ay("Hand percussion",1,"hand")
B.w=new A.ay("Classic clicks",0,"classic")
B.x=new A.ay("Bells and pitched",3,"bells")
B.a9=new A.db(null)
B.aa=new A.dc(null)
B.f=new A.af(0,"accent")
B.d=new A.af(1,"normal")
B.h=new A.af(2,"ghost")
B.e=new A.af(3,"sub")
B.aX=new A.u(3200,1.5,"bandpass",null,1.4,0.03,0)
B.aw=s([B.aX],t._)
B.aW=new A.u(2500,1.5,"bandpass",null,0.84,0.03,0)
B.ak=s([B.aW],t._)
B.aY=new A.u(2500,1.5,"bandpass",null,0.336,0.03,0)
B.at=s([B.aY],t._)
B.b1=new A.u(1800,1.5,"bandpass",null,0.3024,0.03,0)
B.aH=s([B.b1],t._)
B.aM=new A.an([B.f,B.aw,B.d,B.ak,B.h,B.at,B.e,B.aH],t.W)
B.ab=new A.a4("stick","Stick click",B.w,B.aM,"","",!1)
B.k=new A.af(4,"countIn")
B.i=new A.af(5,"pulse")
B.l=new A.af(6,"tick")
B.aP=new A.u(1100,1,"bandpass",null,0.25,0.03,0.002)
B.cB=new A.q(420,500,0.012,"sine",0,null,0,1,null,0.32,0.1,0.004)
B.aC=s([B.aP,B.cB],t._)
B.cx=new A.q(420,470,0.015,"sine",0,null,0,1,null,0.34,0.14,0.004)
B.ao=s([B.cx],t._)
B.cv=new A.q(420,504,0.012,"sine",0,null,0,1,null,0.09,0.04,0.004)
B.aF=s([B.cv],t._)
B.cD=new A.q(300,330,0.012,"sine",0,null,0,1,null,0.14,0.08,0.004)
B.ax=s([B.cD],t._)
B.cG=new A.q(300,340,0.012,"sine",0,null,0,1,null,0.3,0.16,0.004)
B.ap=s([B.cG],t._)
B.cC=new A.q(280,320,0.012,"sine",0,null,0,1,null,0.36,0.18,0.004)
B.as=s([B.cC],t._)
B.cn=new A.q(300,360,0.012,"sine",0,null,0,1,null,0.08,0.05,0.004)
B.aA=s([B.cn],t._)
B.aJ=new A.an([B.f,B.aC,B.d,B.ao,B.h,B.aF,B.e,B.ax,B.k,B.ap,B.i,B.as,B.l,B.aA],t.W)
B.ac=new A.a4("bongo","Bongos",B.o,B.aJ,"","",!1)
B.cm=new A.q(1760,1760,0.012,"sine",0,null,0,1,null,1,0.05,0)
B.ar=s([B.cm],t._)
B.cF=new A.q(1320,1320,0.012,"sine",0,null,0,1,null,0.6,0.05,0)
B.ai=s([B.cF],t._)
B.cp=new A.q(1320,1320,0.012,"sine",0,null,0,1,null,0.24,0.05,0)
B.ah=s([B.cp],t._)
B.cl=new A.q(880,880,0.012,"sine",0,null,0,1,null,0.216,0.05,0)
B.ag=s([B.cl],t._)
B.aL=new A.an([B.f,B.ar,B.d,B.ai,B.h,B.ah,B.e,B.ag],t.W)
B.ad=new A.a4("beep","Beep",B.w,B.aL,"","",!1)
B.cy=new A.q(95,160,0.03,"sine",0,null,0,1,null,0.6,0.2,0.004)
B.aO=new A.u(300,1,"bandpass",null,0.12,0.04,0.002)
B.aE=s([B.cy,B.aO],t._)
B.aS=new A.u(1600,0.9,"bandpass",null,0.34,0.07,0.002)
B.cJ=new A.q(240,288,0.012,"sine",0,null,0,1,null,0.2,0.06,0.004)
B.am=s([B.aS,B.cJ],t._)
B.aT=new A.u(900,1.2,"bandpass",null,0.1,0.03,0.006)
B.an=s([B.aT],t._)
B.aZ=new A.u(900,1.2,"bandpass",null,0.13,0.03,0.006)
B.az=s([B.aZ],t._)
B.cz=new A.q(110,170,0.03,"sine",0,null,0,1,null,0.45,0.18,0.004)
B.al=s([B.cz],t._)
B.cH=new A.q(95,160,0.03,"sine",0,null,0,1,null,0.55,0.2,0.004)
B.aD=s([B.cH],t._)
B.b_=new A.u(900,1.2,"bandpass",null,0.07,0.025,0.006)
B.au=s([B.b_],t._)
B.aK=new A.an([B.f,B.aE,B.d,B.am,B.h,B.an,B.e,B.az,B.k,B.al,B.i,B.aD,B.l,B.au],t.W)
B.ae=new A.a4("cajon","Caj\xf3n",B.o,B.aK,"Bass tone on accents, slap on the other beats.","",!1)
B.cq=new A.q(500,600,0.012,"triangle",0,null,0,1,null,0.4,0.04,0.004)
B.aV=new A.u(1800,2,"bandpass",null,0.32,0.03,0.002)
B.aj=s([B.cq,B.aV],t._)
B.co=new A.q(500,600,0.012,"triangle",0,null,0,1,null,0.3,0.04,0.004)
B.b0=new A.u(1800,2,"bandpass",null,0.24,0.03,0.002)
B.aq=s([B.co,B.b0],t._)
B.cI=new A.q(500,560,0.012,"triangle",0,null,0,1,null,0.1,0.03,0.004)
B.aB=s([B.cI],t._)
B.ct=new A.q(440,500,0.012,"triangle",0,null,0,1,null,0.14,0.03,0.004)
B.aI=s([B.ct],t._)
B.cs=new A.q(180,216,0.012,"sine",0,null,0,1,null,0.32,0.12,0.004)
B.aG=s([B.cs],t._)
B.aN=new A.an([B.f,B.aj,B.d,B.aq,B.h,B.aB,B.e,B.aI,B.i,B.aG],t.W)
B.af=new A.a4("xstick","Cross-stick",B.A,B.aN,"","",!1)
B.R=new A.a0("Accent",0,"accent")
B.S=new A.a0("Ghost",2,"ghost")
B.T=new A.a0("Mute",3,"mute")
B.G=new A.a0("Normal",1,"normal")
B.m=new A.aO("Rock, funk, soul and hip-hop",0,"popSoul")
B.a_=new A.O("A drummer\u2019s guide to punk, Drumeo","https://www.drumeo.com/beat/a-drummers-guide-to-punk/")
B.c=new A.R(1,"None (beats only)",0,"none")
B.bO=new A.p(B.m,"Punk rock","examples 142\u2013168",155,B.a_,B.c,"","4/4",null)
B.c3=new A.p(B.m,"Pop punk","examples 180\u2013200",190,B.a_,B.c,"","4/4",null)
B.B=new A.O("The ultimate guide to soul and funk drumming, Drumeo","https://www.drumeo.com/beat/the-ultimate-guide-to-soul-and-funk-drumming/")
B.I=new A.R(4,"Sixteenth notes (4)",3,"sixteenths")
B.bN=new A.p(B.m,"Funk","examples 98\u2013115",106,B.B,B.I,"","4/4",null)
B.bM=new A.p(B.m,"New Orleans funk","examples 88\u2013100",94,B.B,B.I,"","4/4",null)
B.c4=new A.p(B.m,"Motown","examples 128\u2013171",128,B.B,B.c,"the classic Motown groove at 128","4/4",null)
B.bV=new A.p(B.m,"Neo-soul","examples 70\u201380",75,B.B,B.c,"medium to slow","4/4",null)
B.c6=new A.p(B.m,"Gospel shout","about 150",150,B.B,B.c,"gospel overall: examples 75\u2013163","4/4",null)
B.y=new A.O("Tempo and genre, Ableton Learning Music","https://learningmusic.ableton.com/make-beats/tempo-and-genre.html")
B.bS=new A.p(B.m,"Hip-hop","60\u2013100",80,B.y,B.c,"","4/4",null)
B.u=new A.O("Tempo, Wikipedia","https://en.wikipedia.org/wiki/Tempo")
B.c2=new A.p(B.m,"Soul","75\u201390",82,B.u,B.c,"","4/4",null)
B.c9=new A.O("Northern soul, Wikipedia","https://en.wikipedia.org/wiki/Northern_soul")
B.bZ=new A.p(B.m,"Northern soul","100 and up",104,B.c9,B.c,"","4/4",null)
B.cb=new A.O("Trap music, Wikipedia","https://en.wikipedia.org/wiki/Trap_music")
B.bI=new A.p(B.m,"Trap","50\u201388 half-time",70,B.cb,B.I,"140 counted in full","4/4",null)
B.H=new A.aO("Latin and world",1,"latin")
B.c8=new A.O("Salsa music, Wikipedia","https://en.wikipedia.org/wiki/Salsa_music")
B.bR=new A.p(B.H,"Salsa","160\u2013220",190,B.c8,B.c,"","4/4",null)
B.cg=new A.O("Samba (ballroom dance), Wikipedia","https://en.wikipedia.org/wiki/Samba_(ballroom_dance)")
B.bX=new A.p(B.H,"Samba (ballroom)","100\u2013104",102,B.cg,B.c,"50\u201352 bars a minute in 2/4","2/4",null)
B.cc=new A.O("Afrobeats, Wikipedia","https://en.wikipedia.org/wiki/Afrobeats")
B.c1=new A.p(B.H,"Afrobeats","average 114 in 2025",114,B.cc,B.c,"was 119 in 2015","4/4",null)
B.q=new A.aO("Electronic",2,"electronic")
B.cd=new A.O("House music, Wikipedia","https://en.wikipedia.org/wiki/House_music")
B.bK=new A.p(B.q,"House","115\u2013130",122,B.cd,B.c,"four on the floor","4/4",B.y)
B.cf=new A.O("Techno, Wikipedia","https://en.wikipedia.org/wiki/Techno")
B.bU=new A.p(B.q,"Techno","120\u2013150",132,B.cf,B.c,"Ableton: 120\u2013140","4/4",B.y)
B.ch=new A.O("Trance music, Wikipedia","https://en.wikipedia.org/wiki/Trance_music")
B.bJ=new A.p(B.q,"Trance","120\u2013150",135,B.ch,B.c,"recent styles 120\u2013135","4/4",null)
B.ci=new A.O("Dubstep, Wikipedia","https://en.wikipedia.org/wiki/Dubstep")
B.bP=new A.p(B.q,"Dubstep","132\u2013142",140,B.ci,B.c,"most at 140, half-time feel; Ableton: 135\u2013145","4/4",B.y)
B.ca=new A.O("Drum and bass, Wikipedia","https://en.wikipedia.org/wiki/Drum_and_bass")
B.bY=new A.p(B.q,"Drum and bass","160\u2013180",174,B.ca,B.c,"mostly 170\u2013180 since 1996","4/4",B.y)
B.c7=new A.p(B.q,"Dub","60\u201390",75,B.y,B.c,"","4/4",null)
B.ce=new A.O("Downtempo, Wikipedia","https://en.wikipedia.org/wiki/Downtempo")
B.bT=new A.p(B.q,"Downtempo","about 90",90,B.ce,B.c,"","4/4",null)
B.t=new A.aO("Scoring: Italian tempo marks",3,"scoring")
B.bW=new A.p(B.t,"Largo","40\u201366",53,B.u,B.c,"","4/4",null)
B.c0=new A.p(B.t,"Adagio","44\u201376",60,B.u,B.c,"","4/4",null)
B.bL=new A.p(B.t,"Andante","56\u2013108",82,B.u,B.c,"","4/4",null)
B.c_=new A.p(B.t,"Moderato","108\u2013120",114,B.u,B.c,"","4/4",null)
B.bQ=new A.p(B.t,"Allegro","120\u2013156",138,B.u,B.c,"","4/4",null)
B.c5=new A.p(B.t,"Presto","168\u2013200",184,B.u,B.c,"","4/4",null)
B.U=s([B.bO,B.c3,B.bN,B.bM,B.c4,B.bV,B.c6,B.bS,B.c2,B.bZ,B.bI,B.bR,B.bX,B.c1,B.bK,B.bU,B.bJ,B.bP,B.bY,B.c7,B.bT,B.bW,B.c0,B.bL,B.c_,B.bQ,B.c5],A.a9("n<p>"))
B.K=s([2,4,8,16],t.t)
B.V=s([B.m,B.H,B.q,B.t],A.a9("n<aO>"))
B.C=new A.aG(0,"accent")
B.D=new A.aG(1,"normal")
B.N=new A.aG(2,"ghost")
B.av=s([B.C,B.D,B.N,B.D],A.a9("n<aG>"))
B.ay=s([B.w,B.o,B.A,B.x,B.J],A.a9("n<ay>"))
B.bG=new A.R(2,"Eighth notes (2)",1,"eighths")
B.bH=new A.R(3,"Triplets (3)",2,"triplets")
B.bF=new A.R(5,"Quintuplets (5)",4,"quintuplets")
B.bE=new A.R(6,"Sextuplets (6)",5,"sextuplets")
B.bD=new A.R(7,"Septuplets (7)",6,"septuplets")
B.bC=new A.R(8,"32nd notes (8)",7,"thirtySeconds")
B.W=s([B.c,B.bG,B.bH,B.I,B.bF,B.bE,B.bD,B.bC],A.a9("n<R>"))
B.bs=new A.Z([20,"Grave","slow and solemn","serious, heavy"])
B.by=new A.Z([40,"Largo","slowly and broadly","broad"])
B.bw=new A.Z([60,"Larghetto","fairly slowly and broadly","a little broad"])
B.bv=new A.Z([66,"Adagio","slowly","at ease"])
B.bt=new A.Z([76,"Andante","at a walking pace","walking"])
B.bu=new A.Z([108,"Moderato","at a moderate speed","moderate"])
B.bB=new A.Z([120,"Allegro","fast and bright","cheerful"])
B.bx=new A.Z([156,"Vivace","lively and fast","lively"])
B.bA=new A.Z([176,"Presto","very fast","quickly"])
B.bz=new A.Z([200,"Prestissimo","as fast as possible","very quickly"])
B.p=s([B.bs,B.by,B.bw,B.bv,B.bt,B.bu,B.bB,B.bx,B.bA,B.bz],A.a9("n<+(b,C,C,C)>"))
B.L=s([B.R,B.G,B.S,B.T],t.a)
B.aQ=new A.u(500,1,"bandpass",null,0.05,0.02,0.002)
B.aR=new A.u(2500,1,"bandpass",null,0.12,0.02,0.002)
B.aU=new A.u(900,1,"bandpass",null,0.32,0.05,0.002)
B.b2=new A.o(570,0.2)
B.b3=new A.o(587,0.15)
B.b4=new A.o(570,0.08)
B.Y=new A.o(570,0.24)
B.b5=new A.o(760,0.3)
B.b6=new A.o(540,0.09)
B.b7=new A.o(880,0.07)
B.b8=new A.o(540,0.18)
B.b9=new A.o(480,0.16)
B.ba=new A.o(760,0.06)
B.bb=new A.o(988,0.08)
B.bc=new A.o(760,0.1)
B.bd=new A.o(540,0.26)
B.be=new A.o(932,0.2)
B.bf=new A.o(740,0.1)
B.bg=new A.o(659,0.25)
B.bh=new A.o(540,0.07)
B.bi=new A.o(405,0.18)
B.bj=new A.o(740,0.3)
B.bk=new A.o(540,0.05)
B.bl=new A.o(988,0.24)
B.bm=new A.o(880,0.42)
B.bn=new A.o(587,0.09)
B.bo=new A.o(880,0.12)
B.bp=new A.o(784,0.2)
B.bq=new A.o(988,0.34)
B.br=new A.o(494,0.24)
B.Z=new A.b8("wood","",50,0,0,100,!0)
B.cj=new A.q(330,396,0.012,"sine",0,null,0,1,null,0.3,0.08,0.004)
B.ck=new A.q(330,396,0.012,"sine",0,null,0,1,null,0.1,0.05,0.004)
B.cr=new A.q(220,260,0.02,"sine",0,null,0,1,null,0.4,0.3,0.004)
B.cu=new A.q(247,290,0.02,"sine",0,null,0,1,null,0.34,0.3,0.004)
B.cw=new A.q(800,820,0.012,"square",0,null,0,1,null,0.3,0.035,0.004)
B.cA=new A.q(50,160,0.06,"sine",0,null,0,1,null,0.9,0.3,0.004)
B.cE=new A.q(330,380,0.02,"sine",0,null,0,1,null,0.42,0.28,0.004)
B.cK=A.ah("fN")
B.cL=A.ah("fO")
B.cM=A.ah("d1")
B.cN=A.ah("d2")
B.cO=A.ah("d5")
B.cP=A.ah("d6")
B.cQ=A.ah("d7")
B.cR=A.ah("j")
B.cS=A.ah("eu")
B.cT=A.ah("ev")
B.cU=A.ah("ew")
B.cV=A.ah("ex")
B.O=new A.aG(3,"sub")
B.z=new A.aG(4,"silent")})();(function staticFields(){$.eT=null
$.a2=A.c([],t.G)
$.hN=null
$.hB=null
$.hA=null
$.iF=null
$.ix=null
$.iI=null
$.fj=null
$.fp=null
$.ho=null
$.eZ=A.c([],A.a9("n<l<j>?>"))
$.bi=null
$.c7=null
$.c8=null
$.hd=!1
$.D=B.v
$.im=A.c([B.cA],A.a9("n<q>"))
$.io=A.c([B.cw,B.aR],t._)})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"lO","iM",()=>A.fk("_$dart_dartClosure"))
s($,"lN","fJ",()=>A.fk("_$dart_dartClosure_dartJSInterop"))
s($,"mo","jh",()=>A.c([new J.cp()],A.a9("n<bO>")))
s($,"lS","iN",()=>A.au(A.et({
toString:function(){return"$receiver$"}})))
s($,"lT","iO",()=>A.au(A.et({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"lU","iP",()=>A.au(A.et(null)))
s($,"lV","iQ",()=>A.au(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"lY","iT",()=>A.au(A.et(void 0)))
s($,"lZ","iU",()=>A.au(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"lX","iS",()=>A.au(A.hU(null)))
s($,"lW","iR",()=>A.au(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"m0","iW",()=>A.au(A.hU(void 0)))
s($,"m_","iV",()=>A.au(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"m1","hx",()=>A.k6())
s($,"m7","d_",()=>A.cZ(B.cR))
s($,"my","fK",()=>{var r=A.a9("Y"),q=t.O,p=t.k,o=A.U("wood","Woodblock (classic)",B.w,A.N([B.f,A.B($.jj(),!0,r),B.d,A.B($.jl(),!0,r),B.h,A.B($.jk(),!0,r),B.e,A.B($.jm(),!0,r)],q,p),"","",!1),n=t._,m=A.U("soft","Soft tones",B.x,A.N([B.f,A.c([A.bj(880,0.9)],n),B.d,A.c([A.bj(659,0.6)],n),B.h,A.c([A.bj(659,0.2)],n),B.e,A.c([A.bj(440,0.3)],n),B.k,A.c([A.bj(554,0.5)],n),B.i,A.c([A.bj(440,0.45)],n),B.l,A.c([A.bj(440,0.18)],n)],q,p),"","",!0),l=A.U("woodsoft","Woodblock (soft)",B.o,$.jn(),"","",!1),k=A.U("conga","Congas",B.o,$.iZ(),"","",!1),j=A.U("congash","Congas + shaker",B.o,$.j_(),"","The shaker plays the subdivisions.",!1),i=A.U("tabla","Tabla",B.o,$.ji(),"","",!1),h=A.U("agogo","Agog\xf4 bells",B.o,$.iX(),"","High bell on accents, low bell on the other beats.",!1),g=A.U("hihat","Hi-hat",B.A,A.N([B.f,A.c([A.kJ(0.45,0.18,0.002)],n),B.d,A.c([A.bg(0.35)],n),B.h,A.c([A.bg(0.12)],n),B.e,A.c([A.hb(0.2)],n),B.k,A.c([A.hb(0.3)],n),B.i,A.c([A.bg(0.35)],n),B.l,A.c([A.bg(0.08)],n)],q,p),"With the ear-comfort filter on it plays as a soft hiss.","Open on accents, closed on beats, pedal on subdivisions.",!1),f=A.U("ride","Ride bell",B.A,A.N([B.f,A.B($.jc(),!0,r),B.d,A.B($.je(),!0,r),B.h,A.B($.jd(),!0,r),B.e,A.B($.jg(),!0,r),B.i,A.B($.jf(),!0,r)],q,p),"","",!1),e=A.B($.j1(),!0,r)
e.push(A.bg(0.3))
return A.c([o,B.ad,B.ab,m,l,k,j,B.ac,B.ae,i,h,B.af,g,f,A.U("kickhat","Kick and hat",B.A,A.N([B.f,e,B.d,A.B($.j3(),!0,r),B.h,A.B($.j2(),!0,r),B.e,A.c([A.bg(0.3)],n),B.k,A.c([A.hb(0.4)],n),B.i,A.B($.j4(),!0,r),B.l,A.c([A.bg(0.15)],n)],q,p),"","Kick on the beats, hat on the subdivisions.",!1),A.U("claves","Claves",B.x,$.iY(),"","Tuned down and softer than real claves, to stay easy on the ears.",!1),A.U("cowbell","Cowbell",B.x,$.j0(),"","Tuned down and softer than a real cowbell.",!1),A.U("triangle","Triangle",B.x,A.N([B.f,A.c([A.fe(0.25,0.8)],n),B.d,A.c([A.fe(0.17,0.7)],n),B.h,A.c([A.fe(0.06,0.3)],n),B.e,A.c([A.fe(0.08,0.25)],n)],q,p),"A triangle rings above 2 kHz, so with the ear-comfort filter on it plays a softer, lower bell.","",!1),A.U("marimba","Marimba",B.x,A.N([B.f,A.B($.j5(),!0,r),B.d,A.B($.j8(),!0,r),B.h,A.B($.j7(),!0,r),B.e,A.B($.jb(),!0,r),B.k,A.B($.j6(),!0,r),B.i,A.B($.j9(),!0,r),B.l,A.B($.ja(),!0,r)],q,p),"","Pitched: G on accents, C on beats, E on subdivisions.",!1),A.U("machine","Drum machine",B.J,A.N([B.f,A.B($.im,!0,r),B.d,A.B($.io,!0,r),B.h,A.c([A.h9(0.15)],n),B.e,A.c([A.h9(0.25)],n),B.k,A.B($.io,!0,r),B.i,A.B($.im,!0,r),B.l,A.c([A.h9(0.1)],n)],q,p),"","Kick on accents, rim on beats, hat on subdivisions.",!1),A.U("digital","Digital click",B.J,A.N([B.f,A.c([A.bf(1500,0.7)],n),B.d,A.c([A.bf(1000,0.5)],n),B.h,A.c([A.bf(1000,0.16)],n),B.e,A.c([A.bf(750,0.22)],n),B.k,A.c([A.bf(1250,0.4)],n),B.i,A.c([A.bf(500,0.45)],n),B.l,A.c([A.bf(750,0.1)],n)],q,p),"","",!1)],A.a9("n<a4>"))})
s($,"mq","jj",()=>A.ff(1250,1))
s($,"ms","jl",()=>A.ff(950,0.6))
s($,"mr","jk",()=>A.ff(950,0.24))
s($,"mt","jm",()=>A.ff(760,0.216))
s($,"mj","jc",()=>A.cY(720,0.3,0.6))
s($,"ml","je",()=>A.cY(720,0.2,0.5))
s($,"mk","jd",()=>A.cY(720,0.07,0.3))
s($,"mn","jg",()=>A.cY(720,0.1,0.2))
s($,"mm","jf",()=>A.cY(540,0.22,0.5))
s($,"m8","j1",()=>A.fa(0.75))
s($,"ma","j3",()=>A.fa(0.6))
s($,"m9","j2",()=>A.fa(0.25))
s($,"mb","j4",()=>A.fa(0.7))
s($,"mc","j5",()=>A.bh(784,0.4))
s($,"mf","j8",()=>A.bh(523,0.34))
s($,"me","j7",()=>A.bh(523,0.1))
s($,"mi","jb",()=>A.bh(659,0.14))
s($,"md","j6",()=>A.bh(587,0.3))
s($,"mg","j9",()=>A.bh(392,0.34))
s($,"mh","ja",()=>A.bh(659,0.07))
s($,"mu","jn",()=>A.fb(A.N([B.f,B.bm,B.d,B.bj,B.h,B.bf,B.e,B.b3,B.k,B.bg,B.i,B.br,B.l,B.bn],t.O,t.o),new A.fg()))
s($,"m4","iZ",()=>A.ig(A.ly()))
s($,"m5","j_",()=>A.ig(A.lz()))
s($,"mp","ji",()=>{var r=A.B(A.iq(0.22),!0,A.a9("Y"))
B.a.Y(r,A.ha(0.22))
return A.N([B.f,r,B.d,A.iq(0.34),B.h,A.hf(0.12),B.e,A.hf(0.16),B.k,A.ha(0.36),B.i,A.ha(0.4),B.l,A.hf(0.09)],t.O,t.k)})
s($,"m3","iY",()=>A.fb(A.N([B.f,B.bq,B.d,B.bl,B.h,B.bb,B.e,B.bo,B.k,B.be,B.i,B.bp,B.l,B.b7],t.O,t.o),new A.f6()))
s($,"m6","j0",()=>A.fb(A.N([B.f,B.bd,B.d,B.b8,B.h,B.bh,B.e,B.b6,B.k,B.b9,B.i,B.bi,B.l,B.bk],t.O,t.o),new A.f8()))
s($,"m2","iX",()=>A.fb(A.N([B.f,B.b5,B.d,B.Y,B.h,B.b4,B.e,B.bc,B.k,B.b2,B.i,B.Y,B.l,B.ba],t.O,t.o),new A.f3()))
s($,"mv","hy",()=>{var r,q=t.S,p=A.fV(q)
for(r=20;r<60;r+=2)p.m(0,r)
for(r=60;r<72;r+=3)p.m(0,r)
for(r=72;r<120;r+=4)p.m(0,r)
for(r=120;r<144;r+=6)p.m(0,r)
for(r=144;r<=300;r+=8)p.m(0,r)
p.m(0,300)
return A.fW(p,q)})})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.b2,SharedArrayBuffer:A.b2,ArrayBufferView:A.bJ,DataView:A.cx,Float32Array:A.b3,Float64Array:A.cy,Int16Array:A.cz,Int32Array:A.cA,Int8Array:A.cB,Uint16Array:A.cC,Uint32Array:A.cD,Uint8ClampedArray:A.bK,CanvasPixelArray:A.bK,Uint8Array:A.cE})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.b4.$nativeSuperclassTag="ArrayBufferView"
A.bW.$nativeSuperclassTag="ArrayBufferView"
A.bX.$nativeSuperclassTag="ArrayBufferView"
A.bH.$nativeSuperclassTag="ArrayBufferView"
A.bY.$nativeSuperclassTag="ArrayBufferView"
A.bZ.$nativeSuperclassTag="ArrayBufferView"
A.bI.$nativeSuperclassTag="ArrayBufferView"})()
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
var s=A.lB
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()