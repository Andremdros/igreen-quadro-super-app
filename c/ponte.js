// Liga a Versão C ao seletor do quadro. A C abre numa página própria (c/index.html), por cima do quadro:
// estilos, textos, dados e movimento dela não chegam às Versões A e B, e os delas não chegam a ela.
(()=>{
const sel=document.querySelector('#pages29'),eC=h=>/^#c(?:-|$)/.test(h);let tela='',caixa=null,antes='',titulo=''
const semC=()=>location.pathname+location.search
function abre(id){
 if(id)tela=id
 if(caixa){try{caixa.contentWindow.C?.tela(tela)}catch{}return}
 document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true})) // para o que estiver tocando na A ou na B
 titulo=document.title;document.title='iGreen • Versão C'
 caixa=document.createElement('iframe');caixa.id='versao-c';caixa.title='Versão C';caixa.src='c/index.html'+(tela?'#'+tela:'')
 caixa.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;z-index:2147483000;background:#191c1b'
 caixa.onload=()=>caixa?.contentWindow.focus();document.body.append(caixa)
}
function fecha(){if(!caixa)return;caixa.remove();caixa=null;document.title=titulo}
window.VersaoC={
 tela:id=>{tela=id;if(caixa&&eC(location.hash))history.replaceState(null,'','#c-'+id)},
 pronta(){},
 troca:v=>{fecha();history.pushState(null,'',antes||semC());if(sel.value!==v){sel.value=v;sel.dispatchEvent(new Event('change',{bubbles:true}))}sel.focus()}
}
document.addEventListener('change',e=>{
 if(e.target!==sel||sel.value!=='c')return
 e.stopImmediatePropagation();sel.value=document.body.classList.contains('version29')?'v29':'b'
 antes=location.pathname+location.search+location.hash;abre();history.pushState(null,'','#c'+(tela?'-'+tela:''))
},true)
addEventListener('hashchange',e=>{
 if(eC(location.hash)){e.stopImmediatePropagation();if(!caixa)antes=new URL(e.oldURL).hash.match(/^#c(-|$)/)?antes:e.oldURL;return abre(location.hash.slice(3))}
 if(!caixa)return
 e.stopImmediatePropagation();fecha();window.onhashchange({oldURL:new URL(antes||semC(),location.href).href})
},true)
if(eC(location.hash))abre(location.hash.slice(3))
})()
