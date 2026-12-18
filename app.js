'use strict'
const $=q=>document.querySelector(q), S=Schedule, {orgs,events,history:archive}=Directory
const org=id=>orgs.find(o=>o.id===id), all=[...events,...archive], byId=id=>all.find(e=>e.id===id)
let page='events',q='',orgId='',pastView=false,limit=12,expanded=false,strict=false,after='18:00',week=[1,2,3,4,5]
const filter=()=>({days:[],from:'',to:'',free:false,date:'',kind:''})
let f=filter(), zh=false,saved=[],timer
try{
 zh=localStorage.getItem('club_lang')==='zh'
 saved=Array.from(new Set(JSON.parse(localStorage.getItem('club_picks')||'[]').filter(byId)))
}catch{}
const t=(en,cn)=>zh?cn:en, tr=a=>a[+zh], days=()=>t(['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],['周日','周一','周二','周三','周四','周五','周六'])
const cats={tech:['Tech & science','科技与数学'],career:['Careers & business','职业与商科'],social:['Social','社交'],art:['Arts & culture','艺术文化'],sports:['Sports','运动']}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const btn=(act,name,cls='',data='')=>`<button data-act="${act}" class="${cls}" ${data}>${name}</button>`
const ext=(link,text)=>`<a class="secondary" href="${esc(link)}" target="_blank" rel="noopener noreferrer">${text}</a>`
const norm=s=>s.toLowerCase().replace(/[.\s·_-]/g,'')
const orgmatch=(o,v)=>norm([...o.name,o.id,o.alias,o.key].join(' ')).includes(norm(v))
const isPast=e=>S.past(e,S.nowInWaterloo())
const when=e=>e.start?e.start+(e.end?' – '+e.end:' '+t('start','开始')):t('Time TBA','时间待定')
function notify(s){$('#toast').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',2800)}
function store(){try{localStorage.setItem('club_lang',zh?'zh':'en');localStorage.setItem('club_picks',JSON.stringify(saved))}catch{notify(t('Session only. Storage unavailable.','当前浏览器不允许保存，仅在本次有效。'))}}
// Only game and film listings use a small, inline category mark.
function eventMark(e){
 return e.icon==='movie'||e.icon==='game' ? icon(e.icon,16) : ''
}
function matches(e){
 if(orgId)return e.club===orgId||e.cohost===orgId
 return !q||orgmatch(org(e.club),q)||(e.cohost&&orgmatch(org(e.cohost),q))||norm(e.title.join(' ')+e.where).includes(norm(q))
}
function nav(){
 const tabs=[['events',t('Explore','找活动')],['clubs',t('Clubs & projects','社团与项目')],['compare',t('Best nights','推荐时段')],['plan',t('My plan','我的日程')+(saved.length?' ('+saved.length+')':'')]]
 $('nav').innerHTML=tabs.map(([k,l])=>`<button data-page="${k}" ${page===k?'class="on" aria-current="page"':''}>${l}</button>`).join('')
}
function render(){
 document.documentElement.lang=t('en','zh-CN')
 nav()
 $('.language').innerHTML=t('中文','English')
 $('.eyebrow').innerHTML=t('University of Waterloo','滑铁卢大学')
 $('h1').textContent=({events:t('Find your next event','探索滑铁卢社团活动'),clubs:t('Explore campus clubs','探索社团和项目'),compare:t('Pick two free nights','哪两个晚上最合适？'),plan:t('Your saved events','我的活动日程')})[page]
 $('#search').placeholder=t('Search clubs or events','搜索社团或活动')
 $('#search').setAttribute('aria-label',$('#search').placeholder)
 $('#search').value=q
 $('#glass').innerHTML=icon('search',21)
 $('#go').textContent=t('Search','搜索')
 $('#suggest').hidden=true
 $('#tip').innerHTML=t('Try','试试')+['chess','csc','mambo','vel'].map((id,i)=>btn('org',t(['Chess','CSC','Salsa','Velocity'][i],['国际象棋','计算机社','拉丁舞','创业项目'][i]),'',`data-id="${id}"`)).join('')
 $('#shell').className=page==='events'?'':'single'
 $('footer').innerHTML=`<span>${t('Independent student project · Times in Waterloo (ET)','学生个人项目 · 滑铁卢当地时间（东部时间）')}</span>${btn('about',t('Sources & data · Dec 18, 2026','来源及更新日期 · 2026 年 12 月 18 日'),'textbtn')}`
 if(page==='events')filters()
 results()
}
function times(k){
 let html=`<option value="">${t('Any','不限')}</option>`
 for(let i=12;i<48;i++){
  let val=String(Math.floor(i/2)).padStart(2,'0')+':'+(i%2?'30':'00')
  html+=`<option ${val===f[k]?'selected':''}>${val}</option>`
 }
 return html
}
function dayRow(list,cmp=false){
 return `<div class="days">${(cmp?[1,2,3,4,5]:[1,2,3,4,5,6,0]).map(i=>btn(cmp?'weekday':'day',zh?days()[i].slice(-1):days()[i].slice(0,2),list.includes(i)?'active':'',`data-id="${i}" aria-label="${days()[i]}" aria-pressed="${list.includes(i)}"`)).join('')}</div>`
}
function filters(){
 const n=f.days.length+['from','to','date','free','kind'].filter(k=>f[k]).length
 $('#filters').innerHTML=`<div class="between filters-head"><h3><button data-act="filter" aria-expanded="${expanded}" style="font-size:1.1rem">${t('Filters','筛选')}${n?' ('+n+')':''}<span class="expand">${icon('down')}</span></button></h3>${btn('clear',t('Reset','重置'),'textbtn')}</div>
 <div id="filterbody" class="${expanded?'show':''}"><div class="field"><p class="label">${t('Free days','有空的日子')}</p>${dayRow(f.days)}
 <div class="options"><label>${t('From','最早到场')}<select data-key="from">${times('from')}</select></label><label>${t('Until','最晚离场')}<select data-key="to">${times('to')}</select></label></div>
 <div class="options">${btn('evenings',t('After 5 pm','17 时起'),f.from==='17:00'?'active':'')}${btn('weekends',t('Weekends','周末'),f.days.length===2&&f.days.includes(0)&&f.days.includes(6)?'active':'')}</div>
 </div><div class="field"><label for="ondate">${t('Specific date','指定日期')}</label><input id="ondate" type="date" data-key="date" value="${f.date}"></div>
 <div class="field category"><b class="label">${t('Category','类别')}</b>${['',...Object.keys(cats)].map(k=>btn('type',k?tr(cats[k]):t('All categories','全部类别'),f.kind===k?'active':'',`data-id="${k}"`)).join('')}</div>
 <div class="field"><label><span class="flex"><input type="checkbox" data-key="free" ${f.free?'checked':''}>${t('Free or free trial','免费或可试听')}</span></label></div></div>`
}
function dateBlock(e){
 const dt=new Date(e.day+'T12:00Z')
 const month=dt.toLocaleString('en',{month:'short',timeZone:'UTC'})
 const date=t(month+' '+dt.getUTCDate(),(dt.getUTCMonth()+1)+'月'+dt.getUTCDate()+'日')
 const weekday=days()[dt.getUTCDay()]
 return `<time class="date" datetime="${e.day}" title="${e.day}">${zh?date+' '+weekday:weekday+', '+date}</time>`
}
function conflict(e){return saved.some(id=>S.conflict(e,byId(id)))}
function badge(e){
 if(isPast(e))return `<span class="badge">${e.day.slice(0,4)} · ${t('Past','已结束')}</span>`
 if(e.fee==='check'||!e.fee)return ''
 return `<span class="badge ${e.fee!=='paid'?'good':''}">${tr({free:['Free','免费'],trial:['Free trial','免费试听'],paid:['Paid','收费']}[e.fee])}</span>`
}
// A shared grid keeps all venue and time cells aligned across events.
function eventList(groups){
 const titles=[t('Club & event','社团与活动'),t('Date','日期'),t('Time (ET)','时间（东部）'),t('Location','地点')]
 return `<div class="listings">
  <div class="columns" aria-hidden="true">${titles.map(h=>`<span>${h}</span>`).join('')}<span>${t('When & where','时间与地点')}</span></div>
  ${groups.map(card).join('')}
 </div>`
}
function card(set){
 const e=set[0],marked=set.some(v=>saved.includes(v.id)),multi=set.length>1
 const label=multi?t('Choose a session','选择场次'):marked?t('Remove from plan','取消收藏'):t('Save to plan','加入日程')
 const title=tr(e.title)+(page==='plan'&&e.slot?' · '+tr(e.slot):'')
 const name=tr(org(e.club).name)
 const time=multi?t('From ','首场 ')+e.start:when(e)
 const where=e.where==='Room TBD'?t('Room TBA','教室待定'):e.where
 const session=multi?`<small>${set.length}${t(' sessions',' 场可选')}</small>`:''
 const overlap=set.some(conflict)&&!isPast(e)?`<span class="badge bad">${t('Time conflict','时间冲突')}</span>`:''
 const visible=isPast(e)&&!marked?'':btn(multi?'details':'save',icon('save',19,marked),'bookmark',
   `data-id="${e.id}" aria-pressed="${marked}" title="${label}" aria-label="${label} · ${esc(title)}"`)
 return `<article class="card">
  <div class="info">
   <h3><button data-act="details" data-id="${e.id}" aria-label="${esc(name)} · ${esc(title)}">${esc(name)}</button></h3>
   <div class="subject">${eventMark(e)}<span>${esc(title)}</span>${badge(e)}${overlap}</div>
  </div>
  ${dateBlock(e)}
  <div class="time">${time}${session}</div>
  <div class="location">${esc(where)}</div>
  ${visible}
 </article>`
}
function tile(o,compact=false){
 const relevant=events.filter(e=>(e.club===o.id||e.cohost===o.id)&&!isPast(e))
 const a=archive.filter(e=>e.club===o.id||e.cohost===o.id)
 return `<article class="${compact?'panel':'unit'}"><div class="flex"><div><h3>${tr(o.name)}</h3><div class="sub">${zh?o.name[0]:tr(cats[o.type])}${o.key?' · '+o.key:''}</div></div></div><p>${tr(o.summary)}</p><div class="buttons">${o.project?ext(o.project,t('Project info','项目入口')):''}${o.url===o.project?'':ext(o.url,t('Official page','官方页面'))}${!compact&&(relevant.length||a.length)?btn(relevant.length?'org':'oldorg',relevant.length?t('See events','查看活动'):t('Past events','查看往期'),'primary',`data-id="${o.id}"`):''}</div></article>`
}
function results(){
 let v='',now=S.nowInWaterloo()
 let clubs=orgs.filter(o=>orgId?o.id===orgId:orgmatch(o,q))
 const empty=(msg,extra)=>`<div class="empty"><h3>${msg}</h3><p>${extra}</p>${btn('reset',t('Explore all events','查看全部活动'),'primary')}</div>`
 if(page==='events'){
 const upcoming=events.filter(e=>!S.past(e,now))
 const past=[...archive,...events.filter(e=>S.past(e,now))]
 const items=(pastView?past:upcoming).filter(e=>matches(e)&&S.fits(e,f))
 let groups=S.grouped(items)
 if(pastView)groups.reverse()
 v=`<div class="between"><h2>${t('Events','活动')}<span class="count">${groups.length}</span></h2><div class="tabs">${btn('future',t('Upcoming','即将举行'),pastView?'':'active')}${btn('past',t('Past','往期记录'),pastView?'active':'')}</div></div>`
 if(q&&clubs.length===1)v+=tile(clubs[0],true)
 else if(q&&clubs.length)v+=`<div class="panel buttons">${clubs.slice(0,6).map(o=>btn('org',tr(o.name),'secondary',`data-id="${o.id}"`)).join('')}</div>`
 if(f.from&&f.to&&f.from>=f.to)v+=empty(t('Check your time window','请检查时间范围'),t('Choose an end time later than your start.','离场时间需要晚于到场时间。'))
 else if(!groups.length){
  let old=past.filter(matches).length
  v+=`<div class="empty"><h3>${t('No matching '+(pastView?'past':'upcoming')+' events',pastView?'没有符合条件的往期活动':'暂无符合条件的已公布活动')}</h3><p>${t('Try another day or check the organiser’s latest notice.','可以更换时间，或去主办方页面确认最新安排。')}</p>${!pastView&&old?btn('seehistory',t('See past listings','看往期安排')+' ('+old+')','secondary'):''}${btn('reset',t('Clear all filters','清除全部筛选'),'primary')}</div>`
 }else{
  v+=eventList(groups.slice(0,limit))
  if(groups.length>limit)v+=btn('more',t('Show more events','显示更多活动'),'secondary more')
 }
 }else if(page==='clubs'){
 v=`<div class="between"><h2>${t('Clubs & campus teams','社团和校园组织')}<span class="count">${clubs.length}</span></h2></div><div class="units">${clubs.map(o=>tile(o)).join('')}</div>`
 if(!clubs.length)v+=empty(t('No club matched','找不到对应社团'),t('Search a club name or acronym.','试试社团名称或缩写。'))
 }else if(page==='compare')v=compare()
 else{
 const sel=saved.map(byId).filter(matches).sort((a,b)=>(a.day+a.start).localeCompare(b.day+b.start))
 v=`<div class="between"><h2>${t('My plan','我的日程')}<span class="count">${sel.length}</span></h2>${sel.some(e=>e.start)?btn('ics',icon('calendar')+t('Export calendar','导出日历'),'primary'):''}</div>`
 if(!sel.length)v+=empty(t('Nothing saved here yet','这里还没有活动'),t('Bookmark a session to keep it here on this device.','点击收藏图标，把想参加的场次保存在这台设备上。'))
 else v+=`<p class="small" style="margin-bottom:14px">${t('Saved on this device. Register with the host separately. Only timed events export. Conflicts require known end times.','收藏保存在本机，请另行向主办方报名。仅导出有时间的活动。冲突检测需要已知结束时间。')}</p>`+eventList(sel.map(e=>[e]))
 }
 $('#results').innerHTML=v
}

function compare(){
 const pool=archive.filter(matches),r=S.pairs(pool,week,after,strict)
 const winners=r.filter(a=>a.n===r[0].n)
 const title=a=>days()[a.i]+' + '+days()[a.j]
 const desc=pool.length?t('Based on '+pool.length+' past listings through December 2026. Each eligible weekday start counts once.','基于截至 2026 年 12 月的 '+pool.length+' 条往期记录。每个符合时间要求的工作日场次计一次。'):t('No historical sample for this selection.','没有相符的历史样本。')
 return `<div class="panel"><div class="between"><h2>${t('Compare free evenings','比较空闲时段')}</h2>${btn('compareReset',t('Reset','重置'),'textbtn')}</div>
 <p>${desc} ${t('Use the search above to narrow by club. This is a historical comparison.','在上方搜索框按社团筛选，结果只反映往期排期。')}</p>
 <div class="buttons">${[1,2,3,4,5].map(i=>btn('weekday',days()[i],week.includes(i)?'primary':'secondary',`data-id="${i}" aria-pressed="${week.includes(i)}"`)).join('')}</div>
 <div class="buttons" style="margin:16px 0">${['17:00','18:00','19:00'].map(i=>btn('after',i,after===i?'primary':'secondary',`data-id="${i}"`)).join('')}</div>
 <label class="small flex"><input id="strict" type="checkbox" ${strict?'checked':''}>${t('Skip listings with inconsistent times or days','排除时间或星期描述冲突的记录')}</label>
 </div><div class="panel">${!r.length?t('Choose at least two free evenings.','至少选择两个晚上。'):!r[0].total?t('No qualifying weeknight starts.','没有符合条件的工作日场次。'):!r[0].n?t('Try different days.','请更换空闲日。'):`<h3>${winners.map(title).join(t(' or ',' 或 '))} · ${r[0].n} / ${r[0].total}</h3>
 <p>${t('Share of all weekday starts at or after ','工作日活动覆盖率，最早可到场时间 ')}${after}</p>${r.map(a=>`<div class="pairbar"><b>${title(a)}</b><div><span style="width:${100*a.n/a.total}%"></span></div><span>${a.n} · ${(100*a.n/a.total).toFixed(1)}%</span></div>`).join('')}<br>${btn('csv',t('Download CSV','导出 CSV'),'secondary')}`}</div>`
}
function details(e){
 const group=e.group&&page!=='plan'?events.filter(x=>x.group===e.group&&S.fits(x,f)&&isPast(e)===isPast(x)):[e]
 const modal=$('dialog')
 const x=btn('close',icon('close',24),'bookmark',`aria-label="${t('Close','关闭')}"`)
 const loc=e.where==='Room TBD'?t('Room TBA','教室待定'):e.where
 modal.innerHTML=`<div class="between"><strong>${tr(org(e.club).name)}</strong>${x}</div>${badge(e)}
 <h2 id="modalname">${tr(e.title)}</h2><div class="meta"><span>${icon('calendar')}${e.day} · ${days()[S.dayNo(e.day)]}</span><span>${icon('pin')}${loc}</span></div>
 <p>${e.desc?tr(e.desc):t('Archived listing. Confirm current dates on the club website.','这是过往活动记录，最新时间以社团网站为准。')}</p>
 ${group.map(a=>`<div class="slot"><span>${a.slot?tr(a.slot)+' · ':''}${when(a)} ${a.where!==e.where?a.where:''}${!isPast(a)&&conflict(a)?`<br><span class="badge bad">${t('Overlaps your plan','与已收藏的活动冲突')}</span>`:''}</span>${isPast(a)&&!saved.includes(a.id)?'':btn('save',icon('save',17,saved.includes(a.id))+(saved.includes(a.id)?t('Saved','已收藏'):t('Save','收藏')),'textbtn','data-id="'+a.id+'"')}</div>`).join('')}
 <div class="buttons">${ext(e.url,t('View source','活动来源'))}${ext(org(e.club).url,t('Organiser','主办方'))}</div><p class="small">${t('Waterloo time. Saving a session does not register you.','使用滑铁卢当地时间。收藏后仍需自行报名。')}</p>`
 modal.dataset.current=e.id
 if(!modal.open)modal.showModal()
}
function file(text,name,type){
 const link=document.createElement('a'),url=URL.createObjectURL(new Blob([text],{type}))
 link.href=url;link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(url),3000)
}
function suggestions(){
 const options=orgs.filter(o=>orgmatch(o,q)).slice(0,5)
 $('#suggest').hidden=!q||!options.length
 $('#suggest').innerHTML=options.map(o=>btn('suggest',tr(o.name),'','data-id="'+o.id+'"')).join('')
}
function resetSearch(){q='';orgId='';limit=12;pastView=false;f=filter()}
function choose(id,old=false){
 const wasCompare=page==='compare', activeFilters=f, keepFilters=page==='events'&&!old
 resetSearch()
 if(keepFilters)f=activeFilters
 page=wasCompare?'compare':'events';pastView=old;orgId=id;q=tr(org(id).name)
 render()
}
$('#search').oninput=e=>{
 q=e.target.value.trim();orgId='';limit=12
 suggestions();results()
}
$('#search').onkeydown=e=>{
 if(e.key==='Enter')$('#go').click()
 if(e.key==='Escape')$('#suggest').hidden=true
 if(e.key==='ArrowDown'&&!$('#suggest').hidden){e.preventDefault();$('#suggest button').focus()}
}
document.addEventListener('change',e=>{
 const k=e.target.dataset.key
 if(k){f[k]=k==='free'?e.target.checked:e.target.value;limit=12;filters();results()}
 if(e.target.id==='strict'){strict=e.target.checked;results()}
})
document.addEventListener('click',ev=>{
 const el=ev.target.closest('button'),modal=$('dialog')
 if(!ev.target.closest('#suggest'))$('#suggest').hidden=true
 if(!el)return
 const {page:tab,act,id}=el.dataset
 if(tab){page=tab;resetSearch();render();return}
 switch(act){
 case 'lang':zh=!zh;store();if(orgId)q=tr(org(orgId).name);render();break
 case 'org':case 'suggest':case 'oldorg':choose(id,act==='oldorg');break
 case 'search': $('#search').blur();results();$('#shell').scrollIntoView({block:'start'});break
 case 'details':details(byId(id));break
 case 'close':modal.close();break
 case 'save':{
  const on=!saved.includes(id)
  saved=on?[...saved,id]:saved.filter(x=>x!==id)
  notify(on?t('Saved to My plan','已加入我的日程'):t('Removed from My plan','已移出我的日程'))
  store();nav();results();if(modal.open)details(byId(modal.dataset.current));break
 }
 case 'more':limit+=12;results();break
 case 'past':case 'future':case 'seehistory':pastView=act!=='future';if(act==='seehistory')f=filter();limit=12;filters();results();break
 case 'filter':expanded=!expanded;filters();break
 case 'reset':page='events';resetSearch();render();break
 case 'clear':case 'day':case 'weekends':case 'evenings':case 'type':
  if(act==='clear')f=filter()
  if(act==='day')f.days=f.days.includes(+id)?f.days.filter(x=>x!==+id):[...f.days,+id]
  if(act==='type')f.kind=id
  if(act==='weekends')f.days=f.days.length===2&&f.days.includes(0)&&f.days.includes(6)?[]:[0,6]
  if(act==='evenings')f.from=f.from==='17:00'?'':'17:00'
  limit=12;filters();results();break
 case 'weekday':week=week.includes(+id)?week.filter(x=>x!==+id):[...week,+id].sort();results();break
 case 'after':after=id;results();break
 case 'compareReset':week=[1,2,3,4,5];after='18:00';strict=false;resetSearch();render();break
 case 'csv':file('day1,day2,covered,total\r\n'+S.pairs(archive.filter(matches),week,after,strict).map(({i,j,n,total})=>[days()[i],days()[j],n,total].join(',')).join('\r\n'),'weeknights.csv','text/csv;charset=utf-8');break
 case 'ics':file(S.ics(saved.map(byId).filter(matches),e=>tr(e.title)+(e.slot?' · '+tr(e.slot):'')),'clubscout.ics','text/calendar');break
 case 'about':
 modal.innerHTML=`<div class="between"><h2 id="modalname">${t('About this directory','数据来源')}</h2>${btn('close',icon('close',24),'secondary','aria-label="Close"')}</div><p>${t('Curated on 18 December 2026. Listings cover a selection of student groups, campus services and project teams. This independent tool has no live access to seat availability or cancellations.','数据整理于 2026 年 12 月 18 日，涵盖部分社团、校园服务和项目团队。本工具是独立学生项目，无法实时查询名额和取消情况。')}</p><p>${t('Open an event to check its source. Only sessions with a published end time can match an “until” filter. The comparison uses a fixed archive of 60 past events.','点开活动可核对原始来源。设置最晚离场时间后，只显示已公布结束时间的活动。时段推荐采用固定的 60 条历史记录。')}</p>${ext('https://wusa.ca/events/',t('WUSA events','本科生协会日历'))}`
 modal.showModal();break
 }
})
render()
setInterval(()=>{if(!$('dialog').open&&page==='events'&&document.visibilityState==='visible')results()},60000)
