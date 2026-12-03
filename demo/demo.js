/* Показ чата с ботом. Всё меняет через внешние команды воронки, как будет делать настоящий бот. */
(function(){
var el=document.querySelector('sales-funnel'),box=document.getElementById('demo'),ch=document.getElementById('ch'),ci=document.getElementById('ci'),rp=document.getElementById('rp'),reply=null,ME='m1';
function e(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function pl(n,a,b,c){var d=n%10,h=n%100;return d==1&&h!=11?a:d>1&&d<5&&(h<12||h>14)?b:c}
function lead(d,id){return d.leads.find(function(l){return l.id==id})}
function stages(d,l){return d.config.funnels.find(function(f){return f.id==l.funnel}).stages}
function nm(a,id){return (a.find(function(x){return x.id==id})||{name:'никто'}).name}
var CH=[{k:'day'},{k:'task',id:'l5'},{k:'win',id:'l2'},{k:'lead',id:'l1'},{k:'lead',id:'l0'}];
function lastC(l){return l.messages.filter(function(m){return m.from=='client'}).pop()}
function lastM(l){return l.messages.filter(function(x){return x.from=='client'||x.from=='manager'}).pop()}
function head(d,l){return '<b>'+e(l.name)+'</b>'+(l.telegram.username?' @'+e(l.telegram.username):'')+'\n'+e(nm(d.config.sources,l.source))}
function btn(t,a,id,v,w){return '<button data-a="'+a+'" data-id="'+e(id)+'"'+(v!=null?' data-v="'+e(v)+'"':'')+(w?' class="w"':'')+'>'+e(t)+'</button>'}
function card(c,i,d){
 if(c.k=='day'){var ws=d.leads.filter(function(l){return stages(d,l).find(function(x){return x.id==l.stage}).type=='work'}),wt=ws.filter(function(l){var m=lastM(l);return m&&m.from=='client'&&!l.bot}).length,tk=ws.filter(function(l){return l.tasks.some(function(t){return !t.done&&new Date(t.due)<new Date().setHours(23,59,59)})}).length;
  return '<div class="m"><p><b>Доброе утро, Ирина</b>\nВ работе '+ws.length+' '+pl(ws.length,'лид','лида','лидов')+'\nЖдут ответа: '+wt+'\nЗадачи на сегодня: '+tk+'</p><div class="k">'+btn('Открыть воронку','open','',null,1)+'</div></div>'}
 if(c.k=='me')return '<div class="m o"><p>'+e(c.t)+'<small>Ответ клиенту: '+e(c.n)+'</small></p></div>';
 if(c.k=='txt')return '<div class="m"><p>'+e(c.t)+'</p></div>';
 var l=lead(d,c.id);if(!l)return '';var ss=stages(d,l),s=ss.find(function(x){return x.id==l.stage}),m=lastC(l),t='',k='';
 if(c.k=='lead'){t='<b>Новый лид</b>\n'+head(d,l)+(m?'\n\n'+e((m.kind=='voice'?'Голосовое: ':'')+m.text):'')+'<small>'+e(s.name)+', '+(l.bot?'отвечает бот':'отвечает '+e(nm(d.config.team,l.assignee)))+'</small>';
  var mine=l.assignee==ME&&!l.bot;k=(mine?'':btn('Взять себе','take',l.id))+btn('Ответить','reply',l.id,null,mine)+btn('Этап','stages',l.id,i)+btn('Карточка','card',l.id)}
 if(c.k=='win'){var lf=m?24-(Date.now()-new Date(m.at))/36e5:0,an=lastM(l),ok=an&&an.from=='manager';
  t=ok?'<b>Ответ отправлен</b>\n'+head(d,l):lf>0?'<b>Осталось '+Math.max(1,Math.round(lf))+' ч на ответ</b>\n'+head(d,l)+'\n\n'+e(m.text):'<b>24 часа прошли</b>\n'+head(d,l);k=(lf>0&&!ok?btn('Ответить','reply',l.id):'')+btn('Карточка','card',l.id,null,ok||lf<=0)}
 if(c.k=='task'){var q=l.tasks[0];if(!q)return '';t=(q.done?'<b>Сделано</b>\n':new Date(q.due)>new Date()?'<b>Отложено на час</b>\n':'<b>Пора делать задачу</b>\n')+e(q.text)+'\n'+head(d,l);k=(q.done?'':btn('Сделано','done',l.id)+btn('Через час','later',l.id))+btn('Карточка','card',l.id,null,1)}
 if(c.pick){k=c.pick=='lost'?d.config.lostReasons.map(function(x){return btn(x,'lose',l.id,x+'|'+i)}).join(''):ss.map(function(x){return btn((x.id==l.stage?'✓ ':'')+x.name,'move',l.id,x.id+'|'+i)}).join('');k+=btn('Назад','unpick',l.id,i,1)}
 return '<div class="m"><p>'+t+'</p><div class="k">'+k+'</div></div>'}
function draw(end){var d=el.data;ch.innerHTML='<span class="d">Сегодня</span>'+CH.map(function(c,i){return card(c,i,d)}).join('');if(end)ch.scrollTop=ch.scrollHeight;rp.hidden=!reply;if(reply){var l=lead(d,reply);rp.firstChild.textContent='Ответ клиенту: '+(l?l.name:'')}ci.placeholder=reply?'Текст ответа':'Сообщение'}
function scr(v){box.dataset.scr=v;window.dispatchEvent(new Event('resize'));if(v=='chat')draw(1)}
ch.addEventListener('click',function(ev){var b=ev.target.closest('[data-a]');if(!b)return;var id=b.dataset.id,v=b.dataset.v,a=b.dataset.a,d=el.data,l=lead(d,id),end=false;
 if(a=='open')return scr('app');
 if(a=='card'){scr('app');el.openLead(id);return}
 if(a=='take')el.updateLead(id,{assignee:ME,bot:false});
 if(a=='reply'){reply=id;draw();ci.focus();return}
 if(a=='stages')CH[+v].pick='st';
 if(a=='unpick')delete CH[+v].pick;
 if(a=='move'||a=='lose'){var p=v.split('|'),c=CH[+p[1]];
  if(a=='lose'){el.updateLead(id,{stage:stages(d,l).find(function(x){return x.type=='lost'}).id,lostReason:p[0]});delete c.pick}
  else{var s=stages(d,l).find(function(x){return x.id==p[0]}),ms=(s.required||[]).filter(function(q){var z=l.values[q];return z==null||z===''||z==='0'});
   if(s.type=='lost')c.pick='lost';
   else if(ms.length&&s.id!=l.stage){delete c.pick;CH.push({k:'txt',t:'Чтобы перевести в «'+s.name+'», заполни в карточке: '+ms.map(function(q){return nm(d.config.fields,q)}).join(', ')});end=true}
   else{delete c.pick;el.updateLead(id,{stage:s.id})}}}
 if(a=='done'||a=='later')el.updateLead(id,{tasks:l.tasks.map(function(t,i){return i?t:a=='done'?Object.assign({},t,{done:true}):Object.assign({},t,{due:new Date(Date.now()+36e5).toISOString()})})});
 draw(end)});
rp.lastChild.onclick=function(){reply=null;draw()};
document.getElementById('cf').onsubmit=function(ev){ev.preventDefault();var t=ci.value.trim();if(!t)return;ci.value='';
 if(reply){var l=lead(el.data,reply);if(l.bot)el.updateLead(reply,{bot:false});el.receiveMessage(reply,{from:'manager',text:t,author:'Ирина'});CH.push({k:'me',t:t,n:l.name});reply=null}
 else CH.push({k:'txt',t:'Нажми «Ответить» под карточкой клиента, и сообщение уйдёт ему'});draw(1)};
document.getElementById('opn').onclick=function(){scr('app')};
document.getElementById('bk').onclick=function(){if(!window.__back())scr('chat')};
el.addEventListener('funnel-demo-chat',function(){scr('chat')});
el.addEventListener('funnel',function(ev){var nw=ev.detail.type=='lead.created';if(nw)CH.push({k:'lead',id:ev.detail.lead.id});setTimeout(function(){draw(nw)},0)});
document.querySelectorAll('[data-w]').forEach(function(b){b.onclick=function(){box.classList.toggle('wide',b.dataset.w=='1');document.querySelectorAll('[data-w]').forEach(function(x){x.setAttribute('aria-pressed',x==b)})}});
if(/^#(leads|stats|setup|approve)/.test(location.hash))scr('app');
draw(1);window.dispatchEvent(new Event('resize'));
})();
