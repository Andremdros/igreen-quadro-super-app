(()=>{
const {pages,labels,screen}=pdf29, ids=Object.keys(pages),LQ=LoginQuadro,todos=[...LQ.ids,...ids],root=document.querySelector('#v29'),get=s=>root.querySelector(s),sel=document.querySelector('#pages29'),world=get('#world29'),panel=get('aside'),menu=get('#group29'),field=get('#find29'),hits=get('#hits29'),ask=get('#ask29'),follow=get('#follow29')
const journeys=[
 ['Primeira visita','1.1 2.1 2.2 2.3 2.4 1.1'],
 ['Cliente paga com Pix','1.5 2.5 2.7 4.1 4.2 4.5 4.6 3.4'],
 ['Paga com cartão','1.5 2.5 2.7 4.1 4.3 4.5 4.6 3.4'],
 ['Cartão recusado e depois Pix','1.5 2.5 2.7 4.1 4.3 4.7 4.2 4.5 4.6 3.4'],
 ['Pix vencido e novo código','1.5 2.5 2.7 4.1 4.2 4.8 4.2 4.5 4.6 3.4'],
 ['Boleto','1.5 2.5 2.7 4.1 4.4 2.6'],
 ['Conta vencida até paga','3.1 3.2 4.1 4.2 4.5 4.6 3.4'],
 ['Sem internet','5.3 5.4 2.6']
].map(([name,path])=>({name,path:path.split(' ')}))
const outcomes={'4.2':['4.5','4.8','4.9'],'4.3':['4.7','4.9'],'4.9':['4.5'],'5.1':['1.5','5.2','5.3','5.6'],'5.4':['5.5'],'5.6':[],'4.6':['3.4']}
const prompts=['Quantos serviços<br>a pessoa tem?','Qual área<br>quer abrir?','Qual a situação<br>da conta?','Como quer<br>pagar?','O que<br>aconteceu?']
const stateSets=[
 ['Início','1.1 1.2 1.3 1.4 1.5 1.6 1.7 3.1 3.4 5.1 5.2 5.3'],
 ['Faturas','2.1 2.6 3.3 3.6 5.4 5.5'],['Energia e conta','2.5 3.2 3.5 2.7'],
 ['Pagamento','4.1 4.2 4.8 4.3 4.7 4.4 4.9 4.5 4.6'],['Menu e acesso','2.2 2.3 2.4 5.6 5.7']]
let mode=0,current='0.1',pos={},x=20,y=86,z=.52,w,h,drag,moved=false,slow=false,playing=false,running=false,tracking=true,route=[],index=0,key=0,speed=1,elapsed=0,stamp=0,toastTimer,drawn=false,homeId='1.1',prior=[],lastB='',lastV='#v29'
const at=(x,y,s,c='',attrs='')=>`<div class="pos ${c}" style="left:${x}px;top:${y}px" ${attrs}>${s}</div>`
const btn=(t,id,c='')=>`<button class="${c}" data-j29="${id}">${t}</button>`
const name=id=>id+' · '+(pages[id]?.name||LQ.nos[id].title)
const choices=id=>id==='4.1'?['4.2','4.3','4.4']:id==='1.1'?ids.slice(1,7):outcomes[id]||[]
function resolve(k,id){
 if(k==='energy')return id==='3.1'?'3.2':id==='3.4'?'3.5':'2.5'
 if(k==='back')return prior.at(-1)||({'2.5':'1.5','3.2':'3.1','3.5':'3.4','2.7':'2.5','4.1':'2.7','4.6':'4.5','5.7':'1.5'})[id]||'4.1'
 return k
}
function targets(el,id){
 let list=new Map()
 el.querySelectorAll('[data-vgo]').forEach(a=>{
 let dest=resolve(a.dataset.vgo,id)
 if(pages[dest]&&dest!==id&&!list.has(dest))list.set(dest,a.innerText.trim().split('\n')[0]||'Voltar')
 })
 return list
}
function draw(){
 drawn=true;pos={}
 let map=mode===2,step=map?485:600,start=670,row=540
 let markup=at(56,0,'<b style="font-size:27px">iGreen　/　Redesign do app</b><h1>Avanço de 29 de dezembro · 36 telas</h1>')+
 at(56,174,btn('0　Login','0.1')+'　'+labels.map((l,i)=>btn((i+1)+'　'+l,(i+1)+'.1')).join('　'))+
 at(56,284,'<span><b>➜　A pessoa segue</b></span><span>◇　Decisão</span><span style="color:#afcaff">↳　Outro estado</span><span style="color:#ffa493">↳　Deu errado</span><span>←　Volta</span><span>↗　Vai para outro fluxo</span>','legend')+
 at(56,366,'Nomes, valores e datas nas telas são exemplos.','text29')
 w=2500
 if(map){
 markup+=at(56,465,'<h2>Oito caminhos pelo app</h2>')
 journeys.forEach(({name:title,path},i)=>{
 markup+=at(56,565+i*105,'<button class="green" data-path29="'+i+'">▶　'+title+'</button>')
 markup+=at(550,565+i*105,path.map(id=>btn(name(id),id,['4.7','4.8'].includes(id)?'danger29':'')).join('　<b style="font-size:29px">→</b>　'))
 })
 row+=1060
 }
 const lg=LQ.desenha({x0:56,y0:row-65,modo:mode});markup+=lg.html;w=Math.max(w,lg.w+120);row=lg.fim+150;for(const id in lg.pos)pos[id]={...lg.pos[id],h:map?150:844}
 const sets=mode===1?stateSets:labels.map((l,i)=>[l,ids.filter(id=>pages[id].g===i+1).join(' ')])
 sets.forEach(([title,line],r)=>{
 const list=line.split(' '),end=start+(list.length-1)*step+195,top=row+320
 w=Math.max(w,end+320)
 markup+=at(56,row-65,`<h2><b>${r+1}.</b> ${title}　<button class="green" data-run="${list[0]}">▶　Executar fluxo</button></h2>`)
 markup+=at(45,row+75,'Início','pill')+at(320,row+30,mode===1?'Estados<br>da tela':prompts[r],'decision29','data-d29="'+r+'"')
 let paths='M285 114H316 M640 114H'+end
 list.forEach((id,i)=>{
 let xx=start+step*i,mid=xx+195,p=pages[id],color=['4.7','4.8','5.2','5.4','5.5'].includes(id)?'#ffa493':mode===1||r===4?'#afcaff':'#74dea0'
 pos[id]={x:xx,y:top,row:r,h:map?134:p.h}
 paths+=' M'+mid+' 114V252'
 markup+=at(mid,row+251,`<span style="color:${color};font-size:28px">▼</span>`,'tag29')+at(mid,row+176,`<span style="color:${color}">${r===0&&!mode?(i===0?'Nenhum':i===6?'Todos':i):p.name}</span>`,'tag29')
 markup+=at(xx,top,(map?'<div class="map"><b>'+id+'</b><br>'+p.name+'</div>':'<div class="caption"><b>'+id+'</b>　'+p.name+'</div>'+screen(id))+'<div class="branches"></div>','vnode','data-node29="'+id+'"')
 })
 markup+=at(0,row,`<svg width="${end+4}" height="256" style="pointer-events:none"><path d="${paths}" stroke="#77af8e" fill="none" stroke-width="3"/></svg>`,'','style29')
 row+=map?680:Math.max(...list.map(id=>pages[id].h))+770
 })
 markup+=at(56,row,'<h2>O que vem agora</h2>1. Melhorar a etiqueta de situação da conta<br>2. Aprovar as telas de conta vencida e paga<br>3. Desenhar o detalhe da conta, vencida e paga<br>4. Levar o visual para Celular, Eletroposto, Saúde, Seguros e iGreen Pay','text29')+
 at(1120,row,'<h2>A confirmar com a iGreen</h2>• Desconto de 12,5% e prazo de 2 a 6 meses<br>• R$ 50 no celular e cashback no eletroposto<br>• Regra de multa e juros<br>• Formas de pagamento aceitas em cada conta','text29')+at(56,row+310,'Nomes, valores e datas nas telas são exemplos.','text29')
 h=row+430;world.innerHTML=markup+'<span class="pos" id="light29" hidden></span>';LQ.hidrata(world)
 world.querySelectorAll('[data-node29]').forEach(el=>{
 let id=el.dataset.node29,src=el
 if(map){src=document.createElement('div');src.innerHTML=screen(id)}
 el.querySelector('.branches').innerHTML=[...targets(src,id)].map(([k,t])=>btn((t==='Voltar'?'← ':k[0]===id[0]?'→ ':'↗ ')+name(k),k)).join('')+(outcomes[id]||[]).map(k=>btn('↳ '+name(k),k,['4.7','4.8','5.2','5.5'].includes(k)?'danger29':'suggest')).join('')
 })
 world.querySelectorAll('svg[width][height="256"]').forEach(s=>s.parentElement.style.zIndex=-1)
}
function apply(){world.style.transform=`translate(${x}px,${y}px) scale(${z})`;get('#pct29').textContent=Math.round(z*100)+'%'}
function scale(m,a=(innerWidth-(playing?450:0))/2,b=innerHeight/2){let f=Math.max(.035,Math.min(2.5,z*m))/z;x=a-(a-x)*f;y=b-(b-y)*f;z*=f;apply()}
function show(id,focus=true){
 current=id;menu.value=id[0]
 get('.focus29')?.classList.remove('focus29');get('[data-node29="'+id+'"],[data-lg="'+id+'"]').classList.add('focus29')
 if(focus){let p=pos[id];z=Math.min(mode===2?1:LQ.nos[id]?.82:.94,(innerHeight-225)/p.h);x=(innerWidth-(playing?450:0))/2-(p.x+195)*z;y=(mode===2?400:148)-p.y*z;apply()}
 lastV='#v29-'+id;history.replaceState(null,'',lastV)
}
function switchPage(v,hash,restore){

 if(v!==!root.hidden){closePlay();stop()}
 root.hidden=!v;document.body.classList.toggle('version29',v);sel.value=v?'v29':'b';document.title=v?'iGreen • Versão A':'iGreen • Versão B'
 if(!v){if(!restore&&nodes[hash.slice(1)])jump(hash.slice(1));return}
 if(!drawn){draw();apply()}
 if(restore&&hash===lastV)return
 if(pages[hash.slice(5)]||LQ.nos[hash.slice(5)])show(hash.slice(5))
 else{z=.52;x=20;y=86;apply();lastV='#v29'}
}
sel.onchange=()=>{
 if(root.hidden)lastB=location.hash
 const v=sel.value==='v29',hash=v?lastV:lastB
 history.pushState(null,'',hash||location.pathname+location.search);switchPage(v,hash,true)
}
const originalHash=window.onhashchange
window.onhashchange=e=>{
 const hash=location.hash,v=/^#v29(?:-|$)/.test(hash)
 if(!v&&root.hidden)return originalHash()
 if(!e)return
 if(root.hidden)lastB=new URL(e.oldURL).hash
 let restore=v!==!root.hidden&&hash===(v?lastV:lastB)
 stop();switchPage(v,hash,restore)
}
function stop(){login.para();veioDe=null;playing=running=false;panel.hidden=ask.hidden=follow.hidden=true;root.classList.remove('playing');panel.innerHTML='';get('#light29')?.setAttribute('hidden','');get('.lit29')?.classList.remove('lit29')}
function plan(id){
 if(id==='5.6')return [id]
 let j=journeys.find(a=>a.path.includes(id)&&a.path.at(-1)!==id)
 if(j)return j.path.slice(j.path.indexOf(id))
 if(id==='1.1')return journeys[0].path.slice()
 if(id[0]==='1')return [id,...journeys[1].path.slice(1)]
 return [id,...({'2.6':['2.7','4.1','4.2','4.5','4.6','3.4'],'3.3':['4.1','4.2','4.5','4.6','3.4'],'3.5':['4.6','3.4'],'3.6':['3.4'],'4.9':['4.5','4.6','3.4'],'5.1':['1.5'],'5.2':['1.5'],'5.5':['2.6'],'5.6':['1.5'],'5.7':['1.5']}[id]||[])]
}
let veioDe=null
function start(n,id){
 if(id&&LQ.nos[id])return login.ir(id)
 login.para();veioDe=null
 key=n;route=n<0?plan(id):journeys[n].path.slice();index=0;prior=[];homeId='1.1';tracking=playing=running=true
 panel.hidden=false;follow.hidden=true;root.classList.add('playing');enter()
}
function enter(){
 elapsed=0;stamp=performance.now()
 const id=route[index],p=pages[id],next=route[index+1],ratio=Math.min(.62,Math.max(.4,(innerHeight-465)/844))
 if(!next)running=false
 if(p.g===1||['3.1','3.4','5.3'].includes(id))homeId=id
 show(id,tracking)
 const ctrl=(t,c,l)=>`<button title="${l}" data-cmd="${c}" class="${c==='toggle'?'green':''}">${t}</button>`
 panel.innerHTML=`<div class="bar"><div><span class="muted">iGreen · Versão A</span><h3>${p.g}. ${labels[p.g-1]}</h3></div>${ctrl('×','close','Fechar')}</div>
 <div class="device29" style="width:${390*ratio}px;height:${Math.min(844,p.h)*ratio}px"><div style="height:${p.h*ratio}px;overflow:hidden"><div style="transform:scale(${ratio});transform-origin:0 0;width:390px">${screen(id)}</div></div></div>
 <div class="bar"><b>${name(id)}</b><small>Tela ${index+1} de ${route.length}</small></div><div class="progress"><div style="width:${100*(index+1)/route.length}%"></div></div>
 <div class="controls">${ctrl('↺','restart','Recomeçar')+ctrl('‹','prev','Anterior')+ctrl(!next?'↻':running?'Ⅱ':'▶','toggle','Tocar ou pausar')+ctrl('›','next','Próxima')+ctrl('−','minus','Mais devagar')}<span id="rate29">${speed}×</span>${ctrl('+','plus','Mais rápido')}</div>
 <label>Caminho<select id="path29">${journeys.map((a,i)=>'<option value="'+i+'">'+a.name+'</option>').join('')}${key<0?'<option value="-1">O caminho que você escolheu</option>':''}</select></label><div id="options29"></div>`
 let select=get('#path29');select.value=key;select.onchange=()=>start(+select.value,id)
 const nav=panel.querySelectorAll('.vn button')
 if(nav.length&&['2.2','2.3','2.4'].includes(id)){
 nav[0].dataset.vgo=homeId;nav[1].dataset.vgo=homeId==='1.1'?'2.1':homeId==='3.1'?'3.3':homeId==='3.4'?'3.6':'2.6'
 }
 let actions=targets(panel,id),sys=id==='1.1'?choices(id):outcomes[id]||[]
 let link=(k,t)=>btn(t,k,'exit '+(k===next?'suggest ': '')+(['4.7','4.8','5.2','5.5'].includes(k)?'danger29':''))
 get('#options29').innerHTML=(actions.size?'Nesta tela a pessoa também pode<br>'+[...actions].map(([k,t])=>link(k,t)).join(''):'')+(sys.length?'<p style="margin-top:14px">O que pode acontecer</p>'+sys.map(k=>link(k,pages[k].name)).join(''):'')
 let opts=choices(id);ask.innerHTML='';ask.hidden=true;get('.lit29')?.classList.remove('lit29')
 if(id==='4.3')opts=['4.5','4.7','4.9']
 if(next&&opts.length>1&&opts.includes(next)){
 get('[data-d29="'+pos[id].row+'"]').classList.add('lit29')
 ask.innerHTML='<h3>'+({'4.1':'Como quer pagar?','4.2':'O Pix foi confirmado?','4.3':'O cartão foi aceito?'}[id]||'O que aconteceu?')+'</h3><p>Escolha uma opção. Sem escolher, segue na marcada.</p>'+opts.map(k=>link(k,pages[k].name)).join('')
 }
 get('#light29').hidden=true;panel.scrollTop=0
}
function go(id,back=false){
 if(id in entradas)return entrar(id)
 if(LQ.nos[id]){if(!playing){return show(id)}return login.ir(id)}
 if(pages[id]&&login.ativo)return start(-1,id)
 if(!pages[id])return toast()
 if(!playing){if(back)prior.pop();return show(id)}
 if(current===id)return
 if(back)prior.pop();else prior.push(current)
 if(id!==route[index+1]){key=-1;route=route.slice(0,index+1).concat(plan(id))}
 index++;enter()
}
function toast(){
 let t=get('#toast29');t.textContent='Tela ainda não desenhada nesta versão';t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,2300)
 if(playing&&running)cmd('toggle')
}
// Login: o mesmo módulo da Versão B. Aqui só o que é próprio deste quadro.
const entradas={sair:['saiu',1],digital:['bio-ok',0],senha:['usar-senha',1]}
const entrar=k=>login.abre(entradas[k][0],entradas[k][1],{tocar:!playing||running})
const login=LQ.painel({
 titulo:'iGreen · Versão A',painel:()=>panel,escala:()=>Math.min(.68,Math.max(.4,(innerHeight-505)/844)),
 entra(){if(mode){mode=0;get('#modes29 .on')?.classList.remove('on');get('[data-mode="0"]').classList.add('on');draw()}tracking=playing=true;running=false;veioDe=null;route=[];index=0;ask.innerHTML='';panel.hidden=false;follow.hidden=true;root.classList.add('playing')},
 foco:id=>show(id,tracking),segue(){tracking=true;follow.hidden=true},
 fecha:()=>stop(),vel:()=>speed*(slow?.4:1),velocidade:()=>speed,mudaVel:f=>{speed=Math.max(.5,Math.min(16,speed*f))},
 acende:id=>get('[data-lg-d="'+id+'"]')?.classList.add('lit29'),apaga:()=>get('.lit29')?.classList.remove('lit29'),
 pergunta(s){ask.innerHTML=s||'';ask.hidden=!s||!tracking;if(!s)get('.lit29')?.classList.remove('lit29')},
 enche:p=>ask.style.setProperty('--fill',p+'%'),
 ponto(p){const d=get('#light29');if(!d)return;d.hidden=!p;if(p){d.style.left=p.x+'px';d.style.top=p.y+'px'}},
 casa({cliente,titulo,texto},tocando){const id=cliente?'1.2':'1.1';start(cliente?-1:0,id);veioDe=true;if(!tocando){running=false;get('[data-cmd=toggle]').textContent='▶'}LQ.aviso(get('.device29'),titulo,texto)}
})
function cmd(c){
 if(login.ativo&&['prev','next','toggle'].includes(c))return c==='toggle'?login.alterna():login.anda(c==='prev'?-1:1)
 if(veioDe&&index===0&&c==='prev')return login.deVolta()
 if(veioDe&&c==='restart')return login.recomeca()
 if(c==='close')return stop()
 if(c==='fit'){z=Math.min((innerWidth-(playing?465:40))/w,(innerHeight-170)/h);x=(innerWidth-(playing?450:0)-w*z)/2;y=88;apply();return}
 if(c==='less'||c==='more')return scale(c==='less'?.8:1.25)
 if(c==='slow'){slow=!slow;get('[data-cmd=slow]').classList.toggle('on',slow);return}
 if(c==='follow'){tracking=true;follow.hidden=true;show(current);return}
 if(c==='prev'||c==='next'){
 let d=c==='prev'?-1:1
 if(!playing)return show(todos[(todos.indexOf(current)+d+todos.length)%todos.length])
 if(route[index+d]){if(d<0){index--;prior.pop();enter()}else go(route[index+1])}return
 }
 if(c==='restart'||c==='toggle'&&index===route.length-1){index=0;prior=[];running=true;enter();return}
 if(c==='toggle'){running=!running;get('[data-cmd=toggle]').textContent=running?'Ⅱ':'▶';return}
 speed=Math.max(.5,Math.min(16,speed*(c==='plus'?2:.5)));get('#rate29').textContent=speed+'×'
}
function animate(now){
 requestAnimationFrame(animate)
 if(!playing||login.ativo)return
 if(running)elapsed+=Math.max(0,Math.min(now-stamp,150))*speed*(slow?.4:1)
 stamp=now
 if(!running)return
 if(elapsed>=4200)return go(route[index+1])
 const f=elapsed/4200
 if(ask.innerHTML&&tracking){ask.hidden=f<.16||f>.86;ask.style.setProperty('--fill',Math.max(0,(f-.16)/.70*100)+'%')}
 if(f>.86&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 let dot=get('#light29'),a=pos[current];dot.hidden=false;dot.style.left=(a.x+195)+'px';dot.style.top=(a.y-206+135*(f-.86)/.14)+'px'
 }
}
root.onclick=e=>{
 e.stopPropagation()
 if(moved&&e.target.closest('main')){moved=false;return}
 if(login.clique(e))return
 const target=e.target,lg=target.closest('[data-lg-run],[data-lg-ir],[data-lg-casa],[data-lg]')
 if(target!==field)hits.innerHTML=''
 if(lg){const d=lg.dataset;field.value=''
  if(d.lgRun)return login.abre(d.lgRun)
  if('lgCasa'in d){const nc=/^0\.6/.test(target.closest('[data-lg]')?.dataset.lg);stop();if(mode)get('[data-mode="0"]').click();return show(nc?'1.1':'1.2')}
  const id=d.lgIr||d.lg;if(playing)return login.ir(id)
  if(mode===2){get('[data-mode="0"]').click();return show(id)}
  return id===current&&!d.lgIr?login.ir(id):show(id)}
 const b=target.closest('button,[data-vgo]'),node=target.closest('[data-node29]')?.dataset.node29
 if(target!==field)hits.innerHTML=''
 if(b){
 let d=b.dataset
 if('mode'in d){stop();mode=+d.mode;get('#modes29 .on')?.classList.remove('on');b.classList.add('on');draw();if(mode===2){x=18;y=80;z=.48;apply()}else show(current);return}
 if('path29'in d)return start(+d.path29)
 if('run'in d){let id=d.run||current;if(LQ.nos[id])return login.ir(id);return start(journeys.findIndex(j=>j.path[0]===id),id)}
 if(d.cmd)return cmd(d.cmd)
 if(d.j29){field.value='';return go(d.j29)}
 if(d.vgo){let id=node||current
 if(node&&!playing&&d.vgo!=='back'&&pages[resolve(d.vgo,node)])prior.push(node)
 return go(resolve(d.vgo,id),d.vgo==='back')}
 }
 if(node){if(playing)go(node);else if(mode===2){mode=0;get('[data-mode="0"]').click();show(node)}else if(node===current)start(-1,node);else show(node)}
}
menu.innerHTML='<option value="0">0 · Login</option>'+labels.map((l,i)=>`<option value="${i+1}">${i+1} · ${l}</option>`).join('')
menu.onchange=()=>{stop();show(menu.value+'.1')}
field.oninput=e=>{e.stopPropagation();let norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),s=norm(field.value.trim());hits.innerHTML=s?todos.filter(id=>norm(name(id)+' '+(labels[id[0]-1]||'Login')).includes(s)).map(id=>btn(name(id),id)).join('')+LQ.busca(t=>norm(t).includes(s))||'Nenhuma tela encontrada':''}
get('main').onpointerdown=e=>{moved=false;drag=[e.clientX,e.clientY,x,y]}
function detach(){if(playing){tracking=false;ask.hidden=true;follow.hidden=false}}
window.addEventListener('pointermove',e=>{if(!drag||root.hidden)return;let [a,b,l,t]=drag,dx=e.clientX-a,dy=e.clientY-b;if(Math.abs(dx)+Math.abs(dy)>4){moved=true;x=l+dx;y=t+dy;apply();detach()}})
window.addEventListener('pointerup',()=>drag=null)
get('main').onwheel=e=>{e.preventDefault();if(e.ctrlKey||e.metaKey)scale(Math.exp(-e.deltaY*.005),e.clientX,e.clientY);else{x-=e.deltaX;y-=e.deltaY;apply();detach()}}
window.addEventListener('keydown',e=>{
 if(root.hidden)return;e.stopImmediatePropagation()
 if(e.key==='Escape'){stop();hits.innerHTML='';return}
 if(e.target.matches('input,select')){if(e.key==='Enter')hits.querySelector('button')?.click();return}
 let c={ArrowLeft:'prev',ArrowRight:'next','+':'more','=':'more','-':'less','0':'fit','/':'find',' ':playing?'toggle':''}[e.key];if(c){e.preventDefault();if(c==='find')field.focus();else cmd(c)}
},true)
if(location.hash.startsWith('#v29'))switchPage(true,location.hash,false)
requestAnimationFrame(animate)
})()
