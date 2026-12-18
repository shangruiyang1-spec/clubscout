// Additional organisers. Slots that share a group render as one listing.
(function({orgs,events}){
const uw='https://uwaterloo.ca/',ren=uw+'renison-student-experience/events/',vel='https://www.velocityincubator.com/programs-events/';
function org(id,name,cn,alias,type,icon,url,en,zh,key='',project=''){
 orgs.push({id,name:[name,cn],alias,type,icon,url,summary:[en,zh],key,project})
}
org('ren','Renison Student Experience','瑞纳森学生活动','renison 中文 联谊 桌游 活动','social','game',ren,'Meet other students at campus games, film nights and social events.','通过桌游、电影和聚会认识校园里的新朋友。')
org('read','Renison Reads','瑞纳森读书会','book club 读书 阅读','art','book',ren+'renison-reads-book-club','Bring a favourite read to an informal late-night discussion.','和其他同学分享最近读的书。')
org('rasc','Renison Academic Student Committee','瑞纳森学生委员会','rasc volunteer 志愿 服务 义工','social','people',ren+'volunteering-st-johns-soup-kitchen-1','Volunteer in Kitchener. Places and transportation are limited. Sign up for a shift.','可报名在基奇纳协助备餐。交通和志愿者名额有限。','Community service',ren+'volunteering-st-johns-soup-kitchen-1')
org('vel','Velocity','创业孵化中心','velocity founders startup entrepreneur product co-op 创业 实习 产品','career','layers',vel+'cornerstone','Explore an early product idea with teammates, interview customers and find mentors. Some sessions require joining the cohort.','可组队开发早期产品、访谈潜在用户并认识导师。部分场次仅限报名入选的团队。','Cornerstone',vel+'cornerstone')
org('bad','UW Badminton Club','羽毛球社','uwbc sports badminton 运动','sports','stars','https://badmintonclub.uwaterloo.ca/schedule/','Check the club schedule and membership rules before going. Confirm the current term and session time.','出发前请查看俱乐部赛程，核实本学期的会员要求与场次。')
org('map','Map the System','社会问题研究挑战赛','research social impact research community 可持续 社会研究','career','nodes',uw+'centre-peace-advancement/student-engagement/map-system','Research a social issue with a team or a community partner. Winter 2027 registration deadline listed as Jan 31.','可组队研究社会问题或与社区机构配对。2027 年冬季报名截止日期为 1 月 31 日。','Community research',uw+'centre-peace-advancement/student-engagement/map-system')
function add(id,club,day,span,title,where,type,icon,url,desc){
const [start,end='']=span.split('-')
events.push({id,club,day,start,end,title,where,type,icon,url,desc,fee:'check'})
}
add('noodles','ren','2026-12-19','21:00-22:00',['Board Games & Instant Noodles','桌游与泡面之夜'],'Renison Cafeteria','social','game',ren+'power-hour-board-games-instant-noodles',['An hour of games and noodles, open to all students. Check the host page before heading over.','面向所有学生。一边玩桌游一边吃泡面，出发前可核对主办方公告。'])
add('movie','ren','2026-12-21','21:00-22:00',['Movie & Snacks','电影与零食之夜'],'Dunker Family Lounge','art','movie',ren+'power-hour-movie-and-snacks',['Wind down with a film and snacks at Renison. All students welcome.','瑞纳森的电影之夜有爆米花和小吃，欢迎所有学生参加。'])
add('book','read','2026-12-21','23:00-00:00',['Late-night book club','深夜读书会'],'Link Inclusion Lounge','art','book',ren+'renison-reads-book-club',['Discuss your current read. The calendar lists an 11 pm start and midnight finish. Please confirm with the host.','来聊聊最近在读的书。日历列出晚 11 点至午夜，活动说明的时间有出入，请向主办方确认。'])
add('friendly','ren','2027-01-11','15:30-16:30',['Speed Friending','快速交友会'],'Renison Cafeteria','social','people',ren+'speed-friending-15',['Short conversations with other students at Renison.','通过几轮短对话认识不同专业的同学。'])
add('zh','ren','2027-01-15','17:00-18:00',['Chinese Student Hangout','中国学生交流会'],'Dunker Family Lounge','social','chat',ren+'chinese-student-hangout-11',['Meet Chinese students from Waterloo and Renison.','和滑铁卢大学及瑞纳森的中国学生一起聊天。'])
add('bingo','ren','2027-01-15','20:00-21:30',['Queer & Cozy · Drag Queen Bingo','变装主题宾果之夜'],'Renison Cafeteria','social','stars',ren+'queer-cozy-drag-queen-bingo',['Drop-in bingo for all students.','欢迎所有同学直接到场参加宾果游戏。'])
for (const day of ['01-12','02-09','03-09','04-13'])add('serve'+day,'rasc','2027-'+day,'11:00-13:00',['Community kitchen shift','社区厨房志愿服务'],'St. John’s · Kitchener','social','cup',ren+'volunteering-st-johns-soup-kitchen-1',['Register to volunteer. Meet at Renison Atrium for limited transportation or go directly to the kitchen.','报名后可前往基奇纳的社区厨房，或在 Renison Atrium 集合，接送名额有限。'])
add('openday','vel','2027-01-14','17:00',['Innovation Open House','创新项目开放日'],'SLC Black & Gold Room','career','layers',vel+'innovation-open-house-mixer',['Register through Velocity. The end time is not listed.','请通过 Velocity 报名，结束时间待确认。'])
add('ideas','vel','2027-01-18','17:30-19:30',['Cornerstone · Idea session','创业创意交流会'],'PSE 2409 · Ideas Clinic','career','layers',vel+'cornerstone',['An optional session for meeting teammates and exploring ideas. Sign up with Velocity.','可结识队友、交流创业构想。通过 Velocity 报名。'])
for(const [d,span,en,cn,room] of [
['01-21','13:00-15:00','Orientation','项目说明会','PSE 1427'],['01-21','17:30-19:30','Orientation','项目说明会','PSE 2409'],
['01-25','17:30-19:30','Customer interviews','用户访谈','Teams'],['01-26','17:30-19:30','Customer interviews','用户访谈','Teams'],
['02-01','17:30-19:30','Meet the mentors','导师见面会','PSE 2409'],['02-02','17:30-19:30','Meet the mentors','导师见面会','PSE 2409']]){
add('course'+d+span.slice(0,2),'vel','2027-'+d,span,['Cornerstone · '+en,'创业项目 · '+cn],room,'career','layers',vel+'cornerstone',['For registered teams. Pick one of the two sessions for this topic and confirm your selection with the host.','仅限已报名的项目团队。该主题有两场可选，请向主办方确认所选场次。'])
if(d==='01-21')events.at(-1).group='orientation'
}
for(const day of ['02-08','03-15'])add('coop'+day,'vel','2027-'+day,'17:30-19:30',['Co-op workplace simulation','实习职场模拟'],'PSE · Ideas Clinic','career','people',vel+'velocity-co-op-innovation-challenge',['Students from any faculty can register with Velocity for a workplace role-play exercise.','各学院学生均可通过 Velocity 报名体验职场角色扮演。'])
})(globalThis.Directory)
