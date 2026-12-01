import f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const V={e:'#VALUE!'},Y={e:'#NUM!'},A={e:'#N/A'},D={e:'#DIV/0!'},H={e:'#NAME?'},C={e:'#CIRC!'},Z={e:'#REF!'};
const err=v=>v?.e!=null,fin=x=>isFinite(x)?x:Y;
const mn=Math.min,mx=Math.max;
let M,U,X,Q;
const R=/^\s*([+-]?\d*\.?\d+(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toNum=v=>v===+v?v:v==null?0:err(v)?v:(M=R.exec(v))?M[2]?M[1]/100:+M[1]:v===!0?1:v===!1?0:V;
const toTxt=v=>v===+v?+v.toPrecision(15)+'':v?.charAt?v:v==null?'':err(v)?v:v?'TRUE':'FALSE';
const toBool=v=>v===!0||v===!1?v:err(v)?v:v==null?!1:v===+v?!!v:(U=v.toUpperCase())=='TRUE'?!0:U=='FALSE'?!1:V;
const rk=v=>v===+v?0:v?.charAt?1:2;
const J=[0,'',!1];
const ord=(a,b)=>{
a??=J[rk(b)];
b??=J[rk(a)];
const x=rk(a),y=rk(b);
if(x==1)a=a.toLowerCase(),b=b.toLowerCase();
return x!=y?x-y:(a>b)-(a<b);
};
const look=(v,q,t)=>{
let g=-1,k=-1;
Q:for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){
k++;
if((M=cellVal(c,r))==null||err(M)||rk(M)!=rk(v))continue;
const o=ord(M,v);
if(!t){if(!o)return k;}else if(t==1?o<=0:o>=0)g=k;else break Q;
}
return g;
};
const bin=(op,a,b)=>{
if(op=='&')return err(M=toTxt(a))?M:err(U=toTxt(b))?U:M+U;
if(op>'9'&&op!='^'){
if(err(a))return a;if(err(b))return b;
const o=ord(a,b);
return o?o<0?op[0]=='<':op.includes('>'):op.includes('=');
}
if(err(X=toNum(a)))return X;
if(err(U=toNum(b)))return U;
if(op=='/')return U==0?D:fin(X/U);
if(op=='^'){
if(!X&&U<=0)return U?D:Y;
return(U=X**U)!=U?Y:fin(U);
}
return fin(op=='+'?X+U:op=='-'?X-U:X*U);
};
let G=[];
const cellVal=(c,r)=>{
const x=G[r*26+c];
if(!x?.a)return x;
if(x.c)return C;
if('v'in x)return x.v;
x.c=1;x.v=ev(x.a)??0;x.c=0;
return x.v;
};
const rect=a=>a[0]=='g'?a.slice(1):a[0]=='r'?[a[1],a[2],a[1],a[2]]:null;
const dp=(o,f)=>{for(const q of o.d)for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)(U=G[r*26+c])?.a&&f(U);};
const it=(a,f)=>{for(const g of a){const q=rect(g);if(q){for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)if(X=f(cellVal(c,r),q))return X;}else if(X=f(ev(g),null))return X;}};
const na=(a,i)=>err(U=toNum(ev(a[i])))?U:Math.trunc(U);
const ag=(a,k)=>{
let s=k==2?1/0:k==3?-1/0:0,n=0;
const r=it(a,(v,q)=>{const x=q?v:toNum(v);if(err(x))return x;x===+x&&(n++,s=k<2?s+x:k==2?mn(x,s):mx(x,s));});
return r||(k==1?n?fin(s/n):D:k>1?n?s:0:fin(s));
};
const lk=a=>{
if(err(U=ev(a[0])))return U;
if(U==null)return A;
const q=rect(a[1]);if(!q)return V;
return[U,q];
};
const side=(a,l)=>{
const t=toTxt(ev(a[0]));if(err(t))return t;
if(err(U=a[1]?na(a,1):1))return U;
if(U<0)return V;
return l?t.slice(0,U):t.slice(-U||9e9);
};
const part=(a,k)=>{
if(err(U=toNum(ev(a[0]))))return U;
if(U<61||U>2958465)return Y;
const d=new Date(864e5*(U-25569|0));
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];
};
const FN={
SUM:a=>ag(a,0),
AVERAGE:a=>ag(a,1),
MIN:a=>ag(a,2),
MAX:a=>ag(a,3),
COUNT:a=>{let n=0;it(a,(v,q)=>{if(q){v===+v&&n++;}else if(v!=null&&!err(toNum(v)))n++;});return n;},
IF:a=>(U=toBool(ev(a[0])),err(U)?U:U?ev(a[1]):a[2]?ev(a[2]):!1),
VLOOKUP:a=>{
const z=lk(a);if(err(z))return z;
const v=z[0],q=z[1],col=na(a,2);if(err(col))return col;
if(err(U=a[3]?toBool(ev(a[3])):!0))return U;
if(col<1)return V;
if(col>q[2]-q[0]+1)return Z;
const k=look(v,[q[0],q[1],q[0],q[3]],U?1:0);
return k<0?A:cellVal(q[0]+col-1,q[1]+k);
},
INDEX:a=>{
const q=rect(a[0]);if(!q)return V;
let row=na(a,1),col=1;if(err(row))return row;
if(a[2]){col=na(a,2);if(err(col))return col;}
else if(q[1]==q[3]&&q[2]>q[0])col=row,row=1;
if(row<1||col<1)return V;
if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return Z;
return cellVal(q[0]+col-1,q[1]+row-1);
},
MATCH:a=>{
const z=lk(a);if(err(z))return z;
const v=z[0],q=z[1];
let t=a[2]?na(a,2):1;if(err(t))return t;t=Math.sign(t);
if(q[1]!=q[3]&&q[0]!=q[2])return A;
const k=look(v,q,t);
return k<0?A:k+1;
},
CONCAT:a=>{let s='';const r=it(a,v=>{const t=toTxt(v);if(err(t))return t;s+=t;});return r||s;},
LEFT:a=>side(a,1),
RIGHT:a=>side(a,0),
LEN:a=>(U=toTxt(ev(a[0])),err(U)?U:U.length),
DATE:a=>{
const y=na(a,0),m=na(a,1),d=na(a,2);
if(err(y))return y;if(err(m))return m;if(err(d))return d;
if(y<1900||y>9999)return Y;
const s=Date.UTC(y,m-1,d)/864e5+25569;
return s<61||s>2958465?Y:s;
},
YEAR:a=>part(a,0),
MONTH:a=>part(a,1),
DAY:a=>part(a,2),
};
const AR='23IF34VLOOKUP23INDEX23MATCH12LEFT12RIGHT11LEN33DATE11YEAR11MONTH11DAY11';
const rc=s=>[s.charCodeAt()-64,+s.slice(1)];
const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|([<>=]+|[-+*/^&%(),]))/y;
let S,T,B;
const tk=()=>TR.exec(S);
const rf=v=>{const q=v.replace(/\$/g,'').split(':');const a=rc(q[0]);if(q.length<2)return['r',...a];const b=rc(q[1]);return['g',mn(a[0],b[0]),mn(a[1],b[1]),mx(a[0],b[0]),mx(a[1],b[1])];};
const parse=s=>{S=s;TR.lastIndex=0;B=[];T=tk();const e=P(4);return e;};
const L=['^','*/','+-','&','<>=<='];
const P=d=>{
let a=d?P(d-1):pc();
while(L[d].includes(T?.[5])){a=['b',T[5],a,(T=tk(),d?P(d-1):pc())];}
return a;
};
const prim=()=>{
M=T;T=tk();
if(M[1]||M[2])return['l',M[1]?+M[1]:M[2].slice(1,-1).replace(/""/g,'"')];
if(M[3]){B.push(rect(U=rf(M[3])));return U;}
if(M[4]){
const w=M[4].toUpperCase();
if(T?.[5]=='('){T=tk();const a=[];for(;;){a.push(P(4));if(T?.[5]!=',')break;T=tk();}T=tk();return['f',w,a];}
return(U=['TRUE','FALSE'].indexOf(w))<0?['n',w]:['l',!U];
}
if(M[5]=='('){const e=P(4);T=tk();return e;}
};
const pc=()=>{
let a;
Q=T?.[5];
if(Q=='-'||Q=='+'){T=tk();a=Q=='-'?['u',pc()]:pc();}
else a=prim();
while(T?.[5]=='%'){T=tk();a=['p',a];}
return a;
};
const ev=n=>{
switch(n[0]){
case'l':return n[1];
case'r':return cellVal(n[1],n[2]);
case'g':return V;
case'n':return H;
case'u':case'p':return err(U=toNum(ev(n[1])))?U:n[0]=='u'?-U:U/100;
case'f':{
if(!(U=FN[n[1]]))return H;
const i=AR.indexOf(n[1]);
if(i>0&&(n[2].length<AR[i-2]||n[2].length>AR[i-1]))return V;
return U(n[2]);
}
case'b':return bin(n[1],ev(n[2]),ev(n[3]));
}
};
const fmt=v=>err(v)?v.e:v?.charAt?JSON.stringify(v):toTxt(v);
for(const id of f.readdirSync(I)){
G=[];
const p='/'+id;
const lines=f.readFileSync(I+p+'/workbook.txt','utf8').split('\n').filter(Boolean);
const out=[];
for(const line of lines){
const[ref,con]=line.split('\t');
const c=ref.charCodeAt()-64,r=+ref.slice(1);
if(con[0]=='='){
const o={a:parse(con.slice(1)),x:c,y:r,d:B};
G[r*26+c]=o;out.push([ref,o]);
}else G[r*26+c]=con[0]=="'"?con.slice(1):{TRUE:!0,FALSE:!1}[con]??(/^-?\d+(\.\d+)?$/.test(con)?+con:con);
}
for(const[,o]of out){
const v=new Set,s=[];dp(o,z=>s.push(z));
while(s.length){const z=s.pop();if(z===o){o.c=1;break;}if(!v.has(z))v.add(z),dp(z,w=>s.push(w));}
}
f.mkdirSync(O+p,{recursive:!0});
f.writeFileSync(O+p+'/values.txt',out.map(([r,o])=>r+'\t'+fmt(cellVal(o.x,o.y))+'\n').join(''));
}
