import f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=c=>({e:c}),V=E('#VALUE!'),Y=E('#NUM!'),A=E('#N/A'),D=E('#DIV/0!'),H=E('#NAME?'),C=E('#CIRC!'),Z=E('#REF!');
const err=v=>v?.e!=null,fin=x=>isFinite(x)?x:Y;
const mn=Math.min,mx=Math.max;
let M,U,X,Q,K,F;
const R=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toNum=v=>v===+v?v:v==null?0:err(v)?v:(M=R.exec(v))?M[2]?M[1]/100:+M[1]:v===''||v!=+v?V:+v;
const toTxt=v=>v===+v?+v.toPrecision(15)+'':v?.charAt?v:v==null?'':err(v)?v:v?'TRUE':'FALSE';
const toBool=v=>v===!0||v===!1?v:err(v)?v:v==null?!1:v===+v?!!v:(U=v.toUpperCase())=='TRUE'?!0:U=='FALSE'?!1:V;
const rk=v=>v===+v?0:v?.charAt?1:2;
const J=[0,'',!1];
const ord=(a,b)=>{
a??=J[rk(b)];
b??=J[rk(a)];
const x=rk(a),y=rk(b);
if(x!=y)return x-y;
if(x==1)a=a.toLowerCase(),b=b.toLowerCase();
return(a>b)-(a<b);
};
const look=(v,q,t)=>{
let g=-1,k=-1;
Q:for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){
k++;
const x=cellVal(c,r);
if(x==null||err(x)||rk(x)!=rk(v))continue;
const o=ord(x,v);
if(t==0){if(o==0)return k;}else if(t==1?o<=0:o>=0)g=k;else break Q;
}
return g;
};
const bin=(op,a,b)=>{
if(op=='&'){const s=toTxt(a),t=toTxt(b);return err(s)?s:err(t)?t:s+t;}
if(op>'9'&&op!='^'){
if(err(a))return a;if(err(b))return b;
const o=ord(a,b);
return o==0?op.includes('='):o<0?op[0]=='<':op.includes('>');
}
const x=toNum(a);if(err(x))return x;
const y=toNum(b);if(err(y))return y;
if(op=='/')return y==0?D:fin(x/y);
if(op=='^'){
if(x==0&&y<=0)return y==0?Y:D;
const p=x**y;
return p!=p?Y:fin(p);
}
return fin(op=='+'?x+y:op=='-'?x-y:x*y);
};
let G=[];
const cellVal=(c,r)=>{
const x=G[r*26+c];
if(x==null||!x.a)return x;
if(x.c)return C;
if('v'in x)return x.v;
x.c=1;x.v=ev(x.a)??0;x.c=0;
return x.v;
};
const rect=a=>a[0]=='g'?a.slice(1):a[0]=='r'?[a[1],a[2],a[1],a[2]]:null;
const it=(a,f)=>{for(const g of a){const q=rect(g);if(q){for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)if(X=f(cellVal(c,r),q))return X;}else if(X=f(ev(g),null))return X;}};
const nums=a=>{const o=[];const r=it(a,(v,q)=>{const n=q?v:toNum(v);if(err(n))return n;n===+n&&o.push(n);});return r||o;};
const na=(a,i)=>{const v=toNum(ev(a[i]));return err(v)?v:Math.trunc(v);};
const ag=(a,k)=>{
const x=nums(a);if(err(x))return x;
if(k==1&&!x.length)return D;
let s=k<2?0:x[0]||0;
for(const v of x)s=k<2?s+v:k==2?mn(v,s):mx(v,s);
return k>1?s:fin(k?s/x.length:s);
};
const lk=a=>{
const v=ev(a[0]);if(err(v))return v;
if(v==null)return A;
const q=rect(a[1]);if(!q)return V;
return[v,q];
};
const side=(a,l)=>{
const t=toTxt(ev(a[0]));if(err(t))return t;
const n=a[1]?na(a,1):1;if(err(n))return n;
if(n<0)return V;
return l?t.slice(0,n):t.slice(-n||9e9);
};
const part=(a,k)=>{
const n=toNum(ev(a[0]));if(err(n))return n;
if(n<61||n>2958465)return Y;
const d=new Date(864e5*((n|0)-25569));
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];
};
const FN={
SUM:a=>ag(a,0),
AVERAGE:a=>ag(a,1),
MIN:a=>ag(a,2),
MAX:a=>ag(a,3),
COUNT:a=>{let n=0;it(a,(v,q)=>{if(q){v===+v&&n++;}else if(v===+v||v===!0||v===!1)n++;else if(v?.charAt&&!err(toNum(v)))n++;});return n;},
IF:a=>{
const c=toBool(ev(a[0]));if(err(c))return c;
return c?ev(a[1]):a[2]?ev(a[2]):!1;
},
VLOOKUP:a=>{
const z=lk(a);if(err(z))return z;
const v=z[0],q=z[1],col=na(a,2);if(err(col))return col;
const ap=a[3]?toBool(ev(a[3])):!0;if(err(ap))return ap;
if(col<1)return V;
if(col>q[2]-q[0]+1)return Z;
const k=look(v,[q[0],q[1],q[0],q[3]],ap?1:0);
return k<0?A:cellVal(q[0]+col-1,q[1]+k);
},
INDEX:a=>{
const q=rect(a[0]);if(!q)return V;
let row=na(a,1);if(err(row))return row;
let col=1;
if(a[2]){col=na(a,2);if(err(col))return col;}
else if(q[1]==q[3]&&q[2]>q[0]){col=row;row=1;}
if(row<1||col<1)return V;
if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return Z;
return cellVal(q[0]+col-1,q[1]+row-1);
},
MATCH:a=>{
const z=lk(a);if(err(z))return z;
const v=z[0],q=z[1];
let t=1;
if(a[2]){t=na(a,2);if(err(t))return t;t=Math.sign(t);}
if(q[1]!=q[3]&&q[0]!=q[2])return A;
const k=look(v,q,t);
return k<0?A:k+1;
},
CONCAT:a=>{let s='';const r=it(a,v=>{const t=toTxt(v);if(err(t))return t;s+=t;});return r||s;},
LEFT:a=>side(a,1),
RIGHT:a=>side(a,0),
LEN:a=>{const t=toTxt(ev(a[0]));return err(t)?t:t.length;},
DATE:a=>{
const y=na(a,0),m=na(a,1),d=na(a,2);
if(err(y))return y;if(err(m))return m;if(err(d))return d;
if(y<1900||y>9999)return Y;
const s=Date.UTC(y,m-1,d)/864e5+25569;
if(s<61||s>2958465)return Y;
return s;
},
YEAR:a=>part(a,0),
MONTH:a=>part(a,1),
DAY:a=>part(a,2),
};
const AR='23IF34VLOOKUP23INDEX23MATCH12LEFT12RIGHT11LEN33DATE11YEAR11MONTH11DAY11';
const rc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|([<>=]{1,2}|[-+*/^&%(),]))/y;
let S,T,B;
const tk=()=>TR.exec(S);
const rf=v=>{const q=v.replace(/\$/g,'').split(':');const a=rc(q[0]);if(q.length<2)return['r',...a];const b=rc(q[1]);return['g',mn(a[0],b[0]),mn(a[1],b[1]),mx(a[0],b[0]),mx(a[1],b[1])];};
const parse=(s,c,r)=>{S=s;TR.lastIndex=0;B=[];T=tk();const e=P(4);if(T)throw 0;K=B.some(n=>n[0]<=c&&c<=n[2]&&n[1]<=r&&r<=n[3]);return e;};
const L=['^','*/','+-','&','<>=<='];
const P=d=>{
let a=d?P(d-1):pc();
while(L[d].includes(T?.[5])){a=['b',T[5],a,(T=tk(),d?P(d-1):pc())];}
return a;
};
const prim=()=>{
M=T;T=tk();
if(!M)throw 0;
if(M[1]||M[2])return['l',M[1]?+M[1]:M[2].slice(1,-1).replace(/""/g,'"')];
if(M[3]){B.push(rect(U=rf(M[3])));return U;}
if(M[4]){
const w=M[4].toUpperCase();
if(T?.[5]=='('){T=tk();const a=[];while(T?.[5]!=')'){a.push(P(4));if(T?.[5]==',')T=tk();}T=tk();return['f',w,a];}
return(U=['TRUE','FALSE'].indexOf(w))<0?['n',w]:['l',!U];
}
if(M[5]=='('){const e=P(4);if(T?.[5]!=')')throw 0;T=tk();return e;}
throw 0;
};
const un=()=>{
Q=T?.[5];
if(Q=='-'||Q=='+'){T=tk();return Q=='-'?['u',un()]:un();}
return prim();
};
const pc=()=>{
F=un();
while(T?.[5]=='%'){T=tk();F=['p',F];}
return F;
};
const ev=n=>{
switch(n[0]){
case'l':return n[1];
case'r':return cellVal(n[1],n[2]);
case'g':return V;
case'n':return H;
case'u':case'p':{const x=toNum(ev(n[1]));return err(x)?x:n[0]=='u'?-x:x/100;}
case'f':{
const g=FN[n[1]];
if(!g)return H;
const i=AR.indexOf(n[1]);
if(i>0&&(n[2].length<AR[i-2]||n[2].length>AR[i-1]))return V;
return g(n[2]);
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
const c=ref.charCodeAt(0)-64,r=+ref.slice(1);
if(con[0]=='='){
const o={a:parse(con.slice(1),c,r),x:c,y:r};if(K)o.c=1;
G[r*26+c]=o;out.push([ref,o]);
}else G[r*26+c]=con[0]=="'"?con.slice(1):con=='TRUE'?!0:con=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(con)?+con:con;
}
f.mkdirSync(O+p,{recursive:!0});
f.writeFileSync(O+p+'/values.txt',out.map(([r,o])=>r+'\t'+fmt(cellVal(o.x,o.y))+'\n').join(''));
}
