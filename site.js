{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};
const WA='916303575060';
let te=false;
const L=(en,t)=>te?t:en;

/* language */
const setLang=v=>{te=v;document.documentElement.lang=te?'te':'en';
 $$('[data-te]').forEach(e=>{e.dataset.en??=e.textContent;e.textContent=te?e.dataset.te:e.dataset.en});
 $$('.lang').forEach(b=>{b.textContent=te?'English':'తెలుగు';b.lang=te?'en':'te'});
 store.set('esha-lang',te?'te':'en');msg();days();cal();hw();today();quiz();table();hear();const i=$('#e-msg');if(i)i.textContent=''};

/* photos and films */
const dlg=$('#show'),tiles=$$('.tile');let cur=0;
let wl=null;const inw=()=>tiles.filter(t=>!t.hidden&&t.closest('.wall')===wl);
const open=i=>{$('#dprev').hidden=$('#dnext').hidden=false;const v=inw();cur=(i+v.length)%v.length;const t=v[cur],im=new Image();im.src=t.dataset.full||t.querySelector('img').src;im.alt=t.querySelector('img').alt;
 $('#stage').replaceChildren(im);$('#dt').textContent=t.querySelector('span').textContent;$('#dp').textContent=L(t.dataset.p,t.dataset.pt);
 const w=$('#dw');w.hidden=!t.dataset.v;const [vid,st]=t.dataset.v.split('|');w.href='https://www.youtube.com/watch?v='+vid+(st?'&t='+st+'s':'');w.onclick=e=>{if(!document.documentElement.dataset.live)return;e.preventDefault();const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+vid+'?autoplay=1&rel=0'+(st?'&start='+st:'');f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.title=$('#dt').textContent;f.referrerPolicy='strict-origin-when-cross-origin';$('#stage').replaceChildren(f)};
 if(!dlg.open)dlg.showModal()};
tiles.forEach(t=>t.addEventListener('click',()=>{wl=t.closest('.wall');open(inw().indexOf(t))}));
if(dlg){$('#dprev').addEventListener('click',()=>open(cur-1));$('#dnext').addEventListener('click',()=>open(cur+1));$('#dclose').addEventListener('click',()=>dlg.close());
 dlg.addEventListener('close',()=>$('#stage').replaceChildren());dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
 dlg.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')open(cur-1);if(e.key==='ArrowRight')open(cur+1)})}
$$('.filters button').forEach(b=>b.addEventListener('click',()=>{const s=b.closest('section');$$('.filters button',s).forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.tile',s).forEach(t=>t.hidden=!!b.dataset.f&&t.dataset.c!==b.dataset.f)}));

$$('.film').forEach(a=>a.addEventListener('click',e=>{if(!document.documentElement.dataset.live)return;e.preventDefault();$('#dt').textContent=a.querySelector('span').textContent;$('#dp').textContent='';$('#dw').hidden=false;$('#dw').href=a.href;$('#dw').onclick=null;$('#dprev').hidden=$('#dnext').hidden=true;const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+a.dataset.film+'?autoplay=1&rel=0';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.title=$('#dt').textContent;f.referrerPolicy='strict-origin-when-cross-origin';$('#stage').replaceChildren(f);dlg.showModal()}));

/* larger text, and question search */
const big=v=>{document.body.classList.toggle('big',v);$$('.sizer').forEach(b=>b.setAttribute('aria-pressed',v));store.set('esha-big',v?1:'')};
$$('.sizer').forEach(b=>b.addEventListener('click',()=>big(!document.body.classList.contains('big'))));
$('#faq-q')?.addEventListener('input',e=>{const q=e.target.value.trim().toLowerCase();let n=0;$$('#faq details').forEach(d=>{const h=[...d.querySelectorAll('[data-te]')].map(x=>(x.dataset.en||'')+x.dataset.te).join(' ').toLowerCase();d.hidden=q&&!q.split(/\s+/).every(w=>h.includes(w));if(!d.hidden)n++});$('#faq-none').hidden=n>0});

/* menu */
const bg=$('.burger'),mn=$('.menu');
const shut=()=>{mn.classList.remove('open');bg.setAttribute('aria-expanded',false)};
bg.addEventListener('click',()=>bg.setAttribute('aria-expanded',mn.classList.toggle('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){shut()}});

/* homework link for the chosen class */
const hw=()=>{const s=$('#hw-class');if(!s)return;const a=$('#hw-go'),n=s.selectedOptions[0].text;a.href='https://esha-school.github.io/'+s.value;a.textContent=L('Open '+n+' homework page',n+' హోంవర్క్ పేజీ తెరవండి');store.set('esha-class',s.value)};
if($('#hw-class')){const c=store.get('esha-class');if(c&&$(`#hw-class option[value="${CSS.escape(c)}"]`))$('#hw-class').value=c;$('#hw-class').addEventListener('change',hw)}

/* documents: show only what this family needs */
const docs=()=>{if(!$('#d-move'))return;$$('[data-need]').forEach(l=>l.hidden=!$('#'+l.dataset.need).checked)};
$$('#d-move,#d-nri').forEach(i=>i.addEventListener('change',docs));

/* admission enquiry becomes a WhatsApp message */
const msg=()=>{if(!$('#e-class'))return;const v=i=>$('#'+i).value.trim();
 const m=[L('Hello ESHA School of Knowledge,','నమస్కారం ESHA School of Knowledge,'),L('I would like to ask about admission.','అడ్మిషన్ గురించి తెలుసుకోవాలనుకుంటున్నాను.'),...($('#e-class').value?[L('Class: ','తరగతి: ')+$('#e-class').selectedOptions[0].text]:[])];
 if(v('e-name'))m.push(L('Parent: ','తల్లిదండ్రుల పేరు: ')+v('e-name'));
 if(v('e-child'))m.push(L('Student: ','విద్యార్థి పేరు: ')+v('e-child'));
 if(v('e-phone'))m.push(L('Phone: ','ఫోన్: ')+v('e-phone'));
 if(v('e-school'))m.push(L('Present school: ','ప్రస్తుత పాఠశాల: ')+v('e-school'));
 if($('#e-visit').checked){const d=v('e-day'),f=d&&new Date(d+'T00:00').toLocaleDateString(te?'te-IN':'en-IN',{weekday:'long',day:'numeric',month:'long'});m.push(f?L('I would like to visit the school on '+f+', '+$('#e-time').selectedOptions[0].text.toLowerCase()+'. Is that suitable?','పాఠశాలను చూడటానికి '+f+', '+$('#e-time').selectedOptions[0].text+' రావాలనుకుంటున్నాను. వీలవుతుందా?'):L('I would like to visit the school. Which day is suitable?','పాఠశాలను చూడటానికి రావాలనుకుంటున్నాను. ఏ రోజు వీలవుతుంది?'))}$('#visit-when').hidden=!$('#e-visit').checked;
 if(v('e-q'))m.push(L('Question: ','ప్రశ్న: ')+v('e-q'));
 const t=m.join('\n');$('#e-out').textContent=t;$('#e-send').href='https://wa.me/'+WA+'?text='+encodeURIComponent(t)};
$$('#enquiry input,#enquiry select,#enquiry textarea').forEach(i=>{i.addEventListener('input',msg);i.addEventListener('change',msg)});
$('#enquiry')?.addEventListener('submit',e=>e.preventDefault());

/* holidays: general holidays notified by the Telangana government for 2027 (G.O.Rt.No.1743).
   c:1 = date can still change (moon sighting) or is reported differently. Update this list each year. */
const D=[['2026-12-25','Christmas','క్రిస్మస్'],['2027-01-14','Bhogi','భోగి'],['2027-01-15','Sankranti','సంక్రాంతి'],['2027-01-26','Republic Day','గణతంత్ర దినోత్సవం'],['2027-03-06','Maha Shivaratri','మహా శివరాత్రి'],['2027-03-10','Ramzan (Eid-ul-Fitr)','రంజాన్',1],['2027-03-22','Holi','హోళీ',1],['2027-03-26','Good Friday','గుడ్ ఫ్రైడే'],['2027-04-05','Babu Jagjivan Ram Jayanti','బాబు జగ్జీవన్ రామ్ జయంతి'],['2027-04-07','Ugadi','ఉగాది'],['2027-04-14','Dr B. R. Ambedkar Jayanti','డా. బి.ఆర్. అంబేడ్కర్ జయంతి'],['2027-04-15','Sri Rama Navami','శ్రీరామ నవమి'],['2027-05-17','Bakrid (Eid-ul-Azha)','బక్రీద్',1],['2027-06-16','Muharram','మొహర్రం',1],['2027-08-02','Bonalu','బోనాలు'],['2027-08-15','Independence Day','స్వాతంత్ర్య దినోత్సవం'],['2027-08-26','Sri Krishna Ashtami','శ్రీకృష్ణాష్టమి'],['2027-09-04','Vinayaka Chavithi','వినాయక చవితి'],['2027-10-02','Gandhi Jayanti','గాంధీ జయంతి'],['2027-10-07','Saddula Bathukamma','సద్దుల బతుకమ్మ'],['2027-10-09','Vijaya Dashami','విజయ దశమి'],['2027-10-29','Deepavali','దీపావళి'],['2027-11-14','Kartika Purnima, Guru Nanak Jayanti','కార్తీక పౌర్ణమి, గురునానక్ జయంతి'],['2027-12-25','Christmas','క్రిస్మస్']];
let all=false;
const days=()=>{const u=$('#days');if(!u)return;const n=new Date(),t=new Date(n.getFullYear(),n.getMonth(),n.getDate());
 const r=D.map(([d,e,l,c])=>({x:new Date(d+'T00:00'),e,l,c})).filter(o=>o.x>=t);
 u.replaceChildren(...r.slice(0,all?99:7).map((o,i)=>{const li=document.createElement('li'),b=document.createElement('b'),s=document.createElement('span');b.textContent=L(o.e,o.l);s.textContent=o.x.toLocaleDateString(te?'te-IN':'en-IN',{weekday:'short',day:'numeric',month:'long',year:'numeric'})+(o.c?L(' (to be confirmed)',' (ఖరారు కావాలి)'):'');if(!i)li.className='next';li.append(b,s);return li}));
 const m=$('#days-more');m.hidden=r.length<8;m.textContent=all?L('Show fewer','తక్కువ చూపించు'):L('Show the whole year','సంవత్సరం మొత్తం చూపించు')};
$('#days-more')?.addEventListener('click',()=>{all=!all;days()});
/* academic calendar: the holidays above and the dates the school adds in the website manager */
let ck='';const KN={holiday:['Holiday','సెలవు'],exam:['Exam','పరీక్ష'],ptm:['Parent meeting','తల్లిదండ్రుల సమావేశం'],event:['Event','కార్యక్రమం']};
const calAll=()=>[...D.map(([d,e,l,c])=>({d,e,l,c,k:'holiday'})),...(window.ESHA_DATA?.calendar||[]).map(x=>({d:x.d,to:x.to,e:x.t,l:x.te||x.t,k:x.k||'event'}))].sort((a,b)=>a.d<b.d?-1:1);
const cal=()=>{const u=$('#cal');if(!u)return;const n=new Date(),t=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata'}).format(n),lo=te?'te-IN':'en-IN',mk=(g,x,c)=>{const e=document.createElement(g);if(x)e.textContent=x;if(c)e.className=c;return e};
 const r=calAll().filter(o=>(o.to||o.d)>=t&&(!ck||o.k===ck)),M=new Map();r.forEach(o=>{const k=o.d.slice(0,7);M.set(k,[...(M.get(k)||[]),o])});
 u.replaceChildren(...[...M].map(([m,L2])=>{const s=mk('section','','cm');s.append(mk('h2',new Date(m+'-01T00:00').toLocaleDateString(lo,{month:'long',year:'numeric'})));const ul=mk('ul','','list');L2.forEach(o=>{const li=mk('li','','cd'),a=new Date(o.d+'T00:00'),f={weekday:'short',day:'numeric',month:'short'};const w=mk('div');w.append(mk('b',L(o.e,o.l)),mk('span',a.toLocaleDateString(lo,f)+(o.to&&o.to!==o.d?' '+L('to','నుండి')+' '+new Date(o.to+'T00:00').toLocaleDateString(lo,f):'')+(o.c?L(' (to be confirmed)',' (ఖరారు కావాలి)'):'')));li.append(mk('span',a.toLocaleDateString('en-IN',{day:'numeric'}),'dn'),w,mk('span',L(...KN[o.k]),'ck '+o.k));ul.append(li)});s.append(ul);return s}));
 if(!r.length)u.append(mk('p',L('The school office has not added these dates yet. Call 63035 75060 to ask.','ఈ తేదీలు ఆఫీసు ఇంకా చేర్చలేదు. 63035 75060 కు కాల్ చేసి అడగండి.'),'lead'))};
$$('#cal-f button').forEach(b=>b.onclick=()=>{ck=b.dataset.k;$$('#cal-f button').forEach(x=>x.setAttribute('aria-pressed',x===b));cal()});
$('#cal-print')?.addEventListener('click',()=>print());
$('#cal-ics')?.addEventListener('click',()=>{const z=d=>d.replaceAll('-',''),nx=d=>{const x=new Date(d+'T00:00Z');x.setUTCDate(x.getUTCDate()+1);return x.toISOString().slice(0,10)},q=x=>x.replace(/([,;\\])/g,'\\$1');
 const t='BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//ESHA School//Academic calendar//EN\r\nX-WR-CALNAME:ESHA School\r\n'+calAll().map((o,i)=>`BEGIN:VEVENT\r\nUID:${o.d}-${i}@eshaschools.com\r\nDTSTAMP:20261228T000000Z\r\nDTSTART;VALUE=DATE:${z(o.d)}\r\nDTEND;VALUE=DATE:${z(nx(o.to||o.d))}\r\nSUMMARY:${q(o.e+(o.c?' (to be confirmed)':''))}\r\nEND:VEVENT\r\n`).join('')+'END:VCALENDAR\r\n';
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/calendar'}));a.download='esha-calendar.ics';a.click()});

/* call-back request: goes to the same admissions sheet as the old website's form */
const SHEET='https://script.google.com/macros/s/AKfycbxUA6gC0C7DPK94l9e-SrOHMVg_yXR4Ft6UGJ8eP89Vlc8ULPbtHvxdTdVBoNKq0mOC/exec';
const mark=(id,t)=>{const i=$('#'+id);let w=$('#'+id+'-w');if(!w){w=document.createElement('p');w.id=id+'-w';w.className='warn small';w.setAttribute('role','alert');i.after(w);i.setAttribute('aria-describedby',w.id)}w.textContent=t;t?i.setAttribute('aria-invalid','true'):i.removeAttribute('aria-invalid')};
const ist=()=>new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Kolkata'}));
/* job application becomes an email or a WhatsApp message */
const job=()=>{if(!$('#job-form'))return;const v=i=>$('#'+i).value.trim(),m=['Application to ESHA School of Knowledge',...[['j-post','Post or subject: '],['j-name','Name: '],['j-phone','Phone: '],['j-qual','Qualifications: '],['j-exp','Experience: ']].filter(x=>v(x[0])).map(x=>x[1]+v(x[0])),'My resume is attached.'].join('\n');$('#j-out').textContent=m;$('#j-mail').href='mailto:info@eshaschools.com?subject='+encodeURIComponent('Application'+(v('j-post')?': '+v('j-post'):''))+'&body='+encodeURIComponent(m);$('#j-wa').href='https://wa.me/'+WA+'?text='+encodeURIComponent(m)};
if($('#job-form')){$('#job-form').addEventListener('input',e=>{job();if(e.target.getAttribute('aria-invalid'))mark(e.target.id,'')});$('#job-form').addEventListener('submit',e=>e.preventDefault());job();
 for(const b of ['#j-mail','#j-wa'])$(b).addEventListener('click',e=>{const n={'j-post':$('#j-post').value.trim()?'':L('Write the post or your subject.','పోస్టు లేదా సబ్జెక్ట్ రాయండి.'),'j-name':$('#j-name').value.trim()?'':L('Please write your name.','మీ పేరు రాయండి.'),'j-phone':/^(91|0)?[6-9]\d{9}$/.test($('#j-phone').value.replace(/\D/g,''))?'':L('Please write a 10-digit mobile number.','10 అంకెల మొబైల్ నంబర్ రాయండి.')};for(const k in n)mark(k,n[k]);const x=Object.keys(n).find(k=>n[k]);if(x){e.preventDefault();$('#'+x).focus({preventScroll:true});$('#'+x).scrollIntoView({block:'center'})}})}
/* visits: from tomorrow, on school days only */
const iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const offDay=v=>{const d=new Date(v+'T00:00'),h=D.find(x=>x[0]===v);return d.getDay()===0?L('That is a Sunday. Please choose a school day.','అది ఆదివారం. పాఠశాల ఉన్న రోజును ఎంచుకోండి.'):h?L('The school is closed that day: '+h[1]+'.','ఆ రోజు పాఠశాలకు సెలవు: '+h[2]+'.'):v<$('#e-day').min?L('Please choose a day from tomorrow.','రేపటి నుండి ఒక రోజును ఎంచుకోండి.'):''};
if($('#e-day')){const n=ist();n.setDate(n.getDate()+1);$('#e-day').min=iso(n);$('#e-day').addEventListener('change',()=>{const i=$('#e-day'),w=i.value?offDay(i.value):'';if(w)i.value='';mark('e-day',w);msg()})}
$$('#e-class,#e-name,#e-child,#e-phone').forEach(i=>i.addEventListener('input',()=>mark(i.id,'')));
$('#e-call')?.addEventListener('click',async()=>{const b=$('#e-call'),o=$('#e-msg'),v=i=>$('#'+i).value.trim(),ph=v('e-phone').replace(/\D/g,'').replace(/^(91|0)(?=\d{10}$)/,'');
 const need={'e-class':v('e-class')?'':L('Please choose a class.','తరగతిని ఎంచుకోండి.'),'e-name':v('e-name')?'':L('Please write your name.','మీ పేరు రాయండి.'),'e-child':v('e-child')?'':L('Please write the student’s name.','విద్యార్థి పేరు రాయండి.'),'e-phone':/^[6-9]\d{9}$/.test(ph)?'':L('Please write a 10-digit mobile number.','10 అంకెల మొబైల్ నంబర్ రాయండి.')};
 for(const k in need)mark(k,need[k]);const miss=Object.keys(need).find(k=>need[k]);if(miss){o.textContent='';$('#'+miss).focus({preventScroll:true});$('#'+miss).scrollIntoView({block:'center'});return}
 if(!document.documentElement.dataset.live){o.textContent=L('In this preview nothing is sent. On the live website this goes to the admissions sheet.','ఈ ప్రివ్యూలో ఏదీ పంపబడదు. అసలు వెబ్‌సైట్‌లో ఇది అడ్మిషన్ల షీట్‌కు వెళ్తుంది.');return}
 const s=$('#e-class').value,f={action:'enquiry',studentName:v('e-child'),parentName:v('e-name'),phoneNumber:ph,grade:{nursery:'Nursery',lkg:'LKG',ukg:'UKG'}[s]||s.replace('class-','Class ')};
 f.message=['Please call back.',v('e-school')&&'Present school: '+v('e-school'),$('#e-visit').checked&&'Visit: '+(v('e-day')||'day not chosen')+' '+$('#e-time').value,v('e-q')].filter(Boolean).join(' | ');
 b.disabled=true;o.textContent=L('Sending…','పంపుతోంది…');
 /* the sheet can answer "error" inside a normal reply, so say "received" only when it says success */
 try{const r=await fetch(SHEET,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(f)}),x=await r.text();if(!r.ok||!/success/i.test(x)||/"result"\s*:\s*"error"/i.test(x))throw 0;o.textContent=L('Received. The office will call '+ph+'.','అందింది. ఆఫీసు '+ph+' కు కాల్ చేస్తుంది.')}
 catch{b.disabled=false;o.textContent=L('We could not confirm that it arrived. Please send it on WhatsApp or call 63035 75060.','చేరిందో లేదో తెలియలేదు. దయచేసి WhatsApp లో పంపండి లేదా 63035 75060 కు కాల్ చేయండి.')}});
$('#d-print')?.addEventListener('click',()=>print());

/* today, by the clock in India */
const loc=()=>te?'te-IN':'en-IN';
const today=()=>{if(!$('#td-now'))return;const n=ist(),m=n.getHours()*60+n.getMinutes(),t=new Date(n.getFullYear(),n.getMonth(),n.getDate());
 $('#td-now').textContent=n.toLocaleDateString(loc(),{weekday:'long',day:'numeric',month:'long'});$('#td-sess').textContent=n.toLocaleTimeString(loc(),{hour:'numeric',minute:'2-digit'})+L(' in Jagtial',' జగిత్యాలలో');
 const off=n.getDay()===0||D.some(d=>d[0]===iso(t));$('#td-hw').textContent=off?L('No school today','ఈ రోజు పాఠశాల లేదు'):m<510?L('Yesterday’s closes at 8:30 this morning','నిన్నటిది ఈ ఉదయం 8:30 కు ముగుస్తుంది'):L('Send today’s by 8:30 tomorrow morning','నేటిది రేపు ఉదయం 8:30 లోపు పంపండి');
 const h=D.map(d=>({x:new Date(d[0]+'T00:00'),e:d[1],l:d[2],c:d[3]})).find(o=>o.x>=t);if(h){const g=Math.round((h.x-t)/864e5);$('#td-hol').textContent=g?L('Next holiday','తర్వాతి సెలవు'):L('Holiday today','ఈ రోజు సెలవు');$('#td-holt').textContent=L(h.e,h.l)+(g?', '+h.x.toLocaleDateString(loc(),{day:'numeric',month:'long'})+(h.c?L(' (to be confirmed)',' (ఖరారు కావాలి)'):''):'')}
 const q=QS[qday()];$('#td-q').textContent=L(q[0],q[1])};

/* question of the day */
const QS=window.ESHA?.qs||[];let qo=0;
const qday=()=>{const n=ist();return Math.floor(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/864e5)%QS.length};
const quiz=()=>{if(!$('#qq'))return;const q=QS[(qday()+qo)%QS.length];$('#qq').textContent=L(q[0],q[1]);$('#qa').textContent=L(q[2],q[3])};
$('#q-show')?.addEventListener('click',()=>{$('#qa').hidden=false});
$('#q-next')?.addEventListener('click',()=>{qo++;$('#qa').hidden=true;quiz()});

const aq=()=>{$('#aq-go').href='https://wa.me/'+WA+'?text='+encodeURIComponent(L('A question for assembly, from '+$('#aq-c').selectedOptions[0].text+': ','అసెంబ్లీ కోసం ప్రశ్న, '+$('#aq-c').selectedOptions[0].text+': ')+$('#aq').value.trim())};
if($('#aq')){$('#aq').addEventListener('input',aq);$('#aq-c').addEventListener('change',aq);aq()}

/* tables practice */
let G=null;
const best=()=>{const b=+store.get('esha-t'+$('#t-n').value);$('#t-best').textContent=b?L('Your best for this table: '+b+' out of 10','ఈ ఎక్కంలో మీ ఉత్తమ ఫలితం: 10 కి '+b):''};
const ask=()=>{$('#t-prog').textContent=L('Question '+(G.i+1)+' of 10','ప్రశ్న '+(G.i+1)+' / 10');$('#t-q').textContent=G.n+' × '+G.o[G.i];G.v='';$('#t-in').textContent='\u00a0'};
const table=()=>{if(!$('#t-n'))return;const n=+$('#t-n').value;$('#t-list').innerHTML=[...Array(10)].map((_,i)=>`<li>${n} × ${i+1} = <b>${n*(i+1)}</b></li>`).join('');best();
 if(!G){$('#t-prog').textContent=L('Ready?','సిద్ధమా?');$('#t-q').textContent=n+' × ?';$('#t-pad').hidden=true;$('#t-in').hidden=true}else if(!G.done){$('#t-prog').textContent=L('Question '+(G.i+1)+' of 10','ప్రశ్న '+(G.i+1)+' / 10')}};
const press=k=>{if(!G||G.done||G.wait)return;if(k==='⌫')G.v=G.v.slice(0,-1);else if(k==='OK'){if(!G.v)return;const a=G.n*G.o[G.i],ok=+G.v===a;if(ok)G.s++;$('#t-fb').textContent=ok?L('Correct!','సరైన జవాబు!'):G.n+' × '+G.o[G.i]+' = '+a;$('#t-fb').className=ok?'ok':'no';G.wait=true;
  setTimeout(()=>{G.wait=false;G.i++;$('#t-fb').textContent='';if(G.i<10)return ask();G.done=true;$('#t-pad').hidden=true;$('#t-in').hidden=true;$('#t-list').hidden=false;$('#t-prog').textContent=L('Finished','పూర్తయింది');$('#t-q').textContent=G.s+' / 10';$('#t-fb').className=G.s>7?'ok':'no';$('#t-fb').textContent=G.s===10?L('Every one right.','అన్నీ సరైనవే.'):G.s>7?L('Very good. Try for ten.','చాలా బాగుంది. పదికి పది ప్రయత్నించండి.'):L('Read the table aloud once more, then try again.','ఎక్కాన్ని మరోసారి పైకి చదివి మళ్లీ ప్రయత్నించండి.');$('#t-go').hidden=false;const k='esha-t'+G.n;if(G.s>(+store.get(k)||0))store.set(k,G.s);best()},ok?650:1700);return}
 else if(G.v.length<3)G.v+=k;$('#t-in').textContent=G.v||'\u00a0'};
if($('#t-n')){$('#t-pad').innerHTML=['1','2','3','4','5','6','7','8','9','⌫','0','OK'].map(k=>`<button type="button" data-k="${k}"${k==='⌫'?' aria-label="Delete"':''}>${k}</button>`).join('');
 $('#t-pad').addEventListener('click',e=>{const k=e.target.closest('button')?.dataset.k;if(k)press(k)});
 $('#t-n').addEventListener('change',()=>{G=null;$('#t-go').hidden=false;$('#t-list').hidden=false;$('#t-fb').textContent='';table()});
 $('#t-go').addEventListener('click',()=>{const o=[...Array(10)].map((_,i)=>i+1);for(let i=9;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]]}G={n:+$('#t-n').value,o,i:0,s:0,v:''};$('#t-go').hidden=true;$('#t-pad').hidden=false;$('#t-in').hidden=false;$('#t-list').hidden=true;$('#t-fb').textContent='';ask()});
 document.addEventListener('keydown',e=>{if(!G||G.done||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||!$('#t-pad').offsetParent)return;if(/^\d$/.test(e.key))press(e.key);else if(e.key==='Backspace')press('⌫');else if(e.key==='Enter'){e.preventDefault();press('OK')}})}

/* search the whole website */
const fd=$('#finder');
const find=()=>{const q=$('#f-q').value.trim().toLowerCase(),I=window.ESHA?.find||[];const r=q?I.filter(x=>q.split(/\s+/).every(w=>(x[0]+' '+x[1]+' '+x[2]).toLowerCase().includes(w))):I.slice(0,6);
 const u=$('#f-out');u.replaceChildren(...r.slice(0,8).map(x=>{const li=document.createElement('li'),a=document.createElement('a');a.href=x[3];a.textContent=L(x[0],x[1]);a.addEventListener('click',()=>fd.close());li.append(a);return li}));
 if(!r.length){const li=document.createElement('li');li.textContent=L('Nothing found. Call the school on 63035 75060.','ఏదీ దొరకలేదు. పాఠశాలకు 63035 75060 కు కాల్ చేయండి.');u.append(li)}};
$$('.find').forEach(b=>b.addEventListener('click',()=>{shut();$('#f-q').value='';find();fd.showModal();$('#f-q').focus()}));
$('#f-q').addEventListener('input',find);$('#f-q').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('#f-out a')?.click()}});
$('#f-close').addEventListener('click',()=>fd.close());fd.addEventListener('click',e=>{if(e.target===fd)fd.close()});

/* read the page aloud, only where the device has a voice for the language */
const SS=window.speechSynthesis;
const hear=()=>{if(!SS)return;SS.cancel();const vo=SS.getVoices().find(v=>v.lang.replace('_','-').toLowerCase().startsWith(te?'te':'en'));$$('.listen').forEach(b=>{b.hidden=!vo;b.textContent=L('Listen to this page','ఈ పేజీ వినండి')})};
if(SS){SS.addEventListener?.('voiceschanged',hear);$$('.listen').forEach(b=>b.addEventListener('click',()=>{if(SS.speaking){hear();return}
 const l=te?'te':'en',all=SS.getVoices().filter(v=>v.lang.replace('_','-').toLowerCase().startsWith(l)),vo=all.find(v=>/IN$/i.test(v.lang))||all[0],r=b.closest('.view')||$('main');
 const T=[...r.querySelectorAll('h1,h2,h3,p,dt,dd,summary')].filter(e=>e.offsetParent&&!e.closest('form,.panel,.qcard')).map(e=>e.textContent.trim()).filter(Boolean);
 b.textContent=L('Stop reading','చదవడం ఆపు');T.forEach((x,i)=>{const u=new SpeechSynthesisUtterance(x);u.voice=vo;u.lang=vo.lang;u.rate=.92;if(i===T.length-1)u.onend=hear;SS.speak(u)})}));
 addEventListener('hashchange',hear);addEventListener('pagehide',()=>SS.cancel())}
setInterval(today,3e4);
if(document.documentElement.dataset.live&&'serviceWorker' in navigator&&isSecureContext)navigator.serviceWorker.register('sw.js').catch(()=>{});

$$('.lang').forEach(b=>b.addEventListener('click',()=>setLang(!te)));

/* single-file preview: pages are views chosen by the address hash */
const views=$$('.view');
if(views.length>1){const go=()=>{const h=location.hash.slice(1)||'home';let v=$('#v-'+CSS.escape(h)),t=null;
  if(!v){t=document.getElementById(h);v=t?.closest('.view')||$('#v-home')}
  views.forEach(x=>x.hidden=x!==v);const id=v.id.slice(2);
  $$('.menu a').forEach(a=>a.getAttribute('href')==='#'+id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  shut();if(t)t.scrollIntoView();else scrollTo(0,0)};
 addEventListener('hashchange',go);go()}
docs();big(!!store.get('esha-big'));setLang(store.get('esha-lang')==='te');
}
