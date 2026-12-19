/* Aptus Clin — tema frio e claro, vidro (Liquid Glass), topo, busca estilo Spotlight e animações de entrada */
(()=>{
const {A,esc,$}=VT,I=VT.I,S=()=>VT.S;
if(['#5b4fe0',undefined,''].includes(S().clinic&&S().clinic.color)&&S().clinic)S().clinic.color='#4f7ff0';
const st=document.createElement('style');st.textContent=`
:root{--bg:light-dark(#fefeff,#0e1015);--card:light-dark(#ffffff,#161920);--ink:light-dark(#172033,#eceef3);--mut:light-dark(#69728a,#9aa1af);--ln:light-dark(#eaedf3,#262a33);--glass:light-dark(rgba(255,255,255,.62),rgba(28,31,40,.6));--glassb:light-dark(rgba(255,255,255,.75),rgba(255,255,255,.08))}
body{background:var(--bg)}
.card{border-color:var(--ln);box-shadow:0 1px 2px rgba(23,32,51,.03)}
/* vidro: apenas em camadas que flutuam sobre o conteúdo */
.top{background:var(--glass)!important;backdrop-filter:blur(22px) saturate(180%);-webkit-backdrop-filter:blur(22px) saturate(180%);border-bottom:1px solid var(--ln);box-shadow:inset 0 -1px 0 var(--glassb)}
.pop{background:color-mix(in srgb,var(--card) 78%,transparent)!important;backdrop-filter:blur(26px) saturate(190%);-webkit-backdrop-filter:blur(26px) saturate(190%);border:1px solid var(--glassb)!important;box-shadow:0 0 0 .5px rgba(15,23,42,.12),0 18px 44px rgba(15,23,42,.16),inset 0 1px 0 rgba(255,255,255,.55)!important}
.modal{background:rgba(15,20,32,.38)!important;backdrop-filter:blur(6px) saturate(120%);-webkit-backdrop-filter:blur(6px) saturate(120%)}
#toast>*{background:rgba(22,26,36,.78)!important;backdrop-filter:blur(18px) saturate(180%);-webkit-backdrop-filter:blur(18px) saturate(180%);border:1px solid rgba(255,255,255,.12)}
.bbar{background:var(--glass)!important;backdrop-filter:blur(24px) saturate(180%);-webkit-backdrop-filter:blur(24px) saturate(180%)}
.ficha.open{background:rgba(15,20,32,.32)!important;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}
/* topo */
.tcl{display:flex;align-items:center;gap:9px;font-weight:600;font-size:13.5px;color:var(--ink)}.tcl i{width:24px;height:24px;border-radius:7px;background:var(--ac);color:#fff;display:grid;place-items:center;font-style:normal;font-size:12px;font-weight:700}
.clav2{border:0;background:none;padding:0;border-radius:50%;margin-left:4px;cursor:pointer;display:grid;box-shadow:0 0 0 2px var(--card),0 0 0 3px var(--ln)}
.ibd{animation:ibp 4s ease-in-out infinite}
@keyframes ibp{0%,78%,100%{transform:scale(1);box-shadow:0 0 0 0 rgba(229,72,77,0)}84%{transform:scale(1.25);box-shadow:0 0 0 4px rgba(229,72,77,.25)}90%{transform:scale(1);box-shadow:0 0 0 7px rgba(229,72,77,0)}}
.rail a[data-v=automacoes] svg{color:#eab308}.rail a[data-v=automacoes].on{background:color-mix(in srgb,#eab308 14%,transparent)}
.rail a[data-a=cmdk]{cursor:pointer}
/* Spotlight */
#spot{position:fixed;inset:0;z-index:300;display:none;justify-content:center;align-items:center;padding:24px}#spot.open{display:flex}
.spb{width:min(680px,92vw);border-radius:24px;background:light-dark(rgba(242,244,248,.72),rgba(36,38,46,.7));backdrop-filter:blur(44px) saturate(200%);-webkit-backdrop-filter:blur(44px) saturate(200%);border:1px solid light-dark(rgba(255,255,255,.7),rgba(255,255,255,.1));box-shadow:0 0 0 .5px rgba(0,0,0,.2),0 28px 80px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.6);overflow:hidden;animation:spin .2s cubic-bezier(.2,.9,.3,1.15)}
@keyframes spin{from{opacity:0;transform:scale(.96) translateY(-6px)}to{opacity:1;transform:none}}
.spi{display:flex;align-items:center;gap:12px;height:60px;padding:0 20px}.spi>svg{width:22px;height:22px;color:light-dark(#6b7280,#a1a1aa);flex:none}.spi input{flex:1;border:0;background:none;outline:none;font-size:23px;font-weight:300;line-height:1;color:var(--ink);letter-spacing:-.01em}.spi input::placeholder{color:light-dark(#8b919e,#80848f)}
.spr{border-top:1px solid light-dark(rgba(0,0,0,.08),rgba(255,255,255,.08));max-height:430px;overflow-y:auto;padding:6px 8px 10px}.spr:empty{display:none}
.sph{font-size:11.5px;font-weight:600;color:light-dark(#6b7280,#a1a1aa);padding:9px 10px 4px}
.spr button{display:flex;align-items:center;gap:10px;width:100%;border:0;background:none;border-radius:9px;padding:5px 10px;font-size:14px;text-align:left;color:var(--ink);min-height:36px}
.spr button .ic2{width:26px;height:26px;border-radius:7px;display:grid;place-items:center;background:light-dark(#fff,#2a2d36);box-shadow:0 0 0 .5px rgba(0,0,0,.14),0 1px 2px rgba(0,0,0,.06);flex:none;color:var(--ac)}.spr button .ic2 svg{width:15px;height:15px}
.spr button .sb{color:light-dark(#6b7280,#a1a1aa);font-size:12.5px;margin-left:auto;white-space:nowrap}
.spr button.tp{padding:9px 10px}.spr button.tp .ic2{width:42px;height:42px;border-radius:11px;font-weight:700;font-size:15px;color:#fff;background:var(--ac)}.spr button.tp .ic2 svg{width:20px;height:20px}.spr button.tp b{font-size:15px;font-weight:600;display:block}.spr button.tp .sb2{font-size:12.5px;color:light-dark(#6b7280,#a1a1aa)}
.spr button.hl{background:#2f6fed;color:#fff}.spr button.hl .sb,.spr button.hl .sb2{color:rgba(255,255,255,.85)}
.spf{display:flex;justify-content:space-between;font-size:11.5px;color:light-dark(#6b7280,#a1a1aa);padding:7px 18px;border-top:1px solid light-dark(rgba(0,0,0,.06),rgba(255,255,255,.06))}.spf kbd{font:inherit;border:1px solid light-dark(rgba(0,0,0,.12),rgba(255,255,255,.15));border-radius:4px;padding:0 4px;margin:0 2px}
@media(prefers-reduced-motion:reduce){.ibd{animation:none}.spb{animation:none}}`;document.head.append(st);

/* Liquid Glass (iOS 26): só em barras de navegação e elementos flutuantes */
const lg=document.createElement('style');lg.textContent=`
:root{--lgb:light-dark(linear-gradient(180deg,rgba(255,255,255,.80),rgba(250,251,253,.66)),linear-gradient(180deg,rgba(40,44,54,.78),rgba(28,31,40,.68)));--lgf:blur(22px) saturate(185%) brightness(1.03);--lgs:inset 0 1px 0 light-dark(rgba(255,255,255,.95),rgba(255,255,255,.14)),inset 0 -1px 0 light-dark(rgba(255,255,255,.35),rgba(255,255,255,.04)),inset 0 0 0 .5px light-dark(rgba(15,23,42,.06),rgba(255,255,255,.06))}
body{background:var(--bg)}.mainw{background:var(--bg)}
.top,.rail,.bbar,.pop,.spb,#cfp,#toast>*{background:var(--lgb)!important;-webkit-backdrop-filter:var(--lgf)!important;backdrop-filter:var(--lgf)!important}
.top{border-bottom:1px solid light-dark(rgba(15,23,42,.06),rgba(255,255,255,.07))!important;box-shadow:var(--lgs),0 1px 12px rgba(15,23,42,.04)!important}
.rail{border-right:1px solid light-dark(rgba(15,23,42,.06),rgba(255,255,255,.07))!important;box-shadow:var(--lgs)!important}
.pop,#cfp,.spb{border:1px solid light-dark(rgba(255,255,255,.75),rgba(255,255,255,.1))!important;box-shadow:var(--lgs),0 0 0 .5px rgba(15,23,42,.10),0 18px 48px rgba(15,23,42,.16)!important}
.pop{position:fixed;isolation:isolate}.pop::before,#cfp::before,.spb::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:-1;background:radial-gradient(120% 60% at 20% 0%,rgba(255,255,255,.55),transparent 55%),radial-gradient(80% 40% at 100% 100%,rgba(255,255,255,.18),transparent 60%);mix-blend-mode:soft-light}
#cfp,.spb{isolation:isolate}.spb{position:relative}
#toast>*{color:#fff!important;background:linear-gradient(180deg,rgba(30,34,44,.86),rgba(20,23,31,.82))!important;border:1px solid rgba(255,255,255,.14)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 10px 30px rgba(0,0,0,.22)!important;border-radius:14px!important}
/* sem vidro sobre vidro: conteúdo dentro de camadas de vidro fica sólido e sem desfoque */
.pop *,#cfp *,.spb *{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
.cpc,.cfo,.cfadd,.cfai,.cbx,.cfp .in,#cfp .in{background:var(--card)!important}
.cpw{background:transparent!important}
/* conteúdo principal e fundos de janelas sem vidro */
.ficha.open,.modal{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}.ficha.open{background:rgba(15,20,32,.34)!important}.modal{background:rgba(15,20,32,.42)!important}
@media(max-width:900px){.bbar{left:10px!important;right:10px!important;bottom:10px!important;border-radius:26px!important;border:1px solid light-dark(rgba(255,255,255,.75),rgba(255,255,255,.1))!important;box-shadow:var(--lgs),0 12px 32px rgba(15,23,42,.18)!important}}
@media(prefers-reduced-transparency:reduce),(prefers-contrast:more){.top,.rail,.bbar,.pop,.spb,#cfp,#toast>*{background:var(--card)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}#toast>*{background:#1c2030!important}.pop::before,#cfp::before,.spb::before{display:none}}`;document.head.append(lg);

/* vidro mais espesso e brilhante, no estilo do Spotlight e do Dock */
const lg2=document.createElement('style');lg2.textContent=`
:root{--lg2:light-dark(linear-gradient(165deg,rgba(255,255,255,.62) 0%,rgba(255,255,255,.42) 45%,rgba(246,248,252,.50) 100%),linear-gradient(165deg,rgba(70,74,86,.55),rgba(30,33,42,.5)));--lgf2:blur(16px) saturate(210%) brightness(1.06) contrast(1.02)}
.pop,.spb,#cfp{background:var(--lg2)!important;-webkit-backdrop-filter:var(--lgf2)!important;backdrop-filter:var(--lgf2)!important;border:0!important;isolation:isolate;
box-shadow:inset 0 1.5px 0 rgba(255,255,255,.95),inset 0 -1px 0 rgba(255,255,255,.45),inset 1px 0 0 rgba(255,255,255,.35),inset -1px 0 0 rgba(255,255,255,.35),inset 0 0 24px rgba(255,255,255,.35),0 0 0 .5px rgba(0,0,0,.14),0 2px 6px rgba(15,23,42,.06),0 22px 56px rgba(15,23,42,.20)!important}
.pop::before,.spb::before,#cfp::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:-1;mix-blend-mode:normal!important;
background:linear-gradient(158deg,rgba(255,255,255,.70) 0%,rgba(255,255,255,.22) 22%,rgba(255,255,255,0) 40%),radial-gradient(140% 70% at 50% -10%,rgba(255,255,255,.45),transparent 60%),linear-gradient(338deg,rgba(255,255,255,.35) 0%,rgba(255,255,255,0) 22%)!important}
.pop::after,.spb::after,#cfp::after{content:"";position:absolute;inset:0;border-radius:inherit;padding:1.5px;pointer-events:none;z-index:3;
background:linear-gradient(140deg,rgba(255,255,255,1) 0%,rgba(255,255,255,.35) 18%,rgba(255,255,255,.08) 45%,rgba(255,255,255,.25) 70%,rgba(255,255,255,.95) 100%);
-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}
.spb{border-radius:28px!important}.pop{border-radius:16px!important}
.top{background:linear-gradient(180deg,rgba(255,255,255,.58),rgba(255,255,255,.44))!important;-webkit-backdrop-filter:var(--lgf2)!important;backdrop-filter:var(--lgf2)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.9),inset 0 -1px 0 rgba(255,255,255,.6),0 1px 0 rgba(15,23,42,.06),0 6px 24px rgba(15,23,42,.05)!important}
.rail{background:linear-gradient(180deg,rgba(255,255,255,.62),rgba(250,251,254,.48))!important;-webkit-backdrop-filter:var(--lgf2)!important;backdrop-filter:var(--lgf2)!important;box-shadow:inset -1px 0 0 rgba(255,255,255,.9),1px 0 0 rgba(15,23,42,.06),6px 0 24px rgba(15,23,42,.04)!important}
.rail a.on{background:linear-gradient(180deg,rgba(255,255,255,.95),rgba(255,255,255,.6))!important;box-shadow:inset 0 1px 0 #fff,0 0 0 .5px rgba(15,23,42,.10),0 4px 12px rgba(15,23,42,.10)}
@media(max-width:900px){.bbar{background:var(--lg2)!important;-webkit-backdrop-filter:var(--lgf2)!important;backdrop-filter:var(--lgf2)!important;box-shadow:inset 0 1.5px 0 rgba(255,255,255,.95),inset 0 -1px 0 rgba(255,255,255,.5),inset 0 0 20px rgba(255,255,255,.3),0 0 0 .5px rgba(0,0,0,.12),0 14px 36px rgba(15,23,42,.2)!important}}
.pop .mi,.pop button,.spr button{position:relative;z-index:2}
.spr button.hl{background:linear-gradient(180deg,#3b7bff,#2563eb)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.35)}
.pop .mi:hover,.dpq button:hover,.ddo:hover{background:rgba(255,255,255,.55)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.8),0 0 0 .5px rgba(15,23,42,.06)}
@media(prefers-reduced-transparency:reduce),(prefers-contrast:more){.pop,.spb,#cfp,.top,.rail,.bbar{background:var(--card)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}.pop::before,.spb::before,#cfp::before,.pop::after,.spb::after,#cfp::after{display:none}}`;document.head.append(lg2);

/* menu lateral sem Configurações e topo com nome da clínica e foto de quem está logado */
const N0=VT.nav;VT.nav=()=>N0().filter(n=>n[0]!='config');
const SH=VT.shell;VT.shell=v=>{const c=S().clinic,u=c.user||VT.ME;let h=SH(v);
h=h.replace('<a href="#" data-a="cmdk"','<a role="button" tabindex="0" data-a="cmdk"');
h=h.replace('<div class="top"><span style="margin-left:auto"></span>',`<div class="top"><span class="tcl"><i>${esc(c.name[0])}</i>${esc(c.name)}</span><span style="margin-left:auto"></span>`);
h=h.replace(/<b style="position:absolute;top:2px;right:0;background:var\(--er\)/,'<b class="ibd" style="position:absolute;top:2px;right:0;background:var(--er)');
h=h.replace(/<button class="clav"[\s\S]*?<\/button>/,`<button class="clav2" data-a="clavM" title="${esc(u)}" aria-label="Minha conta">${VT.av(u,32,true).replace('data-a="person"','')}</button>`);return h};
A.clavM=el=>{const c=S().clinic;VT.menu(el,[{hd:esc(c.user||VT.ME)+' · '+esc(c.name)},{v:'me',l:'Meu perfil',ic:'user'},{v:'cfg',l:'Configurações',ic:'edit'},{sep:1},{v:'out',l:'Sair',ic:'x'}],k=>{if(k=='cfg')VT.go('config');if(k=='me')A.profile();if(k=='out')A.logout()})};

/* busca estilo Spotlight */
const sp=document.createElement('div');sp.id='spot';sp.innerHTML=`<div class="spb" role="dialog" aria-label="Busca"><div class="spi">${I.search}<input id="spq" placeholder="Busca Aptus Clin" autocomplete="off" spellcheck="false" aria-label="Buscar"></div><div class="spr" id="spr"></div></div>`;document.body.append(sp);
let cur=[],hl=0;
const res=q=>{const s=S(),ql=q.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,''),nm=x=>String(x).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,''),m=x=>nm(x).includes(ql),R=[];if(!q.trim())return R;
const pa=s.pats.filter(p=>m(p.n+' '+p.tel+' '+(p.proto||''))).slice(0,6).map(p=>({t:p.n,ic:VT.ini(p.n),bg:p.c,sb:(VT.age?VT.age(p.nasc)+' anos · ':'')+p.tel,run:()=>VT.openFicha(p.id),k:'Pacientes'}));
const pg=VT.nav().filter(n=>n.length>1&&m(n[1])).map(n=>({t:n[1],ic:n[2],sb:'Página',run:()=>VT.go(n[0]),k:'Páginas'}));if(m('configurações'))pg.push({t:'Configurações',ic:I.cfg||I.edit,sb:'Página',run:()=>VT.go('config'),k:'Páginas'});
const ac=[['Novo paciente','newPat',I.user],['Nova consulta','newAtd',I.atd],['Novo planejamento','planNew',I.plan],['Novo termo','termWiz',I.doc],['Agendar consulta','newEvent',I.cal],['Novo lançamento financeiro','finNew',I.fin]].filter(a=>m(a[0])).map(a=>({t:a[0],ic:a[2],sb:'Ação',run:()=>A[a[1]]&&A[a[1]](),k:'Ações'}));
const gd=(s.ged?.docs||[]).filter(d=>m(d.cod+' '+d.t)).slice(0,4).map(d=>({t:d.cod+' · '+d.t,ic:I.file,sb:'Documento',run:()=>{VT.gf.mod='docs';VT.gf.open=d.cod;VT.go('ged')},k:'Documentos'}));
const pr=(s.stock||[]).filter(k=>m(k.n)).slice(0,4).map(k=>({t:k.n,ic:I.pkg,sb:'Produto',run:()=>{VT.go('estoque');setTimeout(()=>A.prodOpen({dataset:{id:k.id}}),60)},k:'Produtos'}));
const all=[...pa,...pg,...ac,...gd,...pr];if(!all.length)return R;const top=all[0];R.push(['Melhor resultado',[top]]);['Pacientes','Páginas','Ações','Documentos','Produtos'].forEach(k=>{const L=all.filter(x=>x.k==k&&x!==top);if(L.length)R.push([k,L])});return R};
const draw=()=>{const q=$('#spq').value,R=res(q);cur=R.flatMap(g=>g[1]);hl=Math.max(0,Math.min(hl,cur.length-1));let i=-1;
$('#spr').innerHTML=R.length?R.map(([g,L])=>`<div class="sph">${g}</div>`+L.map(x=>{i++;const tp=g=='Melhor resultado';return `<button class="${tp?'tp':''} ${i==hl?'hl':''}" data-si="${i}"><span class="ic2" ${x.bg?`style="background:${x.bg};color:#fff;font-size:${tp?15:10.5}px;font-weight:700"`:''}>${x.ic}</span>${tp?`<span><b>${esc(x.t)}</b><span class="sb2">${esc(x.sb)}</span></span>`:`<span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(x.t)}</span><span class="sb">${esc(x.sb)}</span>`}</button>`}).join('')).join('')+`<div class="spf"><span><kbd>↑</kbd><kbd>↓</kbd> navegar · <kbd>↵</kbd> abrir</span><span><kbd>esc</kbd> fechar</span></div>`:(q.trim()?'<p class="sph" style="padding:14px">Nenhum resultado.</p>':'')};
const close=()=>sp.classList.remove('open'),run=i=>{const x=cur[i];close();x&&x.run()};
VT.cmdk=()=>{const o=$('#ckp');o&&o.classList.remove('open');sp.classList.add('open');$('#spq').value='';hl=0;draw();setTimeout(()=>$('#spq').focus(),20)};A.cmdk=()=>VT.cmdk();
$('#spq').addEventListener('input',()=>{hl=0;draw()});sp.addEventListener('mousedown',e=>{if(e.target==sp)close()});sp.addEventListener('click',e=>{const b=e.target.closest('[data-si]');if(b)run(+b.dataset.si)});
$('#spq').addEventListener('keydown',e=>{if((e.key=='ArrowDown'||e.key=='ArrowUp')&&cur.length){e.preventDefault();hl=(hl+(e.key=='ArrowDown'?1:-1)+cur.length)%cur.length;draw();$('#spr .hl')?.scrollIntoView({block:'nearest'})}if(e.key=='Enter'){e.preventDefault();cur.length&&run(hl)}if(e.key=='Escape')close()});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&sp.classList.contains('open'))close();if(e.key=='Enter'&&e.target.matches&&e.target.matches('[data-a=cmdk]'))VT.cmdk()});

/* animações ao trocar de página */
const ease=t=>1-Math.pow(1-t,3);
const count=el=>{const tx=el.textContent.trim(),m=tx.match(/^(R\$\s?)?([\d.]+)(,(\d+))?(k|%|h)?$/);if(!m)return;const dec=m[4]||'',grp=m[2].includes('.'),val=parseFloat(m[2].replace(/\./g,'')+'.'+(dec||'0'));if(!(val>0))return;const t0=performance.now(),D=950;
const f=now=>{const k=Math.min(1,(now-t0)/D),v=val*ease(k);el.textContent=(m[1]||'')+v.toLocaleString('pt-BR',{minimumFractionDigits:dec.length,maximumFractionDigits:dec.length,useGrouping:grp})+(m[5]||'');if(k<1)requestAnimationFrame(f);else el.textContent=tx};requestAnimationFrame(f)};
const anim=()=>{const V=$('#view');if(!V||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
V.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'});
[...V.querySelectorAll('.card,.kc,.kcard,.cl tr.g,.cl tr.r,.gtr,.evt,.tabs,.vtabs,.ptool,.wa3,.grp')].slice(0,70).forEach((e,i)=>e.animate([{opacity:0,transform:'translateY(12px) scale(.985)'},{opacity:1,transform:'none'}],{duration:480,delay:Math.min(i*32,700),easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}));
V.querySelectorAll('svg').forEach(s=>{const r=s.getBoundingClientRect();if(r.width<70||r.height<40)return;
s.querySelectorAll('path,polyline').forEach(p=>{const fl=p.getAttribute('fill'),sd=p.getAttribute('stroke-dasharray'),stk=p.getAttribute('stroke');if(stk&&stk!='none'&&(fl=='none'||fl==null)&&!sd&&p.getTotalLength){const L=p.getTotalLength();if(L<20)return;p.animate([{strokeDasharray:L,strokeDashoffset:L},{strokeDasharray:L,strokeDashoffset:0}],{duration:1150,delay:180,easing:'cubic-bezier(.3,.7,.2,1)',fill:'backwards'})}else if(fl&&fl!='none')p.animate([{opacity:0},{opacity:1}],{duration:900,delay:350,fill:'backwards'})});
s.querySelectorAll('rect').forEach((b,i)=>{const h=+b.getAttribute('height');if(!(h>4)||+b.getAttribute('width')>200)return;b.style.transformBox='fill-box';b.style.transformOrigin='50% 100%';b.animate([{transform:'scaleY(0)'},{transform:'scaleY(1)'}],{duration:700,delay:150+i*35,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})});
s.querySelectorAll('circle[stroke-dasharray]').forEach((c,i)=>{const d=c.getAttribute('stroke-dasharray');c.animate([{strokeDasharray:'0 999'},{strokeDasharray:d}],{duration:1000,delay:200+i*90,easing:'cubic-bezier(.3,.7,.2,1)',fill:'backwards'})})});
V.querySelectorAll('.hb .tr i,.bar i,.prog i').forEach((b,i)=>b.animate([{width:0},{width:b.style.width||getComputedStyle(b).width}],{duration:800,delay:200+i*40,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}));
let n=0;V.querySelectorAll('b,span,div,strong,h2,h3').forEach(el=>{if(n>14||el.children.length)return;const fs=parseFloat(getComputedStyle(el).fontSize);if(fs>=20&&/^(R\$\s?)?[\d.,]+(k|%|h)?$/.test(el.textContent.trim())){n++;count(el)}})};
let last='';const chk=()=>{const v=location.hash.slice(1)||'painel';if(!S().logged||!S().setup||S().mode=='patient'){last='';return}if(v!==last){last=v;requestAnimationFrame(anim)}};
const R0=VT.render;VT.render=()=>{R0();chk()};addEventListener('hashchange',()=>setTimeout(chk,0));
})();
