import*as f from'node:fs'
const{MAKEFUN_INPUT_DIR:IN='/input',MAKEFUN_OUTPUT_DIR:OUT='/output'}=process.env
const I=v=>v&&v.e,F=x=>isFinite(x)?x:eN,eV={e:'#VALUE!'},eN={e:'#NUM!'},eA={e:'#N/A'},eR={e:'#REF!'},eD={e:'#DIV/0!'},eM={e:'#NAME?'},eC={e:'#CIRC!'},_n=v=>typeof v=='number',_s=v=>typeof v=='string',_b=v=>typeof v=='boolean'
const CO2=['=','<>','<','>','<=','>='],BD=n=>n<61||n>2958465?eN:0,CN=s=>s[0]=="'"?s.slice(1):s=='TRUE'||s=='FALSE'?s=='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s
const PF=s=>{const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,t=[];let a=0;while(/\S/.test(s.slice(a))){TR.lastIndex=a;const m=TR.exec(s);if(!m)throw 0;a=TR.lastIndex;t.push(m[1]?['l',+m[1]]:m[2]?['l',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?['r',m[3].replaceAll('$','')]:m[4]?['w',m[4].toUpperCase()]:m[5])}let i=0;const io=v=>t[i]==v,ex=v=>{if(t[i++]!=v)throw 0},bn=(nx,op)=>()=>{let a=nx();while(op.includes(t[i]))a=['b',t[i++],a,nx()];return a},CO=q=>[q.charCodeAt(0)-64,+q.slice(1)],pr=()=>{const x=t[i++];if(!x)throw 0;if(x[0]=='l')return x;if(x[0]=='r'){const[p,q]=x[1].split(':'),A=CO(p);if(!q)return['r',A[0],A[1]];const B=CO(q);return['g',Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])]}if(x[0]=='w'){if(io('(')){i++;const a=[];if(!io(')'))for(a.push(cm());io(',');a.push(cm()))i++;ex(')');return['f',x[1],a]}return x[1]=='TRUE'||x[1]=='FALSE'?['l',x[1]=='TRUE']:['n',x[1]]}if(x=='('){const e=cm();ex(')');return e}throw 0},un=()=>io('-')||io('+')?[t[i++],un()]:pr(),pc=()=>{let a=un();for(;io('%');a=['p',a])i++;return a},cm=bn(bn(bn(bn(bn(pc,'^'),'*/'),'+-'),'&'),CO2),tr=cm();if(t[i])throw 0;return tr}
const TN=v=>{if(_n(v))return v;if(v==null)return 0;if(I(v))throw v;if(_b(v))return+v;const m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);if(!m)throw eV;return+m[1]/(m[2]?100:1)}
const TT=v=>{if(_s(v))return v;if(v==null)return'';if(I(v))throw v;return _b(v)?v?'TRUE':'FALSE':String(+v.toPrecision(15))}
const TB=v=>{if(_b(v))return v;if(I(v))throw v;if(v==null)return!1;if(_n(v))return v!=0;const u=v.toUpperCase();if(u!='TRUE'&&u!='FALSE')throw eV;return u=='TRUE'}
const RK=v=>_n(v)?0:_s(v)?1:2
const OD=(a,b)=>{if(a==null||b==null){if(a==b)return 0;const z=v=>_n(v)?0:_s(v)?'':!1;a==null?a=z(b):b=z(a)}const x=RK(a),y=RK(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
const LK=(v,l,t)=>{let f=-1;const rv=RK(v);for(let k=0;k<l.length;k++){const x=l[k];if(x==null||I(x)||RK(x)!=rv)continue;const o=OD(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f}
const EV=text=>{
 const cs=[],at={}
 for(const ln of text.split('\n')){const tb=ln.indexOf('\t');if(tb<0)continue;const rf=ln.slice(0,tb);if(!/^[A-Z][1-9]\d{0,2}$/.test(rf))continue;const c=ln.charCodeAt(0)-64,r=+ln.slice(1,tb),ct=ln.slice(tb+1);let a;if(ct[0]=='=')try{a=PF(ct.slice(1))}catch{a=['n','']}const x={c,r,a,v:a?undefined:CN(ct),ref:rf};cs.push(x);at[r*32+c]=x}
 const F2=Object.values(at).filter(x=>x.a)
 const wk=(n,o=[])=>{const k=n[0];if(k=='r'){const g=at[n[2]*32+n[1]];if(g&&g.a)o.push(g)}else if(k=='g'){for(const g of F2)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.push(g)}else if(k=='b'){wk(n[2],o);wk(n[3],o)}else if(k=='f')n[2].forEach(q=>wk(q,o));else if(k!='l'&&k!='n')wk(n[1],o);return o}
 for(const f of F2)f.d=wk(f.a)
 for(const f of F2){const st=[...f.d];while(st.length){const x=st.pop();if(x==f){f.z=1;break}if(x.s==f)continue;x.s=f;st.push(...x.d)}}
 const V=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.a)return x.v;if(x.z)return eC;if(x.v==null){try{const v=ev(x.a);x.v=v==null?0:v}catch(e){if(!I(e))throw e;x.v=e}}return x.v}
 const RO=n=>n[0]=='g'?n:n[0]=='r'?[0,n[1],n[2],n[1],n[2]]:null
 const CO=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o}
 const NS=a=>{const o=[];for(const x of a){const q=RO(x);if(q){for(const v of CO(q)){if(I(v))throw v;_n(v)&&o.push(v)}}else o.push(TN(ev(x)))}return o}
 const W1=x=>Math.trunc(TN(ev(x))),SM=x=>x.reduce((s,n)=>s+n,0),MM=(x,g)=>x.length?x.reduce((m,n)=>g?n>m?n:m:n<m?n:m):0
 const SD=(a,l)=>{const t=TT(ev(a[0])),n=a[1]?W1(a[1]):1;if(n<0)throw eV;return l?t.slice(0,n):n?t.slice(-n):''}
 const PT=(a,k)=>{const n=Math.floor(TN(ev(a[0]))),d=new Date((n-25569)*864e5);return BD(n)||[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
 const FN={
 SUM:[0,,a=>F(SM(NS(a)))],
 AVERAGE:[0,,a=>{const x=NS(a);return x.length?F(SM(x)/x.length):eD}],
 MIN:[0,,a=>MM(NS(a),0)],MAX:[0,,a=>MM(NS(a),1)],
 COUNT:[0,,a=>{let n=0;for(const x of a){const q=RO(x);if(q)n+=CO(q).filter(_n).length;else{let v;try{v=ev(x)}catch{}(_n(v)||_b(v))&&n++;if(_s(v))try{TN(v);n++}catch{}}}return n}],
 IF:[2,3,a=>TB(ev(a[0]))?ev(a[1]):a[2]?ev(a[2]):!1],
 VLOOKUP:[3,4,a=>{const v=ev(a[0]);if(I(v))throw v;if(v==null)return eA;const q=RO(a[1]);if(!q)throw eV;const c=W1(a[2]),ap=a[3]?TB(ev(a[3])):!0;if(c<1)throw eV;if(c-1>q[3]-q[1])throw eR;const k=LK(v,CO([0,q[1],q[2],q[1],q[4]]),ap?1:0);return k<0?eA:V(q[1]+c-1,q[2]+k)}],
 INDEX:[2,3,a=>{const q=RO(a[0]);if(!q)throw eV;let r=W1(a[1]),c=1;if(a[2])c=W1(a[2]);else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)throw eV;if(r-1>q[4]-q[2]||c-1>q[3]-q[1])throw eR;return V(q[1]+c-1,q[2]+r-1)}],
 MATCH:[2,3,a=>{const v=ev(a[0]);if(I(v))throw v;if(v==null)return eA;const q=RO(a[1]);if(!q)throw eV;const t=a[2]?Math.sign(W1(a[2])):1;if(q[2]!=q[4]&&q[1]!=q[3])return eA;const k=LK(v,CO(q),t);return k<0?eA:k+1}],
 CONCAT:[0,,a=>{let s='';for(const x of a){const q=RO(x);for(const v of q?CO(q):[ev(x)])s+=TT(v)}return s}],
 LEFT:[1,2,a=>SD(a,1)],RIGHT:[1,2,a=>SD(a,0)],
 LEN:[1,1,a=>TT(ev(a[0])).length],
 DATE:[3,3,a=>{const[y,m,d]=a.map(W1);if(y<1900||y>9999)throw eN;const s=Date.UTC(y,m-1,d)/864e5+25569;return isNaN(s)?isNaN(y+m+d)||!isFinite(m)?s:eN:BD(s)||s}],
 YEAR:[1,1,a=>PT(a,0)],MONTH:[1,1,a=>PT(a,1)],DAY:[1,1,a=>PT(a,2)]}
 const G=x=>{try{return ev(x)}catch(e){return e}}
 const ev=n=>{const k=n[0];if(k=='l')return n[1];if(k=='r')return V(n[1],n[2]);if(k=='g'||k=='n')throw k=='g'?eV:eM;if(k=='-')return -TN(ev(n[1]))||0;if(k=='+')return ev(n[1]);if(k=='p')return TN(ev(n[1]))/100;if(k=='f'){const f=FN[n[1]],a=n[2];if(!f?.[2])throw eM;if(a.length<f[0]|a.length>f[1])throw eV;return f[2](a)}const a=G(n[2]),b=G(n[3]),op=n[1];if(op=='&')return TT(a)+TT(b);const ci=CO2.indexOf(op);if(~ci){if(I(a))throw a;if(I(b))throw b;const o=OD(a,b);return[o==0,o!=0,o<0,o>0,o<=0,o>=0][ci]}const x=TN(a),y=TN(b);return op=='+'?F(x+y):op=='-'?F(x-y):op=='*'?F(x*y):op=='/'?y==0?eD:F(x/y):x==0?y==0?eN:y<0?eD:0:isNaN(x**y)?eN:F(x**y)}
 return cs.filter(x=>x.a).map(x=>{const v=V(x.c,x.r);return x.ref+'\t'+(I(v)?v.e:_b(v)?v?'TRUE':'FALSE':_s(v)?JSON.stringify(v):v==null?'0':String(v))+'\n'}).join('')
}
for(const id of f.readdirSync(IN)){const s=IN+'/'+id+'/workbook.txt',o=OUT+'/'+id;if(!f.existsSync(s))continue;f.mkdirSync(o,{recursive:!0});f.writeFileSync(o+'/values.txt',EV(f.readFileSync(s,'utf8')))}
