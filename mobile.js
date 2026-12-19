/* Aptus Clin — redesign exclusivo da versão mobile (≤900px). Nada aqui roda ou aparece acima de 900px: a versão web fica intocada. */
(()=>{
const {V,esc,pd,TODAY}=VT,I=VT.I,S=()=>VT.S;
const MQ=()=>matchMedia('(max-width:900px)').matches;
const CHEV=`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>`;

const st=document.createElement('style');st.textContent=`
@media(max-width:900px){
/* cabeçalho: título da página + sino + avatar — nada de nome da clínica ou botões que não cabem */
.top.mtop{padding:12px 16px;gap:8px}
.mttl{font-size:17px;font-weight:700;letter-spacing:-.01em}
.top.mtop .ib{width:38px;height:38px}
.top.mtop .clav2{width:32px;height:32px}

/* conteúdo: respiro e cartões com mais presença que no desktop */
main{padding:16px 16px 100px!important}
.wg{border-radius:16px;box-shadow:0 1px 2px rgba(15,23,42,.04),0 1px 10px rgba(15,23,42,.04);border-color:transparent}
.mhd{margin:4px 0 16px}.mhd h1{font-size:21px;font-weight:700;letter-spacing:-.02em;margin:0 0 2px;line-height:1.25}
.mrow2{display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:stretch}
.mstat{padding:14px;display:flex;flex-direction:column;justify-content:center;min-height:84px}
.mstat h3{font-size:12px;color:var(--mut);font-weight:600;margin:0 0 6px}
.mstat .kv{font-size:22px;line-height:1.1}
.msec{margin-top:16px}
.mcta{display:grid;gap:8px;margin:18px 0 4px}.mcta .btn{min-height:48px;border-radius:12px;font-size:14.5px}

/* paciente: cartão com avatar colorido de verdade, não cinza */
.msearch{margin:0 0 14px}.msearch .in{min-height:44px;border-radius:12px}
.mpc{display:flex;align-items:center;gap:12px;padding:13px 4px;border-bottom:1px solid var(--ln);min-height:68px}
.mpc:last-child{border-bottom:0}
.mpc .chv{color:var(--mut);flex:none;opacity:.6}
.mpc b{font-size:14.5px;font-weight:650}
.pav{display:inline-flex;align-items:center;justify-content:center;border-radius:50%;color:#fff;font-weight:700;flex:none}

/* evita toast e botão flutuante colidindo com a barra inferior flutuante */
#toast{bottom:calc(92px + env(safe-area-inset-bottom))!important}
.fab{right:16px;bottom:calc(92px + env(safe-area-inset-bottom))}

/* barra inferior: alvo de toque maior e proporção ícone/texto mais equilibrada */
.bbar{grid-template-columns:repeat(4,1fr)!important;padding:8px 6px calc(10px + env(safe-area-inset-bottom))!important}
.bbar a,.bbar button{min-height:54px!important;gap:4px!important;font-size:10.5px!important;font-weight:600}
.bbar svg{width:23px;height:23px}
.bbar a.on svg,.bbar a.on{color:var(--ac)}
}`;document.head.append(st);

/* ---------- painel mobile ---------- */
const PD=V.painel;
const mobPainel=()=>{const s=S(),evs=s.ev.filter(e=>!e.all),todayN=evs.filter(e=>e.date==TODAY).length,
next=evs.filter(e=>e.date>=TODAY).sort((a,b)=>(a.date+a.s).localeCompare(b.date+b.s))[0];
return `<div class="mhd"><h1>Bom dia, ${esc(s.clinic.user.split(' ')[0])}</h1><p class="mut" style="font-size:13px">Sábado, 12 de dezembro de 2026</p></div>
<div class="mrow2">
<div class="wg mstat"><h3>Hoje</h3><div class="kv">${todayN}</div><div class="mut" style="font-size:12px;margin-top:2px">${todayN==1?'atendimento':'atendimentos'}${next?' · próx. '+next.s:''}</div></div>
<div class="wg mstat"><h3>Faturamento do mês</h3><div class="kv">R$ 84,3k</div><div class="mut" style="font-size:12px;margin-top:2px;color:var(--ok)">+2,8% vs. novembro</div></div>
</div>
<div class="wg msec"><h3 style="font-size:13.5px;font-weight:650;margin:0 0 4px">Próximos atendimentos</h3>${VT.WG.prox[2]()}</div>
<div class="mcta"><button class="btn w" data-a="newAtd">${I.plus} Novo atendimento</button><button class="btn g w" data-go="agenda">Ver agenda completa</button></div>`};
V.painel=()=>MQ()?mobPainel():PD();

/* ---------- pacientes mobile ---------- */
const PP=V.pacientes,AP=VT.after.pacientes;
const patAv=(p,sz=40)=>`<span class="pav" style="width:${sz}px;height:${sz}px;font-size:${Math.round(sz*.36)}px;background:${p.c||'#71717a'}">${esc(VT.ini(p.n))}</span>`;
const mobRow=(p,ne)=>`<div class="mpc" data-a="ficha" data-p="${p.id}" data-nm="${esc(p.n.toLowerCase())}">${patAv(p)}<div style="flex:1;min-width:0"><b style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(p.n)}</b><span class="mut" style="font-size:12.5px">${ne?`${pd(ne.date).toLocaleDateString('pt-BR',{day:'2-digit',month:'short'})} às ${ne.s}`:'Sem consulta agendada'}</span></div><span class="chv">${CHEV}</span></div>`;
const mobPac=()=>{const s=S(),rows=s.pats.map(p=>({p,ne:s.ev.filter(e=>e.p==p.id&&e.date>=TODAY&&!e.all).sort((a,b)=>(a.date+a.s).localeCompare(b.date+b.s))[0]}))
.sort((a,b)=>a.ne&&b.ne?(a.ne.date+a.ne.s).localeCompare(b.ne.date+b.ne.s):a.ne?-1:b.ne?1:a.p.n.localeCompare(b.p.n));
return `<p class="mut" style="font-size:12.5px;margin:2px 0 10px">${s.pats.length} pacientes</p>
<div class="msearch"><input class="in" id="mpq" placeholder="Buscar paciente" oninput="VT.mpFilter(this.value)"></div>
<div class="wg" style="padding:2px 12px" id="mplist">${rows.map(r=>mobRow(r.p,r.ne)).join('')}</div>
<button class="fab" data-a="newPat" aria-label="Novo paciente">${I.plus}</button>`};
VT.mpFilter=q=>{const ql=q.toLowerCase().trim();document.querySelectorAll('#mplist>.mpc').forEach(el=>{el.style.display=el.dataset.nm.includes(ql)?'':'none'})};
V.pacientes=()=>MQ()?mobPac():PP();
VT.after.pacientes=()=>{if(MQ())return;AP&&AP()};

/* ---------- barra inferior: só Início, Agenda e Pacientes (o WhatsApp já está no celular) ---------- */
const SH=VT.shell;
const TITLE={painel:'Início',agenda:'Agenda',pacientes:'Pacientes',atendimentos:'Consultas',config:'Configurações'};
VT.shell=v=>{let h=SH(v);
if(!MQ())return h;
const items=[['painel','Início',I.dash],['agenda','Agenda',I.cal],['pacientes','Pacientes',I.user]];
const bb=`<nav class="bbar">${items.map(x=>`<a href="#${x[0]}" class="${v==x[0]?'on':''}">${x[2]}${x[1]}</a>`).join('')}<button data-a="moreNav">${I.more}Mais</button></nav>`;
h=h.replace(/<nav class="bbar">[\s\S]*?<\/nav>/,bb);
h=h.replace(/<div class="top">[\s\S]*?<\/div>/,m=>{
const bell=(m.match(/<button class="ib" data-a="notif"[\s\S]*?<\/button>/)||[''])[0];
const avatar=(m.match(/<button class="clav2"[\s\S]*?<\/button>/)||[''])[0];
return `<div class="top mtop"><span class="mttl">${esc(TITLE[v]||'Aptus Clin')}</span><span style="flex:1"></span>${bell}${avatar}</div>`});
return h};

/* ---------- navegação secundária ("Mais"): só o essencial de apoio; estoque, financeiro, equipe, GED e planejamento ficam na versão web ---------- */
const N0=VT.nav,KEEP=new Set(['painel','agenda','pacientes','atendimentos']);
VT.nav=()=>{const base=N0();return MQ()?base.filter(n=>n.length>1&&KEEP.has(n[0])):base};
})();
