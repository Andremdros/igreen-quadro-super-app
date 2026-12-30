// A Versão C é uma página só dela. Quando aberta pelo quadro, o endereço de fora é #c-<tela>.
(()=>{
const fora=(o,...a)=>{try{return parent!==window&&parent.VersaoC?.[o]?.(...a)}catch{}},sel=document.querySelector('#pages29')
sel.onchange=()=>{const v=sel.value;sel.value='c';if(v==='c')return;closePlay();if(parent===window)location.href='../index.html'+(v==='v29'?'#v29':'');else fora('troca',v)}
window.avisaFora=id=>fora('tela',id)
window.C={tela:id=>{id=ANTIGOS[id]||id;if(nodes[id]&&!(play&&selected===id)){closePlay();jump(id)}},atual:()=>selected}
})()
