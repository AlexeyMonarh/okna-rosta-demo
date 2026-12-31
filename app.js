const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
// Повторяем только загрузку изображений каталога. Личные файлы не отправляются.
document.addEventListener('error', event=>{
  const image=event.target
  if (!(image instanceof HTMLImageElement) || !image.isConnected) return
  const path=image.getAttribute('src')||''
  const match=path.replace('?v=3','').match(/^img\/(v?\d+)\.(?:jpg|webp)(\?retry=1)?$/)
  if(!match) return
  const fallback=match[2]?'small/'+match[1]+'.webp':path.split('?')[0]+'?retry=1'
  setTimeout(()=>{
    if(image.isConnected && image.getAttribute('src')===path)image.src=fallback
  },match[2]?100:250)
},true)
const photos=['Дом у леса','Профиль окна','Окно в гостиной','Дом с мансардой','Выход на террасу','Входная дверь','Светлая лоджия','Фурнитура окна','Сборка рамы','Вид на террасу','Дом с арочным окном','Разрез профильной системы','Кот на подоконнике','Зимняя панорама']
const pics=photos.map((_,i)=>'img/'+i+'.webp')
const choices=['Окно','Балкон','Дверь']
const names=['Архитектурный альбом','Лаборатория окна','Дома хорошо!','Что ставим?','Смена сезонов']
const logos=[
'M2 39V10L19 3V39H2ZM25 3L40 10V39H25Z',
'M3 4H19V20H3ZM25 4H41V20H25ZM3 26H19V41H3ZM25 26H41V41H25Z',
'M4 40V21A18 18 0 0 1 40 21V40ZM4 23H40M22 4V40',
'M3 41V14L15 4V41ZM22 41V14L40 4V41Z',
'M3 39V12L22 4L41 12V39ZM12 39V18L22 14L32 18V39M22 14V39']
const icons={arrow:'M3 12H21M13 4l8 8-8 8',up:'M5 19L19 5M6 5H19V18',prev:'M21 12H3M11 4l-8 8 8 8',down:'M12 3V21M4 13l8 8 8-8',close:'M4 4L20 20M20 4L4 20',pin:'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0',menu:'M2 8H22M2 16H22',calc:'M4 2h16v20H4ZM8 6h8M8 11h1m3 0h1m3 0h.1M8 15h1m3 0h1m3 0h.1M8 19h1m3 0h1m3 0h.1',win:'M2 3H22V21H2ZM12 3V21M9 10V14',door:'M5 22V2H19V22M2 22H22M15 10V14',bal:'M2 2H22V22H2ZM2 14H22M9 2V14M15 2V14',plus:'M4 12H20M12 4V20'}
const icon=(k)=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[k]}"/></svg>`
const img=(i,c='')=>`<img class="${c}" src="${pics[i]}" alt="${photos[i]}">`
const btn=(a,t,c='')=>`<button type="button" class="${c}" data-act="${a}">${t}</button>`
const ib=(a,t,k)=>`<button type="button" class="ib" data-act="${a}" aria-label="${t}">${icon(k)}</button>`

let theme=1,scene=0,kind=0,slide=0,selected=0
const order=[[0,3,4,6,5,2],[2,6,5,0,4,3],[2,6,4,3,0,5],[3,5,6,0,2,4],[4,0,3,2,6,5]]
const nav=()=>`<nav>${btn('products','Продукция')}${btn('making','Производство')}${btn('gallery','Наши работы')}${btn('calc','Калькулятор')}${btn('contacts','Контакты')}</nav>`
function logo(){return `<button type="button" class="logo" data-act="home" aria-label="Окна Роста, главная"><svg viewBox="0 0 44 44" aria-hidden="true"><path d="${logos[theme-1]}"/></svg>Окна Роста</button>`}
const go=(t='Рассчитать стоимость')=>btn('calc',t+icon('arrow'),'primary')
const city=`<span class="city">${icon('pin')}Биробиджан</span>`
const arrows=()=>`<div class="arrows">${ib('prev','Предыдущий вид','prev')}${ib('next','Следующий вид','arrow')}</div>`
const services=()=>`<div class="services">${['Окна','Балконы','Двери'].map((t,i)=>btn('kind'+i,icon(['win','bal','door'][i])+t)).join('')}</div>`
function detail(i){selected=i;return `<div class="content detail">${img(i)}<article>${btn('gallery',icon('prev')+' К проектам')}<small>ВИЗУАЛИЗАЦИЯ</small><h2>${photos[i]}</h2><p>${['Панорамные секции идут вдоль двух стен. Угловое остекление открывает вид на участок из любой точки гостиной.','','Белые рамы и широкий деревянный подоконник. У окна можно устроить место для отдыха.','Треугольные секции повторяют скат крыши и пропускают свет на второй этаж.','Раздвижные двери соединяют гостиную с террасой. Створка уходит в сторону и оставляет проход свободным.','Входная дверь с узкой стеклянной вставкой сбоку. В прихожую попадает дневной свет.','Белые рамы и встроенная скамья оставляют место для небольшого столика на лоджии.'][i]}</p>${go('Рассчитать похожий вариант')}</article></div>`}
function calc(){return `<div class="content calculator"><div><small>ПРЕДВАРИТЕЛЬНЫЙ РАСЧЁТ</small><h2>Калькулятор</h2>${services()}<div class="dimensions"><label>Ширина, мм<input aria-describedby="spec" id="w" type="number" step="1" min="400" max="6000" required value="${[1400,3000,900][kind]}"></label><label>Высота, мм<input aria-describedby="spec" id="h" type="number" step="1" min="400" max="3500" required value="${[1450,1500,2100][kind]}"></label></div><label>Материал рамы<select id="material"><option>ПВХ</option><option>Алюминий</option></select></label>${extraParams()}<label class="check"><input type="checkbox" id="install" checked>Включить монтаж</label><p class="note">Демонстрационные тарифы. Итоговую цену менеджер уточнит после замера.</p></div><aside><div class="drawing" aria-hidden="true"><div class="frame"><i></i><b></b><span></span></div></div><small id="spec"></small><output role="status"></output>${btn('quote','Оставить заявку '+icon('arrow'),'primary')}</aside></div>`}
const modal=$('dialog')
modal.addEventListener('cancel',e=>{if(busy)e.preventDefault()})
function panel(title,body,cls=''){
modal.className=cls
modal.innerHTML=ib('close','Закрыть','close')+`<h2 id="modalTitle">${title}</h2>`+body
modal.showModal();modal.scrollTop=0
}
let draft={name:'',tel:''}
document.addEventListener('click',e=>{let b=e.target.closest('[data-act]');if(b)act(b.dataset.act)})
document.addEventListener('input',e=>{if(e.target.closest('.calculator'))compute()})
modal.addEventListener('click',e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}})

const htmlSafe=x=>String(x??'').replace(/[<>&"']/g,t=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[t]))
const initial={phone:'+7 (42622) 2-00-80',address:'Биробиджан, ул. Комсомольская, 16Б',rates:[11300,9100,16200],install:2400,heads:['','','','',''],texts:['','','','',''],works:[],inbox:[],hidden:[],overrides:{},service:[]}
let state=structuredClone(initial),db,dbError='',route='',filter='Все',requestId='',quoteText='',busy=false
const phoneLink=()=>`<a class="phone" href="tel:${state.phone.replace(/[^+0-9]/g,'')}">${htmlSafe(state.phone)}</a>`
const persist=async next=>{
if(!db)throw Error('Браузер заблокировал хранилище. Откройте каталог в обычном окне Chrome.')
await new Promise((ok,fail)=>{let tx=db.transaction('settings','readwrite');tx.oncomplete=ok;tx.onabort=()=>fail(Error('Не удалось сохранить. Проверьте свободное место в браузере.'));tx.objectStore('settings').put(next,'local')});state=next
}
async function boot(){
try{let req=indexedDB.open('rostaDemoV2',1)
req.onupgradeneeded=()=>req.result.createObjectStore('settings')
db=await new Promise((ok,no)=>{req.onsuccess=()=>ok(req.result);req.onerror=no})
let r=db.transaction('settings').objectStore('settings').get('local')
let saved=await new Promise((ok,no)=>{r.onsuccess=()=>ok(r.result);r.onerror=no})
if(saved)state={...state,...saved}
}catch{dbError='Хранилище браузера недоступно. Для сохранения откройте файл в обычном окне Chrome.'}
start()
}
const labels=['Окна','Балконы','Двери']
function works(){
let records=order[theme-1].map((n)=>({id:'s'+n,title:photos[n],src:pics[n],type:n===6?1:[4,5].includes(n)?2:0,desc:copyFor(n),...state.overrides['s'+n]})).filter(x=>!state.hidden.includes(x.id))
return [...state.works,...records]
}
function copyFor(n){let el=document.createElement('div');el.innerHTML=detail(n);return el.querySelector('p').textContent}
function tile(x){return btn('job-'+x.id,`<img src="${x.src}" alt=""><span>${htmlSafe(x.title)}${icon('up')}</span>`,'project')}
function work(){
let list=works(),set=list.slice(showcase).concat(list.slice(0,showcase)).slice(0,3)
return `<div class="content gallery wrap" id="gallery"><div class="head"><div><small>ПРИМЕРЫ ОСТЕКЛЕНИЯ</small><h2>${['Наши работы','Выберите проект','Идеи для дома','ПРОЕКТЫ','Виды из дома'][theme-1]}</h2></div><div>${btn('gallery','Все проекты '+icon('up'),'under')}${list.length>3?arrows().replace('data-act="prev"','data-act="gprev"').replace('data-act="next"','data-act="gnext"'):''}</div></div><div class="grid">${set.map(tile).join('')||'<p>Пока нет работ.</p>'}</div></div>`}
function showWorks(){return `<div class="wrap"><small>Визуализации для примера</small><h1>Наши работы</h1><div class="filters">${['Все',...labels].map((t,i)=>btn('filter'+i,t,t===filter?'chosen':'')).join('')}</div><div class="portfolio">${works().filter(x=>filter==='Все'||labels[x.type]===filter).map(tile).join('')||'<p>В этой категории пока нет работ.</p>'}</div></div>`}
function service(i,job){
let [title,sub,copy,pic,opts]=products[i]
return `<div class="serviceMain wrap"><img src="${job?job.src:pics[pic]}" alt=""><div><small>${job?'Проект　 /　'+labels[i]:sub}</small><h1>${htmlSafe(job?job.title:title)}</h1><p>${htmlSafe(job?job.desc:(state.service[i]||copy))}</p>${opts.map(v=>'<div class="poption">'+v+'</div>').join('')}${btn('kind'+i,'Рассчитать стоимость '+icon('arrow'),'primary')}</div></div>`}
function page(slug){
let title,body
if(slug==='products'){title='Продукция';body=productSection()+processBlock()+faq()}
else if(slug.startsWith('product')&&/^product[0-2]$/.test(slug)){let i=+slug.at(-1);title=products[i][0];body=service(i)+calculator()+work()+faq()}
else if(slug==='gallery'){title='Наши работы';body=showWorks()}
else if(slug.startsWith('job-')){let job=works().find(x=>x.id===slug.slice(4));if(!job)return page('gallery');title=job.title;body=service(job.type,job)+work()}
else if(slug==='calc'){title='Калькулятор';body=calculator()+faq()}
else if(slug==='contacts'){title='Контакты';body=`<div class="wrap serviceMain">${img(8)}<div><small>Окна Роста</small><h1>Контакты</h1><p>${htmlSafe(state.address)}</p>${phoneLink()}<p>Позвоните нам или оставьте заявку. Укажите удобное время для ответа и приложите фото проёма.</p>${btn('lead','Заказать звонок '+icon('arrow'),'primary')}</div></div>`+faq()}
else if(slug==='making'){title='Производство';body=processBlock()+work()+faq()}
else return ''
return `<div class="inside">${header()}<div class="crumb"><a href="#${theme}">Главная</a>　/　${htmlSafe(title)}</div><div class="long">${body}${end()}</div></div>`
}
function gotoPage(slug){
let hash='#'+theme+(slug==='home'?'':'/'+slug)
if(location.hash===hash)start();else location.hash=hash}
const covers=[10,11,12,3,4]
let opened=0,modeIndex=0,explain=0
const brand=()=>logo().replace('Окна Роста</button>',(['Окна Роста','РОСТА<span> / ПВХ</span>','окна роста','ОКНА РОСТА','Окна Роста'][theme-1])+'</button>')
const compactMenu=()=>btn('menu',icon('menu')+'<span>Меню</span>','compact')
const actionLink=(k,t)=>`<a href="#${theme}/${k}">${t}</a>`
function header(){
const parts=[
[brand(),actionLink('products','Коллекция'),actionLink('gallery','Проекты'),actionLink('contacts','Контакты'),btn('lead','Обсудить проект','topcta'),compactMenu()],
[compactMenu(),brand(),actionLink('products','Каталог'),actionLink('making','Цех'),actionLink('gallery','Объекты'),phoneLink(),btn('lead','Вызвать замерщика','topcta')],
[brand(),actionLink('product0','Окна'),actionLink('product1','Балконы'),actionLink('product2','Двери'),btn('lead','Заказать звонок','topcta'),compactMenu()],
[brand(),city,phoneLink(),btn('calc','Рассчитать','topcta'),compactMenu()],
[brand(),actionLink('gallery','Галерея'),btn('lead','Заказать замер','topcta'),compactMenu()]]
return `<div class="topnav">${parts[theme-1].join('')}</div>`
}
const cover=(idx,cls='')=>`<img class="${cls}" src="${state.covers?.[theme]||pics[idx]}" alt="${photos[idx]}">`
const displayText=(v)=>state.heads[theme-1]?htmlSafe(state.heads[theme-1]):v
const introText=(v)=>htmlSafe(state.texts[theme-1]||v)
const slot=(n,name,k)=>btn('focus'+n,img(k)+'<span>'+name+'</span>',n===slide?'isactive':'')
function heroContent(){
if(theme===1)return `<div class="folio"><div class="folioText"><div class="overline">Мастерская остекления　/　Биробиджан</div><h1>${displayText('Архитектура<br><i>света</i>')}</h1><p>${introText('Проектируем и устанавливаем окна под архитектуру вашего дома.')}</p>${btn('calc','Рассчитать проект '+icon('up'),'artlink')}<div class="folioPick">${slot(0,'Вилла',10)}${slot(1,'Мансарда',3)}${slot(2,'Терраса',9)}</div></div><div class="folioImage">${slide?img([10,3,9][slide]):cover(10)}<div class="folioCaption"><span>${['Арочное остекление','Остекление фронтона','Раздвижные двери'][slide]}</span>${btn('product'+(slide===2?2:0),'Подробнее '+icon('up'))}</div></div></div>`
if(theme===2)return `<div class="tech"><div class="techCopy"><div class="codecaption">Оконные системы　 /　 Биробиджан</div><h1>${displayText('Соберите<br>своё <i>окно</i>')}</h1><p>${introText('Выберите конструкцию и размеры. Покажем предварительную цену с монтажом.')}</p><div class="systems">${labels.map((t,i)=>btn('system'+i,icon(['win','bal','door'][i])+t,modeIndex===i?'on':'')).join('')}</div><div class="fast"><label>Ширина, мм<input type="number" id="fastw" min="400" max="6000" required value="${[1400,3000,900][modeIndex]}"></label><label>Высота, мм<input type="number" required id="fasth" min="400" max="3500" value="${[1450,1500,2100][modeIndex]}"></label></div><div class="fastTotal"><div><span>Демо-расчёт</span><strong aria-live="polite" id="fastsum"></strong></div>${btn('configure','Настроить '+icon('calc'),'primary')}</div></div><div class="lab">${cover(11)}${btn('lens0',icon('plus')+' Стеклопакет','lens l0')}${btn('lens1',icon('plus')+' Рама','lens l1')}<div class="techDetail">${['Два или три стекла. Подберём пакет под уровень шума и расположение комнаты.','Внутри рамы находятся воздушные камеры и усилитель. Выбираем профиль с учётом размеров проёма.'][explain]}</div></div></div>`
if(theme===3)return `<div class="happy"><div class="toon">${cover(12)}</div><div class="happyCopy"><div class="handnote">Сделано в Биробиджане</div><h1>${displayText('Дома <i>хорошо!</i>')}</h1><p>${introText('Выберите, чего не хватает дома. Подскажем, какое окно подойдёт вашей семье.')}</p><div class="needs">${['Больше тишины','Больше тепла','Больше света'].map((t,i)=>btn('need'+i,t)).join('')}</div>${btn('calc','Уже знаю размеры '+icon('calc'),'under')}</div></div><div class="stripe">${['Окна ПВХ','Балконы','Входные двери'].map((t,i)=>btn('product'+i,'✳　'+t)).join('')}</div>`
if(theme===4)return `<div class="poster"><h1>${displayText('Что <i>ставим?</i>')}</h1><p>${introText('Выберите изделие. Сделаем по вашим размерам и установим в Биробиджане.')}</p></div><div class="shutters">${['Окна','Балконы','Двери'].map((t,i)=>`<div class="shutter sh${i} ${opened===i?'wide':''}">${i===0?cover(3):img([3,6,5][i])}${btn('shutter'+i,'<span>'+t+'</span>'+icon(opened===i?'up':'plus'),'shutterName')}${opened===i?btn('product'+i,['Выбрать окна','Остеклить балкон','Выбрать дверь'][i]+icon('up'),'openLink'):''}</div>`).join('')}</div>`
return `<div class="seasons">${cover(4,'summer')}${img(13,'winter')}<div class="divider" aria-hidden="true"><span>↔</span></div><input id="seas" type="range" min="0" max="100" value="55" aria-label="Сравнить летний и зимний вид из окна"></div><div class="seasonText"><div><small>Панорамное остекление</small><h1>${displayText('Четыре сезона.<br><i>Один вид.</i>')}</h1><p>${introText('Окна и раздвижные двери для дома в Биробиджане.')}</p></div>${btn('calc','Узнать стоимость '+icon('up'),'glassbtn')}</div><div class="seasonsTools">${btn('summer','☀　Лето')}<span>Потяните за разделитель</span>${btn('winter','❄　Зима')}</div>`
}
function fastCalc(){
if(!$('#fastsum'))return
const w=$('#fastw'),h=$('#fasth'),valid=w.checkValidity()&&h.checkValidity()
$('#fastsum').textContent=valid?'≈ '+rub(100*Math.round(+w.value*h.value/1e6*(state.rates[modeIndex]+state.install)/100)):'Проверьте размеры'
$('[data-act=configure]').disabled=!valid
}
function shiftSeason(value){
$('.seasons').style.setProperty('--pos',value+'%')
$('#seas').value=value;$('#seas').setAttribute('aria-valuetext','Лето '+value+'%, зима '+(100-value)+'%')
}
document.addEventListener('input',e=>{if(e.target.id==='seas')shiftSeason(+e.target.value);if(e.target.closest('.fast'))fastCalc()})
function explore(a){
let i=Number(a.at(-1))
if(a==='summer'||a==='winter'){shiftSeason(a==='summer'?100:0);return true}
if(a==='configure'){
const w=$('#fastw').value,h=$('#fasth').value
kind=modeIndex;$('#calc').outerHTML=calculator();$('#w').value=w;$('#h').value=h;compute();jump('calc');return true}
if(a.startsWith('need')){let opts=[['Больше тишины','Если окна выходят на дорогу, обсудим стеклопакет со стёклами разной толщины и плотность прилегания створок.'],['Больше тепла','Уточним, откуда дует. Для нового окна подберём профиль и двухкамерный стеклопакет, проверим откосы и примыкания.'],['Больше света','Обсудим большие глухие секции с одной открывающейся створкой или выход на террасу.']][i]
panel(opts[0],img([2,7,9][i],'quizpic')+'<p>'+opts[1]+'</p>'+btn('advice'+i,'Подобрать окно','primary'));return true}
if(a.startsWith('advice')){kind=0;$('#calc').outerHTML=calculator();$('#glass').selectedIndex=i===2?0:1;$('#panes').selectedIndex=i===2?0:1;compute();jump('calc');return true}
if(a.startsWith('lens')){explain=i;$('.techDetail').textContent=['Два или три стекла. Подберём пакет под уровень шума и расположение комнаты.','Усилитель и воздушные камеры находятся внутри профиля. Подберём раму под размеры проёма.'][i];return true}
if(a.startsWith('focus')||a.startsWith('shutter')||a.startsWith('system')){
if(a.startsWith('focus'))slide=i
if(a.startsWith('shutter')){if(i===opened){gotoPage('product'+i);return true}opened=i}
if(a.startsWith('system'))modeIndex=i
$('.stage').innerHTML=header()+heroContent();fastCalc();$('[data-act="'+a+'"]').focus({preventScroll:true});return true}
return false
}

function extraParams(){
let options=[['1 створка','2 створки','3 створки'],['3 секции','4 секции','5 секций'],['1 створка','2 створки']][kind]
return `<div class="pricing"><label>Конструкция<select id="panes">${options.map((t,i)=>`<option ${i===(kind===2?0:1)?'selected':''}>${t}</option>`).join('')}</select></label><label>Цвет профиля<select id="shade"><option>Белый</option><option>Графит</option><option>Дуб</option></select></label><label>Стеклопакет<select id="glass"><option>Однокамерный</option><option>Двухкамерный</option></select></label><label>Количество<input id="count" type="number" min="1" max="50" value="1" required></label></div>`
}
function compute(){
let w=+$('#w').value,h=+$('#h').value,m=$('#material'),s=$('#shade'),glass=$('#glass'),panes=$('#panes'),count=+$('#count').value
let fields=[$('#w'),$('#h'),$('#count')],valid=fields.every(x=>x.checkValidity())
fields.forEach(el=>el.setAttribute('aria-invalid',!el.checkValidity()))
let n=parseInt(panes.value),color=['#fafbff','#434b54','#a67042'][s.selectedIndex]
$('.frame').style.cssText=valid?`width:min(74%,${84*w/h}cqh);aspect-ratio:${w}/${h};--panes:${n};--finish:${color}`:'visibility:hidden'
$('.frame b').textContent=valid?w:''
$('.frame span').textContent=valid?h:''
let spec=choices[kind]+' / '+w+' × '+h+' мм / '+m.value+' / '+count+' шт.'
$('#spec').textContent=valid?spec:'Ширина 400–6000 мм, высота 400–3500 мм. Количество от 1 до 50.'
let price=w*h/1e6*(state.rates[kind]*(m.selectedIndex?1.37:1)*(1+s.selectedIndex*.08)*(glass.selectedIndex?1.16:1)+($('#install').checked?state.install:0))+Math.max(0,n-[2,4,1][kind])*1450
let sum=Math.round(price*count/100)*100
$('output').textContent=valid?'≈ '+sum.toLocaleString('ru-RU')+' ₽':'Проверьте параметры'
quoteText=valid?[spec,panes.value,s.value,glass.value+' стеклопакет',$('#install').checked?'с монтажом':'без монтажа',$('output').textContent+' по условному тарифу'].join(', '):''
$('[data-act=quote]').disabled=!valid
$$('.calculator .services button').forEach((el,i)=>el.setAttribute('aria-pressed',i===kind))
}
function sourceFile(f){
return new Promise((ok,no)=>{if(!f||!['image/jpeg','image/webp','image/png'].includes(f.type)||f.size>10485760)return no(Error('Выберите PNG, JPEG или WebP до 10 МБ.'))
const reader=new FileReader()
reader.onerror=()=>no(Error('Не удалось прочитать файл. Повторите выбор.'))
reader.onload=async()=>{let x=new Image();x.src=reader.result;try{await x.decode();ok(reader.result)}catch{no(Error('Повреждённое изображение. Выберите другой файл.'))}}
reader.readAsDataURL(f)})
}
function lead(){
const estimate=scene===3?quoteText:''
panel('Связаться с нами',`<p>${htmlSafe(estimate||'Когда и как с вами связаться?')}</p><form id="request" novalidate><label>Имя<input name="name" autocomplete="given-name" maxlength="64" placeholder="Как к вам обращаться?"></label><label>Телефон для связи<input name="tel" type="tel" autocomplete="tel" required placeholder="+7 (___) ___-__-__" aria-describedby="error"></label><div class="form-grid"><label>Способ связи<select name="channel"><option>Звонок</option><option>Сообщение</option></select></label><label>Удобное время<select name="time"><option>В любое время</option><option>Утром</option><option>Днём</option><option>Вечером</option></select></label></div><label>Комментарий<textarea name="message" maxlength="500" placeholder="Что хотите установить?"></textarea></label><label>Фото проёма, до 10 МБ<input name="file" type="file" accept="image/jpeg,image/png,image/webp"></label><p class="note">Демо. Используйте тестовые данные. Заявка сохранится только в этом браузере и появится в разделе «Заявки» админки. Компания её не получит.</p><p role="alert" id="error"></p><button class="primary" type="submit">Сохранить заявку ${icon('arrow')}</button></form>`,'drawer')
let f=$('#request'),err=$('#error')
for(let k in draft)f.elements[k].value=draft[k]
f.oninput=()=>{for(let k in draft)draft[k]=f.elements[k].value}
f.onsubmit=async e=>{e.preventDefault();if(busy)return
let input=f.elements.tel,tel=input.value.trim()
if(!/^([78]\d{10}|\d{10})$/.test(tel.replace(/[ ()+\-]/g,''))){err.textContent='Укажите 10 цифр или 11 с кодом 7 или 8.';input.setAttribute('aria-invalid','true');input.focus();return}
let target=f.querySelector('button');target.disabled=busy=true;err.textContent='Сохраняем…'
try{
let record={id:Date.now(),date:new Date().toLocaleString('ru-RU'),name:f.elements.name.value,tel,channel:f.elements.channel.value,time:f.elements.time.value,message:f.elements.message.value,subject:estimate||document.title,photo:f.elements.file.files[0]?await sourceFile(f.elements.file.files[0]):'',status:0}
await persist({...state,inbox:[record,...state.inbox]})
draft={name:'',tel:''};if(!f.isConnected||!modal.open)return;modal.close();panel('Заявка сохранена','<p>Её можно проверить в админке этого браузера. Менеджеру ничего не отправлено.</p>'+btn('close','Готово','primary'))
}catch(e){err.textContent=e.message}finally{target.disabled=busy=false}}
}


let tab='overview',chosenAdmin=1
try{let last=sessionStorage.getItem('rostaChoice');if(/^[1-5]$/.test(last))chosenAdmin=Number(last)}catch{}
function rememberChoice(){try{sessionStorage.setItem('rostaChoice',String(chosenAdmin))}catch{}}
const adminMenu={overview:'Обзор',content:'Страницы',photos:'Работы',rates:'Цены',inbox:'Заявки',bills:'Расходы'}
const safe=htmlSafe
function offsetDate(days){let d=new Date();d.setDate(d.getDate()+days);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
const defaults=[{id:1,title:'Продление домена',vendor:'Регистратор домена',date:offsetDate(5),amount:1200,period:'Год',note:'Пример ежегодного платежа',paid:false},{id:2,title:'Хостинг сайта',vendor:'Хостинг-провайдер',date:offsetDate(12),amount:990,period:'Месяц',note:'Пример оплаты за месяц',paid:false}]
function bills(){return (state.bills||defaults).slice().sort((a,b)=>a.date.localeCompare(b.date))}
const rub=v=>Number(v).toLocaleString('ru-RU',{maximumFractionDigits:2})+' ₽'
const due=b=>new Date(b.date+'T00:00:00').toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'})
const field=(label,key,value='',type='text',extra='')=>`<label>${label}<input name="${key}" type="${type}" value="${safe(value)}" ${extra}></label>`
const textfield=(label,key,value='',extra='')=>`<label>${label}<textarea name="${key}" ${extra}>${safe(value)}</textarea></label>`
const saveButton=(txt='Сохранить изменения')=>`<div role="status" class="message"></div><button type="submit" class="primary">${txt} ${icon('arrow')}</button>`
function editForm(form,run){
let el=$(form);el.onsubmit=async e=>{e.preventDefault();if(busy)return;let b=el.querySelector('[type=submit]'),msg=el.querySelector('.message');busy=b.disabled=true;msg.textContent='Сохраняем…'
try{await run(Object.fromEntries(new FormData(el)));if(el.isConnected)msg.textContent='Сохранено в этом браузере.'}catch(err){msg.textContent=err.message}finally{busy=b.disabled=false}}
}
function adminPage(){
document.body.className='admin';document.title='Управление сайтом • Окна Роста'
let list=bills().filter(x=>!x.paid),newCount=state.inbox.filter(x=>!x.status).length
$('main').innerHTML=`<div class="workspace"><aside class="sidebar"><a href="#catalog" class="adminBrand">${icon('win')}Окна Роста</a><div>${Object.entries(adminMenu).map(([k,v])=>`<a href="#admin/${k}" ${tab===k?'aria-current="page"':''}>${v}${k==='inbox'&&newCount?' ('+newCount+')':''}</a>`).join('')}</div><a href="#catalog">${icon('prev')} Все макеты</a></aside><div class="desk"><div class="topbar"><span>Локальная демоверсия</span><a href="#${chosenAdmin}">Открыть сайт ${icon('up')}</a></div><h1>${adminMenu[tab]}</h1><p class="notice" role="status">${safe(dbError)}</p><div id="deskbody"></div></div></div>`
let body=$('#deskbody')
if(tour)tourBar();if(tab==='overview')body.innerHTML=`<div class="stats">${[['inbox','Новые заявки',newCount],['photos','Работы на сайте',works().length],['bills','К оплате',rub(list.reduce((a,x)=>a+Number(x.amount),0))]].map(([k,t,n])=>`<a href="#admin/${k}"><span>${t} ${icon('up')}</span><strong>${n}</strong></a>`).join('')}</div><div class="abox"><h2>Быстрые действия</h2><div class="actions">${btn('addwork','Добавить работу '+icon('plus'),'primary')}<a class="alt" href="#admin/content">Изменить контакты</a>${btn('bill-new','Добавить счёт','alt')}</div></div><div class="abox"><h2>Ближайшие платежи</h2><p>Демонстрационные суммы. Деньги не списываются.</p>${billRows(list.slice(0,3))}</div><p>Изменения доступны в этом браузере на этом устройстве. Сервер и реальная оплата не подключены.</p>`
if(tab==='content'){
let k=chosenAdmin-1
body.innerHTML=`<form class="abox" id="settings"><h2>Главная страница</h2><label>Вариант сайта<select id="which">${names.map((n,i)=>`<option value="${i+1}" ${k===i?'selected':''}>${n}</option>`).join('')}</select></label><p>Пустые поля сохраняют исходный текст макета.</p>${field('Главный заголовок','head',state.heads[k],'text','maxlength="36" placeholder="Заголовок по умолчанию"')}${textfield('Описание на первом экране','text',state.texts[k],'maxlength="145"')}<label>Обложка главной страницы<input name="cover" type="file" accept="image/jpeg,image/png,image/webp"></label><img class="attach" src="${state.covers?.[chosenAdmin]||pics[covers[k]]}" alt="Обложка"><label class="check"><input type="checkbox" name="resetcover">Вернуть исходное изображение</label><h2>Контакты для всех вариантов</h2>${field('Телефон','phone',state.phone,'tel','required maxlength="22" pattern="[+0-9 ()\\-]{5,22}"')}${field('Адрес','address',state.address,'text','required maxlength="100"')}<h2>Описания продукции</h2>${products.map((p,i)=>textfield(p[0],'s'+i,state.service[i]||p[2],'maxlength="500"')).join('')}${saveButton()}</form>`
$('#which').onchange=e=>{chosenAdmin=+e.target.value;rememberChoice();adminPage()}
editForm('#settings',async x=>{let next=structuredClone(state);next.covers=next.covers||{};if(x.resetcover)delete next.covers[k+1];else if(x.cover?.size)next.covers[k+1]=await sourceFile(x.cover);next.heads[k]=x.head;next.texts[k]=x.text;next.phone=x.phone;next.address=x.address;next.service=[x.s0,x.s1,x.s2];await persist(next);$('#settings .attach').src=state.covers[k+1]||pics[covers[k]]})}
if(tab==='rates'){
body.innerHTML=`<form class="abox" id="prices"><h2>Базовые тарифы</h2><p>Стоимость за м², ₽. Демонстрационная формула общая для пяти макетов.</p>${[...labels,'Монтаж'].map((t,i)=>field(t,'p'+i,[...state.rates,state.install][i],'number','required min="1" max="1000000"')).join('')}<p>Алюминий добавляет 37% к ставке, графит 8%, дуб 16%, двухкамерный стеклопакет 16%. Коэффициенты перемножаются. Дополнительная секция стоит 1 450 ₽. Итог округляется до сотен.</p>${saveButton()}</form>`
editForm('#prices',x=>persist({...state,rates:[+x.p0,+x.p1,+x.p2],install:+x.p3}))}
if(tab==='photos'){
body.innerHTML=`<div class="actions">${btn('addwork','Добавить работу '+icon('plus'),'primary')}</div><p>Измените фото, заголовок и описание. Новая работа появится в начале галереи.</p><div class="adminWorks">${works().map(x=>`<div class="abox"><img src="${x.src}" alt=""><h3>${safe(x.title)}</h3><span>${labels[x.type]}</span><div class="actions">${btn('change-'+x.id,'Изменить','under')}${btn('remove-'+x.id,'Убрать','under')}</div></div>`).join('')}</div>${state.hidden.length?btn('restore','Вернуть скрытые примеры','alt'):''}`}
if(tab==='inbox'){
body.innerHTML=`<p>Черновики с этого устройства. Они не отправляются сотрудникам.</p>${state.inbox.map(x=>`<div class="abox"><small>${safe(x.date)}</small><h2>${safe(x.name||'Без имени')}　${safe(x.tel)}</h2><p>${safe(x.subject)}</p><p>${safe(x.channel)} · ${safe(x.time)}</p><p>${safe(x.message)}</p>${x.photo?'<img class="attach" src="'+x.photo+'" alt="Фото проёма">':''}<label>Статус<select data-record="${x.id}">${['Новая','Связались','Замер назначен','Закрыта'].map((t,i)=>`<option ${x.status===i?'selected':''}>${t}</option>`).join('')}</select></label>${btn('delete-'+x.id,'Удалить заявку','under')}</div>`).join('')||'<div class="abox"><h2>Заявок пока нет</h2><p>Откройте любой макет и сохраните тестовую заявку.</p></div>'}`
$$('[data-record]').forEach(s=>s.onchange=async()=>{try{await persist({...state,inbox:state.inbox.map(x=>x.id===+s.dataset.record?{...x,status:s.selectedIndex}:x)});adminPage()}catch(e){$('.notice').textContent=e.message}})}
if(tab==='bills'){body.innerHTML=`<div class="actions">${btn('bill-new','Добавить расход '+icon('plus'),'primary')}</div><div class="abox"><p>К оплате по всем счетам</p><h2>${rub(list.reduce((a,x)=>a+Number(x.amount),0))}</h2><p>Можно добавить домен, хостинг или любой другой расход. Это демонстрация без списания денег. Оплата не продлевает реальные услуги.</p></div><div class="abox"><h2>Ожидают оплаты</h2>${billRows(list)}</div><div class="abox"><h2>История демонстрационных оплат</h2>${billRows(bills().filter(x=>x.paid))}</div>`}
}
function billRows(list){return list.map(x=>`<div class="billrow"><div><b>${safe(x.title)}</b><p>${safe(x.vendor)} · ${safe(x.period)}</p><p>${x.paid?'Демо-оплата от '+safe(x.done):(x.date<offsetDate(0)?'Срок прошёл · ':'До ')+due(x)}</p></div><strong>${rub(x.amount)}</strong><div class="actions">${x.paid?btn('undo-'+x.id,'Отменить отметку','under'):btn('bill-'+x.id,'Изменить','under')+btn('pay-'+x.id,'Оплатить','primary')}</div></div>`).join('')||'<p>Список пуст.</p>'}
function billForm(id){
let x=bills().find(r=>r.id===+id)||{title:'',vendor:'',amount:'',date:offsetDate(0)}
panel(x.id?'Редактировать счёт':'Добавить расход',`<form id="billEdit">${field('За что платим','title',x.title,'text','required maxlength="75"')}${field('Получатель','vendor',x.vendor,'text','required maxlength="70"')}${field('Сумма, ₽','amount',x.amount,'number','required min="0.01" max="100000000" step="0.01"')}${field('Срок оплаты','date',x.date,'date','required')}<label>Период услуги<select name="period">${['Разовый','Месяц','Квартал','Год'].map(t=>`<option ${x.period===t?'selected':''}>${t}</option>`).join('')}</select></label>${textfield('Назначение или номер счёта','note',x.note,'maxlength="200"')}${saveButton('Сохранить счёт')} ${x.id?btn('drop-'+id,'Удалить счёт','under'):''}</form>`)
editForm('#billEdit',async v=>{await persist({...state,bills:[...bills().filter(j=>j.id!==x.id),{...v,id:x.id||Date.now(),amount:+v.amount,paid:false}]});modal.close();adminPage()})}
function confirmation(title,desc,action,run){
panel(title,`<form id="confirm"><p>${desc}</p>${saveButton(action)} ${btn('close','Отмена','under')}</form>`)
editForm('#confirm',async()=>{await run();modal.close();adminPage()})}
function workForm(id){
let x=works().find(r=>r.id===id)||{title:'',desc:'',type:0},source=x.src
panel(x.id?'Изменить работу':'Добавить работу',`<form id="workEdit">${field('Название','title',x.title,'text','required maxlength="48"')}<label>Раздел<select name="type">${labels.map((v,i)=>`<option value="${i}" ${x.type===i?'selected':''}>${v}</option>`).join('')}</select></label>${textfield('Описание','desc',x.desc,'maxlength="420"')}<label>Обложка, JPEG, PNG или WebP до 10 МБ<input type="file" id="upload" accept="image/jpeg,image/png,image/webp" ${x.id?'':'required'}></label><img class="attach" ${source?'src="'+source+'"':'hidden'} alt="Предпросмотр">${saveButton('Сохранить работу')}</form>`)
let preview=$('#workEdit img'),input=$('#upload'),submit=$('#workEdit button'),msg=$('#workEdit .message')
input.onchange=async()=>{let file=input.files[0];if(!file)return;submit.disabled=true;msg.textContent='Загружаем…';try{let src=await sourceFile(file);if(file!==input.files[0])return;source=src;preview.src=src;preview.hidden=false;msg.textContent='';submit.disabled=false}catch(e){msg.textContent=e.message}}
editForm('#workEdit',async v=>{if(!source)throw Error('Добавьте обложку.');let next=structuredClone(state),obj={id:x.id||'n'+Date.now(),title:v.title,type:+v.type,desc:v.desc,src:source}
if(x.id?.startsWith('s'))next.overrides[x.id]=obj;else next.works=[obj,...next.works.filter(z=>z.id!==x.id)]
await persist(next);modal.close();if(tab==='photos')adminPage();else location.hash='admin/photos'})}
async function adminAct(a){
let [key,id]=a.split('-')
if(key==='addwork'||key==='change')workForm(id)
if(key==='remove')confirmation('Убрать из галереи?','Работа исчезнет из всех пяти макетов.','Убрать',()=>persist({...state,works:state.works.filter(x=>x.id!==id),hidden:id.startsWith('s')?[...state.hidden,id]:state.hidden}))
if(key==='restore'){await persist({...state,hidden:[]});adminPage()}
if(key==='delete')confirmation('Удалить заявку?','Тестовая запись и вложение будут удалены из локального списка.','Удалить',()=>persist({...state,inbox:state.inbox.filter(x=>x.id!==+id)}))
if(key==='bill')billForm(id)
if(key==='drop')confirmation('Удалить счёт?','Запись исчезнет из списка расходов.','Удалить',()=>persist({...state,bills:bills().filter(x=>x.id!==+id)}))
if(key==='undo'){await persist({...state,bills:bills().map(x=>x.id===+id?{...x,paid:false}:x)});adminPage()}
if(key==='pay'){
let x=bills().find(b=>b.id===+id&&!b.paid);if(!x)return
confirmation('Проверка оплаты',`<strong>${safe(x.title)}</strong><br>Получатель — ${safe(x.vendor)}<br>Период — ${safe(x.period)}<br>Срок — ${due(x)}<br>${safe(x.note)}<br><br><b>Итого　${rub(x.amount)}</b><br><br>Демо. Будет создана только запись в истории. Деньги не спишутся, услуга не продлится.`,'Подтвердить в демо',()=>persist({...state,bills:bills().map(b=>b.id===x.id?{...b,paid:true,done:new Date().toLocaleDateString('ru-RU')}:b)}))}
}


let showcase=0, product=0
const products=[
['Окна ПВХ','Для квартиры и частного дома','Выберите, какие створки будут открываться. Для спальни у дороги обсудим защиту от шума, для кухни подберём удобное проветривание.',7,['Число створок','Цвет профиля','Стеклопакет']],
['Балконы и лоджии','Для отдыха или хранения','Для защиты от дождя подойдёт холодное остекление. Если планируете рабочее место, обсудим тёплый профиль и утепление всей лоджии.',6,['ПВХ или алюминий','Распашные или раздвижные створки','Отделка']],
['Двери','Для входа и выхода на террасу','Согласуем направление открывания, ширину прохода и высоту порога. Подберём остекление и ручку под фасад.',5,['Входная группа','Балконная дверь','Выход на террасу']]]
const browse=()=>products.map(([title,sub,desc,pic],i)=>btn('product'+i,`<span class="num">0${i+1}</span>${img(pic)}<span class="pt"><b>${title}</b><span>${sub}</span></span>${icon('up')}`,'product')).join('')
function productSection(){
let body=`<div class="collection">${browse()}</div>`
const current=products[product]
if(theme===1)body=`<div class="productSplit">${img(current[3])}<div>${products.map(([title,sub,desc],i)=>`<div class="option">${btn('pick'+i,'<span>0'+(i+1)+'</span>'+title+icon(i===product?'down':'plus'))}${i===product?'<p>'+htmlSafe(state.service[i]||desc)+'</p>'+btn('product'+i,'Подробнее '+icon('up'),'under'):''}</div>`).join('')}</div></div>`
if(theme===5)body=`<div class="sweep">${img([9,6,5][product])}<div><small>0${product+1}　 /　03</small><h3>${current[0]}</h3><p>${htmlSafe(state.service[product]||current[2])}</p>${btn('product'+product,'Выбрать параметры '+icon('up'),'primary')}</div></div><div class="picks">${products.map(([t],i)=>btn('pick'+i,t,i===product?'chosen':'')).join('')}</div>`
return `<div class="productArea wrap" id="products"><small>${['Каталог','Продукция','Что вас интересует?','Производство в Биробиджане','Коллекция'][theme-1]}</small><h2>${['Остекление дома','Что будем устанавливать?','Окна, балконы и двери','ПРОДУКЦИЯ','Для вашего дома'][theme-1]}</h2>${body}</div>`
}
const steps=[['Замер','Специалист проверит проёмы, обсудит отделку и подготовит смету.'],['Производство','По согласованным размерам соберём рамы, установим фурнитуру и проверим створки.'],['Монтаж','Установим конструкции, отрегулируем механизмы и покажем, как ими пользоваться.']]
function processBlock(){
const stepsHTML=steps.map(([t,p],i)=>`<div class="step"><span>0${i+1}</span><div><h3>${t}</h3><p>${p}</p></div></div>`).join('')
return `<div class="process wrap" id="making">${img(8)}<div class="how"><small>Своё производство в Биробиджане</small><h2>${['От замера<br>до монтажа','Как мы работаем','Как появится<br>ваше окно','ЭТАПЫ РАБОТ','Работа над проектом'][theme-1]}</h2>${stepsHTML}</div></div>`
}
const questions=[['Как узнать цену без точных размеров?','Введите примерные ширину и высоту в миллиметрах. Если размеров совсем нет, оставьте заявку на замер. Специалист проверит проёмы и уточнит стоимость.'],['Можно ли заказать окна без монтажа?','В калькуляторе снимите отметку «Включить монтаж». Условия самовывоза или доставки уточните у менеджера до заказа.'],['Что выбрать для балкона — ПВХ или алюминий?','Если важно сохранить свободное место, рассмотрите раздвижные створки. Для тёплого балкона нужно вместе с рамами продумать утепление стен, пола и потолка.'],['Как подготовиться к замеру?','Освободите доступ к окнам и подоконникам. Если дом строится, подготовьте план с проёмами и отметьте, где хотите поставить мебель.']]
function faq(){
return `<div class="faq wrap"><div><small>Перед заказом</small><h2>${['Частые вопросы','Вопросы и ответы','Что важно знать','ВОПРОСЫ','Перед замером'][theme-1]}</h2></div><div>${questions.map(([t,d],i)=>`<details ${i===0?'open':''}><summary>${t}${icon('plus')}</summary><p>${d}</p></details>`).join('')}</div></div>`}
function end(){
return `<div id="contacts"><div class="invite wrap">${img([9,0,9,7,9][theme-1])}<div><small>Окна Роста　 /　 Биробиджан</small><h2>${['Обсудим ваш дом?','Нужен точный расчёт?','Пригласите нас<br>на замер','ВЫЗВАТЬ<br>ЗАМЕРЩИКА','Начнём с замера'][theme-1]}</h2>${btn('lead','Записаться на замер '+icon('arrow'),'primary')}</div></div><div class="foot wrap"><div>${logo()}<p>Производство и установка окон и дверей</p></div><div>${phoneLink()}<p>${htmlSafe(state.address)}</p></div>${btn('home','Наверх '+icon('up'))}</div></div>`
}
function calculator(){return calc().replace('class="content calculator"','class="content calculator wrap" id="calc"')}
function draw(){
document.body.className='t'+theme
let blocks={p:productSection,c:calculator,g:work,w:processBlock,f:faq,e:end}
let front=route?'':`<div id="home" class="stage">${header()}${heroContent()}</div><div class="long">${[...['pgwcfe','cpwgfe','pgcwfe','pcgwfe','gpcwfe'][theme-1]].map(k=>blocks[k]()).join('')}</div>`;
const content = route ? page(route) : front
$('main').innerHTML = `<div class="pageScroll">${content}<div class="toolbar">${btn('choose','Все макеты '+icon('up'))}${btn('edit','Управление сайтом')}<span>Демо • Иллюстрации и условные тарифы</span></div></div>
<div class="dock" role="navigation" aria-label="Управление макетами">${btn('choose','Каталог')}${btn('admin','Админка')}${btn('tourstart','Показ')}${ib('older','Предыдущий макет','prev')}<small>0${theme} / 05</small>${ib('newer','Следующий макет','arrow')}</div>`
fastCalc();if($('#calc'))compute();document.title=names[theme-1]+' — Окна Роста'
}
function jump(id){
const t=$('#'+id);t.setAttribute('tabindex','-1');t.focus({preventScroll:true});t.scrollIntoView({block:'start'})
}
function act(a){
if(busy&&modal.open)return
if(modal.open)modal.close()
if(a==='close')return
if(explore(a))return
if(a==='tourstart'){
tour=theme;step=0;tourJump(0)
if(document.fullscreenEnabled&&!document.fullscreenElement)document.documentElement.requestFullscreen().catch(()=>{})
return}
if(a==='tournext'||a==='tourprev')return tourJump(step+(a==='tournext'?1:-1))
if(a==='tourend')return endTour()
if(document.body.classList.contains('admin')){adminAct(a).catch(e=>$('.notice').textContent=e.message);return}
if(a==='gallery')filter='Все'
if(['home','products','gallery','calc','contacts','making'].includes(a))return gotoPage(a)
if(a.startsWith('job-'))return gotoPage(a)
if(a.startsWith('filter')){
  filter=['Все',...labels][+a.at(-1)]
  const y=$('.pageScroll').scrollTop
  draw()
  if(tour)tourBar()
  $('.pageScroll').scrollTop=y
  $('[data-act="'+a+'"]').focus({preventScroll:true})
  return
}
if(a==='admin'){location.hash='admin';return}
if(a==='choose'){location.hash='catalog';return}
if(a==='older'||a==='newer'){location.hash=String((theme+(a==='newer'?0:3))%5+1)+(route?'/'+route:'');return}
let i=Number(a.at(-1))
if(a.startsWith('theme')){location.hash=String(i);return}
if(a.startsWith('product'))return gotoPage(a)
if(a.startsWith('pick')){product=i;$('#products').outerHTML=productSection();$('[data-act="'+a+'"]').focus({preventScroll:true});return}
if(a.startsWith('kind')){if(!$('#calc')){kind=i;return gotoPage('calc')}if(i!==kind){kind=i;$('#calc').outerHTML=calculator();compute()}jump('calc');return}
if(a.startsWith('detail')){
let tmp=document.createElement('div');tmp.innerHTML=detail(i)
panel(photos[i],`<div class="pinfo">${img(i)}<div><small>Визуализация</small><p>${tmp.querySelector('p').textContent}</p>${btn('kind'+(i===6?1:[4,5].includes(i)?2:0),'Рассчитать похожий вариант '+icon('arrow'),'primary')}</div></div>`,'info');return}
if(a==='gprev'||a==='gnext'){showcase=(showcase+(a==='gnext'?1:works().length-1))%works().length;$('#gallery').outerHTML=work();$('[data-act="'+a+'"]').focus({preventScroll:true});return}

if(a==='menu')panel('Меню',nav()+phoneLink()+btn('lead','Оставить заявку','primary'))
if(a==='lead'||a==='quote'){scene=a==='quote'?3:0;lead()}
if(a==='part0'||a==='part1')panel(a==='part0'?'Стеклопакет':'Профиль ПВХ','<p>'+(a==='part0'?'Между стёклами находятся герметичные камеры. При подборе учитываем, солнечная ли сторона и выходят ли окна на шумную улицу.':'Из профиля собирают раму и створки. На замере уточним глубину проёма и подберём подходящую систему.')+'</p>'+go())
if(a==='edit')location.hash='admin/photos'
}
const views=names.map((_,i)=>'img/v'+i+'.jpg?v=3')
const lines=['Выбор по архитектуре','Расчёт в реальном времени','Подбор по задаче семьи','Интерактивная витрина','Сравнение двух сезонов']
function directory(){
document.body.className='directory'
document.title='Каталог макетов — Окна Роста'
$('main').innerHTML=`<div class="index"><div class="mast">${logo()}<span>Биробиджан</span><a class="adminLink" href="#admin">Админка ${icon('up')}</a></div><div class="intro"><h1>Пять вариантов сайта</h1><p>Выберите сайт. Кнопка «Показ» откроет презентацию, а клавиши 1–5 сменят дизайн.</p></div><div class="tiles">${names.map((n,i)=>`<a href="#${i+1}"><img src="${views[i]}" alt=""><div><small>0${i+1}</small><div><b>${n}</b><span>${lines[i]}</span></div>${icon('up')}</div></a>`).join('')}<div class="legend"><h2>Что можно попробовать</h2><p>Рассчитайте стоимость и сохраните тестовую заявку. В админке можно заменить фото, изменить цены и проверить расходы.</p><span>Цены условные. Иллюстрации созданы для макетов. Отправка заявок отключена.</span></div></div></div>`
$('.mast button').replaceWith(Object.assign(document.createElement('div'),{className:'logo',innerHTML:$('.mast button').innerHTML}))
}

function start(){
if(modal.open)modal.close()
let [key,slug]=location.hash.slice(1).split('/')
if(key==='admin'){theme=chosenAdmin;tab=Object.hasOwn(adminMenu,slug)?slug:'overview';adminPage()}
else if(/^[1-5]$/.test(key)){
theme=chosenAdmin=+key;rememberChoice();route=slug||'';if(!/^(products|product[0-2]|gallery|making|contacts|calc|job-[sn][0-9]+)$/.test(route))route='';product=showcase=slide=0
if(/^product[0-2]$/.test(route))kind=+route.at(-1)
else if(route!=='calc')kind=0
draw()
}else {tour=0;directory();if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}
if(tour){
let stepNow=tourRoutes.indexOf(key==='admin'?'admin/'+slug:slug||'')
if(stepNow>=0)step=stepNow
if(/^[1-5]$/.test(key))tour=+key
tourBar()
}
window.scrollTo(0,0)}
history.scrollRestoration='manual'
window.onhashchange=()=>{
if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches&&!modal.open&&!tour&&!location.hash.startsWith('#admin'))document.startViewTransition(start)
else start()
}
window.addEventListener('keydown',e=>{if(e.ctrlKey||e.altKey||e.metaKey||modal.open||e.target.matches('input,select,textarea'))return
if(e.code==='KeyM'||e.code==='Escape'){if(tour)endTour();else location.hash='catalog'}
if(e.code==='KeyE')location.hash='admin'
if(/^Digit[1-5]$/.test(e.code))location.hash=e.code.at(-1)+(document.querySelector('.inside')?'/'+route:'')})
const tourRoutes=['','products','product0','product1','product2','gallery','calc','making','contacts','admin/photos','admin/bills']
const tourNames=['Главная','Продукция','Окна','Балконы','Двери','Работы','Калькулятор','Производство','Контакты','Редактор работ','Расходы']
let tour=0, step=0
function tourJump(n){
step=(n+tourRoutes.length)%tourRoutes.length
let target=tourRoutes[step]
let h=target.startsWith('admin')?target:String(tour)+(target?'/'+target:'')
if(location.hash==='#'+h)start();else location.hash=h
}
function tourBar(){
if(!tour)return
let prev=$('.dock')
if(prev)prev.remove()
let box=document.createElement('div')
box.className='dock showmode'
box.setAttribute('role','navigation')
box.setAttribute('aria-label','Управление показом')
box.innerHTML=`${ib('tourprev','Назад по презентации','prev')}<span>${step+1} / ${tourRoutes.length}　${tourNames[step]}</span>${ib('tournext','Вперёд по презентации','arrow')}${btn('tourend','Завершить')}`
$('main').append(box)
}
function endTour(){
tour=0;step=0;if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})
location.hash='catalog'
}
window.addEventListener('keydown',e=>{if(!tour||modal.open||e.target.matches('input,select,textarea')||e.ctrlKey||e.altKey||e.metaKey)return
if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();tourJump(step+(e.key==='ArrowRight'?1:-1))}})


boot()
