// Pure local-date functions. The calendar uses Waterloo wall time regardless of the viewer's timezone.
(function(root){
 const dayNo = day => new Date(day+'T12:00:00Z').getUTCDay()
 const stamp = (day,time) => day+'T'+(time||'00:00')
 const shift=(day,n)=>new Date(Date.parse(day+'T12:00:00Z')+n*86400000).toISOString().slice(0,10)
 const end=e=>stamp(e.end && e.end<e.start ? shift(e.day,1) : e.day,e.end||e.start||'23:59')
 function nowInWaterloo(time=new Date()){
   const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'America/Toronto',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(time).map(o=>[o.type,o.value]))
   return p.year+'-'+p.month+'-'+p.day+'T'+p.hour+':'+p.minute
 }
 const past=(e,now)=>!e.start? e.day<now.slice(0,10) : (e.end?end(e)<=now:stamp(e.day,e.start)<now)
 function fits(e,f){
   if(f.days.length&&!f.days.includes(dayNo(e.day)))return false
   if(f.date && e.day!==f.date)return false
   if(f.kind && f.kind!==e.type)return false
   if(f.free && !['free','trial'].includes(e.fee))return false
   if((f.from||f.to)&&!e.start)return false
   if(f.from&&e.start<f.from)return false
   if(f.to&&(!e.end||e.end<e.start||e.end>f.to))return false
   return true
 }
 function conflict(a,b){
   return !!(a.start&&b.start&&a.end&&b.end&&a.id!==b.id&&
    stamp(a.day,a.start)<end(b)&&stamp(b.day,b.start)<end(a))
 }
 function grouped(list){
   let map=new Map()
   for(const e of [...list].sort((a,b)=>stamp(a.day,a.start||'23:59').localeCompare(stamp(b.day,b.start||'23:59')))){
     const key=e.group||e.id
     if(!map.has(key))map.set(key,[])
     map.get(key).push(e)
   }
   return [...map.values()]
 }
 function pairs(events,days=[1,2,3,4,5],threshold='18:00',strict=false){
   const counts=Array(7).fill(0)
   events.filter(e=>e.start&&e.start>=threshold&&!(strict&&e.flag)).forEach(e=>counts[dayNo(e.day)]++)
   const total=counts.slice(1,6).reduce((a,b)=>a+b,0),out=[]
   for(const i of days)for(const j of days)if(i<j&&i>=1&&j<=5)out.push({i,j,n:counts[i]+counts[j],total})
   return out.sort((a,b)=>b.n-a.n)
 }
 // Escape user-visible fields and fold at 75 UTF-8 octets for RFC 5545 readers.
 function ics(list,labels,now=new Date()){
   const clean=s=>String(s).replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/[,;]/g,m=>'\\'+m)
   const fmt=s=>s.replaceAll('-','').replaceAll(':','')+'00'
   const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Clubscout//Waterloo//EN','CALSCALE:GREGORIAN']
   for(const e of list){
    if(!e.start)continue
    lines.push('BEGIN:VEVENT','UID:'+e.id+'@waterloo.clubscout.local','DTSTAMP:'+now.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z',
    'DTSTART;TZID=America/Toronto:'+fmt(stamp(e.day,e.start)))
    if(e.end)lines.push('DTEND;TZID=America/Toronto:'+fmt(end(e)))
    lines.push('SUMMARY:'+clean(labels(e)),'LOCATION:'+clean(e.where),'URL:'+e.url,'DESCRIPTION:'+clean(e.url),'END:VEVENT')
   }
   lines.push('END:VCALENDAR')
   return lines.map(l=>{let b=0,o='';for(const c of l){let n=new TextEncoder().encode(c).length;if(b+n>75){o+='\r\n ';b=1}o+=c;b+=n}return o}).join('\r\n')+'\r\n'
 }
 root.Schedule={dayNo,shift,past,nowInWaterloo,fits,conflict,grouped,pairs,ics}
})(globalThis)
