/* Aptus Clin — polimento da Lista geral e da ficha do paciente (campos, automações, chat, vidro). Só aplica em telas > 900px; a versão mobile não é tocada aqui. */
(()=>{
const st=document.createElement('style');st.textContent=`
@media(min-width:901px){
/* ficha: sem animação repetida para evitar flickering */
/* tarefa aberta: área ampla com margens uniformes (menu lateral ~64px + 5vw à esquerda; 6vw à direita; 6vh em cima e embaixo) e fundo 25% mais escuro */
.ficha.open.nf{padding:6vh 6vw 6vh calc(64px + 5vw)!important;background:rgba(0,0,0,.59)!important}
.ficha.open.nf .nfb{max-width:none!important;width:100%;margin:0!important;height:88vh!important}

/* vidro líquido reduzido só na barra lateral de campos da Lista geral — menos cinza, mais legível */
#cfp{background:color-mix(in srgb,var(--card) 95%,transparent)!important;backdrop-filter:blur(14px) saturate(130%)!important;-webkit-backdrop-filter:blur(14px) saturate(130%)!important}
#cfp::before,#cfp::after{display:none!important}

/* vidro líquido removido dos popups pequenos (edição de campo, menus) — ficava muito acinzentado e sem contraste */
.pop{background:var(--card)!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;box-shadow:0 0 0 .5px rgba(15,23,42,.1),0 14px 36px rgba(15,23,42,.14)!important}
.pop::before,.pop::after{display:none!important}

/* interruptor: redefinição única e limpa (as versões anteriores se sobrepunham e desalinhavam o círculo) */
.sw:has(i){all:unset!important;box-sizing:border-box!important;width:30px!important;height:17px!important;border-radius:99px!important;background:#c8ccd4!important;position:relative!important;display:inline-flex!important;align-items:center!important;padding:2px!important;cursor:pointer!important;flex:none!important;transition:background .2s!important;vertical-align:middle!important}
.sw:has(i) i{width:13px!important;height:13px!important;min-width:13px!important;border-radius:50%!important;background:#fff!important;box-shadow:0 1px 2px rgba(0,0,0,.25)!important;transition:transform .2s!important;display:block!important;position:static!important;top:auto!important;left:auto!important;margin:0!important}
.sw.on:has(i){background:var(--ac)!important}.sw.on:has(i) i{transform:translateX(13px)!important}
.sw:disabled{opacity:.5!important;cursor:default!important}

/* linha de campo na barra lateral: rótulo mais próximo do interruptor, em vez de esticado de ponta a ponta */
.cft{gap:8px!important}.cft>span:not(.hdl){flex:0 1 auto!important;max-width:170px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cft>.sw,.cft>button.sw{margin-left:auto}

/* chat da ficha: não deixa o conteúdo espremer nos dois extremos do redimensionamento */
.nfr{min-width:300px}
.nfctb{flex-wrap:wrap}
.nfm{min-width:0}

/* transição suave ao editar um campo (fundo pisca de leve ao salvar) */
.cfr,.nfpl{transition:background .15s}
}
@media(prefers-reduced-motion:reduce){.nfb{animation:none}}
`;document.head.append(st);
})();
