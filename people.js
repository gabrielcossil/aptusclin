/* Vitalis — equipe: avatares, status online, cartão de perfil, menu suspenso genérico */
(()=>{
const {A,esc,$}=VT;
const st=document.createElement('style');st.textContent=`
.avp{position:relative;display:inline-grid;place-items:center;border-radius:50%;color:#fff;font-weight:600;flex:none;cursor:pointer;background-size:cover;background-position:center}
.avp i{position:absolute;right:-1px;bottom:-1px;width:30%;height:30%;min-width:8px;min-height:8px;border-radius:50%;border:2px solid var(--card)}
.pop{position:fixed;z-index:70;background:var(--card);border:1px solid var(--ln);border-radius:12px;box-shadow:0 12px 32px #0000002e;padding:6px;min-width:200px;animation:pop .14s}
.pop button.mi{display:flex;align-items:center;gap:10px;width:100%;border:0;background:none;padding:8px 10px;border-radius:8px;text-align:left;font-size:13.5px;color:var(--ink)}.pop button.mi:hover,.pop button.mi.hl{background:var(--bg)}
.pop .ph{font-size:11.5px;color:var(--mut);padding:6px 10px 2px;font-weight:600}`;document.head.append(st);
VT.PEOPLE={'Dra. Ana Ribeiro':{r:'Harmonização orofacial · Responsável técnica',reg:'CRO-DF 12.345',c:'#5b4fe0',on:'on',tel:'(61) 99812-0001',em:'ana@clinicavitalis.com.br',cal:'ana'},
'Dr. Bruno Lima':{r:'Implantodontia e reabilitação oral',reg:'CRO-DF 23.456',c:'#0ea5e9',on:'on',tel:'(61) 99812-0002',em:'bruno@clinicavitalis.com.br',cal:'bruno'},
'Juliana Prado':{r:'Recepção e atendimento',reg:'',c:'#d97706',on:'on',tel:'(61) 99812-0003',em:'recepcao@clinicavitalis.com.br'},
'Renata Dias':{r:'Financeiro',reg:'',c:'#db2777',on:'away',tel:'(61) 99812-0004',em:'financeiro@clinicavitalis.com.br'},
'Marcos Teles':{r:'Auxiliar · Estoque e esterilização',reg:'',c:'#12a36b',on:'off',tel:'(61) 99812-0005',em:'estoque@clinicavitalis.com.br'}};
const ON={on:['#22c55e','Online'],away:['#f59e0b','Ausente'],off:['#a1a1aa','Offline']};
VT.person=n=>VT.PEOPLE[n]||{r:'',c:'#71717a',on:'off'};
VT.av=(n,sz=28,dot=true)=>{const p=VT.person(n),ph=(VT.S.photos||{})[n];return `<span class="avp" data-a="person" data-n="${esc(n)}" title="${esc(n)}" style="width:${sz}px;height:${sz}px;font-size:${Math.round(sz*.38)}px;background-color:${p.c};${ph?`background-image:url(${ph});`:''}">${ph?'':esc(VT.ini(n))}${dot?`<i style="background:${ON[p.on][0]}"></i>`:''}</span>`};
/* menu suspenso genérico */
VT.pop=(el,html,onPick)=>{VT.unpop();document.removeEventListener('click',VT._outPop);const r=el.getBoundingClientRect(),d=document.createElement('div');d.className='pop';d.id='pop';d.innerHTML=html;document.body.append(d);
const w=d.offsetWidth,h=d.offsetHeight;d.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left))+'px';d.style.top=(r.bottom+h+8>innerHeight?Math.max(8,r.top-h-6):r.bottom+6)+'px';
d.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b&&onPick){e.stopPropagation();onPick(b.dataset.v,b);VT.unpop()}});setTimeout(()=>document.addEventListener('click',VT._outPop,{once:true}),0);return d};
VT._outPop=e=>{const p=$('#pop');if(p&&p.contains(e.target)){setTimeout(()=>document.addEventListener('click',VT._outPop,{once:true}),0);return}VT.unpop()};
VT.unpop=()=>{const p=$('#pop');p&&p.remove();document.removeEventListener('click',VT._outPop)};
A.person=(el,e)=>{e&&e.stopPropagation&&e.stopPropagation();const n=el.dataset.n,p=VT.person(n);VT.modal(`<div class="row sp"><div class="row">${VT.av(n,56)}<div><h3>${esc(n)}</h3><div class="mut">${esc(p.r)}${p.reg?' · '+p.reg:''}</div><span class="tag" style="margin-top:4px"><i style="width:8px;height:8px;border-radius:50%;background:${ON[p.on][0]};display:inline-block"></i>${ON[p.on][1]}</span></div></div><button class="ib" data-a="close" aria-label="Fechar">${VT.I.x}</button></div>
<div class="grid k11" style="gap:8px;margin-top:16px"><div class="card" style="padding:10px"><span class="mut">WhatsApp</span><b style="display:block">${p.tel||'—'}</b></div><div class="card" style="padding:10px"><span class="mut">E-mail</span><b style="display:block;font-size:13px;word-break:break-all">${p.em||'—'}</b></div></div>
${p.cal?`<p class="mut" style="margin:12px 0 0">${VT.S.ev.filter(e=>e.cal==p.cal&&e.date==VT.TODAY).length} atendimentos hoje · ${VT.S.ev.filter(e=>e.cal==p.cal&&e.date>=VT.TODAY).length} próximos</p>`:''}
<div class="row" style="margin-top:16px"><button class="btn" data-a="dmTo" data-n="${esc(n)}">Mensagem direta</button><button class="btn g" data-toast="Chamada iniciada com ${esc(n)}">Ligar</button>${p.cal?`<button class="btn g" data-a="calOnly" data-k="${p.cal}">Ver agenda</button>`:''}<label class="btn g" style="margin:0;color:var(--ink)">Trocar foto<input type="file" accept="image/*" hidden onchange="VT.setPhoto('${esc(n)}',this)"></label></div>`)};
VT.setPhoto=(n,inp)=>{const f=inp.files[0];if(!f)return;(VT.S.photos=VT.S.photos||{})[n]=URL.createObjectURL(f);VT.close();VT.render();VT.toast('Foto atualizada')};
A.dmTo=el=>{VT.close();const n=el.dataset.n,s=VT.S;s.tc=s.tc||null;VT.go('equipe');setTimeout(()=>{const c=s.tc;if(c){c.dm[n]=c.dm[n]||[];c.cur=n;VT.render()}},30)};
A.calOnly=el=>{VT.close();Object.keys(VT.S.cals).forEach(k=>VT.S.cals[k].on=k==el.dataset.k?1:(['rec','est'].includes(k)?1:0));VT.go('agenda')};
})();
