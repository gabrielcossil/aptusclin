/* Vitalis — núcleo: estado, utilitários, gráficos, login, onboarding, shell */
(()=>{
const VT=window.VT={V:{},A:{},after:{}};
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const brl=v=>'R$ '+(+v).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
const kbrl=v=>v>=1000?'R$ '+(v/1000).toLocaleString('pt-BR',{maximumFractionDigits:1})+'k':'R$ '+v;
const p2=n=>String(n).padStart(2,'0'),ymd=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const pd=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)},add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const dm=s=>{const d=pd(s);return p2(d.getDate())+'/'+p2(d.getMonth()+1)};
const MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'],SEM=['dom','seg','ter','qua','qui','sex','sáb'];
const TODAY=ymd(new Date(2026,11,12));const uid=()=>Math.random().toString(36).slice(2,8);
Object.assign(VT,{$,esc,brl,kbrl,p2,ymd,pd,add,dm,MES,SEM,TODAY,uid});

/* ícones */
const ic=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
VT.I={dash:ic('<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>'),
cal:ic('<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'),pac:ic('<path d="M4 4h6l2 2h8v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/>'),
atd:ic('<path d="M9 12h6M12 9v6"/><rect x="3" y="3" width="18" height="18" rx="4"/>'),plan:ic('<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>'),
tooth:ic('<path d="M7 3c-3 0-4 3-3 7l2 9c.5 2 2.5 2 3 0l1-5h4l1 5c.5 2 2.5 2 3 0l2-9c1-4 0-7-3-7-2 0-3 1-5 1S9 3 7 3z"/>'),
face:ic('<circle cx="12" cy="11" r="8"/><path d="M9 10h.01M15 10h.01M9.5 14.5c1.5 1.3 3.5 1.3 5 0"/>'),doc:ic('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 15l2 2 4-4"/>'),
chat:ic('<path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z"/>'),fin:ic('<path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>'),
box:ic('<path d="M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8"/>'),cfg:ic('<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>'),
plus:ic('<path d="M12 5v14M5 12h14"/>'),home:ic('<path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>'),form:ic('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>'),
user:ic('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>'),bell:ic('<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4"/>'),
left:ic('<path d="M15 18l-6-6 6-6"/>'),right:ic('<path d="M9 18l6-6-6-6"/>'),x:ic('<path d="M18 6L6 18M6 6l12 12"/>'),truck:ic('<path d="M1 3h15v13H1zM16 8h4l3 3v5h-7"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>'),
spark:ic('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>'),drop:ic('<path d="M12 2s7 7.5 7 13a7 7 0 0 1-14 0c0-5.5 7-13 7-13z"/>'),
thread:ic('<path d="M4 20c4-4 4-12 8-16M12 4c4 4 4 12 8 16"/>'),body:ic('<circle cx="12" cy="4" r="2"/><path d="M8 22l1-9-3-5h12l-3 5 1 9"/>'),sun:ic('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>'),
brace:ic('<path d="M4 9h16M4 15h16"/><rect x="6" y="6" width="3" height="6" rx="1"/><rect x="15" y="12" width="3" height="6" rx="1"/>'),screw:ic('<path d="M9 2h6v4H9zM10 6v14l2 2 2-2V6M10 10h4M10 14h4"/>'),
out:ic('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>'),phone:ic('<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>')};

/* áreas de planejamento por especialidade */
VT.AREAS=[
{id:'odontograma',n:'Odontograma',sp:'dent',i:'tooth',d:'Extrações, implantes, restaurações e canais por dente'},
{id:'facial',n:'Toxina e preenchimento',sp:'both',i:'face',d:'Mapa facial com pontos, produtos e unidades'},
{id:'implante',n:'Implantes',sp:'dent',i:'screw',d:'Etapas cirúrgicas e protéticas',st:[['Planejamento e tomografia',0],['Cirurgia de instalação',7],['Reabertura',97],['Coroa definitiva',127]]},
{id:'ortodontia',n:'Ortodontia',sp:'dent',i:'brace',d:'Instalação e manutenções mensais',ses:12,int:30,proc:'Manutenção ortodôntica'},
{id:'clareamento',n:'Clareamento',sp:'dent',i:'sun',d:'Sessões de consultório e caseiro',ses:3,int:7,proc:'Clareamento de consultório'},
{id:'bioestimulador',n:'Bioestimuladores',sp:'est',i:'drop',d:'Sessões de colágeno com intervalos',ses:3,int:30,proc:'Bioestimulador de colágeno'},
{id:'fios',n:'Fios de PDO',sp:'est',i:'thread',d:'Vetores de sustentação e retorno',ses:2,int:30,proc:'Fios de sustentação'},
{id:'skin',n:'Peeling e skinbooster',sp:'est',i:'spark',d:'Protocolos de pele por sessão',ses:4,int:15,proc:'Peeling químico'},
{id:'corporal',n:'Corporal',sp:'est',i:'body',d:'Pacotes de sessões corporais',ses:10,int:7,proc:'Radiofrequência corporal'}];
VT.areas=()=>{const s=VT.S.clinic.spec;return VT.AREAS.filter(a=>s=='both'||a.sp==s||(a.sp=='both'&&s!='fisio'))};

/* dados de demonstração */
function seed(){
const C=['#5b4fe0','#2f7de1','#d97706','#12a36b','#e5484d','#a855f7','#0ea5e9','#db2777','#65a30d','#f59e0b'];
const N=[['Mariana Costa','1992-03-14',['VIP','Harmonização']],['João Pedro Silva','1985-08-02',['Implante','Retorno']],['Luana Ferreira','1998-12-15',['Harmonização','Novo']],['Ricardo Gomes','1968-05-20',['Prótese']],['Beatriz Nunes','2001-12-17',['Clareamento']],['Carlos Eduardo','1980-01-09',['Inadimplente']],['Fernanda Rocha','1988-07-30',['Bioestimulador','VIP']],['Paulo Henrique','1963-10-11',['Implante']],['Amanda Lopes','1995-02-26',['Ortodontia']],['Gabriel Souza','1990-09-03',['Novo']]];
const pats=N.map((x,i)=>({id:'p'+i,n:x[0],nasc:x[1],tags:x[2],c:C[i],cpf:`${100+i*37}.${400+i*11}.${700+i*5}-${p2(i*7%100)}`,tel:`(61) 9${8100+i*187}-${p2(10+i*7)}${p2(i*3)}`,email:x[0].split(' ')[0].toLowerCase()+'@email.com',end:['SQS 308, Asa Sul','Rua 12, Águas Claras','QI 5, Lago Sul','QNM 20, Ceilândia','SHIN QI 3, Lago Norte'][i%5]+', Brasília-DF',since:'2025-'+p2(1+i)+'-10',alergia:i==0?'Dipirona':i==3?'Penicilina':'',
anam:{anticoag:i==7,gestante:false,diabetes:i==3,hipertensao:i==7,fumante:i==1,obs:i==0?'Toxina anterior em 06/2026, boa resposta.':''},
atend:[{d:'2026-11-'+p2(10+i),prof:i%2?'Dr. Bruno Lima':'Dra. Ana Ribeiro',proc:['Avaliação','Toxina botulínica','Implante 36 · etapa 1','Profilaxia','Clareamento','Canal 26','Bioestimulador','Implante · planejamento','Manutenção ortodôntica','Avaliação'][i],v:[0,1320,900,250,800,1100,1800,400,280,0][i],nota:'Procedimento realizado sem intercorrências.'}]}));
const ev=[],E=(d,s,e,t,cal,p,ty='consulta')=>ev.push({id:uid(),date:ymd(add(pd(TODAY),d)),s,e,t,cal,p,ty});
E(2,'08:00','09:00','Retorno toxina · Mariana','ana','p0');E(2,'10:00','11:30','Implante 36 · João Pedro','bruno','p1');E(2,'14:00','15:00','Avaliação · Gabriel','ana','p9');
E(3,'09:00','10:00','Preenchimento labial · Luana','ana','p2');E(3,'11:00','12:00','Prótese · Ricardo','bruno','p3');E(3,'15:00','16:30','Reunião de equipe','ana',null,'evento');
E(4,'08:30','09:30','Clareamento · Beatriz','bruno','p4');E(4,'13:00','14:00','Canal 26 · Carlos','bruno','p5');E(4,'16:00','17:00','Bioestimulador · Fernanda','ana','p6');
E(5,'09:00','11:00','Cirurgia · Paulo','bruno','p7');E(5,'14:30','15:00','Manutenção orto · Amanda','bruno','p8');E(6,'10:00','11:00','Skinbooster · Mariana','ana','p0');
E(0,'09:00','10:00','Avaliação · Amanda','ana','p8');E(-1,'10:00','11:00','Toxina · Fernanda','ana','p6');E(-1,'14:00','15:00','Profilaxia · Ricardo','bruno','p3');
E(9,'09:00','10:00','Retorno · Luana','ana','p2');E(10,'10:00','12:00','Implante · Paulo','bruno','p7');E(16,'09:00','10:00','Manutenção orto · Amanda','bruno','p8');E(-5,'09:00','10:00','Avaliação · João','bruno','p1');
ev.push({id:uid(),date:ymd(add(pd(TODAY),2)),t:'Ligar para fornecedor de toxina',cal:'rec',ty:'lembrete',all:1});
ev.push({id:uid(),date:ymd(add(pd(TODAY),4)),t:'Aniversário · Beatriz Nunes',cal:'rec',ty:'lembrete',all:1});
ev.push({id:uid(),date:ymd(add(pd(TODAY),6)),t:'Validade: anestésico lote AN0391',cal:'est',ty:'lembrete',all:1});
ev.push({id:uid(),date:ymd(add(pd(TODAY),3)),t:'Entrega prevista: Dental Sul',cal:'est',ty:'lembrete',all:1});
return {logged:false,setup:false,ob:0,mode:'admin',theme:'system',clinic:{name:'Aptus Clin',user:'Ana Ribeiro',city:'Brasília-DF',wa:'(61) 99999-0000',spec:'both',color:'#5b4fe0',mods:{conv:1,est:1,fin:1,ter:1,papp:1}},
tags:[{n:'VIP',c:'#d97706'},{n:'Harmonização',c:'#db2777'},{n:'Implante',c:'#2f7de1'},{n:'Retorno',c:'#12a36b'},{n:'Novo',c:'#5b4fe0'},{n:'Inadimplente',c:'#e5484d'},{n:'Clareamento',c:'#0ea5e9'},{n:'Bioestimulador',c:'#a855f7'},{n:'Ortodontia',c:'#65a30d'},{n:'Prótese',c:'#78716c'}],
pats,ev,cals:{ana:{n:'Dra. Ana Ribeiro',c:'#5b4fe0',on:1},bruno:{n:'Dr. Bruno Lima',c:'#0ea5e9',on:1},rec:{n:'Lembretes',c:'#d97706',on:1},est:{n:'Estoque e validades',c:'#e5484d',on:1}},
stock:[{id:'s1',n:'Toxina botulínica',m:'Tox A · 100U',cat:'tox',u:'U',qty:200,min:300,per:100,lote:'TX2291',val:'2027-03-30',sup:'f1',auto:1,c:'#5b4fe0',pr:750},
{id:'s2',n:'Ácido hialurônico Lips',m:'Lábios · 1 ml',cat:'ah',u:'ml',qty:6,min:4,lote:'AH8812',val:'2027-05-10',sup:'f2',auto:1,c:'#db2777',pr:620},
{id:'s3',n:'Ácido hialurônico Volume',m:'Malar e mento · 1 ml',cat:'ah',u:'ml',qty:4,min:3,lote:'AV1120',val:'2027-06-02',sup:'f2',auto:1,c:'#2f7de1',pr:690},
{id:'s4',n:'Ácido hialurônico Fine',m:'Olheiras e linhas · 1 ml',cat:'ah',u:'ml',qty:0,min:2,lote:'AF0091',val:'2027-02-18',sup:'f2',auto:0,c:'#0ea5e9',pr:640},
{id:'s5',n:'Ácido hialurônico Structure',m:'Mandíbula · 2 ml',cat:'ah',u:'ml',qty:8,min:4,lote:'AS7712',val:'2027-08-01',sup:'f2',auto:1,c:'#12a36b',pr:1180},
{id:'s6',n:'Bioestimulador CaHA',m:'Hidroxiapatita · 1,5 ml',cat:'bio',u:'fr',qty:3,min:2,lote:'BC3302',val:'2027-04-15',sup:'f2',auto:1,c:'#a855f7',pr:980},
{id:'s7',n:'Anestésico lidocaína 2%',m:'Tubete 1,8 ml',cat:'anest',u:'tb',qty:18,min:40,lote:'AN0391',val:'2026-12-18',sup:'f1',auto:1,c:'#64748b',pr:3.2},
{id:'s8',n:'Implante cônico 4.0×10',m:'Cone Morse',cat:'impl',u:'un',qty:6,min:4,lote:'IM5520',val:'2029-01-01',sup:'f3',auto:1,c:'#78716c',pr:420},
{id:'s9',n:'Luvas nitrílicas M',m:'Caixa com 100',cat:'desc',u:'cx',qty:3,min:8,lote:'—',val:'',sup:'f1',auto:1,c:'#0d9488',pr:38}],
sups:[{id:'f1',n:'Dental Sul Distribuidora',ct:'Patrícia',wa:'(61) 3333-1020',em:'pedidos@dentalsul.com.br',pz:2},{id:'f2',n:'EstetiMed Brasil',ct:'Rodrigo',wa:'(11) 4002-8922',em:'vendas@estetimed.com.br',pz:3},{id:'f3',n:'ImplantCenter',ct:'Marcos',wa:'(31) 3555-0101',em:'comercial@implantcenter.com.br',pz:5}],
orders:[{id:'PC-0142',sup:'f1',it:[['s1',3],['s7',50]],st:'Enviado',d:'2026-12-10',auto:1}],
fin:[{id:uid(),d:'2026-12-10',desc:'João Pedro · Implante (2/6)',cat:'Procedimentos',t:'r',v:663,st:'pago'},{id:uid(),d:'2026-12-12',desc:'Luana Ferreira · Preenchimento',cat:'Procedimentos',t:'r',v:1400,st:'aberto'},
{id:uid(),d:'2026-12-05',desc:'Carlos Eduardo · Canal (2/3)',cat:'Procedimentos',t:'r',v:450,st:'atrasado'},{id:uid(),d:'2026-12-15',desc:'Mariana Costa · Toxina',cat:'Procedimentos',t:'r',v:1320,st:'aberto'},
{id:uid(),d:'2026-12-20',desc:'Fernanda Rocha · Bioestimulador (2/3)',cat:'Procedimentos',t:'r',v:1800,st:'aberto'},{id:uid(),d:'2026-12-15',desc:'Dental Sul · pedido PC-0142',cat:'Insumos',t:'p',v:2410,st:'aberto'},
{id:uid(),d:'2026-12-10',desc:'Aluguel da sala',cat:'Estrutura',t:'p',v:6500,st:'pago'},{id:uid(),d:'2026-12-05',desc:'Comissões novembro',cat:'Equipe',t:'p',v:9200,st:'pago'},{id:uid(),d:'2026-12-18',desc:'Marketing digital',cat:'Marketing',t:'p',v:1800,st:'aberto'},{id:uid(),d:'2026-12-28',desc:'Contador',cat:'Serviços',t:'p',v:900,st:'aberto'}],
mrec:[52,58,61,57,66,70,68,74,79,77,82,84.3],mdes:[34,36,35,37,38,40,39,41,42,41,43,41.9],
teeth:{18:{c:'ext',s:'A realizar'},28:{c:'ext',s:'A realizar'},36:{c:'imp',s:'A realizar'},26:{c:'can',s:'Realizado'},14:{c:'res',s:'Pré-existente'}},
pts:[{x:50,y:22,r:'Frontal',s:'s1',q:12},{x:42,y:31,r:'Glabela',s:'s1',q:8},{x:58,y:31,r:'Glabela',s:'s1',q:8},{x:27,y:41,r:'Periorbital',s:'s1',q:6},{x:73,y:41,r:'Periorbital',s:'s1',q:6},{x:50,y:72.5,r:'Lábios',s:'s2',q:1}],
docs:[{id:'VT-48A2',t:'tox',p:'p0',s:'Assinado',d:'2026-12-10'},{id:'VT-48A7',t:'ext',p:'p1',s:'Aguardando paciente',d:'2026-12-11'},{id:'VT-48B1',t:'img',p:'p2',s:'Link enviado',d:'2026-12-11'}],
atend:[],plans:[],pTab:'home',pForm:0}}
VT.seed=seed;
try{VT.S=JSON.parse(localStorage.getItem('aptusclin5')||localStorage.getItem('vitalis5'))||seed()}catch{VT.S=seed()}
VT.save=()=>{try{localStorage.setItem('aptusclin5',JSON.stringify(VT.S))}catch{}};
VT.pat=id=>VT.S.pats.find(p=>p.id==id)||{n:'—',tags:[],c:'#999'};VT.sk=id=>VT.S.stock.find(s=>s.id==id);
VT.tagc=n=>(VT.S.tags.find(t=>t.n==n)||{c:'#888'}).c;
VT.tagh=(n,x)=>`<span class="tag" style="color:${VT.tagc(n)};background:color-mix(in srgb,${VT.tagc(n)} 12%,transparent);border-color:transparent">${esc(n)}${x?`<button data-a="untag" data-t="${esc(n)}" aria-label="Remover tag">×</button>`:''}</span>`;
VT.ini=n=>n.replace(/^(Dra?\.)\s/,'').split(' ').map(x=>x[0]).slice(0,2).join('');
VT.age=s=>{const d=pd(s);let a=2026-d.getFullYear();if(11<d.getMonth()||(11==d.getMonth()&&12<d.getDate()))a--;return a};

/* toast e modal */
VT.toast=m=>{const d=document.createElement('div');d.textContent=String(m).replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]\uFE0F?\s?/gu,'');const t=$('#toast');t.append(d);while(t.children.length>3)t.firstChild.remove();setTimeout(()=>d.remove(),2600)};
VT.modal=(h,wide)=>{$('#mc').innerHTML=h;$('#modal').classList.toggle('wide',!!wide);$('#modal').classList.add('open');const f=$('#mc input,#mc select,#mc textarea');if(f&&matchMedia('(min-width:900px)').matches)f.focus()};
VT.close=()=>$('#modal').classList.remove('open');
VT.mh=(t,sub='')=>`<div class="row sp" style="margin-bottom:6px"><h3>${t}</h3><button class="ib" data-a="close" aria-label="Fechar">${VT.I.x}</button></div>${sub?`<p class="mut" style="margin:0 0 6px">${sub}</p>`:''}`;
VT.val=id=>($('#'+id)||{}).value||'';

/* assinatura */
VT.pad=cb=>{const c=$('#pad'),x=c.getContext('2d'),r=devicePixelRatio||1;c.width=c.clientWidth*r;c.height=c.clientHeight*r;x.scale(r,r);x.lineWidth=2.2;x.lineCap='round';x.strokeStyle='#1c1c22';let d=0,u=0;
const P=e=>{const b=c.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
c.onpointerdown=e=>{d=1;u=1;c.setPointerCapture(e.pointerId);x.beginPath();x.moveTo(...P(e))};c.onpointermove=e=>{if(d){x.lineTo(...P(e));x.stroke()}};c.onpointerup=()=>d=0;
$('#pc').onclick=()=>{x.clearRect(0,0,c.width,c.height);u=0};$('#pok').onclick=()=>{if(u)cb(c.toDataURL());else VT.toast('Faça a assinatura no quadro')}};
VT.sigBox=(t,s)=>`${VT.mh(t,s)}<canvas class="pad" id="pad"></canvas><div class="row sp" style="margin-top:12px"><button class="btn g" id="pc">Limpar</button><button class="btn" id="pok">Confirmar assinatura</button></div>`;

/* gráficos */
const nice=m=>{const p=10**Math.floor(Math.log10(m||1));return Math.ceil(m/p/ (m/p>5?2:1))*p*(m/p>5?2:1)};
VT.line=(S,L,{h=210,fmt=v=>v,area=1}={})=>{const W=640,l=46,b=24,t=10,mx=nice(Math.max(...S.flatMap(s=>s.v))*1.08),X=i=>l+i*(W-l-10)/(L.length-1),Y=v=>t+(h-t-b)*(1-v/mx);
let g='';for(let k=0;k<=4;k++){const v=mx*k/4;g+=`<line x1="${l}" x2="${W-10}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--ln)"/><text x="${l-8}" y="${Y(v)+4}" text-anchor="end">${fmt(v)}</text>`}
L.forEach((x,i)=>{if(L.length<=12||i%2==0)g+=`<text x="${X(i)}" y="${h-6}" text-anchor="middle">${x}</text>`});
S.forEach((s,j)=>{const d=s.v.map((v,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1)).join('');const id='g'+uid();
if(area&&!j)g+=`<defs><linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${s.c}" stop-opacity=".22"/><stop offset="1" stop-color="${s.c}" stop-opacity="0"/></linearGradient></defs><path d="${d}L${X(s.v.length-1)} ${Y(0)}L${X(0)} ${Y(0)}Z" fill="url(#${id})"/>`;
g+=`<path d="${d}" fill="none" stroke="${s.c}" stroke-width="2.4" ${s.dash?'stroke-dasharray="5 5"':''} stroke-linejoin="round"/>`;const li=s.v.length-1;g+=`<circle cx="${X(li)}" cy="${Y(s.v[li])}" r="4.5" fill="${s.c}" stroke="var(--card)" stroke-width="2"/>`});
return `<div class="chart"><svg viewBox="0 0 ${W} ${h}">${g}</svg>${S.length>1?`<div class="leg">${S.map(s=>`<span><i style="background:${s.c}"></i>${s.n}</span>`).join('')}</div>`:''}</div>`};
VT.bars=(S,L,{h=210,fmt=v=>v}={})=>{const W=640,l=46,b=24,t=10,mx=nice(Math.max(...S.flatMap(s=>s.v))*1.08),gw=(W-l-10)/L.length,bw=Math.min(22,gw*.7/S.length),Y=v=>t+(h-t-b)*(1-v/mx);let g='';
for(let k=0;k<=4;k++){const v=mx*k/4;g+=`<line x1="${l}" x2="${W-10}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--ln)"/><text x="${l-8}" y="${Y(v)+4}" text-anchor="end">${fmt(v)}</text>`}
L.forEach((x,i)=>{const cx=l+gw*i+gw/2;g+=`<text x="${cx}" y="${h-6}" text-anchor="middle">${x}</text>`;S.forEach((s,j)=>{const v=s.v[i],xx=cx-S.length*bw/2+j*bw+1;g+=`<rect x="${xx}" y="${Y(v)}" width="${bw-2}" height="${Y(0)-Y(v)}" rx="4" fill="${s.hl&&i==L.length-1?s.hl:s.c}"><title>${s.n||''} ${x}: ${fmt(v)}</title></rect>`})});
return `<div class="chart"><svg viewBox="0 0 ${W} ${h}">${g}</svg>${S.length>1?`<div class="leg">${S.map(s=>`<span><i style="background:${s.c}"></i>${s.n}</span>`).join('')}</div>`:''}</div>`};
VT.donut=(D,center='',fmt=v=>v)=>{const T=D.reduce((a,d)=>a+d.v,0);let a=-Math.PI/2,g='';D.forEach(d=>{const s=d.v/T*Math.PI*2,x1=60+48*Math.cos(a),y1=60+48*Math.sin(a);a+=s;const x2=60+48*Math.cos(a),y2=60+48*Math.sin(a);g+=`<path d="M${x1} ${y1}A48 48 0 ${s>Math.PI?1:0} 1 ${x2} ${y2}" fill="none" stroke="${d.c}" stroke-width="16"><title>${d.n}</title></path>`});
return `<div class="donut"><svg viewBox="0 0 120 120">${g}<text x="60" y="58" text-anchor="middle" style="font:700 15px Inter;fill:var(--ink)">${center}</text><text x="60" y="74" text-anchor="middle" style="font-size:9px;fill:var(--mut)">total</text></svg><div style="flex:1;min-width:150px">${D.map(d=>`<div class="row sp" style="padding:5px 0;font-size:13.5px"><span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:${d.c};margin-right:7px"></i>${d.n}</span><b>${fmt(d.v)} <span class="mut">${Math.round(d.v/T*100)}%</span></b></div>`).join('')}</div></div>`};
VT.spark=(v,c='var(--ac)')=>{const mx=Math.max(...v),mn=Math.min(...v);return `<svg viewBox="0 0 100 28" style="width:100%;height:28px;display:block;margin-top:6px"><path d="${v.map((x,i)=>(i?'L':'M')+(i*100/(v.length-1)).toFixed(1)+' '+(25-(x-mn)/(mx-mn||1)*22).toFixed(1)).join('')}" fill="none" stroke="${c}" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`};

/* login e onboarding */
const login=()=>`<div class="auth"><div class="art"><div class="bub" style="width:420px;height:420px;right:-120px;top:-120px"></div><div class="bub" style="width:260px;height:260px;left:-80px;bottom:-60px"></div>
<div class="logo" style="padding:0;color:#fff"><i style="background:#fff;color:var(--ac)">A</i>Aptus Clin</div>
<div style="position:relative"><h1>Agenda, prontuário, planejamento e termos da sua clínica em um só lugar</h1><p>Feito para dentistas e esteticistas. O espaço se adapta à sua especialidade.</p></div><p style="font-size:13px">Protótipo de demonstração</p></div>
<form id="lf"><h2 style="font-size:24px">Entrar</h2><p class="mut">Acesse o espaço da sua clínica</p>
<label for="le">E-mail</label><input class="in" id="le" type="email" value="ana@aptusclin.com.br" autocomplete="username"><label for="lp">Senha</label><input class="in" id="lp" type="password" value="demo1234" autocomplete="current-password">
<div class="row sp" style="margin:10px 0 18px"><label style="margin:0;display:flex;gap:6px;align-items:center;color:var(--ink)"><input type="checkbox" checked> Manter conectado</label><button type="button" class="btn g s" data-toast="Enviamos um link de redefinição para o seu e-mail">Esqueci a senha</button></div>
<button class="btn w">Entrar</button><button type="button" class="btn g w" style="margin-top:8px" data-a="signup">Criar conta e configurar espaço</button>
<div class="row" style="margin-top:16px;justify-content:center"><button type="button" class="btn g s" data-a="patientDemo">${VT.I.phone} Ver app do paciente</button></div></form></div>`;
const SPEC=[['dent','Dentista','tooth','Odontograma, implantes, ortodontia e clareamento'],['est','Esteticista','face','Toxina, preenchimento, bioestimuladores, fios e pele'],['both','Odonto e estética','plan','Todos os módulos de odontologia e estética']];
const COLORS=['#5b4fe0','#2f7de1','#0d9488','#12a36b','#db2777','#e5484d','#d97706','#18181f'];
const onboarding=()=>{const S=VT.S,c=S.clinic,st=S.ob;const P=`<div class="prog">${[0,1,2,3].map(i=>`<i class="${i<=st?'on':''}"></i>`).join('')}</div>`;let b='';
if(st==0)b=`<h2 style="font-size:24px">Vamos configurar seu espaço</h2><p class="mut">Leva menos de 2 minutos.</p><label>Seu nome</label><input class="in" id="o1" value="${esc(c.user)}"><label>Nome da clínica</label><input class="in" id="o2" value="${esc(c.name)}"><label>Cidade</label><input class="in" id="o3" value="${esc(c.city)}"><label>WhatsApp da clínica</label><input class="in" id="o4" value="${esc(c.wa)}">`;
if(st==1)b=`<h2 style="font-size:24px">Qual é a sua especialidade?</h2><p class="mut">O menu e o planejamento serão montados com base nisso. Você pode mudar depois.</p><div class="spec">${SPEC.map(s=>`<button data-a="obSpec" data-k="${s[0]}" class="${c.spec==s[0]?'on':''}">${VT.I[s[2]]}<b>${s[1]}</b><div class="mut">${s[3]}</div></button>`).join('')}</div><p class="mut">Áreas de planejamento incluídas: ${VT.areas().map(a=>a.n).join(', ')}.</p>`;
if(st==2)b=`<h2 style="font-size:24px">Personalize</h2><p class="mut">Cor da marca e módulos ativos.</p><label>Cor principal</label><div class="swatch">${COLORS.map(x=>`<button data-a="color" data-c="${x}" class="${c.color==x?'on':''}" style="background:${x}" aria-label="Cor ${x}"></button>`).join('')}</div>
<label style="margin-top:18px">Módulos</label>${[['conv','Conversas por WhatsApp'],['est','Estoque e fornecedores'],['fin','Financeiro'],['ter','Termos e assinaturas'],['papp','App do paciente']].map(m=>`<div class="row sp" style="padding:9px 0;border-bottom:1px solid var(--ln)"><span>${m[1]}</span><button class="sw ${c.mods[m[0]]?'on':''}" data-a="mod" data-k="${m[0]}" aria-label="${m[1]}"></button></div>`).join('')}`;
if(st==3)b=`<h2 style="font-size:24px">Tudo pronto, ${esc(c.user.split(' ')[0])}</h2><p class="mut">Seu espaço "${esc(c.name)}" foi criado.</p><div class="card" style="margin:14px 0">${[['Especialidade',SPEC.find(s=>s[0]==c.spec)[1]],['Áreas de planejamento',VT.areas().length+' áreas'],['Dados de exemplo','10 pacientes, agenda e estoque']].map(r=>`<div class="row sp" style="padding:6px 0"><span class="mut">${r[0]}</span><b>${r[1]}</b></div>`).join('')}</div>
<button class="btn g w" data-toast="Envie uma planilha .xlsx ou .csv com nome, CPF e telefone">Importar pacientes de planilha</button>`;
return `<div class="pwrap" style="background:var(--bg)"><div class="card ob" style="padding:34px">${P}${b}<div class="row sp" style="margin-top:22px">${st?'<button class="btn g" data-a="obBack">Voltar</button>':'<span></span>'}<button class="btn" data-a="obNext">${st==3?'Entrar no espaço':'Continuar'}</button></div></div></div>`};

/* shell */
VT.nav=()=>{const I=VT.I,m=VT.S.clinic.mods,ar=VT.areas();return [['Clínica'],['painel','Painel',I.dash],['agenda','Agenda',I.cal],['pacientes','Pacientes',I.user],['atendimentos','Consultas',I.atd],['jornada','Simular jornada',I.spark],
['plan','Planejamento',I.plan],['Comunicação'],m.conv&&['atendimento','Conversas',I.chat,VT.S.wa?VT.S.wa.conv.filter(c=>c.u).length:3],['equipe','Chat da equipe',I.team],['Gestão'],['ged','GED',I.pac,VT.gedPend?VT.gedPend():0],m.ter&&['termos','Termos e assinaturas',I.doc,VT.S.docs.filter(d=>d.s!='Assinado').length],m.est&&['estoque','Estoque e compras',I.box,VT.S.stock.filter(s=>s.qty<s.min).length],m.fin&&['financeiro','Financeiro',I.fin],['automacoes','Automações',I.zap],['config','Configurações',I.cfg]].filter(Boolean)};
const shell=v=>VT.shell(v);
VT.render=()=>{const S=VT.S,r=$('#root');document.documentElement.style.setProperty('--ac',S.clinic.color);
const th=S.theme||'system',PAL={light:{bg:'#f8f8f7',card:'#fff',ink:'#18181f',mut:'#71717f',ln:'#e9e9e6'},dark:{bg:'#0e0e10',card:'#17171d',ink:'#ececf1',mut:'#9a9aa8',ln:'#26262b'}},he=document.documentElement;
if(th=='system'){he.removeAttribute('data-theme');['--bg','--card','--ink','--mut','--ln'].forEach(k=>he.style.removeProperty(k))}
else{he.setAttribute('data-theme',th);const p=PAL[th];he.style.setProperty('--bg',p.bg);he.style.setProperty('--card',p.card);he.style.setProperty('--ink',p.ink);he.style.setProperty('--mut',p.mut);he.style.setProperty('--ln',p.ln)}
if(S.mode=='patient'){r.innerHTML=VT.patientApp();return}
if(!S.logged){r.innerHTML=VT.loginH?VT.loginH():login();return}if(!S.setup){r.innerHTML=onboarding();return}
let v=location.hash.slice(1)||'painel';const fn=VT.V[v]||(v.startsWith('plan-')&&VT.V.planArea)||VT.V.painel;
r.innerHTML=shell(v);$('#view').innerHTML=fn(v);(VT.after[v]||(v.startsWith('plan-')&&VT.after.planArea)||(()=>{}))(v);VT.save()};
VT.go=h=>{if(location.hash.slice(1)==h)VT.render();else location.hash=h};

/* ações do núcleo */
Object.assign(VT.A,{close:()=>VT.close(),menu:()=>$('#nav').classList.toggle('open'),
signup:()=>{VT.S.logged=true;VT.S.setup=false;VT.S.ob=0;VT.render()},
obNext:()=>{const S=VT.S,c=S.clinic;if(S.ob==0){c.user=VT.val('o1')||c.user;c.name=VT.val('o2')||c.name;c.city=VT.val('o3');c.wa=VT.val('o4')}if(S.ob==3){S.setup=true;location.hash='painel';VT.render();VT.toast('Bem-vinda ao seu espaço!');return}S.ob++;VT.render()},
obBack:()=>{VT.S.ob--;VT.render()},obSpec:el=>{VT.S.clinic.spec=el.dataset.k;VT.render()},
color:el=>{VT.S.clinic.color=el.dataset.c;VT.render()},mod:el=>{const m=VT.S.clinic.mods;m[el.dataset.k]=m[el.dataset.k]?0:1;VT.render()},
theme:el=>{VT.S.theme=el.dataset.k;VT.render()},
toPatient:()=>{VT.S.mode='patient';VT.render()},patientDemo:()=>{VT.S.mode='patient';VT.S.pTab='home';VT.render()},
notif:()=>VT.modal(VT.mh('Notificações')+[['Luana Ferreira assinou o termo de uso de imagem','há 5 min'],['Pedido automático PC-0143 gerado para EstetiMed','há 1 h'],['Nova ficha de cadastro recebida pelo app','há 2 h'],['Anestésico lote AN0391 vence em 6 dias','hoje']].map(n=>`<div class="step"><span class="dot">•</span><div style="flex:1">${n[0]}<div class="mut">${n[1]}</div></div></div>`).join('')),
profile:()=>VT.modal(VT.mh(esc(VT.S.clinic.user),esc(VT.S.clinic.name))+`<div class="grid" style="margin-top:10px"><button class="btn g w" data-go="config">Configurações do espaço</button><button class="btn g w" data-a="redoOb">Refazer configuração inicial</button><button class="btn g w" data-a="reset">Restaurar dados de demonstração</button><button class="btn d w" data-a="logout">${VT.I.out} Sair</button></div>`),
logout:()=>{VT.close();VT.S.logged=false;VT.render()},redoOb:()=>{VT.close();VT.S.setup=false;VT.S.ob=0;VT.render()},
reset:()=>{VT.close();const k=VT.S.clinic;VT.S=seed();VT.S.logged=true;VT.S.setup=true;VT.S.clinic=k;VT.render();VT.toast('Dados de demonstração restaurados')}});

VT.start=()=>{
document.addEventListener('click',e=>{const t=e.target;let el;
if(t.id=='modal'){VT.close();return}
if(el=t.closest('[data-go]')){e.preventDefault();VT.close();VT.go(el.dataset.go);return}
if(el=t.closest('[data-a]')){e.preventDefault();const f=VT.A[el.dataset.a];if(f)f(el,e);else VT.toast('Ação: '+el.dataset.a);return}
if(el=t.closest('[data-toast]')){e.preventDefault();VT.toast(el.dataset.toast);return}
if((el=t.closest('button.btn'))&&el.type!='submit'&&!el.id&&!el.onclick&&!el.closest('form')){VT.toast(el.textContent.trim()+': recurso disponível na versão completa');return}
if(el=t.closest('.tabs button')){el.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('on'));el.classList.add('on')}
if(el=t.closest('aside a'))$('#nav')?.classList.remove('open')});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id=='lf'){VT.S.logged=true;VT.render();return}const f=VT.A['sub_'+e.target.id];if(f)f(e.target)});
document.addEventListener('change',e=>{const t=e.target;if(t.id=='gs'){const p=VT.S.pats.find(x=>x.n==t.value);if(p){VT.openFicha(p.id);t.value=''}}const f=VT.A['ch_'+t.dataset.ch];if(f)f(t)});
document.addEventListener('keydown',e=>{if(e.key=='Escape'){VT.close();VT.closeFicha&&VT.closeFicha()}});
addEventListener('hashchange',VT.render);VT.render()};
})();
