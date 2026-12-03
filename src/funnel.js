(function(){
'use strict';
var CSS_TEXT=/*CSS*/'';
var MIN=6e4,H=36e5,DAY=864e5,now=Date.now;
var IC={chev:'M6 9l6 6 6-6',next:'M5 12h14M13 6l6 6-6 6',inbox:'M3 13h5l1.5 3h5L16 13h5M5 5h14l2 8v6H3v-6z',chart:'M4 20V10M10 20V4M16 20v-7M21 20H3',gear:'M12 9a3 3 0 100 6 3 3 0 000-6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2',check:'M5 12l5 5 9-11',plus:'M12 5v14M5 12h14',x:'M6 6l12 12M18 6L6 18',search:'M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4',bell:'M6 16V11a6 6 0 1112 0v5l2 2H4zM10 21h4',list:'M4 6h16M4 12h16M4 18h16',board:'M4 4h4v16H4zM10 4h4v10h-4zM16 4h4v13h-4z',down:'M12 5v14M6 13l6 6 6-6',up:'M12 19V5M6 11l6-6 6 6',trash:'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13',phone:'M5 4h4l2 5-3 2a12 12 0 005 5l2-3 5 2v4a1 1 0 01-1 1A16 16 0 014 5z',send:'M4 12l16-8-6 16-3-7z',bot:'M6 9h12v9H6zM12 9V5M9 13v1M15 13v1',user:'M12 4a4 4 0 100 8 4 4 0 000-8zM4 20c1-4 4-6 8-6s7 2 8 6',copy:'M9 9h11v11H9zM5 15H4V4h11v1',back:'M15 5l-7 7 7 7',grip:'M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01',bolt:'M13 3L5 14h6l-1 7 8-11h-6z',mic:'M12 3a3 3 0 00-3 3v5a3 3 0 006 0V6a3 3 0 00-3-3zM5 11a7 7 0 0014 0M12 18v3',clip:'M20 11l-8 8a5 5 0 01-7-7l8-8a3.5 3.5 0 015 5l-8 8a2 2 0 01-3-3l7-7',file:'M6 3h8l4 4v14H6zM14 3v4h4',img:'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4',more:'M5 12h.01M12 12h.01M19 12h.01'};
function ic(n){return '<svg class="i i-'+n+'" viewBox="0 0 24 24" aria-hidden="true"><path d="'+IC[n]+'"/></svg>'}
function e(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var COL=['#3f7fb5','#2f8f9d','#2f9270','#7d9634','#c08a1e','#c9652f','#b04a6f','#7a6a9c'];
var uidn=100;function uid(p){return p+(++uidn)+Math.floor(Math.random()*1e4)}
function plural(n,a,b,c){var d=n%10,h=n%100;return d==1&&h!=11?a:d>1&&d<5&&(h<12||h>14)?b:c}
function ago(ms){ms=Math.max(0,ms);return ms<H?Math.max(1,Math.round(ms/MIN))+' мин':ms<DAY?Math.round(ms/H)+' ч':Math.round(ms/DAY)+' дн'}
function when(t){var d=new Date(t),n=new Date(),tm=d.toTimeString().slice(0,5),k=Math.round((new Date(d).setHours(0,0,0,0)-n.setHours(0,0,0,0))/DAY);return (k==0?'сегодня':k==1?'завтра':k==-1?'вчера':d.toLocaleDateString('ru',{day:'numeric',month:'short'}))+' '+tm}
function ini(n){return n.split(' ').map(function(x){return x[0]||''}).slice(0,2).join('').toUpperCase()}

/* ---------- Telegram ---------- */
var TY=[{id:'bot',name:'Бот'},{id:'business',name:'Личный аккаунт'},{id:'channel',name:'Сообщения каналу'},{id:'group',name:'Группа'}];
function defNotify(){return [['lead','Новый лид','who'],['reply','Клиент написал','who'],['wait','Клиент ждёт ответа дольше 10 минут','who'],['win24','Осталось 4 часа на ответ из личного аккаунта','who'],['task','Пора делать задачу','who'],['stuck','Лид завис на этапе','head'],['block','Клиент заблокировал бота','head'],['won','Оплата','chat'],['day','Сводка утром','chat']].map(function(x){return {id:x[0],name:x[1],to:x[2],on:true}})}
var TRL={а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'e',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'h',ц:'c',ч:'ch',ш:'sh',щ:'sh',ы:'y',э:'e',ю:'yu',я:'ya',ь:'',ъ:''};
function translit(n){return n.toLowerCase().split('').map(function(c){return TRL[c]!=null?TRL[c]:c==' '?'_':c}).join('')+'_demo'}
function user(u){return String(u||'').trim().replace(/^(https?:\/\/)?(t\.me\/|telegram\.me\/)?@?/i,'').replace(/[\/?].*$/,'')}
/* ---------- данные примера ---------- */
function rule(w,a,arg,h,on){return {id:uid('r'),on:on!==false,when:w,hours:h||0,act:a,arg:arg}}
function seed(){
 var N=now();
 var T=[{id:'t1',name:'Приветствие',text:'Здравствуйте! Получили вашу заявку. Подскажите, что нужно сделать и в какие сроки?'},{id:'t2',name:'Запись на осмотр',text:'Можем подъехать на осмотр завтра. Удобно утром или после обеда?'},{id:'t3',name:'Смета готова',text:'Отправляю смету. Посмотрите, пожалуйста, отвечу на любые вопросы.'},{id:'t4',name:'Напоминание',text:'Добрый день! Удалось посмотреть смету?'}];
 var st=function(id,n,c,k,l,req,rules){return {id:id,name:n,color:COL[c],kind:k,limit:l,req:req||[],rules:rules||[]}};
 var f1={id:'f1',name:'Ремонт квартир',stages:[
  st('a1','Новый',0,'work',1,[],[rule('enter','msg','t1'),rule('idle','notify','Ирина',1)]),
  st('a2','На связи',1,'work',24,['need'],[rule('idle','task','Написать клиенту',24)]),
  st('a3','Осмотр',2,'work',72,['addr'],[rule('enter','task','Подтвердить время осмотра')]),
  st('a4','Смета отправлена',4,'work',72,['sum'],[rule('enter','msg','t3'),rule('idle','msg','t4',48)]),
  st('a5','Договор',5,'work',120,['sum','addr']),
  st('a6','Оплачено',2,'won',0,['sum'],[rule('enter','notify','Ирина')]),
  st('a7','Отказ',7,'lost',0)]};
 var f2={id:'f2',name:'Уборка',stages:[st('b1','Заявка',0,'work',1,[],[rule('enter','msg','t1')]),st('b2','Расчёт цены',3,'work',12,['need']),st('b3','Назначена дата',4,'work',96,['addr']),st('b4','Выполнено',2,'won',0),st('b5','Отказ',7,'lost',0)]};
 var D={currency:'$',currentFunnel:'f1',funnels:[f1,f2],templates:T,reasons:['Дорого','Выбрали других','Не отвечает','Передумали','Не наш район'],
  team:[{id:'m1',name:'Ирина Савчук',on:true,role:'Руководитель',tg:'irina_demo',ok:true},{id:'m2',name:'Павел Дорош',on:true,role:'Менеджер',tg:'pavel_demo',ok:true},{id:'m3',name:'Лейла Амирова',on:true,role:'Менеджер',tg:'leila_demo',ok:false}],
  fields:[{id:'need',name:'Что нужно',type:'text'},{id:'addr',name:'Адрес',type:'text'},{id:'sum',name:'Сумма',type:'number'},{id:'area',name:'Площадь, м²',type:'number'},{id:'start',name:'Когда начать',type:'date'},{id:'object',name:'Объект',type:'select',opts:'Квартира, Вилла, Офис, Кафе'}],
  bot:'ваш_бот',
  sources:[{id:'s1',name:'Бот: пост в канале',type:'bot',start:'post',on:true,funnel:'f1',who:'turn',first:'bot'},{id:'s2',name:'Бот: Telegram Ads',type:'bot',start:'ads',on:true,funnel:'f1',who:'turn',first:'bot'},{id:'s3',name:'Личный аккаунт',type:'business',on:true,funnel:'f1',who:'m3',first:'man'},{id:'s4',name:'Сообщения каналу',type:'channel',on:true,funnel:'f1',who:'turn',first:'man'},{id:'s5',name:'Группа соседей',type:'group',on:true,funnel:'f1',who:'m2',first:'man'},{id:'s6',name:'Бот: уборка',type:'bot',start:'clean',on:true,funnel:'f2',who:'turn',first:'bot'},{id:'s7',name:'Бот: QR на визитке',type:'bot',start:'qr',on:false,funnel:'f1',who:'turn',first:'man'}],
  notify:defNotify(),teamChat:'Отдел продаж',quiet:{on:true,from:'22:00',to:'08:00'},
  leads:[],fn:{},fnNote:''};
 /* имя, воронка, этап, источник, кто, сумма, что нужно, создан(дн), в этапе(ч), последнее от клиента, минут назад, задача, часов до, бот, адрес, дальний этап, причина */
 var R=[
 ['Марина Ковтун','f1','a1','s1','m2',0,'',.01,.2,'Здравствуйте, сколько стоит ремонт ванной?',9,'',0,1],
 ['Олег Журба','f1','a1','s4','m3',0,'Кухня 14 м²',.03,.7,'Кухня 14 м², нужен расчёт',41,'Прислать расчёт',-.2],
 ['Daniel Fischer','f1','a1','s3','m3',0,'',.95,22,'Hi, do you work in Rawai?',1270,'',0],
 ['Светлана Рудь','f1','a1','s2','m2',0,'',.1,2.6,'Можно фото работ?',150,'',0,1],
 ['Тимур Галеев','f1','a2','s1','m2',2400,'Ванная под ключ',1.2,18,'Да, плитку уже купили',52,'Отправить варианты сантехники',3],
 ['Анна Вельт','f1','a2','s5','m2',0,'Перекраска виллы',2.1,40,'',0,'Написать ещё раз',-5],
 ['Hugo Marchand','f1','a2','s3','m3',1800,'Терраса и перила',.8,9,'Thanks, will check tomorrow',540,'Уточнить размеры',20],
 ['Кирилл Осипов','f1','a2','s2','m3',950,'Замена дверей',1.5,20,'',0,'Прислать каталог',6,1],
 ['Евгения Лапина','f1','a3','s4','m2',6200,'Квартира 48 м²',4,26,'Ждём вас в среду',300,'Осмотр, взять лазер',18,0,'Раваи, дом 12, кв. 4'],
 ['Максим Треус','f1','a3','s1','m3',3100,'Кафе, зал и бар',5,80,'',0,'Подтвердить осмотр',-22,0,'Чалонг, ул. 8'],
 ['Нина Орлик','f1','a3','s5','m2',1450,'Балкон и окна',3,30,'Буду дома после 15',95,'',0,0,'Ката, Sea View 3'],
 ['Роман Шах','f1','a4','s1','m2',8700,'Вилла, 2 санузла',9,50,'Смотрим с женой',1500,'Спросить про смету',5,0,'Найхарн, вилла 21'],
 ['Laura Bianchi','f1','a4','s2','m3',4300,'Студия под аренду',11,96,'',0,'Напомнить про смету',-30,0,'Камала, B-204'],
 ['Игорь Панин','f1','a4','s4','m3',2750,'Офис 30 м²',6,20,'А можно без демонтажа?',35,'Пересчитать без демонтажа',2,0,'Пхукет-таун, этаж 2'],
 ['Дарья Сомова','f1','a5','s2','m2',11400,'Квартира 72 м²',15,44,'Подпишем в пятницу',700,'Встреча, договор и предоплата',46,0,'Банг Тао, корп. C'],
 ['Виктор Хмель','f1','a6','s1','m2',5200,'Ванная и кухня',24,120,'Всё отлично, спасибо',6000,'',0,0,'Раваи, 5/2'],
 ['Сона Мирзоян','f1','a6','s4','m3',3600,'Кровля террасы',21,200,'',0,'',0,0,'Чалонг, 17'],
 ['Пётр Калина','f1','a6','s5','m2',7900,'Вилла, фасад',38,700,'',0,'',0,0,'Камала, 3'],
 ['Алёна Штерн','f1','a7','s3','m3',2100,'Ванная',16,150,'Нашли дешевле',9000,'',0,0,'','a4','Дорого'],
 ['James Whitlock','f1','a7','s1','m2',900,'Перегородка',12,220,'',0,'',0,0,'','a2','Не отвечает'],
 ['Руслан Бек','f1','a7','s4','m3',0,'Бассейн',8,170,'',0,'',0,0,'','a1','Не наш район'],
 ['Ольга Финк','f1','a7','s2','m2',4800,'Студия',27,500,'',0,'',0,0,'','a4','Выбрали других'],
 ['Григорий Лях','f1','a7','s1','m3',1700,'Окна',19,380,'',0,'',0,0,'','a3','Дорого'],
 ['Полина Рыжова','f2','b1','s6','m3',0,'',.02,.4,'Нужна уборка после ремонта',22,'',0,1],
 ['Том Беккер','f2','b1','s1','m2',0,'',.2,4,'How much for 2 bedrooms?',240,'',0],
 ['Зоя Мартын','f2','b2','s6','m3',120,'Генеральная, 60 м²',1,10,'',0,'Отправить цену',1],
 ['Юлия Нагорная','f2','b3','s1','m2',95,'Вилла, 3 спальни',3,30,'Ждём в субботу',500,'Выезд бригады',28,0,'Раваи, 40'],
 ['Артём Гусь','f2','b4','s6','m3',80,'Студия',7,60,'',0,'',0,0,'Ката, 9'],
 ['Мила Штоль','f2','b5','s6','m2',0,'Химчистка',6,80,'',0,'',0,0,'','b2','Дорого']];
 R.forEach(function(r,i){
  var f=r[1]=='f1'?f1:f2,s=r[2],kind=f.stages.find(function(x){return x.id==s}).kind,cr=N-r[7]*DAY,ms=[];
  ms.push({f:'s',t:'Пришёл лид: '+D.sources.find(function(x){return x.id==r[3]}).name,at:cr});
  if(r[2]!=f.stages[0].id||r[13]){ms.push({f:'c',t:r[6]?r[6]+', нужен расчёт':(r[9]||'Здравствуйте'),at:cr+MIN});ms.push({f:'m',t:T[0].text,at:cr+4*MIN,by:r[13]?'Бот':null})}
  if(r[9]&&!(r[13]&&r[2]==f.stages[0].id))ms.push({f:'c',t:r[9],at:Math.max(N-r[10]*MIN,cr+6*MIN)});
  if(i!=2&&(r[10]>=300||r[13]&&r[10])&&ms[ms.length-1].f=='c')ms.push({f:'m',t:['Хорошо, на связи.','Отлично, записал вас.','Понял, проверю и отвечу сегодня.','Да, всё верно.','Договорились!'][i%5],at:ms[ms.length-1].at+6*MIN});
  if(i==0)ms.push({f:'c',k:'voice',d:14,t:'Здравствуйте, ванная примерно пять метров, плитку уже купили, когда сможете посмотреть?',at:N-8*MIN});if(i==8)ms.push({f:'c',k:'photo',t:'План квартиры',at:N-290*MIN});if(i==11)ms.push({f:'m',k:'file',t:'Смета, вилла 21.pdf',at:N-1490*MIN});
  D.leads.push({id:'l'+i,name:r[0],phone:i%3==0?'+66 8'+(1+i%8)+' '+(214+i*23)+' '+(1307+i*291):'',tg:{id:String(700100200+i*7919),user:i%6==4?'':translit(r[0]),blocked:i==12||i==19,started:true},funnel:r[1],stage:s,max:kind=='lost'?r[15]:s,src:r[3],who:r[4],bot:!!r[13],vals:{sum:r[5]||'',need:r[6],addr:r[14]||''},created:cr,since:N-Math.min(r[8]*H,r[7]*DAY),reason:r[16]||'',resp:3+i*7%23,msgs:ms,tasks:r[11]?[{id:uid('k'),t:r[11],at:N+r[12]*H,done:false}]:[]});
 });
 return D}

/* ---------- обмен данными с программой-хозяином ---------- */
function clone(x){return JSON.parse(JSON.stringify(x))}
function ts(v,d){if(v==null||v==='')return d;var t=typeof v=='number'?v:+new Date(v);return isNaN(t)?d:t}
function iso(t){return new Date(t).toISOString()}
var FROM={client:'c',manager:'m',note:'n',system:'s'},FROMB={c:'client',m:'manager',n:'note',s:'system'};
function pubTg(t){return {id:t.id||null,username:t.user||null,blocked:!!t.blocked,started:t.started!==false}}
function pubLead(l){return {id:l.id,name:l.name,phone:l.phone,telegram:pubTg(l.tg),funnel:l.funnel,stage:l.stage,maxStage:l.max,source:l.src,assignee:l.who,bot:l.bot,values:clone(l.vals),createdAt:iso(l.created),stageSince:iso(l.since),lostReason:l.reason||null,
 messages:l.msgs.map(function(m){return {id:m.id,from:FROMB[m.f]||'system',kind:m.k||'text',duration:m.d||undefined,url:m.u||undefined,text:m.t,at:iso(m.at),author:m.by||null}}),tasks:l.tasks.map(function(t){return {id:t.id,text:t.t,due:iso(t.at),done:!!t.done}})}}
function pubConfig(D){return clone({currency:D.currency,bot:D.bot,notify:D.notify,teamChat:D.teamChat,quiet:D.quiet,funnels:D.funnels.map(function(f){return {id:f.id,name:f.name,stages:f.stages.map(function(s){return {id:s.id,name:s.name,type:s.kind,color:s.color,limitHours:s.limit,required:s.req,rules:s.rules.map(function(r){return {id:r.id,on:r.on,when:r.when,hours:r.hours,action:r.act,value:r.arg}})}})}}),fields:D.fields,sources:D.sources,team:D.team,lostReasons:D.reasons,templates:D.templates})}
function okColor(c,i){return /^#[0-9a-f]{3,8}$/i.test(c||'')?c:COL[i%COL.length]}
function defStages(){return [['new','Новый','work'],['talk','В работе','work'],['offer','Предложение','work'],['won','Успех','won'],['lost','Отказ','lost']].map(function(x,i){return {id:x[0],name:x[1],type:x[2],color:COL[[0,1,4,2,7][i]],limitHours:x[2]=='work'?24:0}})}
function fromConfig(c){c=c||{};var fs=c.funnels&&c.funnels.length?c.funnels:[{id:'main',name:'Продажи',stages:defStages()}];
 return {currency:c.currency||'$',bot:user(c.bot),notify:clone(c.notify&&c.notify.length?c.notify:defNotify()),teamChat:c.teamChat||'',quiet:Object.assign({on:false,from:'22:00',to:'08:00'},c.quiet),funnels:fs.map(function(f){return {id:String(f.id),name:String(f.name||'Воронка'),stages:(f.stages&&f.stages.length?f.stages:defStages()).map(function(s,i){return {id:String(s.id),name:String(s.name||'Этап'),color:okColor(s.color,i),kind:s.type=='won'||s.type=='lost'?s.type:'work',limit:Math.max(0,+s.limitHours||0),req:(s.required||[]).slice(),rules:(s.rules||[]).map(function(r){return {id:r.id||uid('r'),on:r.on!==false,when:r.when||'enter',hours:+r.hours||0,act:r.action||'task',arg:r.value==null?'':r.value}})}})}}),
 fields:clone(c.fields&&c.fields.length?c.fields:[{id:'need',name:'Что нужно',type:'text'},{id:'addr',name:'Адрес',type:'text'},{id:'sum',name:'Сумма',type:'number'}]),
 sources:clone(c.sources&&c.sources.length?c.sources:[{id:'bot',name:'Бот',type:'bot',start:'',on:true,funnel:String(fs[0].id),who:'turn',first:'man'}]),team:clone(c.team||[]),reasons:clone(c.lostReasons||['Дорого','Не отвечает','Передумали']),templates:clone(c.templates||[]),leads:[],fn:{},fnNote:''}}
function fromLead(x,D){var f=D.funnels.find(function(q){return q.id==x.funnel})||D.funnels[0],s=f.stages.find(function(q){return q.id==x.stage})||f.stages[0],N=Date.now(),cr=ts(x.createdAt,N);
 var ms=(x.messages||[]).map(function(m){return {id:m.id||uid('g'),f:FROM[m.from]||'s',k:m.kind&&m.kind!='text'?m.kind:undefined,d:m.duration,u:m.url,t:String(m.text||''),at:ts(m.at,cr),by:m.author||undefined}}).sort(function(a,b){return a.at-b.at});
 if(!ms.length)ms=[{id:uid('g'),f:'s',t:'Лид создан',at:cr}];
 var c=ms.find(function(m){return m.f=='c'}),a=c&&ms.find(function(m){return m.f=='m'&&m.at>=c.at});
 var mx=x.maxStage&&f.stages.some(function(q){return q.id==x.maxStage})?x.maxStage:s.kind=='lost'?f.stages[0].id:s.id;
 return {id:String(x.id==null?uid('l'):x.id),name:String(x.name||'Без имени'),phone:String(x.phone||''),tg:tgIn(x.telegram),funnel:f.id,stage:s.id,max:mx,src:x.source||(D.sources[0]||{}).id||'',who:x.assignee||'',bot:!!x.bot,vals:Object.assign({},x.values),created:cr,since:ts(x.stageSince,cr),reason:x.lostReason||'',resp:a?Math.max(1,Math.round((a.at-c.at)/MIN)):null,msgs:ms,tasks:(x.tasks||[]).map(function(t){return {id:t.id||uid('k'),t:String(t.text||''),at:ts(t.due,N),done:!!t.done}})}}
function tgIn(t){t=t||{};return {id:t.id==null?'':String(t.id),user:user(t.username),blocked:!!t.blocked,started:t.started!==false}}
function build(d){var D=fromConfig(d&&d.config);D.leads=((d&&d.leads)||[]).map(function(l){return fromLead(l,D)});D.currentFunnel=(d&&d.funnel)||D.funnels[0].id;return D}

/* ---------- один экземпляр воронки ---------- */
function create(host,root,O){
var D=null,box0=null;
function money(v){return +v?e(D.currency)+Number(v).toLocaleString('ru').replace(/\u00a0/g,' '):''}
var undoEl=null,undoState=null,lastJ='',base=null,outbox=[];
function cfgJ(){return JSON.stringify(pubConfig(D))}
function rebase(){var m={};D.leads.forEach(function(l){l.msgs.forEach(function(x){x.id=x.id||uid('g')});m[l.id]=JSON.stringify(l)});base={leads:m,cfg:cfgJ()};lastJ=JSON.stringify(D)}
function emit(type,d){d.type=type;host.dispatchEvent(new CustomEvent('funnel',{detail:d,bubbles:true,composed:true}))}
function flush(){outbox.splice(0).forEach(function(o){clearTimeout(o.t);sendOut(o)})}
function sendOut(o){var l=L(o.lead);if(l&&l.msgs.some(function(m){return m.id==o.msg.id}))emit('message.send',sendEv(l,o.msg,true))}
var files={};
function sendEv(l,m,auto){return {leadId:l.id,messageId:m.id,text:m.k?'':m.t,auto:auto,kind:m.k||'text',file:files[m.id]||null,channel:chan(l),telegramId:l.tg.id||null}}
function outMsgs(l,ms){ms.forEach(function(m){if(m.f=='m'){if(m.by=='Автоматически'){var o={lead:l.id,msg:m};o.t=setTimeout(function(){outbox.splice(outbox.indexOf(o),1);sendOut(o)},O.undoMs);outbox.push(o)}else emit('message.send',sendEv(l,m,false))}if(m.f=='n')emit('note.added',{leadId:l.id,text:m.t})})}
var PUBK={name:'name',phone:'phone',src:'source',who:'assignee',bot:'bot',funnel:'funnel',vals:'values',reason:'lostReason'};
function save(){
 var old=base;D.leads.forEach(function(l){l.msgs.forEach(function(x){x.id=x.id||uid('g')})});
 var j=JSON.stringify(D);if(undoEl&&undoState&&j!=undoState){undoEl.remove();undoEl=null}
 if(j===lastJ)return;rebase();
 if(O.storageKey)try{localStorage.setItem(O.storageKey,j)}catch(x){}
 if(!old)return;
 D.leads.forEach(function(l){var was=old.leads[l.id];if(!was){emit('lead.created',{lead:pubLead(l)});outMsgs(l,l.msgs);return}if(was===base.leads[l.id])return;
  var o=JSON.parse(was);
  if(o.stage!=l.stage)emit('lead.moved',{leadId:l.id,funnel:l.funnel,from:o.stage,to:l.stage,lostReason:l.reason||null});
  outMsgs(l,l.msgs.slice(o.msgs.length));
  if(JSON.stringify(o.tasks)!=JSON.stringify(l.tasks))emit('lead.tasks',{leadId:l.id,tasks:pubLead(l).tasks});
  var ch={},any=false;Object.keys(PUBK).forEach(function(k){if(JSON.stringify(o[k])!=JSON.stringify(l[k])){ch[PUBK[k]]=l[k];any=true}});
  if(JSON.stringify(o.tg)!=JSON.stringify(l.tg)){ch.telegram=pubTg(l.tg);any=true}if(any)emit('lead.updated',{leadId:l.id,changes:JSON.parse(JSON.stringify(ch))})});
 Object.keys(old.leads).forEach(function(id){if(!base.leads[id])emit('lead.deleted',{leadId:id})});
 if(old.cfg!=base.cfg)emit('config.changed',{config:pubConfig(D)})}
var S={view:'leads',stage:'all',lead:null,tab:'chat',mode:'list',q:'',src:'',who:'',sort:'fresh',sel:{},gate:null,setTab:'stages',setStage:'a4',setOpen:false,del:null,period:90,add:false,draft:{},note:false,newId:null,newFunnel:false,sheet:null,find:false,srcOpen:null,narrow:false};

/* ---------- можно ли писать клиенту ---------- */
function chan(l){return by(D.sources,l.src).type||'bot'}
function lastC(l){return l.msgs.filter(function(m){return m.f=='c'}).pop()}
function left24(l){var c=lastC(l);return c?24*H-(now()-c.at):0}
function canSend(l){
 if(l.tg.blocked)return {ok:false,t:chan(l)=='business'?'Клиент заблокировал этот аккаунт':'Клиент заблокировал бота',a:chan(l)=='business'?'':'open'};
 var c=chan(l);
 if(l.tg.started===false)return {ok:false,t:'Клиент ещё не нажал Start. Бот не пишет первым',a:'invite'};
 if(c=='business'&&left24(l)<=0)return {ok:false,t:'Клиент молчит больше 24 часов. Пиши из своего Telegram',a:'open'};
 if(c=='group')return {ok:true,t:'Ответ увидят все в группе',a:'invite'};
 if(c=='business'&&left24(l)<4*H)return {ok:true,t:'На ответ осталось '+ago(left24(l)),a:''};
 return {ok:true,t:'',a:''}}
function botLink(st){return 'https://t.me/'+(D.bot||'')+(st?'?start='+st:'')}
function handle(l){return l.tg.user?'@'+l.tg.user:l.tg.id?'Telegram ID '+l.tg.id:'без Telegram'}
function blockedNote(l){var c=canSend(l);if(c.ok&&chan(l)!='group')return false;log(l,'Автосообщение не отправлено: '+(c.ok?'чат в группе':c.t.charAt(0).toLowerCase()+c.t.slice(1)));return true}
function canBar(l){var c=canSend(l);if(!c.t)return '';return '<div class="owner'+(c.ok?'':' no')+'"><span class="grow">'+e(c.t)+'</span>'+(c.a=='open'&&l.tg.user?'<button class="btn" data-act="openTg" data-id="'+e(l.id)+'">Открыть чат</button>':c.a=='invite'&&D.bot?'<button class="btn" data-act="invite">Ссылка на бота</button>':'')+'</div>'}
var prev={};
function safe(u){return /^(https:|blob:|\/[^\/])/i.test(u||'')?u:''}
function bubble(m){if(m.k=='voice')return '<span class="vo"><span class="play">'+ic('mic')+'</span><i></i><b>'+Math.floor((m.d||0)/60)+':'+('0'+(m.d||0)%60).slice(-2)+'</b></span>'+(safe(m.u)?'<audio controls preload="none" src="'+e(safe(m.u))+'"></audio>':'')+(m.t?'<span class="tr_">'+e(m.t)+'</span>':'');
 if(m.k=='photo'){var u=prev[m.id]||safe(m.u);return (u?'<img class="ph" alt="'+e(m.t||'Фото')+'" src="'+e(u)+'">':'<span class="ph none">'+ic('img')+'</span>')+(m.t?e(m.t):'')}
 if(m.k=='file')return '<span class="row">'+ic('file')+(safe(m.u)?'<a href="'+e(safe(m.u))+'" target="_blank" rel="noopener">'+e(m.t)+'</a>':'<span>'+e(m.t)+'</span>')+'</span>';
 if(m.k=='contact')return '<span class="row">'+ic('phone')+e(m.t)+'</span>';return e(m.t)}
function preview(m){return (m.k=='voice'?'Голосовое: ':m.k=='photo'?'Фото: ':m.k=='file'?'Файл: ':'')+m.t}
/* ---------- выборки ---------- */
function F(){return D.funnels.find(function(f){return f.id==D.currentFunnel})||D.funnels[0]}
function sg(id,f){return (f||F()).stages.find(function(s){return s.id==id})}
function L(id){return D.leads.find(function(l){return l.id==id})}
function inF(){return D.leads.filter(function(l){return l.funnel==F().id})}
function by(a,id){return a.find(function(x){return x.id==id})||{name:'Не назначен'}}
function nextT(l){return l.tasks.filter(function(t){return !t.done}).sort(function(a,b){return a.at-b.at})[0]}
function flag(l){var s=sg(l.stage,D.funnels.find(function(f){return f.id==l.funnel}));if(!s||s.kind!='work')return null;if(l.tg.blocked)return ['b',chan(l)=='business'?'Заблокировал аккаунт':'Заблокировал бота'];
 var last=l.msgs.filter(function(m){return m.f=='c'||m.f=='m'}).pop();
 if(last&&last.f=='c'&&!l.bot){if(chan(l)=='business'&&left24(l)>0&&left24(l)<4*H)return ['b','Осталось '+ago(left24(l))+' на ответ'];return ['b','Ждёт ответа '+ago(now()-last.at)]}
 var t=nextT(l);if(t&&t.at<now())return ['b','Задача просрочена'];
 if(s.limit&&now()-l.since>s.limit*H)return ['w','Стоит '+ago(now()-l.since)];return null}
function match(l){if(S.src&&l.src!=S.src)return false;if(S.who&&l.who!=S.who)return false;
 if(S.q){var q=S.q.toLowerCase();if((l.name+' @'+l.tg.user+' '+l.tg.id+' '+l.phone+' '+(l.vals.need||'')+' '+(l.vals.addr||'')).toLowerCase().indexOf(q)<0)return false}return true}
function shown(){var a=inF().filter(match);
 if(S.stage=='flag')a=a.filter(flag);else if(S.stage=='mine')a=a.filter(function(l){var t=nextT(l);return t&&t.at<new Date().setHours(23,59,59)&&sg(l.stage).kind=='work'});
 else if(S.stage!='all')a=a.filter(function(l){return l.stage==S.stage});else if(S.mode=='list')a=a.filter(function(l){return sg(l.stage).kind=='work'});
 return a.sort(S.sort=='sum'?function(x,y){return (+y.vals.sum||0)-(+x.vals.sum||0)}:S.sort=='stuck'?function(x,y){return x.since-y.since}:function(x,y){return y.msgs[y.msgs.length-1].at-x.msgs[x.msgs.length-1].at})}
function reached(ls,f){var w=f.stages.filter(function(s){return s.kind!='lost'});var ix={};w.forEach(function(s,i){ix[s.id]=i});
 return w.map(function(s,i){return ls.filter(function(l){return (ix[l.max]==null?0:ix[l.max])>=i}).length})}
function opts(a,v,first){return (first!=null?'<option value="">'+e(first)+'</option>':'')+a.map(function(x){var id=x.id!=null?x.id:x,n=x.name||x;return '<option value="'+e(id)+'"'+(id==v?' selected':'')+'>'+e(n)+'</option>'}).join('')}

/* ---------- экраны ---------- */
function top_(){var nv=[['leads','inbox','Лиды'],['stats','chart','Аналитика'],['set','gear','Настройка'],['fn','check','Утверждение']];
 nv=nv.filter(function(n){return has(n[0])});var ns=S.narrow;if(ns&&S.find)return '<header class="top"><label class="srch">'+ic('search')+'<span class="sr">Поиск</span><input class="in" id="q" data-inp="q" enterkeyhint="search" placeholder="Имя, @имя, адрес" value="'+e(S.q)+'"></label><button class="btn g ic" data-act="find" aria-label="Закрыть поиск">'+ic('x')+'</button>'+navH(nv)+'</header>';
 return '<header class="top"><select class="in fun" id="funSel" data-chg="funnel" aria-label="Воронка">'+opts(D.funnels,F().id)+''+(has('set')?'<option value="+">Новая воронка…</option>':'')+'</select>'+
 navH(nv)+(ns?'<button class="btn g ic" data-act="find" aria-label="Поиск" style="margin-left:auto">'+ic('search')+(S.q?'<span class="sr">включён</span>':'')+'</button>':'<label class="srch">'+ic('search')+'<span class="sr">Поиск</span><input class="in" id="q" data-inp="q" placeholder="Имя, @имя, адрес" value="'+e(S.q)+'"></label>')+
 (O.testLead?'<button class="btn'+(ns?' g ic':'')+'" data-act="sim" aria-label="Тест-лид" title="Показать, как приходит новый лид">'+ic('bell')+(ns?'':'Тест-лид')+'</button>':'')+
 (ns?'':'<button class="btn p" data-act="add">'+ic('plus')+'Лид</button>')+'</header>'}
function has(v){return O.sections.indexOf(v)>=0}
function navH(nv){return nv.length<2?'':'<nav class="nav" aria-label="Разделы" style="grid-template-columns:repeat('+nv.length+',1fr)">'+nv.map(function(n){return '<button data-act="view" data-id="'+n[0]+'"'+(S.view==n[0]?' aria-current="page"':'')+' aria-label="'+n[2]+'">'+ic(n[1])+'<span>'+n[2]+'</span></button>'}).join('')+'</nav>'}
function stagesCol(){var f=F(),ls=inF(),mx=Math.max.apply(0,f.stages.map(function(s){return s.kind=='lost'?0:ls.filter(function(l){return l.stage==s.id}).length}).concat(1)),rc=reached(ls,f),wi=-1;
 var h='<aside class="col stages" data-scroll="stg" aria-label="Этапы">';
 [['all','Все в работе','inbox',ls.filter(function(l){return sg(l.stage).kind=='work'}).length],['flag','Требуют внимания','bell',ls.filter(flag).length],['mine','Задачи на сегодня','check',ls.filter(function(l){var t=nextT(l);return t&&t.at<new Date().setHours(23,59,59)&&sg(l.stage).kind=='work'}).length]].forEach(function(x){h+='<button class="fold" data-act="stage" data-id="'+x[0]+'"'+(S.stage==x[0]?' aria-current="true"':'')+'>'+ic(x[2])+x[1]+'<span class="n '+(x[0]=='flag'&&x[3]?'tag b':'mut')+'">'+x[3]+'</span></button>'});
 h+='<div class="sep"></div>';var prev=null;
 f.stages.forEach(function(s){var a=ls.filter(function(l){return l.stage==s.id}),sum=a.reduce(function(t,l){return t+(+l.vals.sum||0)},0),fl=a.filter(flag).length;
  if(s.kind!='lost'){wi++;if(prev)h+='<div class="conv" title="Доля лидов, дошедших до следующего этапа">'+ic('down')+(rc[wi-1]?Math.round(rc[wi]/rc[wi-1]*100):0)+'%</div>'}else h+='<div class="sep"></div>';
  h+='<div class="stw"><button class="st" style="--c:'+e(s.color)+'" data-act="stage" data-id="'+e(s.id)+'" data-drop="'+e(s.id)+'"'+(S.stage==s.id?' aria-current="true"':'')+'><span class="bar" style="transform:scaleX('+(s.kind=='lost'?0:a.length/mx)+')"></span><span class="dot"></span><span class="nm cut">'+e(s.name)+'</span><span class="ct">'+a.length+'</span><span class="sm"><span>'+(money(sum)||'без суммы')+'</span>'+(fl?'<span style="color:var(--bad)">'+fl+' '+plural(fl,'ждёт','ждут','ждут')+'</span>':'')+'</span></button>'+(has('set')?'<button class="gear" data-act="editStage" data-id="'+e(s.id)+'" aria-label="Настроить этап '+e(s.name)+'">'+ic('gear')+'</button>':'')+'</div>';prev=s});
 return h+(has('set')?'<div class="sep"></div><button class="fold fmt" data-act="addStage">'+ic('plus')+'Добавить этап</button>':'')+'</aside>'}
function nextStage(l){var w=fOf(l).stages.filter(function(x){return x.kind!='lost'}),i=w.findIndex(function(x){return x.id==l.stage});return i<0?null:w[i+1]||null}
function fOf(l){return D.funnels.find(function(x){return x.id==l.funnel})}
function listRow(l){if(S.narrow)return rowN(l);var t=nextT(l),fl=flag(l),s=sg(l.stage),last=l.msgs.filter(function(m){return m.f=='c'||m.f=='m'}).pop();
 return '<div class="lr'+(S.lead==l.id?' on':'')+(S.newId==l.id?' new':'')+'" '+(S.narrow?'':'draggable="true" ')+'data-lead="'+e(l.id)+'" data-act="lead" data-id="'+e(l.id)+'"><span class="ckw"><input type="checkbox" id="ck'+e(l.id)+'" data-chg="sel" data-id="'+e(l.id)+'" aria-label="Выбрать '+e(l.name)+'"'+(S.sel[l.id]?' checked':'')+'></span><span class="av">'+e(ini(l.name))+'</span>'+
 '<div class="who" style="min-width:0"><button class="nm cut" style="display:block;max-width:100%" data-act="lead" data-id="'+e(l.id)+'">'+e(l.name)+'</button><div class="sub cut">'+e(last?preview(last):l.vals.need||handle(l))+'</div></div>'+
 '<div class="nx row wrap" style="gap:4px 6px">'+(S.stage=='all'||S.stage=='flag'||S.stage=='mine'?'<span class="tag"><span class="dot" style="--c:'+e(s.color)+'"></span>'+e(s.name)+'</span>':'')+(fl?'<span class="tag '+fl[0]+'">'+fl[1]+'</span>':'')+(s.kind=='lost'?'<span class="tag">'+e(l.reason||'Без причины')+'</span>':'')+(t&&!(fl&&fl[0]=='b')?'<span class="sub cut" style="max-width:100%">'+e(t.t)+', '+when(t.at)+'</span>':'')+'</div>'+
 '<div class="sum">'+money(l.vals.sum)+'</div><div class="rt"><span>'+e(by(D.sources,l.src).name)+'</span><span class="row" style="gap:4px">'+(l.bot?ic('bot')+'Бот':e(by(D.team,l.who).name.split(' ')[0]))+'</span></div></div>'}
function rowN(l){var t=nextT(l),fl=flag(l),s=sg(l.stage),nx=nextStage(l),last=l.msgs.filter(function(m){return m.f=='c'||m.f=='m'}).pop();
 return '<div class="swp" data-swipe="'+e(l.id)+'"'+(nx?' data-next="1"':'')+'><div class="un" aria-hidden="true"><span>'+ic('check')+'<span class="cut">'+(nx?e(nx.name):'')+'</span></span><span>Этап'+ic('list')+'</span></div><div class="lr'+(S.newId==l.id?' new':'')+'" data-act="lead" data-id="'+e(l.id)+'"><span class="av">'+e(ini(l.name))+'</span><div class="who" style="min-width:0"><button class="nm cut" style="display:block;max-width:100%" data-act="lead" data-id="'+e(l.id)+'">'+e(l.name)+'</button><div class="sub cut">'+e(last?preview(last):l.vals.need||handle(l))+'</div></div><div class="nx row wrap" style="gap:4px 6px">'+(S.stage=='all'||S.stage=='flag'||S.stage=='mine'?'<span class="tag"><span class="dot" style="--c:'+e(s.color)+'"></span>'+e(s.name)+'</span>':'')+(fl?'<span class="tag '+fl[0]+'">'+fl[1]+'</span>':s.kind=='lost'?'<span class="tag">'+e(l.reason||'Без причины')+'</span>':t?'<span class="sub cut" style="max-width:100%">'+e(t.t)+'</span>':'')+'</div><div class="sum">'+money(l.vals.sum)+'</div><div class="rt"><button class="qk" data-act="stSheet" data-id="'+e(l.id)+'" aria-label="Перевести '+e(l.name)+'">'+ic('more')+'</button></div></div></div>'}
function kcard(l){var fl=flag(l);return '<div class="kc'+(S.lead==l.id?' on':'')+'" '+(S.narrow?'':'draggable="true" ')+'data-lead="'+e(l.id)+'" data-act="lead" data-id="'+e(l.id)+'" tabindex="0" role="button"><div class="row"><b class="grow cut" style="font-weight:600">'+e(l.name)+'</b><span>'+money(l.vals.sum)+'</span></div>'+(l.vals.need?'<div class="mut cut">'+e(l.vals.need)+'</div>':'')+'<div class="row wrap">'+(fl?'<span class="tag '+fl[0]+'">'+fl[1]+'</span>':'')+'<span class="mut" style="font-size:12px;margin-left:auto">'+e(by(D.sources,l.src).name)+'</span></div></div>'}
function mid(){var a=shown(),f=F(),n=Object.keys(S.sel).filter(function(k){return S.sel[k]}).length;
 var ttl=S.stage=='all'?'Все в работе':S.stage=='flag'?'Требуют внимания':S.stage=='mine'?'Задачи на сегодня':(sg(S.stage)||{}).name;
 var h='<section class="mid"><div class="bar1"><h2 style="margin-right:auto">'+e(ttl)+'</h2>'+
 (S.narrow?'<button class="chip" data-act="fltSheet" aria-pressed="'+!!(S.src||S.who)+'">Фильтр'+(S.src||S.who?' '+((S.src?1:0)+(S.who?1:0)):'')+'</button>':'<select class="in" id="fs" data-chg="src" aria-label="Источник">'+opts(D.sources,S.src,'Источники')+'</select><select class="in" id="fw" data-chg="who" aria-label="Менеджер">'+opts(D.team,S.who,'Менеджеры')+'</select>'+
 (S.mode=='list'?'<select class="in" id="fo" data-chg="sort" aria-label="Порядок">'+opts([{id:'fresh',name:'Свежие'},{id:'sum',name:'По сумме'},{id:'stuck',name:'Долго стоят'}],S.sort)+'</select>':''))+
 '<div class="seg"><button data-act="mode" data-id="list" aria-pressed="'+(S.mode=='list')+'">'+ic('list')+(S.narrow?'<span class="sr">Список</span>':'Список')+'</button><button data-act="mode" data-id="board" aria-pressed="'+(S.mode=='board')+'">'+ic('board')+(S.narrow?'<span class="sr">Доска</span>':'Доска')+'</button></div></div>';
 if(S.mode=='board'){var all=inF().filter(match);if(S.stage=='flag')all=all.filter(flag);if(S.stage=='mine')all=shown();h+='<div class="board" data-scroll="brd">'+f.stages.map(function(s){var ls=all.filter(function(l){return l.stage==s.id});return '<div class="bc" data-drop="'+e(s.id)+'"><header><span class="dot" style="--c:'+e(s.color)+'"></span><span class="grow cut">'+e(s.name)+'</span><span class="mut">'+ls.length+'</span></header><div class="ls" data-scroll="bc'+e(s.id)+'">'+ls.map(kcard).join('')+'</div></div>'}).join('')+'</div>'}
 else{if(n)h+='<div class="bulk"><b style="font-weight:600">Выбрано '+n+'</b><select class="in" id="bm" data-chg="bulkMove" aria-label="Перевести">'+opts(f.stages,'','Перевести в…')+'</select><select class="in" id="bw" data-chg="bulkWho" aria-label="Назначить">'+opts(D.team,'','Назначить…')+'</select><button class="btn g" data-act="clearSel">Снять выбор</button></div>';
 h+='<div class="col grow" data-scroll="lst">'+(a.length?a.map(listRow).join(''):'<div class="empty"><b style="color:var(--ink)">'+(S.q||S.src||S.who?'По этим условиям лидов нет':'Здесь пока пусто')+'</b>'+(S.q||S.src||S.who?'<button class="btn" data-act="clearF">Сбросить поиск и фильтры</button>':'<button class="btn" data-act="add">'+ic('plus')+'Добавить лида</button>')+'</div>')+'</div>'}
 return h+'</section>'}
function fieldIn(f,v,attr){var id='fi'+f.id+(attr.indexOf('draft')>0?'d':attr.indexOf('gate')>0?'g':'');return '<label class="lab'+(f.type=='text'?' full':'')+'">'+e(f.name)+(f.type=='select'?'<select class="in" id="'+id+'" '+attr+' data-f="'+e(f.id)+'">'+opts((f.opts||'').split(',').map(function(x){return x.trim()}).filter(Boolean),v,'Не выбрано')+'</select>':'<input class="in" id="'+id+'" '+attr+' data-f="'+e(f.id)+'" type="'+(f.type=='number'?'number':f.type=='date'?'date':'text')+'" value="'+e(v)+'">')+'</label>'}
function card(){var l=L(S.lead);if(!l)return '';var f=D.funnels.find(function(x){return x.id==l.funnel}),s=sg(l.stage,f),w=f.stages.filter(function(x){return x.kind!='lost'}),ci=w.indexOf(s),nx=ci>=0?w[ci+1]:null,lost=f.stages.find(function(x){return x.kind=='lost'}),fl=flag(l);
 var h='<aside class="lc" aria-label="Карточка лида"><div class="hd"><div class="row"><input class="ttl" id="lname" data-chg="lname" aria-label="Имя" value="'+e(l.name)+'"><button class="btn g ic" data-act="delLead" aria-label="Удалить лида">'+ic('trash')+'</button><button class="btn g ic" data-act="close" aria-label="Закрыть">'+ic('x')+'</button></div>'+
 '<div class="row wrap" style="gap:4px 10px;color:var(--ink2);font-size:13px;margin-top:-8px"><button class="lnk" data-act="openTg" data-id="'+e(l.id)+'">'+e(handle(l))+'</button>'+(l.phone?'<span>'+e(l.phone)+'</span>':'')+'<span>'+e(by(D.sources,l.src).name)+'</span>'+(l.vals.sum?'<b style="color:var(--ink)">'+money(l.vals.sum)+'</b>':'')+(fl?'<span class="tag '+fl[0]+'">'+fl[1]+'</span>':'')+'</div>'+
 '<div><div class="path" role="group" aria-label="Этапы">'+w.map(function(x,i){return '<button style="--c:'+(s.kind=='lost'?'var(--line2)':e(s.color))+'" class="'+(i<=ci?'done ':'')+(i==ci?'cur':'')+'" data-act="move" data-id="'+e(x.id)+'" title="'+e(x.name)+'" aria-label="Перевести в '+e(x.name)+'"></button>'}).join('')+'</div>'+
 '<div class="row wrap" style="margin-top:5px"><select class="in" id="cst" style="width:auto;flex:1 1 130px;font-weight:600" data-chg="cardStage" aria-label="Этап">'+opts(f.stages,l.stage)+'</select>'+(nx?'<button class="btn p" data-act="move" data-id="'+nx.id+'" style="flex:0 1 auto;min-width:0"><span class="cut">Дальше: '+e(nx.name)+'</span></button>':'')+(lost&&s.kind=='work'?'<button class="btn bad" data-act="move" data-id="'+lost.id+'">Отказ</button>':'')+'</div></div>'+(s.kind=='lost'&&!S.gate?'<div class="row"><span class="mut">Причина</span><select class="in" id="rsn" data-chg="reason">'+opts(D.reasons,l.reason,'Не указана')+'</select></div>':'');
 if(S.narrow)h=cardHead(l,f,s,w,ci,nx,fl,lost);
 if(S.gate&&S.gate.id==l.id){var g=sg(S.gate.stage,f);h+='<div class="gate">'+(g.kind=='lost'?'<b>Почему отказ?</b><div class="row wrap">'+D.reasons.map(function(r){return '<button class="chip" data-act="lose" data-id="'+e(r)+'">'+e(r)+'</button>'}).join('')+'</div><button class="btn" data-act="gateX" style="align-self:flex-start">Отмена</button>':'<b>Для этапа «'+e(g.name)+'» заполни</b><div class="fgrid">'+S.gate.miss.map(function(id){return fieldIn(by(D.fields,id),l.vals[id],'data-chg="gate"')}).join('')+'</div><div class="row"><button class="btn p" data-act="gateOk">Перевести</button><button class="btn" data-act="gateX">Отмена</button></div>')+'</div>'}
 h+='</div><div class="tabs" role="tablist">'+[['chat','Переписка'],['tasks','Задачи'],['data','Данные'],['hist','История']].map(function(x){var n=x[0]=='tasks'?l.tasks.filter(function(t){return !t.done}).length:0;return '<button role="tab" data-act="tab" data-id="'+x[0]+'" aria-selected="'+(S.tab==x[0])+'">'+x[1]+(n?' '+n:'')+'</button>'}).join('')+'</div>';
 if(S.tab=='chat'){h+='<div class="bd" data-scroll="chat" data-end="1">'+l.msgs.map(function(m){return '<div class="msg '+m.f+(m.k?' at':'')+'">'+bubble(m)+(m.f=='s'?' · '+when(m.at):'<small>'+(m.by?e(m.by)+', ':m.f=='n'?'Заметка, ':'')+when(m.at)+'</small>')+'</div>'}).join('')+'</div>'+
  (S.narrow?compN(l):'<div class="comp">'+canBar(l)+'<div class="owner">'+(l.bot?ic('bot')+'<span class="grow">Переписку ведёт бот</span><button class="btn" data-act="bot">Взять на себя</button>':ic('user')+'<span class="grow cut">Ведёт '+e(by(D.team,l.who).name)+'</span>'+(canSend(l).ok&&chan(l)!='group'?'<button class="btn" data-act="bot">Отдать боту</button>':''))+'</div>'+
  '<textarea class="in" id="msg" data-inp="draftmsg" rows="2" aria-label="Сообщение" placeholder="'+(S.note||!canSend(l).ok?'Заметка, клиент её не увидит':'Сообщение клиенту')+'">'+e(S.msg||'')+'</textarea><div class="row"><select class="in" id="tpl" data-chg="tpl" aria-label="Шаблон" style="flex:1">'+opts(D.templates,'','Шаблон…')+'</select><button class="btn ic" data-act="pick" aria-label="Фото или файл" title="Фото или файл"'+(canSend(l).ok?'':' disabled')+'>'+ic('clip')+'</button><button class="chip" data-act="note" aria-pressed="'+!!(S.note||!canSend(l).ok)+'">Заметка</button><button class="btn p" data-act="send">'+ic('send')+(S.note||!canSend(l).ok?'Сохранить':'Отправить')+'</button></div></div>')}
 if(S.tab=='tasks')h+='<div class="bd" data-scroll="tsk"><form class="sec" data-sub="task"><label class="lab">Что сделать<input class="in" id="tkT" required placeholder="Например, отправить смету"></label><div class="row"><label class="lab grow">Когда<input class="in" id="tkD" type="datetime-local" value="'+loc(now()+24*H)+'"></label><button class="btn p" style="align-self:flex-end">Добавить</button></div></form><div>'+l.tasks.slice().sort(function(a,b){return a.done-b.done||a.at-b.at}).map(function(t){return '<label class="task'+(t.done?' done':'')+'"><input class="ck" type="checkbox" id="tk'+e(t.id)+'" data-chg="taskDone" data-id="'+e(t.id)+'"'+(t.done?' checked':'')+'><span class="t grow">'+e(t.t)+'</span><span class="'+(!t.done&&t.at<now()?'tag b':'mut')+'">'+when(t.at)+'</span></label>'}).join('')+'</div></div>';
 if(S.tab=='data')h+='<div class="bd" data-scroll="dat"><div class="fgrid"><label class="lab">Имя в Telegram<input class="in" id="ltg" data-chg="ltg" placeholder="@имя" value="'+e(l.tg.user?'@'+l.tg.user:'')+'"></label><label class="lab">Telegram ID<input class="in" readonly id="lid" value="'+e(l.tg.id||'появится после Start')+'"></label><label class="lab">Телефон<input class="in" id="lph" data-chg="phone" value="'+e(l.phone)+'"></label><label class="lab">Ответственный<select class="in" id="lwho" data-chg="lwho">'+opts(D.team,l.who)+'</select></label><label class="lab">Источник<select class="in" id="lsrc" data-chg="lsrc">'+opts(D.sources,l.src)+'</select></label><label class="lab">Воронка<select class="in" id="lfun" data-chg="lfun">'+opts(D.funnels,l.funnel)+'</select></label>'+D.fields.map(function(x){return fieldIn(x,l.vals[x.id],'data-chg="val"')}).join('')+'</div>'+(canAskPh(l)?'<button class="btn" data-act="askPh" style="align-self:flex-start">'+ic('phone')+'Запросить номер</button>':'')+(has('set')?'<button class="btn g" data-act="goFields" style="align-self:flex-start">'+ic('gear')+'Настроить поля</button>':'')+'</div>';
 if(S.tab=='hist')h+='<div class="bd" data-scroll="his">'+l.msgs.filter(function(m){return m.f=='s'||m.f=='n'}).slice().reverse().map(function(m){return '<div class="row" style="align-items:flex-start"><span class="mut" style="width:112px;flex:none">'+when(m.at)+'</span><span>'+e(m.t)+'</span></div>'}).join('')+'</div>';
 return h+'</aside>'}
function canAskPh(l){return !l.phone&&chan(l)=='bot'&&canSend(l).ok}
function cardHead(l,f,s,w,ci,nx,fl,lost){
 return '<aside class="lc" aria-label="Карточка лида"><div class="hd"><div class="row" style="gap:0">'+(tw?'<span style="width:8px"></span>':'<button class="btn g ic" data-act="close" aria-label="Назад к списку">'+ic('back')+'</button>')+'<input class="ttl grow" id="lname" style="margin:0" data-chg="lname" aria-label="Имя" value="'+e(l.name)+'"><button class="btn g ic" data-act="openTg" data-id="'+e(l.id)+'" aria-label="Открыть чат в Telegram">'+ic('send')+'</button><button class="btn g ic" data-act="moreSheet" aria-label="Ещё">'+ic('more')+'</button></div>'+
 '<div class="row wrap hidekb" style="gap:4px 10px;color:var(--ink2);font-size:14px"><span>'+e(handle(l))+'</span><span>'+e(by(D.sources,l.src).name)+'</span>'+(l.vals.sum?'<b style="color:var(--ink)">'+money(l.vals.sum)+'</b>':'')+(fl?'<span class="tag '+fl[0]+'">'+fl[1]+'</span>':'')+(s.kind=='lost'&&l.reason?'<span class="tag">'+e(l.reason)+'</span>':'')+'</div>'+
 '<div class="path hidekb" aria-hidden="true">'+w.map(function(x,i){return '<span style="background:'+(i<=ci?e(s.color):'var(--line2)')+'"></span>'}).join('')+'</div>'+
 '<div class="mst hidekb"><button class="cur" data-act="stSheet" data-id="'+e(l.id)+'" aria-label="Этап: '+e(s.name)+'"><span class="dot" style="--c:'+e(s.color)+'"></span><span class="cut">'+e(s.name)+'</span>'+ic('chev')+'</button>'+(nx?'<button class="btn p" data-act="move" data-id="'+e(nx.id)+'">'+ic('next')+'<span class="cut">'+e(nx.name)+'</span></button>':'')+'</div>'}
function compN(l){var no=!canSend(l).ok,nt=S.note||no;return '<div class="comp">'+(S.note&&!no?'<div class="owner"><span class="grow">Заметка, клиент её не увидит</span><button class="btn" data-act="note">Отменить</button></div>':no||!l.bot?canBar(l):'<div class="owner">'+ic('bot')+'<span class="grow">Переписку ведёт бот</span><button class="btn" data-act="bot">Взять на себя</button></div>')+'<div class="mcomp"><button class="btn g ic" data-act="plusSheet" aria-label="Шаблоны, файл, заметка, бот">'+ic('plus')+'</button><textarea class="in" id="msg" data-inp="draftmsg" rows="1" aria-label="Сообщение" placeholder="'+(nt?'Заметка':'Сообщение')+'">'+e(S.msg||'')+'</textarea><button class="btn p ic" data-act="send" aria-label="'+(nt?'Сохранить заметку':'Отправить')+'">'+ic(nt?'check':'send')+'</button></div></div>'}
function sheet(){var x=S.sheet;if(!x)return '';var l=x.lead?L(x.lead):null,t='',b='';if(x.lead&&!l)return '';
 if(x.k=='stage'){t=l.name;b=fOf(l).stages.map(function(s){return '<button class="opt'+(s.kind=='lost'?' bad':'')+'" data-act="sheetMove" data-id="'+e(s.id)+'"'+(s.id==l.stage?' aria-current="true"':'')+'><span class="dot" style="--c:'+e(s.color)+'"></span><span class="t">'+e(s.name)+'</span>'+(s.id==l.stage?ic('check'):'')+'</button>'}).join('')}
 if(x.k=='filter'){t='Фильтр и порядок';b='<div class="sform"><label class="lab">Источник<select class="in" id="fs" data-chg="src">'+opts(D.sources,S.src,'Все источники')+'</select></label><label class="lab">Менеджер<select class="in" id="fw" data-chg="who">'+opts(D.team,S.who,'Все менеджеры')+'</select></label><label class="lab">Порядок<select class="in" id="fo" data-chg="sort">'+opts([{id:'fresh',name:'Свежие'},{id:'sum',name:'По сумме'},{id:'stuck',name:'Долго стоят'}],S.sort)+'</select></label></div><div class="row"><button class="btn grow" data-act="clearF">Сбросить</button><button class="btn p grow" data-act="closeSheet">Показать '+shown().length+'</button></div>'}
 if(x.k=='plus'){t='Вставить';var ok=canSend(l).ok;b=(ok?'<button class="opt" data-act="pick">'+ic('clip')+'<span class="t">Фото или файл</span></button>'+(canAskPh(l)?'<button class="opt" data-act="askPh">'+ic('phone')+'<span class="t">Запросить номер</span></button>':'')+'<div class="sep"></div>':'')+(ok?D.templates:[]).map(function(p){return '<button class="opt" data-act="useTpl" data-id="'+e(p.id)+'">'+ic('send')+'<span class="t">'+e(p.name)+'<small class="cut" style="white-space:normal">'+e(p.text)+'</small></span></button>'}).join('')+'<div class="sep"></div><button class="opt" data-act="noteS">'+ic('copy')+'<span class="t">Заметка для своих</span></button>'+(l.bot||!ok||chan(l)=='group'?'':'<button class="opt" data-act="botS">'+ic('bot')+'<span class="t">Отдать переписку боту</span></button>')}
 if(x.k=='more'){var lost=fOf(l).stages.find(function(q){return q.kind=='lost'});t=handle(l);b=(l.tg.user?'<button class="opt" data-act="openTg" data-id="'+e(l.id)+'">'+ic('send')+'<span class="t">Открыть чат в Telegram</span></button><button class="opt" data-act="copyTg">'+ic('copy')+'<span class="t">Скопировать @имя</span></button>':'')+(l.phone?'<button class="opt" data-act="copyPh">'+ic('phone')+'<span class="t">Скопировать '+e(l.phone)+'</span></button>':canAskPh(l)?'<button class="opt" data-act="askPh">'+ic('phone')+'<span class="t">Запросить номер</span></button>':'')+'<button class="opt" data-act="toTasks">'+ic('check')+'<span class="t">Поставить задачу</span></button><div class="sep"></div>'+(lost&&l.stage!=lost.id?'<button class="opt bad" data-act="sheetMove" data-id="'+e(lost.id)+'">'+ic('x')+'<span class="t">Отказ</span></button>':'')+'<button class="opt bad" data-act="delLead">'+ic('trash')+'<span class="t">Удалить лида</span></button>'}
 return '<div class="scrim" data-act="closeSheet"></div><div class="sheet'+(S.sheetNew?' sin':'')+'" role="dialog" aria-modal="true" aria-label="'+e(t)+'" data-scroll="sheet"><header><h2 class="cut">'+e(t)+'</h2><button class="btn g ic" data-act="closeSheet" aria-label="Закрыть">'+ic('x')+'</button></header>'+b+'</div>'}
function loc(t){var d=new Date(t);d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,16)}
function addCard(){var f=F();return '<aside class="lc"><div class="hd"><div class="row"><h2 class="grow">Новый лид</h2><button class="btn g ic" data-act="close" aria-label="Закрыть">'+ic('x')+'</button></div></div><form class="bd" data-sub="add"><div class="fgrid"><label class="lab full">Имя<input class="in" id="anm" required></label><label class="lab full">Имя в Telegram<input class="in" id="atg" placeholder="@имя или ссылка t.me" required autocapitalize="off"></label><label class="lab full">Телефон, если есть<input class="in" id="aph" type="tel"></label><label class="lab">Источник<select class="in" id="asr">'+opts(D.sources.filter(function(q){return (q.type||'bot')=='bot'}),'s1')+'</select></label><label class="lab">Этап<select class="in" id="ast">'+opts(f.stages.filter(function(s){return s.kind=='work'}),f.stages[0].id)+'</select></label><label class="lab full">Ответственный<select class="in" id="awh">'+opts(D.team,'m2')+'</select></label><label class="lab full">Что нужно<input class="in" id="and"></label></div><button class="btn p">Добавить лида</button></form></aside>'}
function leadsView(){var c=S.add?addCard():S.lead?card():'';return '<div class="leads'+(c?' card':'')+'">'+stagesCol()+mid()+c+'</div>'}

/* настройка */
var WH=[{id:'enter',name:'Лид вошёл в этап'},{id:'idle',name:'Стоит в этапе дольше'},{id:'reply',name:'Клиент написал'},{id:'silent',name:'Клиент молчит дольше'}];
var AC=[{id:'msg',name:'отправить сообщение'},{id:'task',name:'поставить задачу'},{id:'notify',name:'уведомить'},{id:'assign',name:'назначить'},{id:'bot',name:'отдать боту'},{id:'move',name:'перевести в этап'}];
function argIn(r,p,f){var a='data-chg="path" data-path="'+p+'.arg" id="ar'+e(r.id)+'"';
 if(r.act=='msg')return '<select class="in" '+a+' aria-label="Шаблон">'+opts(D.templates,r.arg)+'</select>';
 if(r.act=='task')return '<input class="in" '+a+' aria-label="Текст задачи" value="'+e(r.arg)+'">';
 if(r.act=='notify')return '<select class="in" '+a+' aria-label="Кого">'+opts(D.team.map(function(m){return m.name.split(' ')[0]}).concat('Ответственного'),r.arg)+'</select>';
 if(r.act=='assign')return '<select class="in" '+a+' aria-label="Кого">'+opts(D.team,r.arg)+'</select>';
 if(r.act=='move')return '<select class="in" '+a+' aria-label="Этап">'+opts(f.stages,r.arg)+'</select>';return ''}
function swt(path,v,lab){return '<button class="sw" role="switch" aria-checked="'+!!v+'" data-act="tog" data-path="'+path+'" aria-label="'+e(lab)+'"></button>'}
function setView(){var T=[['stages','Этапы','list'],['sources','Источники','inbox'],['notify','Уведомления','bell'],['fields','Поля карточки','copy'],['team','Команда','user'],['templates','Шаблоны','send'],['reasons','Причины отказа','x'],['general','Общие','gear'],['export','Перенос','bolt']];
 var f=F(),fi=D.funnels.indexOf(f),nav='<aside class="col snav" data-scroll="sn">'+T.map(function(t){return '<button class="fold" data-act="setTab" data-id="'+t[0]+'"'+(S.setTab==t[0]?' aria-current="true"':'')+'>'+ic(t[2])+t[1]+'</button>'}).join('')+'</aside>';
 if(S.setTab=='stages'){var s=sg(S.setStage)||f.stages[0];S.setStage=s.id;var si=f.stages.indexOf(s),P='funnels.'+fi+'.stages.'+si,cnt=inF().filter(function(l){return l.stage==s.id}).length;
  var lst='<div class="col slist" data-scroll="sl">'+f.stages.map(function(x,i){return '<div class="si'+(x.id==s.id?' on':'')+'" draggable="true" data-stage="'+e(x.id)+'" data-reorder="'+e(x.id)+'"><span class="grip">'+ic('grip')+'</span><button class="pick" data-act="pickStage" data-id="'+e(x.id)+'"><span class="dot" style="--c:'+e(x.color)+'"></span><span class="cut">'+e(x.name)+'</span></button><span class="mv"><button data-act="up" data-id="'+e(x.id)+'" aria-label="Выше"'+(i?'':' disabled')+'>'+ic('up')+'</button><button data-act="dn" data-id="'+e(x.id)+'" aria-label="Ниже"'+(i<f.stages.length-1?'':' disabled')+'>'+ic('down')+'</button></span></div>'}).join('')+'<button class="btn" data-act="addStage" style="margin-top:6px">'+ic('plus')+'Добавить этап</button></div>';
  var p='<div class="col pane" data-scroll="sp"><button class="btn mobback" data-act="setBack">'+ic('back')+'Все этапы</button>'+
  '<div class="row wrap" style="gap:12px;align-items:flex-end"><label class="lab" style="flex:1 1 220px">Название<input class="in" id="snm" data-chg="path" data-path="'+P+'.name" value="'+e(s.name)+'"></label><label class="lab" style="flex:1 1 150px">Тип<select class="in" id="skd" data-chg="path" data-path="'+P+'.kind">'+opts([{id:'work',name:'Рабочий'},{id:'won',name:'Успех'},{id:'lost',name:'Отказ'}],s.kind)+'</select></label></div>'+
  '<div class="sec"><h3>Цвет</h3><div class="sws">'+COL.map(function(c,i){return '<button style="--c:'+c+'" data-act="color" data-id="'+c+'" aria-pressed="'+(c==s.color)+'" aria-label="Цвет '+(i+1)+'"></button>'}).join('')+'</div></div>'+
  (s.kind=='work'?'<div class="sec"><h3>Сколько лид может здесь стоять</h3><div class="row"><input class="in" id="slm" type="number" min="0" style="width:90px" data-chg="path" data-num="1" data-path="'+P+'.limit" value="'+(+s.limit||0)+'"><span>'+plural(s.limit,'час','часа','часов')+(s.limit?', потом лид попадёт в «Требуют внимания»':', без ограничения')+'</span></div></div>':'')+
  '<div class="sec"><h3>Без чего нельзя перевести сюда</h3><div class="row wrap">'+D.fields.map(function(x){var on=s.req.indexOf(x.id)>=0;return '<button class="chip" data-act="req" data-id="'+e(x.id)+'" aria-pressed="'+on+'">'+(on?ic('check'):'')+e(x.name)+'</button>'}).join('')+'</div></div>'+
  '<div class="sec"><h3>Автодействия</h3><div>'+s.rules.map(function(r,i){var rp=P+'.rules.'+i;return '<div class="rule'+(r.on?'':' off')+'">'+swt(rp+'.on',r.on,'Включить автодействие')+'<div class="b"><select class="in" id="rw'+e(r.id)+'" aria-label="Когда" data-chg="path" data-path="'+rp+'.when">'+opts(WH,r.when)+'</select>'+(r.when=='idle'||r.when=='silent'?'<input class="in num" id="rh'+e(r.id)+'" aria-label="Часов" type="number" min="1" data-num="1" data-chg="path" data-path="'+rp+'.hours" value="'+(+r.hours||24)+'"><span>ч</span>':'')+'<span class="mut">то</span><select class="in" id="ra'+e(r.id)+'" aria-label="Действие" data-chg="ruleAct" data-path="'+rp+'">'+opts(AC,r.act)+'</select>'+argIn(r,rp,f)+'</div><button class="btn g ic" data-act="delItem" data-path="'+P+'.rules" data-id="'+i+'" aria-label="Удалить автодействие">'+ic('trash')+'</button></div>'}).join('')+'</div><button class="btn" data-act="addRule" style="align-self:flex-start">'+ic('plus')+'Добавить автодействие</button></div>'+
  '<div class="sec">'+(S.del==s.id?'<h3>'+(cnt?'Куда перенести '+cnt+' '+plural(cnt,'лида','лидов','лидов')+'?':'Удалить этап «'+e(s.name)+'»?')+'</h3><div class="row wrap">'+(cnt?'<select class="in" id="dto" style="width:auto">'+opts(f.stages.filter(function(x){return x!=s}),'')+'</select>':'')+'<button class="btn bad" data-act="delStage2">Удалить этап</button><button class="btn" data-act="delStageX">Отмена</button></div>':'<button class="btn bad" data-act="delStage" style="align-self:flex-start"'+(f.stages.length<3?' disabled':'')+'>'+ic('trash')+'Удалить этап</button>')+'</div></div>';
  return '<div class="set st2'+(S.setOpen?' open':'')+'">'+nav+lst+p+'</div>'}
 var b='';
 if(S.setTab=='sources')b='<h2>Откуда приходят лиды</h2><div><div class="li src hd"><span></span><span>Источник</span><span>Воронка</span><span>Кому</span><span>Первым отвечает</span></div>'+D.sources.map(function(x,i){var p='sources.'+i;if(S.narrow&&S.srcOpen!==i)return '<div class="li src">'+swt(p+'.on',x.on,x.name)+'<button data-act="srcO" data-id="'+i+'" style="min-height:44px"><b style="font-weight:600">'+e(x.name)+'</b><br><span class="mut">'+e(by(D.funnels,x.funnel).name)+', '+(x.first=='bot'?'бот':'менеджер')+'</span></button><button class="btn g ic" data-act="srcO" data-id="'+i+'" aria-label="Изменить '+e(x.name)+'">'+ic('chev')+'</button></div>';return '<div class="li src">'+swt(p+'.on',x.on,x.name)+'<span class="sn"><b style="font-weight:600">'+e(x.name)+'</b>'+((x.type||'bot')!='bot'&&x.name!=by(TY,x.type).name?'<span class="mut">'+by(TY,x.type).name+'</span>':'')+((x.type||'bot')=='bot'&&D.bot?'<button class="lnk" data-act="copySrc" data-id="'+i+'" aria-label="Скопировать ссылку '+e(x.name)+'">'+ic('copy')+'<span class="cut">'+e(botLink(x.start).slice(8))+'</span></button>':'')+'</span>'+(S.narrow?'<button class="btn g ic" data-act="srcO" data-id="-1" aria-label="Свернуть">'+ic('up')+'</button>':'')+'<label class="lab"><span class="sr">Воронка</span><select class="in" id="so'+i+'a" data-chg="path" data-path="'+p+'.funnel">'+opts(D.funnels,x.funnel)+'</select></label><label class="lab"><span class="sr">Кому</span><select class="in" id="so'+i+'b" data-chg="path" data-path="'+p+'.who">'+opts([{id:'turn',name:'По очереди'},{id:'free',name:'Кто первый взял'}].concat(D.team),x.who)+'</select></label><label class="lab"><span class="sr">Первым отвечает</span><select class="in" id="so'+i+'c" data-chg="path" data-path="'+p+'.first">'+opts(x.type=='group'?[{id:'man',name:'Менеджер'}]:[{id:'bot',name:'Бот'},{id:'man',name:'Менеджер'}],x.first)+'</select></label></div>'}).join('')+'</div><form class="row" data-sub="src"><input class="in" id="nsrc" required placeholder="Название источника" aria-label="Название источника"><select class="in" id="nsty" aria-label="Тип" style="width:auto">'+opts(TY,'bot')+'</select><button class="btn">'+ic('plus')+'Добавить</button></form>';
 if(S.setTab=='notify')b='<h2>О чём бот пишет команде</h2><div>'+D.notify.map(function(x,i){return '<div class="li nt">'+swt('notify.'+i+'.on',x.on,x.name)+'<span>'+e(x.name)+'</span><select class="in" id="nt'+i+'" aria-label="Кому: '+e(x.name)+'" data-chg="path" data-path="notify.'+i+'.to">'+opts([{id:'who',name:'Ответственному'},{id:'head',name:'Руководителю'},{id:'chat',name:'В чат команды'}],x.to)+'</select></div>'}).join('')+'</div><div class="fgrid"><label class="lab">Чат команды<input class="in" id="tch" data-chg="path" data-path="teamChat" value="'+e(D.teamChat)+'"></label><div class="lab">Без звука ночью<div class="row" style="min-height:44px">'+swt('quiet.on',D.quiet.on,'Без звука ночью')+'<input class="in" type="time" id="qf" aria-label="С" data-chg="path" data-path="quiet.from" value="'+e(D.quiet.from)+'"><input class="in" type="time" id="qto" aria-label="До" data-chg="path" data-path="quiet.to" value="'+e(D.quiet.to)+'"></div></div></div>';
 if(S.setTab=='fields')b='<h2>Поля карточки</h2><div>'+D.fields.map(function(x,i){return '<div class="li fld"><input class="in" id="ff'+i+'" aria-label="Название поля" data-chg="path" data-path="fields.'+i+'.name" value="'+e(x.name)+'"><select class="in" id="ft'+i+'" aria-label="Тип поля" data-chg="path" data-path="fields.'+i+'.type">'+opts([{id:'text',name:'Текст'},{id:'number',name:'Число'},{id:'date',name:'Дата'},{id:'select',name:'Список'}],x.type)+'</select><button class="btn g ic" data-act="delItem" data-path="fields" data-id="'+i+'" aria-label="Удалить поле"'+(x.id=='sum'?' disabled':'')+'>'+ic('trash')+'</button>'+(x.type=='select'?'<input class="in" id="fo'+i+'" aria-label="Варианты через запятую" placeholder="Варианты через запятую" data-chg="path" data-path="fields.'+i+'.opts" value="'+e(x.opts||'')+'">':'')+'</div>'}).join('')+'</div><form class="row" data-sub="fld"><input class="in" id="nfld" required placeholder="Название поля" aria-label="Название поля"><button class="btn">'+ic('plus')+'Добавить</button></form>';
 if(S.setTab=='team')b='<h2>Команда</h2><div><div class="li tm hd"><span></span><span></span><span>Получает новых лидов</span><span>Telegram</span><span>Права</span></div>'+D.team.map(function(x,i){return '<div class="li tm">'+swt('team.'+i+'.on',x.on,'Получает лидов: '+x.name)+'<span class="av">'+e(ini(x.name))+'</span><input class="in" id="tn'+i+'" aria-label="Имя" data-chg="path" data-path="team.'+i+'.name" value="'+e(x.name)+'"><span class="tgn"><input class="in" id="tt'+i+'" aria-label="Имя в Telegram: '+e(x.name)+'" placeholder="@имя" data-chg="teamTg" data-id="'+i+'" value="'+(x.tg?'@'+e(x.tg):'')+'">'+(x.ok===false?'<button class="lnk" data-act="copyJoin" data-id="'+i+'">'+ic('copy')+'ещё не нажал Start</button>':'')+'</span><select class="in" id="tr'+i+'" aria-label="Права" data-chg="path" data-path="team.'+i+'.role">'+opts(['Руководитель','Менеджер','Только просмотр'],x.role)+'</select></div>'}).join('')+'</div><form class="row" data-sub="team"><input class="in" id="ntm" required placeholder="Имя сотрудника" aria-label="Имя сотрудника"><button class="btn">'+ic('plus')+'Добавить</button></form>';
 if(S.setTab=='templates')b='<h2>Шаблоны сообщений</h2><div>'+D.templates.map(function(x,i){return '<div class="li tp"><input class="in" id="pn'+i+'" aria-label="Название" style="font-weight:600" data-chg="path" data-path="templates.'+i+'.name" value="'+e(x.name)+'"><button class="btn g ic" data-act="delItem" data-path="templates" data-id="'+i+'" aria-label="Удалить шаблон">'+ic('trash')+'</button><textarea class="in" id="pt'+i+'" aria-label="Текст" style="grid-column:1/-1" data-chg="path" data-path="templates.'+i+'.text">'+e(x.text)+'</textarea></div>'}).join('')+'</div><button class="btn" data-act="addTpl" style="width:auto;align-self:flex-start">'+ic('plus')+'Добавить шаблон</button>';
 if(S.setTab=='reasons')b='<h2>Причины отказа</h2><div>'+D.reasons.map(function(x,i){return '<div class="li one"><input class="in" id="rs'+i+'" aria-label="Причина" data-chg="path" data-path="reasons.'+i+'" value="'+e(x)+'"><button class="btn g ic" data-act="delItem" data-path="reasons" data-id="'+i+'" aria-label="Удалить причину">'+ic('trash')+'</button></div>'}).join('')+'</div><form class="row" data-sub="rsn"><input class="in" id="nrs" required placeholder="Новая причина" aria-label="Новая причина"><button class="btn">'+ic('plus')+'Добавить</button></form>';
 if(S.setTab=='general')b='<h2>Общие</h2><div class="fgrid"><label class="lab">Бот<input class="in" id="gbt" data-chg="botName" placeholder="@бот" value="'+(D.bot?'@'+e(D.bot):'')+'"></label><label class="lab">Название воронки<input class="in" id="gnm" data-chg="path" data-path="funnels.'+fi+'.name" value="'+e(f.name)+'"></label><label class="lab">Валюта<select class="in" id="gcr" data-chg="path" data-path="currency">'+opts(['$','฿','€','₽','₽ '].slice(0,4),D.currency)+'</select></label></div><div class="sec"><h3>Вернуть макет к началу</h3><button class="btn bad" style="align-self:flex-start" data-act="reset">Сбросить мои изменения</button></div>';
 if(S.setTab=='export')b='<div class="row"><h2 class="grow">Настройки воронки для другой программы</h2><button class="btn p" data-act="copyJ">'+ic('copy')+'Скопировать</button></div><pre id="json" tabindex="0">'+e(json())+'</pre>';
 return '<div class="set">'+nav+'<div class="col pane" data-scroll="sp">'+b+'</div></div>'}
function json(){var f=F();return JSON.stringify({funnel:f.name,currency:D.currency,stages:f.stages.map(function(s){return {id:s.id,name:s.name,type:s.kind,color:s.color,limitHours:s.limit,required:s.req,rules:s.rules.map(function(r){return {on:r.on,when:r.when,hours:r.hours||undefined,action:r.act,value:r.arg}})}}),bot:D.bot,notify:D.notify,teamChat:D.teamChat,quiet:D.quiet,fields:D.fields,sources:D.sources.filter(function(x){return x.funnel==f.id}),team:D.team,lostReasons:D.reasons,templates:D.templates},null,2)}

/* аналитика */
function statsView(){var f=F(),ls=inF().filter(function(l){return now()-l.created<S.period*DAY}),rc=reached(ls,f),w=f.stages.filter(function(s){return s.kind!='lost'}),kd=function(l){return sg(l.stage).kind},won=ls.filter(function(l){return kd(l)=='won'}),wk=ls.filter(function(l){return kd(l)=='work'}),sm=function(a){return a.reduce(function(t,l){return t+(+l.vals.sum||0)},0)},pc=function(a,b){return b?Math.round(a/b*100)+'%':'0%'};
 var rsp=ls.map(function(l){return l.resp}).filter(function(v){return v!=null}).sort(function(a,b){return a-b}),md=rsp.length?rsp[Math.floor(rsp.length/2)]:0;
 var lost=ls.filter(function(l){return kd(l)=='lost'}),rs={};lost.forEach(function(l){var r=l.reason||'Не указана';rs[r]=(rs[r]||0)+1});var rk=Object.keys(rs).sort(function(a,b){return rs[b]-rs[a]});
 function tbl(h,a,key){return '<div class="tw"><table><thead><tr><th>'+h+'</th><th>Лиды</th><th>Оплачено</th><th>Доля</th><th>Сумма</th></tr></thead><tbody>'+a.map(function(x){var q=ls.filter(function(l){return l[key]==x.id}),y=q.filter(function(l){return kd(l)=='won'});return q.length?'<tr><td>'+e(x.name)+'</td><td>'+q.length+'</td><td>'+y.length+'</td><td>'+pc(y.length,q.length)+'</td><td>'+(money(sm(y))||'0')+'</td></tr>':''}).join('')+'</tbody></table></div>'}
 return '<div class="stat" data-scroll="sta"><div class="inn"><div class="row wrap"><h2 class="grow">'+e(f.name)+'</h2><div class="seg">'+[[7,'7 дней'],[30,'30 дней'],[90,'90 дней']].map(function(p){return '<button data-act="period" data-id="'+p[0]+'" aria-pressed="'+(S.period==p[0])+'">'+p[1]+'</button>'}).join('')+'</div></div>'+
 '<div class="kp"><div><b>'+ls.length+'</b><span>новых лидов</span></div><div><b>'+(money(sm(wk))||'0')+'</b><span>сейчас в работе</span></div><div><b>'+(money(sm(won))||'0')+'</b><span>оплачено</span></div><div><b>'+(rsp.length?md+' мин':'нет данных')+'</b><span>до первого ответа</span></div></div>'+
 '<div class="two"><section class="sec"><h3>Сколько дошло до этапа</h3><div>'+w.map(function(s,i){return '<div class="fr"><span class="cut">'+e(s.name)+'</span><span class="tr"><i style="--c:'+e(s.color)+';width:'+(rc[0]?rc[i]/rc[0]*100:0)+'%"></i></span><span>'+rc[i]+(i?' <span class="mut">'+pc(rc[i],rc[i-1])+'</span>':'')+'</span></div>'}).join('')+'</div></section><section class="sec"><h3>Почему отказываются</h3>'+(rk.length?'<div>'+rk.map(function(r){return '<div class="fr"><span class="cut" title="'+e(r)+'">'+e(r)+'</span><span class="tr"><i style="--c:var(--line2);width:'+rs[r]/rs[rk[0]]*100+'%"></i></span><span>'+rs[r]+'</span></div>'}).join('')+'</div>':'<p class="mut">За этот период отказов нет</p>')+'</section></div>'+
 '<div class="two"><section class="sec"><h3>Источники</h3>'+tbl('Источник',D.sources,'src')+'</section><section class="sec"><h3>Менеджеры</h3>'+tbl('Имя',D.team,'who')+'</section></div></div></div>'}

/* утверждение */
var FN=[
['Приём лидов',[['Лид появляется, когда человек пишет боту','y','set:sources'],['Подключить личный аккаунт (Telegram Business)','y','set:sources'],['Сообщения каналу','y','set:sources'],['Сообщения из группы','l','set:sources'],['Своя ссылка на бота для каждого поста и рекламы','y','set:sources'],['Раздача менеджерам по очереди','y','set:team'],['Добавить лида по @имени','y','add'],['Один Telegram, один лид, без повторов','y','add'],['QR-код для ссылки','l','']]],
['Этапы воронки',[['Этапы: сколько лидов, сумма, переход между этапами','y','leads'],['Добавить, переименовать, переставить, удалить этап','y','set:stages'],['Лимит времени на этапе','y','set:stages'],['Обязательные поля перед переводом','y','set:stages'],['Несколько воронок','y','general'],['Готовые наборы этапов под нишу','l','newf']]],
['Работа с лидом',[['Переписка с клиентом прямо в карточке','y','chat'],['Голосовые с расшифровкой, фото, файлы','y','chat'],['Запросить номер одной кнопкой','y','chat'],['Видно, если клиент заблокировал бота','y','flag'],['Счётчик 24 часов для личного аккаунта','y','chat'],['Бот ведёт, менеджер перехватывает','y','chat'],['Задачи и напоминания','y','tasks'],['Заметки внутри переписки','y','chat'],['Смахнуть лида на следующий этап','y','leads'],['Доска колонками','y','board'],['Массовый перевод и назначение','l','leads']]],
['Уведомления команде',[['Карточка нового лида в чате с ботом и кнопки под ней','y','bot'],['Ответить клиенту прямо из уведомления','y','bot'],['Перевести этап из уведомления','y','bot'],['Кому какое уведомление','y','set:notify'],['Общий чат команды','y','set:notify'],['Без звука ночью','l','set:notify'],['Сводка утром','y','bot']]],
['Автоматика',[['Сообщение при входе в этап','y','set:stages'],['Автозадача, если лид завис','y','set:stages'],['Цепочка напоминаний молчащим','l','set:stages'],['Подсказка ответа от ИИ','l',''],['Оплата внутри Telegram','l','']]],
['Контроль',[['Папка «Требуют внимания»','y','flag'],['Причины отказа','y','set:reasons'],['Отчёт по ссылкам, этапам и менеджерам','y','stats'],['Расходы на рекламу и цена лида','l',''],['Права: кто что видит','l','set:team']]]];
function fnView(){var i=0;return '<div class="stat" data-scroll="fn"><div class="inn" style="max-width:860px"><div class="row wrap"><h2 class="grow">Что оставляем в программе</h2><button class="btn p" data-act="copyFn">'+ic('copy')+'Скопировать решение</button></div>'+FN.map(function(g){return '<section class="sec"><h3>'+g[0]+'</h3><div>'+g[1].map(function(x){var k='k'+(i++),v=D.fn[k]||x[1];return '<div class="fnr"><span>'+x[0]+(x[2]?'':' <span class="tag">нет в макете</span>')+'</span>'+(x[2]?'<button class="btn g" data-act="show" data-id="'+x[2]+'">Показать</button>':'<span></span>')+'<div class="seg" role="group" aria-label="'+e(x[0])+'">'+[['y','Нужно'],['l','Потом'],['n','Нет']].map(function(o){return '<button data-act="fn" data-id="'+k+'" data-v="'+o[0]+'" aria-pressed="'+(v==o[0])+'">'+o[1]+'</button>'}).join('')+'</div></div>'}).join('')+'</div></section>'}).join('')+'<label class="lab"><h3 style="color:var(--ink)">Чего не хватает</h3><textarea class="in" id="fnn" data-chg="path" data-path="fnNote" rows="4">'+e(D.fnNote)+'</textarea></label></div></div>'}
function fnText(){var i=0,o={y:[],l:[],n:[]};FN.forEach(function(g){g[1].forEach(function(x){var v=D.fn['k'+(i++)]||x[1];o[v].push(x[0])})});return 'НУЖНО:\n'+o.y.join('\n')+'\n\nПОТОМ:\n'+o.l.join('\n')+'\n\nНЕТ:\n'+(o.n.join('\n')||'ничего')+'\n\nЧЕГО НЕ ХВАТАЕТ:\n'+(D.fnNote||'ничего')+'\n\nЭТАПЫ:\n'+F().stages.map(function(s){return s.name}).join(' > ')}
function newFView(){var P=[['Услуги','Новый, На связи, Осмотр, Смета, Договор, Оплачено, Отказ'],['Недвижимость','Новый, Подбор, Показ, Бронь, Сделка, Отказ'],['Онлайн-школа','Заявка, Консультация, Счёт, Оплата, Отказ'],['С нуля','Новый, Успех, Отказ']];
 return '<div class="stat"><form class="inn" style="max-width:640px" data-sub="funnel"><h2>Новая воронка</h2><label class="lab">Название<input class="in" id="nfn" required></label><div class="sec"><h3>Начальные этапы</h3>'+P.map(function(p,i){return '<label class="row" style="padding:10px 0;border-bottom:1px solid var(--line);gap:12px"><input class="ck" type="radio" name="pst" value="'+e(p[1])+'"'+(i?'':' checked')+'><span class="grow"><b style="font-weight:600">'+p[0]+'</b><br><span class="mut">'+p[1].replace(/, /g,' → ')+'</span></span></label>'}).join('')+'</div><div class="row"><button class="btn p">Создать воронку</button><button class="btn" type="button" data-act="view" data-id="leads">Отмена</button></div></form></div>'}

/* ---------- отрисовка ---------- */
var app=root.getElementById('app'),lastKey='',dropForms=false,dirty=null,shownSheet=null,seen=null,depth=0,skipPop=0;
function grow(){var m=root.getElementById('msg');if(m&&S.narrow){m.style.height='44px';m.style.height=Math.min(120,m.scrollHeight+2)+'px'}}
var tw=O.telegram!==false&&window.Telegram&&window.Telegram.WebApp&&window.Telegram.WebApp.initData?window.Telegram.WebApp:null;
function twv(v){return tw&&(!tw.isVersionAtLeast||tw.isVersionAtLeast(v))}
function haptic(k){if(twv('6.1')&&tw.HapticFeedback)try{k=='ok'?tw.HapticFeedback.notificationOccurred('success'):tw.HapticFeedback.impactOccurred('light')}catch(x){}}
function twLevels(){return S.sheet||S.view=='leads'&&(S.gate||S.add||S.lead&&L(S.lead))||S.newFunnel||S.narrow&&S.view=='set'&&S.setTab=='stages'&&S.setOpen}
function twBack(){if(S.sheet)S.sheet=null;else if(S.newFunnel)S.newFunnel=false;else if(S.view=='leads'&&S.gate)S.gate=null;else if(S.view=='set')S.setOpen=false;else A.close();render()}
function twTheme(){var p=tw.themeParams||{},st=host.style;host.setAttribute('theme',tw.colorScheme=='dark'?'dark':'light');if(!p.bg_color||O.ownTheme)return;
 var bg=p.section_bg_color||p.bg_color,tx=p.text_color,bt=p.button_color||'#2f8f9d',mix=function(a,n){return 'color-mix(in srgb,'+a+' '+n+'%,'+bg+')'},m={bg:p.secondary_bg_color||bg,panel:bg,surface:bg,ink:tx,ink2:mix(tx,80),ink3:p.subtitle_text_color||p.hint_color,accent:bt,'accent-ink':p.button_text_color,'accent-text':p.accent_text_color||p.link_color,'accent-soft':mix(bt,16),hover:mix(tx,5),sunk:mix(tx,8),line:mix(tx,13),line2:mix(tx,26)};
 Object.keys(m).forEach(function(k){if(m[k]){st.setProperty('--sf-'+k,m[k]);st.setProperty('--sf-dark-'+k,m[k])}})}
function twSafe(){var a=tw.safeAreaInset||{},b=tw.contentSafeAreaInset||{};host.style.boxSizing='border-box';host.style.paddingTop=((a.top||0)+(b.top||0))+'px';host.style.setProperty('--sf-safe-bottom',((a.bottom||0)+(b.bottom||0))+'px')}
var TWE=[['themeChanged',twTheme],['safeAreaChanged',twSafe],['contentSafeAreaChanged',twSafe]];
function twOn(){tw.ready&&tw.ready();tw.expand&&tw.expand();if(twv('7.7')&&tw.disableVerticalSwipes)tw.disableVerticalSwipes();twTheme();twSafe();if(twv('6.1')&&tw.BackButton)tw.BackButton.onClick(twBack);if(tw.onEvent)TWE.forEach(function(x){tw.onEvent(x[0],x[1])})}
function twOff(){if(twv('6.1')&&tw.BackButton){tw.BackButton.offClick(twBack);tw.BackButton.hide()}if(tw.offEvent)TWE.forEach(function(x){tw.offEvent(x[0],x[1])})}
function hist(){if(tw){if(twv('6.1')&&tw.BackButton)twLevels()?tw.BackButton.show():tw.BackButton.hide();return}if(!O.history)return;var n=S.narrow?((S.view=='leads'&&(S.add||S.lead&&L(S.lead))?1:0)+(S.sheet?1:0)):0;try{while(depth<n){depth++;history.pushState({sf:depth},'')}if(depth>n){var k=depth-n;depth=n;skipPop++;history.go(-k)}}catch(x){}}
function onPop(){if(skipPop){skipPop--;return}if(!depth)return;depth--;if(S.sheet)S.sheet=null;else A.close();render()}
function render(){
 var fv={};app.querySelectorAll('form[data-sub]').forEach(function(f){if(dropForms==f.dataset.sub)return;f.querySelectorAll('input[id],select[id],textarea[id]').forEach(function(x){fv[f.dataset.sub+x.id]=x.value})});dropForms=false;
 var sc={};app.querySelectorAll('[data-scroll]').forEach(function(x){sc[x.dataset.scroll]=[x.scrollTop,x.scrollLeft]});
 var a=root.activeElement,fid=a&&a.id,fk=a&&a.dataset&&a.dataset.act?'[data-act="'+a.dataset.act+'"]'+(a.dataset.id?'[data-id="'+CSS.escape(a.dataset.id)+'"]':''):null,ss=fid&&/^(text|textarea)$/.test(a.type||'')?a.selectionStart:null,av=fid&&/^(INPUT|TEXTAREA)$/.test(a.tagName)&&a.type!='checkbox'&&!a.closest('form')&&dirty==fid?a.value:null;dirty=null;
 S.sheetNew=S.sheet&&S.sheet!=shownSheet;shownSheet=S.sheet;box0.classList.toggle('nonav',O.sections.length<2);box0.classList.toggle('lco',!!(S.view=='leads'&&S.lead&&S.tab=='chat'));
 app.innerHTML=top_()+'<main class="main">'+(S.newFunnel?newFView():S.view=='leads'?leadsView():S.view=='stats'?statsView():S.view=='set'?setView():fnView())+'</main>'+(S.narrow&&S.view=='leads'&&!S.newFunnel&&!S.lead&&!S.add?'<button class="fab" data-act="add" aria-label="Добавить лида">'+ic('plus')+'</button>':'')+sheet();
 app.querySelectorAll('form[data-sub]').forEach(function(f){f.querySelectorAll('input[id],select[id],textarea[id]').forEach(function(x){var v=fv[f.dataset.sub+x.id];if(v!=null)x.value=v})});
 var key=S.view+S.lead+S.tab+S.setTab+S.setStage;
 app.querySelectorAll('[data-scroll]').forEach(function(x){var v=sc[x.dataset.scroll];if(x.dataset.end)x.scrollTop=x.scrollHeight;else if(v&&!(key!=lastKey&&/^(sp|tsk|dat|his)$/.test(x.dataset.scroll))){x.scrollTop=v[0];x.scrollLeft=v[1]}});
 lastKey=key;
 var n=fid&&fid!='app'?root.getElementById(fid):fk?app.querySelector(fk):null;if(n){n.focus({preventScroll:true});if(av!=null&&n.value!=av)n.value=av;if(ss!=null)try{n.setSelectionRange(ss,ss)}catch(x){}}
 if(S.sheetNew){var fo=app.querySelector('.sheet .opt,.sheet select');fo&&fo.focus({preventScroll:true})}
 if(S.narrow){var cs=app.querySelector('.stages [aria-current],.snav [aria-current]');if(cs&&cs.dataset.id!=seen){seen=cs.dataset.id;var pp=cs.closest('.stages,.snav'),d0=cs.getBoundingClientRect(),d1=pp.getBoundingClientRect();pp.scrollLeft+=d0.left-d1.left-(d1.width-d0.width)/2}grow()}
 hist();
 save()}
function toast(t,undo){var d=document.createElement('div');d.className='toast';var s=document.createElement('span');s.textContent=t;d.appendChild(s);if(undo){if(undoEl)undoEl.remove();undoEl=d;undoState=null;setTimeout(function(){undoState=snap()},0);var b=document.createElement('button');b.textContent='Вернуть';b.onclick=function(){D=JSON.parse(undo);d.remove();undoEl=null;render()};d.appendChild(b)}var box=root.getElementById('toasts');box.appendChild(d);while(box.children.length>2)box.firstChild.remove();setTimeout(function(){d.remove()},undo?6000:3600)}
function snap(){return JSON.stringify(D)}
function log(l,t){l.msgs.push({f:'s',t:t,at:now()})}
/* ---------- логика ---------- */
function missing(l,s){return s.req.filter(function(id){var v=l.vals[id];return D.fields.some(function(f){return f.id==id})&&(v==null||v===''||v==='0')})}
function runRules(l,s,ev){s.rules.forEach(function(r){if(!r.on||r.when!=ev)return;
 if(r.act=='msg'){var t=by(D.templates,r.arg);if(t.text&&!blockedNote(l))l.msgs.push({f:'m',t:t.text,at:now(),by:'Автоматически'})}
 if(r.act=='task'&&r.arg)l.tasks.push({id:uid('k'),t:r.arg,at:now()+3*H,done:false});
 if(r.act=='notify')log(l,'Уведомление: '+r.arg);
 if(r.act=='assign'){l.who=r.arg;log(l,'Назначен: '+by(D.team,r.arg).name)}
 if(r.act=='bot'&&canSend(l).ok&&chan(l)!='group')l.bot=true})}
function put(l,s){var f=D.funnels.find(function(x){return x.id==l.funnel}),w=f.stages.filter(function(x){return x.kind!='lost'}),a=w.findIndex(function(x){return x.id==l.max}),b=w.indexOf(s);
 if(b>a)l.max=s.id;l.stage=s.id;l.since=now();if(s.kind!='lost')l.reason='';log(l,'Этап: '+s.name);runRules(l,s,'enter')}
function move(id,sid){var l=L(id);if(!l||l.stage==sid)return;var f=D.funnels.find(function(x){return x.id==l.funnel}),s=sg(sid,f),m=missing(l,s);
 if(s.kind=='lost'||m.length){S.lead=id;S.add=false;S.gate={id:id,stage:sid,miss:m};S.sheet=null;S.view='leads';render();return}
 var u=snap();put(l,s);S.gate=null;S.sheet=null;haptic(s.kind=='won'?'ok':'');render();toast(l.name+': '+s.name,u)}
function turn(){var a=D.team.filter(function(m){return m.on&&m.role=='Менеджер'});if(!a.length)a=D.team;if(!a.length)return '';D.turn=(D.turn||0)+1;return a[D.turn%a.length].id}
function newLead(o){o.bot=!!o.bot;var f=F(),s=sg(o.stage)||f.stages[0];var l={id:uid('l'),name:o.name,phone:o.phone||'',tg:o.tg||{id:'',user:'',blocked:false,started:false},funnel:f.id,stage:s.id,max:s.id,src:o.src,who:o.who,bot:o.bot,vals:{sum:'',need:o.need||'',addr:''},created:now(),since:now(),reason:'',resp:null,msgs:[],tasks:[]};log(l,'Пришёл лид: '+by(D.sources,o.src).name);if(o.msg)l.msgs.push({f:'c',t:o.msg,at:now()});runRules(l,s,'enter');D.leads.push(l);S.newId=l.id;return l}
var SIM=[['Вера Лосева','Добрый день! Нужен ремонт студии 28 м², когда сможете посмотреть?'],['Noah Berg','Hello, can you repaint a 3 bedroom villa?'],['Степан Круглов','Протекает крыша террасы, нужен мастер'],['Камила Усманова','Сколько будет стоить плитка в двух санузлах?']],simN=0;
function setPath(p,v){var k=p.split('.'),o=D;while(k.length>1)o=o[k.shift()];o[k[0]]=v}
function getPath(p){return p.split('.').reduce(function(o,k){return o[k]},D)}
function copy(t,el){function ok(){toast('Скопировано')}function no(){if(el){var r=document.createRange();r.selectNodeContents(el);var s=getSelection();s.removeAllRanges();s.addRange(r);toast('Текст выделен, скопируй его')}else{var ta=document.createElement('textarea');ta.value=t;box0.appendChild(ta);ta.select();try{document.execCommand('copy')?ok():0}catch(x){}ta.remove()}}try{navigator.clipboard.writeText(t).then(ok,no)}catch(x){no()}}
function shift(id,d){var a=F().stages,i=a.findIndex(function(s){return s.id==id}),j=i+d;if(j<0||j>=a.length)return;a.splice(j,0,a.splice(i,1)[0])}
function go(v){S.view=v;S.newFunnel=false;S.add=false}
function takeOver(l){if(l.bot){l.bot=false;log(l,'Менеджер перехватил переписку')}if(l.resp==null){var c=l.msgs.find(function(m){return m.f=='c'});if(c)l.resp=Math.max(1,Math.round((now()-c.at)/MIN))}}
var A={
 view:function(d){go(d.id);if(d.id!='leads'&&S.narrow)S.lead=null},
 stage:function(d){S.stage=d.id;S.sel={};S.gate=null;if(S.narrow)S.lead=null},
 lead:function(d){S.lead=d.id;S.add=false;S.gate=null;S.tab='chat';S.msg='';S.note=false},
 close:function(){S.lead=null;S.add=false;S.gate=null},
 tab:function(d){S.tab=d.id},mode:function(d){S.mode=d.id;S.sel={}},
 add:function(){go('leads');S.add=true;S.lead=null;setTimeout(function(){var n=root.getElementById('anm');n&&n.focus()},0)},
 clearSel:function(){S.sel={}},clearF:function(){S.q=S.src=S.who=''},
 find:function(){S.find=!S.find;if(!S.find)S.q='';else setTimeout(function(){var n=root.getElementById('q');n&&n.focus()},0)},
 stSheet:function(d){S.sheet={k:'stage',lead:d.id}},fltSheet:function(){S.sheet={k:'filter'}},plusSheet:function(){S.sheet={k:'plus',lead:S.lead}},moreSheet:function(){S.sheet={k:'more',lead:S.lead}},closeSheet:function(){S.sheet=null},
 sheetMove:function(d){var id=S.sheet.lead;S.sheet=null;move(id,d.id)},
 useTpl:function(d){S.sheet=null;S.msg=by(D.templates,d.id).text||'';S.tab='chat'},noteS:function(){S.sheet=null;S.note=true;setTimeout(function(){root.getElementById('msg').focus()},0)},botS:function(){S.sheet=null;A.bot()},toTasks:function(){S.sheet=null;S.tab='tasks'},copyPh:function(){copy(L(S.lead).phone);S.sheet=null},copyTg:function(){copy('@'+L(S.lead).tg.user);S.sheet=null},
 openTg:function(d){var l=L(d.id);S.sheet=null;if(!l.tg.user){toast('У клиента нет @имени. Пиши ему здесь через бота');return}if(O.demo){toast('Здесь откроется чат с @'+l.tg.user);return}var u='https://t.me/'+encodeURIComponent(l.tg.user);if(tw&&tw.openTelegramLink)tw.openTelegramLink(u);else window.open(u,'_blank','noopener')},
 invite:function(){copy(botLink(by(D.sources,L(S.lead).src).start));return false},copySrc:function(d){copy(botLink(D.sources[+d.id].start));return false},copyJoin:function(d){copy(botLink('team_'+D.team[+d.id].id));return false},
 askPh:function(){var l=L(S.lead);S.sheet=null;S.tab='chat';log(l,'Клиенту отправлена кнопка «Поделиться номером»');emit('contact.request',{leadId:l.id,telegramId:l.tg.id||null})},
 pick:function(){S.sheet=null;var id=S.lead,i=document.createElement('input');i.type='file';i.onchange=function(){var f=i.files[0],l=L(id);if(!f||!l||!canSend(l).ok)return;var m={id:uid('g'),f:'m',k:/^image\//.test(f.type)?'photo':'file',t:f.name,at:now()};files[m.id]=f;if(m.k=='photo')prev[m.id]=URL.createObjectURL(f);l.msgs.push(m);takeOver(l);render()};i.click()},
 srcO:function(d){S.srcOpen=+d.id},
 move:function(d){move(S.lead,d.id);return false},
 lose:function(d){var l=L(S.gate.id),u=snap();l.reason=d.id;put(l,sg(S.gate.stage,D.funnels.find(function(x){return x.id==l.funnel})));S.gate=null;setTimeout(function(){toast(l.name+': отказ, '+d.id.toLowerCase(),u)},0)},
 gateX:function(){S.gate=null},
 gateOk:function(){var l=L(S.gate.id),f=D.funnels.find(function(x){return x.id==l.funnel}),s=sg(S.gate.stage,f),m=missing(l,s);if(m.length){toast('Осталось заполнить: '+m.map(function(i){return by(D.fields,i).name}).join(', '));var n=root.getElementById('fi'+m[0]+'g');n&&n.focus();return false}var u=snap();put(l,s);S.gate=null;toast(l.name+': '+s.name,u)},
 bot:function(){var l=L(S.lead);l.bot=!l.bot;log(l,l.bot?'Переписку ведёт бот':'Переписку ведёт '+by(D.team,l.who).name)},
 note:function(){S.note=!S.note},
 send:function(){var l=L(S.lead),t=(S.msg||'').trim(),nt=S.note||!canSend(l).ok;if(!t){root.getElementById('msg').focus();return false}l.msgs.push({f:nt?'n':'m',t:t,at:now()});if(!nt)takeOver(l);S.msg='';S.note=false},
 delLead:function(){S.sheet=null;var l=L(S.lead),u=snap();D.leads=D.leads.filter(function(x){return x!=l});S.lead=null;toast('Удалён: '+l.name,u)},
 sim:function(){go('leads');var x=SIM[simN++%SIM.length],src=D.sources.filter(function(s){return s.on&&s.funnel==F().id})[0]||D.sources[0];S.stage=F().stages[0].id;S.mode='list';S.q=S.src=S.who='';newLead({name:x[0],tg:{id:String(700900000+(Date.now()%1e8)),user:translit(x[0]),blocked:false,started:true},src:src.id,who:D.team.some(function(m){return m.id==src.who})?src.who:turn(),bot:src.first=='bot',msg:x[1]});toast('Новый лид: '+x[0]+', '+src.name+'. Ведёт '+(src.first=='bot'?'бот':by(D.team,D.leads[D.leads.length-1].who).name))},
 editStage:function(d){go('set');S.setTab='stages';S.setStage=d.id;S.setOpen=true;S.del=null},
 addStage:function(){var f=F(),i=f.stages.findIndex(function(s){return s.kind!='work'});if(i<0)i=f.stages.length;var s={id:uid('st'),name:'Новый этап',color:COL[i%COL.length],kind:'work',limit:24,req:[],rules:[]};f.stages.splice(i,0,s);A.editStage({id:s.id});setTimeout(function(){var n=root.getElementById('snm');n&&(n.focus(),n.select())},0)},
 setTab:function(d){S.setTab=d.id;S.setOpen=false;S.del=null},setBack:function(){S.setOpen=false},
 pickStage:function(d){S.setStage=d.id;S.setOpen=true;S.del=null},up:function(d){shift(d.id,-1)},dn:function(d){shift(d.id,1)},
 color:function(d){sg(S.setStage).color=d.id},
 req:function(d){var r=sg(S.setStage).req,i=r.indexOf(d.id);i<0?r.push(d.id):r.splice(i,1)},
 addRule:function(){sg(S.setStage).rules.push(rule('enter','task','Написать клиенту'))},
 tog:function(d){setPath(d.path,!getPath(d.path))},
 delItem:function(d){var u=snap();getPath(d.path).splice(+d.id,1);toast('Удалено',u)},
 delStage:function(){S.del=S.setStage},delStageX:function(){S.del=null},
 delStage2:function(){var f=F(),s=sg(S.setStage),i=f.stages.indexOf(s),sel=root.getElementById('dto'),to=sel?sel.value:(f.stages[i-1]||f.stages[i+1]).id,u=snap(),prev=(f.stages[i-1]||f.stages[i+1]).id;D.leads.forEach(function(l){if(l.funnel!=f.id)return;if(l.stage==s.id){l.stage=to;l.since=now();log(l,'Этап: '+sg(to).name)}if(l.max==s.id)l.max=prev});f.stages.splice(i,1);f.stages.forEach(function(x){x.rules.forEach(function(r){if(r.act=='move'&&r.arg==s.id)r.arg=to})});if(S.stage==s.id)S.stage='all';S.setStage=prev;S.del=null;S.setOpen=false;toast('Этап удалён: '+s.name,u)},
 addTpl:function(){D.templates.push({id:uid('t'),name:'Новый шаблон',text:''})},
 goFields:function(){go('set');S.setTab='fields'},
 reset:function(){var u=snap();D=seed();S.stage='all';S.lead=null;toast('Макет сброшен',u)},
 copyJ:function(){copy(json(),root.getElementById('json'));return false},copyFn:function(){copy(fnText());return false},
 period:function(d){S.period=+d.id},fn:function(d){D.fn[d.id]=d.v},
 show:function(d){var v=d.id;if(v=='bot'){host.dispatchEvent(new CustomEvent('funnel-demo-chat'));return}S.newFunnel=false;if(v.indexOf('set:')==0){S.view='set';S.setTab=v.slice(4);S.setOpen=S.setTab=='stages'}else if(v=='general'){S.view='set';S.setTab='general'}else if(v=='stats')S.view='stats';else if(v=='newf')S.newFunnel=true;else if(v=='add')return A.add();else{S.view='leads';S.add=false;S.mode=v=='board'?'board':'list';S.stage=v=='flag'?'flag':'all';var x=shown()[0];S.lead=(v=='chat'||v=='tasks'||v=='leads'&&!S.narrow)&&x?x.id:null;S.tab=v=='tasks'?'tasks':'chat'}}
};
var C={
 funnel:function(v){if(v=='+'){S.newFunnel=true;return}D.currentFunnel=v;S.newFunnel=false;S.stage='all';S.lead=null;S.sel={};S.setStage=F().stages[0].id},
 src:function(v){S.src=v},who:function(v){S.who=v},sort:function(v){S.sort=v},
 sel:function(v,t){S.sel[t.dataset.id]=t.checked},
 bulkMove:function(v){var s=sg(v),u=snap(),ok=0,no=0;Object.keys(S.sel).forEach(function(id){if(!S.sel[id])return;var l=L(id);if(!l||l.stage==v)return;if(missing(l,s).length){no++;return}if(s.kind=='lost')l.reason='Не указана';put(l,s);ok++});S.sel={};toast((ok?'Переведено: '+ok:'Никто не переведён')+(no?'. Не заполнены поля: '+no:''),ok?u:null)},
 bulkWho:function(v){var u=snap(),n=0;Object.keys(S.sel).forEach(function(id){if(S.sel[id]&&L(id)){L(id).who=v;n++}});S.sel={};toast('Назначено: '+n,u)},
 lname:function(v){if(v.trim())L(S.lead).name=v.trim()},phone:function(v){L(S.lead).phone=v},ltg:function(v){var l=L(S.lead),u=user(v),d=u&&D.leads.find(function(q){return q!=l&&q.tg.user.toLowerCase()==u.toLowerCase()});if(d){toast('Этот Telegram уже у лида '+d.name);return}l.tg.user=u},teamTg:function(v,t){D.team[+t.dataset.id].tg=user(v)},botName:function(v){D.bot=user(v)},lwho:function(v){var l=L(S.lead);l.who=v;log(l,'Ответственный: '+by(D.team,v).name)},lsrc:function(v){L(S.lead).src=v},
 lfun:function(v){var l=L(S.lead),f=D.funnels.find(function(x){return x.id==v}),u=snap();l.funnel=v;l.stage=l.max=f.stages[0].id;l.since=now();log(l,'Воронка: '+f.name);S.lead=null;toast(l.name+': '+f.name,u)},
 cardStage:function(v){move(S.lead,v);return false},reason:function(v){L(S.lead).reason=v},
 val:function(v,t){L(S.lead).vals[t.dataset.f]=v},gate:function(v,t){L(S.gate.id).vals[t.dataset.f]=v;return false},
 tpl:function(v){var t=by(D.templates,v);S.msg=t.text||'';setTimeout(function(){root.getElementById('msg').focus()},0)},
 taskDone:function(v,t){var l=L(S.lead),k=by(l.tasks,t.dataset.id);k.done=t.checked;log(l,(t.checked?'Сделано: ':'Снова в работе: ')+k.t)},
 path:function(v,t){if(/name$/.test(t.dataset.path)&&!v.trim())return;setPath(t.dataset.path,t.dataset.num?Math.max(0,+v||0):v)},
 ruleAct:function(v,t){var r=getPath(t.dataset.path);r.act=v;r.arg=v=='msg'?(D.templates[0]||{}).id:v=='task'?'Написать клиенту':v=='notify'?'Ответственного':v=='assign'?D.team[0].id:v=='move'?F().stages[0].id:''}
};
function val(id){return root.getElementById(id).value.trim()}
var SB={
 task:function(){var l=L(S.lead),d=val('tkD');l.tasks.push({id:uid('k'),t:val('tkT'),at:d?+new Date(d):now()+DAY,done:false});log(l,'Задача: '+val('tkT'))},
 add:function(){var ph=val('aph').replace(/\D/g,''),un=user(val('atg')),dup=D.leads.find(function(l){return un&&l.tg.user.toLowerCase()==un.toLowerCase()||ph.length>6&&l.phone.replace(/\D/g,'')==ph});if(dup){if(dup.funnel!=D.currentFunnel)D.currentFunnel=dup.funnel;S.add=false;S.lead=dup.id;toast('Этот клиент уже есть: '+dup.name);return}var l=newLead({name:val('anm'),phone:val('aph'),tg:{id:'',user:un,blocked:false,started:false},src:val('asr'),stage:val('ast'),who:val('awh'),need:val('and'),bot:false});S.add=false;S.lead=l.id;S.tab='chat';S.stage='all';toast('Добавлен: '+l.name)},
 src:function(){var id=uid('s');D.sources.push({id:id,name:val('nsrc'),type:val('nsty'),start:val('nsty')=='bot'?id:'',on:true,funnel:F().id,who:'turn',first:'man'})},
 fld:function(){D.fields.push({id:uid('f'),name:val('nfld'),type:'text'})},
 team:function(){D.team.push({id:uid('m'),name:val('ntm'),on:true,role:'Менеджер',tg:'',ok:false})},
 rsn:function(){D.reasons.push(val('nrs'))},
 funnel:function(){var p=root.querySelector('[name=pst]:checked').value.split(', '),f={id:uid('f'),name:val('nfn'),stages:p.map(function(n,i){return {id:uid('st'),name:n,color:i==p.length-1?COL[7]:i==p.length-2?COL[2]:COL[[0,1,3,4,5,6][i%6]],kind:i==p.length-1?'lost':i==p.length-2?'won':'work',limit:i<p.length-2?24:0,req:[],rules:[]}})};D.funnels.push(f);D.currentFunnel=f.id;S.newFunnel=false;S.view='set';S.setTab='stages';S.setStage=f.stages[0].id;S.lead=null;S.stage='all';toast('Создана воронка: '+f.name)}
};
app.addEventListener('click',function(ev){if(noClick){noClick=false;return}var t=ev.target.closest('[data-act]');if(!t||t.disabled)return;if(ev.target.closest('.ckw'))return;var r=A[t.dataset.act](t.dataset);if(r!==false)render()});
app.addEventListener('keydown',function(ev){var t=ev.target;if((ev.key=='Enter'||ev.key==' ')&&t.classList.contains('kc')){ev.preventDefault();t.click()}
 if(t.id=='msg'&&ev.key=='Enter'&&(ev.ctrlKey||ev.metaKey)){A.send()!==false&&render()}});
root.addEventListener('keydown',function(ev){if(ev.key=='Escape'&&S.sheet){S.sheet=null;render();return}if(ev.key=='Escape'&&S.view=='leads'&&(S.gate||S.lead||S.add)&&!/INPUT|TEXTAREA|SELECT/.test(root.activeElement.tagName)){if(S.gate)S.gate=null;else A.close();render()}});
app.addEventListener('change',function(ev){var t=ev.target.closest('[data-chg]');if(!t)return;var r=C[t.dataset.chg](t.value,t);if(r!==false){var n=ev.target;setTimeout(render,0)}});
var qt;app.addEventListener('input',function(ev){var k=ev.target.dataset.inp;if(k=='q'){S.q=ev.target.value;clearTimeout(qt);qt=setTimeout(function(){if(S.view!='leads'){go('leads')}render()},160)}if(k=='draftmsg'){S.msg=ev.target.value;grow()}if(!k)dirty=ev.target.id});
app.addEventListener('submit',function(ev){var k=ev.target.dataset.sub;if(!k)return;ev.preventDefault();SB[k]();dropForms=k;render()});
/* смахивание */
var noClick=false,sw=null;
app.addEventListener('pointerdown',function(ev){noClick=false;var t=S.narrow&&ev.pointerType!='mouse'&&ev.isPrimary&&!ev.target.closest('.qk')&&ev.target.closest('[data-swipe]');sw=t?{el:t,x:ev.clientX,y:ev.clientY,dx:0,on:false}:null});
app.addEventListener('pointermove',function(ev){if(!sw||!ev.isPrimary)return;var dx=ev.clientX-sw.x,dy=ev.clientY-sw.y;
 if(!sw.on){if(Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)){sw=null;return}if(Math.abs(dx)<12)return;sw.on=true;sw.el.classList.add('mv');try{sw.el.setPointerCapture(ev.pointerId)}catch(x){}}
 if(dx>0&&!sw.el.dataset.next)dx=Math.min(dx,18);sw.dx=Math.max(-130,Math.min(190,dx));sw.el.classList.toggle('lft',sw.dx<0);sw.el.querySelector('.lr').style.transform='translateX('+sw.dx+'px)'});
function swEnd(ev){if(!sw)return;var w=sw;sw=null;if(!w.on)return;noClick=true;setTimeout(function(){noClick=false},350);w.el.classList.remove('mv');w.el.querySelector('.lr').style.transform='';if(ev.type=='pointercancel')return;
 var id=w.el.dataset.swipe;if(w.dx>84){var n=nextStage(L(id));n&&move(id,n.id)}else if(w.dx<-72){S.sheet={k:'stage',lead:id};render()}}
app.addEventListener('pointerup',swEnd);app.addEventListener('pointercancel',swEnd);
/* перетаскивание */
var drag=null;
app.addEventListener('dragstart',function(ev){var l=ev.target.closest('[data-lead]'),s=ev.target.closest('[data-stage]');drag=l?{lead:l.dataset.lead}:s?{stage:s.dataset.stage}:null;if(drag){ev.dataTransfer.effectAllowed='move';ev.dataTransfer.setData('text/plain','x')}});
function tgt(ev){return drag&&ev.target.closest&&ev.target.closest(drag.lead?'[data-drop]':'[data-reorder]')}
function clr(){app.querySelectorAll('.over').forEach(function(x){x.classList.remove('over')})}
app.addEventListener('dragover',function(ev){var t=tgt(ev);clr();if(t){ev.preventDefault();t.classList.add('over')}});
app.addEventListener('drop',function(ev){var t=tgt(ev);clr();if(!t)return;ev.preventDefault();var d=drag;drag=null;if(d.lead)move(d.lead,t.dataset.drop);else{var a=F().stages,i=a.findIndex(function(s){return s.id==d.stage}),j=a.findIndex(function(s){return s.id==t.dataset.reorder});a.splice(j,0,a.splice(i,1)[0]);render()}});
app.addEventListener('dragend',function(){drag=null;clr()});


/* ---------- запуск и внешние команды ---------- */
function fresh(){S.lead=null;S.add=false;S.gate=null;S.sheet=null;S.stage='all';S.sel={};S.newFunnel=false;S.setStage=F().stages[0].id}
function silent(fn){save();var r=fn();rebase();if(O.storageKey)try{localStorage.setItem(O.storageKey,lastJ)}catch(x){}if(undoEl){undoEl.remove();undoEl=null}render();return r}
box0=root.querySelector('.root');
if(O.demo){try{D=O.storageKey&&JSON.parse(localStorage.getItem(O.storageKey))}catch(x){}if(!D||!D.leads)D=seed()}else D=build(O.data);
if(!has('leads'))S.view=O.sections[0];
S.narrow=(box0.clientWidth||window.innerWidth)<=860;
fresh();if(O.demo&&!S.narrow&&L('l13'))S.lead='l13';
rebase();hash();render();
if(tw&&tw.initDataUnsafe&&/^lead_/.test(tw.initDataUnsafe.start_param||'')){var sl=L(tw.initDataUnsafe.start_param.slice(5));if(sl){D.currentFunnel=sl.funnel;S.lead=sl.id;S.tab='chat';render()}}
var ro=new ResizeObserver(function(){var w=box0.clientWidth;if(!w)return;var n=w<=860;if(n!=S.narrow){S.narrow=n;S.sheet=null;S.find=false;save();render()}});
function vv(){var v=window.visualViewport;if(!v)return;var over=host.getBoundingClientRect().bottom-(v.offsetTop+v.height);box0.style.height=over>90&&root.activeElement&&S.narrow?'calc(100% - '+Math.round(over)+'px)':''}
function onHash(){hash();render()}
function hash(){if(!O.hash)return;var m={leads:'leads',stats:'stats',setup:'set',approve:'fn'},h=m[location.hash.slice(1)];if(h&&has(h))go(h)}
var bound=false;
return {
 connect:function(){if(bound)return;bound=true;ro.observe(box0);if(tw)twOn();if(window.visualViewport)visualViewport.addEventListener('resize',vv);if(O.hash)window.addEventListener('hashchange',onHash);if(O.history&&!tw)window.addEventListener('popstate',onPop);window.addEventListener('pagehide',flush)},
 disconnect:function(){bound=false;flush();if(tw)twOff();ro.disconnect();if(window.visualViewport)visualViewport.removeEventListener('resize',vv);window.removeEventListener('hashchange',onHash);window.removeEventListener('popstate',onPop);window.removeEventListener('pagehide',flush)},
 setData:function(d){flush();D=build(d);if(undoEl){undoEl.remove();undoEl=null}fresh();rebase();render()},
 getData:function(){return {config:pubConfig(D),leads:D.leads.map(pubLead),funnel:D.currentFunnel}},
 addLead:function(x){var id=silent(function(){var l=fromLead(x,D);if(L(l.id))throw new Error('Лид '+l.id+' уже есть');var tid=l.tg.id&&D.leads.find(function(q){return q.tg.id==l.tg.id&&q.funnel==l.funnel});if(tid)throw new Error('Этот Telegram уже у лида '+tid.id);var src=by(D.sources,l.src);if(x.funnel==null&&src.funnel&&D.funnels.some(function(f){return f.id==src.funnel})){l.funnel=src.funnel;l.stage=l.max=fOf(l).stages[0].id}if(!l.who)l.who=D.team.some(function(m){return m.id==src.who})?src.who:src.who=='free'?'':turn();if(x.bot==null)l.bot=src.first=='bot';D.leads.push(l);S.newId=l.id;return l.id});
  var l=L(id),s=sg(l.stage,fOf(l));if(O.rules!==false){runRules(l,s,'enter')}toast('Новый лид: '+l.name);render();if(l.who!==(x.assignee||''))emit('lead.updated',{leadId:id,changes:{assignee:l.who,bot:l.bot,funnel:l.funnel}});return id},
 updateLead:function(id,p){silent(function(){var i=D.leads.findIndex(function(l){return l.id==id});if(i<0)throw new Error('Нет лида '+id);var o=pubLead(D.leads[i]);if(p.telegram)p=Object.assign({},p,{telegram:Object.assign({},o.telegram,p.telegram)});if(p.values)p=Object.assign({},p,{values:Object.assign({},o.values,p.values)});var n=fromLead(Object.assign(o,p,{id:id}),D);if(p.stage&&p.stage!=D.leads[i].stage&&!p.stageSince)n.since=now();var w=fOf(n).stages.filter(function(q){return q.kind!='lost'}),ix=function(z){return w.findIndex(function(q){return q.id==z})};if(ix(n.stage)>ix(n.max))n.max=n.stage;D.leads[i]=n})},
 removeLead:function(id){silent(function(){D.leads=D.leads.filter(function(l){return l.id!=id});if(S.lead==id)S.lead=null})},
 receiveMessage:function(id,m){m=typeof m=='string'?{text:m}:m;silent(function(){var l=L(id);if(!l)throw new Error('Нет лида '+id);if((!m.from||m.from=='client')){l.tg.blocked=false;l.tg.started=true}l.msgs.push({id:m.id||uid('g'),f:FROM[m.from]||'c',k:m.kind&&m.kind!='text'?m.kind:undefined,d:m.duration,u:m.url,t:String(m.text||''),at:ts(m.at,now()),by:m.author||undefined})});
  if(!m.from||m.from=='client'){var l=L(id);if(O.rules!==false){runRules(l,sg(l.stage,fOf(l)),'reply');render()}}},
 openLead:function(id){var l=L(id);if(!l)return false;D.currentFunnel=l.funnel;go('leads');S.stage='all';S.lead=id;S.tab='chat';S.msg='';S.gate=null;render();return true},
 refresh:render
};
}

var sheetCss=null;
var EVT_SECTIONS='leads,stats,set';
class SalesFunnel extends HTMLElement{
 constructor(){super();this._data=null;this._i=null;
  var r=this.attachShadow({mode:'open'});
  try{if(!sheetCss){sheetCss=new CSSStyleSheet();sheetCss.replaceSync(CSS_TEXT)}r.adoptedStyleSheets=[sheetCss]}catch(x){var st=document.createElement('style');st.textContent=CSS_TEXT;r.appendChild(st)}
  var b=document.createElement('div');b.className='root';b.innerHTML='<div class="app" id="app"></div><div class="toasts" id="toasts" aria-live="polite"></div>';r.appendChild(b)}
 connectedCallback(){
  if(!this._i){if(Object.prototype.hasOwnProperty.call(this,'data')){var d=this.data;delete this.data;this._data=d}
   var t=this,at=function(n,v){return t.hasAttribute(n)?t.getAttribute(n):v};
   this._i=create(this,this.shadowRoot,{data:this._data,demo:t.hasAttribute('demo'),storageKey:at('storage-key',''),sections:at('sections',EVT_SECTIONS).split(',').map(function(x){return x.trim()}).filter(function(x){return /^(leads|stats|set|fn)$/.test(x)}),testLead:t.hasAttribute('test-lead'),history:t.hasAttribute('back-button'),hash:t.hasAttribute('hash'),undoMs:+at('undo-ms',6500),telegram:at('telegram','auto')!='off',ownTheme:at('colors','telegram')=='own',rules:at('rules','on')!='off'});
  }
  this._i.connect();this.dispatchEvent(new CustomEvent('funnel-ready'))}
 disconnectedCallback(){this._i&&this._i.disconnect()}
 get data(){return this._i?this._i.getData():this._data}
 set data(d){this._data=d;if(this._i)this._i.setData(d)}
}
['addLead','updateLead','removeLead','receiveMessage','openLead','refresh'].forEach(function(k){SalesFunnel.prototype[k]=function(){if(!this._i)throw new Error('Воронка ещё не добавлена на страницу');return this._i[k].apply(this._i,arguments)}});
if(!customElements.get('sales-funnel'))customElements.define('sales-funnel',SalesFunnel);
window.SalesFunnel={version:'0.3.0',mount:function(where,o){o=o||{};var el=document.createElement('sales-funnel');['theme','sections','undo-ms','storage-key','rules','telegram','colors'].forEach(function(k){if(o[k]!=null)el.setAttribute(k,Array.isArray(o[k])?o[k].join(','):o[k])});['demo','test-lead','back-button','hash'].forEach(function(k){if(o[k])el.setAttribute(k,'')});el.data=o.data||null;if(o.onEvent)el.addEventListener('funnel',function(e){o.onEvent(e.detail)});(typeof where=='string'?document.querySelector(where):where).appendChild(el);return el}};
})();
