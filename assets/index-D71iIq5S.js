(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const ps=["en","zh","fr"];let Gs="en";const Zr=()=>Gs;function cu(n){return ps.includes(n)&&(Gs=n),Gs}const Bc=n=>n!==null&&typeof n=="object"&&!Array.isArray(n)&&"en"in n&&Object.keys(n).every(e=>ps.includes(e)),Hc=n=>n.replace(/ ([?!;])/g," $1").replace(/ :/g," :").replace(/« /g,"« ").replace(/ »/g," »");function Vr(n,e=Gs){if(!Bc(n))return n;const t=n[e];return t===void 0?n.en:e==="fr"&&typeof t=="string"?Hc(t):t}function as(n,e=Gs){return Bc(n)?Vr(n,e):Array.isArray(n)?n.map(t=>as(t,e)):n&&typeof n=="object"?Object.fromEntries(Object.entries(n).map(([t,i])=>[t,as(i,e)])):n}const Vc={name:"Alan Yu",title:{en:"Software Engineer · AI Systems",zh:"软件工程师 · AI 系统",fr:"Software Engineer · AI Systems"},tagline:{en:"I enjoy building things from scratch. Give me a new feature your team needs, and I’ll make it real end to end.",zh:"我享受从无到有把东西搭出来的过程。给我一个团队需要的新功能，我会端到端地把它变成现实。",fr:"J’aime construire à partir de zéro. Confiez-moi une nouvelle fonctionnalité dont votre équipe a besoin : je la concrétiserai de bout en bout."},status:{en:"Open to work",zh:"求职中",fr:"À l’écoute d’opportunités"},staffNo:"No. 000001",facts:[{k:{en:"Looking for",zh:"求职意向",fr:"Recherche"},v:{en:"January 2027 internship",zh:"2027 年 1 月起实习",fr:"Stage dès janvier 2027"},print:{en:"January 2027 internship, up to 6 months · Convention de stage provided",zh:"2027 年 1 月起实习，最长 6 个月 · 可提供实习协议（convention de stage）",fr:"Stage dès janvier 2027, jusqu’à 6 mois · Convention de stage fournie"}},{k:{en:"Location",zh:"所在地",fr:"Localisation"},v:{en:"Paris, France",zh:"法国巴黎",fr:"Paris, France"}},{k:{en:"Education",zh:"学历",fr:"Formation"},v:{en:"BSc CS · EPITA",zh:"计算机科学学士 · EPITA",fr:"Bachelor informatique · EPITA"}},{k:{en:"Languages",zh:"语言",fr:"Langues"},v:{en:"English · Chinese",zh:"英语 · 中文",fr:"Anglais · Chinois"}}],contact:{email:"yualan077@gmail.com",github:"github.com/Alan-Yu-2077",site:"",home:"alanyu.here",location:{en:"Paris, France",zh:"法国巴黎",fr:"Paris, France"},resumePdf:"alan-yu-2077.github.io/alan-yu-resume.pdf",phone:"",wechat:"",linkedin:"linkedin.com/in/alanyu2077",note:{en:"January 2027 internship in Paris · English-speaking team · Convention de stage provided",zh:"2027 年 1 月起在巴黎实习 · 英语工作环境 · 可提供实习协议",fr:"Stage à Paris dès janvier 2027 · Équipe anglophone · Convention de stage fournie"}},about:{lead:{en:"I build long-running AI agents: the software around the model, not the model itself.",zh:"我构建长时间运行的 AI agent：做的是模型外围的软件，而不是模型本身。",fr:"Je développe des agents IA qui tournent dans la durée : le logiciel autour du modèle, pas le modèle lui-même."},intro:{en:"My CS degree in Paris is a dual degree with Chang’an University’s AI program, but I chose the systems side over model training. When OpenClaw took off in early 2026, I started building my own personal agent. Over the next three months, I got hands-on with the whole agent stack.",zh:"我在巴黎读的计算机学位，和长安大学的人工智能专业是双学位；不过我选了系统方向，而不是模型训练。2026 年初 OpenClaw 火起来的时候，我开始动手做自己的个人 agent。接下来的三个月里，我把整条 agent 技术栈都亲手实践了一遍。",fr:"Mon cursus d’informatique à Paris s’inscrit dans un double diplôme avec la filière IA de l’université Chang’an, mais j’ai choisi le versant systèmes plutôt que l’entraînement de modèles. Quand OpenClaw a décollé début 2026, j’ai commencé à construire mon propre agent personnel. Au cours des trois mois suivants, j’ai pris en main l’ensemble de la stack agent."},pointsLead:{en:"What I work on:",zh:"我的方向：",fr:"Ce sur quoi je travaille :"},points:[{k:{en:"Agent architecture",zh:"Agent 架构",fr:"Architecture d’agents"},v:{en:"Personal agents that stay stable and remember across one long session",zh:"在单次长会话里保持稳定、拥有长程记忆的个人 agent",fr:"Des agents personnels qui restent stables et gardent la mémoire tout au long d’une même session"}},{k:{en:"Full-stack",zh:"全栈",fr:"Full-stack"},v:{en:"A whole agent product built on my own, backend and app included",zh:"独立做出一款完整的 agent 产品，后端和 App 都包括在内",fr:"Un produit agent complet, développé en autonomie, backend et application compris"}},{k:{en:"Production engineering",zh:"生产级工程",fr:"Systèmes en production"},v:{en:"Strict discipline and distributed design as I move toward business agents",zh:"在转向 toB agent 的路上，坚持严格的工程纪律，实践分布式设计",fr:"Une discipline stricte et une architecture distribuée, à mesure que je m’oriente vers les agents B2B"}}],now:[{k:{en:"Why a startup",zh:"为什么选初创公司",fr:"Pourquoi une startup"},v:{en:"I learn by building: what I know about agents came from shipping my own and using it every day. A startup is where I’d get to build the most.",zh:"我靠动手来学：我对 agent 的了解，都来自亲手把自己的 agent 做出来、每天用它。初创公司是我能动手做得最多的地方。",fr:"J’apprends en construisant : ce que je sais des agents, je l’ai appris en livrant le mien et en m’en servant chaque jour. C’est en startup que j’aurai le plus d’occasions de construire."}},{k:{en:"Availability",zh:"到岗时间",fr:"Disponibilité"},v:{en:"Full-time from 18 January 2027, for up to 6 months. Permanent role welcome from June 2027.",zh:"2027 年 1 月 18 日起可全职到岗，最长 6 个月。2027 年 6 月起接受转正。",fr:"Temps plein dès le 18 janvier 2027, pour 6 mois maximum. CDI envisageable à partir de juin 2027."}}],code:[["c","// about.me"],["k","const","v"," me ","p","= {"],["p","  name:    ","s",'"Alan Yu"',"p",","],["p","  role:    ","s",{en:'"Software Engineer · AI Systems"',zh:'"软件工程师 · AI 系统"',fr:'"Software Engineer · AI Systems"'},"p",","],["p","  base:    ","s",{en:'"Paris, France"',zh:'"法国巴黎"',fr:'"Paris, France"'},"p",","],["p","  focus:   [","s",{en:'"agent runtime"',zh:'"agent 运行时"',fr:'"runtime d’agent"'},"p",", ","s",{en:'"long-term memory"',zh:'"长程记忆"',fr:'"mémoire à long terme"'},"p","],"],["p","  seeking: ","s",{en:'"January 2027 internship"',zh:'"2027 年 1 月起实习"',fr:'"stage dès janvier 2027"'},"p",","],["p","  open:    ","n","true","p",","],["p","};"]]},skills:[{group:{en:"Agent Systems & Runtime",zh:"Agent 系统与运行时",fr:"Systèmes d’agents & runtime"},tone:"blue",items:[{name:{en:"Agent Loops & StateGraph",zh:"Agent 循环与 StateGraph",fr:"Boucles d’agent & StateGraph"},key:{en:"Agent loops",zh:"Agent 循环",fr:"Boucles d’agent"}},{name:{en:"Tool Calling & Registry",zh:"工具调用与注册表",fr:"Appel d’outils & registre"},key:{en:"Tool calling",zh:"工具调用",fr:"Appel d’outils"}},{name:"MCP (Model Context Protocol)",key:"MCP"},{name:{en:"Memory & Context Management",zh:"记忆与上下文管理",fr:"Gestion de la mémoire & du contexte"},key:{en:"Memory",zh:"记忆管理",fr:"Mémoire"}},{name:{en:"Tracing & Observability",zh:"链路追踪与可观测性",fr:"Tracing & observabilité"},key:{en:"Tracing",zh:"链路追踪",fr:"Tracing"}},{name:{en:"RAG & Data Pipelines",zh:"RAG 与数据管线",fr:"RAG & pipelines de données"},key:"RAG"}]},{group:{en:"Languages & Backend",zh:"编程语言与后端",fr:"Langages & backend"},tone:"violet",items:[{name:"TypeScript / Node.js / Bun",key:"TypeScript"},{name:"Python"},{name:"Swift"},{name:"PostgreSQL / SQLite",key:"PostgreSQL"},{name:"Zod"},{name:"WebSockets / WebRTC",key:"WebSockets"}]},{group:{en:"Infrastructure & Workflow",zh:"基础设施与工作流",fr:"Infrastructure & workflow"},tone:"amber",items:[{name:"Docker"},{name:{en:"Lease & State-Machine Orchestration",zh:"租约与状态机编排",fr:"Orchestration par leases & machines à états"},key:{en:"State machines",zh:"状态机",fr:"Machines à états"}},{name:"n8n"},{name:"CI/CD (GitHub Actions / Xcode Cloud)",key:"CI/CD"},{name:{en:"AI-Assisted Engineering (Claude Code)",zh:"AI 辅助工程（Claude Code）",fr:"Ingénierie assistée par IA (Claude Code)"},key:"Claude Code"}]}],experience:[{company:"airi & velin · moeru-ai",role:{en:"Open-source contributor",zh:"开源贡献者",fr:"Contributions open source"},period:"2026.06 – 2026.08",link:"https://github.com/moeru-ai/airi",points:[{en:"Shipped web search for airi (~50k★ AI companion), a feature users kept asking for (#2066)",zh:"为 airi（约 5 万星的 AI 伙伴项目）上线了用户呼声很高的网页搜索（#2066）",fr:"Ajout de la recherche web à airi (compagnon IA, ~50k ★), une fonctionnalité très demandée par les utilisateurs (#2066)"},{en:"Fixed a background-process leak in airi’s computer-use MCP (#2006)",zh:"修复 airi 的 computer-use MCP 中后台进程泄漏的问题（#2006）",fr:"Correction d’une fuite de processus en arrière-plan dans le MCP computer-use d’airi (#2006)"},{en:"Landed prompt-as-tool in velin (#49)",zh:"在 velin 中落地 prompt-as-tool（#49）",fr:"Intégration de prompt-as-tool dans velin (#49)"}],stack:[{en:"Open source",zh:"开源",fr:"Open source"},"TypeScript","Vue","MCP"]},{company:{en:"ByteDance · TRAE",zh:"字节跳动 · TRAE",fr:"ByteDance · TRAE"},role:{en:"Campus Partner, Lead",zh:"校园合伙人（负责人）",fr:"Partenaire campus, responsable"},period:"2025",place:{en:"Chang’an University",zh:"长安大学",fr:"Université Chang’an"},link:"https://www.trae.ai/",points:[{en:"Ran TRAE hackathons and vibe-coding workshops for students at Chang’an University",zh:"在长安大学面向学生组织 TRAE 黑客松和 vibe coding 工作坊",fr:"Organisation de hackathons TRAE et d’ateliers de vibe coding pour les étudiants de l’université Chang’an"},{en:"Named Outstanding Campus Partner of the Year",zh:"获评年度优秀校园伙伴",fr:"Titre de partenaire campus remarquable de l’année"}],stack:["TRAE",{en:"Hackathons",zh:"黑客松",fr:"Hackathons"},{en:"Workshops",zh:"工作坊",fr:"Ateliers"},{en:"Developer community",zh:"开发者社区",fr:"Communauté de développeurs"}]},{company:{en:"Sino-French International Exchange Association",zh:"中法国际交流协会",fr:"Association sino-française d’échanges internationaux"},short:{en:"Sino-French Association",zh:"中法国际交流协会",fr:"Association sino-française"},role:{en:"Founding President",zh:"创始主席",fr:"Fondation et présidence"},period:{en:"2025.05 – Autumn 2026",zh:"2025.05 – 2026 年秋",fr:"2025.05 – automne 2026"},place:{en:"Chang’an University",zh:"长安大学",fr:"Université Chang’an"},points:[{en:"Founded the official student association: ~50 members from all four years, now run by my successor",zh:"创立官方学生协会：约 50 名成员，覆盖全部四个年级，现已交由继任者运营",fr:"Création de l’association étudiante officielle : ~50 membres issus des quatre promotions, aujourd’hui reprise par la relève"},{en:"Started the welcome-night tradition for freshmen and foreign teachers: ~RMB 7,000, university and sponsors",zh:"开创迎新晚会的传统，邀请新生和外教参加：经费近 7000 元，来自学校拨款和商业赞助",fr:"Lancement de la soirée d’intégration, devenue une tradition, pour les nouveaux étudiants et les enseignants étrangers : ~7 000 RMB, financés par l’université et des sponsors"},{en:"Invited a French developer to teach AI agents beyond the curriculum: 8 workshop sessions",zh:"邀请一位法国开发者讲授课程之外的 AI agent 知识：共举办 8 期工作坊",fr:"Invitation d’un développeur français pour enseigner les agents IA au-delà du programme : 8 ateliers"}],stack:[{en:"University-registered",zh:"学校备案",fr:"Agrément universitaire"},{en:"Budget & sponsorship",zh:"经费预算与赞助",fr:"Budget & sponsoring"},{en:"Agent workshops",zh:"Agent 工作坊",fr:"Ateliers agents"}]},{company:{en:"E-class, Chang’an University",zh:"长安大学 E-class",fr:"E-class, université Chang’an"},role:{en:"Technical Intern",zh:"技术实习生",fr:"Stagiaire technique"},period:"2024.10 – 2025.02",place:{en:"Xi’an",zh:"西安",fr:"Xi’an"},points:[{en:"Selected 1 of 12",zh:"12 人中选 1",fr:"1 profil retenu sur 12"},{en:"Owned the data pipeline for AI Counselor, a campus RAG assistant",zh:"负责校园 RAG 助手 AI Counselor 的数据管线",fr:"Responsable du pipeline de données d’AI Counselor, un assistant RAG pour le campus"},{en:"Built a crawler that resumes where it stopped after a restart",zh:"编写支持断点续爬的爬虫，重启后从中断处接着抓取",fr:"Développement d’un crawler qui reprend là où il s’était arrêté après un redémarrage"}],stack:["Python","Selenium","RAG",{en:"Data pipelines",zh:"数据管线",fr:"Pipelines de données"}]}],projects:[{name:"Luna",period:"2026.06 – 2026.09",tag:{en:"Long-running personal agent",zh:"长时间运行的个人 agent",fr:"Agent personnel longue durée"},color:"#a5e3a0",what:{en:"A desktop AI companion that stays in one long session and remembers you",zh:"一个桌面 AI 伙伴，始终待在同一个长会话里，并且记得你",fr:"Un compagnon IA de bureau qui vit dans une seule longue session et se souvient de vous"},did:{en:"Built its runtime and long-term memory myself, over 260+ logged versions",zh:"亲手构建它的运行时和长程记忆，留有 260 多个版本的迭代记录",fr:"J’ai construit moi-même son runtime et sa mémoire à long terme, sur plus de 260 versions documentées"},learned:{en:"How to fix what breaks in a long-running agent: persona drift, tool overload, hallucination, memory loss",zh:"逐一解决长时间运行的 agent 会遇到的人格漂移、工具超载、幻觉、记忆丢失等问题",fr:"Comment réparer ce qui casse dans un agent qui tourne longtemps — dérive de personnalité, surcharge d’outils, hallucinations, pertes de mémoire"},next:{en:"Planning a v2.0 rebuild (Python → TS → TS v2.0): the tech has moved on in six months, so I’ll try a new memory architecture and new engineering standards",zh:"计划中的 v2.0 重建（Python → TS → TS v2.0）。时隔半年技术也在升级，我打算尝试新的记忆架构和新的工程规范",fr:"Une refonte v2.0 en projet (Python → TS → TS v2.0). La technologie a évolué en six mois, je vais donc tester une nouvelle architecture mémoire et de nouveaux standards d’ingénierie"},keywords:[{en:"Agent runtime",zh:"Agent 运行时",fr:"Runtime d’agent"},{en:"Long-term memory",zh:"长程记忆",fr:"Mémoire à long terme"},"TypeScript","SQLite","Electron"],links:[{label:{en:"Source",zh:"源码",fr:"Code source"},href:"https://github.com/Alan-Yu-2077/Luna"},{label:"agent-kernel",href:"https://github.com/Alan-Yu-2077/agent-kernel"},{label:{en:"Live demo",zh:"在线体验",fr:"Démo en ligne"},href:"https://alan-yu-2077.github.io/Luna/"}],demo:"luna"},{name:"Echo",period:{en:"2026.10 – Present",zh:"2026.10 – 至今",fr:"2026.10 – aujourd’hui"},tag:{en:"iOS AI companion",zh:"iOS AI 陪伴应用",fr:"Compagnon IA sur iOS"},color:"#8fd0ff",what:{en:"A small black cat on your iPhone that chats with you and remembers your life",zh:"住在你 iPhone 里的一只小黑猫，陪你聊天，记得你生活里的点点滴滴",fr:"Un petit chat noir sur votre iPhone, qui discute avec vous et se souvient de votre vie"},did:{en:"Designed the product and built all of it: backend, avatar engine, iOS app",zh:"设计产品，并独立完成后端、虚拟形象引擎和 iOS App 的全部开发",fr:"J’ai conçu le produit et je l’ai entièrement développé, du backend à l’app iOS en passant par le moteur d’avatar"},learned:{en:"Taking an agent from one computer to a multi-user server, then onto a real phone, end to end",zh:"把一个 agent 从单机运行搬到服务器上支撑多用户，再端到端地做成真正在手机上跑起来的产品",fr:"Faire passer un agent d’un seul ordinateur à un serveur multi-utilisateur, puis jusqu’à un vrai téléphone, de bout en bout"},keywords:[{en:"Multi-user backend",zh:"多用户后端",fr:"Backend multi-utilisateur"},"Swift","TypeScript","PostgreSQL",{en:"Cost tracking",zh:"成本追踪",fr:"Suivi des coûts"}],links:[],demo:"echo"},{name:"Hold’em",period:"2026.11",tag:{en:"Serverless P2P poker",zh:"无服务器 P2P 扑克",fr:"Poker P2P sans serveur"},color:"#ff9eb5",what:{en:"Texas Hold’em for friends in one static web page, with no game server",zh:"一个静态网页就能和朋友玩德州扑克，无需游戏服务器",fr:"Un Texas Hold’em entre amis dans une simple page web statique, sans serveur de jeu"},did:{en:"Built peer-to-peer play and a card deal that even the host can’t peek at",zh:"实现点对点对局，以及连房主都偷看不到的发牌",fr:"J’ai développé le jeu en pair-à-pair et une distribution des cartes que même l’hôte ne peut pas espionner"},learned:{en:"Applied my software security course: security among parties who don’t trust each other",zh:"把软件安全课所学用于实践，在互不信任的各方之间建立安全",fr:"Mise en pratique de mon cours de sécurité logicielle, pour établir la sécurité entre des parties qui ne se font pas confiance"},keywords:["WebRTC",{en:"Mental poker",zh:"心理扑克",fr:"Mental poker"},{en:"P-256 crypto",zh:"P-256 加密",fr:"Cryptographie P-256"},"Three.js"],links:[{label:{en:"Live demo",zh:"在线体验",fr:"Démo en ligne"},href:"https://alan-yu-2077.github.io/holdem/"},{label:{en:"Source",zh:"源码",fr:"Code source"},href:"https://github.com/Alan-Yu-2077/holdem"}],demo:"holdem"},{name:"Podcast Tutor",period:{en:"2026.11 – Present",zh:"2026.11 – 至今",fr:"2026.11 – aujourd’hui"},tag:{en:"Distributed agent system",zh:"分布式 agent 系统",fr:"Système d’agents distribué"},color:"#ffd866",what:{en:"Nightly learning podcasts: light agent planning in the cloud, heavy TTS on users’ idle Macs",zh:"每晚生成学习播客，轻量的 agent 规划在云端，繁重的 TTS 在用户闲置的 Mac 上",fr:"Podcasts éducatifs chaque nuit — agents légers dans le cloud, TTS lourd sur les Mac inactifs"},did:{en:"Applied n8n workflow design and distributed design, set the system–agent boundary, and established strict engineering discipline for a production workflow",zh:"应用 n8n 工作流设计和分布式设计，划清系统与 agent 的边界，为生产环境下的工作流程建立严格的工程纪律",fr:"J’ai appliqué la conception de workflows n8n et l’architecture distribuée, fixé la frontière entre système et agent, et instauré une discipline d’ingénierie stricte pour un workflow en production"},learned:{en:"Agents in production need rigorous engineering, so I’m learning distributed design here",zh:"进入生产环境的 agent 需要严谨的工程设计，所以我在这里实践并学习分布式设计",fr:"Un agent en production exige une ingénierie rigoureuse, c’est pourquoi j’apprends ici l’architecture distribuée"},keywords:[{en:"Idle compute",zh:"闲置算力",fr:"Calcul inexploité"},"n8n","Claude",{en:"Local TTS",zh:"本地 TTS",fr:"TTS local"},{en:"Fault-injection tests",zh:"故障注入测试",fr:"Tests par injection de fautes"}],links:[{label:{en:"Website",zh:"官网",fr:"Site web"},href:"https://podcast.alanyu.here/"},{label:{en:"Source",zh:"源码",fr:"Code source"},href:"https://github.com/Alan-Yu-2077/podcast-tutor"}],demo:"podcast-tutor",films:[{slug:"pt-promo",title:{en:"Promo",zh:"宣传片",fr:"Présentation"},about:{en:"What Podcast Tutor is, in under two minutes",zh:"两分钟内讲清 Podcast Tutor 是什么",fr:"Podcast Tutor en moins de deux minutes"}},{slug:"pt-demo",title:{en:"Product demo",zh:"产品演示",fr:"Démo produit"},about:{en:"One listener’s first day, filmed on the real product",zh:"一位听众的第一天，在真实产品上拍摄",fr:"La première journée d’un auditeur, filmée sur le vrai produit"}},{slug:"pt-distributed",title:{en:"Distributed design",zh:"分布式设计",fr:"Architecture distribuée"},about:{en:"Leases, fencing tokens and recovery when the Macs doing the work fall asleep",zh:"租约、防护令牌，以及干活的 Mac 进入睡眠后怎样恢复",fr:"Leases, fencing tokens et reprise quand les Mac qui font le travail se mettent en veille"}},{slug:"pt-agents",title:{en:"Agent workflow",zh:"Agent 工作流",fr:"Workflow des agents"},about:{en:"How one topic travels through the agents overnight and becomes an episode",zh:"一个主题如何在一夜之间流经各个 agent，最后变成一期节目",fr:"Comment un sujet traverse les agents pendant la nuit et devient un épisode"}}]}],education:[{school:{en:"EPITA, Paris",zh:"巴黎 EPITA",fr:"EPITA, Paris"},degree:{en:"BSc Computer Science",zh:"计算机科学学士",fr:"Bachelor en informatique (BSc)"},period:{en:"2026.09 – 2027.06 (expected)",zh:"2026.09 – 2027.06（预计）",fr:"2026.09 – 2027.06 (prévu)"},note:{en:"The Paris year of a Sino-French 3+1 joint programme (Chang’an University × EPITA).",zh:"中法 3+1 联合培养项目（长安大学 × EPITA）在巴黎的一年。",fr:"L’année parisienne d’un programme conjoint sino-français en 3+1 (université Chang’an × EPITA)."}},{school:{en:"Chang’an University",zh:"长安大学",fr:"Université Chang’an"},degree:{en:"BEng Artificial Intelligence",zh:"人工智能 · 工学学士",fr:"Bachelor en intelligence artificielle (BEng)"},period:"2023.09 – 2026.07",note:{en:"The first three years of the 3+1, in Xi’an.",zh:"3+1 项目的前三年，在西安。",fr:"Les trois premières années du 3+1, à Xi’an."},gradeMax:100,courses:[{name:"Systems Administrator",grade:100},{name:"Shell Programming",grade:98.5},{name:"C++ Object-Oriented Programming",grade:98},{name:"Computer Networks and Communication",grade:98},{name:"Java Programming",grade:96},{name:"Functional Programming",grade:94.5},{name:"Basic Python Programming",grade:94},{name:"Pattern Recognition and Machine Learning (1)",grade:90},{name:"Database",grade:90},{name:"Python Object-Oriented Programming",grade:89.7},{name:"Operating Systems",grade:89.5},{name:"Advanced Mathematics II (2)",grade:91},{name:"Probability Theory and Mathematical Statistics",grade:88},{name:"Specialized English (2)",grade:96},{name:"English Writing",grade:91}]}],awards:[{name:{en:"Outstanding Campus Partner of the Year · TRAE Achievement Award",zh:"年度优秀校园伙伴 · TRAE Achievement Award",fr:"Partenaire campus remarquable de l’année · TRAE Achievement Award"},short:{en:"Campus Partner of the Year",zh:"年度优秀校园伙伴",fr:"Partenaire campus de l’année"},year:"2025",photo:"trae",photoAlt:{en:"The award plaque: TRAE Achievement Award 2025, Outstanding Campus Partner of the Year, Chang’an University",zh:"奖牌：TRAE Achievement Award 2025，年度优秀校园伙伴，长安大学",fr:"La plaque : TRAE Achievement Award 2025, partenaire campus remarquable de l’année, université Chang’an"}}],egg:{kicker:{en:"Easter egg unlocked",zh:"彩蛋已解锁",fr:"Easter egg débloqué"},question:{en:"My favorite food?",zh:"我最爱吃什么？",fr:"Ma gourmandise préférée ?"},answer:{en:"Croissants!",zh:"可颂！",fr:"Les croissants !"},notes:[{en:"Bribes accepted in pastry form.",zh:"欢迎用可颂贿赂我。",fr:"Pots-de-vin acceptés en viennoiseries."},{en:"Still croissants. Always croissants.",zh:"还是可颂，永远是可颂。",fr:"Des croissants. Encore et toujours."},{en:"Buttery, flaky, non-negotiable.",zh:"黄油、酥皮，没得商量。",fr:"Beurré, feuilleté, non négociable."}]},next:{company:{en:"[Your Company]",zh:"[贵司]",fr:"[Votre entreprise]"},stamp:{en:"READY TO JOIN",zh:"待入职",fr:"BON POUR EMBAUCHE"},title:{en:"One badge left to print — the one with your logo on it.",zh:"还差最后一张工牌没印：印着贵司 logo 的那一张。",fr:"Il reste un badge à imprimer : celui qui porte votre logo."},text:{en:"Open to English-speaking teams across France and the EU.",zh:"法国及欧盟范围内的英语团队，我都乐意加入。",fr:"Disponible pour rejoindre une équipe anglophone, partout en France et dans l’UE."},facts:[{k:{en:"Start",zh:"到岗",fr:"Début"},v:{en:"January 2027",zh:"2027 年 1 月",fr:"Janvier 2027"}},{k:{en:"Based in",zh:"常驻",fr:"Lieu"},v:{en:"Paris, France",zh:"法国巴黎",fr:"Paris, France"}},{k:{en:"Paperwork",zh:"手续",fr:"Formalités"},v:{en:"Convention de stage",zh:"法国实习协议",fr:"Convention de stage"}}]}},Gc=[{id:"hero",prop:{en:"Badge",zh:"工牌",fr:"Badge"},nav:{en:"Hello",zh:"你好",fr:"Bonjour"},side:"R"},{id:"about",prop:{en:"Monitor",zh:"显示器",fr:"Écran"},nav:{en:"About",zh:"关于",fr:"À propos"},side:"L"},{id:"skills",prop:{en:"Keyboard",zh:"键盘",fr:"Clavier"},nav:{en:"Skills",zh:"技能",fr:"Compétences"},side:"R"},{id:"projects",prop:{en:"Second screen",zh:"副屏",fr:"Second écran"},nav:{en:"Projects",zh:"项目",fr:"Projets"},side:"R"},{id:"experience",prop:{en:"Calendar",zh:"台历",fr:"Calendrier"},nav:{en:"Experience",zh:"经历",fr:"Expérience"},side:"L"},{id:"education",prop:{en:"Books",zh:"书本",fr:"Livres"},nav:{en:"Education",zh:"教育",fr:"Formation"},side:"L"},{id:"contact",prop:{en:"Coffee & phone",zh:"咖啡和手机",fr:"Café & téléphone"},nav:{en:"Contact",zh:"联系",fr:"Contact"},side:"R"},{id:"next",prop:{en:"New badge",zh:"新工牌",fr:"Nouveau badge"},nav:"",side:"L"}],xe=as(Vc),ei=as(Gc);function hu(){Object.assign(xe,as(Vc)),as(Gc).forEach((n,e)=>Object.assign(ei[e],n))}const Wc={email:{en:"Email",zh:"邮箱",fr:"E-mail"},phone:{en:"Phone",zh:"电话",fr:"Téléphone"},wechat:{en:"WeChat",zh:"微信",fr:"WeChat"},linkedin:"LinkedIn",github:"GitHub",website:{en:"Website",zh:"网站",fr:"Site web"},based:{en:"Based in",zh:"所在地",fr:"Lieu"},resume:{en:"Résumé",zh:"简历",fr:"CV"}},uu={en:"PDF ↗",zh:"PDF（英文）↗",fr:"PDF (anglais) ↗"};function Kr({withResume:n=!1}={}){const e=xe.contact,t=(i,s)=>({id:i,label:Vr(Wc[i]),...s});return[t("email",{value:e.email,href:`mailto:${e.email}`}),t("phone",{value:e.phone,href:`tel:${e.phone.replace(/[^\d+]/g,"")}`}),t("wechat",{value:e.wechat,copy:!0}),t("linkedin",{value:e.linkedin,href:`https://${e.linkedin}`}),t("github",{value:e.github,href:`https://${e.github}`}),t("website",{value:e.site,href:`https://${e.site}`}),t("based",{value:e.location}),t("resume",{value:n&&e.resumePdf?Vr(uu):"",href:`https://${e.resumePdf}`})].filter(i=>i.value)}function du(){const n=xe.contact,e=Kr().filter(t=>t.id!=="based");return n.home&&e.push({id:"home",label:Vr(Wc.website),value:n.home,href:`https://${n.home}/`}),e.slice(0,6)}const fu={language:{en:"Language",zh:"语言",fr:"Langue"},backToTop:{en:"Back to top",zh:"回到顶部",fr:"Retour en haut"},chaptersNav:{en:"Chapters",zh:"章节",fr:"Chapitres"},soundOn:{en:"Sound effects: on",zh:"音效：开",fr:"Effets sonores : activés"},soundOff:{en:"Sound effects: off",zh:"音效：关",fr:"Effets sonores : désactivés"},soundOnTitle:{en:"Sound on — click to mute",zh:"音效已开启，点击静音",fr:"Son activé — cliquer pour couper"},soundOffTitle:{en:"Sound off — click to unmute",zh:"音效已关闭，点击开启",fr:"Son coupé — cliquer pour réactiver"},quickResume:{en:"Quick résumé",zh:"简历速览",fr:"CV express"},resume:{en:"Résumé",zh:"简历",fr:"CV"},whoIAm:{en:"Who I am",zh:"自我介绍",fr:"Qui je suis"},aboutMe:{en:"About me",zh:"关于我",fr:"À propos de moi"},skills:{en:"Skills",zh:"技能",fr:"Compétences"},skillsTitle:{en:"Skills",zh:"专业技能",fr:"Compétences"},projects:{en:"Projects",zh:"项目",fr:"Projets"},projectsTitle:{en:"Projects",zh:"项目经历",fr:"Projets"},experience:{en:"Experience",zh:"经历",fr:"Expérience"},experienceTitle:{en:"Experience",zh:"实践经历",fr:"Expérience"},education:{en:"Education",zh:"教育",fr:"Formation"},educationTitle:{en:"Education",zh:"教育背景",fr:"Formation"},contact:{en:"Contact",zh:"联系",fr:"Contact"},whatsNextEyebrow:{en:"What's next",zh:"下一步",fr:"Et maintenant"},emailMe:{en:"Email me",zh:"发邮件给我",fr:"M’écrire"},scrollCue:{en:"Scroll to tour my desk",zh:"向下滚动，参观我的工位",fr:"Faites défiler pour visiter mon bureau"},skillsNote:{en:"Every skill is a keycap on the keyboard — tap one and it bounces.",zh:"每项技能都是键盘上的一颗键帽，点一下，它就会弹起来。",fr:"Chaque compétence est une touche du clavier : appuyez dessus, elle rebondit."},whatItIs:{en:"What it is",zh:"简介",fr:"Le projet"},whatIDid:{en:"What I did",zh:"我的工作",fr:"Mon rôle"},whatILearned:{en:"What I learned",zh:"收获",fr:"Ce que j’en retiens"},whatsNext:{en:"What’s next",zh:"下一步",fr:"La suite"},playDemoAria:{en:"Play the {name} demo video ({time})",zh:"播放 {name} 的演示视频（{time}）",fr:"Lire la vidéo de démo de {name} ({time})"},moreVideos:{en:"More videos",zh:"更多视频",fr:"Plus de vidéos"},filmsCount:{en:"{n} films · {m} min",zh:"{n} 部 · {m} 分钟",fr:"{n} films · {m} min"},filmsAria:{en:"More videos about {name}: {n} films, {m} minutes",zh:"{name} 的更多视频：{n} 部，共 {m} 分钟",fr:"Plus de vidéos sur {name} : {n} films, {m} minutes"},selectedCourses:{en:"Selected courses",zh:"部分课程成绩",fr:"Sélection de cours"},honors:{en:"Honors & certificates",zh:"荣誉与证书",fr:"Distinctions et certificats"},seeAwardPlaque:{en:"See the award plaque",zh:"查看奖牌",fr:"Voir la plaque"},coffeeChat:{en:"Coffee and a chat?",zh:"一起喝杯咖啡，聊聊？",fr:"Un café pour en discuter ?"},tapToCopy:{en:"Tap to copy",zh:"点击复制",fr:"Copier"},copied:{en:"Copied ✓",zh:"已复制 ✓",fr:"Copié ✓"},holdToCopy:{en:"Press and hold to copy",zh:"长按即可复制",fr:"Appui long pour copier"},printableResume:{en:"Printable résumé",zh:"可打印简历",fr:"CV imprimable"},yourMove:{en:"Your move",zh:"轮到你了",fr:"À vous de jouer"},stampClick:{en:"Click the new badge to stamp it.",zh:"点击新工牌，盖上印章。",fr:"Cliquez sur le nouveau badge pour le tamponner."},stampTap:{en:"Tap the new badge to stamp it.",zh:"轻点新工牌，盖上印章。",fr:"Touchez le nouveau badge pour le tamponner."},stamped:{en:"Stamped",zh:"已盖章",fr:"Tamponné"},makeItOfficial:{en:"Now let's make it official.",zh:"接下来，我们把它正式定下来吧。",fr:"Reste à l’officialiser."},backToFirstBadge:{en:"Back to the first badge ↑",zh:"回到第一张工牌 ↑",fr:"Retour au premier badge ↑"},hintDesktop:{en:"Psst — click, drag or type: the desk plays along ↗",zh:"悄悄说：点一点、拖一拖、敲敲键盘，桌上的东西都会回应你 ↗",fr:"Psst — cliquez, faites glisser ou tapez : le bureau joue le jeu ↗"},hintTouch:{en:"Psst — tap things on the desk ↗",zh:"悄悄说：点点桌上的东西试试 ↗",fr:"Psst — touchez les objets du bureau ↗"},eggCloseClick:{en:"click anywhere to close",zh:"点击任意位置关闭",fr:"cliquez n’importe où pour fermer"},eggCloseTap:{en:"tap anywhere to close",zh:"轻点任意位置关闭",fr:"touchez n’importe où pour fermer"},print:{en:"Print / Save as PDF",zh:"打印 / 存为 PDF",fr:"Imprimer / PDF"},backToDesk:{en:"Back to desk ✕",zh:"回到工位 ✕",fr:"Retour au bureau ✕"},summary:{en:"Summary",zh:"个人简介",fr:"Profil"},keywords:{en:"Keywords",zh:"关键词",fr:"Mots-clés"},demoVideos:{en:"Project demo videos",zh:"项目演示视频",fr:"Vidéos de démo des projets"},videos:{en:"Videos",zh:"视频",fr:"Vidéos"},closePlayer:{en:"Close the demo player",zh:"关闭播放器",fr:"Fermer le lecteur"},demoVideo:{en:"Demo video",zh:"演示视频",fr:"Vidéo de démo"},demoVideoOf:{en:"{name} demo video",zh:"{name} 演示视频",fr:"Vidéo de démo de {name}"},playVideo:{en:"Play the video",zh:"播放视频",fr:"Lire la vidéo"},videoFailed:{en:"This video didn’t load.",zh:"视频没能加载出来。",fr:"La vidéo n’a pas pu se charger."},openFile:{en:"Open the file ↗",zh:"直接打开文件 ↗",fr:"Ouvrir le fichier ↗"},videosInEnglish:{en:"",zh:"视频为英文",fr:"Vidéos en anglais"},awardPhoto:{en:"Award photo",zh:"奖牌照片",fr:"Photo de la distinction"},closePhoto:{en:"Close the photo",zh:"关闭照片",fr:"Fermer la photo"},tipBadgeFlip:{en:"Click to flip",zh:"点击翻面",fr:"Cliquer pour retourner"},tipBadgeStamp:{en:"Click to stamp it",zh:"点击盖章",fr:"Cliquer pour tamponner"},tipBadgeSwing:{en:"Click to flip · drag to swing",zh:"点击翻面 · 拖动摇晃",fr:"Cliquer pour retourner · glisser pour balancer"},tipRetype:{en:"Click to retype",zh:"点一下，重新敲一遍",fr:"Cliquer pour retaper"},tipLightOff:{en:"Light off",zh:"关灯",fr:"Éteindre la lampe"},tipLightOn:{en:"Light on",zh:"开灯",fr:"Allumer la lampe"},tipNextRole:{en:"Flip to the next role",zh:"翻到下一段经历",fr:"Passer à l’expérience suivante"},tipPlayDemo:{en:"{name} — play demo",zh:"{name}：播放演示",fr:"{name} — lire la démo"},tipOpen:{en:"{name} — open",zh:"{name}：查看",fr:"{name} — ouvrir"},tipDragScroll:{en:"Drag to scroll",zh:"拖动可滚动",fr:"Glisser pour faire défiler"},tipTossCap:{en:"Toss the cap",zh:"抛起学士帽",fr:"Lancer le chapeau de diplômé"},tipSeeAward:{en:"{name} · see the award",zh:"{name} · 查看奖牌",fr:"{name} · voir la distinction"},tipSip:{en:"Take a sip",zh:"喝一口",fr:"Boire une gorgée"},tipRefill:{en:"Empty — click to refill",zh:"喝完了，点击续杯",fr:"Vide — cliquer pour remplir"},tipBuzz:{en:"Buzz",zh:"震一下",fr:"Faire vibrer"},tipCroissant:{en:"Croissant — my favorite",zh:"可颂，我的最爱",fr:"Croissant — mon péché mignon"},tipCroissantHmm:{en:"Hmm, what’s this?",zh:"咦，这是什么？",fr:"Tiens, qu’est-ce que c’est ?"},tipChair:{en:"Click or drag to spin",zh:"点击或拖动，转一转",fr:"Cliquer ou glisser pour faire tourner"},tipCrab:{en:"Say hi to Claude",zh:"跟 Claude 打个招呼",fr:"Dire bonjour à Claude"},workPass:{en:"WORK PASS",zh:"工作证",fr:"BADGE COLLABORATEUR"},newHirePass:{en:"NEW HIRE · WORK PASS",zh:"新员工 · 工作证",fr:"NOUVELLE RECRUE · BADGE"},getInTouch:{en:"Get in touch",zh:"联系我",fr:"Me contacter"},contactCaps:{en:"CONTACT",zh:"联系方式",fr:"CONTACT"},qrPlaceholder:{en:"QR placeholder · tap the badge to flip back",zh:"二维码仅为示意 · 点击工牌翻回正面",fr:"QR code fictif · touchez le badge pour le retourner"},roleOf:{en:"Role {i} of {n}",zh:"经历 {i} / {n}",fr:"Expérience {i} sur {n}"},projectCount:{en:({n})=>`${n} project${n===1?"":"s"}`,zh:({n})=>`${n} 个项目`,fr:({n})=>`${n} projet${n>1?"s":""}`},moreAbove:{en:"↑ {n} above",zh:"↑ 上面还有 {n} 个",fr:"↑ {n} de plus au-dessus"},moreBelow:{en:"↓ {n} more",zh:"↓ 下面还有 {n} 个",fr:"↓ {n} de plus"},screenDragOpen:{en:"drag to scroll · click to open",zh:"拖动滚动 · 点击查看",fr:"glisser pour défiler · cliquer pour ouvrir"},screenOpen:{en:"click to open",zh:"点击查看",fr:"cliquer pour ouvrir"},screenDragPlay:{en:"drag to scroll · click to play",zh:"拖动滚动 · 点击播放",fr:"glisser pour défiler · cliquer pour lire"},screenPlay:{en:"click to play",zh:"点击播放",fr:"cliquer pour lire"},honorsBook:{en:"Honors & Awards",zh:"荣誉奖项",fr:"Distinctions"},itemCount:{en:({n})=>`${n} item${n===1?"":"s"}`,zh:({n})=>`共 ${n} 项`,fr:({n})=>`${n} au total`},award:{en:"Award",zh:"奖项",fr:"Distinction"},mugCoffee:{en:"Coffee?",zh:"来杯咖啡？",fr:"Un café ?"},mugChat:{en:"LET'S CHAT",zh:"聊聊吧",fr:"DISCUTONS"}};function oe(n,e){const t=fu[n];if(!t)return console.warn(`[i18n] 没有这个键：${n}`),n;const i=Zr(),s=t[i],r=s===void 0?t.en:s;let o=typeof r=="function"?r(e||{}):e?r.replace(/\{(\w+)\}/g,(a,l)=>e[l]??""):r;return i==="fr"&&s!==void 0&&(o=Hc(o)),o}const Qr=()=>({en:[":"," "],zh:["：",""],fr:[" :"," "]})[Zr()],bs=new Map,_e={on(n,e){return bs.has(n)||bs.set(n,new Set),bs.get(n).add(e),()=>bs.get(n).delete(e)},emit(n,e){const t=bs.get(n);t&&t.forEach(i=>i(e))}},qc="desk-resume:lang",Gr={en:"en",zh:"zh-CN",fr:"fr"},Xc={en:"English",zh:"中文",fr:"Français"},pu={en:"EN",zh:"中文",fr:"FR"},mu=()=>{const n=new URLSearchParams(location.search).get("lang");return ps.includes(n)?n:null},gu=()=>{try{const n=localStorage.getItem(qc);return ps.includes(n)?n:null}catch{return null}};function $c(n){cu(n),hu(),document.documentElement.lang=Gr[n]}$c(mu()||gu()||"en");function vu(n){const e=new URL(location.href);n==="en"?e.searchParams.delete("lang"):e.searchParams.set("lang",n),history.replaceState(history.state,"",e.pathname+e.search+e.hash)}function _u(n){if(!(!ps.includes(n)||n===Zr())){$c(n);try{localStorage.setItem(qc,n)}catch{}vu(n),_e.emit("lang",n),jc()}}const xu='<svg class="lang-globe" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3z" /></svg>';let yu=0;function Yc(){const n=`lang-menu-${++yu}`,e=ps.map(i=>`<li><a href="?lang=${i}" hreflang="${Gr[i]}" lang="${Gr[i]}" data-set-lang="${i}">${Xc[i]}</a></li>`).join("");return`<div class="lang" data-lang>
        <button type="button" class="lang-btn" aria-expanded="false" aria-controls="${n}">${xu}<span class="lang-code"></span></button>
        <ul class="lang-menu" id="${n}" hidden>${e}</ul>
      </div>`}function jc(n=document){const e=Zr();n.querySelectorAll("[data-lang]").forEach(t=>{const i=t.querySelector(".lang-btn"),s=i.querySelector(".lang-code");s.textContent=pu[e],s.lang=Gr[e];const[r,o]=Qr();i.setAttribute("aria-label",`${oe("language")}${r}${o}${Xc[e]}`),i.title=oe("language"),t.querySelectorAll("[data-set-lang]").forEach(a=>{a.dataset.setLang===e?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current")})})}const sr=n=>n.querySelector(".lang-btn").getAttribute("aria-expanded")==="true";function Qi(n,e,{focus:t}={}){const i=n.querySelector(".lang-btn"),s=n.querySelector(".lang-menu");i.setAttribute("aria-expanded",String(e)),s.hidden=!e,n.classList.toggle("open",e),e&&Mu(n,s),e&&t&&(s.querySelector('[aria-current="true"]')||s.querySelector("a")).focus({preventScroll:!0})}function Mu(n,e){e.style.right="",e.style.transformOrigin="";const t=n.getBoundingClientRect(),i=e.offsetWidth,s=t.right-i,r=Math.max(8,Math.min(s,window.innerWidth-8-i));Math.abs(r-s)<.5||(e.style.right=`${s-r}px`,e.style.transformOrigin=`${t.left+t.width/2-r}px -8px`)}const ll=n=>document.querySelectorAll("[data-lang].open").forEach(e=>e!==n&&Qi(e,!1));let cl=!1;function Su(){jc(),!cl&&(cl=!0,document.addEventListener("click",n=>{const e=n.target.closest(".lang-btn");if(e){const i=e.closest("[data-lang]");ll(i),Qi(i,!sr(i));return}const t=n.target.closest("[data-set-lang]");if(t){if(n.button||n.metaKey||n.ctrlKey||n.shiftKey||n.altKey)return;n.preventDefault();const i=t.closest("[data-lang]");Qi(i,!1),_u(t.dataset.setLang),i.querySelector(".lang-btn").focus({preventScroll:!0});return}n.target.closest("[data-lang]")||ll()}),document.addEventListener("keydown",n=>{const e=n.target.closest&&n.target.closest("[data-lang]");if(!e)return;const t=[...e.querySelectorAll("[data-set-lang]")],i=t.indexOf(document.activeElement);if(n.key==="Escape"&&sr(e))n.preventDefault(),n.stopPropagation(),Qi(e,!1),e.querySelector(".lang-btn").focus({preventScroll:!0});else if(n.key==="ArrowDown"||n.key==="ArrowUp"){if(n.preventDefault(),!sr(e))return Qi(e,!0,{focus:!0});const s=n.key==="ArrowDown"?1:-1;t[(i+s+t.length)%t.length].focus({preventScroll:!0})}},!0),document.addEventListener("focusout",n=>{const e=n.target.closest&&n.target.closest("[data-lang]");e&&sr(e)&&n.relatedTarget&&!e.contains(n.relatedTarget)&&Qi(e,!1)}))}const Jc="desk-resume:sound";let js=!0;try{js=localStorage.getItem(Jc)!=="0"}catch{}function bu(n,e){const t=n.createBuffer(1,n.sampleRate,n.sampleRate),i=t.getChannelData(0);for(let r=0;r<i.length;r++)i[r]=Math.random()*2-1;const s=(r,o,a,l,c)=>{r.gain.setValueAtTime(1e-4,o),r.gain.exponentialRampToValueAtTime(Math.max(2e-4,c),o+a),r.gain.exponentialRampToValueAtTime(1e-4,o+a+l)};return{tone(r,{f0:o,f1:a=o,dur:l=.1,peak:c=.2,type:h="sine",attack:u=.004,lp:f=0}){const p=n.createOscillator(),g=n.createGain();p.type=h,p.frequency.setValueAtTime(o,r),a!==o&&p.frequency.exponentialRampToValueAtTime(a,r+u+l),s(g,r,u,l,c);let x=p;if(f){const m=n.createBiquadFilter();m.type="lowpass",m.frequency.value=f,p.connect(m),x=m}x.connect(g),g.connect(e),p.start(r),p.stop(r+u+l+.03)},noise(r,{f0:o,f1:a=o,dur:l=.1,peak:c=.1,filter:h="bandpass",q:u=1,attack:f=.004}){const p=n.createBufferSource();p.buffer=t,p.loop=!0;const g=n.createBiquadFilter();g.type=h,g.Q.value=u,g.frequency.setValueAtTime(o,r),a!==o&&g.frequency.exponentialRampToValueAtTime(a,r+f+l);const x=n.createGain();s(x,r,f,l,c),p.connect(g),g.connect(x),x.connect(e),p.start(r,Math.random()*.9),p.stop(r+f+l+.03)}}}const Eu={tick:(n,e,t)=>{n.noise(e,{f0:3e3,q:1.6,dur:.022,peak:.3*t}),n.tone(e,{f0:1750,f1:1250,dur:.03,peak:.045*t})},pop:(n,e,t,i)=>{n.tone(e,{f0:440*i,f1:150*i,dur:.12,peak:.24*t}),n.noise(e,{f0:2400,dur:.014,peak:.045*t})},key:(n,e,t,i)=>{n.noise(e,{f0:2600*i,q:1.4,dur:.03,peak:.2*t}),n.tone(e,{type:"triangle",f0:200*i,f1:105*i,dur:.05,peak:.17*t})},type:(n,e,t,i)=>{n.noise(e,{f0:3200*i,q:1.2,dur:.02,peak:.17*t})},page:(n,e,t)=>{n.noise(e,{f0:900,f1:3400,q:.8,dur:.17,attack:.02,peak:.43*t})},whoosh:(n,e,t,i)=>{n.noise(e,{f0:280*i,f1:1500*i,q:.7,dur:.34,attack:.12,peak:.45*t})},flip:(n,e,t,i)=>{n.noise(e,{f0:2600,f1:4200,q:.6,dur:.12,attack:.03,peak:.2*t}),n.tone(e+.05,{f0:720*i,f1:1040*i,dur:.06,peak:.09*t})},stamp:(n,e,t)=>{n.tone(e,{f0:125,f1:46,dur:.24,peak:.5*t}),n.noise(e,{filter:"lowpass",f0:1100,dur:.05,peak:.22*t})},thud:(n,e,t,i)=>{n.tone(e,{f0:150*i,f1:68*i,dur:.15,peak:.3*t})},ding:(n,e,t)=>{n.tone(e,{f0:1568,dur:.75,peak:.13*t}),n.tone(e,{f0:2349,dur:.5,peak:.06*t}),n.tone(e,{f0:3136,dur:.3,peak:.03*t})},switch:(n,e,t)=>{n.noise(e,{f0:2800,q:2,dur:.018,peak:.34*t}),n.noise(e+.07,{f0:1900,q:2,dur:.022,peak:.26*t})},buzz:(n,e,t)=>{for(const i of[0,.19])n.tone(e+i,{type:"sawtooth",f0:152,dur:.12,attack:.012,peak:.2*t,lp:800})},sip:(n,e,t,i)=>{n.tone(e,{f0:340*i,f1:205*i,dur:.09,peak:.19*t}),n.tone(e+.11,{f0:300*i,f1:180*i,dur:.09,peak:.16*t})},pour:(n,e,t)=>{n.noise(e,{f0:520,f1:1700,q:.9,dur:.5,attack:.1,peak:.21*t}),n.tone(e,{f0:230,f1:540,dur:.5,attack:.08,peak:.12*t})},rustle:(n,e,t)=>{n.noise(e,{f0:5200,q:.5,dur:.2,attack:.04,peak:.14*t})},sparkle:(n,e,t)=>{[2093,2637,3136].forEach((i,s)=>n.tone(e+s*.055,{f0:i,dur:.22,peak:.1*t}))},tada:(n,e,t)=>{[523.25,659.25,783.99,1046.5].forEach((i,s)=>n.tone(e+s*.075,{type:"triangle",f0:i,dur:.3,peak:.13*t})),[523.25,659.25,783.99].forEach(i=>n.tone(e+.3,{f0:i*2,dur:.7,attack:.02,peak:.04*t})),n.noise(e+.28,{filter:"highpass",f0:6e3,dur:.5,attack:.05,peak:.025*t})}},wu={key:.02,type:.045,tick:.03,pop:.04,whoosh:.28,page:.12,buzz:.5};let sn=null,Zc=null;const hl={};function Kc(){if(!js)return;if(sn){sn.state==="suspended"&&sn.resume().catch(()=>{});return}const n=window.AudioContext||window.webkitAudioContext;if(!n)return;sn=new n;const e=sn.createGain();e.gain.value=.6;const t=sn.createDynamicsCompressor();e.connect(t),t.connect(sn.destination),Zc=bu(sn,e)}["pointerdown","pointerup","touchend","click","keydown"].forEach(n=>window.addEventListener(n,Kc,{capture:!0,passive:!0}));function Vt(n,{vol:e=1,delay:t=0}={}){if(!js||!n||!sn||document.hidden)return;const i=()=>{const s=Eu[n];if(!s)return;const r=sn.currentTime;r-(hl[n]??-9)<(wu[n]??.03)||(hl[n]=r,s(Zc,r+.004+t,e,1+(Math.random()*2-1)*.1))};sn.state==="running"?i():sn.resume().then(i).catch(()=>{})}const Pr=()=>js;function Tu(n){js=n;try{localStorage.setItem(Jc,n?"1":"0")}catch{}n&&Kc(),_e.emit("sound",n)}const Au={duration:37.63,rev:"2ade35bb"},Cu={duration:32.83,rev:"663a34d1"},Ru={duration:71.4,rev:"7b1cd89e"},Pu={"podcast-tutor":{duration:38.83,rev:"69794313"},holdem:Au,echo:Cu,luna:Ru},Lu={"pt-promo":{duration:105.64,rev:"6e93ced0"},"pt-demo":{duration:206.4,rev:"ae74cdf9"},"pt-distributed":{duration:191,rev:"f1b5a2a7"},"pt-agents":{duration:171,rev:"e40b5b08"}},Iu="./media/demos/",Du=n=>{const e=Math.round(n);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`},Qc=n=>th(Iu,Pu,n&&n.demo),eh=n=>th("./media/films/",Lu,n);function th(n,e,t){const i=t?e[t]:null;if(!i)return null;const s=n,r=o=>`${s}${t}${o}?v=${i.rev}`;return{slug:t,duration:i.duration,time:Du(i.duration),hd:r(".mp4"),sd:r("-720.mp4"),thumb:r("-thumb.jpg"),poster:r("-poster.jpg"),file:`${s}${t}.mp4`}}const Uu=""+new URL("award-trae-Dl8JLlsc.jpg",import.meta.url).href,Nu=""+new URL("award-trae-thumb-DSEZqZqM.jpg",import.meta.url).href,zu={trae:{full:Uu,thumb:Nu,w:963,h:1400}},nh=n=>n&&zu[n]||null,J=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Fu=n=>String(n+1).padStart(2,"0"),oi=(n,e)=>`<p class="eyebrow"><b>${Fu(n)}</b><span>${J(ei[n].prop)}</span><em>${J(e)}</em></p>`,Wr=(n=[],e="keys")=>{if(!n.length)return"";const[t,i]=Qr();return`<ul class="${e}">${n.map(s=>`<li><b>${J(s.k)}${t}</b>${i}${J(s.v)}</li>`).join("")}</ul>`},ih=n=>`<ul class="tags">${n.map(e=>`<li>${J(e)}</li>`).join("")}</ul>`,sh=n=>[{k:oe("whatItIs"),v:n.what},{k:oe("whatIDid"),v:n.did},{k:oe("whatILearned"),v:n.learned},{k:oe("whatsNext"),v:n.next}].filter(e=>e.v),Ou=(n,e)=>{const t=Qc(n);return t?`<a class="demo" href="${J(t.file)}" data-demo="${e}" aria-label="${J(oe("playDemoAria",{name:n.name,time:t.time}))}">
          <img src="${J(t.thumb)}" alt="" width="320" height="180" loading="lazy" decoding="async" />
          <span class="demo-play" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14"><path d="M8 5.2v13.6L19.5 12z" fill="currentColor" /></svg></span>
          <span class="demo-time" aria-hidden="true">${J(t.time)}</span>
        </a>`:""},ku=n=>n.courses&&n.courses.length?`<h4 class="courses-h">${J(oe("selectedCourses"))}</h4>
        <ul class="courses">${n.courses.map(e=>`<li><b>${J(e.grade)}<i>/${J(n.gradeMax)}</i></b><span>${J(e.name)}</span></li>`).join("")}</ul>`:"",rh=(n,e)=>`<a href="${J(n)}" target="_blank" rel="noopener">${e} <span aria-hidden="true">↗</span></a>`,oh=(n,e="")=>`<dl class="facts ${e}">${n.map(t=>`<div><dt>${J(t.k)}</dt><dd>${J(t.v)}</dd></div>`).join("")}</dl>`,Bu=`
      <svg class="brand-badge" viewBox="0 -2 24 34" width="24" height="34" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="bb-strap" x1="0" y1="0" x2="0" y2="1"><stop class="bb-s0" offset="0" /><stop class="bb-s1" offset=".6" /></linearGradient>
          <linearGradient id="bb-strap-back" x1="0" y1="0" x2="0" y2="1"><stop class="bb-s0 bb-dim" offset="0" /><stop class="bb-s1 bb-dim" offset=".6" /></linearGradient>
          <linearGradient id="bb-band" x1="0" y1="0" x2="0" y2="1"><stop class="bb-b0" offset="0" /><stop class="bb-b1" offset="1" /></linearGradient>
          <linearGradient id="bb-paper" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="#fff" /><stop offset="1" stop-color="#eef1f6" /></linearGradient>
          <linearGradient id="bb-metal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f4f6f9" /><stop offset="1" stop-color="#a9b2bf" /></linearGradient>
          <clipPath id="bb-card"><rect x="2.5" y="6.5" width="19" height="25" rx="4.5" /></clipPath>
          <clipPath id="bb-face"><circle cx="12" cy="17.1" r="3.75" /></clipPath>
        </defs>
        <path d="M16.5-2h-2.7l-2.1 6h1.4z" fill="url(#bb-strap-back)" />
        <path d="M7.5-2h2.7l2.1 6h-1.4z" fill="url(#bb-strap)" />
        <rect x="2.5" y="6.5" width="19" height="25" rx="4.5" fill="url(#bb-paper)" />
        <rect x="2.5" y="6.5" width="19" height="8.5" fill="url(#bb-band)" clip-path="url(#bb-card)" />
        <rect class="bb-edge" x="2.5" y="6.5" width="19" height="25" rx="4.5" />
        <rect class="bb-slot" x="8.75" y="8.6" width="6.5" height="1.7" rx=".85" />
        <rect class="bb-clip" x="10.25" y="3.25" width="3.5" height="6.5" rx="1.25" fill="url(#bb-metal)" />
        <circle cx="12" cy="17.1" r="4.75" fill="#fff" />
        <circle class="bb-face" cx="12" cy="17.1" r="3.75" />
        <g class="bb-person" clip-path="url(#bb-face)"><circle cx="12" cy="16.1" r="1.45" /><ellipse cx="12" cy="21.1" rx="3" ry="2.4" /></g>
        <rect class="bb-name" x="7.25" y="23.6" width="9.5" height="1.9" rx=".95" />
        <rect class="bb-title" x="9" y="26.9" width="6" height="1.3" rx=".65" />
      </svg>`;function Hu(){const n=ei.map((e,t)=>e.nav&&t>0?`<a href="#${e.id}" data-nav="${t}">${J(e.nav)}</a>`:"").join("");return`
    <a class="brand" href="#hero" aria-label="${J(oe("backToTop"))}">
${Bu}
      <span class="brand-name">${J(xe.name)}</span>
    </a>
    <nav class="links" aria-label="${J(oe("chaptersNav"))}">${n}</nav>
    <div class="top-actions">
      ${Yc()}
      <button class="snd" type="button" data-sound aria-pressed="true" aria-label="Sound effects">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M4 9.5h3l4.5-4v13L7 14.5H4z" fill="currentColor" stroke-width="1.6" />
          <path class="snd-on" d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.6a8 8 0 0 1 0 10.8" />
          <path class="snd-off" d="M16 9.5l5 5M21 9.5l-5 5" />
        </svg>
      </button>
      <button class="btn btn-ink btn-sm" type="button" data-open-sheet>${J(oe("quickResume"))}</button>
    </div>`}function Vu(){return`
    ${oi(0,oe("whoIAm"))}
    <p class="status"><i></i>${J(xe.status)}</p>
    <h1>${J(xe.name)}</h1>
    <p class="role">${J(xe.title)}</p>
    <p class="lead">${J(xe.tagline)}</p>
    ${oh(xe.facts)}
    <div class="actions">
      <button class="btn btn-ink" type="button" data-open-sheet>${J(oe("quickResume"))}</button>
      <a class="btn btn-ghost" href="mailto:${J(xe.contact.email)}">${J(oe("emailMe"))}</a>
    </div>
    <p class="scroll-cue">${J(oe("scrollCue"))} <span aria-hidden="true">↓</span></p>`}function Gu(){return`
    ${oi(1,oe("aboutMe"))}
    <h2>${J(xe.about.lead)}</h2>
    ${xe.about.intro?`<p>${J(xe.about.intro)}</p>`:""}
    ${xe.about.pointsLead?`<p>${J(xe.about.pointsLead)}</p>`:""}
    ${Wr(xe.about.points)}
    <dl class="now">${xe.about.now.map(n=>`<div><dt>${J(n.k)}</dt><dd>${J(n.v)}</dd></div>`).join("")}</dl>`}function Wu(){let n=0;const e=xe.skills.map(t=>`
      <div class="skill-group tone-${t.tone}">
        <h3>${J(t.group)}</h3>
        <ul class="chips">${t.items.map(i=>`<li><button type="button" class="chip" data-skill="${n++}">${J(i.name)}</button></li>`).join("")}</ul>
      </div>`).join("");return`
    ${oi(2,oe("skills"))}
    <h2>${J(oe("skillsTitle"))}</h2>
    <p class="muted">${J(oe("skillsNote"))}</p>
    ${e}`}function qu(){return`
    ${oi(4,oe("experience"))}
    <h2>${J(oe("experienceTitle"))}</h2>
    <ol class="timeline">${xe.experience.map((n,e)=>`
      <li class="job" data-job="${e}">
        <div class="row-head"><h3>${n.link?rh(n.link,J(n.company)):J(n.company)}</h3><span class="period">${J(n.period)}</span></div>
        <p class="sub">${J([n.role,n.place].filter(Boolean).join(" · "))}</p>
        <ul class="points">${n.points.map(t=>`<li>${J(t)}</li>`).join("")}</ul>
        ${ih(n.stack)}
      </li>`).join("")}</ol>`}function Xu(){return`
    ${oi(3,oe("projects"))}
    <h2>${J(oe("projectsTitle"))}</h2>
    <ol class="projects">${xe.projects.map((n,e)=>{const t=Ou(n,e);return`
      <li class="project${t?" has-demo":""}" data-project="${e}"${n.color?` style="--note-c:${J(n.color)}"`:""}>
        <div class="phead">
          <div class="pmeta">
            <div class="row-head"><h3>${J(n.name)}</h3>${n.period?`<span class="period">${J(n.period)}</span>`:""}</div>
            <p class="ptag"><span class="pill">${J(n.tag)}</span></p>
          </div>
          ${t}
        </div>
        ${Wr(sh(n))}
        ${ih(n.keywords)}
        ${n.links&&n.links.length?`<p class="plinks">${n.links.map(i=>rh(i.href,J(i.label))).join("")}</p>`:""}
        ${$u(n,e)}
      </li>`}).join("")}</ol>`}function $u(n,e){const t=(n.films||[]).map(r=>eh(r.slug)).filter(Boolean);if(!t.length)return"";const i=t.reduce((r,o)=>r+o.duration,0),s={name:n.name,n:t.length,m:Math.round(i/60)};return`<a class="films" href="${J(t[0].file)}" data-films="${e}" aria-label="${J(oe("filmsAria",s))}">
          <span class="films-thumbs" aria-hidden="true">${t.map(r=>`<img src="${J(r.thumb)}" alt="" width="320" height="180" loading="lazy" decoding="async" />`).join("")}</span>
          <span class="films-text"><b>${J(oe("moreVideos"))}</b><small>${J(oe("filmsCount",s))}</small></span>
          <span class="films-go" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14"><path d="M8 5.2v13.6L19.5 12z" fill="currentColor" /></svg></span>
        </a>`}function Yu(n,e){const t=nh(n.photo);return t?`<a class="award-photo" href="${J(t.full)}" target="_blank" rel="noopener" data-photo="${e}" aria-label="${J(oe("seeAwardPlaque"))}"><img src="${J(t.thumb)}" alt="" width="44" height="64" loading="lazy" decoding="async" /></a>`:""}function ju(){return`
    ${oi(5,oe("education"))}
    <h2>${J(oe("educationTitle"))}</h2>
    <ul class="edu">${xe.education.map(n=>`
      <li>
        <div class="row-head"><h3>${J(n.school)}</h3><span class="period">${J(n.period)}</span></div>
        <p class="sub">${J(n.degree)}</p>
        <p>${J(n.note)}</p>
        ${ku(n)}
      </li>`).join("")}</ul>
    <h2 class="h-sub">${J(oe("honors"))}</h2>
    <ul class="awards">${xe.awards.map((n,e)=>`<li><span>${J(n.name)}</span><em>${J(n.year)}</em>${Yu(n,e)}</li>`).join("")}</ul>`}function Ju(){const n=xe.contact,e=t=>{const i=`<span>${J(t.label)}</span><b>${J(t.value)}</b>`;return t.href?`<li><a href="${J(t.href)}"${/^https?:/.test(t.href)?' target="_blank" rel="noopener"':""}>${i}</a></li>`:t.copy?`<li><button type="button" data-copy="${J(t.value)}">${i}<em>${J(oe("tapToCopy"))}</em></button></li>`:`<li><div class="plain">${i}</div></li>`};return`
    ${oi(6,oe("contact"))}
    <h2>${J(oe("coffeeChat"))}</h2>
    <p>${J(n.note)}</p>
    <ul class="contacts">${Kr({withResume:!0}).map(e).join("")}</ul>
    <div class="actions">
      <a class="btn btn-ink" href="mailto:${J(n.email)}">${J(oe("emailMe"))}</a>
      <button class="btn btn-ghost" type="button" data-open-sheet>${J(oe("printableResume"))}</button>
    </div>`}function Zu(){const n=window.matchMedia("(hover: none)").matches?"stampTap":"stampClick";return`
    ${oi(7,oe("whatsNextEyebrow"))}
    <h2>${J(xe.next.title)}</h2>
    <p>${J(xe.next.text)}</p>
    <p class="stamp-cta" data-stamp><b>${J(oe("yourMove"))}</b><span>${J(oe(n))}</span></p>
    ${oh(xe.next.facts,"facts-3")}
    <div class="actions">
      <a class="btn btn-ink" href="mailto:${J(xe.contact.email)}">${J(oe("emailMe"))}</a>
      <button class="btn btn-ghost" type="button" data-open-sheet>${J(oe("quickResume"))}</button>
    </div>
    <p class="back"><a href="#hero">${J(oe("backToFirstBadge"))}</a></p>`}const ul={hero:Vu,about:Gu,skills:Wu,experience:qu,projects:Xu,education:ju,contact:Ju,next:Zu};let dl=!1;function ah(){if(document.title=`${xe.name} · ${xe.title} · ${oe("resume")}`,document.getElementById("opening").innerHTML=`<span>${J(oe("resume"))}</span><strong>${J(xe.name)}</strong><em>${J(xe.title)}</em>`,!dl){dl=!0,document.getElementById("topbar").innerHTML=Hu(),document.getElementById("story").innerHTML=ei.map((e,t)=>`
    <section class="chapter obj-${e.side}" id="${e.id}" data-chapter="${t}" aria-label="${J(e.nav||e.prop)}">
      <div class="card card-${e.id}">${ul[e.id]()}</div>
    </section>`).join("");return}const n=document.getElementById("topbar");n.querySelector(".brand").setAttribute("aria-label",oe("backToTop")),n.querySelector(".links").setAttribute("aria-label",oe("chaptersNav")),n.querySelectorAll("[data-nav]").forEach(e=>e.textContent=ei[Number(e.dataset.nav)].nav),n.querySelector("[data-open-sheet]").textContent=oe("quickResume"),Ku(()=>document.querySelectorAll("#story .chapter").forEach((e,t)=>{const i=ei[t];e.setAttribute("aria-label",i.nav||i.prop),e.querySelector(".card").innerHTML=ul[i.id]()}))}function Ku(n){const e=[...document.querySelectorAll("#story .chapter")],t=window.scrollY,i=e.findIndex(o=>o.offsetTop+o.offsetHeight>t),s=e[i<0?e.length-1:i],r=s&&s.offsetHeight?(t-s.offsetTop)/s.offsetHeight:0;n(),!(!s||t<=0)&&window.scrollTo({top:s.offsetTop+r*s.offsetHeight,behavior:"instant"})}function lh(n,e,t){const i=()=>{e.forEach(s=>n.classList.toggle(s,!1));for(const s of e){if(!t())return;n.classList.add(s)}};return i(),"ResizeObserver"in window?new ResizeObserver(i).observe(n):window.addEventListener("resize",i),i}let ch=()=>{};const Qu=()=>ch();function ed(){const n=(w,M=document)=>[...M.querySelectorAll(w)];if("IntersectionObserver"in window){const w=new IntersectionObserver(M=>M.forEach(y=>y.target.classList.toggle("in",y.isIntersecting)),{threshold:.08});n(".card").forEach(M=>w.observe(M))}else n(".card").forEach(w=>w.classList.add("in"));const e=n("[data-nav]");_e.on("chapter",w=>{e.forEach(M=>M.classList.toggle("active",Number(M.dataset.nav)===w)),document.documentElement.dataset.chapter=w});let t=[],i=[],s=[];const r=()=>{t=n("[data-skill]"),t.forEach(w=>{const M=Number(w.dataset.skill);w.addEventListener("pointerenter",()=>_e.emit("skill:hover",M)),w.addEventListener("pointerleave",()=>_e.emit("skill:hover",-1)),w.addEventListener("focus",()=>_e.emit("skill:hover",M)),w.addEventListener("blur",()=>_e.emit("skill:hover",-1)),w.addEventListener("click",()=>{_e.emit("skill:poke",M),Mi(w)})}),i=n("[data-project]"),i.forEach(w=>{const M=Number(w.dataset.project);w.addEventListener("pointerenter",()=>_e.emit("project:hover",M)),w.addEventListener("pointerleave",()=>_e.emit("project:hover",-1)),w.addEventListener("click",()=>_e.emit("project:poke",M))}),s=n("[data-job]")};r(),_e.on("key:hover",w=>t.forEach((M,y)=>M.classList.toggle("hot",y===w))),_e.on("key:poke",w=>t[w]&&Mi(t[w])),_e.on("timeline:hover",w=>i.forEach((M,y)=>M.classList.toggle("hot",y===w)));const o=window.matchMedia("(max-width: 860px)"),a=document.getElementById("stage-wrap"),l=()=>a.getBoundingClientRect().bottom,c=w=>o.matches?(l()+window.innerHeight)/2:window.innerHeight*w;_e.on("timeline:poke",w=>{const M=i[w];if(M){if(o.matches){const y=window.scrollY+M.getBoundingClientRect().top-(l()+10);window.scrollTo({top:y,behavior:"smooth"})}else M.scrollIntoView({behavior:"smooth",block:"center"});Mi(M)}});const h=nd(),u=id(),f=td();let p=!1;const g=()=>{const w=document.querySelector("[data-stamp]");return!w||!p?null:(w.classList.add("done"),w.querySelector("b").textContent=oe("stamped"),w.querySelector("span").textContent=oe("makeItOfficial"),w)};_e.on("stamped",()=>{p=!0;const w=g();w&&Mi(w)});let x=-1;const m=()=>{const w=c(.55);let M=0,y=1/0;s.forEach((P,b)=>{const C=P.getBoundingClientRect(),L=Math.abs((C.top+C.bottom)/2-w);L<y&&(y=L,M=b)}),M!==x&&(x=M,s.forEach((P,b)=>P.classList.toggle("active",b===M)),_e.emit("job",M))};let d=-1;const _=()=>{if(!i.length)return;const w=c(.5);let M=0,y=1/0;i.forEach((P,b)=>{const C=P.getBoundingClientRect(),L=w<C.top?C.top-w:w>C.bottom?w-C.bottom:0;L<y&&(y=L,M=b)}),M!==d&&(d=M,_e.emit("project:read",M))},S=document.querySelector("#progress i"),v=document.getElementById("hint");let z=!1;const I=()=>{z||(z=!0,requestAnimationFrame(()=>{z=!1;const w=document.documentElement.scrollHeight-window.innerHeight;S.style.transform=`scaleX(${w>0?Math.min(1,window.scrollY/w):0})`,m(),_(),window.scrollY>40&&v.classList.remove("show")}))};window.addEventListener("scroll",I,{passive:!0}),I();const A=()=>v.textContent=oe(window.matchMedia("(hover: none)").matches?"hintTouch":"hintDesktop");A(),setTimeout(()=>window.scrollY<40&&v.classList.add("show"),2600),setTimeout(()=>v.classList.remove("show"),9e3),_e.on("poke",()=>v.classList.remove("show")),document.addEventListener("click",async w=>{const M=w.target.closest("[data-copy]");if(!M)return;const y=M.querySelector("em");try{await navigator.clipboard.writeText(M.dataset.copy),y&&(y.textContent=oe("copied"))}catch{y&&(y.textContent=oe("holdToCopy"))}Mi(M),setTimeout(()=>y&&(y.textContent=oe("tapToCopy")),1800)}),ch=()=>{r(),g(),s.forEach((w,M)=>w.classList.toggle("active",M===x)),A(),h(),u(),f(),I()}}function td(){const n=document.getElementById("topbar"),e=n.querySelector(".brand-name"),t=n.querySelector(".top-actions");return lh(n,["fit-1","fit-2","fit-3","fit-4"],()=>{if(e&&e.getClientRects().length&&e.scrollWidth>e.offsetWidth+.5)return!0;const i=n.clientWidth-parseFloat(getComputedStyle(n).paddingRight);return t.offsetLeft+t.offsetWidth>i+.5})}function nd(){const n=document.getElementById("egg");n.innerHTML=`
    <div class="egg-rays" aria-hidden="true"></div>
    <div class="egg-card">
      <p class="egg-kicker"></p>
      <p class="egg-q"></p>
      <div class="egg-hole" aria-hidden="true"></div>
      <p class="egg-a"></p>
      <p class="egg-note"></p>
      <p class="egg-close"></p>
    </div>`;const e=n.querySelector(".egg-hole"),t=n.querySelector(".egg-note"),i=()=>{const u=xe.egg;n.querySelector(".egg-kicker").textContent=u.kicker,n.querySelector(".egg-q").textContent=u.question,n.querySelector(".egg-a").textContent=u.answer,n.querySelector(".egg-close").textContent=oe(window.matchMedia("(hover: none)").matches?"eggCloseTap":"eggCloseClick")};i();const s=document.getElementById("stage"),r=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let o=0,a=0,l=0;const c=()=>{for(let u=0;u<24;u++){const f=document.createElement("span");f.className="egg-rain",f.textContent="🥐";const p=Math.random;f.style.cssText=`--x:${p()*100}%;--s:${22+p()*36}px;--d:${2.4+p()*2.2}s;--w:${p()*1.8}s;--r:${(p()-.5)*900}deg`,n.appendChild(f)}},h=()=>{n.classList.contains("show")&&(clearTimeout(o),n.classList.remove("show"),document.documentElement.classList.remove("egg-open"),_e.emit("egg:close"),setTimeout(()=>{n.classList.contains("show")||(n.hidden=!0,n.querySelectorAll(".egg-rain").forEach(u=>u.remove()))},450))};return _e.on("egg:open",()=>{const u=xe.egg.notes;t.textContent=u[a++%u.length],n.querySelectorAll(".egg-rain").forEach(m=>m.remove()),n.hidden=!1;const f=e.getBoundingClientRect(),p=f.left+f.width/2,g=f.top+f.height/2;n.style.setProperty("--hx",`${p}px`),n.style.setProperty("--hy",`${g}px`);const x=s.getBoundingClientRect();x.width&&x.height&&_e.emit("egg:target",{x:(p-x.left)/x.width*2-1,y:1-(g-x.top)/x.height*2}),n.classList.remove("show"),n.offsetWidth,n.classList.add("show"),document.documentElement.classList.add("egg-open"),r||c(),Vt("tada",{delay:.85}),l=window.scrollY,clearTimeout(o),o=setTimeout(h,6e3)}),n.addEventListener("click",h),document.addEventListener("keydown",u=>u.key==="Escape"&&h()),window.addEventListener("scroll",()=>Math.abs(window.scrollY-l)>140&&h(),{passive:!0}),i}function id(){const n=document.querySelector("[data-sound]"),e=t=>{n.setAttribute("aria-pressed",String(t)),n.setAttribute("aria-label",oe(t?"soundOn":"soundOff")),n.title=oe(t?"soundOnTitle":"soundOffTitle")};return e(Pr()),n.addEventListener("click",()=>{const t=!Pr();Tu(t),e(t),t&&Vt("pop"),Mi(n)}),document.addEventListener("click",t=>{const i=t.target.closest("[data-skill], [data-photo], .project, .btn, [data-nav], .brand, [data-copy], .plinks a, .contacts a, .back a, .card h3 a");i&&Vt(i.matches("[data-skill]")?"key":"tick")}),_e.on("sheet",()=>Vt("page",{vol:.7})),()=>e(Pr())}function Mi(n){n.classList.remove("pop"),n.offsetWidth,n.classList.add("pop")}function sd(){return`
  <div class="sheet-bar">
    <strong>${J(oe("quickResume"))}</strong>
    <div class="sheet-actions">
      ${Yc()}
      <button class="btn btn-ghost btn-sm" type="button" data-print>${J(oe("print"))}</button>
      <button class="btn btn-ink btn-sm" type="button" data-close-sheet>${J(oe("backToDesk"))}</button>
    </div>
  </div>`}function fl(){const n=i=>i.replace(/^https?:\/\//,"").replace(/\/$/,""),[e,t]=Qr();return`
  <article class="paper" tabindex="-1">
    <header class="paper-head">
      <div>
        <h1>${J(xe.name)}</h1>
        <p class="paper-role">${J(xe.title)} · ${J(xe.status)}</p>
      </div>
      <ul class="paper-contact">${du().map(i=>`<li><span>${J(i.label)}</span>${i.href?`<a href="${J(i.href)}">${J(i.value)}</a>`:J(i.value)}</li>`).join("")}</ul>
    </header>

    <ul class="paper-facts">${xe.facts.map(i=>`<li><span>${J(i.k)}</span><b>${J(i.print||i.v)}</b></li>`).join("")}</ul>

    <section>
      <h2>${J(oe("summary"))}</h2>
      <p>${J(xe.tagline)}${/[。！？]$/.test(xe.tagline)?"":" "}${J(xe.about.lead)}</p>
      ${Wr(xe.about.points,"paper-keys")}
    </section>

    <section>
      <h2>${J(oe("skillsTitle"))}</h2>
      <dl class="paper-skills">${xe.skills.map(i=>`<div><dt>${J(i.group)}</dt><dd>${i.items.map(s=>J(s.name)).join(" · ")}</dd></div>`).join("")}</dl>
    </section>

    <section>
      <h2>${J(oe("projectsTitle"))}</h2>
      ${xe.projects.map(i=>`
        <div class="paper-item">
          <div class="paper-row"><h3>${J(i.name)} <small>${J(i.tag)}</small></h3>${i.period?`<time>${J(i.period)}</time>`:""}</div>
          ${Wr(sh(i),"paper-keys")}
          <p class="paper-links">${J(oe("keywords"))}${e}${t}${i.keywords.map(J).join(" / ")}${(i.links||[]).map(s=>` · ${J(s.label)}${e}${t}<a href="${J(s.href)}">${J(n(s.href))}</a>`).join("")}</p>
        </div>`).join("")}
    </section>

    <section>
      <h2>${J(oe("experienceTitle"))}</h2>
      ${xe.experience.map(i=>`
        <div class="paper-item">
          <div class="paper-row"><h3>${J(i.company)} <small>${J([i.role,i.place].filter(Boolean).join(" · "))}</small></h3><time>${J(i.period)}</time></div>
          <ul>${i.points.map(s=>`<li>${J(s)}</li>`).join("")}</ul>
        </div>`).join("")}
    </section>

    <section class="paper-cols">
      <div>
        <h2>${J(oe("educationTitle"))}</h2>
        ${xe.education.map(i=>`
          <div class="paper-item">
            <div class="paper-row"><h3>${J(i.school)}</h3><time>${J(i.period)}</time></div>
            <p>${J(i.degree)}</p>
          </div>`).join("")}
      </div>
      
      <div class="paper-honors">
        <h2>${J(oe("honors"))}</h2>
        <ul class="paper-awards">${xe.awards.map(i=>`<li><span>${J(i.name)}</span><time>${J(i.year)}</time></li>`).join("")}</ul>
      </div>
    </section>
  </article>`}function rd(){const n=document.getElementById("sheet");n.innerHTML=sd()+fl(),n.setAttribute("aria-label",oe("quickResume"));let e=null;const t=n.querySelector(".sheet-bar"),i=t.querySelector(".sheet-actions"),s=lh(t,["fit-1","fit-2","fit-3","fit-4"],()=>i.scrollWidth>i.clientWidth+.5||t.scrollWidth>t.clientWidth+.5);_e.on("lang",()=>{n.setAttribute("aria-label",oe("quickResume")),n.querySelector(".sheet-bar strong").textContent=oe("quickResume"),n.querySelector("[data-print]").textContent=oe("print"),n.querySelector("[data-close-sheet]").textContent=oe("backToDesk"),s();const o=n.scrollTop,a=n.querySelector(".paper"),l=document.createElement("div");l.innerHTML=fl(),a.replaceWith(l.firstElementChild),n.scrollTop=o});const r=o=>{o!==!n.hidden&&(n.hidden=!o,document.documentElement.classList.toggle("sheet-open",o),_e.emit("sheet",o),o?(e=document.activeElement,n.scrollTop=0,n.querySelector(".paper").focus({preventScroll:!0}),history.replaceState(null,"","#resume")):(history.replaceState(null,"",location.pathname+location.search),e&&e.focus&&e.focus({preventScroll:!0})))};return document.addEventListener("click",o=>{o.target.closest("[data-open-sheet]")?r(!0):o.target.closest("[data-close-sheet]")?r(!1):o.target.closest("[data-print]")&&window.print()}),document.addEventListener("keydown",o=>{o.defaultPrevented||o.key==="Escape"&&!n.hidden&&r(!1)}),location.hash==="#resume"&&r(!0),{setOpen:r}}const od='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6L19.5 12z" fill="currentColor" /></svg>',ad='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>';function ld(){const n=document.getElementById("theater"),e=b=>{const C=document.querySelector(`.project[data-project="${b}"]`);return C&&getComputedStyle(C).getPropertyValue("--note-c").trim()||"#ffd866"},t={demos:xe.projects.map((b,C)=>({p:b,i:C,d:Qc(b)})).filter(b=>b.d)};xe.projects.forEach((b,C)=>{const L=(b.films||[]).map((V,F)=>({p:b,i:C,film:F,d:eh(V.slug)})).filter(V=>V.d);L.length&&(t[`films-${C}`]=L)});const i=Object.values(t).flat(),s=()=>i.forEach(b=>{const C=b.p=xe.projects[b.i],L=b.film!=null&&C.films[b.film];b.tab=b.name=L?L.title:C.name,b.what=L?L.about:C.what});if(s(),!n||!i.length||typeof n.showModal!="function")return;i.forEach(b=>b.color=e(b.i)),n.setAttribute("aria-label",oe("demoVideos"));const r=t.demos;n.innerHTML=`
    <div class="theater-frame">
      <div class="theater-bar">
        <nav class="theater-tabs" aria-label="${J(oe("videos"))}"></nav>
        <button type="button" class="theater-close" data-close-theater aria-label="${J(oe("closePlayer"))}">${ad}</button>
      </div>
      <div class="theater-screen">
        <video playsinline controls preload="none" aria-label="${J(oe("demoVideo"))}"></video>
        <button type="button" class="theater-start" aria-label="${J(oe("playVideo"))}">${od}</button>
        <p class="theater-fail">${J(oe("videoFailed"))} <a target="_blank" rel="noopener">${J(oe("openFile"))}</a></p>
      </div>
      <div class="theater-cap">
        <p class="theater-what"></p>
        <p class="theater-links"></p>
      </div>
    </div>`;const o=n.querySelector(".theater-frame"),a=n.querySelector("video"),l=n.querySelector(".theater-tabs");let c=[],h=r;const u=b=>{b===h&&c.length||(h=b,l.innerHTML=b.map((C,L)=>`<button type="button" class="theater-tab" data-tab="${L}" style="--c:${J(C.color)}"><i aria-hidden="true"></i>${J(C.tab)}</button>`).join(""),c=[...l.querySelectorAll(".theater-tab")])},f=n.querySelector(".theater-what"),p=n.querySelector(".theater-links"),g=n.querySelector(".theater-fail a"),x=n.querySelector(".theater-start"),m=window.matchMedia("(prefers-reduced-motion: reduce)");let d=-1,_=0,S=null;const v=()=>Math.max(screen.width,screen.height)<=1024||!!(navigator.connection&&navigator.connection.saveData),z=()=>{const b=_;n.classList.remove("idle","ended"),a.controls=!0;const C=a.play();!C||!C.catch||C.catch(L=>{b!==_||!n.open||n.classList.contains("closing")||a.error||L&&L.name==="AbortError"||(n.classList.add("idle"),a.controls=!1,a.poster=h[d].d.poster,x.focus({preventScroll:!0}))})},I=b=>{const{d:C,color:L}=h[b];d=b,_++,n.classList.remove("idle","ended","failed"),o.style.setProperty("--note-c",L),c.forEach((V,F)=>V.setAttribute("aria-current",String(F===b))),l.scrollLeft=c[b].offsetLeft-(l.clientWidth-c[b].offsetWidth)/2,A(b),g.href=C.file,a.removeAttribute("poster"),a.src=v()?C.sd:C.hd,history.replaceState(null,"",`#demo-${C.slug}`),z()},A=b=>{const{p:C,name:L,what:V}=h[b];f.innerHTML=`<b>${J(L)}</b> ${J(V)}`;const F=oe("videosInEnglish");p.innerHTML=(C.links||[]).map($=>`<a href="${J($.href)}" target="_blank" rel="noopener">${J($.label)} <span aria-hidden="true">↗</span></a>`).join("")+(F?`<span class="theater-note">${J(F)}</span>`:"");const[K,W]=Qr();a.setAttribute("aria-label",h===r?oe("demoVideoOf",{name:C.name}):`${C.name}${K}${W}${L}`)};_e.on("lang",()=>{s(),n.setAttribute("aria-label",oe("demoVideos")),l.setAttribute("aria-label",oe("videos")),n.querySelector(".theater-close").setAttribute("aria-label",oe("closePlayer")),x.setAttribute("aria-label",oe("playVideo")),n.querySelector(".theater-fail").firstChild.nodeValue=`${oe("videoFailed")} `,g.textContent=oe("openFile");const b=h;c=[],u(b),d>=0&&d<c.length&&(c.forEach((C,L)=>C.setAttribute("aria-current",String(L===d))),A(d))});const w=(b,C,L=r)=>{if(n.open){L!==h?(u(L),I(b)):b!==d&&I(b);return}u(L),S=document.activeElement,n.classList.remove("closing"),n.showModal(),document.documentElement.classList.add("theater-open"),o.style.transformOrigin=C?`${C.x-o.offsetLeft}px ${C.y-o.offsetTop}px`:"",_e.emit("theater",!0),a.muted=!Pr(),I(b),a.focus({preventScroll:!0})},M=()=>{if(!(!n.open||n.classList.contains("closing"))){if(a.pause(),m.matches)return n.close();n.classList.add("closing"),setTimeout(()=>n.open&&n.close(),170)}};n.addEventListener("close",()=>{n.open||(_++,n.classList.remove("closing","idle","ended","failed"),a.pause(),a.removeAttribute("src"),a.removeAttribute("poster"),a.load(),document.documentElement.classList.remove("theater-open"),_e.emit("theater",!1),history.replaceState(null,"",location.pathname+location.search),S&&S.focus&&document.contains(S)&&S.focus({preventScroll:!0}),S=null)}),n.addEventListener("cancel",b=>{b.preventDefault(),M()}),n.addEventListener("click",b=>{(b.target===n||b.target.closest("[data-close-theater]"))&&M()}),l.addEventListener("click",b=>{const C=b.target.closest(".theater-tab");if(!C||n.classList.contains("closing"))return;const L=Number(C.dataset.tab);if(L!==d)return I(L);a.ended&&z()}),x.addEventListener("click",()=>{z(),a.focus({preventScroll:!0})}),a.addEventListener("play",()=>{n.classList.remove("idle","ended"),a.controls=!0}),a.addEventListener("ended",()=>{n.classList.add("ended"),c.length>1&&Mi(c[(d+1)%c.length])}),a.addEventListener("error",()=>{n.open&&a.getAttribute("src")&&n.classList.add("failed")});let y=null;window.addEventListener("pointerdown",b=>y={x:b.clientX,y:b.clientY,t:performance.now()},{capture:!0,passive:!0}),document.addEventListener("click",b=>{const C=b.target.closest("[data-demo], [data-films]");if(!C||b.button||b.metaKey||b.ctrlKey||b.shiftKey||b.altKey)return;const L=C.dataset.films!=null?t[`films-${C.dataset.films}`]:null,V=L?0:r.findIndex(K=>K.i===Number(C.dataset.demo));if(V<0||C.dataset.films!=null&&!L)return;b.preventDefault();const F=C.getBoundingClientRect();w(V,{x:F.left+F.width/2,y:F.top+F.height/2},L||r)}),_e.on("timeline:poke",b=>{const C=r.findIndex(L=>L.i===b);C>=0&&w(C,y&&performance.now()-y.t<1200?y:null)}),_e.emit("demos",xe.projects.map((b,C)=>r.some(L=>L.i===C)));const P=()=>{const b=/^#demo-([\w-]+)$/.exec(location.hash),C=b&&r.find(V=>V.d.slug===b[1]);if(C)return _e.emit("timeline:poke",C.i);const L=b&&Object.values(t).find(V=>V!==r&&V.some(F=>F.d.slug===b[1]));L&&w(L.findIndex(V=>V.d.slug===b[1]),null,L)};window.addEventListener("hashchange",P),P(),document.readyState!=="complete"&&window.addEventListener("load",()=>n.open&&P(),{once:!0})}const cd='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>';function hd(){const n=document.getElementById("photo");if(!n||typeof n.showModal!="function")return;n.innerHTML=`
    <figure class="photo-card">
      <img alt="" decoding="async" />
      <figcaption></figcaption>
      <button type="button" class="photo-close" data-close-photo aria-label="${J(oe("closePhoto"))}">${cd}</button>
    </figure>`;const e=()=>{n.setAttribute("aria-label",oe("awardPhoto")),n.querySelector(".photo-close").setAttribute("aria-label",oe("closePhoto"))};e(),_e.on("lang",e);const t=n.querySelector("img"),i=n.querySelector("figcaption");let s=null,r=!1;const o=()=>{!r||n.open||(r=!1,document.documentElement.classList.remove("photo-open"),_e.emit("photo",!1),s&&s.focus&&document.contains(s)&&s.focus({preventScroll:!0}),s=null)},a=c=>{const h=xe.awards[c],u=h&&nh(h.photo);return u?(t.width=u.w,t.height=u.h,t.src=u.full,t.alt=h.photoAlt||h.name,i.innerHTML=`<b>${J(h.name)}</b><span>${J(h.year)}</span>`,n.open||(s=document.activeElement,n.showModal(),r=!0,document.documentElement.classList.add("photo-open"),_e.emit("photo",!0)),n.querySelector(".photo-close").focus({preventScroll:!0}),!0):!1},l=()=>{n.open&&n.close(),o()};n.addEventListener("close",o),n.addEventListener("cancel",c=>{c.preventDefault(),l()}),n.addEventListener("click",c=>{(c.target===n||c.target.closest("[data-close-photo]"))&&l()}),document.addEventListener("click",c=>{const h=c.target.closest("[data-photo]");h&&a(Number(h.dataset.photo))&&c.preventDefault()}),_e.on("photo:open",c=>a(c||0))}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ga="170",ud=0,pl=1,dd=2,Wa=1,fd=2,Dn=3,si=0,Gt=1,Kt=2,ti=0,ss=1,ml=2,gl=3,vl=4,pd=5,Si=100,md=101,gd=102,vd=103,_d=104,xd=200,yd=201,Md=202,Sd=203,Zo=204,Ko=205,bd=206,Ed=207,wd=208,Td=209,Ad=210,Cd=211,Rd=212,Pd=213,Ld=214,Qo=0,ea=1,ta=2,ls=3,na=4,ia=5,sa=6,ra=7,hh=0,Id=1,Dd=2,ni=0,Ud=1,Nd=2,zd=3,Fd=4,Od=5,kd=6,uh=7,dh=300,cs=301,hs=302,oa=303,aa=304,eo=306,qr=1e3,Ai=1001,la=1002,fn=1003,Bd=1004,rr=1005,Mn=1006,ao=1007,Ci=1008,kn=1009,fh=1010,ph=1011,Ws=1012,qa=1013,Ri=1014,zn=1015,Js=1016,Xa=1017,$a=1018,us=1020,mh=35902,gh=1021,vh=1022,dn=1023,_h=1024,xh=1025,rs=1026,ds=1027,yh=1028,Ya=1029,Mh=1030,ja=1031,Ja=1033,Lr=33776,Ir=33777,Dr=33778,Ur=33779,ca=35840,ha=35841,ua=35842,da=35843,fa=36196,pa=37492,ma=37496,ga=37808,va=37809,_a=37810,xa=37811,ya=37812,Ma=37813,Sa=37814,ba=37815,Ea=37816,wa=37817,Ta=37818,Aa=37819,Ca=37820,Ra=37821,Nr=36492,Pa=36494,La=36495,Sh=36283,Ia=36284,Da=36285,Ua=36286,Hd=3200,Vd=3201,bh=0,Gd=1,Kn="",Xt="srgb",ms="srgb-linear",to="linear",ut="srgb",zi=7680,_l=519,Wd=512,qd=513,Xd=514,Eh=515,$d=516,Yd=517,jd=518,Jd=519,xl=35044,yl="300 es",Fn=2e3,Xr=2001;class gs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ml=1234567;const Fs=Math.PI/180,qs=180/Math.PI;function Ii(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]).toLowerCase()}function At(n,e,t){return Math.max(e,Math.min(t,n))}function Za(n,e){return(n%e+e)%e}function Zd(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Kd(n,e,t){return n!==e?(t-n)/(e-n):0}function Os(n,e,t){return(1-t)*n+t*e}function Qd(n,e,t,i){return Os(n,e,1-Math.exp(-t*i))}function ef(n,e=1){return e-Math.abs(Za(n,e*2)-e)}function tf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function nf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function sf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function rf(n,e){return n+Math.random()*(e-n)}function of(n){return n*(.5-Math.random())}function af(n){n!==void 0&&(Ml=n);let e=Ml+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lf(n){return n*Fs}function cf(n){return n*qs}function hf(n){return(n&n-1)===0&&n!==0}function uf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function df(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ff(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),p=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function es(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function kt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const pf={DEG2RAD:Fs,RAD2DEG:qs,generateUUID:Ii,clamp:At,euclideanModulo:Za,mapLinear:Zd,inverseLerp:Kd,lerp:Os,damp:Qd,pingpong:ef,smoothstep:tf,smootherstep:nf,randInt:sf,randFloat:rf,randFloatSpread:of,seededRandom:af,degToRad:lf,radToDeg:cf,isPowerOfTwo:hf,ceilPowerOfTwo:uf,floorPowerOfTwo:df,setQuaternionFromProperEuler:ff,normalize:kt,denormalize:es};class ye{constructor(e=0,t=0){ye.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(At(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Je{constructor(e,t,i,s,r,o,a,l,c){Je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],g=i[8],x=s[0],m=s[3],d=s[6],_=s[1],S=s[4],v=s[7],z=s[2],I=s[5],A=s[8];return r[0]=o*x+a*_+l*z,r[3]=o*m+a*S+l*I,r[6]=o*d+a*v+l*A,r[1]=c*x+h*_+u*z,r[4]=c*m+h*S+u*I,r[7]=c*d+h*v+u*A,r[2]=f*x+p*_+g*z,r[5]=f*m+p*S+g*I,r[8]=f*d+p*v+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,g=t*u+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(lo.makeScale(e,t)),this}rotate(e){return this.premultiply(lo.makeRotation(-e)),this}translate(e,t){return this.premultiply(lo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const lo=new Je;function wh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $r(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function mf(){const n=$r("canvas");return n.style.display="block",n}const Sl={};function Ds(n){n in Sl||(Sl[n]=!0,console.warn(n))}function gf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function vf(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function _f(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const it={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ut&&(n.r=On(n.r),n.g=On(n.g),n.b=On(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ut&&(n.r=os(n.r),n.g=os(n.g),n.b=os(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Kn?to:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function On(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function os(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const bl=[.64,.33,.3,.6,.15,.06],El=[.2126,.7152,.0722],wl=[.3127,.329],Tl=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Al=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);it.define({[ms]:{primaries:bl,whitePoint:wl,transfer:to,toXYZ:Tl,fromXYZ:Al,luminanceCoefficients:El,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:bl,whitePoint:wl,transfer:ut,toXYZ:Tl,fromXYZ:Al,luminanceCoefficients:El,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}});let Fi;class xf{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fi===void 0&&(Fi=$r("canvas")),Fi.width=e.width,Fi.height=e.height;const i=Fi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Fi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=$r("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=On(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(On(t[i]/255)*255):t[i]=On(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let yf=0;class Th{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Ii(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(co(s[o].image)):r.push(co(s[o]))}else r=co(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function co(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Mf=0;class Wt extends gs{constructor(e=Wt.DEFAULT_IMAGE,t=Wt.DEFAULT_MAPPING,i=Ai,s=Ai,r=Mn,o=Ci,a=dn,l=kn,c=Wt.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=Ii(),this.name="",this.source=new Th(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qr:e.x=e.x-Math.floor(e.x);break;case Ai:e.x=e.x<0?0:1;break;case la:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qr:e.y=e.y-Math.floor(e.y);break;case Ai:e.y=e.y<0?0:1;break;case la:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=dh;Wt.DEFAULT_ANISOTROPY=1;class dt{constructor(e=0,t=0,i=0,s=1){dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,v=(p+1)/2,z=(d+1)/2,I=(h+f)/4,A=(u+x)/4,w=(g+m)/4;return S>v&&S>z?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=I/i,r=A/i):v>z?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=I/s,r=w/s):z<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),i=A/r,s=w/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Sf extends gs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Wt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Th(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pi extends Sf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ah extends Wt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class bf extends Wt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ft{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const f=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==f||c!==p||h!==g){let m=1-a;const d=l*f+c*p+h*g+u*x,_=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){const z=Math.sqrt(S),I=Math.atan2(z,d*_);m=Math.sin(m*I)/z,a=Math.sin(a*I)/z}const v=a*_;if(l=l*m+f*v,c=c*m+p*v,h=h*m+g*v,u=u*m+x*v,m===1-a){const z=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=z,c*=z,h*=z,u*=z}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*p-c*f,e[t+1]=l*g+h*f+c*u-a*p,e[t+2]=c*g+h*p+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){const p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){const p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,i=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ho.copy(this).projectOnVector(e),this.sub(ho)}reflect(e){return this.sub(ho.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(At(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ho=new N,Cl=new Ft;class ii{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(an.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(an.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=an.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,an):an.fromBufferAttribute(r,o),an.applyMatrix4(e.matrixWorld),this.expandByPoint(an);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),or.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),or.copy(i.boundingBox)),or.applyMatrix4(e.matrixWorld),this.union(or)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,an),an.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Es),ar.subVectors(this.max,Es),Oi.subVectors(e.a,Es),ki.subVectors(e.b,Es),Bi.subVectors(e.c,Es),qn.subVectors(ki,Oi),Xn.subVectors(Bi,ki),ci.subVectors(Oi,Bi);let t=[0,-qn.z,qn.y,0,-Xn.z,Xn.y,0,-ci.z,ci.y,qn.z,0,-qn.x,Xn.z,0,-Xn.x,ci.z,0,-ci.x,-qn.y,qn.x,0,-Xn.y,Xn.x,0,-ci.y,ci.x,0];return!uo(t,Oi,ki,Bi,ar)||(t=[1,0,0,0,1,0,0,0,1],!uo(t,Oi,ki,Bi,ar))?!1:(lr.crossVectors(qn,Xn),t=[lr.x,lr.y,lr.z],uo(t,Oi,ki,Bi,ar))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,an).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(an).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Cn=[new N,new N,new N,new N,new N,new N,new N,new N],an=new N,or=new ii,Oi=new N,ki=new N,Bi=new N,qn=new N,Xn=new N,ci=new N,Es=new N,ar=new N,lr=new N,hi=new N;function uo(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){hi.fromArray(n,r);const a=s.x*Math.abs(hi.x)+s.y*Math.abs(hi.y)+s.z*Math.abs(hi.z),l=e.dot(hi),c=t.dot(hi),h=i.dot(hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Ef=new ii,ws=new N,fo=new N;class Ka{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Ef.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ws.subVectors(e,this.center);const t=ws.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ws,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ws.copy(e.center).add(fo)),this.expandByPoint(ws.copy(e.center).sub(fo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Rn=new N,po=new N,cr=new N,$n=new N,mo=new N,hr=new N,go=new N;class Ch{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Rn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Rn.copy(this.origin).addScaledVector(this.direction,t),Rn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){po.copy(e).add(t).multiplyScalar(.5),cr.copy(t).sub(e).normalize(),$n.copy(this.origin).sub(po);const r=e.distanceTo(t)*.5,o=-this.direction.dot(cr),a=$n.dot(this.direction),l=-$n.dot(cr),c=$n.lengthSq(),h=Math.abs(1-o*o);let u,f,p,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(po).addScaledVector(cr,f),p}intersectSphere(e,t){Rn.subVectors(e.center,this.origin);const i=Rn.dot(this.direction),s=Rn.dot(Rn)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Rn)!==null}intersectTriangle(e,t,i,s,r){mo.subVectors(t,e),hr.subVectors(i,e),go.crossVectors(mo,hr);let o=this.direction.dot(go),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$n.subVectors(this.origin,e);const l=a*this.direction.dot(hr.crossVectors($n,hr));if(l<0)return null;const c=a*this.direction.dot(mo.cross($n));if(c<0||l+c>o)return null;const h=-a*$n.dot(go);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _t{constructor(e,t,i,s,r,o,a,l,c,h,u,f,p,g,x,m){_t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,f,p,g,x,m)}set(e,t,i,s,r,o,a,l,c,h,u,f,p,g,x,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _t().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Hi.setFromMatrixColumn(e,0).length(),r=1/Hi.setFromMatrixColumn(e,1).length(),o=1/Hi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*h,p=l*u,g=c*h,x=c*u;t[0]=f+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*h,p=l*u,g=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+g,t[10]=f-x*u}else if(e.order==="XZY"){const f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wf,e,Tf)}lookAt(e,t,i){const s=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),Yn.crossVectors(i,jt),Yn.lengthSq()===0&&(Math.abs(i.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),Yn.crossVectors(i,jt)),Yn.normalize(),ur.crossVectors(jt,Yn),s[0]=Yn.x,s[4]=ur.x,s[8]=jt.x,s[1]=Yn.y,s[5]=ur.y,s[9]=jt.y,s[2]=Yn.z,s[6]=ur.z,s[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],g=i[2],x=i[6],m=i[10],d=i[14],_=i[3],S=i[7],v=i[11],z=i[15],I=s[0],A=s[4],w=s[8],M=s[12],y=s[1],P=s[5],b=s[9],C=s[13],L=s[2],V=s[6],F=s[10],K=s[14],W=s[3],$=s[7],ue=s[11],ve=s[15];return r[0]=o*I+a*y+l*L+c*W,r[4]=o*A+a*P+l*V+c*$,r[8]=o*w+a*b+l*F+c*ue,r[12]=o*M+a*C+l*K+c*ve,r[1]=h*I+u*y+f*L+p*W,r[5]=h*A+u*P+f*V+p*$,r[9]=h*w+u*b+f*F+p*ue,r[13]=h*M+u*C+f*K+p*ve,r[2]=g*I+x*y+m*L+d*W,r[6]=g*A+x*P+m*V+d*$,r[10]=g*w+x*b+m*F+d*ue,r[14]=g*M+x*C+m*K+d*ve,r[3]=_*I+S*y+v*L+z*W,r[7]=_*A+S*P+v*V+z*$,r[11]=_*w+S*b+v*F+z*ue,r[15]=_*M+S*C+v*K+z*ve,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*p-i*l*p)+x*(+t*l*p-t*c*f+r*o*f-s*o*p+s*c*h-r*l*h)+m*(+t*c*u-t*a*p-r*o*u+i*o*p+r*a*h-i*c*h)+d*(-s*a*h-t*l*u+t*a*f+s*o*u-i*o*f+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],_=u*m*c-x*f*c+x*l*p-a*m*p-u*l*d+a*f*d,S=g*f*c-h*m*c-g*l*p+o*m*p+h*l*d-o*f*d,v=h*x*c-g*u*c+g*a*p-o*x*p-h*a*d+o*u*d,z=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,I=t*_+i*S+s*v+r*z;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/I;return e[0]=_*A,e[1]=(x*f*r-u*m*r-x*s*p+i*m*p+u*s*d-i*f*d)*A,e[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*d+i*l*d)*A,e[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*p-i*l*p)*A,e[4]=S*A,e[5]=(h*m*r-g*f*r+g*s*p-t*m*p-h*s*d+t*f*d)*A,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*d-t*l*d)*A,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*p+t*l*p)*A,e[8]=v*A,e[9]=(g*u*r-h*x*r-g*i*p+t*x*p+h*i*d-t*u*d)*A,e[10]=(o*x*r-g*a*r+g*i*c-t*x*c-o*i*d+t*a*d)*A,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*p-t*a*p)*A,e[12]=z*A,e[13]=(h*x*s-g*u*s+g*i*f-t*x*f-h*i*m+t*u*m)*A,e[14]=(g*a*s-o*x*s-g*i*l+t*x*l+o*i*m-t*a*m)*A,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*f+t*a*f)*A,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,g=r*u,x=o*h,m=o*u,d=a*u,_=l*c,S=l*h,v=l*u,z=i.x,I=i.y,A=i.z;return s[0]=(1-(x+d))*z,s[1]=(p+v)*z,s[2]=(g-S)*z,s[3]=0,s[4]=(p-v)*I,s[5]=(1-(f+d))*I,s[6]=(m+_)*I,s[7]=0,s[8]=(g+S)*A,s[9]=(m-_)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Hi.set(s[0],s[1],s[2]).length();const o=Hi.set(s[4],s[5],s[6]).length(),a=Hi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ln.copy(this);const c=1/r,h=1/o,u=1/a;return ln.elements[0]*=c,ln.elements[1]*=c,ln.elements[2]*=c,ln.elements[4]*=h,ln.elements[5]*=h,ln.elements[6]*=h,ln.elements[8]*=u,ln.elements[9]*=u,ln.elements[10]*=u,t.setFromRotationMatrix(ln),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Fn){const l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s);let p,g;if(a===Fn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Xr)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Fn){const l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(o-r),f=(t+e)*c,p=(i+s)*h;let g,x;if(a===Fn)g=(o+r)*u,x=-2*u;else if(a===Xr)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Hi=new N,ln=new _t,wf=new N(0,0,0),Tf=new N(1,1,1),Yn=new N,ur=new N,jt=new N,Rl=new _t,Pl=new Ft;class bn{constructor(e=0,t=0,i=0,s=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(At(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-At(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(At(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-At(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(At(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Rl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pl.setFromEuler(this),this.setFromQuaternion(Pl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class Qa{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Af=0;const Ll=new N,Vi=new Ft,Pn=new _t,dr=new N,Ts=new N,Cf=new N,Rf=new Ft,Il=new N(1,0,0),Dl=new N(0,1,0),Ul=new N(0,0,1),Nl={type:"added"},Pf={type:"removed"},Gi={type:"childadded",child:null},vo={type:"childremoved",child:null};class Dt extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Dt.DEFAULT_UP.clone();const e=new N,t=new bn,i=new Ft,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new Je}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=Dt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vi.setFromAxisAngle(e,t),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(e,t){return Vi.setFromAxisAngle(e,t),this.quaternion.premultiply(Vi),this}rotateX(e){return this.rotateOnAxis(Il,e)}rotateY(e){return this.rotateOnAxis(Dl,e)}rotateZ(e){return this.rotateOnAxis(Ul,e)}translateOnAxis(e,t){return Ll.copy(e).applyQuaternion(this.quaternion),this.position.add(Ll.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Il,e)}translateY(e){return this.translateOnAxis(Dl,e)}translateZ(e){return this.translateOnAxis(Ul,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?dr.copy(e):dr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(Ts,dr,this.up):Pn.lookAt(dr,Ts,this.up),this.quaternion.setFromRotationMatrix(Pn),s&&(Pn.extractRotation(s.matrixWorld),Vi.setFromRotationMatrix(Pn),this.quaternion.premultiply(Vi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nl),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pf),vo.child=e,this.dispatchEvent(vo),vo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nl),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,e,Cf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,Rf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Dt.DEFAULT_UP=new N(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const cn=new N,Ln=new N,_o=new N,In=new N,Wi=new N,qi=new N,zl=new N,xo=new N,yo=new N,Mo=new N,So=new dt,bo=new dt,Eo=new dt;class un{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),cn.subVectors(e,t),s.cross(cn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){cn.subVectors(s,t),Ln.subVectors(i,t),_o.subVectors(e,t);const o=cn.dot(cn),a=cn.dot(Ln),l=cn.dot(_o),c=Ln.dot(Ln),h=Ln.dot(_o),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,In.x),l.addScaledVector(o,In.y),l.addScaledVector(a,In.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return So.setScalar(0),bo.setScalar(0),Eo.setScalar(0),So.fromBufferAttribute(e,t),bo.fromBufferAttribute(e,i),Eo.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(So,r.x),o.addScaledVector(bo,r.y),o.addScaledVector(Eo,r.z),o}static isFrontFacing(e,t,i,s){return cn.subVectors(i,t),Ln.subVectors(e,t),cn.cross(Ln).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return cn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),cn.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return un.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return un.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return un.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return un.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return un.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;Wi.subVectors(s,i),qi.subVectors(r,i),xo.subVectors(e,i);const l=Wi.dot(xo),c=qi.dot(xo);if(l<=0&&c<=0)return t.copy(i);yo.subVectors(e,s);const h=Wi.dot(yo),u=qi.dot(yo);if(h>=0&&u<=h)return t.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Wi,o);Mo.subVectors(e,r);const p=Wi.dot(Mo),g=qi.dot(Mo);if(g>=0&&p<=g)return t.copy(r);const x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(qi,a);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return zl.subVectors(r,s),a=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(zl,a);const d=1/(m+x+f);return o=x*d,a=f*d,t.copy(i).addScaledVector(Wi,o).addScaledVector(qi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},fr={h:0,s:0,l:0};function wo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ze{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=it.workingColorSpace){if(e=Za(e,1),t=At(t,0,1),i=At(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=wo(o,r,e+1/3),this.g=wo(o,r,e),this.b=wo(o,r,e-1/3)}return it.toWorkingColorSpace(this,s),this}setStyle(e,t=Xt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){const i=Rh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}copyLinearToSRGB(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return it.fromWorkingColorSpace(zt.copy(this),e),Math.round(At(zt.r*255,0,255))*65536+Math.round(At(zt.g*255,0,255))*256+Math.round(At(zt.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.fromWorkingColorSpace(zt.copy(this),t);const i=zt.r,s=zt.g,r=zt.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.fromWorkingColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=Xt){it.fromWorkingColorSpace(zt.copy(this),e);const t=zt.r,i=zt.g,s=zt.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(fr);const i=Os(jn.h,fr.h,t),s=Os(jn.s,fr.s,t),r=Os(jn.l,fr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zt=new Ze;Ze.NAMES=Rh;let Lf=0;class Zs extends gs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Ii(),this.name="",this.blending=ss,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zo,this.blendDst=Ko,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_l,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zi,this.stencilZFail=zi,this.stencilZPass=zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ss&&(i.blending=this.blending),this.side!==si&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Zo&&(i.blendSrc=this.blendSrc),this.blendDst!==Ko&&(i.blendDst=this.blendDst),this.blendEquation!==Si&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ls&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_l&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==zi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==zi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Di extends Zs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Mt=new N,pr=new ye;class Sn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=xl,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)pr.fromBufferAttribute(this,t),pr.applyMatrix3(e),this.setXY(t,pr.x,pr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=es(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=kt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=es(t,this.array)),t}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=es(t,this.array)),t}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=es(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=es(t,this.array)),t}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),s=kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),s=kt(s,this.array),r=kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xl&&(e.usage=this.usage),e}}class Ph extends Sn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Lh extends Sn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class mt extends Sn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let If=0;const tn=new _t,To=new Dt,Xi=new N,Jt=new ii,As=new ii,Lt=new N;class $t extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wh(e)?Lh:Ph)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,t,i){return tn.makeTranslation(e,t,i),this.applyMatrix4(tn),this}scale(e,t,i){return tn.makeScale(e,t,i),this.applyMatrix4(tn),this}lookAt(e){return To.lookAt(e),To.updateMatrix(),this.applyMatrix4(To.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mt(i,3))}else{for(let i=0,s=t.count;i<s;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Jt.setFromBufferAttribute(r),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,Jt.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ka);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(Jt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];As.setFromBufferAttribute(a),this.morphTargetsRelative?(Lt.addVectors(Jt.min,As.min),Jt.expandByPoint(Lt),Lt.addVectors(Jt.max,As.max),Jt.expandByPoint(Lt)):(Jt.expandByPoint(As.min),Jt.expandByPoint(As.max))}Jt.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Lt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Lt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Lt.fromBufferAttribute(a,c),l&&(Xi.fromBufferAttribute(e,c),Lt.add(Xi)),s=Math.max(s,i.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Sn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<i.count;w++)a[w]=new N,l[w]=new N;const c=new N,h=new N,u=new N,f=new ye,p=new ye,g=new ye,x=new N,m=new N;function d(w,M,y){c.fromBufferAttribute(i,w),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,y),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(f),g.sub(f);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),a[w].add(x),a[M].add(x),a[y].add(x),l[w].add(m),l[M].add(m),l[y].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let w=0,M=_.length;w<M;++w){const y=_[w],P=y.start,b=y.count;for(let C=P,L=P+b;C<L;C+=3)d(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const S=new N,v=new N,z=new N,I=new N;function A(w){z.fromBufferAttribute(s,w),I.copy(z);const M=a[w];S.copy(M),S.sub(z.multiplyScalar(z.dot(M))).normalize(),v.crossVectors(I,M);const P=v.dot(l[w])<0?-1:1;o.setXYZW(w,S.x,S.y,S.z,P)}for(let w=0,M=_.length;w<M;++w){const y=_[w],P=y.start,b=y.count;for(let C=P,L=P+b;C<L;C+=3)A(e.getX(C+0)),A(e.getX(C+1)),A(e.getX(C+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Sn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new Sn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new $t,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fl=new _t,ui=new Ch,mr=new Ka,Ol=new N,gr=new N,vr=new N,_r=new N,Ao=new N,xr=new N,kl=new N,yr=new N;class ct extends Dt{constructor(e=new $t,t=new Di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){xr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Ao.fromBufferAttribute(u,e),o?xr.addScaledVector(Ao,h):xr.addScaledVector(Ao.sub(t),h))}t.add(xr)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),mr.copy(i.boundingSphere),mr.applyMatrix4(r),ui.copy(e.ray).recast(e.near),!(mr.containsPoint(ui.origin)===!1&&(ui.intersectSphere(mr,Ol)===null||ui.origin.distanceToSquared(Ol)>(e.far-e.near)**2))&&(Fl.copy(r).invert(),ui.copy(e.ray).applyMatrix4(Fl),!(i.boundingBox!==null&&ui.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ui)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],d=o[m.materialIndex],_=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,z=S;v<z;v+=3){const I=a.getX(v),A=a.getX(v+1),w=a.getX(v+2);s=Mr(this,d,e,i,c,h,u,I,A,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){const _=a.getX(m),S=a.getX(m+1),v=a.getX(m+2);s=Mr(this,o,e,i,c,h,u,_,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],d=o[m.materialIndex],_=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,z=S;v<z;v+=3){const I=v,A=v+1,w=v+2;s=Mr(this,d,e,i,c,h,u,I,A,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){const _=m,S=m+1,v=m+2;s=Mr(this,o,e,i,c,h,u,_,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Df(n,e,t,i,s,r,o,a){let l;if(e.side===Gt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===si,a),l===null)return null;yr.copy(a),yr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(yr);return c<t.near||c>t.far?null:{distance:c,point:yr.clone(),object:n}}function Mr(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,gr),n.getVertexPosition(l,vr),n.getVertexPosition(c,_r);const h=Df(n,e,t,i,gr,vr,_r,kl);if(h){const u=new N;un.getBarycoord(kl,gr,vr,_r,u),s&&(h.uv=un.getInterpolatedAttribute(s,a,l,c,u,new ye)),r&&(h.uv1=un.getInterpolatedAttribute(r,a,l,c,u,new ye)),o&&(h.normal=un.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new N,materialIndex:0};un.getNormal(gr,vr,_r,f.normal),h.face=f,h.barycoord=u}return h}class Bn extends $t{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,p=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(u,2));function g(x,m,d,_,S,v,z,I,A,w,M){const y=v/A,P=z/w,b=v/2,C=z/2,L=I/2,V=A+1,F=w+1;let K=0,W=0;const $=new N;for(let ue=0;ue<F;ue++){const ve=ue*P-C;for(let Ie=0;Ie<V;Ie++){const Fe=Ie*y-b;$[x]=Fe*_,$[m]=ve*S,$[d]=L,c.push($.x,$.y,$.z),$[x]=0,$[m]=0,$[d]=I>0?1:-1,h.push($.x,$.y,$.z),u.push(Ie/A),u.push(1-ue/w),K+=1}}for(let ue=0;ue<w;ue++)for(let ve=0;ve<A;ve++){const Ie=f+ve+V*ue,Fe=f+ve+V*(ue+1),ee=f+(ve+1)+V*(ue+1),ae=f+(ve+1)+V*ue;l.push(Ie,Fe,ae),l.push(Fe,ee,ae),W+=6}a.addGroup(p,W,M),p+=W,f+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function fs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Bt(n){const e={};for(let t=0;t<n.length;t++){const i=fs(n[t]);for(const s in i)e[s]=i[s]}return e}function Uf(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ih(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const Nf={clone:fs,merge:Bt};var zf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ri extends Zs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zf,this.fragmentShader=Ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fs(e.uniforms),this.uniformsGroups=Uf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Dh extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=Fn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Jn=new N,Bl=new ye,Hl=new ye;class Zt extends Dh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Fs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(Fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z)}getViewSize(e,t){return this.getViewBounds(e,Bl,Hl),t.subVectors(Hl,Bl)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Fs*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const $i=-90,Yi=1;class Of extends Dt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Zt($i,Yi,e,t);s.layers=this.layers,this.add(s);const r=new Zt($i,Yi,e,t);r.layers=this.layers,this.add(r);const o=new Zt($i,Yi,e,t);o.layers=this.layers,this.add(o);const a=new Zt($i,Yi,e,t);a.layers=this.layers,this.add(a);const l=new Zt($i,Yi,e,t);l.layers=this.layers,this.add(l);const c=new Zt($i,Yi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Fn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Uh extends Wt{constructor(e,t,i,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:cs,super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class kf extends Pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Uh(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Bn(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gt,blending:ti});r.uniforms.tEquirect.value=t;const o=new ct(s,r),a=t.minFilter;return t.minFilter===Ci&&(t.minFilter=Mn),new Of(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}const Co=new N,Bf=new N,Hf=new Je;class vi{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Co.subVectors(i,t).cross(Bf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Co),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Hf.getNormalMatrix(e),s=this.coplanarPoint(Co).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const di=new Ka,Sr=new N;class el{constructor(e=new vi,t=new vi,i=new vi,s=new vi,r=new vi,o=new vi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fn){const i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],x=s[10],m=s[11],d=s[12],_=s[13],S=s[14],v=s[15];if(i[0].setComponents(l-r,f-c,m-p,v-d).normalize(),i[1].setComponents(l+r,f+c,m+p,v+d).normalize(),i[2].setComponents(l+o,f+h,m+g,v+_).normalize(),i[3].setComponents(l-o,f-h,m-g,v-_).normalize(),i[4].setComponents(l-a,f-u,m-x,v-S).normalize(),t===Fn)i[5].setComponents(l+a,f+u,m+x,v+S).normalize();else if(t===Xr)i[5].setComponents(a,u,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(e){return di.center.set(0,0,0),di.radius=.7071067811865476,di.applyMatrix4(e.matrixWorld),this.intersectsSphere(di)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Sr.x=s.normal.x>0?e.max.x:e.min.x,Sr.y=s.normal.y>0?e.max.y:e.min.y,Sr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Nh(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Vf(n){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){const g=u[f],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){const x=u[p];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class ai extends $t{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){const _=d*f-o;for(let S=0;S<c;S++){const v=S*u-r;g.push(v,-_,0),x.push(0,0,1),m.push(S/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<a;_++){const S=_+c*d,v=_+c*(d+1),z=_+1+c*(d+1),I=_+1+c*d;p.push(S,v,I),p.push(v,z,I)}this.setIndex(p),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(x,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ai(e.width,e.height,e.widthSegments,e.heightSegments)}}var Gf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,qf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$f=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Jf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Kf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,np=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ip=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,dp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,fp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,pp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Up=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Np=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Op=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Hp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Vp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$p=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Kp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,rm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,am=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,um=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,_m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Am=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Pm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,zm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Fm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Hm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,jm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Jm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Zm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,t0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,n0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,i0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,r0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,o0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,a0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,l0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,c0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,h0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,u0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,f0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,m0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,g0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,v0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,x0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,y0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,M0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qe={alphahash_fragment:Gf,alphahash_pars_fragment:Wf,alphamap_fragment:qf,alphamap_pars_fragment:Xf,alphatest_fragment:$f,alphatest_pars_fragment:Yf,aomap_fragment:jf,aomap_pars_fragment:Jf,batching_pars_vertex:Zf,batching_vertex:Kf,begin_vertex:Qf,beginnormal_vertex:ep,bsdfs:tp,iridescence_fragment:np,bumpmap_pars_fragment:ip,clipping_planes_fragment:sp,clipping_planes_pars_fragment:rp,clipping_planes_pars_vertex:op,clipping_planes_vertex:ap,color_fragment:lp,color_pars_fragment:cp,color_pars_vertex:hp,color_vertex:up,common:dp,cube_uv_reflection_fragment:fp,defaultnormal_vertex:pp,displacementmap_pars_vertex:mp,displacementmap_vertex:gp,emissivemap_fragment:vp,emissivemap_pars_fragment:_p,colorspace_fragment:xp,colorspace_pars_fragment:yp,envmap_fragment:Mp,envmap_common_pars_fragment:Sp,envmap_pars_fragment:bp,envmap_pars_vertex:Ep,envmap_physical_pars_fragment:Np,envmap_vertex:wp,fog_vertex:Tp,fog_pars_vertex:Ap,fog_fragment:Cp,fog_pars_fragment:Rp,gradientmap_pars_fragment:Pp,lightmap_pars_fragment:Lp,lights_lambert_fragment:Ip,lights_lambert_pars_fragment:Dp,lights_pars_begin:Up,lights_toon_fragment:zp,lights_toon_pars_fragment:Fp,lights_phong_fragment:Op,lights_phong_pars_fragment:kp,lights_physical_fragment:Bp,lights_physical_pars_fragment:Hp,lights_fragment_begin:Vp,lights_fragment_maps:Gp,lights_fragment_end:Wp,logdepthbuf_fragment:qp,logdepthbuf_pars_fragment:Xp,logdepthbuf_pars_vertex:$p,logdepthbuf_vertex:Yp,map_fragment:jp,map_pars_fragment:Jp,map_particle_fragment:Zp,map_particle_pars_fragment:Kp,metalnessmap_fragment:Qp,metalnessmap_pars_fragment:em,morphinstance_vertex:tm,morphcolor_vertex:nm,morphnormal_vertex:im,morphtarget_pars_vertex:sm,morphtarget_vertex:rm,normal_fragment_begin:om,normal_fragment_maps:am,normal_pars_fragment:lm,normal_pars_vertex:cm,normal_vertex:hm,normalmap_pars_fragment:um,clearcoat_normal_fragment_begin:dm,clearcoat_normal_fragment_maps:fm,clearcoat_pars_fragment:pm,iridescence_pars_fragment:mm,opaque_fragment:gm,packing:vm,premultiplied_alpha_fragment:_m,project_vertex:xm,dithering_fragment:ym,dithering_pars_fragment:Mm,roughnessmap_fragment:Sm,roughnessmap_pars_fragment:bm,shadowmap_pars_fragment:Em,shadowmap_pars_vertex:wm,shadowmap_vertex:Tm,shadowmask_pars_fragment:Am,skinbase_vertex:Cm,skinning_pars_vertex:Rm,skinning_vertex:Pm,skinnormal_vertex:Lm,specularmap_fragment:Im,specularmap_pars_fragment:Dm,tonemapping_fragment:Um,tonemapping_pars_fragment:Nm,transmission_fragment:zm,transmission_pars_fragment:Fm,uv_pars_fragment:Om,uv_pars_vertex:km,uv_vertex:Bm,worldpos_vertex:Hm,background_vert:Vm,background_frag:Gm,backgroundCube_vert:Wm,backgroundCube_frag:qm,cube_vert:Xm,cube_frag:$m,depth_vert:Ym,depth_frag:jm,distanceRGBA_vert:Jm,distanceRGBA_frag:Zm,equirect_vert:Km,equirect_frag:Qm,linedashed_vert:e0,linedashed_frag:t0,meshbasic_vert:n0,meshbasic_frag:i0,meshlambert_vert:s0,meshlambert_frag:r0,meshmatcap_vert:o0,meshmatcap_frag:a0,meshnormal_vert:l0,meshnormal_frag:c0,meshphong_vert:h0,meshphong_frag:u0,meshphysical_vert:d0,meshphysical_frag:f0,meshtoon_vert:p0,meshtoon_frag:m0,points_vert:g0,points_frag:v0,shadow_vert:_0,shadow_frag:x0,sprite_vert:y0,sprite_frag:M0},Te={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},xn={basic:{uniforms:Bt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Bt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Bt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Bt([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Bt([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Bt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Bt([Te.points,Te.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Bt([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Bt([Te.common,Te.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Bt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Bt([Te.sprite,Te.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:Bt([Te.common,Te.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:Bt([Te.lights,Te.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};xn.physical={uniforms:Bt([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const br={r:0,b:0,g:0},fi=new bn,S0=new _t;function b0(n,e,t,i,s,r,o){const a=new Ze(0);let l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(_){let S=_.isScene===!0?_.background:null;return S&&S.isTexture&&(S=(_.backgroundBlurriness>0?t:e).get(S)),S}function x(_){let S=!1;const v=g(_);v===null?d(a,l):v&&v.isColor&&(d(v,1),S=!0);const z=n.xr.getEnvironmentBlendMode();z==="additive"?i.buffers.color.setClear(0,0,0,1,o):z==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,S){const v=g(S);v&&(v.isCubeTexture||v.mapping===eo)?(h===void 0&&(h=new ct(new Bn(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:fs(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(z,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),fi.copy(S.backgroundRotation),fi.x*=-1,fi.y*=-1,fi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(S0.makeRotationFromEuler(fi)),h.material.toneMapped=it.getTransfer(v.colorSpace)!==ut,(u!==v||f!==v.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,p=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ct(new ai(2,2),new ri({name:"BackgroundMaterial",uniforms:fs(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=it.getTransfer(v.colorSpace)!==ut,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,p=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function d(_,S){_.getRGB(br,Ih(n)),i.buffers.color.setClear(br.r,br.g,br.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(_,S=1){a.set(_),l=S,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,d(a,l)},render:x,addToRenderList:m}}function E0(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(y,P,b,C,L){let V=!1;const F=u(C,b,P);r!==F&&(r=F,c(r.object)),V=p(y,C,b,L),V&&g(y,C,b,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(y,P,b,C),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,P,b){const C=b.wireframe===!0;let L=i[y.id];L===void 0&&(L={},i[y.id]=L);let V=L[P.id];V===void 0&&(V={},L[P.id]=V);let F=V[C];return F===void 0&&(F=f(l()),V[C]=F),F}function f(y){const P=[],b=[],C=[];for(let L=0;L<t;L++)P[L]=0,b[L]=0,C[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:b,attributeDivisors:C,object:y,attributes:{},index:null}}function p(y,P,b,C){const L=r.attributes,V=P.attributes;let F=0;const K=b.getAttributes();for(const W in K)if(K[W].location>=0){const ue=L[W];let ve=V[W];if(ve===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(ve=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(ve=y.instanceColor)),ue===void 0||ue.attribute!==ve||ve&&ue.data!==ve.data)return!0;F++}return r.attributesNum!==F||r.index!==C}function g(y,P,b,C){const L={},V=P.attributes;let F=0;const K=b.getAttributes();for(const W in K)if(K[W].location>=0){let ue=V[W];ue===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(ue=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(ue=y.instanceColor));const ve={};ve.attribute=ue,ue&&ue.data&&(ve.data=ue.data),L[W]=ve,F++}r.attributes=L,r.attributesNum=F,r.index=C}function x(){const y=r.newAttributes;for(let P=0,b=y.length;P<b;P++)y[P]=0}function m(y){d(y,0)}function d(y,P){const b=r.newAttributes,C=r.enabledAttributes,L=r.attributeDivisors;b[y]=1,C[y]===0&&(n.enableVertexAttribArray(y),C[y]=1),L[y]!==P&&(n.vertexAttribDivisor(y,P),L[y]=P)}function _(){const y=r.newAttributes,P=r.enabledAttributes;for(let b=0,C=P.length;b<C;b++)P[b]!==y[b]&&(n.disableVertexAttribArray(b),P[b]=0)}function S(y,P,b,C,L,V,F){F===!0?n.vertexAttribIPointer(y,P,b,L,V):n.vertexAttribPointer(y,P,b,C,L,V)}function v(y,P,b,C){x();const L=C.attributes,V=b.getAttributes(),F=P.defaultAttributeValues;for(const K in V){const W=V[K];if(W.location>=0){let $=L[K];if($===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&($=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&($=y.instanceColor)),$!==void 0){const ue=$.normalized,ve=$.itemSize,Ie=e.get($);if(Ie===void 0)continue;const Fe=Ie.buffer,ee=Ie.type,ae=Ie.bytesPerElement,be=ee===n.INT||ee===n.UNSIGNED_INT||$.gpuType===qa;if($.isInterleavedBufferAttribute){const he=$.data,De=he.stride,le=$.offset;if(he.isInstancedInterleavedBuffer){for(let Se=0;Se<W.locationSize;Se++)d(W.location+Se,he.meshPerAttribute);y.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Se=0;Se<W.locationSize;Se++)m(W.location+Se);n.bindBuffer(n.ARRAY_BUFFER,Fe);for(let Se=0;Se<W.locationSize;Se++)S(W.location+Se,ve/W.locationSize,ee,ue,De*ae,(le+ve/W.locationSize*Se)*ae,be)}else{if($.isInstancedBufferAttribute){for(let he=0;he<W.locationSize;he++)d(W.location+he,$.meshPerAttribute);y.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let he=0;he<W.locationSize;he++)m(W.location+he);n.bindBuffer(n.ARRAY_BUFFER,Fe);for(let he=0;he<W.locationSize;he++)S(W.location+he,ve/W.locationSize,ee,ue,ve*ae,ve/W.locationSize*he*ae,be)}}else if(F!==void 0){const ue=F[K];if(ue!==void 0)switch(ue.length){case 2:n.vertexAttrib2fv(W.location,ue);break;case 3:n.vertexAttrib3fv(W.location,ue);break;case 4:n.vertexAttrib4fv(W.location,ue);break;default:n.vertexAttrib1fv(W.location,ue)}}}}_()}function z(){w();for(const y in i){const P=i[y];for(const b in P){const C=P[b];for(const L in C)h(C[L].object),delete C[L];delete P[b]}delete i[y]}}function I(y){if(i[y.id]===void 0)return;const P=i[y.id];for(const b in P){const C=P[b];for(const L in C)h(C[L].object),delete C[L];delete P[b]}delete i[y.id]}function A(y){for(const P in i){const b=i[P];if(b[y.id]===void 0)continue;const C=b[y.id];for(const L in C)h(C[L].object),delete C[L];delete b[y.id]}}function w(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:M,dispose:z,releaseStatesOfGeometry:I,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function w0(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,i,1)}function l(c,h,u,f){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function T0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==dn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const w=A===Js&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==kn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==zn&&!w)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),z=g>0,I=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:z,maxSamples:I}}function A0(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new vi,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const _=r?0:i,S=_*4;let v=d.clippingState||null;l.value=v,v=h(g,f,S,p);for(let z=0;z!==S;++z)v[z]=t[z];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,p,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const d=p+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let S=0,v=p;S!==x;++S,v+=4)o.copy(u[S]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function C0(n){let e=new WeakMap;function t(o,a){return a===oa?o.mapping=cs:a===aa&&(o.mapping=hs),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===oa||a===aa)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new kf(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}class zh extends Dh{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ns=4,Vl=[.125,.215,.35,.446,.526,.582],bi=20,Ro=new zh,Gl=new Ze;let Po=null,Lo=0,Io=0,Do=!1;const _i=(1+Math.sqrt(5))/2,ji=1/_i,Wl=[new N(-_i,ji,0),new N(_i,ji,0),new N(-ji,0,_i),new N(ji,0,_i),new N(0,_i,-ji),new N(0,_i,ji),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class Na{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Po=this._renderer.getRenderTarget(),Lo=this._renderer.getActiveCubeFace(),Io=this._renderer.getActiveMipmapLevel(),Do=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$l(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Po,Lo,Io),this._renderer.xr.enabled=Do,e.scissorTest=!1,Er(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cs||e.mapping===hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Po=this._renderer.getRenderTarget(),Lo=this._renderer.getActiveCubeFace(),Io=this._renderer.getActiveMipmapLevel(),Do=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Js,format:dn,colorSpace:ms,depthBuffer:!1},s=ql(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ql(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=R0(r)),this._blurMaterial=P0(r,e,t)}return s}_compileMaterial(e){const t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,Ro)}_sceneToCubeUV(e,t,i,s){const a=new Zt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Gl),h.toneMapping=ni,h.autoClear=!1;const p=new Di({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),g=new ct(new Bn,p);let x=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(Gl),x=!0);for(let d=0;d<6;d++){const _=d%3;_===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):_===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));const S=this._cubeSize;Er(s,_*S,d>2?S:0,S,S),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===cs||e.mapping===hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$l()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ct(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Er(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Ro)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Wl[(s-r-1)%Wl.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ct(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*bi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):bi;m>bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bi}`);const d=[];let _=0;for(let A=0;A<bi;++A){const w=A/x,M=Math.exp(-w*w/2);d.push(M),A===0?_+=M:A<m&&(_+=2*M)}for(let A=0;A<d.length;A++)d[A]=d[A]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-i;const v=this._sizeLods[s],z=3*v*(s>S-ns?s-S+ns:0),I=4*(this._cubeSize-v);Er(t,z,I,3*v,2*v),l.setRenderTarget(t),l.render(u,Ro)}}function R0(n){const e=[],t=[],i=[];let s=n;const r=n-ns+1+Vl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>n-ns?l=Vl[o-n+ns-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,d=1,_=new Float32Array(x*g*p),S=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let I=0;I<p;I++){const A=I%3*2/3-1,w=I>2?0:-1,M=[A,w,0,A+2/3,w,0,A+2/3,w+1,0,A,w,0,A+2/3,w+1,0,A,w+1,0];_.set(M,x*g*I),S.set(f,m*g*I);const y=[I,I,I,I,I,I];v.set(y,d*g*I)}const z=new $t;z.setAttribute("position",new Sn(_,x)),z.setAttribute("uv",new Sn(S,m)),z.setAttribute("faceIndex",new Sn(v,d)),e.push(z),s>ns&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ql(n,e,t){const i=new Pi(n,e,t);return i.texture.mapping=eo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Er(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function P0(n,e,t){const i=new Float32Array(bi),s=new N(0,1,0);return new ri({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Xl(){return new ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function $l(){return new ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function tl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function L0(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===oa||l===aa,h=l===cs||l===hs;if(c||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Na(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Na(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function I0(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Ds("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function D0(n,e,t,i){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const x=f.morphAttributes[g];for(let m=0,d=x.length;m<d;m++)e.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];const p=r.get(f);p&&(e.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){const f=u.attributes;for(const g in f)e.update(f[g],n.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const x=p[g];for(let m=0,d=x.length;m<d;m++)e.update(x[m],n.ARRAY_BUFFER)}}function c(u){const f=[],p=u.index,g=u.attributes.position;let x=0;if(p!==null){const _=p.array;x=p.version;for(let S=0,v=_.length;S<v;S+=3){const z=_[S+0],I=_[S+1],A=_[S+2];f.push(z,I,I,A,A,z)}}else if(g!==void 0){const _=g.array;x=g.version;for(let S=0,v=_.length/3-1;S<v;S+=3){const z=S+0,I=S+1,A=S+2;f.push(z,I,I,A,A,z)}}else return;const m=new(wh(f)?Lh:Ph)(f,1);m.version=x;const d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){const f=r.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function U0(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*o),t.update(p,i,1)}function c(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,f*o,g),t.update(p,i,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,i,1)}function u(f,p,g,x){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,x,0,g);let d=0;for(let _=0;_<g;_++)d+=p[_]*x[_];t.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function N0(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function z0(n,e,t){const i=new WeakMap,s=new dt;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let M=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let S=0;p===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let v=a.attributes.position.count*S,z=1;v>e.maxTextureSize&&(z=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const I=new Float32Array(v*z*4*u),A=new Ah(I,v,z,u);A.type=zn,A.needsUpdate=!0;const w=S*4;for(let y=0;y<u;y++){const P=m[y],b=d[y],C=_[y],L=v*z*4*y;for(let V=0;V<P.count;V++){const F=V*w;p===!0&&(s.fromBufferAttribute(P,V),I[L+F+0]=s.x,I[L+F+1]=s.y,I[L+F+2]=s.z,I[L+F+3]=0),g===!0&&(s.fromBufferAttribute(b,V),I[L+F+4]=s.x,I[L+F+5]=s.y,I[L+F+6]=s.z,I[L+F+7]=0),x===!0&&(s.fromBufferAttribute(C,V),I[L+F+8]=s.x,I[L+F+9]=s.y,I[L+F+10]=s.z,I[L+F+11]=C.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new ye(v,z)},i.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];const g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function F0(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class Fh extends Wt{constructor(e,t,i,s,r,o,a,l,c,h=rs){if(h!==rs&&h!==ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===rs&&(i=Ri),i===void 0&&h===ds&&(i=us),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:fn,this.minFilter=l!==void 0?l:fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Oh=new Wt,Yl=new Fh(1,1),kh=new Ah,Bh=new bf,Hh=new Uh,jl=[],Jl=[],Zl=new Float32Array(16),Kl=new Float32Array(9),Ql=new Float32Array(4);function vs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=jl[s];if(r===void 0&&(r=new Float32Array(s),jl[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Rt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Pt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function no(n,e){let t=Jl[e];t===void 0&&(t=new Int32Array(e),Jl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function O0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function k0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;n.uniform2fv(this.addr,e),Pt(t,e)}}function B0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;n.uniform3fv(this.addr,e),Pt(t,e)}}function H0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;n.uniform4fv(this.addr,e),Pt(t,e)}}function V0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Rt(t,i))return;Ql.set(i),n.uniformMatrix2fv(this.addr,!1,Ql),Pt(t,i)}}function G0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Rt(t,i))return;Kl.set(i),n.uniformMatrix3fv(this.addr,!1,Kl),Pt(t,i)}}function W0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Rt(t,i))return;Zl.set(i),n.uniformMatrix4fv(this.addr,!1,Zl),Pt(t,i)}}function q0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function X0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;n.uniform2iv(this.addr,e),Pt(t,e)}}function $0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;n.uniform3iv(this.addr,e),Pt(t,e)}}function Y0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;n.uniform4iv(this.addr,e),Pt(t,e)}}function j0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function J0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;n.uniform2uiv(this.addr,e),Pt(t,e)}}function Z0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;n.uniform3uiv(this.addr,e),Pt(t,e)}}function K0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;n.uniform4uiv(this.addr,e),Pt(t,e)}}function Q0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Yl.compareFunction=Eh,r=Yl):r=Oh,t.setTexture2D(e||r,s)}function eg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Bh,s)}function tg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Hh,s)}function ng(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||kh,s)}function ig(n){switch(n){case 5126:return O0;case 35664:return k0;case 35665:return B0;case 35666:return H0;case 35674:return V0;case 35675:return G0;case 35676:return W0;case 5124:case 35670:return q0;case 35667:case 35671:return X0;case 35668:case 35672:return $0;case 35669:case 35673:return Y0;case 5125:return j0;case 36294:return J0;case 36295:return Z0;case 36296:return K0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return ng}}function sg(n,e){n.uniform1fv(this.addr,e)}function rg(n,e){const t=vs(e,this.size,2);n.uniform2fv(this.addr,t)}function og(n,e){const t=vs(e,this.size,3);n.uniform3fv(this.addr,t)}function ag(n,e){const t=vs(e,this.size,4);n.uniform4fv(this.addr,t)}function lg(n,e){const t=vs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function cg(n,e){const t=vs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function hg(n,e){const t=vs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ug(n,e){n.uniform1iv(this.addr,e)}function dg(n,e){n.uniform2iv(this.addr,e)}function fg(n,e){n.uniform3iv(this.addr,e)}function pg(n,e){n.uniform4iv(this.addr,e)}function mg(n,e){n.uniform1uiv(this.addr,e)}function gg(n,e){n.uniform2uiv(this.addr,e)}function vg(n,e){n.uniform3uiv(this.addr,e)}function _g(n,e){n.uniform4uiv(this.addr,e)}function xg(n,e,t){const i=this.cache,s=e.length,r=no(t,s);Rt(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Oh,r[o])}function yg(n,e,t){const i=this.cache,s=e.length,r=no(t,s);Rt(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Bh,r[o])}function Mg(n,e,t){const i=this.cache,s=e.length,r=no(t,s);Rt(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Hh,r[o])}function Sg(n,e,t){const i=this.cache,s=e.length,r=no(t,s);Rt(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||kh,r[o])}function bg(n){switch(n){case 5126:return sg;case 35664:return rg;case 35665:return og;case 35666:return ag;case 35674:return lg;case 35675:return cg;case 35676:return hg;case 5124:case 35670:return ug;case 35667:case 35671:return dg;case 35668:case 35672:return fg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return gg;case 36295:return vg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return Sg}}class Eg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ig(t.type)}}class wg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bg(t.type)}}class Tg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const Uo=/(\w+)(\])?(\[|\.)?/g;function ec(n,e){n.seq.push(e),n.map[e.id]=e}function Ag(n,e,t){const i=n.name,s=i.length;for(Uo.lastIndex=0;;){const r=Uo.exec(i),o=Uo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ec(t,c===void 0?new Eg(a,n,e):new wg(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Tg(a),ec(t,u)),t=u}}}class zr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Ag(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function tc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Cg=37297;let Rg=0;function Pg(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const nc=new Je;function Lg(n){it._getMatrix(nc,it.workingColorSpace,n);const e=`mat3( ${nc.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case to:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ic(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Pg(n.getShaderSource(e),o)}else return s}function Ig(n,e){const t=Lg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Dg(n,e){let t;switch(e){case Ud:t="Linear";break;case Nd:t="Reinhard";break;case zd:t="Cineon";break;case Fd:t="ACESFilmic";break;case kd:t="AgX";break;case uh:t="Neutral";break;case Od:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const wr=new N;function Ug(){it.getLuminanceCoefficients(wr);const n=wr.x.toFixed(4),e=wr.y.toFixed(4),t=wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ng(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function zg(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Fg(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Us(n){return n!==""}function sc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Og=/^[ \t]*#include +<([\w\d./]+)>/gm;function za(n){return n.replace(Og,Bg)}const kg=new Map;function Bg(n,e){let t=Qe[e];if(t===void 0){const i=kg.get(e);if(i!==void 0)t=Qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return za(t)}const Hg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oc(n){return n.replace(Hg,Vg)}function Vg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ac(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Gg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Wa?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===fd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Dn&&(e="SHADOWMAP_TYPE_VSM"),e}function Wg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case cs:case hs:e="ENVMAP_TYPE_CUBE";break;case eo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function qg(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case hs:e="ENVMAP_MODE_REFRACTION";break}return e}function Xg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case hh:e="ENVMAP_BLENDING_MULTIPLY";break;case Id:e="ENVMAP_BLENDING_MIX";break;case Dd:e="ENVMAP_BLENDING_ADD";break}return e}function $g(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Yg(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Gg(t),c=Wg(t),h=qg(t),u=Xg(t),f=$g(t),p=Ng(t),g=zg(r),x=s.createProgram();let m,d,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Us).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Us).join(`
`),d.length>0&&(d+=`
`)):(m=[ac(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),d=[ac(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?Qe.tonemapping_pars_fragment:"",t.toneMapping!==ni?Dg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,Ig("linearToOutputTexel",t.outputColorSpace),Ug(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Us).join(`
`)),o=za(o),o=sc(o,t),o=rc(o,t),a=za(a),a=sc(a,t),a=rc(a,t),o=oc(o),a=oc(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===yl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const S=_+m+o,v=_+d+a,z=tc(s,s.VERTEX_SHADER,S),I=tc(s,s.FRAGMENT_SHADER,v);s.attachShader(x,z),s.attachShader(x,I),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(P){if(n.debug.checkShaderErrors){const b=s.getProgramInfoLog(x).trim(),C=s.getShaderInfoLog(z).trim(),L=s.getShaderInfoLog(I).trim();let V=!0,F=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,z,I);else{const K=ic(s,z,"vertex"),W=ic(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+b+`
`+K+`
`+W)}else b!==""?console.warn("THREE.WebGLProgram: Program Info Log:",b):(C===""||L==="")&&(F=!1);F&&(P.diagnostics={runnable:V,programLog:b,vertexShader:{log:C,prefix:m},fragmentShader:{log:L,prefix:d}})}s.deleteShader(z),s.deleteShader(I),w=new zr(s,x),M=Fg(s,x)}let w;this.getUniforms=function(){return w===void 0&&A(this),w};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,Cg)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=z,this.fragmentShader=I,this}let jg=0;class Jg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Zg(e),t.set(e,i)),i}}class Zg{constructor(e){this.id=jg++,this.code=e,this.usedTimes=0}}function Kg(n,e,t,i,s,r,o){const a=new Qa,l=new Jg,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,y,P,b,C){const L=b.fog,V=C.geometry,F=M.isMeshStandardMaterial?b.environment:null,K=(M.isMeshStandardMaterial?t:e).get(M.envMap||F),W=K&&K.mapping===eo?K.image.height:null,$=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));const ue=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ve=ue!==void 0?ue.length:0;let Ie=0;V.morphAttributes.position!==void 0&&(Ie=1),V.morphAttributes.normal!==void 0&&(Ie=2),V.morphAttributes.color!==void 0&&(Ie=3);let Fe,ee,ae,be;if($){const ot=xn[$];Fe=ot.vertexShader,ee=ot.fragmentShader}else Fe=M.vertexShader,ee=M.fragmentShader,l.update(M),ae=l.getVertexShaderID(M),be=l.getFragmentShaderID(M);const he=n.getRenderTarget(),De=n.state.buffers.depth.getReversed(),le=C.isInstancedMesh===!0,Se=C.isBatchedMesh===!0,He=!!M.map,ne=!!M.matcap,re=!!K,U=!!M.aoMap,ze=!!M.lightMap,pe=!!M.bumpMap,Ue=!!M.normalMap,Me=!!M.displacementMap,Ve=!!M.emissiveMap,Pe=!!M.metalnessMap,D=!!M.roughnessMap,E=M.anisotropy>0,X=M.clearcoat>0,Z=M.dispersion>0,ie=M.iridescence>0,Q=M.sheen>0,Le=M.transmission>0,fe=E&&!!M.anisotropyMap,Re=X&&!!M.clearcoatMap,je=X&&!!M.clearcoatNormalMap,me=X&&!!M.clearcoatRoughnessMap,Ne=ie&&!!M.iridescenceMap,Be=ie&&!!M.iridescenceThicknessMap,Ge=Q&&!!M.sheenColorMap,Ae=Q&&!!M.sheenRoughnessMap,We=!!M.specularMap,$e=!!M.specularColorMap,nt=!!M.specularIntensityMap,k=Le&&!!M.transmissionMap,Ee=Le&&!!M.thicknessMap,te=!!M.gradientMap,ce=!!M.alphaMap,Ce=M.alphaTest>0,we=!!M.alphaHash,Ye=!!M.extensions;let gt=ni;M.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(gt=n.toneMapping);const yt={shaderID:$,shaderType:M.type,shaderName:M.name,vertexShader:Fe,fragmentShader:ee,defines:M.defines,customVertexShaderID:ae,customFragmentShaderID:be,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Se,batchingColor:Se&&C._colorsTexture!==null,instancing:le,instancingColor:le&&C.instanceColor!==null,instancingMorph:le&&C.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:he===null?n.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:ms,alphaToCoverage:!!M.alphaToCoverage,map:He,matcap:ne,envMap:re,envMapMode:re&&K.mapping,envMapCubeUVHeight:W,aoMap:U,lightMap:ze,bumpMap:pe,normalMap:Ue,displacementMap:f&&Me,emissiveMap:Ve,normalMapObjectSpace:Ue&&M.normalMapType===Gd,normalMapTangentSpace:Ue&&M.normalMapType===bh,metalnessMap:Pe,roughnessMap:D,anisotropy:E,anisotropyMap:fe,clearcoat:X,clearcoatMap:Re,clearcoatNormalMap:je,clearcoatRoughnessMap:me,dispersion:Z,iridescence:ie,iridescenceMap:Ne,iridescenceThicknessMap:Be,sheen:Q,sheenColorMap:Ge,sheenRoughnessMap:Ae,specularMap:We,specularColorMap:$e,specularIntensityMap:nt,transmission:Le,transmissionMap:k,thicknessMap:Ee,gradientMap:te,opaque:M.transparent===!1&&M.blending===ss&&M.alphaToCoverage===!1,alphaMap:ce,alphaTest:Ce,alphaHash:we,combine:M.combine,mapUv:He&&x(M.map.channel),aoMapUv:U&&x(M.aoMap.channel),lightMapUv:ze&&x(M.lightMap.channel),bumpMapUv:pe&&x(M.bumpMap.channel),normalMapUv:Ue&&x(M.normalMap.channel),displacementMapUv:Me&&x(M.displacementMap.channel),emissiveMapUv:Ve&&x(M.emissiveMap.channel),metalnessMapUv:Pe&&x(M.metalnessMap.channel),roughnessMapUv:D&&x(M.roughnessMap.channel),anisotropyMapUv:fe&&x(M.anisotropyMap.channel),clearcoatMapUv:Re&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:je&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&x(M.sheenRoughnessMap.channel),specularMapUv:We&&x(M.specularMap.channel),specularColorMapUv:$e&&x(M.specularColorMap.channel),specularIntensityMapUv:nt&&x(M.specularIntensityMap.channel),transmissionMapUv:k&&x(M.transmissionMap.channel),thicknessMapUv:Ee&&x(M.thicknessMap.channel),alphaMapUv:ce&&x(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ue||E),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!V.attributes.uv&&(He||ce),fog:!!L,useFog:M.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:De,skinning:C.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Ie,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:gt,decodeVideoTexture:He&&M.map.isVideoTexture===!0&&it.getTransfer(M.map.colorSpace)===ut,decodeVideoTextureEmissive:Ve&&M.emissiveMap.isVideoTexture===!0&&it.getTransfer(M.emissiveMap.colorSpace)===ut,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Kt,flipSided:M.side===Gt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ye&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&M.extensions.multiDraw===!0||Se)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return yt.vertexUv1s=c.has(1),yt.vertexUv2s=c.has(2),yt.vertexUv3s=c.has(3),c.clear(),yt}function d(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const P in M.defines)y.push(P),y.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(_(y,M),S(y,M),y.push(n.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function _(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function S(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){const y=g[M.type];let P;if(y){const b=xn[y];P=Nf.clone(b.uniforms)}else P=M.uniforms;return P}function z(M,y){let P;for(let b=0,C=h.length;b<C;b++){const L=h[b];if(L.cacheKey===y){P=L,++P.usedTimes;break}}return P===void 0&&(P=new Yg(n,y,M,r),h.push(P)),P}function I(M){if(--M.usedTimes===0){const y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function A(M){l.remove(M)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:z,releaseProgram:I,releaseShaderCache:A,programs:h,dispose:w}}function Qg(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function ev(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function lc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function cc(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,p,g,x,m){let d=n[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),e++,d}function a(u,f,p,g,x,m){const d=o(u,f,p,g,x,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(u,f,p,g,x,m){const d=o(u,f,p,g,x,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||ev),i.length>1&&i.sort(f||lc),s.length>1&&s.sort(f||lc)}function h(){for(let u=e,f=n.length;u<f;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function tv(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new cc,n.set(i,[o])):s>=r.length?(o=new cc,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function nv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Ze};break;case"SpotLight":t={position:new N,direction:new N,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function iv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let sv=0;function rv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ov(n){const e=new nv,t=iv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);const s=new N,r=new _t,o=new _t;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,_=0,S=0,v=0,z=0,I=0,A=0;c.sort(rv);for(let M=0,y=c.length;M<y;M++){const P=c[M],b=P.color,C=P.intensity,L=P.distance,V=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=b.r*C,u+=b.g*C,f+=b.b*C;else if(P.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(P.sh.coefficients[F],C);A++}else if(P.isDirectionalLight){const F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const K=P.shadow,W=t.get(P);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=V,i.directionalShadowMatrix[p]=P.shadow.matrix,_++}i.directional[p]=F,p++}else if(P.isSpotLight){const F=e.get(P);F.position.setFromMatrixPosition(P.matrixWorld),F.color.copy(b).multiplyScalar(C),F.distance=L,F.coneCos=Math.cos(P.angle),F.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),F.decay=P.decay,i.spot[x]=F;const K=P.shadow;if(P.map&&(i.spotLightMap[z]=P.map,z++,K.updateMatrices(P),P.castShadow&&I++),i.spotLightMatrix[x]=K.matrix,P.castShadow){const W=t.get(P);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=V,v++}x++}else if(P.isRectAreaLight){const F=e.get(P);F.color.copy(b).multiplyScalar(C),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=F,m++}else if(P.isPointLight){const F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),F.distance=P.distance,F.decay=P.decay,P.castShadow){const K=P.shadow,W=t.get(P);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,W.shadowCameraNear=K.camera.near,W.shadowCameraFar=K.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=P.shadow.matrix,S++}i.point[g]=F,g++}else if(P.isHemisphereLight){const F=e.get(P);F.skyColor.copy(P.color).multiplyScalar(C),F.groundColor.copy(P.groundColor).multiplyScalar(C),i.hemi[d]=F,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const w=i.hash;(w.directionalLength!==p||w.pointLength!==g||w.spotLength!==x||w.rectAreaLength!==m||w.hemiLength!==d||w.numDirectionalShadows!==_||w.numPointShadows!==S||w.numSpotShadows!==v||w.numSpotMaps!==z||w.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=v+z-I,i.spotLightMap.length=z,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=A,w.directionalLength=p,w.pointLength=g,w.spotLength=x,w.rectAreaLength=m,w.hemiLength=d,w.numDirectionalShadows=_,w.numPointShadows=S,w.numSpotShadows=v,w.numSpotMaps=z,w.numLightProbes=A,i.version=sv++)}function l(c,h){let u=0,f=0,p=0,g=0,x=0;const m=h.matrixWorldInverse;for(let d=0,_=c.length;d<_;d++){const S=c[d];if(S.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(S.isSpotLight){const v=i.spot[p];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(S.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){const v=i.hemi[x];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function hc(n){const e=new ov(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function av(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new hc(n),e.set(s,[a])):r>=o.length?(a=new hc(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}class lv extends Zs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class cv extends Zs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const hv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function dv(n,e,t){let i=new el;const s=new ye,r=new ye,o=new dt,a=new lv({depthPacking:Vd}),l=new cv,c={},h=t.maxTextureSize,u={[si]:Gt,[Gt]:si,[Kt]:Kt},f=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:hv,fragmentShader:uv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new $t;g.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ct(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wa;let d=this.type;this.render=function(I,A,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;const M=n.getRenderTarget(),y=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),b=n.state;b.setBlending(ti),b.buffers.color.setClear(1,1,1,1),b.buffers.depth.setTest(!0),b.setScissorTest(!1);const C=d!==Dn&&this.type===Dn,L=d===Dn&&this.type!==Dn;for(let V=0,F=I.length;V<F;V++){const K=I[V],W=K.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const $=W.getFrameExtents();if(s.multiply($),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,W.mapSize.y=r.y)),W.map===null||C===!0||L===!0){const ve=this.type!==Dn?{minFilter:fn,magFilter:fn}:{};W.map!==null&&W.map.dispose(),W.map=new Pi(s.x,s.y,ve),W.map.texture.name=K.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const ue=W.getViewportCount();for(let ve=0;ve<ue;ve++){const Ie=W.getViewport(ve);o.set(r.x*Ie.x,r.y*Ie.y,r.x*Ie.z,r.y*Ie.w),b.viewport(o),W.updateMatrices(K,ve),i=W.getFrustum(),v(A,w,W.camera,K,this.type)}W.isPointLightShadow!==!0&&this.type===Dn&&_(W,w),W.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(M,y,P)};function _(I,A){const w=e.update(x);f.defines.VSM_SAMPLES!==I.blurSamples&&(f.defines.VSM_SAMPLES=I.blurSamples,p.defines.VSM_SAMPLES=I.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Pi(s.x,s.y)),f.uniforms.shadow_pass.value=I.map.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(A,null,w,f,x,null),p.uniforms.shadow_pass.value=I.mapPass.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(A,null,w,p,x,null)}function S(I,A,w,M){let y=null;const P=w.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(P!==void 0)y=P;else if(y=w.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const b=y.uuid,C=A.uuid;let L=c[b];L===void 0&&(L={},c[b]=L);let V=L[C];V===void 0&&(V=y.clone(),L[C]=V,A.addEventListener("dispose",z)),y=V}if(y.visible=A.visible,y.wireframe=A.wireframe,M===Dn?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,w.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const b=n.properties.get(y);b.light=w}return y}function v(I,A,w,M,y){if(I.visible===!1)return;if(I.layers.test(A.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&y===Dn)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,I.matrixWorld);const C=e.update(I),L=I.material;if(Array.isArray(L)){const V=C.groups;for(let F=0,K=V.length;F<K;F++){const W=V[F],$=L[W.materialIndex];if($&&$.visible){const ue=S(I,$,M,y);I.onBeforeShadow(n,I,A,w,C,ue,W),n.renderBufferDirect(w,null,C,ue,I,W),I.onAfterShadow(n,I,A,w,C,ue,W)}}}else if(L.visible){const V=S(I,L,M,y);I.onBeforeShadow(n,I,A,w,C,V,null),n.renderBufferDirect(w,null,C,V,I,null),I.onAfterShadow(n,I,A,w,C,V,null)}}const b=I.children;for(let C=0,L=b.length;C<L;C++)v(b[C],A,w,M,y)}function z(I){I.target.removeEventListener("dispose",z);for(const w in c){const M=c[w],y=I.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}const fv={[Qo]:ea,[ta]:sa,[na]:ra,[ls]:ia,[ea]:Qo,[sa]:ta,[ra]:na,[ia]:ls};function pv(n,e){function t(){let k=!1;const Ee=new dt;let te=null;const ce=new dt(0,0,0,0);return{setMask:function(Ce){te!==Ce&&!k&&(n.colorMask(Ce,Ce,Ce,Ce),te=Ce)},setLocked:function(Ce){k=Ce},setClear:function(Ce,we,Ye,gt,yt){yt===!0&&(Ce*=gt,we*=gt,Ye*=gt),Ee.set(Ce,we,Ye,gt),ce.equals(Ee)===!1&&(n.clearColor(Ce,we,Ye,gt),ce.copy(Ee))},reset:function(){k=!1,te=null,ce.set(-1,0,0,0)}}}function i(){let k=!1,Ee=!1,te=null,ce=null,Ce=null;return{setReversed:function(we){if(Ee!==we){const Ye=e.get("EXT_clip_control");Ee?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);const gt=Ce;Ce=null,this.setClear(gt)}Ee=we},getReversed:function(){return Ee},setTest:function(we){we?he(n.DEPTH_TEST):De(n.DEPTH_TEST)},setMask:function(we){te!==we&&!k&&(n.depthMask(we),te=we)},setFunc:function(we){if(Ee&&(we=fv[we]),ce!==we){switch(we){case Qo:n.depthFunc(n.NEVER);break;case ea:n.depthFunc(n.ALWAYS);break;case ta:n.depthFunc(n.LESS);break;case ls:n.depthFunc(n.LEQUAL);break;case na:n.depthFunc(n.EQUAL);break;case ia:n.depthFunc(n.GEQUAL);break;case sa:n.depthFunc(n.GREATER);break;case ra:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ce=we}},setLocked:function(we){k=we},setClear:function(we){Ce!==we&&(Ee&&(we=1-we),n.clearDepth(we),Ce=we)},reset:function(){k=!1,te=null,ce=null,Ce=null,Ee=!1}}}function s(){let k=!1,Ee=null,te=null,ce=null,Ce=null,we=null,Ye=null,gt=null,yt=null;return{setTest:function(ot){k||(ot?he(n.STENCIL_TEST):De(n.STENCIL_TEST))},setMask:function(ot){Ee!==ot&&!k&&(n.stencilMask(ot),Ee=ot)},setFunc:function(ot,Ut,Qt){(te!==ot||ce!==Ut||Ce!==Qt)&&(n.stencilFunc(ot,Ut,Qt),te=ot,ce=Ut,Ce=Qt)},setOp:function(ot,Ut,Qt){(we!==ot||Ye!==Ut||gt!==Qt)&&(n.stencilOp(ot,Ut,Qt),we=ot,Ye=Ut,gt=Qt)},setLocked:function(ot){k=ot},setClear:function(ot){yt!==ot&&(n.clearStencil(ot),yt=ot)},reset:function(){k=!1,Ee=null,te=null,ce=null,Ce=null,we=null,Ye=null,gt=null,yt=null}}}const r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,_=null,S=null,v=null,z=null,I=null,A=new Ze(0,0,0),w=0,M=!1,y=null,P=null,b=null,C=null,L=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,K=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),F=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),F=K>=2);let $=null,ue={};const ve=n.getParameter(n.SCISSOR_BOX),Ie=n.getParameter(n.VIEWPORT),Fe=new dt().fromArray(ve),ee=new dt().fromArray(Ie);function ae(k,Ee,te,ce){const Ce=new Uint8Array(4),we=n.createTexture();n.bindTexture(k,we),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ye=0;Ye<te;Ye++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(Ee,0,n.RGBA,1,1,ce,0,n.RGBA,n.UNSIGNED_BYTE,Ce):n.texImage2D(Ee+Ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ce);return we}const be={};be[n.TEXTURE_2D]=ae(n.TEXTURE_2D,n.TEXTURE_2D,1),be[n.TEXTURE_CUBE_MAP]=ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[n.TEXTURE_2D_ARRAY]=ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),be[n.TEXTURE_3D]=ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(n.DEPTH_TEST),o.setFunc(ls),pe(!1),Ue(pl),he(n.CULL_FACE),U(ti);function he(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function De(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function le(k,Ee){return u[k]!==Ee?(n.bindFramebuffer(k,Ee),u[k]=Ee,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Ee),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Ee),!0):!1}function Se(k,Ee){let te=p,ce=!1;if(k){te=f.get(Ee),te===void 0&&(te=[],f.set(Ee,te));const Ce=k.textures;if(te.length!==Ce.length||te[0]!==n.COLOR_ATTACHMENT0){for(let we=0,Ye=Ce.length;we<Ye;we++)te[we]=n.COLOR_ATTACHMENT0+we;te.length=Ce.length,ce=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,ce=!0);ce&&n.drawBuffers(te)}function He(k){return g!==k?(n.useProgram(k),g=k,!0):!1}const ne={[Si]:n.FUNC_ADD,[md]:n.FUNC_SUBTRACT,[gd]:n.FUNC_REVERSE_SUBTRACT};ne[vd]=n.MIN,ne[_d]=n.MAX;const re={[xd]:n.ZERO,[yd]:n.ONE,[Md]:n.SRC_COLOR,[Zo]:n.SRC_ALPHA,[Ad]:n.SRC_ALPHA_SATURATE,[wd]:n.DST_COLOR,[bd]:n.DST_ALPHA,[Sd]:n.ONE_MINUS_SRC_COLOR,[Ko]:n.ONE_MINUS_SRC_ALPHA,[Td]:n.ONE_MINUS_DST_COLOR,[Ed]:n.ONE_MINUS_DST_ALPHA,[Cd]:n.CONSTANT_COLOR,[Rd]:n.ONE_MINUS_CONSTANT_COLOR,[Pd]:n.CONSTANT_ALPHA,[Ld]:n.ONE_MINUS_CONSTANT_ALPHA};function U(k,Ee,te,ce,Ce,we,Ye,gt,yt,ot){if(k===ti){x===!0&&(De(n.BLEND),x=!1);return}if(x===!1&&(he(n.BLEND),x=!0),k!==pd){if(k!==m||ot!==M){if((d!==Si||v!==Si)&&(n.blendEquation(n.FUNC_ADD),d=Si,v=Si),ot)switch(k){case ss:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ml:n.blendFunc(n.ONE,n.ONE);break;case gl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ss:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ml:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case gl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}_=null,S=null,z=null,I=null,A.set(0,0,0),w=0,m=k,M=ot}return}Ce=Ce||Ee,we=we||te,Ye=Ye||ce,(Ee!==d||Ce!==v)&&(n.blendEquationSeparate(ne[Ee],ne[Ce]),d=Ee,v=Ce),(te!==_||ce!==S||we!==z||Ye!==I)&&(n.blendFuncSeparate(re[te],re[ce],re[we],re[Ye]),_=te,S=ce,z=we,I=Ye),(gt.equals(A)===!1||yt!==w)&&(n.blendColor(gt.r,gt.g,gt.b,yt),A.copy(gt),w=yt),m=k,M=!1}function ze(k,Ee){k.side===Kt?De(n.CULL_FACE):he(n.CULL_FACE);let te=k.side===Gt;Ee&&(te=!te),pe(te),k.blending===ss&&k.transparent===!1?U(ti):U(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const ce=k.stencilWrite;a.setTest(ce),ce&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ve(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):De(n.SAMPLE_ALPHA_TO_COVERAGE)}function pe(k){y!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),y=k)}function Ue(k){k!==ud?(he(n.CULL_FACE),k!==P&&(k===pl?n.cullFace(n.BACK):k===dd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):De(n.CULL_FACE),P=k}function Me(k){k!==b&&(F&&n.lineWidth(k),b=k)}function Ve(k,Ee,te){k?(he(n.POLYGON_OFFSET_FILL),(C!==Ee||L!==te)&&(n.polygonOffset(Ee,te),C=Ee,L=te)):De(n.POLYGON_OFFSET_FILL)}function Pe(k){k?he(n.SCISSOR_TEST):De(n.SCISSOR_TEST)}function D(k){k===void 0&&(k=n.TEXTURE0+V-1),$!==k&&(n.activeTexture(k),$=k)}function E(k,Ee,te){te===void 0&&($===null?te=n.TEXTURE0+V-1:te=$);let ce=ue[te];ce===void 0&&(ce={type:void 0,texture:void 0},ue[te]=ce),(ce.type!==k||ce.texture!==Ee)&&($!==te&&(n.activeTexture(te),$=te),n.bindTexture(k,Ee||be[k]),ce.type=k,ce.texture=Ee)}function X(){const k=ue[$];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Z(){try{n.compressedTexImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ie(){try{n.compressedTexImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{n.texSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Le(){try{n.texSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function fe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Re(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function je(){try{n.texStorage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function me(){try{n.texStorage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ne(){try{n.texImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Be(){try{n.texImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ge(k){Fe.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Fe.copy(k))}function Ae(k){ee.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),ee.copy(k))}function We(k,Ee){let te=c.get(Ee);te===void 0&&(te=new WeakMap,c.set(Ee,te));let ce=te.get(k);ce===void 0&&(ce=n.getUniformBlockIndex(Ee,k.name),te.set(k,ce))}function $e(k,Ee){const ce=c.get(Ee).get(k);l.get(Ee)!==ce&&(n.uniformBlockBinding(Ee,ce,k.__bindingPointIndex),l.set(Ee,ce))}function nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},$=null,ue={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,_=null,S=null,v=null,z=null,I=null,A=new Ze(0,0,0),w=0,M=!1,y=null,P=null,b=null,C=null,L=null,Fe.set(0,0,n.canvas.width,n.canvas.height),ee.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:De,bindFramebuffer:le,drawBuffers:Se,useProgram:He,setBlending:U,setMaterial:ze,setFlipSided:pe,setCullFace:Ue,setLineWidth:Me,setPolygonOffset:Ve,setScissorTest:Pe,activeTexture:D,bindTexture:E,unbindTexture:X,compressedTexImage2D:Z,compressedTexImage3D:ie,texImage2D:Ne,texImage3D:Be,updateUBOMapping:We,uniformBlockBinding:$e,texStorage2D:je,texStorage3D:me,texSubImage2D:Q,texSubImage3D:Le,compressedTexSubImage2D:fe,compressedTexSubImage3D:Re,scissor:Ge,viewport:Ae,reset:nt}}function uc(n,e,t,i){const s=mv(i);switch(t){case gh:return n*e;case _h:return n*e;case xh:return n*e*2;case yh:return n*e/s.components*s.byteLength;case Ya:return n*e/s.components*s.byteLength;case Mh:return n*e*2/s.components*s.byteLength;case ja:return n*e*2/s.components*s.byteLength;case vh:return n*e*3/s.components*s.byteLength;case dn:return n*e*4/s.components*s.byteLength;case Ja:return n*e*4/s.components*s.byteLength;case Lr:case Ir:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Dr:case Ur:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ha:case da:return Math.max(n,16)*Math.max(e,8)/4;case ca:case ua:return Math.max(n,8)*Math.max(e,8)/2;case fa:case pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case va:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case _a:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case xa:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ya:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ma:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Sa:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ba:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ea:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case wa:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ta:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Aa:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ca:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ra:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Nr:case Pa:case La:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Sh:case Ia:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Da:case Ua:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mv(n){switch(n){case kn:case fh:return{byteLength:1,components:1};case Ws:case ph:case Js:return{byteLength:2,components:1};case Xa:case $a:return{byteLength:2,components:4};case Ri:case qa:case zn:return{byteLength:4,components:1};case mh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function gv(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,E){return p?new OffscreenCanvas(D,E):$r("canvas")}function x(D,E,X){let Z=1;const ie=Pe(D);if((ie.width>X||ie.height>X)&&(Z=X/Math.max(ie.width,ie.height)),Z<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Q=Math.floor(Z*ie.width),Le=Math.floor(Z*ie.height);u===void 0&&(u=g(Q,Le));const fe=E?g(Q,Le):u;return fe.width=Q,fe.height=Le,fe.getContext("2d").drawImage(D,0,0,Q,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Q+"x"+Le+")."),fe}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),D;return D}function m(D){return D.generateMipmaps}function d(D){n.generateMipmap(D)}function _(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(D,E,X,Z,ie=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Q=E;if(E===n.RED&&(X===n.FLOAT&&(Q=n.R32F),X===n.HALF_FLOAT&&(Q=n.R16F),X===n.UNSIGNED_BYTE&&(Q=n.R8)),E===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.R8UI),X===n.UNSIGNED_SHORT&&(Q=n.R16UI),X===n.UNSIGNED_INT&&(Q=n.R32UI),X===n.BYTE&&(Q=n.R8I),X===n.SHORT&&(Q=n.R16I),X===n.INT&&(Q=n.R32I)),E===n.RG&&(X===n.FLOAT&&(Q=n.RG32F),X===n.HALF_FLOAT&&(Q=n.RG16F),X===n.UNSIGNED_BYTE&&(Q=n.RG8)),E===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.RG8UI),X===n.UNSIGNED_SHORT&&(Q=n.RG16UI),X===n.UNSIGNED_INT&&(Q=n.RG32UI),X===n.BYTE&&(Q=n.RG8I),X===n.SHORT&&(Q=n.RG16I),X===n.INT&&(Q=n.RG32I)),E===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),X===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),X===n.UNSIGNED_INT&&(Q=n.RGB32UI),X===n.BYTE&&(Q=n.RGB8I),X===n.SHORT&&(Q=n.RGB16I),X===n.INT&&(Q=n.RGB32I)),E===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),X===n.UNSIGNED_INT&&(Q=n.RGBA32UI),X===n.BYTE&&(Q=n.RGBA8I),X===n.SHORT&&(Q=n.RGBA16I),X===n.INT&&(Q=n.RGBA32I)),E===n.RGB&&X===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),E===n.RGBA){const Le=ie?to:it.getTransfer(Z);X===n.FLOAT&&(Q=n.RGBA32F),X===n.HALF_FLOAT&&(Q=n.RGBA16F),X===n.UNSIGNED_BYTE&&(Q=Le===ut?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function v(D,E){let X;return D?E===null||E===Ri||E===us?X=n.DEPTH24_STENCIL8:E===zn?X=n.DEPTH32F_STENCIL8:E===Ws&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ri||E===us?X=n.DEPTH_COMPONENT24:E===zn?X=n.DEPTH_COMPONENT32F:E===Ws&&(X=n.DEPTH_COMPONENT16),X}function z(D,E){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==fn&&D.minFilter!==Mn?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function I(D){const E=D.target;E.removeEventListener("dispose",I),w(E),E.isVideoTexture&&h.delete(E)}function A(D){const E=D.target;E.removeEventListener("dispose",A),y(E)}function w(D){const E=i.get(D);if(E.__webglInit===void 0)return;const X=D.source,Z=f.get(X);if(Z){const ie=Z[E.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&M(D),Object.keys(Z).length===0&&f.delete(X)}i.remove(D)}function M(D){const E=i.get(D);n.deleteTexture(E.__webglTexture);const X=D.source,Z=f.get(X);delete Z[E.__cacheKey],o.memory.textures--}function y(D){const E=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let ie=0;ie<E.__webglFramebuffer[Z].length;ie++)n.deleteFramebuffer(E.__webglFramebuffer[Z][ie]);else n.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)n.deleteFramebuffer(E.__webglFramebuffer[Z]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const X=D.textures;for(let Z=0,ie=X.length;Z<ie;Z++){const Q=i.get(X[Z]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(X[Z])}i.remove(D)}let P=0;function b(){P=0}function C(){const D=P;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),P+=1,D}function L(D){const E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function V(D,E){const X=i.get(D);if(D.isVideoTexture&&Me(D),D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){const Z=D.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(X,D,E);return}}t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+E)}function F(D,E){const X=i.get(D);if(D.version>0&&X.__version!==D.version){ee(X,D,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+E)}function K(D,E){const X=i.get(D);if(D.version>0&&X.__version!==D.version){ee(X,D,E);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+E)}function W(D,E){const X=i.get(D);if(D.version>0&&X.__version!==D.version){ae(X,D,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+E)}const $={[qr]:n.REPEAT,[Ai]:n.CLAMP_TO_EDGE,[la]:n.MIRRORED_REPEAT},ue={[fn]:n.NEAREST,[Bd]:n.NEAREST_MIPMAP_NEAREST,[rr]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[ao]:n.LINEAR_MIPMAP_NEAREST,[Ci]:n.LINEAR_MIPMAP_LINEAR},ve={[Wd]:n.NEVER,[Jd]:n.ALWAYS,[qd]:n.LESS,[Eh]:n.LEQUAL,[Xd]:n.EQUAL,[jd]:n.GEQUAL,[$d]:n.GREATER,[Yd]:n.NOTEQUAL};function Ie(D,E){if(E.type===zn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Mn||E.magFilter===ao||E.magFilter===rr||E.magFilter===Ci||E.minFilter===Mn||E.minFilter===ao||E.minFilter===rr||E.minFilter===Ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,$[E.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,$[E.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,$[E.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,ue[E.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,ue[E.minFilter]),E.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,ve[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===fn||E.minFilter!==rr&&E.minFilter!==Ci||E.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Fe(D,E){let X=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",I));const Z=E.source;let ie=f.get(Z);ie===void 0&&(ie={},f.set(Z,ie));const Q=L(E);if(Q!==D.__cacheKey){ie[Q]===void 0&&(ie[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ie[Q].usedTimes++;const Le=ie[D.__cacheKey];Le!==void 0&&(ie[D.__cacheKey].usedTimes--,Le.usedTimes===0&&M(E)),D.__cacheKey=Q,D.__webglTexture=ie[Q].texture}return X}function ee(D,E,X){let Z=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Z=n.TEXTURE_3D);const ie=Fe(D,E),Q=E.source;t.bindTexture(Z,D.__webglTexture,n.TEXTURE0+X);const Le=i.get(Q);if(Q.version!==Le.__version||ie===!0){t.activeTexture(n.TEXTURE0+X);const fe=it.getPrimaries(it.workingColorSpace),Re=E.colorSpace===Kn?null:it.getPrimaries(E.colorSpace),je=E.colorSpace===Kn||fe===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let me=x(E.image,!1,s.maxTextureSize);me=Ve(E,me);const Ne=r.convert(E.format,E.colorSpace),Be=r.convert(E.type);let Ge=S(E.internalFormat,Ne,Be,E.colorSpace,E.isVideoTexture);Ie(Z,E);let Ae;const We=E.mipmaps,$e=E.isVideoTexture!==!0,nt=Le.__version===void 0||ie===!0,k=Q.dataReady,Ee=z(E,me);if(E.isDepthTexture)Ge=v(E.format===ds,E.type),nt&&($e?t.texStorage2D(n.TEXTURE_2D,1,Ge,me.width,me.height):t.texImage2D(n.TEXTURE_2D,0,Ge,me.width,me.height,0,Ne,Be,null));else if(E.isDataTexture)if(We.length>0){$e&&nt&&t.texStorage2D(n.TEXTURE_2D,Ee,Ge,We[0].width,We[0].height);for(let te=0,ce=We.length;te<ce;te++)Ae=We[te],$e?k&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,Ae.width,Ae.height,Ne,Be,Ae.data):t.texImage2D(n.TEXTURE_2D,te,Ge,Ae.width,Ae.height,0,Ne,Be,Ae.data);E.generateMipmaps=!1}else $e?(nt&&t.texStorage2D(n.TEXTURE_2D,Ee,Ge,me.width,me.height),k&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me.width,me.height,Ne,Be,me.data)):t.texImage2D(n.TEXTURE_2D,0,Ge,me.width,me.height,0,Ne,Be,me.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){$e&&nt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,Ge,We[0].width,We[0].height,me.depth);for(let te=0,ce=We.length;te<ce;te++)if(Ae=We[te],E.format!==dn)if(Ne!==null)if($e){if(k)if(E.layerUpdates.size>0){const Ce=uc(Ae.width,Ae.height,E.format,E.type);for(const we of E.layerUpdates){const Ye=Ae.data.subarray(we*Ce/Ae.data.BYTES_PER_ELEMENT,(we+1)*Ce/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,we,Ae.width,Ae.height,1,Ne,Ye)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,Ae.width,Ae.height,me.depth,Ne,Ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,Ge,Ae.width,Ae.height,me.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?k&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,Ae.width,Ae.height,me.depth,Ne,Be,Ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,Ge,Ae.width,Ae.height,me.depth,0,Ne,Be,Ae.data)}else{$e&&nt&&t.texStorage2D(n.TEXTURE_2D,Ee,Ge,We[0].width,We[0].height);for(let te=0,ce=We.length;te<ce;te++)Ae=We[te],E.format!==dn?Ne!==null?$e?k&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,Ae.width,Ae.height,Ne,Ae.data):t.compressedTexImage2D(n.TEXTURE_2D,te,Ge,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?k&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,Ae.width,Ae.height,Ne,Be,Ae.data):t.texImage2D(n.TEXTURE_2D,te,Ge,Ae.width,Ae.height,0,Ne,Be,Ae.data)}else if(E.isDataArrayTexture)if($e){if(nt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,Ge,me.width,me.height,me.depth),k)if(E.layerUpdates.size>0){const te=uc(me.width,me.height,E.format,E.type);for(const ce of E.layerUpdates){const Ce=me.data.subarray(ce*te/me.data.BYTES_PER_ELEMENT,(ce+1)*te/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ce,me.width,me.height,1,Ne,Be,Ce)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ne,Be,me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ge,me.width,me.height,me.depth,0,Ne,Be,me.data);else if(E.isData3DTexture)$e?(nt&&t.texStorage3D(n.TEXTURE_3D,Ee,Ge,me.width,me.height,me.depth),k&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ne,Be,me.data)):t.texImage3D(n.TEXTURE_3D,0,Ge,me.width,me.height,me.depth,0,Ne,Be,me.data);else if(E.isFramebufferTexture){if(nt)if($e)t.texStorage2D(n.TEXTURE_2D,Ee,Ge,me.width,me.height);else{let te=me.width,ce=me.height;for(let Ce=0;Ce<Ee;Ce++)t.texImage2D(n.TEXTURE_2D,Ce,Ge,te,ce,0,Ne,Be,null),te>>=1,ce>>=1}}else if(We.length>0){if($e&&nt){const te=Pe(We[0]);t.texStorage2D(n.TEXTURE_2D,Ee,Ge,te.width,te.height)}for(let te=0,ce=We.length;te<ce;te++)Ae=We[te],$e?k&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,Ne,Be,Ae):t.texImage2D(n.TEXTURE_2D,te,Ge,Ne,Be,Ae);E.generateMipmaps=!1}else if($e){if(nt){const te=Pe(me);t.texStorage2D(n.TEXTURE_2D,Ee,Ge,te.width,te.height)}k&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ne,Be,me)}else t.texImage2D(n.TEXTURE_2D,0,Ge,Ne,Be,me);m(E)&&d(Z),Le.__version=Q.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function ae(D,E,X){if(E.image.length!==6)return;const Z=Fe(D,E),ie=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+X);const Q=i.get(ie);if(ie.version!==Q.__version||Z===!0){t.activeTexture(n.TEXTURE0+X);const Le=it.getPrimaries(it.workingColorSpace),fe=E.colorSpace===Kn?null:it.getPrimaries(E.colorSpace),Re=E.colorSpace===Kn||Le===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const je=E.isCompressedTexture||E.image[0].isCompressedTexture,me=E.image[0]&&E.image[0].isDataTexture,Ne=[];for(let ce=0;ce<6;ce++)!je&&!me?Ne[ce]=x(E.image[ce],!0,s.maxCubemapSize):Ne[ce]=me?E.image[ce].image:E.image[ce],Ne[ce]=Ve(E,Ne[ce]);const Be=Ne[0],Ge=r.convert(E.format,E.colorSpace),Ae=r.convert(E.type),We=S(E.internalFormat,Ge,Ae,E.colorSpace),$e=E.isVideoTexture!==!0,nt=Q.__version===void 0||Z===!0,k=ie.dataReady;let Ee=z(E,Be);Ie(n.TEXTURE_CUBE_MAP,E);let te;if(je){$e&&nt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,We,Be.width,Be.height);for(let ce=0;ce<6;ce++){te=Ne[ce].mipmaps;for(let Ce=0;Ce<te.length;Ce++){const we=te[Ce];E.format!==dn?Ge!==null?$e?k&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce,0,0,we.width,we.height,Ge,we.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce,We,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce,0,0,we.width,we.height,Ge,Ae,we.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce,We,we.width,we.height,0,Ge,Ae,we.data)}}}else{if(te=E.mipmaps,$e&&nt){te.length>0&&Ee++;const ce=Pe(Ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,We,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(me){$e?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ne[ce].width,Ne[ce].height,Ge,Ae,Ne[ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,We,Ne[ce].width,Ne[ce].height,0,Ge,Ae,Ne[ce].data);for(let Ce=0;Ce<te.length;Ce++){const Ye=te[Ce].image[ce].image;$e?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce+1,0,0,Ye.width,Ye.height,Ge,Ae,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce+1,We,Ye.width,Ye.height,0,Ge,Ae,Ye.data)}}else{$e?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ge,Ae,Ne[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,We,Ge,Ae,Ne[ce]);for(let Ce=0;Ce<te.length;Ce++){const we=te[Ce];$e?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce+1,0,0,Ge,Ae,we.image[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce+1,We,Ge,Ae,we.image[ce])}}}m(E)&&d(n.TEXTURE_CUBE_MAP),Q.__version=ie.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function be(D,E,X,Z,ie,Q){const Le=r.convert(X.format,X.colorSpace),fe=r.convert(X.type),Re=S(X.internalFormat,Le,fe,X.colorSpace),je=i.get(E),me=i.get(X);if(me.__renderTarget=E,!je.__hasExternalTextures){const Ne=Math.max(1,E.width>>Q),Be=Math.max(1,E.height>>Q);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,Q,Re,Ne,Be,E.depth,0,Le,fe,null):t.texImage2D(ie,Q,Re,Ne,Be,0,Le,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),Ue(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,ie,me.__webglTexture,0,pe(E)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,ie,me.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function he(D,E,X){if(n.bindRenderbuffer(n.RENDERBUFFER,D),E.depthBuffer){const Z=E.depthTexture,ie=Z&&Z.isDepthTexture?Z.type:null,Q=v(E.stencilBuffer,ie),Le=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=pe(E);Ue(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,Q,E.width,E.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,Q,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Q,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Le,n.RENDERBUFFER,D)}else{const Z=E.textures;for(let ie=0;ie<Z.length;ie++){const Q=Z[ie],Le=r.convert(Q.format,Q.colorSpace),fe=r.convert(Q.type),Re=S(Q.internalFormat,Le,fe,Q.colorSpace),je=pe(E);X&&Ue(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,je,Re,E.width,E.height):Ue(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,je,Re,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Re,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function De(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(E.depthTexture);Z.__renderTarget=E,(!Z.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),V(E.depthTexture,0);const ie=Z.__webglTexture,Q=pe(E);if(E.depthTexture.format===rs)Ue(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(E.depthTexture.format===ds)Ue(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function le(D){const E=i.get(D),X=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){const Z=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Z){const ie=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Z.removeEventListener("dispose",ie)};Z.addEventListener("dispose",ie),E.__depthDisposeCallback=ie}E.__boundDepthTexture=Z}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");De(E.__webglFramebuffer,D)}else if(X){E.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[Z]),E.__webglDepthbuffer[Z]===void 0)E.__webglDepthbuffer[Z]=n.createRenderbuffer(),he(E.__webglDepthbuffer[Z],D,!1);else{const ie=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),he(E.__webglDepthbuffer,D,!1);else{const Z=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,ie)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(D,E,X){const Z=i.get(D);E!==void 0&&be(Z.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&le(D)}function He(D){const E=D.texture,X=i.get(D),Z=i.get(E);D.addEventListener("dispose",A);const ie=D.textures,Q=D.isWebGLCubeRenderTarget===!0,Le=ie.length>1;if(Le||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=E.version,o.memory.textures++),Q){X.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer[fe]=[];for(let Re=0;Re<E.mipmaps.length;Re++)X.__webglFramebuffer[fe][Re]=n.createFramebuffer()}else X.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer=[];for(let fe=0;fe<E.mipmaps.length;fe++)X.__webglFramebuffer[fe]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Le)for(let fe=0,Re=ie.length;fe<Re;fe++){const je=i.get(ie[fe]);je.__webglTexture===void 0&&(je.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&Ue(D)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let fe=0;fe<ie.length;fe++){const Re=ie[fe];X.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[fe]);const je=r.convert(Re.format,Re.colorSpace),me=r.convert(Re.type),Ne=S(Re.internalFormat,je,me,Re.colorSpace,D.isXRRenderTarget===!0),Be=pe(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,Ne,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,X.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),he(X.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Ie(n.TEXTURE_CUBE_MAP,E);for(let fe=0;fe<6;fe++)if(E.mipmaps&&E.mipmaps.length>0)for(let Re=0;Re<E.mipmaps.length;Re++)be(X.__webglFramebuffer[fe][Re],D,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Re);else be(X.__webglFramebuffer[fe],D,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(E)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let fe=0,Re=ie.length;fe<Re;fe++){const je=ie[fe],me=i.get(je);t.bindTexture(n.TEXTURE_2D,me.__webglTexture),Ie(n.TEXTURE_2D,je),be(X.__webglFramebuffer,D,je,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,0),m(je)&&d(n.TEXTURE_2D)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(fe=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,Z.__webglTexture),Ie(fe,E),E.mipmaps&&E.mipmaps.length>0)for(let Re=0;Re<E.mipmaps.length;Re++)be(X.__webglFramebuffer[Re],D,E,n.COLOR_ATTACHMENT0,fe,Re);else be(X.__webglFramebuffer,D,E,n.COLOR_ATTACHMENT0,fe,0);m(E)&&d(fe),t.unbindTexture()}D.depthBuffer&&le(D)}function ne(D){const E=D.textures;for(let X=0,Z=E.length;X<Z;X++){const ie=E[X];if(m(ie)){const Q=_(D),Le=i.get(ie).__webglTexture;t.bindTexture(Q,Le),d(Q),t.unbindTexture()}}}const re=[],U=[];function ze(D){if(D.samples>0){if(Ue(D)===!1){const E=D.textures,X=D.width,Z=D.height;let ie=n.COLOR_BUFFER_BIT;const Q=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=i.get(D),fe=E.length>1;if(fe)for(let Re=0;Re<E.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Re=0;Re<E.length;Re++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Re]);const je=i.get(E[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,je,0)}n.blitFramebuffer(0,0,X,Z,0,0,X,Z,ie,n.NEAREST),l===!0&&(re.length=0,U.length=0,re.push(n.COLOR_ATTACHMENT0+Re),D.depthBuffer&&D.resolveDepthBuffer===!1&&(re.push(Q),U.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,U)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Re=0;Re<E.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Re]);const je=i.get(E[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,je,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const E=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function pe(D){return Math.min(s.maxSamples,D.samples)}function Ue(D){const E=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Me(D){const E=o.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function Ve(D,E){const X=D.colorSpace,Z=D.format,ie=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||X!==ms&&X!==Kn&&(it.getTransfer(X)===ut?(Z!==dn||ie!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),E}function Pe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=b,this.setTexture2D=V,this.setTexture2DArray=F,this.setTexture3D=K,this.setTextureCube=W,this.rebindTextures=Se,this.setupRenderTarget=He,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Ue}function vv(n,e){function t(i,s=Kn){let r;const o=it.getTransfer(s);if(i===kn)return n.UNSIGNED_BYTE;if(i===Xa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$a)return n.UNSIGNED_SHORT_5_5_5_1;if(i===mh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fh)return n.BYTE;if(i===ph)return n.SHORT;if(i===Ws)return n.UNSIGNED_SHORT;if(i===qa)return n.INT;if(i===Ri)return n.UNSIGNED_INT;if(i===zn)return n.FLOAT;if(i===Js)return n.HALF_FLOAT;if(i===gh)return n.ALPHA;if(i===vh)return n.RGB;if(i===dn)return n.RGBA;if(i===_h)return n.LUMINANCE;if(i===xh)return n.LUMINANCE_ALPHA;if(i===rs)return n.DEPTH_COMPONENT;if(i===ds)return n.DEPTH_STENCIL;if(i===yh)return n.RED;if(i===Ya)return n.RED_INTEGER;if(i===Mh)return n.RG;if(i===ja)return n.RG_INTEGER;if(i===Ja)return n.RGBA_INTEGER;if(i===Lr||i===Ir||i===Dr||i===Ur)if(o===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ca||i===ha||i===ua||i===da)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ca)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ha)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ua)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===da)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fa||i===pa||i===ma)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===fa||i===pa)return o===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ma)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ga||i===va||i===_a||i===xa||i===ya||i===Ma||i===Sa||i===ba||i===Ea||i===wa||i===Ta||i===Aa||i===Ca||i===Ra)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ga)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===va)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_a)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xa)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ya)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ma)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sa)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ba)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ea)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wa)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ta)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Aa)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ca)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ra)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Nr||i===Pa||i===La)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Nr)return o===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===La)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sh||i===Ia||i===Da||i===Ua)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Nr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ia)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ua)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===us?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class _v extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ns extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xv={type:"move"};class No{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ns,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ns,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ns,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,i),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ns;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Sv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new Wt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ri({vertexShader:yv,fragmentShader:Mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new ai(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class bv extends gs{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null;const x=new Sv,m=t.getContextAttributes();let d=null,_=null;const S=[],v=[],z=new ye;let I=null;const A=new Zt;A.viewport=new dt;const w=new Zt;w.viewport=new dt;const M=[A,w],y=new _v;let P=null,b=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ae=S[ee];return ae===void 0&&(ae=new No,S[ee]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(ee){let ae=S[ee];return ae===void 0&&(ae=new No,S[ee]=ae),ae.getGripSpace()},this.getHand=function(ee){let ae=S[ee];return ae===void 0&&(ae=new No,S[ee]=ae),ae.getHandSpace()};function C(ee){const ae=v.indexOf(ee.inputSource);if(ae===-1)return;const be=S[ae];be!==void 0&&(be.update(ee.inputSource,ee.frame,c||o),be.dispatchEvent({type:ee.type,data:ee.inputSource}))}function L(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",V);for(let ee=0;ee<S.length;ee++){const ae=v[ee];ae!==null&&(v[ee]=null,S[ee].disconnect(ae))}P=null,b=null,x.reset(),e.setRenderTarget(d),p=null,f=null,u=null,s=null,_=null,Fe.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(z.width,z.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",L),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(z),s.renderState.layers===void 0){const ae={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Pi(p.framebufferWidth,p.framebufferHeight,{format:dn,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ae=null,be=null,he=null;m.depth&&(he=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=m.stencil?ds:rs,be=m.stencil?us:Ri);const De={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(De),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Pi(f.textureWidth,f.textureHeight,{format:dn,type:kn,depthTexture:new Fh(f.textureWidth,f.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Fe.setContext(s),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(ee){for(let ae=0;ae<ee.removed.length;ae++){const be=ee.removed[ae],he=v.indexOf(be);he>=0&&(v[he]=null,S[he].disconnect(be))}for(let ae=0;ae<ee.added.length;ae++){const be=ee.added[ae];let he=v.indexOf(be);if(he===-1){for(let le=0;le<S.length;le++)if(le>=v.length){v.push(be),he=le;break}else if(v[le]===null){v[le]=be,he=le;break}if(he===-1)break}const De=S[he];De&&De.connect(be)}}const F=new N,K=new N;function W(ee,ae,be){F.setFromMatrixPosition(ae.matrixWorld),K.setFromMatrixPosition(be.matrixWorld);const he=F.distanceTo(K),De=ae.projectionMatrix.elements,le=be.projectionMatrix.elements,Se=De[14]/(De[10]-1),He=De[14]/(De[10]+1),ne=(De[9]+1)/De[5],re=(De[9]-1)/De[5],U=(De[8]-1)/De[0],ze=(le[8]+1)/le[0],pe=Se*U,Ue=Se*ze,Me=he/(-U+ze),Ve=Me*-U;if(ae.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(Ve),ee.translateZ(Me),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),De[10]===-1)ee.projectionMatrix.copy(ae.projectionMatrix),ee.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{const Pe=Se+Me,D=He+Me,E=pe-Ve,X=Ue+(he-Ve),Z=ne*He/D*Pe,ie=re*He/D*Pe;ee.projectionMatrix.makePerspective(E,X,Z,ie,Pe,D),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function $(ee,ae){ae===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ae.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let ae=ee.near,be=ee.far;x.texture!==null&&(x.depthNear>0&&(ae=x.depthNear),x.depthFar>0&&(be=x.depthFar)),y.near=w.near=A.near=ae,y.far=w.far=A.far=be,(P!==y.near||b!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,b=y.far),A.layers.mask=ee.layers.mask|2,w.layers.mask=ee.layers.mask|4,y.layers.mask=A.layers.mask|w.layers.mask;const he=ee.parent,De=y.cameras;$(y,he);for(let le=0;le<De.length;le++)$(De[le],he);De.length===2?W(y,A,w):y.projectionMatrix.copy(A.projectionMatrix),ue(ee,y,he)};function ue(ee,ae,be){be===null?ee.matrix.copy(ae.matrixWorld):(ee.matrix.copy(be.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ae.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ae.projectionMatrix),ee.projectionMatrixInverse.copy(ae.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=qs*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(ee){l=ee,f!==null&&(f.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let ve=null;function Ie(ee,ae){if(h=ae.getViewerPose(c||o),g=ae,h!==null){const be=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let he=!1;be.length!==y.cameras.length&&(y.cameras.length=0,he=!0);for(let le=0;le<be.length;le++){const Se=be[le];let He=null;if(p!==null)He=p.getViewport(Se);else{const re=u.getViewSubImage(f,Se);He=re.viewport,le===0&&(e.setRenderTargetTextures(_,re.colorTexture,f.ignoreDepthValues?void 0:re.depthStencilTexture),e.setRenderTarget(_))}let ne=M[le];ne===void 0&&(ne=new Zt,ne.layers.enable(le),ne.viewport=new dt,M[le]=ne),ne.matrix.fromArray(Se.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Se.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(He.x,He.y,He.width,He.height),le===0&&(y.matrix.copy(ne.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),he===!0&&y.cameras.push(ne)}const De=s.enabledFeatures;if(De&&De.includes("depth-sensing")){const le=u.getDepthInformation(be[0]);le&&le.isValid&&le.texture&&x.init(e,le,s.renderState)}}for(let be=0;be<S.length;be++){const he=v[be],De=S[be];he!==null&&De!==void 0&&De.update(he,ae,c||o)}ve&&ve(ee,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),g=null}const Fe=new Nh;Fe.setAnimationLoop(Ie),this.setAnimationLoop=function(ee){ve=ee},this.dispose=function(){}}}const pi=new bn,Ev=new _t;function wv(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Ih(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,_,S,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,_,S):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Gt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Gt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const _=e.get(d),S=_.envMap,v=_.envMapRotation;S&&(m.envMap.value=S,pi.copy(v),pi.x*=-1,pi.y*=-1,pi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),m.envMapRotation.value.setFromMatrix4(Ev.makeRotationFromEuler(pi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,_,S){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=S*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Gt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){const _=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Tv(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,S){const v=S.program;i.uniformBlockBinding(_,v)}function c(_,S){let v=s[_.id];v===void 0&&(g(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",m));const z=S.program;i.updateUBOMapping(_,z);const I=e.render.frame;r[_.id]!==I&&(f(_),r[_.id]=I)}function h(_){const S=u();_.__bindingPointIndex=S;const v=n.createBuffer(),z=_.__size,I=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,z,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const S=s[_.id],v=_.uniforms,z=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let I=0,A=v.length;I<A;I++){const w=Array.isArray(v[I])?v[I]:[v[I]];for(let M=0,y=w.length;M<y;M++){const P=w[M];if(p(P,I,M,z)===!0){const b=P.__offset,C=Array.isArray(P.value)?P.value:[P.value];let L=0;for(let V=0;V<C.length;V++){const F=C[V],K=x(F);typeof F=="number"||typeof F=="boolean"?(P.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,b+L,P.__data)):F.isMatrix3?(P.__data[0]=F.elements[0],P.__data[1]=F.elements[1],P.__data[2]=F.elements[2],P.__data[3]=0,P.__data[4]=F.elements[3],P.__data[5]=F.elements[4],P.__data[6]=F.elements[5],P.__data[7]=0,P.__data[8]=F.elements[6],P.__data[9]=F.elements[7],P.__data[10]=F.elements[8],P.__data[11]=0):(F.toArray(P.__data,L),L+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,b,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(_,S,v,z){const I=_.value,A=S+"_"+v;if(z[A]===void 0)return typeof I=="number"||typeof I=="boolean"?z[A]=I:z[A]=I.clone(),!0;{const w=z[A];if(typeof I=="number"||typeof I=="boolean"){if(w!==I)return z[A]=I,!0}else if(w.equals(I)===!1)return w.copy(I),!0}return!1}function g(_){const S=_.uniforms;let v=0;const z=16;for(let A=0,w=S.length;A<w;A++){const M=Array.isArray(S[A])?S[A]:[S[A]];for(let y=0,P=M.length;y<P;y++){const b=M[y],C=Array.isArray(b.value)?b.value:[b.value];for(let L=0,V=C.length;L<V;L++){const F=C[L],K=x(F),W=v%z,$=W%K.boundary,ue=W+$;v+=$,ue!==0&&z-ue<K.storage&&(v+=z-ue),b.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),b.__offset=v,v+=K.storage}}}const I=v%z;return I>0&&(v+=z-I),_.__size=v,_.__cache={},this}function x(_){const S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=48,S.storage=48):_.isMatrix4?(S.boundary=64,S.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),S}function m(_){const S=_.target;S.removeEventListener("dispose",m);const v=o.indexOf(S.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(const _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}class Av{constructor(e={}){const{canvas:t=mf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,d=null;const _=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xt,this.toneMapping=ni,this.toneMappingExposure=1;const v=this;let z=!1,I=0,A=0,w=null,M=-1,y=null;const P=new dt,b=new dt;let C=null;const L=new Ze(0);let V=0,F=t.width,K=t.height,W=1,$=null,ue=null;const ve=new dt(0,0,F,K),Ie=new dt(0,0,F,K);let Fe=!1;const ee=new el;let ae=!1,be=!1;const he=new _t,De=new _t,le=new N,Se=new dt,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ne=!1;function re(){return w===null?W:1}let U=i;function ze(R,B){return t.getContext(R,B)}try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ga}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",we,!1),U===null){const B="webgl2";if(U=ze(B,R),U===null)throw ze(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let pe,Ue,Me,Ve,Pe,D,E,X,Z,ie,Q,Le,fe,Re,je,me,Ne,Be,Ge,Ae,We,$e,nt,k;function Ee(){pe=new I0(U),pe.init(),$e=new vv(U,pe),Ue=new T0(U,pe,e,$e),Me=new pv(U,pe),Ue.reverseDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),Ve=new N0(U),Pe=new Qg,D=new gv(U,pe,Me,Pe,Ue,$e,Ve),E=new C0(v),X=new L0(v),Z=new Vf(U),nt=new E0(U,Z),ie=new D0(U,Z,Ve,nt),Q=new F0(U,ie,Z,Ve),Ge=new z0(U,Ue,D),me=new A0(Pe),Le=new Kg(v,E,X,pe,Ue,nt,me),fe=new wv(v,Pe),Re=new tv,je=new av(pe),Be=new b0(v,E,X,Me,Q,p,l),Ne=new dv(v,Q,Ue),k=new Tv(U,Ve,Ue,Me),Ae=new w0(U,pe,Ve),We=new U0(U,pe,Ve),Ve.programs=Le.programs,v.capabilities=Ue,v.extensions=pe,v.properties=Pe,v.renderLists=Re,v.shadowMap=Ne,v.state=Me,v.info=Ve}Ee();const te=new bv(v,U);this.xr=te,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const R=pe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=pe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(R){R!==void 0&&(W=R,this.setSize(F,K,!1))},this.getSize=function(R){return R.set(F,K)},this.setSize=function(R,B,Y=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=R,K=B,t.width=Math.floor(R*W),t.height=Math.floor(B*W),Y===!0&&(t.style.width=R+"px",t.style.height=B+"px"),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(F*W,K*W).floor()},this.setDrawingBufferSize=function(R,B,Y){F=R,K=B,W=Y,t.width=Math.floor(R*Y),t.height=Math.floor(B*Y),this.setViewport(0,0,R,B)},this.getCurrentViewport=function(R){return R.copy(P)},this.getViewport=function(R){return R.copy(ve)},this.setViewport=function(R,B,Y,j){R.isVector4?ve.set(R.x,R.y,R.z,R.w):ve.set(R,B,Y,j),Me.viewport(P.copy(ve).multiplyScalar(W).round())},this.getScissor=function(R){return R.copy(Ie)},this.setScissor=function(R,B,Y,j){R.isVector4?Ie.set(R.x,R.y,R.z,R.w):Ie.set(R,B,Y,j),Me.scissor(b.copy(Ie).multiplyScalar(W).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(R){Me.setScissorTest(Fe=R)},this.setOpaqueSort=function(R){$=R},this.setTransparentSort=function(R){ue=R},this.getClearColor=function(R){return R.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(R=!0,B=!0,Y=!0){let j=0;if(R){let H=!1;if(w!==null){const T=w.texture.format;H=T===Ja||T===ja||T===Ya}if(H){const T=w.texture.type,O=T===kn||T===Ri||T===Ws||T===us||T===Xa||T===$a,q=Be.getClearColor(),G=Be.getClearAlpha(),se=q.r,ge=q.g,de=q.b;O?(g[0]=se,g[1]=ge,g[2]=de,g[3]=G,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=se,x[1]=ge,x[2]=de,x[3]=G,U.clearBufferiv(U.COLOR,0,x))}else j|=U.COLOR_BUFFER_BIT}B&&(j|=U.DEPTH_BUFFER_BIT),Y&&(j|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Re.dispose(),je.dispose(),Pe.dispose(),E.dispose(),X.dispose(),Q.dispose(),nt.dispose(),k.dispose(),Le.dispose(),te.dispose(),te.removeEventListener("sessionstart",_s),te.removeEventListener("sessionend",tr),wn.stop()};function ce(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;const R=Ve.autoReset,B=Ne.enabled,Y=Ne.autoUpdate,j=Ne.needsUpdate,H=Ne.type;Ee(),Ve.autoReset=R,Ne.enabled=B,Ne.autoUpdate=Y,Ne.needsUpdate=j,Ne.type=H}function we(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ye(R){const B=R.target;B.removeEventListener("dispose",Ye),gt(B)}function gt(R){yt(R),Pe.remove(R)}function yt(R){const B=Pe.get(R).programs;B!==void 0&&(B.forEach(function(Y){Le.releaseProgram(Y)}),R.isShaderMaterial&&Le.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,Y,j,H,T){B===null&&(B=He);const O=H.isMesh&&H.matrixWorld.determinant()<0,q=ir(R,B,Y,j,H);Me.setMaterial(j,O);let G=Y.index,se=1;if(j.wireframe===!0){if(G=ie.getWireframeAttribute(Y),G===void 0)return;se=2}const ge=Y.drawRange,de=Y.attributes.position;let qe=ge.start*se,et=(ge.start+ge.count)*se;T!==null&&(qe=Math.max(qe,T.start*se),et=Math.min(et,(T.start+T.count)*se)),G!==null?(qe=Math.max(qe,0),et=Math.min(et,G.count)):de!=null&&(qe=Math.max(qe,0),et=Math.min(et,de.count));const st=et-qe;if(st<0||st===1/0)return;nt.setup(H,j,q,Y,G);let Et,rt=Ae;if(G!==null&&(Et=Z.get(G),rt=We,rt.setIndex(Et)),H.isMesh)j.wireframe===!0?(Me.setLineWidth(j.wireframeLinewidth*re()),rt.setMode(U.LINES)):rt.setMode(U.TRIANGLES);else if(H.isLine){let ke=j.linewidth;ke===void 0&&(ke=1),Me.setLineWidth(ke*re()),H.isLineSegments?rt.setMode(U.LINES):H.isLineLoop?rt.setMode(U.LINE_LOOP):rt.setMode(U.LINE_STRIP)}else H.isPoints?rt.setMode(U.POINTS):H.isSprite&&rt.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)rt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(pe.get("WEBGL_multi_draw"))rt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const ke=H._multiDrawStarts,An=H._multiDrawCounts,lt=H._multiDrawCount,on=G?Z.get(G).bytesPerElement:1,Ni=Pe.get(j).currentProgram.getUniforms();for(let Yt=0;Yt<lt;Yt++)Ni.setValue(U,"_gl_DrawID",Yt),rt.render(ke[Yt]/on,An[Yt])}else if(H.isInstancedMesh)rt.renderInstances(qe,st,H.count);else if(Y.isInstancedBufferGeometry){const ke=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,An=Math.min(Y.instanceCount,ke);rt.renderInstances(qe,st,An)}else rt.render(qe,st)};function ot(R,B,Y){R.transparent===!0&&R.side===Kt&&R.forceSinglePass===!1?(R.side=Gt,R.needsUpdate=!0,vn(R,B,Y),R.side=si,R.needsUpdate=!0,vn(R,B,Y),R.side=Kt):vn(R,B,Y)}this.compile=function(R,B,Y=null){Y===null&&(Y=R),d=je.get(Y),d.init(B),S.push(d),Y.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(d.pushLight(H),H.castShadow&&d.pushShadow(H))}),R!==Y&&R.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(d.pushLight(H),H.castShadow&&d.pushShadow(H))}),d.setupLights();const j=new Set;return R.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const T=H.material;if(T)if(Array.isArray(T))for(let O=0;O<T.length;O++){const q=T[O];ot(q,Y,H),j.add(q)}else ot(T,Y,H),j.add(T)}),S.pop(),d=null,j},this.compileAsync=function(R,B,Y=null){const j=this.compile(R,B,Y);return new Promise(H=>{function T(){if(j.forEach(function(O){Pe.get(O).currentProgram.isReady()&&j.delete(O)}),j.size===0){H(R);return}setTimeout(T,10)}pe.get("KHR_parallel_shader_compile")!==null?T():setTimeout(T,10)})};let Ut=null;function Qt(R){Ut&&Ut(R)}function _s(){wn.stop()}function tr(){wn.start()}const wn=new Nh;wn.setAnimationLoop(Qt),typeof self<"u"&&wn.setContext(self),this.setAnimationLoop=function(R){Ut=R,te.setAnimationLoop(R),R===null?wn.stop():wn.start()},te.addEventListener("sessionstart",_s),te.addEventListener("sessionend",tr),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(B),B=te.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,B,w),d=je.get(R,S.length),d.init(B),S.push(d),De.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),ee.setFromProjectionMatrix(De),be=this.localClippingEnabled,ae=me.init(this.clippingPlanes,be),m=Re.get(R,_.length),m.init(),_.push(m),te.enabled===!0&&te.isPresenting===!0){const T=v.xr.getDepthSensingMesh();T!==null&&li(T,B,-1/0,v.sortObjects)}li(R,B,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort($,ue),ne=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,ne&&Be.addToRenderList(m,R),this.info.render.frame++,ae===!0&&me.beginShadows();const Y=d.state.shadowsArray;Ne.render(Y,R,B),ae===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,H=m.transmissive;if(d.setupLights(),B.isArrayCamera){const T=B.cameras;if(H.length>0)for(let O=0,q=T.length;O<q;O++){const G=T[O];gn(j,H,R,G)}ne&&Be.render(R);for(let O=0,q=T.length;O<q;O++){const G=T[O];Ui(m,R,G,G.viewport)}}else H.length>0&&gn(j,H,R,B),ne&&Be.render(R),Ui(m,R,B);w!==null&&(D.updateMultisampleRenderTarget(w),D.updateRenderTargetMipmap(w)),R.isScene===!0&&R.onAfterRender(v,R,B),nt.resetDefaultState(),M=-1,y=null,S.pop(),S.length>0?(d=S[S.length-1],ae===!0&&me.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function li(R,B,Y,j){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)d.pushLight(R),R.castShadow&&d.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ee.intersectsSprite(R)){j&&Se.setFromMatrixPosition(R.matrixWorld).applyMatrix4(De);const O=Q.update(R),q=R.material;q.visible&&m.push(R,O,q,Y,Se.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ee.intersectsObject(R))){const O=Q.update(R),q=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Se.copy(R.boundingSphere.center)):(O.boundingSphere===null&&O.computeBoundingSphere(),Se.copy(O.boundingSphere.center)),Se.applyMatrix4(R.matrixWorld).applyMatrix4(De)),Array.isArray(q)){const G=O.groups;for(let se=0,ge=G.length;se<ge;se++){const de=G[se],qe=q[de.materialIndex];qe&&qe.visible&&m.push(R,O,qe,Y,Se.z,de)}}else q.visible&&m.push(R,O,q,Y,Se.z,null)}}const T=R.children;for(let O=0,q=T.length;O<q;O++)li(T[O],B,Y,j)}function Ui(R,B,Y,j){const H=R.opaque,T=R.transmissive,O=R.transparent;d.setupLightsView(Y),ae===!0&&me.setGlobalState(v.clippingPlanes,Y),j&&Me.viewport(P.copy(j)),H.length>0&&Tn(H,B,Y),T.length>0&&Tn(T,B,Y),O.length>0&&Tn(O,B,Y),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function gn(R,B,Y,j){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[j.id]===void 0&&(d.state.transmissionRenderTarget[j.id]=new Pi(1,1,{generateMipmaps:!0,type:pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float")?Js:kn,minFilter:Ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const T=d.state.transmissionRenderTarget[j.id],O=j.viewport||P;T.setSize(O.z,O.w);const q=v.getRenderTarget();v.setRenderTarget(T),v.getClearColor(L),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),ne&&Be.render(Y);const G=v.toneMapping;v.toneMapping=ni;const se=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),d.setupLightsView(j),ae===!0&&me.setGlobalState(v.clippingPlanes,j),Tn(R,Y,j),D.updateMultisampleRenderTarget(T),D.updateRenderTargetMipmap(T),pe.has("WEBGL_multisampled_render_to_texture")===!1){let ge=!1;for(let de=0,qe=B.length;de<qe;de++){const et=B[de],st=et.object,Et=et.geometry,rt=et.material,ke=et.group;if(rt.side===Kt&&st.layers.test(j.layers)){const An=rt.side;rt.side=Gt,rt.needsUpdate=!0,Vn(st,Y,j,Et,rt,ke),rt.side=An,rt.needsUpdate=!0,ge=!0}}ge===!0&&(D.updateMultisampleRenderTarget(T),D.updateRenderTargetMipmap(T))}v.setRenderTarget(q),v.setClearColor(L,V),se!==void 0&&(j.viewport=se),v.toneMapping=G}function Tn(R,B,Y){const j=B.isScene===!0?B.overrideMaterial:null;for(let H=0,T=R.length;H<T;H++){const O=R[H],q=O.object,G=O.geometry,se=j===null?O.material:j,ge=O.group;q.layers.test(Y.layers)&&Vn(q,B,Y,G,se,ge)}}function Vn(R,B,Y,j,H,T){R.onBeforeRender(v,B,Y,j,H,T),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),H.onBeforeRender(v,B,Y,j,R,T),H.transparent===!0&&H.side===Kt&&H.forceSinglePass===!1?(H.side=Gt,H.needsUpdate=!0,v.renderBufferDirect(Y,B,j,H,R,T),H.side=si,H.needsUpdate=!0,v.renderBufferDirect(Y,B,j,H,R,T),H.side=Kt):v.renderBufferDirect(Y,B,j,H,R,T),R.onAfterRender(v,B,Y,j,H,T)}function vn(R,B,Y){B.isScene!==!0&&(B=He);const j=Pe.get(R),H=d.state.lights,T=d.state.shadowsArray,O=H.state.version,q=Le.getParameters(R,H.state,T,B,Y),G=Le.getProgramCacheKey(q);let se=j.programs;j.environment=R.isMeshStandardMaterial?B.environment:null,j.fog=B.fog,j.envMap=(R.isMeshStandardMaterial?X:E).get(R.envMap||j.environment),j.envMapRotation=j.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,se===void 0&&(R.addEventListener("dispose",Ye),se=new Map,j.programs=se);let ge=se.get(G);if(ge!==void 0){if(j.currentProgram===ge&&j.lightsStateVersion===O)return xs(R,q),ge}else q.uniforms=Le.getUniforms(R),R.onBeforeCompile(q,v),ge=Le.acquireProgram(q,G),se.set(G,ge),j.uniforms=q.uniforms;const de=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(de.clippingPlanes=me.uniform),xs(R,q),j.needsLights=ys(R),j.lightsStateVersion=O,j.needsLights&&(de.ambientLightColor.value=H.state.ambient,de.lightProbe.value=H.state.probe,de.directionalLights.value=H.state.directional,de.directionalLightShadows.value=H.state.directionalShadow,de.spotLights.value=H.state.spot,de.spotLightShadows.value=H.state.spotShadow,de.rectAreaLights.value=H.state.rectArea,de.ltc_1.value=H.state.rectAreaLTC1,de.ltc_2.value=H.state.rectAreaLTC2,de.pointLights.value=H.state.point,de.pointLightShadows.value=H.state.pointShadow,de.hemisphereLights.value=H.state.hemi,de.directionalShadowMap.value=H.state.directionalShadowMap,de.directionalShadowMatrix.value=H.state.directionalShadowMatrix,de.spotShadowMap.value=H.state.spotShadowMap,de.spotLightMatrix.value=H.state.spotLightMatrix,de.spotLightMap.value=H.state.spotLightMap,de.pointShadowMap.value=H.state.pointShadowMap,de.pointShadowMatrix.value=H.state.pointShadowMatrix),j.currentProgram=ge,j.uniformsList=null,ge}function nr(R){if(R.uniformsList===null){const B=R.currentProgram.getUniforms();R.uniformsList=zr.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function xs(R,B){const Y=Pe.get(R);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function ir(R,B,Y,j,H){B.isScene!==!0&&(B=He),D.resetTextureUnits();const T=B.fog,O=j.isMeshStandardMaterial?B.environment:null,q=w===null?v.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:ms,G=(j.isMeshStandardMaterial?X:E).get(j.envMap||O),se=j.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ge=!!Y.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),de=!!Y.morphAttributes.position,qe=!!Y.morphAttributes.normal,et=!!Y.morphAttributes.color;let st=ni;j.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(st=v.toneMapping);const Et=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,rt=Et!==void 0?Et.length:0,ke=Pe.get(j),An=d.state.lights;if(ae===!0&&(be===!0||R!==y)){const en=R===y&&j.id===M;me.setState(j,R,en)}let lt=!1;j.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==An.state.version||ke.outputColorSpace!==q||H.isBatchedMesh&&ke.batching===!1||!H.isBatchedMesh&&ke.batching===!0||H.isBatchedMesh&&ke.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&ke.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&ke.instancing===!1||!H.isInstancedMesh&&ke.instancing===!0||H.isSkinnedMesh&&ke.skinning===!1||!H.isSkinnedMesh&&ke.skinning===!0||H.isInstancedMesh&&ke.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&ke.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&ke.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&ke.instancingMorph===!1&&H.morphTexture!==null||ke.envMap!==G||j.fog===!0&&ke.fog!==T||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==me.numPlanes||ke.numIntersection!==me.numIntersection)||ke.vertexAlphas!==se||ke.vertexTangents!==ge||ke.morphTargets!==de||ke.morphNormals!==qe||ke.morphColors!==et||ke.toneMapping!==st||ke.morphTargetsCount!==rt)&&(lt=!0):(lt=!0,ke.__version=j.version);let on=ke.currentProgram;lt===!0&&(on=vn(j,B,H));let Ni=!1,Yt=!1,Ms=!1;const vt=on.getUniforms(),_n=ke.uniforms;if(Me.useProgram(on.program)&&(Ni=!0,Yt=!0,Ms=!0),j.id!==M&&(M=j.id,Yt=!0),Ni||y!==R){Me.buffers.depth.getReversed()?(he.copy(R.projectionMatrix),vf(he),_f(he),vt.setValue(U,"projectionMatrix",he)):vt.setValue(U,"projectionMatrix",R.projectionMatrix),vt.setValue(U,"viewMatrix",R.matrixWorldInverse);const Gn=vt.map.cameraPosition;Gn!==void 0&&Gn.setValue(U,le.setFromMatrixPosition(R.matrixWorld)),Ue.logarithmicDepthBuffer&&vt.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&vt.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,Yt=!0,Ms=!0)}if(H.isSkinnedMesh){vt.setOptional(U,H,"bindMatrix"),vt.setOptional(U,H,"bindMatrixInverse");const en=H.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),vt.setValue(U,"boneTexture",en.boneTexture,D))}H.isBatchedMesh&&(vt.setOptional(U,H,"batchingTexture"),vt.setValue(U,"batchingTexture",H._matricesTexture,D),vt.setOptional(U,H,"batchingIdTexture"),vt.setValue(U,"batchingIdTexture",H._indirectTexture,D),vt.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&vt.setValue(U,"batchingColorTexture",H._colorsTexture,D));const Ss=Y.morphAttributes;if((Ss.position!==void 0||Ss.normal!==void 0||Ss.color!==void 0)&&Ge.update(H,Y,on),(Yt||ke.receiveShadow!==H.receiveShadow)&&(ke.receiveShadow=H.receiveShadow,vt.setValue(U,"receiveShadow",H.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(_n.envMap.value=G,_n.flipEnvMap.value=G.isCubeTexture&&G.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&B.environment!==null&&(_n.envMapIntensity.value=B.environmentIntensity),Yt&&(vt.setValue(U,"toneMappingExposure",v.toneMappingExposure),ke.needsLights&&oo(_n,Ms),T&&j.fog===!0&&fe.refreshFogUniforms(_n,T),fe.refreshMaterialUniforms(_n,j,W,K,d.state.transmissionRenderTarget[R.id]),zr.upload(U,nr(ke),_n,D)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(zr.upload(U,nr(ke),_n,D),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&vt.setValue(U,"center",H.center),vt.setValue(U,"modelViewMatrix",H.modelViewMatrix),vt.setValue(U,"normalMatrix",H.normalMatrix),vt.setValue(U,"modelMatrix",H.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const en=j.uniformsGroups;for(let Gn=0,Wn=en.length;Gn<Wn;Gn++){const al=en[Gn];k.update(al,on),k.bind(al,on)}}return on}function oo(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function ys(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(R,B,Y){Pe.get(R.texture).__webglTexture=B,Pe.get(R.depthTexture).__webglTexture=Y;const j=Pe.get(R);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=Y===void 0,j.__autoAllocateDepthBuffer||pe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,B){const Y=Pe.get(R);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,Y=0){w=R,I=B,A=Y;let j=!0,H=null,T=!1,O=!1;if(R){const G=Pe.get(R);if(G.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(U.FRAMEBUFFER,null),j=!1;else if(G.__webglFramebuffer===void 0)D.setupRenderTarget(R);else if(G.__hasExternalTextures)D.rebindTextures(R,Pe.get(R.texture).__webglTexture,Pe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const de=R.depthTexture;if(G.__boundDepthTexture!==de){if(de!==null&&Pe.has(de)&&(R.width!==de.image.width||R.height!==de.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(R)}}const se=R.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(O=!0);const ge=Pe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ge[B])?H=ge[B][Y]:H=ge[B],T=!0):R.samples>0&&D.useMultisampledRTT(R)===!1?H=Pe.get(R).__webglMultisampledFramebuffer:Array.isArray(ge)?H=ge[Y]:H=ge,P.copy(R.viewport),b.copy(R.scissor),C=R.scissorTest}else P.copy(ve).multiplyScalar(W).floor(),b.copy(Ie).multiplyScalar(W).floor(),C=Fe;if(Me.bindFramebuffer(U.FRAMEBUFFER,H)&&j&&Me.drawBuffers(R,H),Me.viewport(P),Me.scissor(b),Me.setScissorTest(C),T){const G=Pe.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,G.__webglTexture,Y)}else if(O){const G=Pe.get(R.texture),se=B||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,G.__webglTexture,Y||0,se)}M=-1},this.readRenderTargetPixels=function(R,B,Y,j,H,T,O){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let q=Pe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&O!==void 0&&(q=q[O]),q){Me.bindFramebuffer(U.FRAMEBUFFER,q);try{const G=R.texture,se=G.format,ge=G.type;if(!Ue.textureFormatReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-j&&Y>=0&&Y<=R.height-H&&U.readPixels(B,Y,j,H,$e.convert(se),$e.convert(ge),T)}finally{const G=w!==null?Pe.get(w).__webglFramebuffer:null;Me.bindFramebuffer(U.FRAMEBUFFER,G)}}},this.readRenderTargetPixelsAsync=async function(R,B,Y,j,H,T,O){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let q=Pe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&O!==void 0&&(q=q[O]),q){const G=R.texture,se=G.format,ge=G.type;if(!Ue.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=R.width-j&&Y>=0&&Y<=R.height-H){Me.bindFramebuffer(U.FRAMEBUFFER,q);const de=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,de),U.bufferData(U.PIXEL_PACK_BUFFER,T.byteLength,U.STREAM_READ),U.readPixels(B,Y,j,H,$e.convert(se),$e.convert(ge),0);const qe=w!==null?Pe.get(w).__webglFramebuffer:null;Me.bindFramebuffer(U.FRAMEBUFFER,qe);const et=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await gf(U,et,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,de),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,T),U.deleteBuffer(de),U.deleteSync(et),T}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,B=null,Y=0){R.isTexture!==!0&&(Ds("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,R=arguments[1]);const j=Math.pow(2,-Y),H=Math.floor(R.image.width*j),T=Math.floor(R.image.height*j),O=B!==null?B.x:0,q=B!==null?B.y:0;D.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,O,q,H,T),Me.unbindTexture()},this.copyTextureToTexture=function(R,B,Y=null,j=null,H=0){R.isTexture!==!0&&(Ds("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,R=arguments[1],B=arguments[2],H=arguments[3]||0,Y=null);let T,O,q,G,se,ge,de,qe,et;const st=R.isCompressedTexture?R.mipmaps[H]:R.image;Y!==null?(T=Y.max.x-Y.min.x,O=Y.max.y-Y.min.y,q=Y.isBox3?Y.max.z-Y.min.z:1,G=Y.min.x,se=Y.min.y,ge=Y.isBox3?Y.min.z:0):(T=st.width,O=st.height,q=st.depth||1,G=0,se=0,ge=0),j!==null?(de=j.x,qe=j.y,et=j.z):(de=0,qe=0,et=0);const Et=$e.convert(B.format),rt=$e.convert(B.type);let ke;B.isData3DTexture?(D.setTexture3D(B,0),ke=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(D.setTexture2DArray(B,0),ke=U.TEXTURE_2D_ARRAY):(D.setTexture2D(B,0),ke=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);const An=U.getParameter(U.UNPACK_ROW_LENGTH),lt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),on=U.getParameter(U.UNPACK_SKIP_PIXELS),Ni=U.getParameter(U.UNPACK_SKIP_ROWS),Yt=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,st.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,st.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,G),U.pixelStorei(U.UNPACK_SKIP_ROWS,se),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ge);const Ms=R.isDataArrayTexture||R.isData3DTexture,vt=B.isDataArrayTexture||B.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const _n=Pe.get(R),Ss=Pe.get(B),en=Pe.get(_n.__renderTarget),Gn=Pe.get(Ss.__renderTarget);Me.bindFramebuffer(U.READ_FRAMEBUFFER,en.__webglFramebuffer),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,Gn.__webglFramebuffer);for(let Wn=0;Wn<q;Wn++)Ms&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pe.get(R).__webglTexture,H,ge+Wn),R.isDepthTexture?(vt&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pe.get(B).__webglTexture,H,et+Wn),U.blitFramebuffer(G,se,T,O,de,qe,T,O,U.DEPTH_BUFFER_BIT,U.NEAREST)):vt?U.copyTexSubImage3D(ke,H,de,qe,et+Wn,G,se,T,O):U.copyTexSubImage2D(ke,H,de,qe,et+Wn,G,se,T,O);Me.bindFramebuffer(U.READ_FRAMEBUFFER,null),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else vt?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(ke,H,de,qe,et,T,O,q,Et,rt,st.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(ke,H,de,qe,et,T,O,q,Et,st.data):U.texSubImage3D(ke,H,de,qe,et,T,O,q,Et,rt,st):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,H,de,qe,T,O,Et,rt,st.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,H,de,qe,st.width,st.height,Et,st.data):U.texSubImage2D(U.TEXTURE_2D,H,de,qe,T,O,Et,rt,st);U.pixelStorei(U.UNPACK_ROW_LENGTH,An),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,lt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,on),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ni),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Yt),H===0&&B.generateMipmaps&&U.generateMipmap(ke),Me.unbindTexture()},this.copyTextureToTexture3D=function(R,B,Y=null,j=null,H=0){return R.isTexture!==!0&&(Ds("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,j=arguments[1]||null,R=arguments[2],B=arguments[3],H=arguments[4]||0),Ds('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,B,Y,j,H)},this.initRenderTarget=function(R){Pe.get(R).__webglFramebuffer===void 0&&D.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?D.setTextureCube(R,0):R.isData3DTexture?D.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?D.setTexture2DArray(R,0):D.setTexture2D(R,0),Me.unbindTexture()},this.resetState=function(){I=0,A=0,w=null,Me.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}class Vh extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Cv extends Wt{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class En{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let s=0;const r=i.length;let o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const h=i[s],f=i[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ye:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new N,s=[],r=[],o=[],a=new N,l=new _t;for(let p=0;p<=e;p++){const g=p/e;s[p]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(At(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(At(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class nl extends En{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ye){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Rv extends nl{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function il(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){const o=r*r,a=o*r;return n+e*r+t*o+i*a}}}const Tr=new N,zo=new il,Fo=new il,Oo=new il;class Pv extends En{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new N){const i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Tr.subVectors(s[0],s[1]).add(s[0]),c=Tr);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Tr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Tr),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),zo.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),Fo.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),Oo.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(zo.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Fo.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Oo.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(zo.calc(l),Fo.calc(l),Oo.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function dc(n,e,t,i,s){const r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Lv(n,e){const t=1-n;return t*t*e}function Iv(n,e){return 2*(1-n)*n*e}function Dv(n,e){return n*n*e}function ks(n,e,t,i){return Lv(n,e)+Iv(n,t)+Dv(n,i)}function Uv(n,e){const t=1-n;return t*t*t*e}function Nv(n,e){const t=1-n;return 3*t*t*n*e}function zv(n,e){return 3*(1-n)*n*n*e}function Fv(n,e){return n*n*n*e}function Bs(n,e,t,i,s){return Uv(n,e)+Nv(n,t)+zv(n,i)+Fv(n,s)}class Gh extends En{constructor(e=new ye,t=new ye,i=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ye){const i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Bs(e,s.x,r.x,o.x,a.x),Bs(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ov extends En{constructor(e=new N,t=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new N){const i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Bs(e,s.x,r.x,o.x,a.x),Bs(e,s.y,r.y,o.y,a.y),Bs(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Wh extends En{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class kv extends En{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qh extends En{constructor(e=new ye,t=new ye,i=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ye){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ks(e,s.x,r.x,o.x),ks(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Bv extends En{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ks(e,s.x,r.x,o.x),ks(e,s.y,r.y,o.y),ks(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xh extends En{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){const i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(dc(a,l.x,c.x,h.x,u.x),dc(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new ye().fromArray(s))}return this}}var Fa=Object.freeze({__proto__:null,ArcCurve:Rv,CatmullRomCurve3:Pv,CubicBezierCurve:Gh,CubicBezierCurve3:Ov,EllipseCurve:nl,LineCurve:Wh,LineCurve3:kv,QuadraticBezierCurve:qh,QuadraticBezierCurve3:Bv,SplineCurve:Xh});class Hv extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fa[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new Fa[s.type]().fromJSON(s))}return this}}class fc extends Hv{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Wh(this.currentPoint.clone(),new ye(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new qh(this.currentPoint.clone(),new ye(e,t),new ye(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){const a=new Gh(this.currentPoint.clone(),new ye(e,t),new ye(i,s),new ye(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Xh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){const c=new nl(e,t,i,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ks extends $t{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=At(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/t,u=new N,f=new ye,p=new N,g=new N,x=new N;let m=0,d=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,d=e[_+1].y-e[_].y,p.x=d*1,p.y=-m,p.z=d*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[_+1].x-e[_].x,d=e[_+1].y-e[_].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let _=0;_<=t;_++){const S=i+_*h*s,v=Math.sin(S),z=Math.cos(S);for(let I=0;I<=e.length-1;I++){u.x=e[I].x*v,u.y=e[I].y,u.z=e[I].x*z,o.push(u.x,u.y,u.z),f.x=_/t,f.y=I/(e.length-1),a.push(f.x,f.y);const A=l[3*I+0]*v,w=l[3*I+1],M=l[3*I+0]*z;c.push(A,w,M)}}for(let _=0;_<t;_++)for(let S=0;S<e.length-1;S++){const v=S+_*e.length,z=v,I=v+e.length,A=v+e.length+1,w=v+1;r.push(z,I,w),r.push(A,w,I)}this.setIndex(r),this.setAttribute("position",new mt(o,3)),this.setAttribute("uv",new mt(a,2)),this.setAttribute("normal",new mt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ks(e.points,e.segments,e.phiStart,e.phiLength)}}class sl extends $t{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new N,h=new ye;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const p=i+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(a,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class io extends $t{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],p=[];let g=0;const x=[],m=i/2;let d=0;_(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(f,3)),this.setAttribute("uv",new mt(p,2));function _(){const v=new N,z=new N;let I=0;const A=(t-e)/i;for(let w=0;w<=r;w++){const M=[],y=w/r,P=y*(t-e)+e;for(let b=0;b<=s;b++){const C=b/s,L=C*l+a,V=Math.sin(L),F=Math.cos(L);z.x=P*V,z.y=-y*i+m,z.z=P*F,u.push(z.x,z.y,z.z),v.set(V,A,F).normalize(),f.push(v.x,v.y,v.z),p.push(C,1-y),M.push(g++)}x.push(M)}for(let w=0;w<s;w++)for(let M=0;M<r;M++){const y=x[M][w],P=x[M+1][w],b=x[M+1][w+1],C=x[M][w+1];(e>0||M!==0)&&(h.push(y,P,C),I+=3),(t>0||M!==r-1)&&(h.push(P,b,C),I+=3)}c.addGroup(d,I,0),d+=I}function S(v){const z=g,I=new ye,A=new N;let w=0;const M=v===!0?e:t,y=v===!0?1:-1;for(let b=1;b<=s;b++)u.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;const P=g;for(let b=0;b<=s;b++){const L=b/s*l+a,V=Math.cos(L),F=Math.sin(L);A.x=M*F,A.y=m*y,A.z=M*V,u.push(A.x,A.y,A.z),f.push(0,y,0),I.x=V*.5+.5,I.y=F*.5*y+.5,p.push(I.x,I.y),g++}for(let b=0;b<s;b++){const C=z+b,L=P+b;v===!0?h.push(L,L+1,C):h.push(L+1,L,C),w+=3}c.addGroup(d,w,v===!0?1:2),d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new io(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rl extends fc{constructor(e){super(e),this.uuid=Ii(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new fc().fromJSON(s))}return this}}const Vv={triangulate:function(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=$h(n,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,p;if(i&&(r=$v(n,e,r,t)),n.length>80*t){a=c=n[0],l=h=n[1];for(let g=t;g<s;g+=t)u=n[g],f=n[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return Xs(r,o,t,a,l,p,0),o}};function $h(n,e,t,i,s){let r,o;if(s===s_(n,e,t,i)>0)for(r=e;r<t;r+=i)o=pc(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=pc(r,n[r],n[r+1],o);return o&&so(o,o.next)&&(Ys(o),o=o.next),o}function Li(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(so(t,t.next)||xt(t.prev,t,t.next)===0)){if(Ys(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Xs(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Kv(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Wv(n,i,s,r):Gv(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Ys(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=qv(Li(n),e,t),Xs(n,e,t,i,s,r,2)):o===2&&Xv(n,e,t,i,s,r):Xs(Li(n),e,t,i,s,r,1);break}}}function Gv(n){const e=n.prev,t=n,i=n.next;if(xt(e,t,i)>=0)return!1;const s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c;let g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&is(s,a,r,l,o,c,g.x,g.y)&&xt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Wv(n,e,t,i){const s=n.prev,r=n,o=n.next;if(xt(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,d=Oa(p,g,e,t,i),_=Oa(x,m,e,t,i);let S=n.prevZ,v=n.nextZ;for(;S&&S.z>=d&&v&&v.z<=_;){if(S.x>=p&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&is(a,h,l,u,c,f,S.x,S.y)&&xt(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&is(a,h,l,u,c,f,v.x,v.y)&&xt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=d;){if(S.x>=p&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&is(a,h,l,u,c,f,S.x,S.y)&&xt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=_;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&is(a,h,l,u,c,f,v.x,v.y)&&xt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function qv(n,e,t){let i=n;do{const s=i.prev,r=i.next.next;!so(s,r)&&Yh(s,i,i.next,r)&&$s(s,r)&&$s(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Ys(i),Ys(i.next),i=n=r),i=i.next}while(i!==n);return Li(i)}function Xv(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&t_(o,a)){let l=jh(o,a);o=Li(o,o.next),l=Li(l,l.next),Xs(o,e,t,i,s,r,0),Xs(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function $v(n,e,t,i){const s=[];let r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=$h(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(e_(c));for(s.sort(Yv),r=0;r<s.length;r++)t=jv(s[r],t);return t}function Yv(n,e){return n.x-e.x}function jv(n,e){const t=Jv(n,e);if(!t)return e;const i=jh(t,n);return Li(i,i.next),Li(t,t.next)}function Jv(n,e){let t=e,i=-1/0,s;const r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&is(o<c?r:i,o,l,c,o<c?i:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),$s(t,n)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&Zv(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function Zv(n,e){return xt(n.prev,n,e.prev)<0&&xt(e.next,n,n.next)<0}function Kv(n,e,t,i){let s=n;do s.z===0&&(s.z=Oa(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Qv(s)}function Qv(n){let e,t,i,s,r,o,a,l,c=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(o>1);return n}function Oa(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function e_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function is(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function t_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!n_(n,e)&&($s(n,e)&&$s(e,n)&&i_(n,e)&&(xt(n.prev,n,e.prev)||xt(n,e.prev,e))||so(n,e)&&xt(n.prev,n,n.next)>0&&xt(e.prev,e,e.next)>0)}function xt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function so(n,e){return n.x===e.x&&n.y===e.y}function Yh(n,e,t,i){const s=Cr(xt(n,e,t)),r=Cr(xt(n,e,i)),o=Cr(xt(t,i,n)),a=Cr(xt(t,i,e));return!!(s!==r&&o!==a||s===0&&Ar(n,t,e)||r===0&&Ar(n,i,e)||o===0&&Ar(t,n,i)||a===0&&Ar(t,e,i))}function Ar(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Cr(n){return n>0?1:n<0?-1:0}function n_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Yh(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function $s(n,e){return xt(n.prev,n,n.next)<0?xt(n,e,n.next)>=0&&xt(n,n.prev,e)>=0:xt(n,e,n.prev)<0||xt(n,n.next,e)<0}function i_(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function jh(n,e){const t=new ka(n.i,n.x,n.y),i=new ka(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function pc(n,e,t,i){const s=new ka(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ys(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ka(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function s_(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class Hs{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return Hs.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];mc(e),gc(i,e);let o=e.length;t.forEach(mc);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,gc(i,t[l]);const a=Vv.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function mc(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function gc(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class ro extends $t{constructor(e=new rl([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new mt(s,3)),this.setAttribute("uv",new mt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:r_;let S,v=!1,z,I,A,w;d&&(S=d.getSpacedPoints(h),v=!0,f=!1,z=d.computeFrenetFrames(h,!1),I=new N,A=new N,w=new N),f||(m=0,p=0,g=0,x=0);const M=a.extractPoints(c);let y=M.shape;const P=M.holes;if(!Hs.isClockWise(y)){y=y.reverse();for(let ne=0,re=P.length;ne<re;ne++){const U=P[ne];Hs.isClockWise(U)&&(P[ne]=U.reverse())}}const C=Hs.triangulateShape(y,P),L=y;for(let ne=0,re=P.length;ne<re;ne++){const U=P[ne];y=y.concat(U)}function V(ne,re,U){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(re,U)}const F=y.length,K=C.length;function W(ne,re,U){let ze,pe,Ue;const Me=ne.x-re.x,Ve=ne.y-re.y,Pe=U.x-ne.x,D=U.y-ne.y,E=Me*Me+Ve*Ve,X=Me*D-Ve*Pe;if(Math.abs(X)>Number.EPSILON){const Z=Math.sqrt(E),ie=Math.sqrt(Pe*Pe+D*D),Q=re.x-Ve/Z,Le=re.y+Me/Z,fe=U.x-D/ie,Re=U.y+Pe/ie,je=((fe-Q)*D-(Re-Le)*Pe)/(Me*D-Ve*Pe);ze=Q+Me*je-ne.x,pe=Le+Ve*je-ne.y;const me=ze*ze+pe*pe;if(me<=2)return new ye(ze,pe);Ue=Math.sqrt(me/2)}else{let Z=!1;Me>Number.EPSILON?Pe>Number.EPSILON&&(Z=!0):Me<-Number.EPSILON?Pe<-Number.EPSILON&&(Z=!0):Math.sign(Ve)===Math.sign(D)&&(Z=!0),Z?(ze=-Ve,pe=Me,Ue=Math.sqrt(E)):(ze=Me,pe=Ve,Ue=Math.sqrt(E/2))}return new ye(ze/Ue,pe/Ue)}const $=[];for(let ne=0,re=L.length,U=re-1,ze=ne+1;ne<re;ne++,U++,ze++)U===re&&(U=0),ze===re&&(ze=0),$[ne]=W(L[ne],L[U],L[ze]);const ue=[];let ve,Ie=$.concat();for(let ne=0,re=P.length;ne<re;ne++){const U=P[ne];ve=[];for(let ze=0,pe=U.length,Ue=pe-1,Me=ze+1;ze<pe;ze++,Ue++,Me++)Ue===pe&&(Ue=0),Me===pe&&(Me=0),ve[ze]=W(U[ze],U[Ue],U[Me]);ue.push(ve),Ie=Ie.concat(ve)}for(let ne=0;ne<m;ne++){const re=ne/m,U=p*Math.cos(re*Math.PI/2),ze=g*Math.sin(re*Math.PI/2)+x;for(let pe=0,Ue=L.length;pe<Ue;pe++){const Me=V(L[pe],$[pe],ze);he(Me.x,Me.y,-U)}for(let pe=0,Ue=P.length;pe<Ue;pe++){const Me=P[pe];ve=ue[pe];for(let Ve=0,Pe=Me.length;Ve<Pe;Ve++){const D=V(Me[Ve],ve[Ve],ze);he(D.x,D.y,-U)}}}const Fe=g+x;for(let ne=0;ne<F;ne++){const re=f?V(y[ne],Ie[ne],Fe):y[ne];v?(A.copy(z.normals[0]).multiplyScalar(re.x),I.copy(z.binormals[0]).multiplyScalar(re.y),w.copy(S[0]).add(A).add(I),he(w.x,w.y,w.z)):he(re.x,re.y,0)}for(let ne=1;ne<=h;ne++)for(let re=0;re<F;re++){const U=f?V(y[re],Ie[re],Fe):y[re];v?(A.copy(z.normals[ne]).multiplyScalar(U.x),I.copy(z.binormals[ne]).multiplyScalar(U.y),w.copy(S[ne]).add(A).add(I),he(w.x,w.y,w.z)):he(U.x,U.y,u/h*ne)}for(let ne=m-1;ne>=0;ne--){const re=ne/m,U=p*Math.cos(re*Math.PI/2),ze=g*Math.sin(re*Math.PI/2)+x;for(let pe=0,Ue=L.length;pe<Ue;pe++){const Me=V(L[pe],$[pe],ze);he(Me.x,Me.y,u+U)}for(let pe=0,Ue=P.length;pe<Ue;pe++){const Me=P[pe];ve=ue[pe];for(let Ve=0,Pe=Me.length;Ve<Pe;Ve++){const D=V(Me[Ve],ve[Ve],ze);v?he(D.x,D.y+S[h-1].y,S[h-1].x+U):he(D.x,D.y,u+U)}}}ee(),ae();function ee(){const ne=s.length/3;if(f){let re=0,U=F*re;for(let ze=0;ze<K;ze++){const pe=C[ze];De(pe[2]+U,pe[1]+U,pe[0]+U)}re=h+m*2,U=F*re;for(let ze=0;ze<K;ze++){const pe=C[ze];De(pe[0]+U,pe[1]+U,pe[2]+U)}}else{for(let re=0;re<K;re++){const U=C[re];De(U[2],U[1],U[0])}for(let re=0;re<K;re++){const U=C[re];De(U[0]+F*h,U[1]+F*h,U[2]+F*h)}}i.addGroup(ne,s.length/3-ne,0)}function ae(){const ne=s.length/3;let re=0;be(L,re),re+=L.length;for(let U=0,ze=P.length;U<ze;U++){const pe=P[U];be(pe,re),re+=pe.length}i.addGroup(ne,s.length/3-ne,1)}function be(ne,re){let U=ne.length;for(;--U>=0;){const ze=U;let pe=U-1;pe<0&&(pe=ne.length-1);for(let Ue=0,Me=h+m*2;Ue<Me;Ue++){const Ve=F*Ue,Pe=F*(Ue+1),D=re+ze+Ve,E=re+pe+Ve,X=re+pe+Pe,Z=re+ze+Pe;le(D,E,X,Z)}}}function he(ne,re,U){l.push(ne),l.push(re),l.push(U)}function De(ne,re,U){Se(ne),Se(re),Se(U);const ze=s.length/3,pe=_.generateTopUV(i,s,ze-3,ze-2,ze-1);He(pe[0]),He(pe[1]),He(pe[2])}function le(ne,re,U,ze){Se(ne),Se(re),Se(ze),Se(re),Se(U),Se(ze);const pe=s.length/3,Ue=_.generateSideWallUV(i,s,pe-6,pe-3,pe-2,pe-1);He(Ue[0]),He(Ue[1]),He(Ue[3]),He(Ue[1]),He(Ue[2]),He(Ue[3])}function Se(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function He(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return o_(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];i.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Fa[s.type]().fromJSON(s)),new ro(i,e.options)}}const r_={generateTopUV:function(n,e,t,i,s){const r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ye(r,o),new ye(a,l),new ye(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],p=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ye(o,1-l),new ye(c,1-u),new ye(f,1-g),new ye(x,1-d)]:[new ye(a,1-l),new ye(h,1-u),new ye(p,1-g),new ye(m,1-d)]}};function o_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Hn extends $t{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new N,f=new N,p=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){const _=[],S=d/i;let v=0;d===0&&o===0?v=.5/t:d===i&&l===Math.PI&&(v=-.5/t);for(let z=0;z<=t;z++){const I=z/t;u.x=-e*Math.cos(s+I*r)*Math.sin(o+S*a),u.y=e*Math.cos(o+S*a),u.z=e*Math.sin(s+I*r)*Math.sin(o+S*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(I+v,1-S),_.push(c++)}h.push(_)}for(let d=0;d<i;d++)for(let _=0;_<t;_++){const S=h[d][_+1],v=h[d][_],z=h[d+1][_],I=h[d+1][_+1];(d!==0||o>0)&&p.push(S,v,I),(d!==i-1||l<Math.PI)&&p.push(v,z,I)}this.setIndex(p),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(x,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Qs extends $t{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new N,u=new N,f=new N;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){const x=g/s*r,m=p/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){const x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,_=(s+1)*p+g;o.push(x,m,_),o.push(m,d,_)}this.setIndex(o),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qs(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class mn extends Zs{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bh,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Jh extends mn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return At(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class ol extends Dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class a_ extends ol{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ko=new _t,vc=new N,_c=new N;class Zh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new el,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;vc.setFromMatrixPosition(e.matrixWorld),t.position.copy(vc),_c.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_c),t.updateMatrixWorld(),ko.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ko),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ko)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const xc=new _t,Cs=new N,Bo=new N;class l_ extends Zh{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ye(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Cs.setFromMatrixPosition(e.matrixWorld),i.position.copy(Cs),Bo.copy(i.position),Bo.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Bo),i.updateMatrixWorld(),s.makeTranslation(-Cs.x,-Cs.y,-Cs.z),xc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xc)}}class Kh extends ol{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new l_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class c_ extends Zh{constructor(){super(new zh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class yc extends ol{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new c_}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class h_{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Mc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Mc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Mc(){return performance.now()}const Sc=new _t;class u_{constructor(e,t,i=0,s=1/0){this.ray=new Ch(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Qa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Sc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sc),this}intersectObject(e,t=!0,i=[]){return Ba(e,this,i,t),i.sort(bc),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Ba(e[s],this,i,t);return i.sort(bc),i}}function bc(n,e){return n.distance-e.distance}function Ba(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Ba(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ga}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ga);class d_ extends Vh{constructor(){super();const e=new Bn;e.deleteAttribute("uv");const t=new mn({side:Gt}),i=new mn,s=new Kh(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new ct(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new ct(e,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new ct(e,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new ct(e,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new ct(e,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new ct(e,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new ct(e,i);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const f=new ct(e,Ji(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const p=new ct(e,Ji(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const g=new ct(e,Ji(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const x=new ct(e,Ji(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);const m=new ct(e,Ji(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const d=new ct(e,Ji(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Ji(n){const e=new Di;return e.color.setScalar(n),e}function f_(n){const e=window.matchMedia("(max-width: 860px)").matches,t=new Av({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance"});t.setClearColor(0,0),t.outputColorSpace=Xt,t.toneMapping=uh,t.toneMappingExposure=1.02,t.shadowMap.enabled=!0,t.shadowMap.type=Wa;const i=new Vh,s=new Na(t);i.environment=s.fromScene(new d_,.04).texture,i.environmentIntensity=.5,s.dispose();const r=new Zt(32,1,.5,220);i.add(new a_(16777215,15327956,.95));const o=new yc(16774114,2.3);o.position.set(9,19,13),o.target.position.set(0,0,-1),o.castShadow=!0,o.shadow.mapSize.set(e?1024:2048,e?1024:2048),Object.assign(o.shadow.camera,{left:-17,right:17,top:15,bottom:-15,near:2,far:60}),o.shadow.camera.updateProjectionMatrix(),o.shadow.radius=e?3:5,o.shadow.bias=-5e-4,o.shadow.normalBias=.035,i.add(o,o.target);const a=new yc(14477567,.55);a.position.set(-14,9,8),i.add(a);const l={w:1,h:1,aspect:1,small:e},c=()=>{const S=n.clientWidth||window.innerWidth,v=n.clientHeight||window.innerHeight;l.w=S,l.h=v,l.aspect=S/v,l.small=window.matchMedia("(max-width: 860px)").matches,t.setPixelRatio(Math.min(window.devicePixelRatio||1,l.small?1.75:2)),t.setSize(S,v,!1),r.aspect=l.aspect,r.updateProjectionMatrix(),_e.emit("resize",l)};new ResizeObserver(c).observe(n),c();const h=[],u=new h_;let f=!1,p=!1,g=0;const x=()=>{g=requestAnimationFrame(x);const S=Math.min(u.getDelta(),.05),v=u.elapsedTime;for(let z=0;z<h.length;z++)h[z](S,v);t.render(i,r)},m=S=>{S!==f&&(f=S,cancelAnimationFrame(g),!S&&p&&(u.getDelta(),x()))},d=new Set,_=()=>m(document.hidden||d.size>0);document.addEventListener("visibilitychange",_);for(const S of["sheet","theater","photo"])_e.on(S,v=>{v?d.add(S):d.delete(S),_()});return _e.on("resize",()=>{f&&p&&!document.hidden&&t.render(i,r)}),{renderer:t,scene:i,camera:r,size:l,lights:{key:o,fill:a},onFrame:S=>h.push(S),start:()=>{p=!0,f||x(),n.classList.add("ready")}}}const Rs=new N;function nn(n,e,t,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Rs.copy(e),Rs[i]=0,Rs.normalize();const c=.5*o/(o+a),h=1-Rs.angleTo(n)/l;return Math.sign(Rs[t])===1?h*c:a/(o+a)+c+c*(1-h)}class p_ extends Bn{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new N,l=new N,c=new N(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,g=new N,x=.5/s;for(let m=0,d=0;m<h.length;m+=3,d+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),f[d+0]=nn(g,l,"z","y",r,i),f[d+1]=1-nn(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),f[d+0]=1-nn(g,l,"z","y",r,i),f[d+1]=1-nn(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),f[d+0]=1-nn(g,l,"x","z",r,e),f[d+1]=nn(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),f[d+0]=1-nn(g,l,"x","z",r,e),f[d+1]=1-nn(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),f[d+0]=1-nn(g,l,"x","y",r,e),f[d+1]=1-nn(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),f[d+0]=nn(g,l,"x","y",r,e),f[d+1]=1-nn(g,l,"y","x",r,t);break}}}const Oe={oak:14465423,metal:15856110,alu:14014684,felt:13883871,floor:15657698,bezel:2764341,key:16118766,keyGrey:11120568,kbBase:14935528,blue:3042278,green:4168546,ceramic:16579576,cork:13477748,noteY:16767078,noteP:16752309,noteB:9425151,noteG:10871712,leaf:5217629,leafDark:3899465,pot:14125666,gold:15317321,red:14242639,navy:2832981,chair:3950164,rubber:2895668},Fr='ui-rounded, "SF Pro Rounded", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif',hn='ui-monospace, "SF Mono", Menlo, Consolas, monospace',Ho=new Map;function ht(n,{rough:e=.62,metal:t=0,clearcoat:i=0,emissive:s=0,emissiveIntensity:r=1,double:o=!1}={}){const a=[n,e,t,i,s,r,o].join("|");if(Ho.has(a))return Ho.get(a);const l=i?new Jh({color:n,roughness:e,metalness:t,clearcoat:i,clearcoatRoughness:.25}):new mn({color:n,roughness:e,metalness:t});return o&&(l.side=Kt),s&&(l.emissive=new Ze(s),l.emissiveIntensity=r),Ho.set(a,l),l}function Qn(n,e,t,i=.12,s=4){const r=Math.max(.001,Math.min(i,n/2-.001,e/2-.001,t/2-.001));return new p_(n,e,t,s,r)}const Qh=(n,e,t,i=36)=>new io(n,e,t,i);function eu(n,e,t,i=.2,s=.02){const r=Math.min(i,n/2,e/2),o=-n/2,a=-e/2,l=new rl;l.moveTo(o+r,a),l.lineTo(o+n-r,a),l.quadraticCurveTo(o+n,a,o+n,a+r),l.lineTo(o+n,a+e-r),l.quadraticCurveTo(o+n,a+e,o+n-r,a+e),l.lineTo(o+r,a+e),l.quadraticCurveTo(o,a+e,o,a+e-r),l.lineTo(o,a+r),l.quadraticCurveTo(o,a,o+r,a);const c=Math.min(s,t/2-.001),h=new ro(l,{depth:t-c*2,bevelEnabled:!0,bevelSize:c,bevelThickness:c,bevelSegments:2,curveSegments:8});return h.translate(0,0,-(t-c*2)/2),h}function pt(n,e,{cast:t=!0,receive:i=!0}={}){const s=new ct(n,e);return s.castShadow=t,s.receiveShadow=i,s}function tt(n,e,t,i,{x:s=0,y:r=0,z:o=0,r:a=.12,seg:l=4,...c}={}){const h=pt(Qn(n,e,t,a,l),typeof i=="number"?ht(i,c):i);return h.position.set(s,r+e/2,o),h}function bt(n,e,t,i,{x:s=0,y:r=0,z:o=0,seg:a=36,...l}={}){const c=pt(Qh(n,e,t,a),typeof i=="number"?ht(i,l):i);return c.position.set(s,r+t/2,o),c}function Ke(n,e=0,t=0,i=0){const s=new Ns;return s.position.set(e,t,i),n&&n.add(s),s}function Ct(n,e,t){const i=document.createElement("canvas");i.width=n,i.height=e;const s=i.getContext("2d");t(s,n,e);const r=new Cv(i);return r.colorSpace=Xt,r.anisotropy=8,r.redraw=o=>{s.clearRect(0,0,n,e),(o||t)(s,n,e),r.needsUpdate=!0},r}function pn(n,e,t,{rough:i=.7,emissive:s=!1,transparent:r=!1}={}){const o=new mn({map:t,roughness:i,transparent:r});s&&(o.emissive=new Ze(16777215),o.emissiveMap=t,o.emissiveIntensity=.55);const a=new ct(new ai(n,e),o);return a.receiveShadow=!s,a}function Ht(n,e,t,i,s,r){const o=Math.min(r,i/2,s/2);n.beginPath(),n.moveTo(e+o,t),n.arcTo(e+i,t,e+i,t+s,o),n.arcTo(e+i,t+s,e,t+s,o),n.arcTo(e,t+s,e,t,o),n.arcTo(e,t,e+i,t,o),n.closePath()}function Xe(n,e,t,i,{size:s=40,weight:r=800,color:o="#1e2227",align:a="left",max:l=0,font:c=Fr,base:h="alphabetic"}={}){let u=s;if(n.textAlign=a,n.textBaseline=h,n.fillStyle=o,n.font=`${r} ${u}px ${c}`,l)for(;u>10&&n.measureText(e).width>l;)u-=2,n.font=`${r} ${u}px ${c}`;return n.fillText(e,t,i),u}function Ec(n,e,t,i=99){if(tu.test(e))return __(n,String(e),t,i);const s=[];let r="";for(const o of String(e).split(" ")){const a=r?`${r} ${o}`:o;n.measureText(a).width<=t||!r?r=a:(s.push(r),r=o)}return r&&s.push(r),s.length>i&&(s.length=i,s[i-1]=s[i-1].replace(/\s*\S*$/,"")+"…"),s}const tu=/[\u2e80-\u9fff\uf900-\ufaff\u3000-\u303f\uff00-\uffef]/,m_=/^[，。、：；！？）」』》〉】…%]/,g_=/[（「『《〈【]$/,wc=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter("zh",{granularity:"word"}):null,v_=n=>tu.test(n);function __(n,e,t,i){const s=wc?Array.from(wc.segment(e),l=>l.segment):e.match(/[\u2e80-\u9fff\uf900-\ufaff\u3000-\u303f\uff00-\uffef]|[^\s\u2e80-\u9fff\uf900-\ufaff\u3000-\u303f\uff00-\uffef]+|\s+/g)||[],r=[];for(const l of s){const c=r[r.length-1];c!==void 0&&(m_.test(l)||g_.test(c)&&!/^\s/.test(l))?r[r.length-1]=c+l:r.push(l)}const o=[];let a="";for(const l of r){const c=a+l;!a.trim()||n.measureText(c.trimEnd()).width<=t?a=c:(o.push(a.trimEnd()),a=l.trimStart())}if(a.trim()&&o.push(a.trimEnd()),o.length>i){o.length=i;let l=o[i-1];for(;l&&n.measureText(`${l}…`).width>t;)l=l.slice(0,-1);o[i-1]=`${l.replace(/[\s，、：；]+$/,"")}…`}return o}const nu=n=>"#"+n.toString(16).padStart(6,"0"),at=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Tt=(n,e,t)=>n+(e-n)*t,Ei=n=>n*n*n*(n*(n*6-15)+10),x_=()=>window.matchMedia("(hover: none)").matches,er=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches,y_=[{t:[-7.2,4.05,-4.25],az:-10,el:3,w:4.4,h:6.3,m:{t:[-7.2,3.35,-4.25],w:3.3,h:4.5}},{t:[-1,3.75,-2.2],az:-12,el:5,w:9.6,h:7.4,m:{t:[-1,3.9,-2.2],w:9.2,h:6.2}},{t:[-.6,.45,1.5],az:8,el:50,w:8.6,h:4.2,m:{t:[-1,.45,1.5],w:8,h:4}},{t:[5.4,5.55,-2.7],az:-13,el:3,w:3.6,h:5.4},{t:[-6.4,1.2,1.2],az:4,el:14,w:4,h:3.1},{t:[7.3,1.15,-2.8],az:26,el:20,w:5.2,h:3.3},{t:[7.45,.95,1.7],az:8,el:24,w:4,h:2.9},{t:[-7.2,4.05,-4.25],az:-6,el:3,w:4.4,h:6.3,m:{t:[-7.2,3.35,-4.25],w:3.3,h:4.5}}],Tc={R:{x0:.47,x1:.98,y0:.12,y1:.92},L:{x0:.02,x1:.53,y0:.12,y1:.92},M:{x0:.03,x1:.97,y0:.085,y1:.485,cy:.235}},Vo=Math.PI/180,M_={t:[0,-1.5,1.5],az:30,el:27,w:42,h:30,cy:.45,m:{w:32,cy:.46}},Ac={D:{x0:.05,x1:.95,y0:.12,y1:.94},M:{x0:.04,x1:.96,y0:.1,y1:.86}},Zi=2,Cc=2.2;function S_(n){const{camera:e,size:t}=n,i=[...document.querySelectorAll(".chapter")],s=er();let r=[],o=null;const a=()=>{const I=t.small?36:30,A=Math.tan(I*Vo/2);e.fov=I;const w=(y,P)=>{const b=P.x1-P.x0,C=P.y1-P.y0,L=Math.max(y.w/(.92*2*A*t.aspect*b),y.h/(.92*2*A*C));return{t:new N(...y.t),az:y.az*Vo,el:y.el*Vo,dist:L,cx:(P.x0+P.x1)/2,cy:y.cy??P.cy??(P.y0+P.y1)/2}},M=y=>t.small&&y.m?{...y,...y.m}:y;r=y_.map((y,P)=>w(M(y),t.small?Tc.M:Tc[ei[P].side])),o=w(M(M_),t.small?Ac.M:Ac.D)};let l=[];const c=()=>l=i.map(I=>I.offsetTop);a(),c(),_e.on("resize",()=>(a(),c())),new ResizeObserver(c).observe(document.getElementById("story"));const h=()=>{const I=window.scrollY,A=window.innerHeight,w=l.length;if(I>=l[w-1])return w-1;for(let M=w-2;M>=0;M--)if(I>=l[M]){const y=l[M+1]-l[M],P=Math.max(0,1-.75*A/y);return M+Ei(at(((I-l[M])/y-P)/(1-P)))}return 0},u={x:0,y:0,sx:0,sy:0};window.addEventListener("pointermove",I=>{I.pointerType!=="touch"&&(u.x=I.clientX/window.innerWidth*2-1,u.y=I.clientY/window.innerHeight*2-1)});const f={pos:new N,tgt:new N,cx:.5,cy:.5},p={pos:new N,tgt:new N,cx:.5,cy:.5};let g=!0,x=-1,m=window.scrollY;const d=(I,A,w)=>f.pos.set(Math.sin(I)*Math.cos(A),Math.sin(A),Math.cos(I)*Math.cos(A)).multiplyScalar(w).add(f.tgt),_={on:!s&&window.scrollY<10,t:0,pushed:!1},S={t:0,velocity:0,intro:_.on};_.on&&document.documentElement.classList.add("intro");const v=()=>{_.pushed||(_.pushed=!0,document.documentElement.classList.remove("intro"),_e.emit("intro:push"))},z=()=>{_.on&&_.t<Zi&&(_.t=Zi)};return["pointerdown","keydown","wheel","touchstart"].forEach(I=>window.addEventListener(I,z,{passive:!0})),S.update=I=>{const A=h();S.t=A,S.velocity=(window.scrollY-m)/Math.max(I,.001),m=window.scrollY;const w=1-Math.exp(-I*4);if(u.sx+=(u.x-u.sx)*w,u.sy+=(u.y-u.sy)*w,_.on&&(_.t+=I,_.t>=Zi&&v(),(window.scrollY>40||_.t>=Zi+Cc)&&(v(),_.on=!1)),_.on){const P=at(_.t/Zi),b=Ei(at((_.t-Zi)/Cc)),C=o,L=r[0];f.tgt.lerpVectors(C.t,L.t,b),d(Tt(C.az-.1*P,L.az,b),Tt(C.el,L.el,b),Tt(C.dist*(1-.07*P),L.dist,b)),f.cx=Tt(C.cx,L.cx,b),f.cy=Tt(C.cy,L.cy,b)}else{const P=Math.min(r.length-2,Math.floor(A)),b=A-P,C=r[P],L=r[P+1];f.tgt.lerpVectors(C.t,L.t,b);const V=Math.sin(Math.PI*b)*Math.min(9,C.t.distanceTo(L.t)*.38),F=t.small||s?0:1;d(Tt(C.az,L.az,b)+u.sx*.045*F,Tt(C.el,L.el,b)-u.sy*.025*F,Tt(C.dist,L.dist,b)+V),f.cx=Tt(C.cx,L.cx,b),f.cy=Tt(C.cy,L.cy,b)}const M=g||s?1:1-Math.exp(-I*5.5);g=!1,p.pos.lerp(f.pos,M),p.tgt.lerp(f.tgt,M),p.cx+=(f.cx-p.cx)*M,p.cy+=(f.cy-p.cy)*M,e.position.copy(p.pos),e.lookAt(p.tgt),e.setViewOffset(t.w,t.h,(.5-p.cx)*t.w,(.5-p.cy)*t.h,t.w,t.h);const y=Math.round(A);y!==x&&(x=y,_e.emit("chapter",y))},S}const iu=[];function It(n,e={}){return n.userData.hit=e,iu.push(n),n}function b_(n){let e=n;for(;e;){if(e.userData&&e.userData.hit)return e;e=e.parent}return null}function E_(n){const{camera:e,renderer:t}=n,i=t.domElement,s=document.getElementById("tip"),r=new u_,o=new ye;let a=null,l=null,c=0;const h=m=>{const d=i.getBoundingClientRect();o.set((m.clientX-d.left)/d.width*2-1,-((m.clientY-d.top)/d.height)*2+1),r.setFromCamera(o,e);const _=r.intersectObjects(iu,!0);for(const S of _){const v=b_(S.object);if(v)return{root:v,hit:S,h:v.userData.hit}}return null},u=()=>s.classList.remove("show"),f=(m,d,_)=>{const S=typeof m.tip=="function"?m.tip(d):m.tip;if(!S)return u();s.textContent!==S&&(s.textContent=S);const v=Math.min(_.clientX+16,window.innerWidth-s.offsetWidth-8);s.style.transform=`translate(${v}px, ${_.clientY+20}px)`,s.classList.add("show")},p=()=>{if(u(),!a)return;const m=a.userData.hit;m.jelly&&m.jelly.hover(!1),m.hover&&m.hover(!1),a=null,i.style.cursor=""};window.addEventListener("pointermove",m=>{if(m.pointerType==="touch")return;if(l){const S=m.clientX-l.x,v=m.clientY-l.y;l.x=m.clientX,l.y=m.clientY,l.moved+=Math.abs(S)+Math.abs(v),l.h.drag(S,v);return}if(m.target!==i)return p();const d=h(m),_=m.clientX-c;if(c=m.clientX,!d)return p();d.root!==a&&(p(),a=d.root,d.h.jelly&&d.h.jelly.hover(!0),d.h.hover&&d.h.hover(!0,d.hit),i.style.cursor=d.h.drag?"grab":"pointer"),d.h.move&&d.h.move(d.hit,_),f(d.h,d.hit,m)}),document.documentElement.addEventListener("pointerleave",p),window.addEventListener("scroll",u,{passive:!0});const g=()=>{if(!l)return 0;const m=l;return l=null,m.h.drop&&m.h.drop(),i.style.cursor=a?"grab":"",m.moved};let x=null;i.addEventListener("pointerdown",m=>{if(x={x:m.clientX,y:m.clientY,t:performance.now()},m.pointerType==="touch"||m.button!==0)return;const d=h(m);if(!(!d||!d.h.drag)){l={h:d.h,x:m.clientX,y:m.clientY,moved:0},m.preventDefault();try{i.setPointerCapture(m.pointerId)}catch{}d.h.grab&&d.h.grab(d.hit),i.style.cursor="grabbing",u()}}),i.addEventListener("pointerup",m=>{const d=g();if(!x)return;const _=Math.hypot(m.clientX-x.x,m.clientY-x.y),S=performance.now()-x.t<600;if(x=null,d>8||_>10||!S)return;const v=h(m);if(!v)return;const z=typeof v.h.sound=="function"?v.h.sound(v.hit):v.h.sound;v.h.click?v.h.click(v.hit):v.h.jelly&&v.h.jelly.poke(1),Vt(z===void 0?"pop":z),u(),_e.emit("poke",v.root)}),i.addEventListener("pointercancel",()=>{g(),x=null})}class ft{constructor(e=0,{k:t=170,c:i=9}={}){this.x=e,this.v=0,this.target=e,this.k=t,this.c=i}step(e){const t=Math.max(1,Math.ceil(e/.008)),i=e/t;for(let s=0;s<t;s++)this.v+=(-this.k*(this.x-this.target)-this.c*this.v)*i,this.x+=this.v*i;return this.x}kick(e){this.v+=e}snap(e){this.x=this.target=e,this.v=0}get resting(){return Math.abs(this.v)<.001&&Math.abs(this.x-this.target)<1e-4}}const Yr=[];class Ot{constructor(e,{k:t=170,c:i=9,squash:s=1,hop:r=1,tilt:o=1,grow:a=1.07}={}){this.obj=e,this.p=e.position.clone(),this.r=e.rotation.clone(),this.s=e.scale.clone(),this.amp={squash:s,hop:r,tilt:o},this.growTo=a,this.sq=new ft(0,{k:t,c:i}),this.up=new ft(0,{k:t*.75,c:i*.9}),this.tx=new ft(0,{k:t*.6,c:i*.7}),this.tz=new ft(0,{k:t*.6,c:i*.7}),this.g=new ft(1,{k:220,c:13}),this.pop=new ft(1,{k:150,c:10}),this.wait=0,Yr.push(this)}poke(e=1){this.sq.kick(-2.6*e*this.amp.squash),this.up.kick(3.4*e*this.amp.hop),this.tz.kick((Math.random()-.5)*3.2*e*this.amp.tilt),this.tx.kick((Math.random()-.5)*2.2*e*this.amp.tilt)}arrive(){this.wait>0||(this.pop.x=.86,this.pop.v=2.5,this.sq.kick(1.4*this.amp.squash))}spawn(e){this.wait=e,this.pop.snap(1e-4)}hover(e){this.g.target=e?this.growTo:1,e&&this.sq.kick(1.3*this.amp.squash)}update(e){this.wait>0&&(this.wait-=e,this.wait<=0&&(this.pop.target=1,this.pop.kick(5)));const t=this.sq.step(e),i=this.g.step(e)*this.pop.step(e),s=Math.abs(this.up.step(e)),r=this.obj;r.scale.set(this.s.x*i*(1-t*.5),this.s.y*i*(1+t),this.s.z*i*(1-t*.5)),r.position.y=this.p.y+s,r.rotation.x=this.r.x+this.tx.step(e)*.12,r.rotation.z=this.r.z+this.tz.step(e)*.12}}function w_(n){for(let e=0;e<Yr.length;e++)Yr[e].update(n)}function T_(n){for(const e of Yr)e.spawn(n(e.obj))}const Zn=-7.25,wi=-4.45;function A_(){return Ct(1024,512,(e,t,i)=>{e.fillStyle=nu(Oe.oak),e.fillRect(0,0,t,i);for(let s=0;s<70;s++){const r=Math.random()*i;e.strokeStyle=`rgba(${Math.random()>.5?"120,80,40":"255,240,215"},${.05+Math.random()*.08})`,e.lineWidth=1+Math.random()*3,e.beginPath(),e.moveTo(0,r);for(let o=0;o<=t;o+=64)e.lineTo(o,r+Math.sin(o*.01+s)*5);e.stroke()}})}function C_(){const n=Ct(256,256,(e,t,i)=>{e.fillStyle=nu(Oe.felt),e.fillRect(0,0,t,i);for(let s=0;s<9e3;s++)e.fillStyle=Math.random()>.5?"rgba(255,255,255,0.10)":"rgba(70,85,100,0.08)",e.fillRect(Math.random()*t,Math.random()*i,1.5,1.5)});return n.wrapS=n.wrapT=qr,n.repeat.set(7,3),n}function R_(){return Ct(256,256,(n,e,t)=>{const i=n.createRadialGradient(e/2,t/2,0,e/2,t/2,e/2);i.addColorStop(0,"rgba(70,60,50,0.30)"),i.addColorStop(.55,"rgba(70,60,50,0.12)"),i.addColorStop(1,"rgba(70,60,50,0)"),n.fillStyle=i,n.fillRect(0,0,e,t)})}function P_(n){const e=Ke(n,3.2,Zn,8.4);e.rotation.y=Math.PI+.5;const t=ht(Oe.rubber,{rough:.5});for(let l=0;l<5;l++){const c=Ke(e);c.rotation.y=l/5*Math.PI*2,c.add(tt(.36,.24,2.5,t,{y:.34,z:1.2,r:.1}));const h=pt(new Hn(.24,16,12),t);h.position.set(0,.24,2.35),c.add(h)}e.add(bt(.17,.22,3.3,Oe.alu,{y:.45,rough:.3,metal:.6}));const i=Ke(e),s=ht(Oe.chair,{rough:.9});i.add(tt(4.5,.8,4.3,s,{y:3.7,r:.36}));const r=tt(4.3,4.7,.7,s,{y:5.2,z:-2.15,r:.34});r.rotation.x=-.1,i.add(r),i.add(tt(.6,2.4,.34,t,{y:3.4,z:-2.3,r:.1}));for(const l of[-1,1])i.add(tt(.34,1.6,.34,t,{x:l*2.35,y:4.1,z:-.5,r:.1})),i.add(tt(.6,.34,2.5,t,{x:l*2.35,y:5.6,z:-.2,r:.15}));const o=new Ot(e,{tilt:.5,hop:.6}),a=new ft(0,{k:26,c:5.2});return It(e,{jelly:o,click:()=>{a.target+=Math.PI*2,o.poke(.8)},drag:l=>a.target+=l*.012,tip:()=>oe("tipChair"),sound:"whoosh"}),{root:e,jelly:o,update:l=>i.rotation.y=a.step(l)}}function L_(n){const e=Ke(n),t=pt(Qn(18,.5,8.5,.22,5),new mn({map:A_(),roughness:.58}));t.position.y=-.25,e.add(t);const i=ht(Oe.metal,{rough:.45,metal:.1});for(const h of[-1,1]){for(const u of[-1,1])e.add(tt(.5,6.4,.5,i,{x:h*8,y:-6.9,z:u*3.3,r:.12}));e.add(tt(.56,.4,7.9,i,{x:h*8,y:Zn,z:0,r:.16})),e.add(tt(.5,.4,7.1,i,{x:h*8,y:-.9,z:0,r:.12}))}e.add(tt(15.6,1.3,.2,i,{y:-2.6,z:-3.5,r:.08}));const s=new mn({map:C_(),roughness:.96}),r=pt(Qn(19.4,8.6,.45,.1,3),s);r.position.set(0,2.9,wi-.225),e.add(r);const o=ht(Oe.alu,{rough:.35,metal:.55});e.add(tt(19.9,.3,.62,o,{y:7.15,z:wi-.225,r:.12}));for(const h of[-1,1])e.add(tt(.3,8.75,.62,o,{x:h*9.8,y:-1.45,z:wi-.225,r:.12})),e.add(tt(.34,5.9,.5,o,{x:h*9.1,y:Zn,z:wi-.225,r:.1})),e.add(tt(.5,.3,2.6,o,{x:h*9.1,y:Zn,z:wi-.225,r:.12}));e.add(bt(15.2,15.4,.4,Oe.floor,{y:Zn-.5,z:1.4,seg:80,rough:.9})),e.add(bt(15,15.2,.1,Oe.floor,{y:Zn-.1,z:1.4,seg:80,rough:.9}));const a=bt(6.4,6.4,.06,14147818,{x:1.2,y:Zn,z:5.6,seg:64,rough:1});a.castShadow=!1,e.add(a);const l=new ct(new ai(52,52),new Di({map:R_(),transparent:!0,depthWrite:!1,toneMapped:!1}));l.rotation.x=-Math.PI/2,l.position.set(0,Zn-.56,1.4),l.renderOrder=-1,e.add(l);const c=P_(e);return{root:e,chair:c,update:c.update}}const su=""+new URL("badge-photo-DxchB4Ep.jpg",import.meta.url).href,xi=new N(-7.2,6.6,wi+.16),St=750,Vs=1050,Rc=9,I_=ei.length-1,D_=()=>({band:"#2e6be6",line1:oe("workPass"),line2:xe.status,facts:xe.facts.slice(0,2),no:xe.staffNo}),U_=()=>({band:"#3f9b62",line1:xe.next.company,line2:oe("newHirePass"),facts:xe.next.facts.slice(0,2),no:"No. — — — —"}),Un=new Image;function ru(n,e){Ht(n,0,0,St,Vs,58),n.clip(),n.fillStyle=e,n.fillRect(0,0,St,Vs)}function Pc(n,e){n.save(),ru(n,"#ffffff"),n.fillStyle=e.band,n.fillRect(0,0,St,300),n.fillStyle="rgba(0,20,40,0.42)",Ht(n,St/2-74,40,148,30,15),n.fill(),Xe(n,e.line1,St/2,138,{size:42,color:"#fff",align:"center",max:640}),Xe(n,e.line2,St/2,188,{size:28,weight:700,color:"rgba(255,255,255,0.86)",align:"center",max:600});const t=St/2,i=372;if(n.fillStyle="#fff",n.beginPath(),n.arc(t,i,146,0,Math.PI*2),n.fill(),n.save(),n.beginPath(),n.arc(t,i,130,0,Math.PI*2),n.clip(),Un.complete&&Un.naturalWidth){const o=Math.min(Un.naturalWidth,Un.naturalHeight);n.imageSmoothingQuality="high",n.drawImage(Un,(Un.naturalWidth-o)/2,(Un.naturalHeight-o)/2,o,o,t-130,i-130,260,260)}else n.fillStyle="#dfe7f4",n.fillRect(t-140,i-140,280,280),n.fillStyle="#9db0cd",n.beginPath(),n.arc(t,i-26,50,0,Math.PI*2),n.fill(),n.beginPath(),n.ellipse(t,i+112,100,72,0,0,Math.PI*2),n.fill();n.restore(),Xe(n,xe.name,St/2,640,{size:92,color:"#1e2227",align:"center",max:660}),Xe(n,xe.title,St/2,712,{size:46,color:e.band,align:"center",max:640}),n.strokeStyle="rgba(30,34,39,0.16)",n.lineWidth=3,n.setLineDash([10,10]),n.beginPath(),n.moveTo(60,766),n.lineTo(St-60,766),n.stroke(),n.setLineDash([]),e.facts.forEach((o,a)=>{const l=a?St*.72:St*.28;Xe(n,o.k.toUpperCase(),l,818,{size:25,weight:700,color:"#8b929c",align:"center"}),Xe(n,o.v,l,868,{size:40,color:"#1e2227",align:"center",max:300})});let s=7,r=64;for(n.fillStyle="#1e2227";r<400;){s=(s*9301+49297)%233280;const o=3+s%4*3;n.fillRect(r,922,o,74),r+=o+5+s%3*3}Xe(n,e.no,St-64,972,{size:32,weight:700,color:"#4c5460",align:"right",font:hn}),n.restore()}function N_(n,e,t){n.globalAlpha=.92,n.strokeStyle="#d9534f",n.lineWidth=10,Ht(n,14,14,e-28,t-28,22),n.stroke(),Xe(n,xe.next.stamp,e/2,t/2+4,{size:48,color:"#d9534f",align:"center",base:"middle",max:e-76})}function z_(n){n.save(),ru(n,"#f7f8fa"),n.fillStyle="#2e6be6",n.fillRect(0,0,St,26),Xe(n,oe("getInTouch"),66,150,{size:64,color:"#1e2227",max:440}),Xe(n,oe("contactCaps"),St-66,146,{size:28,weight:700,color:"#8b929c",align:"right"}),Kr().slice(0,4).forEach((o,a)=>{const l=250+a*116;Xe(n,o.label.toUpperCase(),66,l,{size:25,weight:700,color:"#8b929c"}),Xe(n,o.value,66,l+52,{size:42,color:"#1e2227",max:620})});const e=9,t=23,i=St/2-t*e/2,s=730;n.fillStyle="#fff",Ht(n,i-18,s-18,t*e+36,t*e+36,18),n.fill();let r=11;n.fillStyle="#1e2227";for(let o=0;o<t;o++)for(let a=0;a<t;a++){r=(r*9301+49297)%233280;const l=a<7&&o<7||a>t-8&&o<7||a<7&&o>t-8,c=a<7?a:a-(t-7),h=o<7?o:o-(t-7),u=c===0||c===6||h===0||h===6||c>1&&c<5&&h>1&&h<5;(l?u:r%5<2)&&n.fillRect(i+a*e,s+o*e,e,e)}Xe(n,oe("qrPlaceholder"),St/2,1e3,{size:26,weight:700,color:"#8b929c",align:"center",max:660}),n.restore()}function F_(n){const e=Ke(n,xi.x,xi.y,wi),t=bt(.05,.05,.3,Oe.alu,{metal:.7,rough:.3});t.rotation.x=Math.PI/2,t.position.set(0,0,.12),e.add(t);const i=pt(new Hn(.2,20,14),ht(Oe.red,{rough:.3}));i.position.z=.3,e.add(i);const s=Ke(n,xi.x,xi.y,xi.z),r=new mn({color:Oe.blue,roughness:.8});for(const $ of[-1,1]){const ue=tt(.2,1.62,.035,r,{r:.015});ue.position.set($*.1,-.78,$*.02),ue.rotation.z=$*.075,s.add(ue)}const o=Ke(s,0,-1.5,.02),a=Ke(o),l=Ke(a,0,-1.85,0);a.add(tt(.34,.5,.1,Oe.alu,{y:-.36,metal:.7,rough:.3,r:.045})),l.add(pt(eu(2.5,3.5,.09,.22),ht(16777215,{rough:.25,clearcoat:.6})));const c=Ct(St,Vs,$=>Pc($,D_())),h=Ct(St,Vs,$=>Pc($,U_()));Un.onload=()=>{c.redraw(),h.redraw()},Un.src=su;const u=pn(2.5,3.5,c,{rough:.35,transparent:!0});u.position.z=.052;const f=Ct(St,Vs,z_),p=pn(2.5,3.5,f,{rough:.35,transparent:!0});p.position.z=-.052,p.rotation.y=Math.PI,l.add(u,p);const g=Ct(420,140,N_),x=pn(1.26,.42,g,{rough:.6,transparent:!0});x.position.set(.39,.18,.058),x.rotation.z=.24,x.visible=!1,l.add(x);const m=new ft(1,{k:300,c:19});let d=!1,_=!1;const S=new Ot(a,{hop:0,tilt:.4,squash:.7,grow:1.05}),v=new ft(0,{k:34,c:1.5}),z=new ft(0,{k:70,c:4}),I=new ft(0,{k:46,c:2.6}),A=new ft(0,{k:60,c:6.5}),w=new ft(0,{k:120,c:22});v.kick(2.2);const M={root:s,pin:e,jelly:S,nudge:$=>v.kick($),onSwap:null,onStamp:null,card:{node:a,flip:l}},y=er();let P="old",b="old",C=!1;const L=()=>{const $=P!==b;P=b,u.material.map=P==="new"?h:c,x.visible=P==="new"&&d,r.color.setHex(P==="new"?Oe.green:Oe.blue),Math.round(A.target/Math.PI)%2&&(A.target+=Math.PI),$&&M.onSwap&&M.onSwap(P)},V=$=>{if(b=$,!(b===P&&!C)){if(y)return L();C||(C=!0,Vt("whoosh",{vol:.7}),w.x=Math.abs(w.x),w.k=120,w.c=22,w.target=Rc)}};_e.on("chapter",$=>V($===I_?"new":"old")),_e.on("lang",()=>[c,h,f,g].forEach($=>$.redraw()));let F=!1,K=0,W=0;return It(o,{jelly:S,click:()=>{if(P==="new"&&!d&&!C){d=!0,_=!0,x.visible=!0,m.x=y?1:2.8,m.v=0;return}A.target+=Math.PI,I.kick(2.6),v.kick((Math.random()>.5?1:-1)*1.6),S.poke(.6)},move:($,ue)=>v.kick(at(ue*.035,-1.2,1.2)),grab:()=>{F=!0,K=0,W=0},drag:$=>{const ue=$*.0035;v.x=at(v.x+ue,-1,1),K+=ue},drop:()=>{F=!1,v.v=at(W,-9,9)},tip:()=>oe(P==="new"?d?"tipBadgeFlip":"tipBadgeStamp":"tipBadgeSwing"),sound:()=>P==="new"&&!d&&!C?"":"flip"}),M.update=($,ue)=>{let ve;if(F?(W+=(K/Math.max($,.001)-W)*.35,K=0,v.v=0,ve=v.x):(v.target=Math.sin(ue*.8)*.025,ve=at(v.step($),-.9,.9)),s.rotation.z=ve,z.target=F?-W*.04:-v.v*.07,o.rotation.z=z.step($),x.visible){const ee=m.step($);x.scale.setScalar(Math.max(.9,ee)),x.material.opacity=at(1.25-(ee-1)*.5),_&&ee<=1.06&&(_=!1,Vt("stamp"),Vt("sparkle",{delay:.12}),S.sq.kick(-2.2),I.kick(3),v.kick((Math.random()>.5?1:-1)*.9),M.onStamp&&M.onStamp(),_e.emit("stamped"))}o.rotation.x=-Math.abs(I.step($))*.16;const Ie=A.step($);l.rotation.y=Ie,l.position.z=Math.abs(Math.sin(Ie))*1.35;let Fe=w.step($);C&&Fe>Rc-.5&&(C=!1,L(),w.k=70,w.c=10,w.target=0,v.kick((Math.random()>.5?1:-1)*2.2),I.kick(2.2)),C||(Fe=Math.abs(Fe)),s.position.y=xi.y+Fe},M}function O_(n,e){const t=[Oe.noteY,Oe.noteP,Oe.noteB,Oe.noteG,Oe.blue,Oe.red],i=new ai(.2,.12),s=Array.from({length:56},(c,h)=>{const u=new ct(i,new Di({color:t[h%t.length],side:Kt,transparent:!0}));return u.visible=!1,n.add(u),{m:u,v:new N,w:new N,life:0,g:9}}),r=er(),o=Math.random;return{burst:({origin:c=e,wall:h=!0,scale:u=1}={})=>{if(!r)for(const f of s)h?(f.m.position.set(c.x+(o()-.5)*2.6,c.y-.4+o()*1.2,c.z+.5+o()*.6),f.v.set((o()-.5)*5,2.5+o()*4.5,.4+o()*2.2)):(f.m.position.set(c.x+(o()-.5)*.5*u,c.y+(o()-.5)*.4*u,c.z+(o()-.5)*.5*u),f.v.set((o()-.5)*9,2+o()*6.5,(o()-.5)*5).multiplyScalar(u)),f.w.set(o()*10-5,o()*10-5,o()*10-5),f.g=9*u,f.life=1.9+o()*1.1,f.m.scale.setScalar(u),f.m.material.opacity=1,f.m.visible=!0},update:c=>{for(const h of s)h.life<=0||(h.life-=c,h.v.y-=h.g*c,h.v.multiplyScalar(Math.max(0,1-1.5*c)),h.m.position.addScaledVector(h.v,c),h.m.rotation.x+=h.w.x*c,h.m.rotation.y+=h.w.y*c,h.m.rotation.z+=h.w.z*c,h.m.material.opacity=at(h.life/.5),h.life<=0&&(h.m.visible=!1))}}}const rn={x:0,y:0,active:!1},ou=new Set,k_=n=>ou.add(n);window.addEventListener("pointermove",n=>{n.pointerType!=="touch"&&(rn.x=n.clientX/window.innerWidth*2-1,rn.y=n.clientY/window.innerHeight*2-1,rn.active=!0)},{passive:!0});window.addEventListener("pointerdown",n=>{n.pointerType!=="touch"&&ou.forEach(e=>e())},{passive:!0});const B_={c:"#6b7689",k:"#c792ea",v:"#82aaff",p:"#d6deeb",s:"#c3e88d",n:"#f78c6c"},Go=()=>xe.about.code.reduce((n,e)=>n+e.reduce((t,i,s)=>t+(s%2?i.length:0),0),0);function H_(n,e,t,i,s){const r=e/1640;n.fillStyle="#1b1f27",n.fillRect(0,0,e,t),n.fillStyle="#272c38",n.fillRect(0,0,e,84*r),["#ff5f57","#febc2e","#28c840"].forEach((c,h)=>{n.fillStyle=c,n.beginPath(),n.arc((46+h*42)*r,42*r,13*r,0,Math.PI*2),n.fill()}),n.fillStyle="#1b1f27",Ht(n,196*r,18*r,310*r,80*r,16*r),n.fill(),Xe(n,"about.me.js",226*r,64*r,{size:31*r,weight:600,color:"#d6deeb",font:hn});const o=74*r;let a=i,l=null;if(xe.about.code.forEach((c,h)=>{const u=180*r+h*o;Xe(n,String(h+1),100*r,u,{size:34*r,weight:500,color:"#4a5263",align:"right",font:hn});let f=150*r;n.textAlign="left",n.font=`600 ${44*r}px ${hn}`;for(let p=0;p<c.length&&a>0;p+=2){const g=c[p+1].slice(0,a);a-=g.length,n.fillStyle=B_[c[p]],n.fillText(g,f,u),f+=n.measureText(g).width,l={x:f,y:u}}}),s){n.fillStyle="#d6deeb";const c=l||{x:150*r,y:180*r};n.fillRect(c.x+5*r,c.y-40*r,20*r,50*r)}n.fillStyle="#2e6be6",n.fillRect(0,t-64*r,e,64*r),Xe(n,`● ${xe.status}`,36*r,t-21*r,{size:30*r,weight:800,color:"#fff"}),Xe(n,`UTF-8  ·  ${xe.title}`,e-36*r,t-21*r,{size:28*r,weight:700,color:"#dbe6ff",align:"right",max:e*.5})}function V_(n,{small:e}){const t=Ke(n,-1,0,-2.2),i=ht(Oe.alu,{rough:.3,metal:.6});t.add(tt(3.4,.18,2.1,i,{r:.09})),t.add(tt(.8,2.6,.3,i,{y:.1,z:-.35,r:.1})),t.add(tt(8.6,5.1,.4,Oe.bezel,{y:1.5,r:.18,rough:.4}));const s=e?820:1640,r=e?470:940;let o=Go(),a=!0;const l=Ct(s,r,(b,C,L)=>H_(b,C,L,o,a)),c=pn(8.2,4.7,l,{rough:.3,emissive:!0});c.position.set(0,4.05,.206),t.add(c);const h=Ct(64,64,b=>{b.beginPath(),[[8,4],[8,50],[20,39],[29,58],[37,54],[28,36],[44,36]].forEach(([C,L],V)=>V?b.lineTo(C,L):b.moveTo(C,L)),b.closePath(),b.lineJoin="round",b.lineWidth=5,b.strokeStyle="#111",b.stroke(),b.fillStyle="#fff",b.fill()}),u=new ct(new ai(.44,.44),new Di({map:h,transparent:!0,toneMapped:!1}));u.visible=!1,t.add(u);const f=new ft(0,{k:300,c:30}),p=new ft(0,{k:300,c:30}),g=pt(Qh(.15,.15,4.8,20),ht(Oe.bezel,{rough:.35}));g.rotation.z=Math.PI/2,g.position.set(0,6.82,.42),t.add(g),t.add(tt(.9,.4,.8,Oe.bezel,{y:6.56,z:.05,r:.12,rough:.35}));const x=new mn({color:16773584,emissive:16765834,emissiveIntensity:1.6,roughness:.4}),m=pt(new Bn(4.4,.05,.14),x,{cast:!1,receive:!1});m.position.set(0,6.68,.48),t.add(m);const d=new Kh(16768942,0,16,1.7);d.position.set(0,6.3,1.4),t.add(d);const _=new ft(1,{k:90,c:9});let S=!0;const v=new Ot(t,{squash:.5,hop:.5,tilt:.5,grow:1.03});let z=!1,I=0,A=0,w=!1,M=!1;const y=()=>{z=!0,I=0,o=0};return _e.on("lang",()=>{if(w)return y();z=!1,o=Go(),l.redraw()}),_e.on("chapter",b=>{w=b===1,w&&!M&&(M=!0,y())}),It(c,{jelly:v,click:()=>{v.poke(.7),y()},tip:()=>oe("tipRetype"),sound:"tick"}),It(g,{click:()=>{S=!S,_.target=S?1:0,v.poke(.4)},tip:()=>oe(S?"tipLightOff":"tipLightOn"),sound:"switch"}),{root:t,jelly:v,update:b=>{const C=Math.max(0,_.step(b));if(d.intensity=22*C,x.emissiveIntensity=.05+1.6*C,rn.active&&(u.visible=!0,f.target=rn.x*3.85,p.target=-rn.y*2.05,u.position.set(f.step(b)+.165,4.05+p.step(b)-.19,.216)),z){I+=b*85;const L=Go(),V=Math.min(L,Math.floor(I));(V-o>=2||V===L)&&(o=V,a=!0,l.redraw(),Vt("type")),V===L&&(z=!1)}else w&&(A+=b,A>.55&&(A=0,a=!a,l.redraw()))},typing:()=>z}}const Lc={Escape:"Esc",Tab:"Tab",CapsLock:"Caps",ShiftLeft:"⇧",ShiftRight:"⇧",Backspace:"⌫",Enter:"↵",ArrowUp:"↑",ArrowLeft:"←",ArrowDown:"↓",ArrowRight:"→",ControlLeft:"Ctrl",ControlRight:"Ctrl",MetaLeft:"⌘",MetaRight:"⌘"},yi=.7,Rr=.3,G_=xe.skills.length,au=G_+2,Ic=au*yi,Dc={violet:9074912,blue:5211370,green:5812346,amber:15904846};function W_(n,e){return Ct(128,128,(t,i,s)=>{Xe(t,n,i/2,s/2+4,{size:46,weight:800,color:e,align:"center",base:"middle",max:i-26})})}function q_(n,e,t){const s=Math.round(320/t);return Ct(320,s,r=>{const o=n(),a=o.length>8?o.indexOf(" "):-1,l=a>0?[o.slice(0,a),o.slice(a+1)]:[o],c=l.length>1?s*.36:Math.min(s*.46,64);l.forEach((h,u)=>{const f=l.length>1?s*(.31+u*.4):s/2+2;Xe(r,h,320/2,f,{size:c,weight:800,color:e,align:"center",base:"middle",max:294})})})}function X_(n){const e=Ke(n,-1,0,1.5),t=Ke(e);t.rotation.x=.06,t.add(tt(7.45,.34,Ic+.4,Oe.kbBase,{r:.16,rough:.5}));const i=[],s={},r=(b,C,L,V,{legend:F,ink:K="#69717c",skill:W=-1,tex:$,texSize:ue}={})=>{const ve=L*yi-.1,Ie=yi-.1,Fe=pt(Qn(ve,Rr,Ie,.1,3),ht(V,{rough:.42}));if(Fe.position.set(-3.5+(b+L/2)*yi,.34+Rr/2-.05,-Ic/2+(C+.5)*yi),Fe.userData.key=i.length,F){s[F]=i.length;const ee=L>1,[ae,be]=ue||(ee?[ve*.92,ve*.92*.4]:[Ie*.9,Ie*.9]),he=pn(ae,be,$||W_(F,K),{transparent:!0,rough:.5});he.rotation.x=-Math.PI/2,he.position.y=Rr/2+.004,Fe.add(he)}t.add(Fe),i.push({mesh:Fe,y0:Fe.position.y,s:new ft(0,{k:420,c:15}),skill:W,delay:b*.045+C*.03,fired:!0})};["Esc","F1","F2","F3","F4","F5","F6","F7","F8","F9"].forEach((b,C)=>r(C,0,1,C?Oe.key:Oe.red,{legend:b,ink:C?"#69717c":"#fff"}));const o=b=>xe.skills.flatMap(C=>C.items)[b],a=[],l=["Tab","⇧","Caps","Fn"],c=["⌫","↵","↑","⌥"],h=[];let u=0,f=0;xe.skills.forEach((b,C)=>{const L=b.items.length,V=L>4,F=V?10/L:2,K=b.tone==="amber"?"#4a3200":"#fff",W=(F*yi-.1)*.92,$=Math.min((yi-.1)*.86,W*.5);V||r(0,C+1,1,Oe.keyGrey,{legend:l[f],ink:"#fff"});for(let ue=0;ue<(V?L:4);ue++){const ve=b.items[ue],Ie=(V?0:1)+ue*F;if(ve){h[u]=i.length;const Fe=q_(()=>(({key:ee,name:ae})=>ee||ae)(xe.skills[C].items[ue]),K,W/$);a.push(Fe),r(Ie,C+1,F,Dc[b.tone]||Dc.blue,{legend:ve.key||ve.name,ink:K,skill:u,tex:Fe,texSize:[W,$]}),u++}else r(Ie,C+1,F,Oe.key)}V||r(9,C+1,1,Oe.keyGrey,{legend:c[f++],ink:"#fff"})});const p=au-1;r(0,p,1,Oe.keyGrey,{legend:"Ctrl",ink:"#fff"}),r(1,p,1,Oe.keyGrey,{legend:"⌘",ink:"#fff"});const g=i.length;r(2,p,5,Oe.key),["←","↓","→"].forEach((b,C)=>r(7+C,p,1,Oe.keyGrey,{legend:b,ink:"#fff"}));const x=new Ot(e,{squash:.35,hop:.4,tilt:.3,grow:1.02}),m={root:e,jelly:x,keys:i,skillKey:h,ghost:!0};let d=-1,_=-1,S=!1,v=!1,z=-1,I=0;const A=(b,C=1)=>i[b]&&i[b].s.kick(-3.4*C);m.press=A,m.keyTop=(b,C)=>i[b].mesh.localToWorld(C.set(0,Rr/2,0));const w=b=>{let C=b.object;for(;C&&C.userData.key===void 0;)C=C.parent;return C?C.userData.key:-1},M=b=>{b!==d&&(d=b,_e.emit("key:hover",b>=0?i[b].skill:-1))};It(e,{hover:(b,C)=>M(b?w(C):-1),move:b=>M(w(b)),click:b=>{const C=w(b);if(C<0)return x.poke(.5);A(C,1.2),i[C].skill>=0&&_e.emit("key:poke",i[C].skill)},tip:b=>{const C=w(b),L=C>=0?o(i[C].skill):null;return L?L.name:""},sound:b=>w(b)>=0?"key":"pop"});const y=h.filter(b=>b!==void 0);window.addEventListener("keydown",b=>{if(b.repeat||!b.code)return;let C=-1;if(b.code==="Space")C=g;else if(/^F[1-9]$/.test(b.code))C=s[b.code];else if(Lc[b.code])C=s[Lc[b.code]];else if(y.length){let L=0;for(let V=0;V<b.code.length;V++)L=L*31+b.code.charCodeAt(V)>>>0;C=y[L%y.length]}C>=0&&(A(C,1.1),v&&!b.metaKey&&!b.ctrlKey&&!b.altKey&&!/^(Meta|Control|Alt|Shift)/.test(b.code)&&Vt("key"))}),_e.on("lang",()=>a.forEach(b=>b.redraw())),_e.on("skill:hover",b=>_=b>=0&&h[b]!==void 0?h[b]:-1),_e.on("skill:poke",b=>h[b]!==void 0&&A(h[b],1.4)),_e.on("chapter",b=>{const C=S;S=b===2,v=b===1||b===2,S&&!C&&(z=0,i.forEach(L=>L.fired=!1))});const P=b=>{if(z>=0){z+=b;let C=0;for(const L of i)!L.fired&&z>=L.delay&&(L.fired=!0,L.s.kick(-2.6)),L.fired||C++;C||(z=-1)}else S&&m.ghost&&(I+=b,I>.9&&(I=Math.random()*.5,A(Math.floor(Math.random()*i.length),.7)));for(let C=0;C<i.length;C++){const L=i[C];L.s.target=C===d?-.07:C===_?.16:0,L.mesh.position.y=L.y0+Math.max(-.15,L.s.step(b))}};return m.update=P,m}function $_(n){n.add(tt(2.9,.05,2.5,4015442,{x:4.35,z:1.75,r:.02,rough:.95}));const e=Ke(n,4.3,.05,1.8);e.rotation.y=-.18,e.add(tt(.98,.44,1.55,Oe.key,{r:.22,seg:6,rough:.35})),e.add(tt(.04,.03,.7,Oe.keyGrey,{y:.43,z:-.4,r:.01})),e.add(tt(.14,.14,.3,Oe.rubber,{y:.37,z:-.42,r:.06}));const t=new Ot(e,{hop:.8});It(e,{jelly:t,sound:"tick"});const i=new ft(0,{k:120,c:16}),s=new ft(0,{k:120,c:16});return k_(()=>t.sq.kick(-.9)),{root:e,jelly:t,update:o=>{rn.active&&(i.target=rn.x*.72,s.target=rn.y*.42,e.position.x=4.3+i.step(o),e.position.z=1.8+s.step(o))}}}const qt=810,jr=600;function Uc(n,e){const t=xe.experience[e],i=xe.experience.length;n.save(),Ht(n,0,0,qt,jr,26),n.clip(),n.fillStyle="#fffdf8",n.fillRect(0,0,qt,jr),n.fillStyle="#d9534f",n.fillRect(0,0,qt,150),Xe(n,t.period,qt/2,104,{size:62,color:"#fff",align:"center",max:qt-80}),Xe(n,t.short||t.company,qt/2,290,{size:84,color:"#1e2227",align:"center",max:qt-80}),Xe(n,[t.role,t.place].filter(Boolean).join(" · "),qt/2,372,{size:44,color:"#2e6be6",align:"center",max:qt-100}),n.strokeStyle="rgba(30,34,39,0.14)",n.lineWidth=3,n.beginPath(),n.moveTo(60,446),n.lineTo(qt-60,446),n.stroke(),Xe(n,oe("roleOf",{i:e+1,n:i}),70,528,{size:40,weight:700,color:"#8b929c",max:qt-140-i*44});for(let s=0;s<i;s++)n.fillStyle=s===e?"#d9534f":"rgba(30,34,39,0.16)",n.beginPath(),n.arc(qt-80-(i-1-s)*44,514,s===e?15:11,0,Math.PI*2),n.fill();n.restore()}function Y_(n){const e=Ke(n,-6.4,0,1.2);e.rotation.y=.16;const t=new rl;t.moveTo(-.75,0),t.lineTo(.75,0),t.lineTo(0,2.3),t.closePath();const i=new ro(t,{depth:3,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04,bevelSegments:2});i.translate(0,0,-1.5),i.rotateY(-Math.PI/2),e.add(pt(i,ht(15196888,{rough:.85})));const s=new Qs(.12,.028,8,18),r=ht(Oe.rubber,{rough:.35,metal:.5});for(let _=0;_<7;_++){const S=pt(s,r);S.rotation.y=Math.PI/2,S.position.set(-1.2+_*.4,2.3,0),e.add(S)}let o=0;const a=Ct(qt,jr,_=>Uc(_,o)),l=pn(2.7,2,a,{rough:.85,transparent:!0}),c=Ke(e,0,2.3,0);c.rotation.x=-.315,l.position.set(0,-1.2,.07),c.add(l);let h=0;const u=Ct(qt,jr,_=>Uc(_,h)),f=pn(2.7,2,u,{rough:.85,transparent:!0});f.material.side=Kt,f.position.set(0,-1.2,.1);const p=Ke(e,0,2.3,0);p.add(f),p.visible=!1;const g=new ft(0,{k:46,c:7.5}),x=new Ot(e,{hop:.9}),m=_=>{const S=xe.experience.length;_=(_%S+S)%S,_!==o&&(h=o,o=_,Vt("page",{vol:.7}),u.redraw(),a.redraw(),p.visible=!0,g.snap(0),g.target=2.6,g.kick(5),x.sq.kick(1.2))};return _e.on("job",m),_e.on("lang",()=>{a.redraw(),u.redraw()}),It(e,{jelly:x,click:()=>{m(o+1),x.poke(.7)},tip:()=>oe("tipNextRole"),sound:""}),{root:e,jelly:x,update:_=>{if(!p.visible)return;const S=g.step(_);p.rotation.x=-.315-Math.min(2.5,Math.max(0,S)),S>=2.5&&(p.visible=!1)}}}const Ps=new N(5.4,5.55,-2.7),Wo=-.28,Nc=3,qo=4.9,j_=2.76,zc=4.66,Or=840,Ha=1420,Fc=["#ffd866","#ff9eb5","#8fd0ff","#a5e3a0"],yn=3,kr=112,Br=1206,lu=28,ts=72,Hr=Ha-52;function J_(n,e){const t=lu*e,i=Math.max(1,Math.min(n,yn)),s=(Br*e-t*(i-1))/i;return Array.from({length:n},(r,o)=>({x:112*e,y:kr*e+o*(s+t),w:688*e,h:s}))}function Z_(n,e,t,i=t){const s=Ec(n,e,t,2);if(s.length<2)return s;if(v_(e)){const o=n.measureText(e).width;let a=null;for(const l of e.matchAll(/[，、；：]/g)){const c=e.slice(0,l.index+1),h=e.slice(l.index+1).trim(),u=n.measureText(c).width,f=n.measureText(h).width;!h||u>t||f>t||Math.min(u,f)<o*.25||(!a||Math.abs(u-f)<a.d)&&(a={d:Math.abs(u-f),lines:[c,h]})}if(a)return a.lines}const r=Ec(n,e,Math.min(i,Math.max(t*.5,n.measureText(e).width*.56)));return r.length===2?r:s}const Ls=(n,e,t,i)=>{n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.fill()};function K_(n,e,t,i,s,r){const o=e/Or,a=i.length,l=Math.max(1,Math.min(a,yn)),{active:c,prog:h,scroll:u,max:f,pitch:p}=r,g=f?Math.max(0,Math.min(a-yn,Math.round(u/p))):0;n.fillStyle="#141922",n.fillRect(0,0,e,t),n.fillStyle="#1c2330",n.fillRect(0,0,e,72*o),["#ff5f57","#febc2e","#28c840"].forEach((A,w)=>{n.fillStyle=A,Ls(n,(38+w*36)*o,36*o,11*o)}),Xe(n,"timeline",150*o,46*o,{size:27*o,weight:600,color:"#c5cfdd",font:hn});const x=f?`${g+1}–${g+yn} / ${a}`:oe("projectCount",{n:a});Xe(n,x,e-36*o,46*o,{size:23*o,weight:600,color:"#6f7c90",align:"right",font:hn}),n.save(),n.beginPath(),n.rect(0,ts*o,e,(Hr-ts)*o),n.clip(),n.translate(0,-u);const m=s[a-1]||{y:kr*o,h:Br*o},d=64*o,_=96*o,S=m.y+m.h+10*o,v=Math.max(_,u+ts*o),z=Math.min(S,u+(kr+Br)*o),I=h>=.999?S:v+(z-v)*h;n.lineCap="round",n.strokeStyle="#3a4658",n.lineWidth=6*o,n.beginPath(),n.moveTo(d,_),n.lineTo(d,I),n.stroke(),n.fillStyle="#2b3545";for(let A=_+48*o;A<I-10*o;A+=96*o)n.fillRect(d-9*o,A-1.5*o,18*o,3*o);if(n.fillStyle="#3a4658",Ls(n,d,_,7*o),I>=S-1&&(n.beginPath(),n.moveTo(d,S+26*o),n.lineTo(d-14*o,S),n.lineTo(d+14*o,S),n.closePath(),n.fill(),Xe(n,"now",d+24*o,S+22*o,{size:22*o,weight:600,color:"#6f7c90",font:hn})),s.forEach((A,w)=>{if(A.y+A.h-u<ts*o||A.y-u>Hr*o)return;const M=i[w],y=M.color||Fc[w%Fc.length],P=A.y+56*o,b=at((I-P)/(150*o));if(b<=0)return;const C=w===c,L=A.x+(1-b)*40*o;n.globalAlpha=b,n.strokeStyle=y,n.lineWidth=4*o,n.beginPath(),n.moveTo(d,P),n.lineTo(L+6*o,P),n.stroke(),n.fillStyle="#141922",Ls(n,d,P,28*o),n.fillStyle=y,Ls(n,d,P,(C?23:18)*o),n.save(),Ht(n,L,A.y,A.w,A.h,24*o),n.fillStyle=C?"#263142":"#1d2532",n.fill(),n.clip(),n.fillStyle=y,n.fillRect(L,A.y,12*o,A.h),n.restore(),C&&(Ht(n,L,A.y,A.w,A.h,24*o),n.strokeStyle=y,n.lineWidth=5*o,n.stroke());const V=l<=2?1:.8,F=he=>he*V*o,K=L+40*o,W=A.w-74*o,$=A.y;M.period&&Xe(n,M.period,K,$+F(62),{size:F(34),weight:700,color:y,font:hn,max:W-F(80)}),Xe(n,String(w+1).padStart(2,"0"),L+A.w-30*o,$+F(64),{size:F(40),weight:700,color:"rgba(255,255,255,0.13)",align:"right",font:hn}),Xe(n,M.name,K,$+F(158),{size:F(92),color:"#f2f5fa",max:W}),n.font=`700 ${F(32)}px ${Fr}`;const ue=Math.min(W-F(46),n.measureText(M.tag).width);n.fillStyle="rgba(255,255,255,0.09)",Ht(n,K,$+F(184),ue+F(46),F(56),F(28)),n.fill(),Xe(n,M.tag,K+F(23),$+F(222),{size:F(32),weight:700,color:y,max:ue}),n.font=`800 ${F(34)}px ${Fr}`,n.fillStyle=y,n.textAlign="left",n.textBaseline="alphabetic";const ve=Z_(n,M.what,W,A.w-46*o);ve.forEach((he,De)=>n.fillText(he,K,$+F(296)+De*F(44)));const Ie=$+F(296)+(ve.length-1)*F(44)+F(22),Fe=F(48),ee=$+A.h-20*o-Fe,ae=M.steps||[];if(ae.length&&l<=2){const he=F(44),De=Ie+F(30),le=Math.max(1,Math.floor((ee-F(16)-De)/he)+1),Se=ae.length>le?[...ae.slice(0,le-1),`+${ae.length-le+1} more`]:ae,He=K+F(12);Se.length>1&&(n.strokeStyle="#3a4658",n.lineWidth=F(4),n.beginPath(),n.moveTo(He,De),n.lineTo(He,De+(Se.length-1)*he),n.stroke()),Se.forEach((ne,re)=>{n.fillStyle=y,Ls(n,He,De+re*he,F(10)),Xe(n,ne,He+F(28),De+re*he+F(11),{size:F(32),weight:600,color:"#c5cfdd",max:W-F(44)})})}else ae.length&&Ie+F(40)<ee&&Xe(n,ae.join(" → "),K,Ie+F(30),{size:F(27),weight:600,color:"#9aa6b8",max:W});n.font=`700 ${F(28)}px ${Fr}`,n.textAlign="left",n.textBaseline="alphabetic";let be=K;for(let he=0;he<M.keywords.length;he++){const De=M.keywords[he],le=n.measureText(De).width+F(32),Se=M.keywords.length-he;if(be+le>K+W-(Se>1?F(60):0)){n.fillStyle="#9aa6b8",n.fillText(`+${Se}`,be+F(6),ee+Fe*.7);break}n.fillStyle="#2a3446",Ht(n,be,ee,le,Fe,Fe/2),n.fill(),n.fillStyle="#c5cfdd",n.fillText(De,be+F(16),ee+Fe*.7),be+=le+F(10)}n.globalAlpha=1}),n.restore(),f){const A=(C,L,V)=>{n.fillStyle="#141922",n.fillRect(0,C*o,e,(L-C)*o),Xe(n,V,456*o,(L-9)*o,{size:22*o,weight:600,color:"#8fa0b8",align:"center",font:hn})};u>1&&g>0&&A(ts,104,oe("moreAbove",{n:g})),u<f-1&&a-yn-g>0&&A(1330,Hr,oe("moreBelow",{n:a-yn-g}));const w=816*o,M=8*o,y=kr*o,P=Br*o,b=P*yn/a;n.fillStyle="#232c3a",Ht(n,w,y,M,P,M/2),n.fill(),n.fillStyle="#6f7c90",Ht(n,w,y+(P-b)*at(u/f),M,b,M/2),n.fill()}n.fillStyle="#2e6be6",n.fillRect(0,t-52*o,e,52*o),Xe(n,"● projects.timeline",30*o,t-17*o,{size:24*o,weight:800,color:"#fff",font:hn}),Xe(n,r.hint,e-30*o,t-17*o,{size:23*o,weight:700,color:"#dbe6ff",align:"right"})}function Q_(n,{small:e},t){const i=xe.projects.length,s=e?Or/2:Or,r=e?Ha/2:Ha,o=s/Or,a=J_(i,o),l=a.length?a[0].h+lu*o:0,c=Math.max(0,i-yn),h=c*l,u=ht(Oe.alu,{rough:.3,metal:.6}),f=ht(Oe.rubber,{rough:.45}),p=new N(8.75,Ps.y,-4.05);n.add(tt(.6,.95,.5,u,{x:p.x,y:-.7,z:-4.12,r:.08})),n.add(bt(.11,.11,p.y+.2,u,{x:p.x,y:.2,z:p.z})),n.add(bt(.19,.19,.44,f,{x:p.x,y:p.y-.22,z:p.z}));const g=new N(-Math.sin(Wo),0,Math.cos(Wo)),x=Ps.clone().addScaledVector(g,-.34),m=x.clone().sub(p),d=pt(new Bn(m.length(),.2,.22),u);d.position.copy(p).addScaledVector(m,.5),d.rotation.y=Math.atan2(-m.z,m.x),n.add(d);const _=pt(new Hn(.17,16,12),f);_.position.copy(x),n.add(_);const S=Ke(n,Ps.x,Ps.y,Ps.z);S.rotation.y=Wo;const v=tt(Nc,qo,.3,Oe.bezel,{y:-qo/2,r:.14,rough:.4});S.add(v),S.add(tt(.95,.95,.16,f,{y:-.475,z:-.21,r:.05}));let z=[];const I=h&&!e,A=()=>z.some(Boolean)?oe(I?"screenDragPlay":"screenPlay"):oe(I?"screenDragOpen":"screenOpen"),w={active:-1,prog:1,scroll:0,max:h,pitch:l,hint:A()},M=Ct(s,r,le=>K_(le,s,r,xe.projects,a,w)),y=pn(j_,zc,M,{rough:.3,emissive:!0});y.position.z=.156,S.add(y);const P=new Ot(S,{squash:.4,hop:.3,tilt:.35,grow:1.02}),b=new ft(0,{k:150,c:17}),C=le=>{if(!le||!le.uv||le.object!==y)return-1;const Se=le.uv.x*s,He=(1-le.uv.y)*r;if(He<ts*o||He>Hr*o)return-1;const ne=He+b.x;return a.findIndex(re=>Se>=26*o&&Se<=re.x+re.w&&ne>=re.y&&ne<=re.y+re.h)};let L=-1,V=-1,F=-1,K=!1,W=-1,$=null;const ue=()=>{const le=L>=0?L:V>=0?V:F;le!==w.active&&(w.active=le,K=!0)},ve=le=>{if(!h||$||le<0||le>=i)return;const Se=Math.round(b.target/l);le<Se?b.target=le*l:le>Se+yn-1&&(b.target=(le-yn+1)*l)},Ie=new N,Fe=new N,ee=le=>!t||!le||!le.point?2.5*o:(t.getWorldDirection(Ie),2*Fe.copy(le.point).sub(t.position).dot(Ie)*Math.tan(t.fov*Math.PI/360)/window.innerHeight*(r/zc)),ae=le=>{le!==L&&(L=le,ue(),_e.emit("timeline:hover",le))},be={hover:(le,Se)=>ae(le?C(Se):-1),move:le=>ae(C(le)),click:le=>{const Se=C(le);P.poke(.3),Se>=0&&_e.emit("timeline:poke",Se)},tip:le=>{const Se=C(le);return Se>=0?oe(z[Se]?"tipPlayDemo":"tipOpen",{name:xe.projects[Se].name}):I?oe("tipDragScroll"):""},sound:le=>C(le)>=0?"tick":"pop"};return h&&(be.grab=le=>{$={scale:ee(le),v:0,t:performance.now()},b.v=0,b.target=b.x},be.drag=(le,Se)=>{if(!$)return;const He=performance.now();let ne=-Se*$.scale;const re=b.x<0&&ne<0?-b.x:b.x>h&&ne>0?b.x-h:-1;re>=0&&(ne*=.35/(1+re/(45*o))),b.x+=ne,b.target=b.x,$.v=$.v*.5+ne/Math.max(He-$.t,4)*500,$.t=He},be.drop=()=>{if(!$)return;const le=performance.now()-$.t>140?0:Math.max(-3200*o,Math.min(3200*o,$.v));$=null,b.target=Math.max(0,Math.min(c,Math.round((b.x+le*.2)/l)))*l,b.v=le,ae(-1)}),It(y,be),It(v,{jelly:P}),_e.on("project:hover",le=>{V=le,ue(),ve(le)}),_e.on("project:poke",le=>{V=le,ue(),ve(le),P.poke(.45)}),_e.on("project:read",le=>{F=le,ue(),ve(le)}),_e.on("demos",le=>{z=le,w.hint=A(),K=!0}),_e.on("lang",()=>{w.hint=A(),K=!0}),{root:S,jelly:P,update:le=>{if(h){$||(b.step(le),Math.abs(b.v)<2*o&&Math.abs(b.x-b.target)<.3*o&&b.snap(b.target));const Se=!$&&b.v===0&&b.x===b.target;Math.abs(b.x-w.scroll)>(Se?0:.05)&&(w.scroll=b.x,K=!0)}if(W>=0){W+=le;const Se=at(W/1.3);w.prog=1-Math.pow(1-Se,3),K=!1,M.redraw(),Se>=1&&(W=-1,h&&!$&&b.target===0&&Math.abs(b.x)<1&&b.kick(1800*o))}else K&&(K=!1,M.redraw())},arrive:()=>{P.arrive(),W=0},arm:{from:p.clone(),to:x.clone(),top:p.y+.1},size:{w:Nc,h:qo}}}const ex=[Oe.navy,11093055,4160858];function tx(n){return Ct(840,132,(e,t,i)=>{const[s,r]=n();Xe(e,s,30,i/2+2,{size:58,color:"#f6e7bd",base:"middle",max:500}),Xe(e,r,t-30,i/2+2,{size:40,weight:700,color:"rgba(246,231,189,0.75)",align:"right",base:"middle",max:270})})}function nx(n,e,t,i,s,r){const o=Ke(n,s,e,0);o.rotation.y=i;const a=ht(t,{rough:.7});o.add(tt(3,.07,2.1,a,{y:0,r:.03})),o.add(tt(3,.07,2.1,a,{y:.48,r:.03})),o.add(tt(3,.55,.1,a,{y:0,z:1,r:.04})),o.add(tt(2.88,.42,1.96,16052194,{y:.065,z:-.04,r:.02,rough:.95}));const l=tx(r),c=pn(2.8,.44,l,{rough:.7,transparent:!0});return c.position.set(0,.275,1.056),o.add(c),l}function ix(n,e){const t=Ke(n,.1,e,-.05),i=Ke(t);i.rotation.y=.5;const s=ht(2369583,{rough:.75});i.add(bt(.66,.74,.44,s)),i.add(tt(1.9,.09,1.9,s,{y:.42,r:.035}));const r=pt(new Hn(.1,14,10),s);r.position.y=.53,i.add(r);const o=ht(Oe.gold,{rough:.45,metal:.3});i.add(tt(.05,.04,.95,o,{y:.515,z:.47,r:.015}));const a=Ke(i,0,.52,.95);return a.add(bt(.03,.03,.3,o,{y:-.3})),a.add(bt(.07,.11,.24,o,{y:-.5})),{holder:t,cap:i,tassel:a}}function sx(n){const e=Ke(n,2.05,0,-.35),t=ht(Oe.gold,{rough:.22,metal:.9});e.add(tt(1,.36,1,5979434,{r:.08,rough:.5})),e.add(bt(.2,.34,.14,t,{y:.36})),e.add(bt(.1,.14,.5,t,{y:.48}));const i=[[.1,0],[.3,.06],[.5,.3],[.6,.66],[.63,1],[.56,1],[.52,.66],[.42,.34],[.2,.14],[0,.12]].map(([a,l])=>new ye(a,l)),s=pt(new Ks(i,40),ht(Oe.gold,{rough:.22,metal:.9,double:!0}));s.position.y=.95,e.add(s);for(const a of[-1,1]){const l=pt(new Qs(.25,.05,10,20,Math.PI),t);l.rotation.z=-a*Math.PI/2,l.position.set(a*.6,1.52,0),e.add(l)}const r=Ct(430,120,(a,l,c)=>{a.fillStyle="#e9b949",a.fillRect(0,0,l,c),Xe(a,xe.awards[0]?xe.awards[0].short||xe.awards[0].name:oe("award"),l/2,c/2+2,{size:44,color:"#4a3200",align:"center",base:"middle",max:l-30})}),o=pn(.86,.24,r,{rough:.4});return o.position.set(0,.18,.505),e.add(o),{trophy:e,plateTex:r}}function rx(n){const e=Ke(n,6.3,0,-2.7),t=v=>v.replace(/\s*[（(].*[)）]\s*$/,""),i=[()=>{const v=xe.education;return[v[0]?v[0].school:"[University]",v[0]?t(v[0].period):""]},()=>{const v=xe.education;return[v[0]?t(v[0].degree):"[Degree]",v[1]?v[1].school:""]},()=>[oe("honorsBook"),oe("itemCount",{n:xe.awards.length})]],s=Ke(e),r=i.map((v,z)=>nx(s,z*.56,ex[z],[.06,-.09,.04][z],[0,.12,-.08][z],v)),{holder:o,cap:a,tassel:l}=ix(e,3*.56+.01),{trophy:c,plateTex:h}=sx(e);_e.on("lang",()=>[...r,h].forEach(v=>v.redraw()));const u=new Ot(s,{hop:.5,tilt:.4,squash:.6,grow:1.03}),f=new Ot(a,{hop:1.6,tilt:1.4}),p=new Ot(c,{hop:1.1}),g=new ft(.5,{k:30,c:5}),x=new ft(0,{k:30,c:1.6});It(s,{jelly:u,tip:()=>{const v=xe.education;return v[0]?`${v[0].school} · ${v[0].degree}`:""},sound:"thud"});const m=()=>{f.poke(1.1),g.target+=Math.PI*2,x.kick(5)};It(a,{jelly:f,click:m,tip:()=>oe("tipTossCap"),sound:"whoosh"}),It(c,{jelly:p,click:()=>{p.poke(1);const v=xe.awards[0];v&&v.photo&&setTimeout(()=>_e.emit("photo:open",0),220)},tip:()=>{const v=xe.awards[0];return v?v.photo?oe("tipSeeAward",{name:v.name}):v.name:""},sound:"ding"});const d=v=>{a.rotation.y=g.step(v),l.rotation.x=x.step(v)*.25},_=()=>{u.arrive(),setTimeout(()=>(f.poke(.9),x.kick(4)),160),setTimeout(()=>p.poke(.8),300)},S=()=>(f.poke(.55),x.kick(3));return{root:e,update:d,arrive:_,cap:{holder:o,home:o.position.clone(),toss:m,bounce:S}}}const Nn=new Image;function ox(){return Ct(256,256,(n,e,t)=>{const i=n.createRadialGradient(e/2,t/2,20,e/2,t/2,e/2);i.addColorStop(0,"#6a4026"),i.addColorStop(.8,"#55301b"),i.addColorStop(1,"#c79a6a"),n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="#ecd6b4",n.beginPath(),n.moveTo(128,196),n.bezierCurveTo(30,130,70,50,128,100),n.bezierCurveTo(186,50,226,130,128,196),n.fill()})}function ax(n){n.add(bt(1,1,.07,Oe.cork,{x:6.8,z:2.3,rough:.9}));const e=Ke(n,6.8,.07,2.3);e.rotation.y=-.35;const t=Ke(e),i=[[0,0],[.58,0],[.68,.1],[.68,1.24],[.645,1.32],[.6,1.32],[.57,1.24],[.57,.18],[0,.18]].map(([x,m])=>new ye(x,m));t.add(pt(new Ks(i,48),ht(Oe.ceramic,{rough:.2,clearcoat:.7,double:!0})));const s=pt(new Qs(.3,.085,12,24,Math.PI),ht(Oe.ceramic,{rough:.2,clearcoat:.7}));s.rotation.z=-Math.PI/2,s.position.set(.68,.68,0),t.add(s);const r=new ct(new sl(.572,40),new mn({map:ox(),roughness:.25}));r.rotation.x=-Math.PI/2,r.rotation.z=.35,r.position.y=1.12,t.add(r);const o=Ct(512,288,(x,m,d)=>{Xe(x,oe("mugCoffee"),m/2,150,{size:112,color:"#4e2d1a",align:"center",max:m-40}),Xe(x,oe("mugChat"),m/2,214,{size:40,weight:700,color:"#b98a5e",align:"center",max:m-40})});_e.on("lang",()=>o.redraw());const a=new ct(new io(.687,.687,.62,32,1,!0,.35-.8,1.6),new mn({map:o,transparent:!0,roughness:.3}));a.position.y=.68,t.add(a);const l=[];for(let x=0;x<5;x++){const m=new Di({color:13485755,transparent:!0,opacity:0,depthWrite:!1}),d=new ct(new Hn(.15,12,10),m);d.raycast=()=>{},e.add(d),l.push(d)}const c=new Ot(e,{hop:1.1}),h=4;let u=0;const f=new ft(1,{k:70,c:9}),p=new ft(0,{k:80,c:9});return It(e,{jelly:c,click:()=>{u<h?(u++,c.poke(.7),p.kick(3.2)):(u=0,c.arrive()),f.target=1-u/h,_e.emit("sip",u)},tip:()=>oe(u<h?"tipSip":"tipRefill"),sound:()=>u<h?"sip":"pour"}),{root:e,cup:t,jelly:c,update:(x,m)=>{const d=at(f.step(x),0,1.04);r.position.y=.2+d*.92,r.visible=d>.03,t.rotation.x=Math.max(0,p.step(x))*.9;const _=Math.min(1,d*1.3);l.forEach((S,v)=>{const z=(m*.32+v/l.length)%1;S.position.set(Math.sin(z*6+v*2)*.13*(.4+z),1.25+z*1.5,Math.cos(z*5+v)*.08),S.scale.setScalar(.5+z*1.2),S.material.opacity=Math.sin(Math.PI*z)*.5*_})}}}const Xo=()=>Math.floor(Date.now()/6e4);function lx(){const n=new Date;return`${String(n.getHours()).padStart(2,"0")}:${String(n.getMinutes()).padStart(2,"0")}`}function cx(n,e,t){xe.contact,n.fillStyle="#f3f5f9",n.fillRect(0,0,e,t),Xe(n,lx(),34,52,{size:26,color:"#1e2227"}),n.fillStyle="#1e2227",Ht(n,e-82,30,48,24,7),n.fill();const i=e/2,s=176;if(Nn.complete&&Nn.naturalWidth){n.fillStyle="#fff",n.beginPath(),n.arc(i,s,74,0,Math.PI*2),n.fill(),n.save(),n.beginPath(),n.arc(i,s,66,0,Math.PI*2),n.clip();const r=Math.min(Nn.naturalWidth,Nn.naturalHeight);n.imageSmoothingQuality="high",n.drawImage(Nn,(Nn.naturalWidth-r)/2,(Nn.naturalHeight-r)/2,r,r,i-66,s-66,132,132),n.restore()}else n.fillStyle="#2e6be6",n.beginPath(),n.arc(i,s,74,0,Math.PI*2),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(i,158,26,0,Math.PI*2),n.fill(),n.beginPath(),n.ellipse(i,226,46,30,0,Math.PI,0),n.fill();Xe(n,xe.name,e/2,318,{size:46,color:"#1e2227",align:"center",max:e-50}),Xe(n,xe.title,e/2,360,{size:26,color:"#2e6be6",align:"center",max:e-60}),Kr().slice(0,3).forEach((r,o)=>{const a=404+o*110;n.fillStyle="#fff",Ht(n,26,a,e-52,94,24),n.fill(),Xe(n,r.label,50,a+36,{size:21,weight:700,color:"#8b929c"}),Xe(n,r.value,50,a+74,{size:29,color:"#1e2227",max:e-100})}),n.fillStyle="#3f9b62",Ht(n,26,742,e-52,56,28),n.fill(),Xe(n,oe("getInTouch"),e/2,780,{size:27,color:"#fff",align:"center",max:e-90})}function hx(n){const e=Ke(n,8.15,0,1);e.rotation.y=-.3;const t=ht(Oe.alu,{rough:.3,metal:.6});e.add(tt(1.3,.12,1.8,t,{z:-.3,r:.05})),e.add(tt(1.3,.24,.16,t,{y:.1,z:.5,r:.07}));const i=Ke(e,0,.14,.36);i.rotation.x=-.7;const s=tt(.9,1.5,.1,t,{y:.05,z:-.13,r:.04});i.add(s);const r=pt(eu(1.08,2.15,.13,.17),ht(2303790,{rough:.3}));r.position.y=1.075,i.add(r);const o=Ct(392,820,cx);Nn.onload=()=>o.redraw(),_e.on("lang",()=>o.redraw()),Nn.src=su;const a=pn(.98,2.05,o,{rough:.25,emissive:!0});a.position.set(0,1.075,.068),i.add(a);const l=new Ot(e,{hop:.9,tilt:.6}),c=new ft(0,{k:1400,c:9});It(e,{jelly:l,click:()=>{l.poke(.7),c.kick(9)},tip:()=>oe("tipBuzz"),sound:"buzz"});let h=Xo();return{root:e,jelly:l,update:p=>{i.rotation.z=c.step(p)*.12,Xo()!==h&&(h=Xo(),o.redraw())},ring:()=>{c.kick(11),Vt("buzz",{vol:.55})}}}function ux(n){const e=ax(n),t=hx(n);return{update:(i,s)=>{e.update(i,s),t.update(i)},cup:e.cup,arrive:()=>{e.jelly.arrive(),setTimeout(()=>(t.jelly.poke(.6),t.ring()),220)}}}function dx(n){const e=Ke(n,-8.05,0,2.9),t=ht(Oe.pot,{rough:.8});e.add(bt(.6,.56,.07,t)),e.add(bt(.66,.48,.86,t,{y:.07})),e.add(bt(.73,.73,.18,t,{y:.84})),e.add(bt(.64,.64,.04,4863528,{y:1,rough:1}));const i=new Hn(1,18,12),s=[],r=(c,h,u,f)=>{for(let p=0;p<c;p++){const g=Ke(e,0,1,0);g.rotation.y=f+p/c*Math.PI*2;const x=h+p%2*.12;g.rotation.z=x;const m=pt(i,ht(p%2?Oe.leaf:Oe.leafDark,{rough:.55}));m.scale.set(.075,u,.3),m.position.y=u*.92,g.add(m),s.push({pivot:g,t:x,s:new ft(0,{k:42,c:2.4}),ph:Math.random()*6})}};r(4,.2,.86,.4),r(5,.62,.74,0);const o=new Ot(e,{hop:.7,tilt:.5,grow:1.04}),a=c=>s.forEach(h=>h.s.kick((Math.random()-.5)*c));return It(e,{jelly:o,sound:"rustle",hover:c=>c&&a(2.2),click:()=>{o.poke(.8),a(6)}}),{root:e,jelly:o,update:(c,h)=>{for(const u of s)u.s.target=Math.sin(h*1.1+u.ph)*.12,u.pivot.rotation.z=u.t+u.s.step(c)*.2}}}function fx(n){const e=Ke(n,4,0,-3);e.add(bt(.44,.38,1.05,7438479,{rough:.5})),[[Oe.noteY,-.14,.1,.16],[Oe.blue,.12,-.08,-.2],[Oe.red,.02,.16,.06]].forEach(([s,r,o,a])=>{const l=Ke(e,r,.3,o);l.rotation.z=a,l.rotation.x=a*.6,l.add(bt(.055,.055,1.25,s,{rough:.45})),l.add(bt(.012,.055,.16,15323046,{y:1.25,rough:.7}))});const i=new Ot(e,{hop:1});return It(e,{jelly:i}),{root:e,jelly:i}}function px(n){const e=dx(n);return fx(n),{plant:e,update:e.update}}const $o=new N(5,0,-.55),Is=new N(0,.05,0),mx=4;function gx(){const s=[0,.24,.5,.74,1.001],r=s.length-2,o=.022,a=.028,l=.04,c=S=>.15*(1-.66*Math.pow(S,1.3)),h=S=>S>.9?Math.sqrt(Math.max(0,1-((S-.9)/.1)**2)):1,u=new Ze(16112032),f=new Ze(14918985),p=new Ze(11034398),g=new Ze,x=[],m=[],d=[];for(let S=0;S<=150;S++){const v=S/150*2-1,z=Math.abs(v),I=v<0?-1:1,A=v*1.38,w=.6*Math.sin(A),M=.6*(1-Math.cos(A)),y=Math.sin(A),P=-Math.cos(A),b=.5*(c(z)+o*r*(1-z))*h(z);for(let C=0;C<=32;C++){const L=-Math.PI/2+C/32*Math.PI*2,V=L-Math.PI/2,F=Math.min(1,Math.abs(z+l*V*I));let K=0;for(;K<r&&F>=s[K+1];)K++;const W=at((F-s[K])/(s[K+1]-s[K])),$=Math.pow(Math.sin(Math.PI*W),.7),ue=(c(z)+o*(r-K)+a*$)*h(z),ve=Math.cos(L),Ie=Math.sin(L),Fe=ue*1.12*ve,ee=ue*(Ie>0?.95:.5)*Ie;x.push(w+y*Fe,b+ee,M+P*Fe);const ae=K>0?Math.exp(-W/.14):0,be=at(.3+.38*Math.max(0,Ie)+.22*$+.3*z*z-.6*ae-(Ie<0?.25:0)+.05*Math.sin(F*110));be<.5?g.copy(u).lerp(f,be/.5):g.copy(f).lerp(p,(be-.5)/.5),m.push(g.r,g.g,g.b)}}for(let S=0;S<150;S++)for(let v=0;v<32;v++){const z=S*33+v,I=z+32+1;d.push(z,z+1,I,z+1,I+1,I)}const _=new $t;return _.setAttribute("position",new mt(x,3)),_.setAttribute("color",new mt(m,3)),_.setIndex(d),_.computeVertexNormals(),_.translate(0,0,-.108),_}function vx(n,e){const t=Ke(n,$o.x,$o.y,$o.z),i=[[0,0],[.58,0],[.74,.02],[.97,.1],[1,.105],[.98,.125],[.72,.05],[0,.035]].map(([w,M])=>new ye(w,M));t.add(pt(new Ks(i,56),ht(Oe.ceramic,{rough:.2,clearcoat:.7,double:!0})));const s=new Hn(1,8,6);[[.1,.62],[-.62,.34],[.5,.52],[-.2,-.6],[.66,-.18],[-.44,.58]].forEach(([w,M],y)=>{const P=pt(s,ht(y%2?15318122:14129733,{rough:.7}));P.scale.set(.045,.012,.03),P.rotation.y=y*1.3,P.position.set(w,.056,M),t.add(P)});const r=Ke(t,Is.x,Is.y,Is.z),o=Ke(r);o.rotation.y=.35,o.scale.setScalar(1.08);const a=new Jh({vertexColors:!0,roughness:.42,clearcoat:.45,clearcoatRoughness:.3,side:Kt});o.add(pt(gx(),a));const l=new Ot(o,{hop:1.3,tilt:1.1,grow:1.1}),c={root:t,jelly:l,onReveal:null},h=er(),u=new ft(0,{k:60,c:9.5}),f={x:0,y:.08};_e.on("egg:target",w=>Object.assign(f,w));let p=!1,g=!1,x=0,m=.5;It(t,{jelly:l,click:()=>{g=!0,l.poke(.9),_e.emit("egg:open"),!h&&(p=!0,u.target=1,m=window.matchMedia("(max-width: 860px)").matches?.4:.5,setTimeout(()=>p&&c.onReveal&&c.onReveal(r.getWorldPosition(new N)),430))},tip:()=>oe(g?"tipCroissant":"tipCroissantHmm"),sound:"whoosh"}),_e.on("egg:close",()=>{p&&(p=!1,u.target=0,setTimeout(()=>l.poke(1.1),360))});const d=new N,_=new N,S=new N,v=new Ft,z=new Ft,I=new Ft,A=new N(0,1,0);return c.update=w=>{const M=u.step(w);if(!p&&Math.abs(M)<.002&&u.resting){r.position.copy(Is),r.quaternion.identity(),r.scale.setScalar(1);return}const y=at(M);d.set(f.x,f.y,.5).unproject(e),_.copy(d).sub(e.position).normalize(),S.copy(e.position).addScaledVector(_,mx).sub(t.position),r.position.lerpVectors(Is,S,M),r.position.y+=Math.sin(Math.PI*y)*.6,x+=w*1.2*y,d.copy(A).lerp(_.negate(),.62).normalize(),v.setFromUnitVectors(A,d).multiply(z.setFromAxisAngle(A,x)),r.quaternion.copy(I).slerp(v,y),r.scale.setScalar(Tt(1,m,y))},c}const _x=14251863,Jr=1.5,Ti=1,Va=1.05,zs=.25,Ki=Jr/12,Yo=Ti/4,Oc=.24,mi={W:Jr,H:Ti,D:Va,LEG:zs},kc=(n,e,t)=>({yaw:n.yaw+(e.yaw-n.yaw)*t,el:n.el+(e.el-n.el)*t,stretch:n.stretch+(e.stretch-n.stretch)*t});function xx(n,{x:e=0,y:t=0,z:i=0,ry:s=0,size:r=1}={}){const o=Ke(n,e,t,i);o.rotation.y=s,o.scale.setScalar(r);const a=ht(_x,{rough:.42,clearcoat:.5}),l=ht(1974823,{rough:.25,clearcoat:.6}),c=Ke(o),h=[-4.5,-2.5,2.5,4.5].map(A=>{const w=pt(Qn(Ki*1.05,zs+.08,.36,.045,3),a);return w.position.set(A*Ki,(zs+.08)/2,0),c.add(w),w}),u=(zs+.08)/2,f=Ke(c,0,zs,0),p=pt(Qn(Jr,Ti,Va,.17,5),a);p.position.y=Ti/2,f.add(p);const g=[-1,1].map(A=>{const w=pt(Qn(Ki*1.05,Ti/4,.09,.04,3),l,{cast:!1});return w.position.set(A*3.5*Ki,Ti*.625,Va/2-.025),f.add(w),{eye:w,x0:w.position.x,y0:w.position.y}}),x=[-1,1].map(A=>{const w=Ke(f,A*(Jr/2-.02),Ti*.375,0),M=pt(Qn(Ki*2+.04,Yo,.4,.07,3),a);return M.position.x=A*(Ki+.02),w.add(M),{sx:A,pivot:w}}),m=({q:A=0,hopY:w=0,lean:M=0,turn:y=0,blink:P=0,look:b=0,lookY:C=0,happy:L=0,legs:V})=>{c.position.y=w,f.scale.set(1+A*.5,1-A,1+A*.5),f.rotation.set(0,y,M);for(const{eye:F,x0:K,y0:W}of g)F.scale.y=Math.max(.08,(1-P)*(1-.72*L)),F.position.x=K+b*.035,F.position.y=W+C*.03;h.forEach((F,K)=>F.position.y=u+(V?V[K]:0))},d=(A,{yaw:w,el:M,stretch:y})=>{const{sx:P,pivot:b}=x[A];b.scale.x=y,b.rotation.set(0,P>0?-w:w,P>0?M:-M)},_=new N,S=(A,w)=>{const{sx:M,pivot:y}=x[A];f.updateWorldMatrix(!0,!1),_.copy(w),f.worldToLocal(_),_.y+=Yo/2,_.sub(y.position);const P=Math.hypot(_.x,_.z);return{yaw:Math.atan2(_.z,M*_.x),el:Math.atan2(_.y,P),stretch:_.length()/Oc}},v=(A,{yaw:w,el:M,stretch:y},P)=>{const{sx:b,pivot:C}=x[A];f.updateWorldMatrix(!0,!1);const L=Oc*y,V=Math.cos(M)*L;return P.set(b*V*Math.cos(w),Math.sin(M)*L-Yo/2,V*Math.sin(w)).add(C.position),f.localToWorld(P)},z={left:null,right:null},I=(A,w,M)=>{m(A);const y=S(0,w);y.el+=A.lift;const P=S(1,M),b={...A.free,stretch:1};z.left=kc(y,b,1-A.onKey),z.right=kc(P,b,1-A.onMouse),d(0,z.left),d(1,z.right)};return d(0,{yaw:0,el:0,stretch:1}),d(1,{yaw:0,el:0,stretch:1}),{root:o,hop:c,top:f,torso:p,legs:h,eyes:g,pose:m,apply:d,solve:S,tip:v,update:I,last:z}}const gi=Math.PI*2,jo=new N(0,1,0),wt=(n,e)=>n+Math.random()*(e-n),Jo=(n,e)=>1-Math.exp(-n*e);function yx(n,e,t,{intro:i=!1}={}){const{keyboard:s,monitor:r,badge:o,calendar:a,screen2:l,study:c,coffee:h}=t,u=er(),f=x_(),p=e.size,g=Ke(n),x=Ke(g),m=xx(x),d=new Ot(x,{hop:.7,tilt:.7,grow:1.08}),_={q:0,hopY:0,lean:0,turn:0,spin:0,blink:0,look:0,lookY:0,happy:0,legs:[0,0,0,0],arm:[null,null],rate:16,gaze:!1},S=()=>{_.q=_.hopY=_.lean=_.turn=_.spin=_.blink=_.look=_.lookY=_.happy=0,_.legs.fill(0),_.arm[0]=_.arm[1]=null,_.rate=16,_.gaze=!1},v=[0,1].map(()=>({p:new N,lift:0})),z=[0,1].map(()=>({yaw:0,el:0,stretch:1})),I=(T,O,q=0)=>{v[T].p.copy(O),v[T].lift=q,_.arm[T]=v[T]},A=(T,O,q,G=1)=>{const se=z[T];se.yaw=O,se.el=q,se.stretch=G,_.arm[T]=se},w={yaw:.3,el:-.6,stretch:1},M=T=>{A(0,.25,1.15+Math.sin(T*13)*.18,1.35),A(1,.25,1.15+Math.sin(T*13+2)*.18,1.35),_.happy=1,_.gaze=!0},y=(T,O)=>{A(T,.45+Math.sin(O*14)*.4,1.3,1.2),_.happy=Math.max(_.happy,.6)},P=new N,b=new N,C=new N,L={},V=o.card,F=(T,O,q,G)=>G.set(T,O,V.flip.position.z+q).applyMatrix4(V.node.matrixWorld);let K=0,W=0;L.badge={name:"badge",nest:[o.root,o.pin],where(T){V.node.updateWorldMatrix(!0,!1),F(1,-.1-mi.LEG,.48,T.pos),V.node.getWorldQuaternion(T.tilt),T.yaw=0,T.scale=1},enter(){u||o.nudge(.9),K=V.flip.rotation.y,W=0,this.wave=1.3,this.next=wt(4,7)},grip(){o.root.updateWorldMatrix(!0,!1),I(0,P.set(.12,-1.05,.07).applyMatrix4(o.root.matrixWorld))},still(){this.grip(),A(1,.5,-.3)},play(T,O){const q=V.flip.rotation.y;W+=(Math.abs(q-K)/Math.max(T,.001)-W)*Jo(12,T),K=q;const G=at(W*.25-.1);_.hopY=G*.55*Math.abs(Math.sin(O*10));for(let se=0;se<4;se++)_.legs[se]=Math.sin(O*3.2+se*1.7)*.05;if(G>.05){M(O);return}this.grip(),this.next-=T,this.next<0&&(this.wave=1.4,this.next=wt(5,9)),this.wave>0?(this.wave-=T,y(1,O)):A(1,.5,-.3)}},L.type={name:"type",nest:[s.root],where(T){s.keyTop(8,T.pos),T.yaw=0,T.tilt.identity(),T.scale=1},enter(){s.ghost=!1,this.phase=0,this.burst=0,this.next=wt(.8,2),this.was=r.typing(),this.joy=0,this.prev=[.5,0]},leave(){s.ghost=!0},claws(T,O){s.keyTop(7,P),P.z+=.16,I(0,P,T),s.keyTop(9,P),P.z+=.16,I(1,P,O)},still(){this.claws(.25,.25)},play(T,O){const q=r.typing();if(this.was&&!q&&(this.joy=1.2),this.was=q,this.joy>0){this.joy-=T,M(O),_.hopY=Math.abs(Math.sin(this.joy*7.5))*.35;return}if(this.next-=T,!q&&this.burst<=0&&this.next<0&&(this.burst=wt(.7,1.6),this.next=wt(2.5,5.5)),this.burst-=T,!q&&this.burst<=0){this.claws(.22,.22);return}this.phase+=T*(q?7:5.5);const G=[0,0];for(let se=0;se<2;se++){const ge=(this.phase+se*.5)%1;ge<this.prev[se]&&s.press(se?9:7,.55),this.prev[se]=ge,G[se]=.6*Math.sin(Math.PI*ge)**2}this.claws(G[0],G[1]),_.rate=40,_.lean=Math.sin(this.phase*gi)*.05,_.q=.05+Math.abs(Math.sin(this.phase*gi))*.03,_.legs[1]=Math.max(0,Math.sin(this.phase*gi))*.04,_.legs[2]=Math.max(0,-Math.sin(this.phase*gi))*.04,_.gaze=!0,_.lookY=-.6,_.look=Math.sin(O*1.3)*.3}};const $=[];s.keys.forEach((T,O)=>T.skill>=0&&$.push(O)),L.keys={name:"keys",nest:[s.root],cur:$[0],from:-1,hopT:1,h:.5,dx:0,wait:1,ask:-1,prepare(T){let O=$[0],q=1/0;for(const G of $){const se=s.keyTop(G,P).distanceToSquared(T);se<q&&(q=se,O=G)}this.cur=O,this.hopT=1},where(T){this.hopT<1?(s.keyTop(this.from,b),s.keyTop(this.cur,C),T.pos.lerpVectors(b,C,Ei(this.hopT)),T.pos.y+=Math.sin(Math.PI*this.hopT)*this.h):s.keyTop(this.cur,T.pos),T.yaw=0,T.tilt.identity(),T.scale=1},enter(){s.ghost=!1,this.wait=wt(.5,.9),this.land()},leave(){s.ghost=!0,this.hopT=1},land(){s.press(this.cur,1);const T=s.keys[this.cur].skill;T>=0&&_e.emit("key:poke",T)},hopTo(T){s.keyTop(this.cur,b),s.keyTop(T,C),this.dx=C.x-b.x,this.h=.45+.12*b.distanceTo(C),this.from=this.cur,this.cur=T,this.hopT=0},pick(){s.keyTop(this.cur,b);const T=$.filter(q=>q!==this.cur&&s.keyTop(q,C).distanceTo(b)<1.75),O=T.length?T:$.filter(q=>q!==this.cur);return O[Math.floor(Math.random()*O.length)]},still(){A(0,.3,.2),A(1,.3,.2)},play(T,O){if(this.hopT<1){this.hopT=Math.min(1,this.hopT+T/.34),_.q=this.hopT<.5?-.2:-.06,_.turn=at(this.dx*.25,-.4,.4)*Math.sin(Math.PI*this.hopT),A(0,.2,.95,1.25),A(1,.2,.95,1.25),_.happy=.5,_.legs.fill(.05),this.hopT>=1&&(this.land(),d.sq.kick(-1.8),this.wait=wt(1.3,2.4));return}const q=this.ask>=0&&this.ask!==this.cur;this.wait-=T,q&&this.wait>.18&&(this.wait=.18),this.wait<=0&&this.hopTo(q?this.ask:this.pick());const G=O*7;_.legs[0]=_.legs[1]=Math.max(0,Math.sin(G))*.05,_.legs[2]=_.legs[3]=Math.max(0,-Math.sin(G))*.05,_.lean=Math.sin(G/2)*.06,A(0,.35,.25+Math.sin(G/2)*.35,1.05),A(1,.35,.25-Math.sin(G/2)*.35,1.05)}},_e.on("skill:hover",T=>L.keys.ask=T>=0&&s.skillKey[T]!==void 0?s.skillKey[T]:-1);const ue=l.arm,ve={hide:.68,peek:.42,hot:.32};L.arm={name:"arm",u:ve.hide,hot:!1,hop:0,where(T){T.pos.lerpVectors(ue.from,ue.to,this.u),T.pos.y=ue.top,T.yaw=-.28,T.tilt.identity(),T.scale=1},enter(){this.out=!1,this.wait=wt(.6,1.2),this.waving=0},grip(){for(let T=0;T<2;T++)P.lerpVectors(ue.from,ue.to,this.u+(T?-.09:.09)),P.y=ue.top,I(T,P)},still(){this.u=ve.peek,this.grip()},play(T,O){this.wait-=T,this.wait<0&&(this.out=!this.out,this.wait=this.out?wt(1.6,2.6):wt(1.2,2.4),this.out&&Math.random()<.45&&(this.waving=1.1));const q=this.out||this.hot;this.u+=((this.hot?ve.hot:this.out?ve.peek:ve.hide)-this.u)*Jo(5,T),this.grip(),this.hot?(_.gaze=!0,_.look=-1,_.lean=.1,_.happy=.3):this.waving>0&&q&&(this.waving-=T,y(1,O)),this.hop>0&&(this.hop-=T,_.hopY=Math.sin(Math.PI*at(1-this.hop/.4))*.35,_.happy=1)}};const Ie=T=>L.arm.hot=T>=0;_e.on("timeline:hover",Ie),_e.on("project:hover",Ie);const Fe=()=>L.arm.hop=.4;_e.on("timeline:poke",Fe),_e.on("project:poke",Fe);const ee={desk:1.6,phone:1.55},ae={x:-.2,claw:.8},be=(T,O,q,G,se)=>{const ge=Math.sin(T.rotation.y),de=Math.cos(T.rotation.y);return se.set(T.position.x+O*de+q*ge,G,T.position.z-O*ge+q*de)},he={px:null,h:1};_e.on("resize",()=>he.px=null);const De=new N,le=T=>{let O=1/0;for(const q of[-1.5/2,mi.W/2])for(const G of[-.77-mi.D/2,-.77+mi.D/2])be(a.root,ae.x+q,G,T+mi.LEG+mi.H*1.02+.03,De).project(e.camera),O=Math.min(O,(1-De.y)/2*he.h);return O},Se=()=>{const T=p.small?ee.phone:ee.desk;if(he.px===null){const G=document.querySelector("header"),se=e.renderer.domElement.getBoundingClientRect(),ge=G?Math.max(0,...[...G.children].map(de=>de.getBoundingClientRect().bottom)):0;he.px=ge?ge+2-se.top:-1/0,he.h=se.height||1}if(le(T)>=he.px)return T;let O=0,q=T;for(let G=0;G<10;G++){const se=(O+q)/2;le(se)>=he.px?O=se:q=se}return O};L.calendar={name:"calendar",nest:[a.root],y:0,z:0,st:"down",t:0,joy:!1,where(T){const O=a.root;be(O,ae.x,Tt(-1.34,-.77,this.z),this.y,T.pos),T.yaw=O.rotation.y,T.tilt.identity(),T.scale=1},prepare(){this.st="down",this.y=this.z=0},enter(){this.st="down",this.wait=wt(.4,.9),this.y=this.z=0,this.joy=!1},claws(){const T=a.root;T.updateWorldMatrix(!0,!1),I(0,P.set(ae.x-ae.claw,2.42,.03).applyMatrix4(T.matrixWorld)),I(1,P.set(ae.x+ae.claw,2.42,.03).applyMatrix4(T.matrixWorld))},still(){this.y=Se(),this.z=1,this.claws()},peek(T){(this.st==="down"||this.st==="fall")&&(this.st="rise",this.t=0,this.y0=this.y,this.z0=this.z),T&&(this.joy=!0)},play(T,O){const q=Se();if(this.t+=T,this.st==="down"){this.y=this.z=0,this.wait-=T,this.wait<=0&&this.peek(!1),A(0,.3,-.4),A(1,.3,-.4);return}if(this.st==="rise"){const se=at(this.t/.3);this.y=Tt(this.y0,q,Math.sin(se*Math.PI/2)),this.z=Tt(this.z0,1,se),_.q=p.small?-.06:-.2,this.claws(),se>=1&&(this.st="top",this.t=0,this.hold=this.joy?1.4:wt(.7,1.3));return}if(this.st==="top"){this.y=q+Math.sin(O*5)*.03,this.z=1,this.claws(),this.joy?_.happy=1:(_.gaze=!0,_.look=Math.sin(O*2.2)>0?.8:-.8),this.t>this.hold&&(this.st="fall",this.t=0);return}const G=at(this.t/.28);this.y=q*(1-G*G),this.z=1-G,A(0,.2,1,1.2),A(1,.2,1,1.2),G>=1&&(this.st="down",this.wait=wt(1.4,3.2),this.joy=!1,d.sq.kick(-1.5))}},_e.on("job",()=>Q===L.calendar&&L.calendar.peek(!0)),L.grad={name:"grad",where(T){T.pos.set(6.9,0,-.9),T.yaw=-.15,T.tilt.identity(),T.scale=1},enter(){this.t=0,this.nod=wt(3,5),Me(!0,.15)},leave(){Me(!1)},still(){A(0,.3,.5,1.1),A(1,.3,.5,1.1),_.happy=.5},play(T,O){if(this.t+=T,this.t>.75&&this.t<2){M(O),_.hopY=Math.abs(Math.sin((this.t-.75)*7))*.3;return}_.happy=.35,A(0,.1,-.35),A(1,.1,-.35),this.nod-=T,this.nod<0&&(this.nod=wt(3.5,6),d.sq.kick(-1.6),c.cap.bounce())}};const He=h.cup;L.mug={name:"mug",nest:[He],where(T){He.updateWorldMatrix(!0,!1),T.pos.set(0,.8,0).applyMatrix4(He.matrixWorld),He.getWorldQuaternion(T.tilt),T.yaw=.35,T.scale=.65},enter(){this.wave=1.4,this.next=wt(4,7),this.pop=0},rim(T,O){return O.set(T?.6:-.6,1.36,0).applyAxisAngle(jo,.35).applyMatrix4(He.matrixWorld)},still(){I(0,this.rim(0,P)),I(1,this.rim(1,P)),_.happy=.7},play(T,O){_.happy=.75,_.q=Math.sin(O*1.7)*.03,_.hopY=Math.sin(O*1.2)*.025,I(0,this.rim(0,P)),this.next-=T,this.next<0&&(this.wave=1.3,this.next=wt(5,9)),this.wave>0?(this.wave-=T,y(1,O),_.happy=.9):I(1,this.rim(1,P)),this.pop>0&&(this.pop-=T,_.hopY+=Math.sin(Math.PI*at(1-this.pop/.5))*.3,_.happy=1)}},_e.on("sip",()=>Q===L.mug&&(L.mug.pop=.5));const ne=c.cap.holder,re={state:"home",t:0,wait:0,p0:new N,q0:new Ft,s0:1},U=new N,ze=new Ft,pe=new Ft,Ue=new Ft().setFromAxisAngle(jo,-.5);function Me(T,O=0){re.state=T?"up":"down",re.t=0,re.wait=O,re.p0.copy(ne.position),re.q0.copy(ne.quaternion),re.s0=ne.scale.x,T&&!u&&(c.cap.toss(),Vt("whoosh",{vol:.5,delay:O}))}const Ve=T=>{if(re.state==="home")return;m.top.updateWorldMatrix(!0,!1),U.set(0,mi.H,0).applyMatrix4(m.top.matrixWorld),c.root.worldToLocal(U),m.top.getWorldQuaternion(ze).multiply(Ue);const O=re.state==="up"||re.state==="on";if(u||re.state==="on"){ne.position.copy(O?U:c.cap.home),ne.quaternion.copy(O?ze:pe),ne.scale.setScalar(O?.8:1),re.state=O?"on":"home";return}if(re.wait>0)return void(re.wait-=T);re.t+=T/(O?.62:.5);const q=at(re.t),G=Ei(q);ne.position.lerpVectors(re.p0,O?U:c.cap.home,G),ne.position.y+=Math.sin(Math.PI*q)*(O?.75:.6),ne.quaternion.slerpQuaternions(re.q0,O?ze:pe,G),ne.scale.setScalar(Tt(re.s0,O?.8:1,G)),q>=1&&(re.state=O?"on":"home")},Pe=$.length?L.keys:L.type,D=[L.badge,L.type,Pe,L.arm,L.calendar,L.grad,L.mug,L.badge],E=[L.type,L.type,Pe,L.arm,L.calendar,L.grad,L.mug,L.mug],X=T=>(p.small?E:D)[at(T,0,D.length-1)],Z={pos:new N,yaw:0,tilt:new Ft,scale:1},ie={pos:new N,yaw:0,tilt:new Ft,scale:1};let Q=null,Le=null,fe=null,Re=0,je=i;const me=T=>{Q=T,T.enter&&T.enter()},Ne=T=>{R=!0,Q&&Q.leave&&Q.leave(),T.prepare&&T.prepare(Z.pos),T.where(Z),me(T)},Be=[],Ge=()=>{const T=new Set;g.traverse(O=>T.add(O)),c.cap.holder.traverse(O=>T.add(O)),n.traverse(O=>{!O.isMesh||T.has(O)||!O.visible||!O.geometry||O.material&&O.material.transparent||(O.geometry.boundingBox||O.geometry.computeBoundingBox(),Be.push(Object.assign(Ee(),{m:O,box:O.geometry.boundingBox,wb:new ii})))});for(const O of Object.values(L)){O.skip=new Set;for(const q of O.nest||[])q.traverse(G=>O.skip.add(G))}},Ae=[[0,0,0],[0,0,0],[0,0,0]],We=[[0,0,0],[0,0,0],[0,0,0]],$e=new N,nt=[0,0,0],k=(T,O,q)=>{$e.subVectors(O.c,T.c);for(let G=0;G<3;G++){nt[G]=$e.dot(T.u[G]);for(let se=0;se<3;se++)Ae[G][se]=T.u[G].dot(O.u[se]),We[G][se]=Math.abs(Ae[G][se])+1e-6}for(let G=0;G<3;G++)if(Math.abs(nt[G])>T.e[G]+O.e[0]*We[G][0]+O.e[1]*We[G][1]+O.e[2]*We[G][2]-q)return!1;for(let G=0;G<3;G++)if(Math.abs(nt[0]*Ae[0][G]+nt[1]*Ae[1][G]+nt[2]*Ae[2][G])>T.e[0]*We[0][G]+T.e[1]*We[1][G]+T.e[2]*We[2][G]+O.e[G]-q)return!1;for(let G=0;G<3;G++){const se=(G+1)%3,ge=(G+2)%3;for(let de=0;de<3;de++){const qe=Math.sqrt(Math.max(0,1-Ae[G][de]*Ae[G][de]));if(qe<.001)continue;const et=(de+1)%3,st=(de+2)%3,Et=T.e[se]*We[ge][de]+T.e[ge]*We[se][de],rt=O.e[et]*We[G][st]+O.e[st]*We[G][et];if(Math.abs(nt[ge]*Ae[se][de]-nt[se]*Ae[ge][de])>Et+rt-q*qe)return!1}}return!0},Ee=()=>({c:new N,u:[new N,new N,new N],e:[0,0,0]}),te=T=>{const O=T.m.matrixWorld.elements,q=T.box;T.c.addVectors(q.min,q.max).multiplyScalar(.5).applyMatrix4(T.m.matrixWorld);const G=[(q.max.x-q.min.x)/2,(q.max.y-q.min.y)/2,(q.max.z-q.min.z)/2];for(let se=0;se<3;se++){T.u[se].set(O[se*4],O[se*4+1],O[se*4+2]);const ge=T.u[se].length()||1;T.u[se].divideScalar(ge),T.e[se]=G[se]*ge}},ce=[{y:.87,e:[.81,.66,.56]},{y:.17,e:[.63,.17,.18]},{y:.82,e:[.95,.3,.2]}].map(T=>Object.assign(Ee(),{y:T.y,h:T.e})),Ce=new ii,we=(T,O,q,G)=>{const se=Math.cos(O),ge=Math.sin(O);Ce.makeEmpty();for(const de of ce){de.c.set(T.x,T.y+de.y*q,T.z),de.u[0].set(se,0,-ge),de.u[1].set(0,1,0),de.u[2].set(ge,0,se);for(let et=0;et<3;et++)de.e[et]=de.h[et]*q;const qe=Math.hypot(de.e[0],de.e[2]);Ce.expandByPoint($e.set(T.x-qe,de.c.y-de.e[1],T.z-qe)).expandByPoint($e.set(T.x+qe,de.c.y+de.e[1],T.z+qe))}for(const de of G)if(de.wb.intersectsBox(Ce)){for(const qe of ce)if(k(qe,de,.04))return we.by=de,!0}return!1},Ye=(T,O,q,G)=>{const se=Ei(at((q-T.a)/(T.b-T.a)));return G.lerpVectors(T.p0,O,se),G.y=Tt(T.p0.y,O.y,q)+4*(T.top-(T.p0.y+O.y)/2)*q*(1-q),se},gt=(T,O)=>Tt(T.s0,T.s1,Ei(at((O-.3)/.6))),yt=[0,.6,1.3,2.1,3,4,5.2],ot=[0,.14,.24,.32],Ut=new ii,Qt=new N,_s=(T,O,q)=>{Be.length||Ge(),Ut.makeEmpty().expandByPoint(T.p0).expandByPoint(ie.pos),Ut.max.y+=1.5+.3*T.d+yt[yt.length-1]+1.5,Ut.expandByScalar(1.2);const G=[];for(const ge of Be)O&&O.skip.has(ge.m)||q.skip.has(ge.m)||(ge.wb.copy(ge.box).applyMatrix4(ge.m.matrixWorld),ge.wb.intersectsBox(Ut)&&(te(ge),G.push(ge)));const se=Math.max(T.p0.y,ie.pos.y)+.9+.3*T.d;for(const ge of yt)for(const de of ot){T.top=se+ge,T.a=de,T.b=1-de;let qe=!0;for(let et=1;et<40&&qe;et++){const st=et/40,Et=Ye(T,ie.pos,st,Qt);we(Qt,Tt(T.yaw0,ie.yaw,Et)+T.spin*Et,gt(T,st),G)&&(qe=!1,T.blockedBy={u:st,mesh:we.by.m})}if(qe)return T.extra=ge}return T.extra=-1},tr=T=>{const O=Q;Q.leave&&Q.leave(),T.prepare&&T.prepare(Z.pos),T.where(ie);const q=Math.hypot(ie.pos.x-Z.pos.x,ie.pos.z-Z.pos.z);fe={to:T,from:O.name,t:0,d:q,p0:Z.pos.clone(),yaw0:Z.yaw,q0:Z.tilt.clone(),s0:Z.scale,s1:ie.scale,spin:(ie.pos.x>Z.pos.x?-1:1)*gi};const G=Math.max(0,_s(fe,O,T));fe.T=.62+.045*q+.06*G,fe.crouch=Math.max(.13+.03*Math.min(G,4),re.state==="down"?.35:0),Q=null},wn=T=>{if(fe.crouch>0){fe.crouch-=T,_.q=.3,A(0,.1,-.2,.9),A(1,.1,-.2,.9),_.gaze=!0,_.lookY=.6;return}fe.t=Math.min(1,fe.t+T/fe.T),fe.to.where(ie);const O=fe.t,q=Ye(fe,ie.pos,O,Z.pos);Z.yaw=Tt(fe.yaw0,ie.yaw,q)+fe.spin*q,Z.tilt.slerpQuaternions(fe.q0,ie.tilt,q),Z.scale=gt(fe,O);const G=O<.5;if(_.rate=28,_.q=G?-.22:-.1,_.happy=.7,_.gaze=!0,_.lookY=G?.6:-.6,A(0,.2,G?1.25:.85,G?1.3:1.2),A(1,.2,G?1.25:.85,G?1.3:1.2),_.legs.fill(.05),O>=1){const se=fe.to;fe=null,Z.yaw=ie.yaw,d.sq.kick(-2.4),Vt("pop",{vol:.3}),me(se)}};_e.on("chapter",T=>{Re=T,je||(Le=X(T))}),_e.on("intro:push",()=>{je=!1,Le=X(Re)}),_e.on("resize",()=>{je||(Le=X(Re))});let li=wt(1,3),Ui=0,gn=1,Tn=0;const Vn={t:0,x:0},vn=new N,nr=(T,O)=>{u||(li-=T,li<0&&(Ui=.13,li=wt(2.2,5.5)),Ui>0&&(Ui-=T,_.blink=1),_.gaze||(Vn.t>0?(Vn.t-=T,_.look=Vn.x):rn.active&&!f&&(vn.copy(Z.pos).project(e.camera),_.look=at((rn.x-vn.x)*2.2,-1,1),_.lookY=at((-rn.y-vn.y)*2.2,-1,1),_.turn+=_.look*.12)),Tn>0&&(Tn-=T,M(O),_.hopY=Math.max(_.hopY,Math.abs(Math.sin(Tn*8))*.4)),gn<1&&(gn=Math.min(1,gn+T/.75),_.spin+=gi*Ei(gn),_.hopY=Math.max(_.hopY,Math.sin(Math.PI*gn)*.75),_.q-=.12*Math.sin(Math.PI*gn),_.happy=1,A(0,.2,1.2,1.3),A(1,.2,1.2,1.3)),_.q+=Math.sin(O*2.3)*.02)};It(g,{jelly:d,click:()=>{gn=0,d.poke(.5)},tip:()=>oe("tipCrab"),sound:"pop"}),_e.on("poke",T=>{!T||T===g||u||(T===a.root&&Q===L.calendar&&L.calendar.peek(!0),T.getWorldPosition(P).project(e.camera),vn.copy(Z.pos).project(e.camera),Vn.t=1.1,Vn.x=at((P.x-vn.x)*3,-1,1),d.up.kick(1.2))}),_e.on("stamped",()=>Tn=1.8);const xs=new Ft,ir=()=>{g.position.copy(Z.pos),xs.setFromAxisAngle(jo,Z.yaw+_.spin),g.quaternion.copy(Z.tilt).multiply(xs),g.scale.setScalar(Z.scale)},oo=[{...w},{...w}],ys=[new N,new N];let R=!0;const B=new N,Y=T=>{const O=u||R?1:Jo(_.rate,T);R=!1;for(let q=0;q<2;q++){const G=_.arm[q];let se=G||w;G&&G.p&&(se=m.solve(q,G.p),se.el+=G.lift),ys[q].lerp(m.tip(q,se,B),O);const ge=m.solve(q,ys[q]),de=oo[q];de.yaw=ge.yaw,de.el=ge.el,de.stretch=at(ge.stretch,.7,4.5),de.stretch!==ge.stretch&&m.tip(q,de,ys[q]),m.apply(q,de)}},j=(T,O)=>{S(),Le&&Q!==Le&&!fe&&(u||!Q?Ne(Le):tr(Le)),fe?wn(T):Q&&(u?Q.still&&Q.still():Q.play(T,O),Q.where(Z)),nr(T,O),ir(),m.pose(_),Y(T),Ve(T)};return n.updateMatrixWorld(!0),L.type.where(Z),je&&me(L.type),S(),ir(),m.pose(_),{root:g,jelly:d,update:j,debug:{S:L,tune:{ARM:ve,PEAK:ee,CAL:ae},peak:()=>Se(),where:()=>fe?"jump":Q?Q.name:"-",jump:()=>fe&&{from:fe.from,to:fe.to.name,extra:fe.extra,a:fe.a,top:+fe.top.toFixed(2),T:+fe.T.toFixed(2)},go:T=>Le=L[T],hold:T=>je=T,probe(T,O,q,G=0){Be.length||Ge();const se=[];for(const ge of Be)ge.wb.copy(ge.box).applyMatrix4(ge.m.matrixWorld),te(ge),we(new N(T,O,q),G,1,[ge])&&se.push((ge.m.parent&&ge.m.parent.name)+"/"+ge.m.geometry.type+" c="+ge.c.toArray().map(de=>de.toFixed(2)).join(","));return se},route(T,O){const q={pos:new N,yaw:0,tilt:new Ft,scale:1};L[T].where(q),L[O].prepare&&L[O].prepare(q.pos),L[O].where(ie);const G={p0:q.pos.clone(),yaw0:q.yaw,s0:q.scale,s1:ie.scale,d:Math.hypot(ie.pos.x-q.pos.x,ie.pos.z-q.pos.z),spin:(ie.pos.x>q.pos.x?-1:1)*gi},se=_s(G,L[T],L[O]),ge=G.blockedBy;return{extra:se,a:G.a,top:+G.top.toFixed(2),blockedBy:se<0&&ge?ge.mesh.geometry.type+" at u "+ge.u.toFixed(2):""}}}}}ah();ed();_e.on("lang",()=>{ah(),Qu()});function Mx(){const n=f_(document.getElementById("stage")),{scene:e}=n,t=L_(e),i=F_(e),s=V_(e,n.size),r=X_(e),o=$_(e),a=Y_(e),l=Q_(e,n.size,n.camera),c=rx(e),h=ux(e),u=px(e),f=vx(e,n.camera),p=O_(e,xi);i.onStamp=()=>p.burst(),f.onReveal=S=>p.burst({origin:S,wall:!1,scale:.32});const g=S_(n);E_(n);const x=yx(e,n,{keyboard:r,monitor:s,badge:i,calendar:a,screen2:l,study:c,coffee:h},{intro:g.intro});if(g.intro){e.updateMatrixWorld(!0);const S=new N;T_(v=>.3+pf.clamp((v.getWorldPosition(S).x+9)/18,0,1)*.95),x.jelly.spawn(1.35),_e.on("intro:push",()=>i.nudge(1.8))}const m=[()=>(i.jelly.arrive(),i.nudge(1.3)),()=>s.jelly.arrive(),()=>r.jelly.arrive(),l.arrive,()=>a.jelly.arrive(),c.arrive,h.arrive];let d=!1;_e.on("chapter",S=>{d&&Vt("whoosh",{vol:.45}),d=!0,m[S]&&m[S]()});const _=[t,i,s,r,o,a,l,c,h,u,f,p,x].map(S=>S.update).filter(Boolean);n.onFrame((S,v)=>{g.update(S),g.t<.8&&g.velocity&&i.nudge(at(g.velocity*S*.004,-.2,.2));for(let z=0;z<_.length;z++)_[z](S,v);w_(S)}),n.start()}try{Mx()}catch(n){console.error("[3D] init failed — falling back to the text-only résumé:",n),document.documentElement.classList.add("no-webgl")}rd();ld();hd();Su();
