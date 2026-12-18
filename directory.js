// Bilingual university directory. Each URL opens the organiser's original page.
(function(root){
const campus='https://uwaterloo.ca/', wusa='https://wusa.ca/event/',wics=campus+'women-in-computer-science/';
const orgs=[];
function add(id,name,cn,alias,type,icon,url,en,zh,key='',project=''){
  orgs.push({id,name:[name,cn],alias,type,icon,url,summary:[en,zh],key,project})
}
add('csc','Computer Science Club','计算机科学社团','CSC UWCSC CS 计算机 编程 技术分享','tech','code','https://csclub.uwaterloo.ca/events/','Watch for Alt-Tab student talks and the Projects Program. Check the current calendar before attending.','关注 Alt-Tab 学生技术分享和组队开发项目。活动安排以社团当期公告为准。','Alt-Tab · Projects Program','https://csclub.uwaterloo.ca/events/2025/fall/')
add('blueprint','UW Blueprint','公益软件开发团队','uwbp nonprofit product design 网页 软件 产品 公益','tech','layers','https://uwblueprint.org/join-us','Build software for nonprofits with a design and development team. Look for the next intake.','为公益机构设计和开发软件。前一轮申请已截止，关注下一轮招募。','Nonprofit software','https://uwblueprint.org/')
add('wat','WAT.ai','人工智能设计团队','watai ai machine learning 人工智能 机器学习','tech','nodes',campus+'sedra-student-design-centre/catalogs/student-design-teams/watai','Explore student research and industry projects. Browse the team’s code to choose an area.','可从学生研究、行业项目和公开代码中选择方向，具体招募以团队公告为准。','Machine learning','https://github.com/WAT-ai')
add('dsc','Data Science Club','数据科学社','UWDSC DSC data analytics 数据 科学 分析','tech','chart','https://www.uwdatascience.ca/','Look for hands-on workshops, team challenges and the CxC hackathon.','关注数据实作课、团队挑战和 CxC 黑客松。','Data projects','https://github.com/uwaterloo-datascience')
add('wics','Women in Computer Science','计算机科学女性组织','wics technovation coding mentor 教练 科技 女性 导师 志愿者','tech','code',wics+'events','Technovation seeks volunteer coaches. Online sessions are planned for Wednesdays, 5–6 pm, Jan 20–Apr 28, 2027. Sign up and confirm assigned dates.','Technovation 志愿教练线上时段为 2027 年 1 月 20 日至 4 月 28 日期间的周三 17–18 时。需报名确认排班。','Technovation',wics+'youth-programs/technovation/technovation-get-involved')
add('game','UW Game Development Club','游戏开发社','game dev uwgdc gaming gamedev 游戏 开发','tech','game','https://uwgdc.github.io/','Explore game jams and meet other creators. Check the club for times before heading out.','可以参加游戏开发挑战赛，结识设计和编程伙伴。具体时间请向社团确认。','Game jams','https://uwgamedevclub.itch.io/')
add('quant','Waterloo Quant Club','滑铁卢量化金融社','quant wqc trading finance 量化 金融','career','chart','https://waterlooquantclub.com/','Follow quantitative finance workshops, mentorship and team competitions.','关注量化金融讲座、导师计划和团队竞赛。','Quant finance','https://linktr.ee/wlooquantclub')
add('farm','FARMSA','金融分析与风险管理学生协会','farmsa risk markets stock 金融 股票 风险管理','career','chart','https://linktr.ee/farmsa','Winter 2027 analyst and executive forms are listed. Check each form for eligibility and availability.','社团链接页列有 2027 冬季分析员及执行团队申请入口，开放状态和资格请查看相应表格。','Analyst applications','https://linktr.ee/farmsa')
add('pmc','Pure Math Club','纯数学社','pmc math algebra applied co 数学 代数 应用数学','tech','sigma','https://pmclub.uwaterloo.ca/about','Meet students interested in pure and applied mathematics. Ask about a student seminar slot.','可了解纯数学、应用数学等方向，并联系社团申请学生短讲。','Student seminars','https://pmclub.uwaterloo.ca/')
add('chess','UW Chess Club','国际象棋社','chess club 棋类 国际象棋 棋社','social','chess',wusa+'uw-chess-2027-canadian-university-chess-championship/','Team competition in January. The tournament has separate entry rules from casual chess.','一月有校际团体赛，参赛需符合组队要求。休闲对局请另查社团通知。')
add('mambo','UW Mambo Club','曼波舞社','mambo salsa latin dance bachata 拉丁舞 舞蹈 萨尔萨 巴恰塔','art','music','https://www.mamboclub.ca/','Ten Wednesdays starting Jan 20. Bachata at 6 pm, salsa at 7 pm. Free first class, then registered students only.','1 月 20 日起共十个周三。18 时巴恰塔，19 时萨尔萨。首节可试听，此后仅限已报名学员。')
add('mock','UW Mock Trial','模拟法庭社','law debate 模拟法庭 法律','career','scales',wusa+'uw-mock-trial-3rd-black-and-gold-invitations/','Explore case writing, argument and trial advocacy. Check the tournament page for team rules.','参与模拟庭审、案例写作和论证，比赛有组队要求。')
add('band','UW Concert Band Club','管乐团','uwcbc concert music orchestra 乐团 音乐 管乐','art','music','https://uwcbc.uwaterloo.ca/','Find the rehearsal schedule and instrument information on the band’s mailing list.','订阅乐团邮件，获取排练时间和乐器要求。','Rehearsals','https://uwcbc.uwaterloo.ca/join_now.html')
add('debate','UW Debate Society','辩论社','debating speech public speaking 演讲 辩论','social','chat','https://debate.uwaterloo.ca/join/','Watch, judge or debate. Check the Wednesday Discord sign-in for each meeting.','可以旁听、担任评委或参与辩论。每周三在社团 Discord 核对签到表。')
add('hedge','hEDGE Conference','hEDGE 金融大会','hedge finance stocks pitch investment 金融 投资 股票','career','chart',wusa+'hedge-financial-services-conference-2027/','A student financial services conference in Toronto with a stock pitch competition.','学生金融服务大会，包含股票推介比赛。活动在多伦多举行。')
add('wusa','WUSA','滑铁卢本科生协会','waterloo undergraduate student association fair orientation welcome volunteer events 迎新 招新 社团展 校园 滑冰','social','stars','https://wusa.ca/events/','Student association events and the campus clubs fair. Some events require an undergraduate WatCard.','本科生协会的迎新和社团招新活动。部分活动仅限本科生，须持学生卡。')
const events=[];
function put(id,club,md,span,name,cn,where,type,icon,fee,url,en,zh){
const [start='',end='']=span.split('-')
events.push({id,club,day:'2027-'+md,start,end,title:[name,cn],where,type,icon,fee,url:url.startsWith('https:')?url:wusa+url+'/',desc:[en,zh]})
}
put('bites','wusa','01-11','11:30-13:00','First Day Bites','开学日美食会','SLC Great Hall','social','cup','free','first-day-bites','Bring your undergraduate WatCard. Food is available while supplies last.','本科生凭学生卡参加，食品数量有限。')
put('clay','wusa','01-12','11:00-15:00','Clay & Create','黏土手作工坊','SLC Lower Flex & Atrium','art','palette','free','clay-and-create','Drop in for air-dry clay crafts. Bring your undergraduate WatCard. Supplies are limited.','本科生持学生卡参加，用自干黏土制作小物，材料用完即止。')
put('magic','wusa','01-13','19:30-21:30','Savio Joseph Live','萨维奥魔术之夜','SLC Great Hall','social','magic','free','savio-joseph','Undergraduate WatCard required. RSVP from Jan 4. Doors open at 7 pm, limited walk-ins.','本科生凭学生卡入场，1 月 4 日起可预约。19 时开门，现场名额有限。')
for(let h=17;h<=22;h++){
put('skate'+h,'wusa','01-14',h+':00-'+h+':50','Skating with the Stars','星光滑冰夜','CIF Arena','sports','skate','free','skating-with-the-stars','Choose a 50-minute slot and bring your undergraduate WatCard. The 7 pm slot pairs solo skaters.','每场 50 分钟，需预约并携带本科生学生卡。19 时场可为单独参加的同学配对。')
events.at(-1).group='skate'
}
put('disco','wusa','01-15','19:00-23:00','Frost & Frequency · Silent disco','无线耳机静音舞会','The Bomber · SLC','social','headphones','free','silent-disco','Undergraduates only. RSVP from Jan 4. Bring your WatCard. Last entry at 10:30 pm.','限本科生，1 月 4 日起可预约，凭学生卡入场。最晚 22:30 入场。')
for(const [k,d,time] of [[0,15,'18:00'],[1,15,'19:00'],[2,16,'10:00'],[3,16,'15:00'],[4,17,'09:00'],[5,17,'14:00'],[6,17,'19:00']]){
put('chess'+k,'chess','01-'+d,time,'University Chess Championship','加拿大学际国际象棋锦标赛','E7 / PSE · 2nd floor','social','chess','paid','uw-chess-2027-canadian-university-chess-championship','For registered university teams of 4 or 5. $160 or $200 per team. Confirm eligibility and end time.','参赛须由大学组队，每队 4 人或 5 人，费用 160 或 200 加元。请确认资格和结束时间。')
Object.assign(events.at(-1),{group:'chess'+d,slot:[k===0?'Opening':k===6?'Closing':'Round '+k,k===0?'开幕式':k===6?'闭幕式':'第 '+k+' 轮']})
}
put('kickoff','wics','01-16','10:00-15:00','Technovation season kickoff','Technovation 项目启动日','Davis Centre · 1st floor','tech','code','check',wics+'events/2027-season-kick-event','Interested guests are welcome. Register with the chapter to meet the youth program and mentors.','欢迎对青少年科技项目感兴趣的同学提前注册，了解项目与导师团队。')
put('life','wusa','01-20','11:00-14:00','Campus Life Fair','校园生活展','SLC Great Hall','social','stars','free','campus-life-fair','Meet campus services and learn how to get involved.','了解校园服务，寻找参与校园生活的途径。')
put('pitch','wusa','01-20','17:00-19:00','Change Engine · Pitch night','Change Engine 校园项目路演','SLC Black & Gold Room','career','mic','free','change-engine-live-competition-night','Reserve an audience seat to hear students pitch campus improvements. Limited seating.','预约观众席，听学生团队介绍校园改造方案。席位有限。')
for(const [id,t,b,c] of [['bachata','18:00-19:00','Beginner bachata','巴恰塔入门'],['salsa','19:00-20:00','Salsa · Beginner & intermediate','萨尔萨入门及进阶']]){
put(id,'mambo','01-20',t,b,c,'SLC Lower Atrium','art','music','trial','https://www.mamboclub.ca/','First class free, no partner needed. Ten Wednesdays, then $60 per student per dance for the term. Register for the series before continuing.','首堂免费试听，无需舞伴。课程共十个周三，每个舞种学生价每学期 60 加元，首堂后不接受临时参加。')
}
for(const d of [21,22])put('fair'+d,'wusa','01-'+d,d===21?'11:00-15:00':'11:00-14:00','Clubs & Societies Fair','社团招新展','Student Life Centre','social','people','free',d===21?'clubs-societies-fair':'clubs-societies-fair-2','Visit society booths in the Great Hall, Marketplace and Multi-Purpose Room. Ask teams about projects and weekly meetings.','可直接到场，与各社团负责人交流，了解项目和每周活动时间。')
put('okta','wics','01-21','16:30-17:30','WiCS × Okta · AI tools for security','WiCS 与 Okta 技术讲座','Room TBD','tech','code','check',wics+'blog/december-newsletter-2026','A talk on AI in security reviews. Check the host newsletter for room and registration updates.','了解人工智能在安全审查中的应用，教室与报名要求以主办方通知为准。')
for(const d of [30,31])put('trial'+d,'mock','01-'+d,'','Black & Gold Invitational','模拟法庭邀请赛','Hagey Hall','career','scales','paid','uw-mock-trial-3rd-black-and-gold-invitations/','Team registration required, $270 per team. Day two is for advancing teams. Times to be confirmed.','参赛团队需报名，每队 270 加元，次日仅晋级队伍参赛。时间待定。')
put('hedge','hedge','02-16','10:00-19:30','Financial Services Conference','金融服务大会与股票推介赛','One King West · Toronto','career','chart','paid','hedge-financial-services-conference-2027','Off campus in Toronto. Review ticket options and stock pitch eligibility with the host.','地点在多伦多，需自行安排交通。参赛和票价请查看主办方详情。')
for(const e of events)e.url=e.url.replace(/\/\/$/,'/')
root.Directory={orgs,events,asOf:'2026-12-18'}
})(globalThis)
