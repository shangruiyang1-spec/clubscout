const fs = require('node:fs')
const history=require('./csc.json')
function historical(id,club,d,title,where,type,url){
 const [date,start,end]=d.split(' ')
 history.push({id,club,day:'2026-'+date,title:title.split('|'),start,end,where,type,url})
}
for (const [day,en,loc] of [['12-05','Seasons Greetings|冬季音乐会','SLC 2143'],['08-09','A Day at Band Camp|夏季音乐会','SLC 2143']]) historical('band'+day,'band',day+' 14:00 15:00',en,loc,'art','https://uwcbc.uwaterloo.ca/')
for(const [i,d,title,room] of [[47313,'11-04 18:00 20:00','Auction mechanics|拍卖机制','STC 0020'],[51148,'11-11 18:00 20:00','Quant interview prep|量化面试准备','STC 0050'],[62947,'12-02 18:00 20:00','Machine learning for trading|机器学习与交易','B1 271']]) historical('wqc'+i,'quant',d,title,room,'career','https://www.uwaterloo.wat2do.io/events/'+i)
for(const [i,d,title,room] of [[58607,'11-26 19:00 20:30','Upper-year co-op panel|高年级实习经验分享','STC 0040'],[47021,'11-02 19:00 20:00','Synthetic data workshop|合成数据工作坊','STC 0050']])historical('dsc'+i,'dsc',d,title,room,'tech','https://www.wat2do.io/events/'+i)
for(const [d,title,room] of [['02-11 18:00 20:30','Student seminars I|学生短讲一','MC 2017'],['03-18 18:30 21:00','Student seminars II|学生短讲二','MC 4040'],['03-25 18:00 19:00','AI verification|人工智能验证','MC 2017'],['04-01 18:00 19:00','Ultrasound nanomedicine|超声纳米医学','MC 4063']])historical('pmc'+d.slice(0,5),'pmc',d,title,room,'tech','https://pmclub.uwaterloo.ca/events/w26')
historical('joint','wat','12-02 16:30 18:30','Engineering Night × UW Blueprint|工程技术交流夜','PSE 2409','tech','https://luma.com/iomu3tck')
history.at(-1).cohost='blueprint'
for(const [date,title,room] of [['09-17 17:00 19:00','Game Dev 101|游戏开发入门','EC1'],['06-11 17:00 19:00','Game music tutorial|游戏音乐教程','EC1']])historical('game'+date.slice(0,5),'game',date,title,room,'tech','https://www.uwaterloo.wat2do.io/clubs/6797')
fs.writeFileSync('./history.js','// Historical archive only. Times in Waterloo local time.\nDirectory.history = '+JSON.stringify(history,null,1)+';\n')
