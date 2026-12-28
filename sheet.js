/* Worksheet maker. The same class, topic and sheet number always give the same sheet. */
{
const $=s=>document.querySelector(s),host=$('#ws-sheet');
if(host){
const T={ns:['Number sense','సంఖ్యా జ్ఞానం',1,5],add:['Addition','కూడిక',1,5],sub:['Subtraction','తీసివేత',1,5],mul:['Multiplication','గుణకారం',1,5],div:['Division','భాగహారం',2,5],mix:['All four operations','నాలుగు ప్రక్రియలు',2,8],frac:['Fractions','భిన్నాలు',4,8],dec:['Decimals','దశాంశాలు',5,8],int:['Integers','పూర్ణ సంఖ్యలు',6,8],pct:['Percentages','శాతాలు',6,8]};
const te=()=>document.documentElement.lang==='te',F=n=>n<0?'−'+F(-n):n.toLocaleString('en-IN',{maximumFractionDigits:3});
let R;const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const I=(a,b)=>a+Math.floor(R()*(b-a+1)),pick=a=>a[I(0,a.length-1)],gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const O=['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],TT=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const two=n=>n<20?O[n]:TT[Math.floor(n/10)]+(n%10?'-'+O[n%10]:'');
const nm=n=>{const p=[];for(const[v,w]of[[1e7,'crore'],[1e5,'lakh'],[1e3,'thousand'],[100,'hundred']]){const k=Math.floor(n/v);if(k){p.push(two(k)+' '+w);n%=v}}if(n)p.push((p.length?'and ':'')+two(n));const s=p.join(' ');return s[0].toUpperCase()+s.slice(1)};
const fr=(a,b)=>b===1?F(a):`<span class="fr"><i>${a}</i><i>${b}</i></span>`;
const fa=(a,b)=>{const g=gcd(a,b);a/=g;b/=g;if(b===1)return F(a);const w=Math.floor(a/b);return w?`${w} ${fr(a%b,b)}`:fr(a,b)};
const top=[0,10,99,999,9999,99999],low=[0,1,10,100,1000,10000];
const op={
 add:c=>{let a,b;if(c===1){a=I(2,14);b=I(1,20-a)}else{a=I(low[c],top[c]);b=I(low[c],top[c])}return[`${F(a)} + ${F(b)}`,F(a+b),a,b]},
 sub:c=>{let a=c===1?I(5,20):I(low[c]*2,top[c]),b=c===1?I(1,a-1):I(low[c],a-1);return[`${F(a)} − ${F(b)}`,F(a-b),a,b]},
 mul:c=>{const[a,b]=c===1?[I(1,5),I(1,5)]:c===2?[I(2,10),I(2,10)]:c===3?[I(12,99),I(2,9)]:c===4?[I(102,999),I(3,29)]:[I(1002,9999),I(12,99)];return[`${F(a)} × ${F(b)}`,F(a*b),a,b]},
 div:c=>{const d=c===2?I(2,5):c<5?I(2,9):I(11,45),k=c===2?I(2,10):c===3?I(11,24):c===4?I(24,140):I(101,420),r=c<4?0:I(0,d-1),n=d*k+r;return[`${F(n)} ÷ ${F(d)}`,r?`${F(k)}, remainder ${r}`:F(k),n,d]}};
const W={add:[['A library has {a} story books and {b} textbooks. How many books does it have altogether?'],['A farmer sold {a} mangoes on Monday and {b} on Tuesday. How many mangoes did he sell in the two days?'],['A shop had {a} pens. Then {b} more pens arrived. How many pens are in the shop now?'],['{a} people came to a fair in the morning and {b} in the evening. How many people came in all?']],
 sub:[['There were {a} tickets for a show and {b} were sold. How many tickets are left?'],['A tank had {a} litres of water. {b} litres were used. How much water is left?'],['A book fair had {a} visitors last year and {b} this year. How many fewer visitors came this year?'],['A mill had {a} bags of rice. It sent away {b} bags. How many bags remain?']],
 mul:[['One box holds {a} beads. How many beads are there in {b} boxes?'],['A carton has {a} buttons. How many buttons are there in {b} cartons?'],['A machine makes {a} bolts in an hour. How many bolts does it make in {b} hours?'],['Each packet has {a} seeds. How many seeds are there in {b} packets?']],
 div:[['{a} marigolds are shared equally among {b} garlands. How many flowers does each garland get?'],['{a} notebooks are packed equally into {b} cartons. How many notebooks go into each carton?'],['{a} students stand in {b} equal rows. How many students are in each row?'],['{a} chairs are placed equally in {b} rooms. How many chairs does each room get?']]};
const word=(k,c,i)=>{const q=op[k](c),r=/remainder/.test(q[1]);return[W[k][i%4][0].replace('{a}',F(q[2])).replace('{b}',F(q[3]))+(r?' How many are left over?':''),r?q[1].replace(', remainder',' and')+' left over':q[1]]};
const uniq=(f,n)=>{const s=new Set,o=[];let g=0;while(o.length<n&&g++<900){const q=f(o.length);if(!s.has(q[0])||g>700){s.add(q[0]);o.push(q)}}return o};
const pw=['ones','tens','hundreds','thousands','ten thousands','lakhs'];
const make=(c,t)=>{const N=(h,q,k)=>({h,q,k});
 if(t==='ns'){const m=c===1?99:top[c],l=c===1?11:low[c];const n=()=>I(l,m);
  return[N('Write the number name.',uniq(()=>{const x=n();return[F(x),nm(x)]},c>4?4:6),c>4?2:3),N('Write the number.',uniq(()=>{const x=n();return[nm(x),F(x)]},c>4?4:6),2),
  N('Write the place value of the underlined digit.',uniq(()=>{let x,s,i;do{x=n();s=String(x);i=I(0,s.length-1)}while(s[i]==='0');const L=s.length,f=F(x);let k=-1,o='';for(const ch of f){if(/\d/.test(ch))k++;o+=(/\d/.test(ch)&&k===i)?`<u>${ch}</u>`:ch}const v=+s[i]*10**(L-1-i);return[o,`${F(v)} (${s[i]} ${pw[L-1-i]})`]},6),3),
  N('Copy and put >, < or = in place of the circle.',uniq(()=>{const a=n(),b=I(0,4)?n():a;return[`${F(a)} ◯ ${F(b)}`,`${F(a)} ${a>b?'&gt;':a<b?'&lt;':'='} ${F(b)}`]},6),3),
  N('Write in order, smallest first.',uniq(()=>{const a=[];while(a.length<4){const x=n();if(!a.includes(x))a.push(x)}return[a.map(F).join('; '),[...a].sort((x,y)=>x-y).map(F).join('; ')]},4),2)]}
 if(W[t])return[N('Work these out.',uniq(()=>op[t](c),c>3?18:21),3),N('Read, think and solve.',uniq(i=>word(t,c,i),4),1)];
 if(t==='mix'){const d=Math.min(c,5),k=['add','sub','mul','div'];const br=()=>{const a=I(4,20),b=I(2,9),e=I(2,9);return pick([()=>[`${a} + ${b} × ${e}`,F(a+b*e)],()=>[`(${a} + ${b}) × ${e}`,F((a+b)*e)],()=>[`${b*e} ÷ ${e} + ${a}`,F(b+a)],()=>[`${b*e+a} − ${b} × ${e}`,F(a)]])()};
  return[N('Work these out.',uniq(i=>op[k[i%4]](d),c>4?12:16),4),...(c>4?[N('Use the correct order of operations.',uniq(br,8),4)]:[]),N('Read, think and solve.',uniq(i=>word(k[i%4],d,i),4),1)]}
 if(t==='frac'){const f=()=>{const q=I(3,c<6?10:12);return[I(1,q-1),q]};const like=()=>{const q=I(4,12),a=I(1,q-2),b=I(1,q-a);return I(0,1)?[`${fr(a,q)} + ${fr(b,q)}`,fa(a+b,q)]:[`${fr(a+b,q)} − ${fr(b,q)}`,fa(a,q)]};
  const un=()=>{let[a,b]=f(),[x,y]=f();if(b===y)y++;if(I(0,1)||a*y===x*b)return[`${fr(a,b)} + ${fr(x,y)}`,fa(a*y+x*b,b*y)];if(a*y<x*b)[a,b,x,y]=[x,y,a,b];return[`${fr(a,b)} − ${fr(x,y)}`,fa(a*y-x*b,b*y)]};
  const md=()=>{const[a,b]=f(),[x,y]=f();return I(0,1)?[`${fr(a,b)} × ${fr(x,y)}`,fa(a*x,b*y)]:[`${fr(a,b)} ÷ ${fr(x,y)}`,fa(a*y,b*x)]};
  const eq=()=>{const[a,b]=f(),k=I(2,6);return[fr(a*k,b*k),fa(a,b)]},of=()=>{const q=I(2,9),p=I(1,q-1),k=I(3,12);return[`${fr(p,q)} of ${q*k}`,F(p*k)]};
  return[N('Write in simplest form.',uniq(eq,8),4),N('Work these out. Give the answer in simplest form.',uniq(c<6?like:un,12),4),N(c<6?'Find the value.':'Multiply or divide.',uniq(c<6?of:md,12),4)]}
 if(t==='dec'){const p=c<6?100:1000,x=()=>I(101,9999)/p,r=v=>Math.round(v*1e6)/1e6;const as=()=>{let a=x(),b=x();if(I(0,1))return[`${a} + ${b}`,String(r(a+b))];if(a<b)[a,b]=[b,a];return[`${a} − ${b}`,String(r(a-b))]};
  return[N('Work these out.',uniq(as,12),3),N('Multiply or divide.',uniq(()=>{const a=I(11,999)/100,k=pick([10,100,1000]);return I(0,1)?[`${a} × ${k}`,String(r(a*k))]:[`${a} ÷ ${k===1000?10:k}`,String(r(a/(k===1000?10:k)))]},9),3),N('Multiply.',uniq(()=>{const a=I(11,999)/(c<6?10:100),b=c<7?I(2,9):I(11,49)/10;return[`${a} × ${b}`,String(r(a*b))]},9),3)]}
 if(t==='int'){const z=m=>I(1,m)*(I(0,1)?1:-1),s=n=>n<0?`(${F(n)})`:F(n);return[N('Add or subtract.',uniq(()=>{const a=z(c*8),b=z(c*8);return I(0,1)?[`${F(a)} + ${s(b)}`,F(a+b)]:[`${F(a)} − ${s(b)}`,F(a-b)]},15),3),N('Multiply or divide.',uniq(()=>{const a=z(12),b=z(12);return I(0,1)?[`${F(a)} × ${s(b)}`,F(a*b)]:[`${F(a*b)} ÷ ${s(b)}`,F(a)]},15),3),N('Write in order, smallest first.',uniq(()=>{const a=[];while(a.length<5){const x=z(30);if(!a.includes(x))a.push(x)}return[a.map(F).join('; '),[...a].sort((x,y)=>x-y).map(F).join('; ')]},4),2)]}
 return[N('Find the value.',uniq(()=>{const p=pick(c<7?[10,20,25,50,75]:[5,12,15,35,45,60,80]),n=I(2,40)*(c<7?20:100);return[`${p}% of ${F(n)}`,F(p*n/100)]},15),3),N('Write as a percentage.',uniq(()=>{const q=pick([2,4,5,10,20,25,50]),a=I(1,q-1);return[fr(a,q),F(a*100/q)+'%']},8),4),N('Read, think and solve.',uniq(i=>{const p=pick([10,20,25,40,60]),n=I(2,20)*20;return[[`A school has ${n} students. ${p}% of them walk to school. How many students walk?`,F(p*n/100)],[`An orchard has ${n} trees. ${p}% are mango trees. How many are not mango trees?`,F(n-p*n/100)],[`A student scored ${p*n/100} out of ${n}. What percentage is that?`,p+'%'],[`A tank holds ${n} litres. It is ${p}% full. How many litres are in it?`,F(p*n/100)]][i%4]},4),1)]};
const tk=Object.keys(T);
const topics=()=>{const c=+$('#ws-c').value,s=$('#ws-t'),v=s.value;s.replaceChildren(...tk.filter(k=>c>=T[k][2]&&c<=T[k][3]).map(k=>new Option(T[k][te()?1:0],k)));if([...s.options].some(o=>o.value===v))s.value=v};
const draw=()=>{const c=+$('#ws-c').value,t=$('#ws-t').value,n=Math.min(9999,Math.max(1,+$('#ws-n').value||1));R=rng(n*97+c*7+tk.indexOf(t)*131071);const S=make(c,t),id=`C${c}-${t.toUpperCase()}-${n}`;
 const body=k=>S.map((s,i)=>`<section><h4>${'ABCDE'[i]}. ${s.h}</h4><ol style="--k:${k&&s.k===1?2:s.k}">${s.q.map(q=>`<li>${k?q[1]:q[0]}</li>`).join('')}</ol></section>`).join('');
 const hd=x=>`<header><img src="img/esha-banner.png" width="760" height="240" alt="ESHA School of Knowledge"><div><b>Class ${c} Maths: ${T[t][0]}${x}</b><span>Sheet ${id}</span></div></header>`;
 host.innerHTML=`<article lang="en">${hd('')}<p>Write all answers in your notebook. Show your working.</p>${body(0)}</article><article lang="en" class="key"${$('#ws-k').checked?'':' hidden'}>${hd(', answers')}${body(1)}</article>`;
 const u='https://eshaschools.com/library?c='+c+'&t='+t+'&n='+n+'#worksheets';$('#ws-wa').href='https://wa.me/?text='+encodeURIComponent(`ESHA School of Knowledge\nClass ${c} Maths: ${T[t][0]}\nSheet ${id}\n${u}`)};
const q=new URLSearchParams(location.search);if(q.get('c')>=1&&q.get('c')<=8)$('#ws-c').value=String(+q.get('c'));topics();if(T[q.get('t')]&&[...$('#ws-t').options].some(o=>o.value===q.get('t')))$('#ws-t').value=q.get('t');$('#ws-n').value=+q.get('n')||I0();
function I0(){return 1+Math.floor(Math.random()*9999)}
$('#ws-c').addEventListener('change',()=>{topics();draw()});for(const i of['#ws-t','#ws-n','#ws-k'])$(i).addEventListener('change',draw);
$('#ws-new').addEventListener('click',()=>{$('#ws-n').value=I0();draw()});$('#ws-print')?.addEventListener('click',()=>print());
new MutationObserver(()=>{topics()}).observe(document.documentElement,{attributeFilter:['lang']});draw()}
}
