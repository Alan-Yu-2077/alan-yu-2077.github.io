(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const gs=["en","zh","fr"];let Xs="en";const Jr=()=>Xs;function fu(n){return gs.includes(n)&&(Xs=n),Xs}const qc=n=>n!==null&&typeof n=="object"&&!Array.isArray(n)&&"en"in n&&Object.keys(n).every(e=>gs.includes(e)),Xc=n=>n.replace(/ ([?!;])/g," $1").replace(/ :/g," :").replace(/« /g,"« ").replace(/ »/g," »");function Gr(n,e=Xs){if(!qc(n))return n;const t=n[e];return t===void 0?n.en:e==="fr"&&typeof t=="string"?Xc(t):t}function cs(n,e=Xs){return qc(n)?Gr(n,e):Array.isArray(n)?n.map(t=>cs(t,e)):n&&typeof n=="object"?Object.fromEntries(Object.entries(n).map(([t,i])=>[t,cs(i,e)])):n}const Yc={name:"Alan Yu",title:{en:"Software Engineer · AI Systems",zh:"软件工程师 · AI 系统",fr:"Software Engineer · AI Systems"},tagline:{en:"I enjoy building things from scratch. Give me a new feature your team needs, and I’ll make it real end to end.",zh:"我享受从无到有把东西搭出来的过程。给我一个团队需要的新功能，我会端到端地把它变成现实。",fr:"J’aime construire à partir de zéro. Confiez-moi une nouvelle fonctionnalité dont votre équipe a besoin : je la concrétiserai de bout en bout."},status:{en:"Open to work",zh:"求职中",fr:"À l’écoute d’opportunités"},staffNo:"No. 000001",facts:[{k:{en:"Looking for",zh:"求职意向",fr:"Recherche"},v:{en:"January 2027 internship",zh:"2027 年 1 月起实习",fr:"Stage dès janvier 2027"},print:{en:"January 2027 internship, up to 6 months · Convention de stage provided",zh:"2027 年 1 月起实习，最长 6 个月 · 可提供实习协议（convention de stage）",fr:"Stage dès janvier 2027, jusqu’à 6 mois · Convention de stage fournie"}},{k:{en:"Location",zh:"所在地",fr:"Localisation"},v:{en:"Paris, France",zh:"法国巴黎",fr:"Paris, France"}},{k:{en:"Education",zh:"学历",fr:"Formation"},v:{en:"BSc CS · EPITA",zh:"计算机科学学士 · EPITA",fr:"Bachelor informatique · EPITA"}},{k:{en:"Languages",zh:"语言",fr:"Langues"},v:{en:"English · Chinese",zh:"英语 · 中文",fr:"Anglais · Chinois"}}],contact:{email:"yualan077@gmail.com",github:"github.com/Alan-Yu-2077",site:"",home:"alanyu.here",location:{en:"Paris, France",zh:"法国巴黎",fr:"Paris, France"},resumePdf:"alan-yu-2077.github.io/alan-yu-resume.pdf",phone:"",wechat:"",linkedin:"linkedin.com/in/alanyu2077",note:{en:"January 2027 internship in Paris · English-speaking team · Convention de stage provided",zh:"2027 年 1 月起在巴黎实习 · 英语工作环境 · 可提供实习协议",fr:"Stage à Paris dès janvier 2027 · Équipe anglophone · Convention de stage fournie"}},about:{lead:{en:"I build long-running AI agents: the software around the model, not the model itself.",zh:"我构建长时间运行的 AI agent：做的是模型外围的软件，而不是模型本身。",fr:"Je développe des agents IA qui tournent dans la durée : le logiciel autour du modèle, pas le modèle lui-même."},intro:{en:"My CS degree in Paris is a dual degree with Chang’an University’s AI program, but I chose the systems side over model training. When OpenClaw took off in early 2026, I started building my own personal agent. Over the next three months, I got hands-on with the whole agent stack.",zh:"我在巴黎读的计算机学位，和长安大学的人工智能专业是双学位；不过我选了系统方向，而不是模型训练。2026 年初 OpenClaw 火起来的时候，我开始动手做自己的个人 agent。接下来的三个月里，我把整条 agent 技术栈都亲手实践了一遍。",fr:"Mon cursus d’informatique à Paris s’inscrit dans un double diplôme avec la filière IA de l’université Chang’an, mais j’ai choisi le versant systèmes plutôt que l’entraînement de modèles. Quand OpenClaw a décollé début 2026, j’ai commencé à construire mon propre agent personnel. Au cours des trois mois suivants, j’ai pris en main l’ensemble de la stack agent."},pointsLead:{en:"What I work on:",zh:"我的方向：",fr:"Ce sur quoi je travaille :"},points:[{k:{en:"Agent architecture",zh:"Agent 架构",fr:"Architecture d’agents"},v:{en:"Personal agents that stay stable and remember across one long session",zh:"在单次长会话里保持稳定、拥有长程记忆的个人 agent",fr:"Des agents personnels qui restent stables et gardent la mémoire tout au long d’une même session"}},{k:{en:"Full-stack",zh:"全栈",fr:"Full-stack"},v:{en:"A whole agent product built on my own, backend and app included",zh:"独立做出一款完整的 agent 产品，后端和 App 都包括在内",fr:"Un produit agent complet, développé en autonomie, backend et application compris"}},{k:{en:"Production engineering",zh:"生产级工程",fr:"Systèmes en production"},v:{en:"Strict discipline and distributed design as I move toward business agents",zh:"在转向 toB agent 的路上，坚持严格的工程纪律，实践分布式设计",fr:"Une discipline stricte et une architecture distribuée, à mesure que je m’oriente vers les agents B2B"}}],now:[{k:{en:"Why a startup",zh:"为什么选初创公司",fr:"Pourquoi une startup"},v:{en:"I learn by building: what I know about agents came from shipping my own and using it every day. A startup is where I’d get to build the most.",zh:"我靠动手来学：我对 agent 的了解，都来自亲手把自己的 agent 做出来、每天用它。初创公司是我能动手做得最多的地方。",fr:"J’apprends en construisant : ce que je sais des agents, je l’ai appris en livrant le mien et en m’en servant chaque jour. C’est en startup que j’aurai le plus d’occasions de construire."}},{k:{en:"Availability",zh:"到岗时间",fr:"Disponibilité"},v:{en:"Full-time from 18 January 2027, for up to 6 months. Permanent role welcome from June 2027.",zh:"2027 年 1 月 18 日起可全职到岗，最长 6 个月。2027 年 6 月起接受转正。",fr:"Temps plein dès le 18 janvier 2027, pour 6 mois maximum. CDI envisageable à partir de juin 2027."}}],code:[["c","// about.me"],["k","const","v"," me ","p","= {"],["p","  name:    ","s",'"Alan Yu"',"p",","],["p","  role:    ","s",{en:'"Software Engineer · AI Systems"',zh:'"软件工程师 · AI 系统"',fr:'"Software Engineer · AI Systems"'},"p",","],["p","  base:    ","s",{en:'"Paris, France"',zh:'"法国巴黎"',fr:'"Paris, France"'},"p",","],["p","  focus:   [","s",{en:'"agent runtime"',zh:'"agent 运行时"',fr:'"runtime d’agent"'},"p",", ","s",{en:'"long-term memory"',zh:'"长程记忆"',fr:'"mémoire à long terme"'},"p","],"],["p","  seeking: ","s",{en:'"January 2027 internship"',zh:'"2027 年 1 月起实习"',fr:'"stage dès janvier 2027"'},"p",","],["p","  open:    ","n","true","p",","],["p","};"]]},skills:[{group:{en:"Agent Systems & Runtime",zh:"Agent 系统与运行时",fr:"Systèmes d’agents & runtime"},tone:"blue",items:[{name:{en:"Agent Loops & StateGraph",zh:"Agent 循环与 StateGraph",fr:"Boucles d’agent & StateGraph"},key:{en:"Agent loops",zh:"Agent 循环",fr:"Boucles d’agent"}},{name:{en:"Tool Calling & Registry",zh:"工具调用与注册表",fr:"Appel d’outils & registre"},key:{en:"Tool calling",zh:"工具调用",fr:"Appel d’outils"}},{name:"MCP (Model Context Protocol)",key:"MCP"},{name:{en:"Memory & Context Management",zh:"记忆与上下文管理",fr:"Gestion de la mémoire & du contexte"},key:{en:"Memory",zh:"记忆管理",fr:"Mémoire"}},{name:{en:"Tracing & Observability",zh:"链路追踪与可观测性",fr:"Tracing & observabilité"},key:{en:"Tracing",zh:"链路追踪",fr:"Tracing"}},{name:{en:"RAG & Data Pipelines",zh:"RAG 与数据管线",fr:"RAG & pipelines de données"},key:"RAG"}]},{group:{en:"Languages & Backend",zh:"编程语言与后端",fr:"Langages & backend"},tone:"violet",items:[{name:"TypeScript / Node.js / Bun",key:"TypeScript"},{name:"Python"},{name:"Swift"},{name:"PostgreSQL / SQLite",key:"PostgreSQL"},{name:"Zod"},{name:"WebSockets / WebRTC",key:"WebSockets"}]},{group:{en:"Infrastructure & Workflow",zh:"基础设施与工作流",fr:"Infrastructure & workflow"},tone:"amber",items:[{name:"Docker"},{name:{en:"Lease & State-Machine Orchestration",zh:"租约与状态机编排",fr:"Orchestration par leases & machines à états"},key:{en:"State machines",zh:"状态机",fr:"Machines à états"}},{name:"n8n"},{name:"CI/CD (GitHub Actions / Xcode Cloud)",key:"CI/CD"},{name:{en:"AI-Assisted Engineering (Claude Code)",zh:"AI 辅助工程（Claude Code）",fr:"Ingénierie assistée par IA (Claude Code)"},key:"Claude Code"}]}],experience:[{company:"airi & velin · moeru-ai",role:{en:"Open-source contributor",zh:"开源贡献者",fr:"Contributions open source"},period:"2026.06 – 2026.08",link:"https://github.com/moeru-ai/airi",points:[{en:"Shipped web search for airi (~50k★ AI companion), a feature users kept asking for (#2066)",zh:"为 airi（约 5 万星的 AI 伙伴项目）上线了用户呼声很高的网页搜索（#2066）",fr:"Ajout de la recherche web à airi (compagnon IA, ~50k ★), une fonctionnalité très demandée par les utilisateurs (#2066)"},{en:"Fixed a background-process leak in airi’s computer-use MCP (#2006)",zh:"修复 airi 的 computer-use MCP 中后台进程泄漏的问题（#2006）",fr:"Correction d’une fuite de processus en arrière-plan dans le MCP computer-use d’airi (#2006)"},{en:"Landed prompt-as-tool in velin (#49)",zh:"在 velin 中落地 prompt-as-tool（#49）",fr:"Intégration de prompt-as-tool dans velin (#49)"}],stack:[{en:"Open source",zh:"开源",fr:"Open source"},"TypeScript","Vue","MCP"]},{company:{en:"ByteDance · TRAE",zh:"字节跳动 · TRAE",fr:"ByteDance · TRAE"},role:{en:"Campus Partner, Lead",zh:"校园合伙人（负责人）",fr:"Partenaire campus, responsable"},period:"2025",place:{en:"Chang’an University",zh:"长安大学",fr:"Université Chang’an"},link:"https://www.trae.ai/",points:[{en:"Ran TRAE hackathons and vibe-coding workshops for students at Chang’an University",zh:"在长安大学面向学生组织 TRAE 黑客松和 vibe coding 工作坊",fr:"Organisation de hackathons TRAE et d’ateliers de vibe coding pour les étudiants de l’université Chang’an"},{en:"Named Outstanding Campus Partner of the Year",zh:"获评年度优秀校园伙伴",fr:"Titre de partenaire campus remarquable de l’année"}],stack:["TRAE",{en:"Hackathons",zh:"黑客松",fr:"Hackathons"},{en:"Workshops",zh:"工作坊",fr:"Ateliers"},{en:"Developer community",zh:"开发者社区",fr:"Communauté de développeurs"}]},{company:{en:"Sino-French International Exchange Association",zh:"中法国际交流协会",fr:"Association sino-française d’échanges internationaux"},short:{en:"Sino-French Association",zh:"中法国际交流协会",fr:"Association sino-française"},role:{en:"Founding President",zh:"创始主席",fr:"Fondation et présidence"},period:{en:"2025.05 – Autumn 2026",zh:"2025.05 – 2026 年秋",fr:"2025.05 – automne 2026"},place:{en:"Chang’an University",zh:"长安大学",fr:"Université Chang’an"},points:[{en:"Founded the official student association: ~50 members from all four years, now run by my successor",zh:"创立官方学生协会：约 50 名成员，覆盖全部四个年级，现已交由继任者运营",fr:"Création de l’association étudiante officielle : ~50 membres issus des quatre promotions, aujourd’hui reprise par la relève"},{en:"Started the welcome-night tradition for freshmen and foreign teachers: ~RMB 7,000, university and sponsors",zh:"开创迎新晚会的传统，邀请新生和外教参加：经费近 7000 元，来自学校拨款和商业赞助",fr:"Lancement de la soirée d’intégration, devenue une tradition, pour les nouveaux étudiants et les enseignants étrangers : ~7 000 RMB, financés par l’université et des sponsors"},{en:"Invited a French developer to teach AI agents beyond the curriculum: 8 workshop sessions",zh:"邀请一位法国开发者讲授课程之外的 AI agent 知识：共举办 8 期工作坊",fr:"Invitation d’un développeur français pour enseigner les agents IA au-delà du programme : 8 ateliers"}],stack:[{en:"University-registered",zh:"学校备案",fr:"Agrément universitaire"},{en:"Budget & sponsorship",zh:"经费预算与赞助",fr:"Budget & sponsoring"},{en:"Agent workshops",zh:"Agent 工作坊",fr:"Ateliers agents"}]},{company:{en:"E-class, Chang’an University",zh:"长安大学 E-class",fr:"E-class, université Chang’an"},role:{en:"Technical Intern",zh:"技术实习生",fr:"Stagiaire technique"},period:"2024.10 – 2025.02",place:{en:"Xi’an",zh:"西安",fr:"Xi’an"},points:[{en:"Selected 1 of 12",zh:"12 人中选 1",fr:"1 profil retenu sur 12"},{en:"Owned the data pipeline for AI Counselor, a campus RAG assistant",zh:"负责校园 RAG 助手 AI Counselor 的数据管线",fr:"Responsable du pipeline de données d’AI Counselor, un assistant RAG pour le campus"},{en:"Built a crawler that resumes where it stopped after a restart",zh:"编写支持断点续爬的爬虫，重启后从中断处接着抓取",fr:"Développement d’un crawler qui reprend là où il s’était arrêté après un redémarrage"}],stack:["Python","Selenium","RAG",{en:"Data pipelines",zh:"数据管线",fr:"Pipelines de données"}]}],projects:[{name:"Luna",period:"2026.06 – 2026.09",tag:{en:"Long-running personal agent",zh:"长时间运行的个人 agent",fr:"Agent personnel longue durée"},color:"#a5e3a0",what:{en:"A desktop AI companion that stays in one long session and remembers you",zh:"一个桌面 AI 伙伴，始终待在同一个长会话里，并且记得你",fr:"Un compagnon IA de bureau qui vit dans une seule longue session et se souvient de vous"},did:{en:"Built its runtime and long-term memory myself, over 260+ logged versions",zh:"亲手构建它的运行时和长程记忆，留有 260 多个版本的迭代记录",fr:"J’ai construit moi-même son runtime et sa mémoire à long terme, sur plus de 260 versions documentées"},learned:{en:"How to fix what breaks in a long-running agent: persona drift, context overload, hallucination, memory loss",zh:"逐一解决长时间运行的 agent 会遇到的人格漂移、上下文超载、幻觉、记忆丢失等问题",fr:"Comment réparer ce qui casse dans un agent qui tourne longtemps — dérive de personnalité, surcharge de contexte, hallucinations, pertes de mémoire"},next:{en:"Planning a v2.0 rebuild (Python → TS → TS v2.0): the tech has moved on in six months, so I’ll try a new memory architecture and new engineering standards",zh:"计划中的 v2.0 重建（Python → TS → TS v2.0）。时隔半年技术也在升级，我打算尝试新的记忆架构和新的工程规范",fr:"Une refonte v2.0 en projet (Python → TS → TS v2.0). La technologie a évolué en six mois, je vais donc tester une nouvelle architecture mémoire et de nouveaux standards d’ingénierie"},keywords:[{en:"Agent runtime",zh:"Agent 运行时",fr:"Runtime d’agent"},{en:"Long-term memory",zh:"长程记忆",fr:"Mémoire à long terme"},"TypeScript","SQLite","Electron"],links:[{label:{en:"Source",zh:"源码",fr:"Code source"},href:"https://github.com/Alan-Yu-2077/Luna"},{label:"agent-kernel",href:"https://github.com/Alan-Yu-2077/agent-kernel"},{label:{en:"Live demo",zh:"在线体验",fr:"Démo en ligne"},href:"https://alan-yu-2077.github.io/Luna/"}],demo:"luna"},{name:"Echo",period:{en:"2026.10 – Present",zh:"2026.10 – 至今",fr:"2026.10 – aujourd’hui"},tag:{en:"iOS AI companion",zh:"iOS AI 陪伴应用",fr:"Compagnon IA sur iOS"},color:"#8fd0ff",what:{en:"A small black cat on your iPhone that chats with you and remembers your life",zh:"住在你 iPhone 里的一只小黑猫，陪你聊天，记得你生活里的点点滴滴",fr:"Un petit chat noir sur votre iPhone, qui discute avec vous et se souvient de votre vie"},did:{en:"Designed the product and built all of it: backend, avatar engine, iOS app",zh:"设计产品，并独立完成后端、虚拟形象引擎和 iOS App 的全部开发",fr:"J’ai conçu le produit et je l’ai entièrement développé, du backend à l’app iOS en passant par le moteur d’avatar"},learned:{en:"Taking an agent from one computer to a multi-user server, then onto a real phone, end to end",zh:"把一个 agent 从单机运行搬到服务器上支撑多用户，再端到端地做成真正在手机上跑起来的产品",fr:"Faire passer un agent d’un seul ordinateur à un serveur multi-utilisateur, puis jusqu’à un vrai téléphone, de bout en bout"},keywords:[{en:"Multi-user backend",zh:"多用户后端",fr:"Backend multi-utilisateur"},"Swift","TypeScript","PostgreSQL",{en:"Cost tracking",zh:"成本追踪",fr:"Suivi des coûts"}],links:[],demo:"echo"},{name:"Hold’em",period:"2026.11",tag:{en:"Serverless P2P poker",zh:"无服务器 P2P 扑克",fr:"Poker P2P sans serveur"},color:"#ff9eb5",what:{en:"Texas Hold’em for friends in one static web page, with no game server",zh:"一个静态网页就能和朋友玩德州扑克，无需游戏服务器",fr:"Un Texas Hold’em entre amis dans une simple page web statique, sans serveur de jeu"},did:{en:"Built peer-to-peer play and a card deal that even the host can’t peek at",zh:"实现点对点对局，以及连房主都偷看不到的发牌",fr:"J’ai développé le jeu en pair-à-pair et une distribution des cartes que même l’hôte ne peut pas espionner"},learned:{en:"Applied my software security course: security among parties who don’t trust each other",zh:"把软件安全课所学用于实践，在互不信任的各方之间建立安全",fr:"Mise en pratique de mon cours de sécurité logicielle, pour établir la sécurité entre des parties qui ne se font pas confiance"},keywords:["WebRTC",{en:"Mental poker",zh:"心理扑克",fr:"Mental poker"},{en:"P-256 crypto",zh:"P-256 加密",fr:"Cryptographie P-256"},"Three.js"],links:[{label:{en:"Live demo",zh:"在线体验",fr:"Démo en ligne"},href:"https://alan-yu-2077.github.io/holdem/"},{label:{en:"Source",zh:"源码",fr:"Code source"},href:"https://github.com/Alan-Yu-2077/holdem"}],demo:"holdem"},{name:"Podcast Tutor",period:{en:"2026.11 – Present",zh:"2026.11 – 至今",fr:"2026.11 – aujourd’hui"},tag:{en:"Distributed agent system",zh:"分布式 agent 系统",fr:"Système d’agents distribué"},color:"#ffd866",what:{en:"Nightly learning podcasts: light agent planning in the cloud, heavy TTS on users’ idle Macs",zh:"每晚生成学习播客，轻量的 agent 规划在云端，繁重的 TTS 在用户闲置的 Mac 上",fr:"Podcasts éducatifs chaque nuit — agents légers dans le cloud, TTS lourd sur les Mac inactifs"},did:{en:"Applied n8n workflow design and distributed design, set the system–agent boundary, and established strict engineering discipline for a production workflow",zh:"应用 n8n 工作流设计和分布式设计，划清系统与 agent 的边界，为生产环境下的工作流程建立严格的工程纪律",fr:"J’ai appliqué la conception de workflows n8n et l’architecture distribuée, fixé la frontière entre système et agent, et instauré une discipline d’ingénierie stricte pour un workflow en production"},learned:{en:"Agents in production need rigorous engineering, so I’m learning distributed design here",zh:"进入生产环境的 agent 需要严谨的工程设计，所以我在这里实践并学习分布式设计",fr:"Un agent en production exige une ingénierie rigoureuse, c’est pourquoi j’apprends ici l’architecture distribuée"},keywords:[{en:"Idle compute",zh:"闲置算力",fr:"Calcul inexploité"},"n8n","Claude",{en:"Local TTS",zh:"本地 TTS",fr:"TTS local"},{en:"Fault-injection tests",zh:"故障注入测试",fr:"Tests par injection de fautes"}],links:[{label:{en:"Website",zh:"官网",fr:"Site web"},href:"https://podcast.alanyu.here/"},{label:{en:"Source",zh:"源码",fr:"Code source"},href:"https://github.com/Alan-Yu-2077/podcast-tutor"}],demo:"podcast-tutor",films:[{slug:"pt-promo",title:{en:"Promo",zh:"宣传片",fr:"Présentation"},about:{en:"What Podcast Tutor is, in under two minutes",zh:"两分钟内讲清 Podcast Tutor 是什么",fr:"Podcast Tutor en moins de deux minutes"}},{slug:"pt-demo",title:{en:"Product demo",zh:"产品演示",fr:"Démo produit"},about:{en:"One listener’s first day, filmed on the real product",zh:"一位听众的第一天，在真实产品上拍摄",fr:"La première journée d’un auditeur, filmée sur le vrai produit"}},{slug:"pt-distributed",title:{en:"Distributed design",zh:"分布式设计",fr:"Architecture distribuée"},about:{en:"Leases, fencing tokens and recovery when the Macs doing the work fall asleep",zh:"租约、防护令牌，以及干活的 Mac 进入睡眠后怎样恢复",fr:"Leases, fencing tokens et reprise quand les Mac qui font le travail se mettent en veille"}},{slug:"pt-agents",title:{en:"Agent workflow",zh:"Agent 工作流",fr:"Workflow des agents"},about:{en:"How one topic travels through the agents overnight and becomes an episode",zh:"一个主题如何在一夜之间流经各个 agent，最后变成一期节目",fr:"Comment un sujet traverse les agents pendant la nuit et devient un épisode"}}]}],education:[{school:{en:"EPITA, Paris",zh:"巴黎 EPITA",fr:"EPITA, Paris"},degree:{en:"BSc Computer Science",zh:"计算机科学学士",fr:"Bachelor en informatique (BSc)"},period:{en:"2026.09 – 2027.06 (expected)",zh:"2026.09 – 2027.06（预计）",fr:"2026.09 – 2027.06 (prévu)"},note:{en:"The Paris year of a Sino-French 3+1 joint programme (Chang’an University × EPITA).",zh:"中法 3+1 联合培养项目（长安大学 × EPITA）在巴黎的一年。",fr:"L’année parisienne d’un programme conjoint sino-français en 3+1 (université Chang’an × EPITA)."}},{school:{en:"Chang’an University",zh:"长安大学",fr:"Université Chang’an"},degree:{en:"BEng Artificial Intelligence",zh:"人工智能 · 工学学士",fr:"Bachelor en intelligence artificielle (BEng)"},period:"2023.09 – 2026.07",note:{en:"The first three years of the 3+1, in Xi’an.",zh:"3+1 项目的前三年，在西安。",fr:"Les trois premières années du 3+1, à Xi’an."},gradeMax:100,courses:[{name:"Systems Administrator",grade:100},{name:"Shell Programming",grade:98.5},{name:"C++ Object-Oriented Programming",grade:98},{name:"Computer Networks and Communication",grade:98},{name:"Java Programming",grade:96},{name:"Functional Programming",grade:94.5},{name:"Basic Python Programming",grade:94},{name:"Pattern Recognition and Machine Learning (1)",grade:90},{name:"Database",grade:90},{name:"Python Object-Oriented Programming",grade:89.7},{name:"Operating Systems",grade:89.5},{name:"Advanced Mathematics II (2)",grade:91},{name:"Probability Theory and Mathematical Statistics",grade:88},{name:"Specialized English (2)",grade:96},{name:"English Writing",grade:91}]}],awards:[{name:{en:"Outstanding Campus Partner of the Year · TRAE Achievement Award",zh:"年度优秀校园伙伴 · TRAE Achievement Award",fr:"Partenaire campus remarquable de l’année · TRAE Achievement Award"},short:{en:"Campus Partner of the Year",zh:"年度优秀校园伙伴",fr:"Partenaire campus de l’année"},year:"2025",photo:"trae",photoAlt:{en:"The award plaque: TRAE Achievement Award 2025, Outstanding Campus Partner of the Year, Chang’an University",zh:"奖牌：TRAE Achievement Award 2025，年度优秀校园伙伴，长安大学",fr:"La plaque : TRAE Achievement Award 2025, partenaire campus remarquable de l’année, université Chang’an"}}],egg:{kicker:{en:"Easter egg unlocked",zh:"彩蛋已解锁",fr:"Easter egg débloqué"},question:{en:"My favorite food?",zh:"我最爱吃什么？",fr:"Ma gourmandise préférée ?"},answer:{en:"Croissants!",zh:"可颂！",fr:"Les croissants !"},notes:[{en:"Bribes accepted in pastry form.",zh:"欢迎用可颂贿赂我。",fr:"Pots-de-vin acceptés en viennoiseries."},{en:"Still croissants. Always croissants.",zh:"还是可颂，永远是可颂。",fr:"Des croissants. Encore et toujours."},{en:"Buttery, flaky, non-negotiable.",zh:"黄油、酥皮，没得商量。",fr:"Beurré, feuilleté, non négociable."}]},next:{company:{en:"[Your Company]",zh:"[贵司]",fr:"[Votre entreprise]"},stamp:{en:"READY TO JOIN",zh:"待入职",fr:"BON POUR EMBAUCHE"},title:{en:"One badge left to print — the one with your logo on it.",zh:"还差最后一张工牌没印：印着贵司 logo 的那一张。",fr:"Il reste un badge à imprimer : celui qui porte votre logo."},text:{en:"Open to English-speaking teams across France and the EU.",zh:"法国及欧盟范围内的英语团队，我都乐意加入。",fr:"Disponible pour rejoindre une équipe anglophone, partout en France et dans l’UE."},facts:[{k:{en:"Start",zh:"到岗",fr:"Début"},v:{en:"January 2027",zh:"2027 年 1 月",fr:"Janvier 2027"}},{k:{en:"Based in",zh:"常驻",fr:"Lieu"},v:{en:"Paris, France",zh:"法国巴黎",fr:"Paris, France"}},{k:{en:"Paperwork",zh:"手续",fr:"Formalités"},v:{en:"Convention de stage",zh:"法国实习协议",fr:"Convention de stage"}}]}},jc=[{id:"hero",prop:{en:"Badge",zh:"工牌",fr:"Badge"},nav:{en:"Hello",zh:"你好",fr:"Bonjour"},side:"R"},{id:"about",prop:{en:"Monitor",zh:"显示器",fr:"Écran"},nav:{en:"About",zh:"关于",fr:"À propos"},side:"L"},{id:"skills",prop:{en:"Keyboard",zh:"键盘",fr:"Clavier"},nav:{en:"Skills",zh:"技能",fr:"Compétences"},side:"R"},{id:"projects",prop:{en:"Second screen",zh:"副屏",fr:"Second écran"},nav:{en:"Projects",zh:"项目",fr:"Projets"},side:"R"},{id:"experience",prop:{en:"Calendar",zh:"台历",fr:"Calendrier"},nav:{en:"Experience",zh:"经历",fr:"Expérience"},side:"L"},{id:"education",prop:{en:"Books",zh:"书本",fr:"Livres"},nav:{en:"Education",zh:"教育",fr:"Formation"},side:"L"},{id:"contact",prop:{en:"Coffee & phone",zh:"咖啡和手机",fr:"Café & téléphone"},nav:{en:"Contact",zh:"联系",fr:"Contact"},side:"R"},{id:"next",prop:{en:"New badge",zh:"新工牌",fr:"Nouveau badge"},nav:"",side:"L"}],ye=cs(Yc),si=cs(jc);function pu(){Object.assign(ye,cs(Yc)),cs(jc).forEach((n,e)=>Object.assign(si[e],n))}const Kc={email:{en:"Email",zh:"邮箱",fr:"E-mail"},phone:{en:"Phone",zh:"电话",fr:"Téléphone"},wechat:{en:"WeChat",zh:"微信",fr:"WeChat"},linkedin:"LinkedIn",github:"GitHub",website:{en:"Website",zh:"网站",fr:"Site web"},based:{en:"Based in",zh:"所在地",fr:"Lieu"},resume:{en:"Résumé",zh:"简历",fr:"CV"}},mu={en:"PDF ↗",zh:"PDF（英文）↗",fr:"PDF (anglais) ↗"};function Qr({withResume:n=!1}={}){const e=ye.contact,t=(i,s)=>({id:i,label:Gr(Kc[i]),...s});return[t("email",{value:e.email,href:`mailto:${e.email}`}),t("phone",{value:e.phone,href:`tel:${e.phone.replace(/[^\d+]/g,"")}`}),t("wechat",{value:e.wechat,copy:!0}),t("linkedin",{value:e.linkedin,href:`https://${e.linkedin}`}),t("github",{value:e.github,href:`https://${e.github}`}),t("website",{value:e.site,href:`https://${e.site}`}),t("based",{value:e.location}),t("resume",{value:n&&e.resumePdf?Gr(mu):"",href:`https://${e.resumePdf}`})].filter(i=>i.value)}function gu(){const n=ye.contact,e=Qr().filter(t=>t.id!=="based");return n.home&&e.push({id:"home",label:Gr(Kc.website),value:n.home,href:`https://${n.home}/`}),e.slice(0,6)}const vu={language:{en:"Language",zh:"语言",fr:"Langue"},backToTop:{en:"Back to top",zh:"回到顶部",fr:"Retour en haut"},chaptersNav:{en:"Chapters",zh:"章节",fr:"Chapitres"},soundOn:{en:"Sound effects: on",zh:"音效：开",fr:"Effets sonores : activés"},soundOff:{en:"Sound effects: off",zh:"音效：关",fr:"Effets sonores : désactivés"},soundOnTitle:{en:"Sound on — click to mute",zh:"音效已开启，点击静音",fr:"Son activé — cliquer pour couper"},soundOffTitle:{en:"Sound off — click to unmute",zh:"音效已关闭，点击开启",fr:"Son coupé — cliquer pour réactiver"},quickResume:{en:"Quick résumé",zh:"简历速览",fr:"CV express"},resume:{en:"Résumé",zh:"简历",fr:"CV"},whoIAm:{en:"Who I am",zh:"自我介绍",fr:"Qui je suis"},aboutMe:{en:"About me",zh:"关于我",fr:"À propos de moi"},skills:{en:"Skills",zh:"技能",fr:"Compétences"},skillsTitle:{en:"Skills",zh:"专业技能",fr:"Compétences"},projects:{en:"Projects",zh:"项目",fr:"Projets"},projectsTitle:{en:"Projects",zh:"项目经历",fr:"Projets"},experience:{en:"Experience",zh:"经历",fr:"Expérience"},experienceTitle:{en:"Experience",zh:"实践经历",fr:"Expérience"},education:{en:"Education",zh:"教育",fr:"Formation"},educationTitle:{en:"Education",zh:"教育背景",fr:"Formation"},contact:{en:"Contact",zh:"联系",fr:"Contact"},whatsNextEyebrow:{en:"What's next",zh:"下一步",fr:"Et maintenant"},emailMe:{en:"Email me",zh:"发邮件给我",fr:"M’écrire"},scrollCue:{en:"Scroll to tour my desk",zh:"向下滚动，参观我的工位",fr:"Faites défiler pour visiter mon bureau"},skillsNote:{en:"Every skill is a keycap on the keyboard — tap one and it bounces.",zh:"每项技能都是键盘上的一颗键帽，点一下，它就会弹起来。",fr:"Chaque compétence est une touche du clavier : appuyez dessus, elle rebondit."},whatItIs:{en:"What it is",zh:"简介",fr:"Le projet"},whatIDid:{en:"What I did",zh:"我的工作",fr:"Mon rôle"},whatILearned:{en:"What I learned",zh:"收获",fr:"Ce que j’en retiens"},whatsNext:{en:"What’s next",zh:"下一步",fr:"La suite"},playDemoAria:{en:"Play the {name} demo video ({time})",zh:"播放 {name} 的演示视频（{time}）",fr:"Lire la vidéo de démo de {name} ({time})"},moreVideos:{en:"More videos",zh:"更多视频",fr:"Plus de vidéos"},filmsCount:{en:"{n} films · {m} min",zh:"{n} 部 · {m} 分钟",fr:"{n} films · {m} min"},filmsAria:{en:"More videos about {name}: {n} films, {m} minutes",zh:"{name} 的更多视频：{n} 部，共 {m} 分钟",fr:"Plus de vidéos sur {name} : {n} films, {m} minutes"},selectedCourses:{en:"Selected courses",zh:"部分课程成绩",fr:"Sélection de cours"},honors:{en:"Honors & certificates",zh:"荣誉与证书",fr:"Distinctions et certificats"},seeAwardPlaque:{en:"See the award plaque",zh:"查看奖牌",fr:"Voir la plaque"},coffeeChat:{en:"Coffee and a chat?",zh:"一起喝杯咖啡，聊聊？",fr:"Un café pour en discuter ?"},tapToCopy:{en:"Tap to copy",zh:"点击复制",fr:"Copier"},copied:{en:"Copied ✓",zh:"已复制 ✓",fr:"Copié ✓"},holdToCopy:{en:"Press and hold to copy",zh:"长按即可复制",fr:"Appui long pour copier"},printableResume:{en:"Printable résumé",zh:"可打印简历",fr:"CV imprimable"},yourMove:{en:"Your move",zh:"轮到你了",fr:"À vous de jouer"},stampClick:{en:"Click the new badge to stamp it.",zh:"点击新工牌，盖上印章。",fr:"Cliquez sur le nouveau badge pour le tamponner."},stampTap:{en:"Tap the new badge to stamp it.",zh:"轻点新工牌，盖上印章。",fr:"Touchez le nouveau badge pour le tamponner."},stamped:{en:"Stamped",zh:"已盖章",fr:"Tamponné"},makeItOfficial:{en:"Now let's make it official.",zh:"接下来，我们把它正式定下来吧。",fr:"Reste à l’officialiser."},backToFirstBadge:{en:"Back to the first badge ↑",zh:"回到第一张工牌 ↑",fr:"Retour au premier badge ↑"},hintDesktop:{en:"Psst — click, drag or type: the desk plays along ↗",zh:"悄悄说：点一点、拖一拖、敲敲键盘，桌上的东西都会回应你 ↗",fr:"Psst — cliquez, faites glisser ou tapez : le bureau joue le jeu ↗"},hintTouch:{en:"Psst — tap things on the desk ↗",zh:"悄悄说：点点桌上的东西试试 ↗",fr:"Psst — touchez les objets du bureau ↗"},eggCloseClick:{en:"click anywhere to close",zh:"点击任意位置关闭",fr:"cliquez n’importe où pour fermer"},eggCloseTap:{en:"tap anywhere to close",zh:"轻点任意位置关闭",fr:"touchez n’importe où pour fermer"},print:{en:"Print / Save as PDF",zh:"打印 / 存为 PDF",fr:"Imprimer / PDF"},backToDesk:{en:"Back to desk ✕",zh:"回到工位 ✕",fr:"Retour au bureau ✕"},summary:{en:"Summary",zh:"个人简介",fr:"Profil"},keywords:{en:"Keywords",zh:"关键词",fr:"Mots-clés"},demoVideos:{en:"Project demo videos",zh:"项目演示视频",fr:"Vidéos de démo des projets"},videos:{en:"Videos",zh:"视频",fr:"Vidéos"},closePlayer:{en:"Close the demo player",zh:"关闭播放器",fr:"Fermer le lecteur"},demoVideo:{en:"Demo video",zh:"演示视频",fr:"Vidéo de démo"},demoVideoOf:{en:"{name} demo video",zh:"{name} 演示视频",fr:"Vidéo de démo de {name}"},playVideo:{en:"Play the video",zh:"播放视频",fr:"Lire la vidéo"},videoFailed:{en:"This video didn’t load.",zh:"视频没能加载出来。",fr:"La vidéo n’a pas pu se charger."},openFile:{en:"Open the file ↗",zh:"直接打开文件 ↗",fr:"Ouvrir le fichier ↗"},videosInEnglish:{en:"",zh:"视频为英文",fr:"Vidéos en anglais"},awardPhoto:{en:"Award photo",zh:"奖牌照片",fr:"Photo de la distinction"},closePhoto:{en:"Close the photo",zh:"关闭照片",fr:"Fermer la photo"},tipBadgeFlip:{en:"Click to flip",zh:"点击翻面",fr:"Cliquer pour retourner"},tipBadgeStamp:{en:"Click to stamp it",zh:"点击盖章",fr:"Cliquer pour tamponner"},tipBadgeSwing:{en:"Click to flip · drag to swing",zh:"点击翻面 · 拖动摇晃",fr:"Cliquer pour retourner · glisser pour balancer"},tipRetype:{en:"Click to retype",zh:"点一下，重新敲一遍",fr:"Cliquer pour retaper"},tipLightOff:{en:"Light off",zh:"关灯",fr:"Éteindre la lampe"},tipLightOn:{en:"Light on",zh:"开灯",fr:"Allumer la lampe"},tipNextRole:{en:"Flip to the next role",zh:"翻到下一段经历",fr:"Passer à l’expérience suivante"},tipPlayDemo:{en:"{name} — play demo",zh:"{name}：播放演示",fr:"{name} — lire la démo"},tipOpen:{en:"{name} — open",zh:"{name}：查看",fr:"{name} — ouvrir"},tipDragScroll:{en:"Drag to scroll",zh:"拖动可滚动",fr:"Glisser pour faire défiler"},tipTossCap:{en:"Toss the cap",zh:"抛起学士帽",fr:"Lancer le chapeau de diplômé"},tipSeeAward:{en:"{name} · see the award",zh:"{name} · 查看奖牌",fr:"{name} · voir la distinction"},tipSip:{en:"Take a sip",zh:"喝一口",fr:"Boire une gorgée"},tipRefill:{en:"Empty — click to refill",zh:"喝完了，点击续杯",fr:"Vide — cliquer pour remplir"},tipBuzz:{en:"Buzz",zh:"震一下",fr:"Faire vibrer"},tipCroissant:{en:"Croissant — my favorite",zh:"可颂，我的最爱",fr:"Croissant — mon péché mignon"},tipCroissantHmm:{en:"Hmm, what’s this?",zh:"咦，这是什么？",fr:"Tiens, qu’est-ce que c’est ?"},tipChair:{en:"Click or drag to spin",zh:"点击或拖动，转一转",fr:"Cliquer ou glisser pour faire tourner"},tipCrab:{en:"Say hi to Claude",zh:"跟 Claude 打个招呼",fr:"Dire bonjour à Claude"},workPass:{en:"WORK PASS",zh:"工作证",fr:"BADGE COLLABORATEUR"},newHirePass:{en:"NEW HIRE · WORK PASS",zh:"新员工 · 工作证",fr:"NOUVELLE RECRUE · BADGE"},getInTouch:{en:"Get in touch",zh:"联系我",fr:"Me contacter"},contactCaps:{en:"CONTACT",zh:"联系方式",fr:"CONTACT"},qrPlaceholder:{en:"QR placeholder · tap the badge to flip back",zh:"二维码仅为示意 · 点击工牌翻回正面",fr:"QR code fictif · touchez le badge pour le retourner"},roleOf:{en:"Role {i} of {n}",zh:"经历 {i} / {n}",fr:"Expérience {i} sur {n}"},projectCount:{en:({n})=>`${n} project${n===1?"":"s"}`,zh:({n})=>`${n} 个项目`,fr:({n})=>`${n} projet${n>1?"s":""}`},moreAbove:{en:"↑ {n} above",zh:"↑ 上面还有 {n} 个",fr:"↑ {n} de plus au-dessus"},moreBelow:{en:"↓ {n} more",zh:"↓ 下面还有 {n} 个",fr:"↓ {n} de plus"},screenDragOpen:{en:"drag to scroll · click to open",zh:"拖动滚动 · 点击查看",fr:"glisser pour défiler · cliquer pour ouvrir"},screenOpen:{en:"click to open",zh:"点击查看",fr:"cliquer pour ouvrir"},screenDragPlay:{en:"drag to scroll · click to play",zh:"拖动滚动 · 点击播放",fr:"glisser pour défiler · cliquer pour lire"},screenPlay:{en:"click to play",zh:"点击播放",fr:"cliquer pour lire"},honorsBook:{en:"Honors & Awards",zh:"荣誉奖项",fr:"Distinctions"},itemCount:{en:({n})=>`${n} item${n===1?"":"s"}`,zh:({n})=>`共 ${n} 项`,fr:({n})=>`${n} au total`},award:{en:"Award",zh:"奖项",fr:"Distinction"},mugCoffee:{en:"Coffee?",zh:"来杯咖啡？",fr:"Un café ?"},mugChat:{en:"LET'S CHAT",zh:"聊聊吧",fr:"DISCUTONS"}};function se(n,e){const t=vu[n];if(!t)return console.warn(`[i18n] 没有这个键：${n}`),n;const i=Jr(),s=t[i],r=s===void 0?t.en:s;let o=typeof r=="function"?r(e||{}):e?r.replace(/\{(\w+)\}/g,(a,l)=>e[l]??""):r;return i==="fr"&&s!==void 0&&(o=Xc(o)),o}const eo=()=>({en:[":"," "],zh:["：",""],fr:[" :"," "]})[Jr()],As=new Map,ve={on(n,e){return As.has(n)||As.set(n,new Set),As.get(n).add(e),()=>As.get(n).delete(e)},emit(n,e){const t=As.get(n);t&&t.forEach(i=>i(e))}},Zc="desk-resume:lang",Wr={en:"en",zh:"zh-CN",fr:"fr"},Jc={en:"English",zh:"中文",fr:"Français"},_u={en:"EN",zh:"中文",fr:"FR"},xu=()=>{const n=new URLSearchParams(location.search).get("lang");return gs.includes(n)?n:null},yu=()=>{try{const n=localStorage.getItem(Zc);return gs.includes(n)?n:null}catch{return null}};function Qc(n){fu(n),pu(),document.documentElement.lang=Wr[n]}Qc(xu()||yu()||"en");function Mu(n){const e=new URL(location.href);n==="en"?e.searchParams.delete("lang"):e.searchParams.set("lang",n),history.replaceState(history.state,"",e.pathname+e.search+e.hash)}function Su(n){if(!(!gs.includes(n)||n===Jr())){Qc(n);try{localStorage.setItem(Zc,n)}catch{}Mu(n),ve.emit("lang",n),th()}}const bu='<svg class="lang-globe" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3z" /></svg>';let Eu=0;function eh(){const n=`lang-menu-${++Eu}`,e=gs.map(i=>`<li><a href="?lang=${i}" hreflang="${Wr[i]}" lang="${Wr[i]}" data-set-lang="${i}">${Jc[i]}</a></li>`).join("");return`<div class="lang" data-lang>
        <button type="button" class="lang-btn" aria-expanded="false" aria-controls="${n}">${bu}<span class="lang-code"></span></button>
        <ul class="lang-menu" id="${n}" hidden>${e}</ul>
      </div>`}function th(n=document){const e=Jr();n.querySelectorAll("[data-lang]").forEach(t=>{const i=t.querySelector(".lang-btn"),s=i.querySelector(".lang-code");s.textContent=_u[e],s.lang=Wr[e];const[r,o]=eo();i.setAttribute("aria-label",`${se("language")}${r}${o}${Jc[e]}`),i.title=se("language"),t.querySelectorAll("[data-set-lang]").forEach(a=>{a.dataset.setLang===e?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current")})})}const rr=n=>n.querySelector(".lang-btn").getAttribute("aria-expanded")==="true";function ts(n,e,{focus:t}={}){const i=n.querySelector(".lang-btn"),s=n.querySelector(".lang-menu");i.setAttribute("aria-expanded",String(e)),s.hidden=!e,n.classList.toggle("open",e),e&&wu(n,s),e&&t&&(s.querySelector('[aria-current="true"]')||s.querySelector("a")).focus({preventScroll:!0})}function wu(n,e){e.style.right="",e.style.transformOrigin="";const t=n.getBoundingClientRect(),i=e.offsetWidth,s=t.right-i,r=Math.max(8,Math.min(s,window.innerWidth-8-i));Math.abs(r-s)<.5||(e.style.right=`${s-r}px`,e.style.transformOrigin=`${t.left+t.width/2-r}px -8px`)}const fl=n=>document.querySelectorAll("[data-lang].open").forEach(e=>e!==n&&ts(e,!1));let pl=!1;function Tu(){th(),!pl&&(pl=!0,document.addEventListener("click",n=>{const e=n.target.closest(".lang-btn");if(e){const i=e.closest("[data-lang]");fl(i),ts(i,!rr(i));return}const t=n.target.closest("[data-set-lang]");if(t){if(n.button||n.metaKey||n.ctrlKey||n.shiftKey||n.altKey)return;n.preventDefault();const i=t.closest("[data-lang]");ts(i,!1),Su(t.dataset.setLang),i.querySelector(".lang-btn").focus({preventScroll:!0});return}n.target.closest("[data-lang]")||fl()}),document.addEventListener("keydown",n=>{const e=n.target.closest&&n.target.closest("[data-lang]");if(!e)return;const t=[...e.querySelectorAll("[data-set-lang]")],i=t.indexOf(document.activeElement);if(n.key==="Escape"&&rr(e))n.preventDefault(),n.stopPropagation(),ts(e,!1),e.querySelector(".lang-btn").focus({preventScroll:!0});else if(n.key==="ArrowDown"||n.key==="ArrowUp"){if(n.preventDefault(),!rr(e))return ts(e,!0,{focus:!0});const s=n.key==="ArrowDown"?1:-1;t[(i+s+t.length)%t.length].focus({preventScroll:!0})}},!0),document.addEventListener("focusout",n=>{const e=n.target.closest&&n.target.closest("[data-lang]");e&&rr(e)&&n.relatedTarget&&!e.contains(n.relatedTarget)&&ts(e,!1)}))}const nh="desk-resume:sound";let Qs=!0;try{Qs=localStorage.getItem(nh)!=="0"}catch{}function Au(n,e){const t=n.createBuffer(1,n.sampleRate,n.sampleRate),i=t.getChannelData(0);for(let r=0;r<i.length;r++)i[r]=Math.random()*2-1;const s=(r,o,a,l,c)=>{r.gain.setValueAtTime(1e-4,o),r.gain.exponentialRampToValueAtTime(Math.max(2e-4,c),o+a),r.gain.exponentialRampToValueAtTime(1e-4,o+a+l)};return{tone(r,{f0:o,f1:a=o,dur:l=.1,peak:c=.2,type:h="sine",attack:u=.004,lp:f=0}){const p=n.createOscillator(),g=n.createGain();p.type=h,p.frequency.setValueAtTime(o,r),a!==o&&p.frequency.exponentialRampToValueAtTime(a,r+u+l),s(g,r,u,l,c);let y=p;if(f){const m=n.createBiquadFilter();m.type="lowpass",m.frequency.value=f,p.connect(m),y=m}y.connect(g),g.connect(e),p.start(r),p.stop(r+u+l+.03)},noise(r,{f0:o,f1:a=o,dur:l=.1,peak:c=.1,filter:h="bandpass",q:u=1,attack:f=.004}){const p=n.createBufferSource();p.buffer=t,p.loop=!0;const g=n.createBiquadFilter();g.type=h,g.Q.value=u,g.frequency.setValueAtTime(o,r),a!==o&&g.frequency.exponentialRampToValueAtTime(a,r+f+l);const y=n.createGain();s(y,r,f,l,c),p.connect(g),g.connect(y),y.connect(e),p.start(r,Math.random()*.9),p.stop(r+f+l+.03)}}}const Cu={tick:(n,e,t)=>{n.noise(e,{f0:3e3,q:1.6,dur:.022,peak:.3*t}),n.tone(e,{f0:1750,f1:1250,dur:.03,peak:.045*t})},pop:(n,e,t,i)=>{n.tone(e,{f0:440*i,f1:150*i,dur:.12,peak:.24*t}),n.noise(e,{f0:2400,dur:.014,peak:.045*t})},key:(n,e,t,i)=>{n.noise(e,{f0:2600*i,q:1.4,dur:.03,peak:.2*t}),n.tone(e,{type:"triangle",f0:200*i,f1:105*i,dur:.05,peak:.17*t})},type:(n,e,t,i)=>{n.noise(e,{f0:3200*i,q:1.2,dur:.02,peak:.17*t})},page:(n,e,t)=>{n.noise(e,{f0:900,f1:3400,q:.8,dur:.17,attack:.02,peak:.43*t})},whoosh:(n,e,t,i)=>{n.noise(e,{f0:280*i,f1:1500*i,q:.7,dur:.34,attack:.12,peak:.45*t})},flip:(n,e,t,i)=>{n.noise(e,{f0:2600,f1:4200,q:.6,dur:.12,attack:.03,peak:.2*t}),n.tone(e+.05,{f0:720*i,f1:1040*i,dur:.06,peak:.09*t})},stamp:(n,e,t)=>{n.tone(e,{f0:125,f1:46,dur:.24,peak:.5*t}),n.noise(e,{filter:"lowpass",f0:1100,dur:.05,peak:.22*t})},thud:(n,e,t,i)=>{n.tone(e,{f0:150*i,f1:68*i,dur:.15,peak:.3*t})},ding:(n,e,t)=>{n.tone(e,{f0:1568,dur:.75,peak:.13*t}),n.tone(e,{f0:2349,dur:.5,peak:.06*t}),n.tone(e,{f0:3136,dur:.3,peak:.03*t})},switch:(n,e,t)=>{n.noise(e,{f0:2800,q:2,dur:.018,peak:.34*t}),n.noise(e+.07,{f0:1900,q:2,dur:.022,peak:.26*t})},buzz:(n,e,t)=>{for(const i of[0,.19])n.tone(e+i,{type:"sawtooth",f0:152,dur:.12,attack:.012,peak:.2*t,lp:800})},sip:(n,e,t,i)=>{n.tone(e,{f0:340*i,f1:205*i,dur:.09,peak:.19*t}),n.tone(e+.11,{f0:300*i,f1:180*i,dur:.09,peak:.16*t})},pour:(n,e,t)=>{n.noise(e,{f0:520,f1:1700,q:.9,dur:.5,attack:.1,peak:.21*t}),n.tone(e,{f0:230,f1:540,dur:.5,attack:.08,peak:.12*t})},rustle:(n,e,t)=>{n.noise(e,{f0:5200,q:.5,dur:.2,attack:.04,peak:.14*t})},sparkle:(n,e,t)=>{[2093,2637,3136].forEach((i,s)=>n.tone(e+s*.055,{f0:i,dur:.22,peak:.1*t}))},tada:(n,e,t)=>{[523.25,659.25,783.99,1046.5].forEach((i,s)=>n.tone(e+s*.075,{type:"triangle",f0:i,dur:.3,peak:.13*t})),[523.25,659.25,783.99].forEach(i=>n.tone(e+.3,{f0:i*2,dur:.7,attack:.02,peak:.04*t})),n.noise(e+.28,{filter:"highpass",f0:6e3,dur:.5,attack:.05,peak:.025*t})}},Ru={key:.02,type:.045,tick:.03,pop:.04,whoosh:.28,page:.12,buzz:.5};let cn=null,ih=null;const ml={};function sh(){if(!Qs)return;if(cn){cn.state==="suspended"&&cn.resume().catch(()=>{});return}const n=window.AudioContext||window.webkitAudioContext;if(!n)return;cn=new n;const e=cn.createGain();e.gain.value=.6;const t=cn.createDynamicsCompressor();e.connect(t),t.connect(cn.destination),ih=Au(cn,e)}["pointerdown","pointerup","touchend","click","keydown"].forEach(n=>window.addEventListener(n,sh,{capture:!0,passive:!0}));function Ut(n,{vol:e=1,delay:t=0}={}){if(!Qs||!n||!cn||document.hidden)return;const i=()=>{const s=Cu[n];if(!s)return;const r=cn.currentTime;r-(ml[n]??-9)<(Ru[n]??.03)||(ml[n]=r,s(ih,r+.004+t,e,1+(Math.random()*2-1)*.1))};cn.state==="running"?i():cn.resume().then(i).catch(()=>{})}const Lr=()=>Qs;function Pu(n){Qs=n;try{localStorage.setItem(nh,n?"1":"0")}catch{}n&&sh(),ve.emit("sound",n)}const Lu={duration:37.63,rev:"2ade35bb"},Iu={duration:32.83,rev:"663a34d1"},Du={duration:71.4,rev:"7b1cd89e"},Uu={"podcast-tutor":{duration:38.83,rev:"69794313"},holdem:Lu,echo:Iu,luna:Du},Nu={"pt-promo":{duration:105.64,rev:"6e93ced0"},"pt-demo":{duration:206.4,rev:"ae74cdf9"},"pt-distributed":{duration:191,rev:"f1b5a2a7"},"pt-agents":{duration:171,rev:"e40b5b08"}},Fu="./media/demos/",zu=n=>{const e=Math.round(n);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`},rh=n=>ah(Fu,Uu,n&&n.demo),oh=n=>ah("./media/films/",Nu,n);function ah(n,e,t){const i=t?e[t]:null;if(!i)return null;const s=n,r=o=>`${s}${t}${o}?v=${i.rev}`;return{slug:t,duration:i.duration,time:zu(i.duration),hd:r(".mp4"),sd:r("-720.mp4"),thumb:r("-thumb.jpg"),poster:r("-poster.jpg"),file:`${s}${t}.mp4`}}const Ou=""+new URL("award-trae-Dl8JLlsc.jpg",import.meta.url).href,ku=""+new URL("award-trae-thumb-DSEZqZqM.jpg",import.meta.url).href,Bu={trae:{full:Ou,thumb:ku,w:963,h:1400}},lh=n=>n&&Bu[n]||null,Z=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Hu=n=>String(n+1).padStart(2,"0"),ci=(n,e)=>`<p class="eyebrow"><b>${Hu(n)}</b><span>${Z(si[n].prop)}</span><em>${Z(e)}</em></p>`,$r=(n=[],e="keys")=>{if(!n.length)return"";const[t,i]=eo();return`<ul class="${e}">${n.map(s=>`<li><b>${Z(s.k)}${t}</b>${i}${Z(s.v)}</li>`).join("")}</ul>`},ch=n=>`<ul class="tags">${n.map(e=>`<li>${Z(e)}</li>`).join("")}</ul>`,hh=n=>[{k:se("whatItIs"),v:n.what},{k:se("whatIDid"),v:n.did},{k:se("whatILearned"),v:n.learned},{k:se("whatsNext"),v:n.next}].filter(e=>e.v),Vu=(n,e)=>{const t=rh(n);return t?`<a class="demo" href="${Z(t.file)}" data-demo="${e}" aria-label="${Z(se("playDemoAria",{name:n.name,time:t.time}))}">
          <img src="${Z(t.thumb)}" alt="" width="320" height="180" loading="lazy" decoding="async" />
          <span class="demo-play" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14"><path d="M8 5.2v13.6L19.5 12z" fill="currentColor" /></svg></span>
          <span class="demo-time" aria-hidden="true">${Z(t.time)}</span>
        </a>`:""},Gu=n=>n.courses&&n.courses.length?`<h4 class="courses-h">${Z(se("selectedCourses"))}</h4>
        <ul class="courses">${n.courses.map(e=>`<li><b>${Z(e.grade)}<i>/${Z(n.gradeMax)}</i></b><span>${Z(e.name)}</span></li>`).join("")}</ul>`:"",uh=(n,e)=>`<a href="${Z(n)}" target="_blank" rel="noopener">${e} <span aria-hidden="true">↗</span></a>`,dh=(n,e="")=>`<dl class="facts ${e}">${n.map(t=>`<div><dt>${Z(t.k)}</dt><dd>${Z(t.v)}</dd></div>`).join("")}</dl>`,Wu=`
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
      </svg>`;function $u(){const n=si.map((e,t)=>e.nav&&t>0?`<a href="#${e.id}" data-nav="${t}">${Z(e.nav)}</a>`:"").join("");return`
    <a class="brand" href="#hero" aria-label="${Z(se("backToTop"))}">
${Wu}
      <span class="brand-name">${Z(ye.name)}</span>
    </a>
    <nav class="links" aria-label="${Z(se("chaptersNav"))}">${n}</nav>
    <div class="top-actions">
      ${eh()}
      <button class="snd" type="button" data-sound aria-pressed="true" aria-label="Sound effects">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M4 9.5h3l4.5-4v13L7 14.5H4z" fill="currentColor" stroke-width="1.6" />
          <path class="snd-on" d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.6a8 8 0 0 1 0 10.8" />
          <path class="snd-off" d="M16 9.5l5 5M21 9.5l-5 5" />
        </svg>
      </button>
      <button class="btn btn-ink btn-sm" type="button" data-open-sheet>${Z(se("quickResume"))}</button>
    </div>`}function qu(){return`
    ${ci(0,se("whoIAm"))}
    <p class="status"><i></i>${Z(ye.status)}</p>
    <h1>${Z(ye.name)}</h1>
    <p class="role">${Z(ye.title)}</p>
    <p class="lead">${Z(ye.tagline)}</p>
    ${dh(ye.facts)}
    <div class="actions">
      <button class="btn btn-ink" type="button" data-open-sheet>${Z(se("quickResume"))}</button>
      <a class="btn btn-ghost" href="mailto:${Z(ye.contact.email)}">${Z(se("emailMe"))}</a>
    </div>
    <p class="scroll-cue">${Z(se("scrollCue"))} <span aria-hidden="true">↓</span></p>`}function Xu(){return`
    ${ci(1,se("aboutMe"))}
    <h2>${Z(ye.about.lead)}</h2>
    ${ye.about.intro?`<p>${Z(ye.about.intro)}</p>`:""}
    ${ye.about.pointsLead?`<p>${Z(ye.about.pointsLead)}</p>`:""}
    ${$r(ye.about.points)}
    <dl class="now">${ye.about.now.map(n=>`<div><dt>${Z(n.k)}</dt><dd>${Z(n.v)}</dd></div>`).join("")}</dl>`}function Yu(){let n=0;const e=ye.skills.map(t=>`
      <div class="skill-group tone-${t.tone}">
        <h3>${Z(t.group)}</h3>
        <ul class="chips">${t.items.map(i=>`<li><button type="button" class="chip" data-skill="${n++}">${Z(i.name)}</button></li>`).join("")}</ul>
      </div>`).join("");return`
    ${ci(2,se("skills"))}
    <h2>${Z(se("skillsTitle"))}</h2>
    <p class="muted">${Z(se("skillsNote"))}</p>
    ${e}`}function ju(){return`
    ${ci(4,se("experience"))}
    <h2>${Z(se("experienceTitle"))}</h2>
    <ol class="timeline">${ye.experience.map((n,e)=>`
      <li class="job" data-job="${e}">
        <div class="row-head"><h3>${n.link?uh(n.link,Z(n.company)):Z(n.company)}</h3><span class="period">${Z(n.period)}</span></div>
        <p class="sub">${Z([n.role,n.place].filter(Boolean).join(" · "))}</p>
        <ul class="points">${n.points.map(t=>`<li>${Z(t)}</li>`).join("")}</ul>
        ${ch(n.stack)}
      </li>`).join("")}</ol>`}function Ku(){return`
    ${ci(3,se("projects"))}
    <h2>${Z(se("projectsTitle"))}</h2>
    <ol class="projects">${ye.projects.map((n,e)=>{const t=Vu(n,e);return`
      <li class="project${t?" has-demo":""}" data-project="${e}"${n.color?` style="--note-c:${Z(n.color)}"`:""}>
        <div class="phead">
          <div class="pmeta">
            <div class="row-head"><h3>${Z(n.name)}</h3>${n.period?`<span class="period">${Z(n.period)}</span>`:""}</div>
            <p class="ptag"><span class="pill">${Z(n.tag)}</span></p>
          </div>
          ${t}
        </div>
        ${$r(hh(n))}
        ${ch(n.keywords)}
        ${n.links&&n.links.length?`<p class="plinks">${n.links.map(i=>uh(i.href,Z(i.label))).join("")}</p>`:""}
        ${Zu(n,e)}
      </li>`}).join("")}</ol>`}function Zu(n,e){const t=(n.films||[]).map(r=>oh(r.slug)).filter(Boolean);if(!t.length)return"";const i=t.reduce((r,o)=>r+o.duration,0),s={name:n.name,n:t.length,m:Math.round(i/60)};return`<a class="films" href="${Z(t[0].file)}" data-films="${e}" aria-label="${Z(se("filmsAria",s))}">
          <span class="films-thumbs" aria-hidden="true">${t.map(r=>`<img src="${Z(r.thumb)}" alt="" width="320" height="180" loading="lazy" decoding="async" />`).join("")}</span>
          <span class="films-text"><b>${Z(se("moreVideos"))}</b><small>${Z(se("filmsCount",s))}</small></span>
          <span class="films-go" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14"><path d="M8 5.2v13.6L19.5 12z" fill="currentColor" /></svg></span>
        </a>`}function Ju(n,e){const t=lh(n.photo);return t?`<a class="award-photo" href="${Z(t.full)}" target="_blank" rel="noopener" data-photo="${e}" aria-label="${Z(se("seeAwardPlaque"))}"><img src="${Z(t.thumb)}" alt="" width="44" height="64" loading="lazy" decoding="async" /></a>`:""}function Qu(){return`
    ${ci(5,se("education"))}
    <h2>${Z(se("educationTitle"))}</h2>
    <ul class="edu">${ye.education.map(n=>`
      <li>
        <div class="row-head"><h3>${Z(n.school)}</h3><span class="period">${Z(n.period)}</span></div>
        <p class="sub">${Z(n.degree)}</p>
        <p>${Z(n.note)}</p>
        ${Gu(n)}
      </li>`).join("")}</ul>
    <h2 class="h-sub">${Z(se("honors"))}</h2>
    <ul class="awards">${ye.awards.map((n,e)=>`<li><span>${Z(n.name)}</span><em>${Z(n.year)}</em>${Ju(n,e)}</li>`).join("")}</ul>`}function ed(){const n=ye.contact,e=t=>{const i=`<span>${Z(t.label)}</span><b>${Z(t.value)}</b>`;return t.href?`<li><a href="${Z(t.href)}"${/^https?:/.test(t.href)?' target="_blank" rel="noopener"':""}>${i}</a></li>`:t.copy?`<li><button type="button" data-copy="${Z(t.value)}">${i}<em>${Z(se("tapToCopy"))}</em></button></li>`:`<li><div class="plain">${i}</div></li>`};return`
    ${ci(6,se("contact"))}
    <h2>${Z(se("coffeeChat"))}</h2>
    <p>${Z(n.note)}</p>
    <ul class="contacts">${Qr({withResume:!0}).map(e).join("")}</ul>
    <div class="actions">
      <a class="btn btn-ink" href="mailto:${Z(n.email)}">${Z(se("emailMe"))}</a>
      <button class="btn btn-ghost" type="button" data-open-sheet>${Z(se("printableResume"))}</button>
    </div>`}function td(){const n=window.matchMedia("(hover: none)").matches?"stampTap":"stampClick";return`
    ${ci(7,se("whatsNextEyebrow"))}
    <h2>${Z(ye.next.title)}</h2>
    <p>${Z(ye.next.text)}</p>
    <p class="stamp-cta" data-stamp><b>${Z(se("yourMove"))}</b><span>${Z(se(n))}</span></p>
    ${dh(ye.next.facts,"facts-3")}
    <div class="actions">
      <a class="btn btn-ink" href="mailto:${Z(ye.contact.email)}">${Z(se("emailMe"))}</a>
      <button class="btn btn-ghost" type="button" data-open-sheet>${Z(se("quickResume"))}</button>
    </div>
    <p class="back"><a href="#hero">${Z(se("backToFirstBadge"))}</a></p>`}const gl={hero:qu,about:Xu,skills:Yu,experience:ju,projects:Ku,education:Qu,contact:ed,next:td};let vl=!1;function fh(){if(document.title=`${ye.name} · ${ye.title} · ${se("resume")}`,document.getElementById("opening").innerHTML=`<span>${Z(se("resume"))}</span><strong>${Z(ye.name)}</strong><em>${Z(ye.title)}</em>`,!vl){vl=!0,document.getElementById("topbar").innerHTML=$u(),document.getElementById("story").innerHTML=si.map((e,t)=>`
    <section class="chapter obj-${e.side}" id="${e.id}" data-chapter="${t}" aria-label="${Z(e.nav||e.prop)}">
      <div class="card card-${e.id}">${gl[e.id]()}</div>
    </section>`).join("");return}const n=document.getElementById("topbar");n.querySelector(".brand").setAttribute("aria-label",se("backToTop")),n.querySelector(".links").setAttribute("aria-label",se("chaptersNav")),n.querySelectorAll("[data-nav]").forEach(e=>e.textContent=si[Number(e.dataset.nav)].nav),n.querySelector("[data-open-sheet]").textContent=se("quickResume"),nd(()=>document.querySelectorAll("#story .chapter").forEach((e,t)=>{const i=si[t];e.setAttribute("aria-label",i.nav||i.prop),e.querySelector(".card").innerHTML=gl[i.id]()}))}function nd(n){const e=[...document.querySelectorAll("#story .chapter")],t=window.scrollY,i=e.findIndex(o=>o.offsetTop+o.offsetHeight>t),s=e[i<0?e.length-1:i],r=s&&s.offsetHeight?(t-s.offsetTop)/s.offsetHeight:0;n(),!(!s||t<=0)&&window.scrollTo({top:s.offsetTop+r*s.offsetHeight,behavior:"instant"})}function ph(n,e,t){const i=()=>{e.forEach(s=>n.classList.toggle(s,!1));for(const s of e){if(!t())return;n.classList.add(s)}};return i(),"ResizeObserver"in window?new ResizeObserver(i).observe(n):window.addEventListener("resize",i),i}let mh=()=>{};const id=()=>mh();function sd(){const n=(M,v=document)=>[...v.querySelectorAll(M)];if("IntersectionObserver"in window){const M=new IntersectionObserver(v=>v.forEach(T=>T.target.classList.toggle("in",T.isIntersecting)),{threshold:.08});n(".card").forEach(v=>M.observe(v))}else n(".card").forEach(M=>M.classList.add("in"));const e=n("[data-nav]");ve.on("chapter",M=>{e.forEach(v=>v.classList.toggle("active",Number(v.dataset.nav)===M)),document.documentElement.dataset.chapter=M});let t=[],i=[],s=[];const r=()=>{t=n("[data-skill]"),t.forEach(M=>{const v=Number(M.dataset.skill);M.addEventListener("pointerenter",()=>ve.emit("skill:hover",v)),M.addEventListener("pointerleave",()=>ve.emit("skill:hover",-1)),M.addEventListener("focus",()=>ve.emit("skill:hover",v)),M.addEventListener("blur",()=>ve.emit("skill:hover",-1)),M.addEventListener("click",()=>{ve.emit("skill:poke",v),Ei(M)})}),i=n("[data-project]"),i.forEach(M=>{const v=Number(M.dataset.project);M.addEventListener("pointerenter",()=>ve.emit("project:hover",v)),M.addEventListener("pointerleave",()=>ve.emit("project:hover",-1)),M.addEventListener("click",()=>ve.emit("project:poke",v))}),s=n("[data-job]")};r(),ve.on("key:hover",M=>t.forEach((v,T)=>v.classList.toggle("hot",T===M))),ve.on("key:poke",M=>t[M]&&Ei(t[M])),ve.on("timeline:hover",M=>i.forEach((v,T)=>v.classList.toggle("hot",T===M)));const o=window.matchMedia("(max-width: 860px)"),a=document.getElementById("pane"),l=()=>{const M=a.getBoundingClientRect(),v=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--pane-b"))||0;return{top:M.top+v,bottom:M.bottom-v}},c=()=>l().top,h=M=>{if(!o.matches)return window.innerHeight*M;const v=l();return v.bottom>v.top?(v.top+v.bottom)/2:window.innerHeight/2};ve.on("timeline:poke",M=>{const v=i[M];if(v){if(o.matches){const T=window.scrollY+v.getBoundingClientRect().top-(c()+20);window.scrollTo({top:T,behavior:"smooth"})}else v.scrollIntoView({behavior:"smooth",block:"center"});Ei(v)}});const u=od(),f=ad(),p=rd();let g=!1;const y=()=>{const M=document.querySelector("[data-stamp]");return!M||!g?null:(M.classList.add("done"),M.querySelector("b").textContent=se("stamped"),M.querySelector("span").textContent=se("makeItOfficial"),M)};ve.on("stamped",()=>{g=!0;const M=y();M&&Ei(M)});let m=-1;const d=()=>{const M=h(.55);let v=0,T=1/0;s.forEach((C,b)=>{const E=C.getBoundingClientRect(),O=Math.abs((E.top+E.bottom)/2-M);O<T&&(T=O,v=b)}),v!==m&&(m=v,s.forEach((C,b)=>C.classList.toggle("active",b===v)),ve.emit("job",v))};let _=-1;const S=()=>{if(!i.length)return;const M=h(.5);let v=0,T=1/0;i.forEach((C,b)=>{const E=C.getBoundingClientRect(),O=M<E.top?E.top-M:M>E.bottom?M-E.bottom:0;O<T&&(T=O,v=b)}),v!==_&&(_=v,ve.emit("project:read",v))},x=document.querySelector("#progress i"),N=document.getElementById("hint");let P=!1;const A=()=>{P||(P=!0,requestAnimationFrame(()=>{P=!1;const M=document.documentElement.scrollHeight-window.innerHeight;x.style.transform=`scaleX(${M>0?Math.min(1,window.scrollY/M):0})`,d(),S(),window.scrollY>40&&N.classList.remove("show")}))};window.addEventListener("scroll",A,{passive:!0}),A();const I=()=>N.textContent=se(window.matchMedia("(hover: none)").matches?"hintTouch":"hintDesktop");I(),setTimeout(()=>window.scrollY<40&&N.classList.add("show"),2600),setTimeout(()=>N.classList.remove("show"),9e3),ve.on("poke",()=>N.classList.remove("show")),document.addEventListener("click",async M=>{const v=M.target.closest("[data-copy]");if(!v)return;const T=v.querySelector("em");try{await navigator.clipboard.writeText(v.dataset.copy),T&&(T.textContent=se("copied"))}catch{T&&(T.textContent=se("holdToCopy"))}Ei(v),setTimeout(()=>T&&(T.textContent=se("tapToCopy")),1800)}),mh=()=>{r(),y(),s.forEach((M,v)=>M.classList.toggle("active",v===m)),I(),u(),f(),p(),A()}}function rd(){const n=document.getElementById("topbar"),e=n.querySelector(".brand-name"),t=n.querySelector(".top-actions");return ph(n,["fit-1","fit-2","fit-3","fit-4"],()=>{if(e&&e.getClientRects().length&&e.scrollWidth>e.offsetWidth+.5)return!0;const i=n.clientWidth-parseFloat(getComputedStyle(n).paddingRight);return t.offsetLeft+t.offsetWidth>i+.5})}function od(){const n=document.getElementById("egg");n.innerHTML=`
    <div class="egg-rays" aria-hidden="true"></div>
    <div class="egg-card">
      <p class="egg-kicker"></p>
      <p class="egg-q"></p>
      <div class="egg-hole" aria-hidden="true"></div>
      <p class="egg-a"></p>
      <p class="egg-note"></p>
      <p class="egg-close"></p>
    </div>`;const e=n.querySelector(".egg-hole"),t=n.querySelector(".egg-note"),i=()=>{const u=ye.egg;n.querySelector(".egg-kicker").textContent=u.kicker,n.querySelector(".egg-q").textContent=u.question,n.querySelector(".egg-a").textContent=u.answer,n.querySelector(".egg-close").textContent=se(window.matchMedia("(hover: none)").matches?"eggCloseTap":"eggCloseClick")};i();const s=document.getElementById("stage"),r=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let o=0,a=0,l=0;const c=()=>{for(let u=0;u<24;u++){const f=document.createElement("span");f.className="egg-rain",f.textContent="🥐";const p=Math.random;f.style.cssText=`--x:${p()*100}%;--s:${22+p()*36}px;--d:${2.4+p()*2.2}s;--w:${p()*1.8}s;--r:${(p()-.5)*900}deg`,n.appendChild(f)}},h=()=>{n.classList.contains("show")&&(clearTimeout(o),n.classList.remove("show"),document.documentElement.classList.remove("egg-open"),ve.emit("egg:close"),setTimeout(()=>{n.classList.contains("show")||(n.hidden=!0,n.querySelectorAll(".egg-rain").forEach(u=>u.remove()))},450))};return ve.on("egg:open",()=>{const u=ye.egg.notes;t.textContent=u[a++%u.length],n.querySelectorAll(".egg-rain").forEach(m=>m.remove()),n.hidden=!1;const f=e.getBoundingClientRect(),p=f.left+f.width/2,g=f.top+f.height/2;n.style.setProperty("--hx",`${p}px`),n.style.setProperty("--hy",`${g}px`);const y=s.getBoundingClientRect();y.width&&y.height&&ve.emit("egg:target",{x:(p-y.left)/y.width*2-1,y:1-(g-y.top)/y.height*2}),n.classList.remove("show"),n.offsetWidth,n.classList.add("show"),document.documentElement.classList.add("egg-open"),r||c(),Ut("tada",{delay:.85}),l=window.scrollY,clearTimeout(o),o=setTimeout(h,6e3)}),n.addEventListener("click",h),document.addEventListener("keydown",u=>u.key==="Escape"&&h()),window.addEventListener("scroll",()=>Math.abs(window.scrollY-l)>140&&h(),{passive:!0}),i}function ad(){const n=document.querySelector("[data-sound]"),e=t=>{n.setAttribute("aria-pressed",String(t)),n.setAttribute("aria-label",se(t?"soundOn":"soundOff")),n.title=se(t?"soundOnTitle":"soundOffTitle")};return e(Lr()),n.addEventListener("click",()=>{const t=!Lr();Pu(t),e(t),t&&Ut("pop"),Ei(n)}),document.addEventListener("click",t=>{const i=t.target.closest("[data-skill], [data-photo], .project, .btn, [data-nav], .brand, [data-copy], .plinks a, .contacts a, .back a, .card h3 a");i&&Ut(i.matches("[data-skill]")?"key":"tick")}),ve.on("sheet",()=>Ut("page",{vol:.7})),()=>e(Lr())}function Ei(n){n.classList.remove("pop"),n.offsetWidth,n.classList.add("pop")}function ld(){return`
  <div class="sheet-bar">
    <strong>${Z(se("quickResume"))}</strong>
    <div class="sheet-actions">
      ${eh()}
      <button class="btn btn-ghost btn-sm" type="button" data-print>${Z(se("print"))}</button>
      <button class="btn btn-ink btn-sm" type="button" data-close-sheet>${Z(se("backToDesk"))}</button>
    </div>
  </div>`}function _l(){const n=i=>i.replace(/^https?:\/\//,"").replace(/\/$/,""),[e,t]=eo();return`
  <article class="paper" tabindex="-1">
    <header class="paper-head">
      <div>
        <h1>${Z(ye.name)}</h1>
        <p class="paper-role">${Z(ye.title)} · ${Z(ye.status)}</p>
      </div>
      <ul class="paper-contact">${gu().map(i=>`<li><span>${Z(i.label)}</span>${i.href?`<a href="${Z(i.href)}">${Z(i.value)}</a>`:Z(i.value)}</li>`).join("")}</ul>
    </header>

    <ul class="paper-facts">${ye.facts.map(i=>`<li><span>${Z(i.k)}</span><b>${Z(i.print||i.v)}</b></li>`).join("")}</ul>

    <section>
      <h2>${Z(se("summary"))}</h2>
      <p>${Z(ye.tagline)}${/[。！？]$/.test(ye.tagline)?"":" "}${Z(ye.about.lead)}</p>
      ${$r(ye.about.points,"paper-keys")}
    </section>

    <section>
      <h2>${Z(se("skillsTitle"))}</h2>
      <dl class="paper-skills">${ye.skills.map(i=>`<div><dt>${Z(i.group)}</dt><dd>${i.items.map(s=>Z(s.name)).join(" · ")}</dd></div>`).join("")}</dl>
    </section>

    <section>
      <h2>${Z(se("projectsTitle"))}</h2>
      ${ye.projects.map(i=>`
        <div class="paper-item">
          <div class="paper-row"><h3>${Z(i.name)} <small>${Z(i.tag)}</small></h3>${i.period?`<time>${Z(i.period)}</time>`:""}</div>
          ${$r(hh(i),"paper-keys")}
          <p class="paper-links">${Z(se("keywords"))}${e}${t}${i.keywords.map(Z).join(" / ")}${(i.links||[]).map(s=>` · ${Z(s.label)}${e}${t}<a href="${Z(s.href)}">${Z(n(s.href))}</a>`).join("")}</p>
        </div>`).join("")}
    </section>

    <section>
      <h2>${Z(se("experienceTitle"))}</h2>
      ${ye.experience.map(i=>`
        <div class="paper-item">
          <div class="paper-row"><h3>${Z(i.company)} <small>${Z([i.role,i.place].filter(Boolean).join(" · "))}</small></h3><time>${Z(i.period)}</time></div>
          <ul>${i.points.map(s=>`<li>${Z(s)}</li>`).join("")}</ul>
        </div>`).join("")}
    </section>

    <section class="paper-cols">
      <div>
        <h2>${Z(se("educationTitle"))}</h2>
        ${ye.education.map(i=>`
          <div class="paper-item">
            <div class="paper-row"><h3>${Z(i.school)}</h3><time>${Z(i.period)}</time></div>
            <p>${Z(i.degree)}</p>
          </div>`).join("")}
      </div>
      
      <div class="paper-honors">
        <h2>${Z(se("honors"))}</h2>
        <ul class="paper-awards">${ye.awards.map(i=>`<li><span>${Z(i.name)}</span><time>${Z(i.year)}</time></li>`).join("")}</ul>
      </div>
    </section>
  </article>`}function cd(){const n=document.getElementById("sheet");n.innerHTML=ld()+_l(),n.setAttribute("aria-label",se("quickResume"));let e=null;const t=n.querySelector(".sheet-bar"),i=t.querySelector(".sheet-actions"),s=ph(t,["fit-1","fit-2","fit-3","fit-4"],()=>i.scrollWidth>i.clientWidth+.5||t.scrollWidth>t.clientWidth+.5);ve.on("lang",()=>{n.setAttribute("aria-label",se("quickResume")),n.querySelector(".sheet-bar strong").textContent=se("quickResume"),n.querySelector("[data-print]").textContent=se("print"),n.querySelector("[data-close-sheet]").textContent=se("backToDesk"),s();const o=n.scrollTop,a=n.querySelector(".paper"),l=document.createElement("div");l.innerHTML=_l(),a.replaceWith(l.firstElementChild),n.scrollTop=o});const r=o=>{o!==!n.hidden&&(n.hidden=!o,document.documentElement.classList.toggle("sheet-open",o),ve.emit("sheet",o),o?(e=document.activeElement,n.scrollTop=0,n.querySelector(".paper").focus({preventScroll:!0}),history.replaceState(null,"","#resume")):(history.replaceState(null,"",location.pathname+location.search),e&&e.focus&&e.focus({preventScroll:!0})))};return document.addEventListener("click",o=>{o.target.closest("[data-open-sheet]")?r(!0):o.target.closest("[data-close-sheet]")?r(!1):o.target.closest("[data-print]")&&window.print()}),document.addEventListener("keydown",o=>{o.defaultPrevented||o.key==="Escape"&&!n.hidden&&r(!1)}),location.hash==="#resume"&&r(!0),{setOpen:r}}const hd='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6L19.5 12z" fill="currentColor" /></svg>',ud='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>';function dd(){const n=document.getElementById("theater"),e=C=>{const b=document.querySelector(`.project[data-project="${C}"]`);return b&&getComputedStyle(b).getPropertyValue("--note-c").trim()||"#ffd866"},t={demos:ye.projects.map((C,b)=>({p:C,i:b,d:rh(C)})).filter(C=>C.d)};ye.projects.forEach((C,b)=>{const E=(C.films||[]).map((O,z)=>({p:C,i:b,film:z,d:oh(O.slug)})).filter(O=>O.d);E.length&&(t[`films-${b}`]=E)});const i=Object.values(t).flat(),s=()=>i.forEach(C=>{const b=C.p=ye.projects[C.i],E=C.film!=null&&b.films[C.film];C.tab=C.name=E?E.title:b.name,C.what=E?E.about:b.what});if(s(),!n||!i.length||typeof n.showModal!="function")return;i.forEach(C=>C.color=e(C.i)),n.setAttribute("aria-label",se("demoVideos"));const r=t.demos;n.innerHTML=`
    <div class="theater-frame">
      <div class="theater-bar">
        <nav class="theater-tabs" aria-label="${Z(se("videos"))}"></nav>
        <button type="button" class="theater-close" data-close-theater aria-label="${Z(se("closePlayer"))}">${ud}</button>
      </div>
      <div class="theater-screen">
        <video playsinline controls preload="none" aria-label="${Z(se("demoVideo"))}"></video>
        <button type="button" class="theater-start" aria-label="${Z(se("playVideo"))}">${hd}</button>
        <p class="theater-fail">${Z(se("videoFailed"))} <a target="_blank" rel="noopener">${Z(se("openFile"))}</a></p>
      </div>
      <div class="theater-cap">
        <p class="theater-what"></p>
        <p class="theater-links"></p>
      </div>
    </div>`;const o=n.querySelector(".theater-frame"),a=n.querySelector("video"),l=n.querySelector(".theater-tabs");let c=[],h=r;const u=C=>{C===h&&c.length||(h=C,l.innerHTML=C.map((b,E)=>`<button type="button" class="theater-tab" data-tab="${E}" style="--c:${Z(b.color)}"><i aria-hidden="true"></i>${Z(b.tab)}</button>`).join(""),c=[...l.querySelectorAll(".theater-tab")])},f=n.querySelector(".theater-what"),p=n.querySelector(".theater-links"),g=n.querySelector(".theater-fail a"),y=n.querySelector(".theater-start"),m=window.matchMedia("(prefers-reduced-motion: reduce)");let d=-1,_=0,S=null;const x=()=>Math.max(screen.width,screen.height)<=1024||!!(navigator.connection&&navigator.connection.saveData),N=()=>{const C=_;n.classList.remove("idle","ended"),a.controls=!0;const b=a.play();!b||!b.catch||b.catch(E=>{C!==_||!n.open||n.classList.contains("closing")||a.error||E&&E.name==="AbortError"||(n.classList.add("idle"),a.controls=!1,a.poster=h[d].d.poster,y.focus({preventScroll:!0}))})},P=C=>{const{d:b,color:E}=h[C];d=C,_++,n.classList.remove("idle","ended","failed"),o.style.setProperty("--note-c",E),c.forEach((O,z)=>O.setAttribute("aria-current",String(z===C))),l.scrollLeft=c[C].offsetLeft-(l.clientWidth-c[C].offsetWidth)/2,A(C),g.href=b.file,a.removeAttribute("poster"),a.src=x()?b.sd:b.hd,history.replaceState(null,"",`#demo-${b.slug}`),N()},A=C=>{const{p:b,name:E,what:O}=h[C];f.innerHTML=`<b>${Z(E)}</b> ${Z(O)}`;const z=se("videosInEnglish");p.innerHTML=(b.links||[]).map($=>`<a href="${Z($.href)}" target="_blank" rel="noopener">${Z($.label)} <span aria-hidden="true">↗</span></a>`).join("")+(z?`<span class="theater-note">${Z(z)}</span>`:"");const[X,G]=eo();a.setAttribute("aria-label",h===r?se("demoVideoOf",{name:b.name}):`${b.name}${X}${G}${E}`)};ve.on("lang",()=>{s(),n.setAttribute("aria-label",se("demoVideos")),l.setAttribute("aria-label",se("videos")),n.querySelector(".theater-close").setAttribute("aria-label",se("closePlayer")),y.setAttribute("aria-label",se("playVideo")),n.querySelector(".theater-fail").firstChild.nodeValue=`${se("videoFailed")} `,g.textContent=se("openFile");const C=h;c=[],u(C),d>=0&&d<c.length&&(c.forEach((b,E)=>b.setAttribute("aria-current",String(E===d))),A(d))});const I=(C,b,E=r)=>{if(n.open){E!==h?(u(E),P(C)):C!==d&&P(C);return}u(E),S=document.activeElement,n.classList.remove("closing"),n.showModal(),document.documentElement.classList.add("theater-open"),o.style.transformOrigin=b?`${b.x-o.offsetLeft}px ${b.y-o.offsetTop}px`:"",ve.emit("theater",!0),a.muted=!Lr(),P(C),a.focus({preventScroll:!0})},M=()=>{if(!(!n.open||n.classList.contains("closing"))){if(a.pause(),m.matches)return n.close();n.classList.add("closing"),setTimeout(()=>n.open&&n.close(),170)}};n.addEventListener("close",()=>{n.open||(_++,n.classList.remove("closing","idle","ended","failed"),a.pause(),a.removeAttribute("src"),a.removeAttribute("poster"),a.load(),document.documentElement.classList.remove("theater-open"),ve.emit("theater",!1),history.replaceState(null,"",location.pathname+location.search),S&&S.focus&&document.contains(S)&&S.focus({preventScroll:!0}),S=null)}),n.addEventListener("cancel",C=>{C.preventDefault(),M()}),n.addEventListener("click",C=>{(C.target===n||C.target.closest("[data-close-theater]"))&&M()}),l.addEventListener("click",C=>{const b=C.target.closest(".theater-tab");if(!b||n.classList.contains("closing"))return;const E=Number(b.dataset.tab);if(E!==d)return P(E);a.ended&&N()}),y.addEventListener("click",()=>{N(),a.focus({preventScroll:!0})}),a.addEventListener("play",()=>{n.classList.remove("idle","ended"),a.controls=!0}),a.addEventListener("ended",()=>{n.classList.add("ended"),c.length>1&&Ei(c[(d+1)%c.length])}),a.addEventListener("error",()=>{n.open&&a.getAttribute("src")&&n.classList.add("failed")});let v=null;window.addEventListener("pointerdown",C=>v={x:C.clientX,y:C.clientY,t:performance.now()},{capture:!0,passive:!0}),document.addEventListener("click",C=>{const b=C.target.closest("[data-demo], [data-films]");if(!b||C.button||C.metaKey||C.ctrlKey||C.shiftKey||C.altKey)return;const E=b.dataset.films!=null?t[`films-${b.dataset.films}`]:null,O=E?0:r.findIndex(X=>X.i===Number(b.dataset.demo));if(O<0||b.dataset.films!=null&&!E)return;C.preventDefault();const z=b.getBoundingClientRect();I(O,{x:z.left+z.width/2,y:z.top+z.height/2},E||r)}),ve.on("timeline:poke",C=>{const b=r.findIndex(E=>E.i===C);b>=0&&I(b,v&&performance.now()-v.t<1200?v:null)}),ve.emit("demos",ye.projects.map((C,b)=>r.some(E=>E.i===b)));const T=()=>{const C=/^#demo-([\w-]+)$/.exec(location.hash),b=C&&r.find(O=>O.d.slug===C[1]);if(b)return ve.emit("timeline:poke",b.i);const E=C&&Object.values(t).find(O=>O!==r&&O.some(z=>z.d.slug===C[1]));E&&I(E.findIndex(O=>O.d.slug===C[1]),null,E)};window.addEventListener("hashchange",T),T(),document.readyState!=="complete"&&window.addEventListener("load",()=>n.open&&T(),{once:!0})}const fd='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>';function pd(){const n=document.getElementById("photo");if(!n||typeof n.showModal!="function")return;n.innerHTML=`
    <figure class="photo-card">
      <img alt="" decoding="async" />
      <figcaption></figcaption>
      <button type="button" class="photo-close" data-close-photo aria-label="${Z(se("closePhoto"))}">${fd}</button>
    </figure>`;const e=()=>{n.setAttribute("aria-label",se("awardPhoto")),n.querySelector(".photo-close").setAttribute("aria-label",se("closePhoto"))};e(),ve.on("lang",e);const t=n.querySelector("img"),i=n.querySelector("figcaption");let s=null,r=!1;const o=()=>{!r||n.open||(r=!1,document.documentElement.classList.remove("photo-open"),ve.emit("photo",!1),s&&s.focus&&document.contains(s)&&s.focus({preventScroll:!0}),s=null)},a=c=>{const h=ye.awards[c],u=h&&lh(h.photo);return u?(t.width=u.w,t.height=u.h,t.src=u.full,t.alt=h.photoAlt||h.name,i.innerHTML=`<b>${Z(h.name)}</b><span>${Z(h.year)}</span>`,n.open||(s=document.activeElement,n.showModal(),r=!0,document.documentElement.classList.add("photo-open"),ve.emit("photo",!0)),n.querySelector(".photo-close").focus({preventScroll:!0}),!0):!1},l=()=>{n.open&&n.close(),o()};n.addEventListener("close",o),n.addEventListener("cancel",c=>{c.preventDefault(),l()}),n.addEventListener("click",c=>{(c.target===n||c.target.closest("[data-close-photo]"))&&l()}),document.addEventListener("click",c=>{const h=c.target.closest("[data-photo]");h&&a(Number(h.dataset.photo))&&c.preventDefault()}),ve.on("photo:open",c=>a(c||0))}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const qa="170",md=0,xl=1,gd=2,Xa=1,vd=2,Dn=3,li=0,$t=1,Kt=2,ri=0,os=1,yl=2,Ml=3,Sl=4,_d=5,wi=100,xd=101,yd=102,Md=103,Sd=104,bd=200,Ed=201,wd=202,Td=203,ea=204,ta=205,Ad=206,Cd=207,Rd=208,Pd=209,Ld=210,Id=211,Dd=212,Ud=213,Nd=214,na=0,ia=1,sa=2,hs=3,ra=4,oa=5,aa=6,la=7,gh=0,Fd=1,zd=2,oi=0,Od=1,kd=2,Bd=3,Hd=4,Vd=5,Gd=6,vh=7,_h=300,us=301,ds=302,ca=303,ha=304,to=306,qr=1e3,Ri=1001,ua=1002,sn=1003,Wd=1004,or=1005,gn=1006,co=1007,Pi=1008,kn=1009,xh=1010,yh=1011,Ys=1012,Ya=1013,Li=1014,Fn=1015,er=1016,ja=1017,Ka=1018,fs=1020,Mh=35902,Sh=1021,bh=1022,vn=1023,Eh=1024,wh=1025,as=1026,ps=1027,Th=1028,Za=1029,Ah=1030,Ja=1031,Qa=1033,Ir=33776,Dr=33777,Ur=33778,Nr=33779,da=35840,fa=35841,pa=35842,ma=35843,ga=36196,va=37492,_a=37496,xa=37808,ya=37809,Ma=37810,Sa=37811,ba=37812,Ea=37813,wa=37814,Ta=37815,Aa=37816,Ca=37817,Ra=37818,Pa=37819,La=37820,Ia=37821,Fr=36492,Da=36494,Ua=36495,Ch=36283,Na=36284,Fa=36285,za=36286,$d=3200,qd=3201,Rh=0,Xd=1,ni="",jt="srgb",vs="srgb-linear",no="linear",ft="srgb",Oi=7680,bl=519,Yd=512,jd=513,Kd=514,Ph=515,Zd=516,Jd=517,Qd=518,ef=519,El=35044,wl="300 es",zn=2e3,Xr=2001;class _s{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Tl=1234567;const Hs=Math.PI/180,js=180/Math.PI;function Ui(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]).toLowerCase()}function Ct(n,e,t){return Math.max(e,Math.min(t,n))}function el(n,e){return(n%e+e)%e}function tf(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function nf(n,e,t){return n!==e?(t-n)/(e-n):0}function Vs(n,e,t){return(1-t)*n+t*e}function sf(n,e,t,i){return Vs(n,e,1-Math.exp(-t*i))}function rf(n,e=1){return e-Math.abs(el(n,e*2)-e)}function of(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function af(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function lf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function cf(n,e){return n+Math.random()*(e-n)}function hf(n){return n*(.5-Math.random())}function uf(n){n!==void 0&&(Tl=n);let e=Tl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function df(n){return n*Hs}function ff(n){return n*js}function pf(n){return(n&n-1)===0&&n!==0}function mf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function gf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function vf(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),p=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ns(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Vt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const _f={DEG2RAD:Hs,RAD2DEG:js,generateUUID:Ui,clamp:Ct,euclideanModulo:el,mapLinear:tf,inverseLerp:nf,lerp:Vs,damp:sf,pingpong:rf,smoothstep:of,smootherstep:af,randInt:lf,randFloat:cf,randFloatSpread:hf,seededRandom:uf,degToRad:df,radToDeg:ff,isPowerOfTwo:pf,ceilPowerOfTwo:mf,floorPowerOfTwo:gf,setQuaternionFromProperEuler:vf,normalize:Vt,denormalize:ns};class xe{constructor(e=0,t=0){xe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class et{constructor(e,t,i,s,r,o,a,l,c){et.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],g=i[8],y=s[0],m=s[3],d=s[6],_=s[1],S=s[4],x=s[7],N=s[2],P=s[5],A=s[8];return r[0]=o*y+a*_+l*N,r[3]=o*m+a*S+l*P,r[6]=o*d+a*x+l*A,r[1]=c*y+h*_+u*N,r[4]=c*m+h*S+u*P,r[7]=c*d+h*x+u*A,r[2]=f*y+p*_+g*N,r[5]=f*m+p*S+g*P,r[8]=f*d+p*x+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,g=t*u+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/g;return e[0]=u*y,e[1]=(s*c-h*i)*y,e[2]=(a*i-s*o)*y,e[3]=f*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=p*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ho.makeScale(e,t)),this}rotate(e){return this.premultiply(ho.makeRotation(-e)),this}translate(e,t){return this.premultiply(ho.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ho=new et;function Lh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Yr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xf(){const n=Yr("canvas");return n.style.display="block",n}const Al={};function zs(n){n in Al||(Al[n]=!0,console.warn(n))}function yf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Mf(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Sf(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const at={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ft&&(n.r=On(n.r),n.g=On(n.g),n.b=On(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ft&&(n.r=ls(n.r),n.g=ls(n.g),n.b=ls(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ni?no:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function On(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ls(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Cl=[.64,.33,.3,.6,.15,.06],Rl=[.2126,.7152,.0722],Pl=[.3127,.329],Ll=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Il=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);at.define({[vs]:{primaries:Cl,whitePoint:Pl,transfer:no,toXYZ:Ll,fromXYZ:Il,luminanceCoefficients:Rl,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:Cl,whitePoint:Pl,transfer:ft,toXYZ:Ll,fromXYZ:Il,luminanceCoefficients:Rl,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}});let ki;class bf{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ki===void 0&&(ki=Yr("canvas")),ki.width=e.width,ki.height=e.height;const i=ki.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ki}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Yr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=On(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(On(t[i]/255)*255):t[i]=On(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ef=0;class Ih{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=Ui(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(uo(s[o].image)):r.push(uo(s[o]))}else r=uo(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function uo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?bf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let wf=0;class Bt extends _s{constructor(e=Bt.DEFAULT_IMAGE,t=Bt.DEFAULT_MAPPING,i=Ri,s=Ri,r=gn,o=Pi,a=vn,l=kn,c=Bt.DEFAULT_ANISOTROPY,h=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Ui(),this.name="",this.source=new Ih(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_h)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qr:e.x=e.x-Math.floor(e.x);break;case Ri:e.x=e.x<0?0:1;break;case ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qr:e.y=e.y-Math.floor(e.y);break;case Ri:e.y=e.y<0?0:1;break;case ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=_h;Bt.DEFAULT_ANISOTROPY=1;class ut{constructor(e=0,t=0,i=0,s=1){ut.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],y=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,x=(p+1)/2,N=(d+1)/2,P=(h+f)/4,A=(u+y)/4,I=(g+m)/4;return S>x&&S>N?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=P/i,r=A/i):x>N?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=P/s,r=I/s):N<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),i=A/r,s=I/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-y)/_,this.z=(f-h)/_,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Tf extends _s{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Bt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Ih(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ii extends Tf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Dh extends Bt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Af extends Bt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kt{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const f=r[o+0],p=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=y;return}if(u!==y||l!==f||c!==p||h!==g){let m=1-a;const d=l*f+c*p+h*g+u*y,_=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){const N=Math.sqrt(S),P=Math.atan2(N,d*_);m=Math.sin(m*P)/N,a=Math.sin(a*P)/N}const x=a*_;if(l=l*m+f*x,c=c*m+p*x,h=h*m+g*x,u=u*m+y*x,m===1-a){const N=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=N,c*=N,h*=N,u*=N}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*p-c*f,e[t+1]=l*g+h*f+c*u-a*p,e[t+2]=c*g+h*p+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){const p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){const p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,i=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fo.copy(this).projectOnVector(e),this.sub(fo)}reflect(e){return this.sub(fo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fo=new F,Dl=new kt;class ai{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,un):un.fromBufferAttribute(r,o),un.applyMatrix4(e.matrixWorld),this.expandByPoint(un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ar.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ar.copy(i.boundingBox)),ar.applyMatrix4(e.matrixWorld),this.union(ar)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cs),lr.subVectors(this.max,Cs),Bi.subVectors(e.a,Cs),Hi.subVectors(e.b,Cs),Vi.subVectors(e.c,Cs),Xn.subVectors(Hi,Bi),Yn.subVectors(Vi,Hi),fi.subVectors(Bi,Vi);let t=[0,-Xn.z,Xn.y,0,-Yn.z,Yn.y,0,-fi.z,fi.y,Xn.z,0,-Xn.x,Yn.z,0,-Yn.x,fi.z,0,-fi.x,-Xn.y,Xn.x,0,-Yn.y,Yn.x,0,-fi.y,fi.x,0];return!po(t,Bi,Hi,Vi,lr)||(t=[1,0,0,0,1,0,0,0,1],!po(t,Bi,Hi,Vi,lr))?!1:(cr.crossVectors(Xn,Yn),t=[cr.x,cr.y,cr.z],po(t,Bi,Hi,Vi,lr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(An),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const An=[new F,new F,new F,new F,new F,new F,new F,new F],un=new F,ar=new ai,Bi=new F,Hi=new F,Vi=new F,Xn=new F,Yn=new F,fi=new F,Cs=new F,lr=new F,cr=new F,pi=new F;function po(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){pi.fromArray(n,r);const a=s.x*Math.abs(pi.x)+s.y*Math.abs(pi.y)+s.z*Math.abs(pi.z),l=e.dot(pi),c=t.dot(pi),h=i.dot(pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Cf=new ai,Rs=new F,mo=new F;class tl{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Cf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rs.subVectors(e,this.center);const t=Rs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Rs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rs.copy(e.center).add(mo)),this.expandByPoint(Rs.copy(e.center).sub(mo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Cn=new F,go=new F,hr=new F,jn=new F,vo=new F,ur=new F,_o=new F;class Uh{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Cn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cn.copy(this.origin).addScaledVector(this.direction,t),Cn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){go.copy(e).add(t).multiplyScalar(.5),hr.copy(t).sub(e).normalize(),jn.copy(this.origin).sub(go);const r=e.distanceTo(t)*.5,o=-this.direction.dot(hr),a=jn.dot(this.direction),l=-jn.dot(hr),c=jn.lengthSq(),h=Math.abs(1-o*o);let u,f,p,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const y=1/h;u*=y,f*=y,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(go).addScaledVector(hr,f),p}intersectSphere(e,t){Cn.subVectors(e.center,this.origin);const i=Cn.dot(this.direction),s=Cn.dot(Cn)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Cn)!==null}intersectTriangle(e,t,i,s,r){vo.subVectors(t,e),ur.subVectors(i,e),_o.crossVectors(vo,ur);let o=this.direction.dot(_o),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;jn.subVectors(this.origin,e);const l=a*this.direction.dot(ur.crossVectors(jn,ur));if(l<0)return null;const c=a*this.direction.dot(vo.cross(jn));if(c<0||l+c>o)return null;const h=-a*jn.dot(_o);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xt{constructor(e,t,i,s,r,o,a,l,c,h,u,f,p,g,y,m){xt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,f,p,g,y,m)}set(e,t,i,s,r,o,a,l,c,h,u,f,p,g,y,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=y,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Gi.setFromMatrixColumn(e,0).length(),r=1/Gi.setFromMatrixColumn(e,1).length(),o=1/Gi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=o*h,p=o*u,g=a*h,y=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*h,p=l*u,g=c*h,y=c*u;t[0]=f+y*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*h,p=l*u,g=c*h,y=c*u;t[0]=f-y*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*h,p=o*u,g=a*h,y=a*u;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+y,t[1]=l*u,t[5]=y*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,p=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=y-f*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+g,t[10]=f-y*u}else if(e.order==="XZY"){const f=o*l,p=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+y,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rf,e,Pf)}lookAt(e,t,i){const s=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),Kn.crossVectors(i,en),Kn.lengthSq()===0&&(Math.abs(i.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Kn.crossVectors(i,en)),Kn.normalize(),dr.crossVectors(en,Kn),s[0]=Kn.x,s[4]=dr.x,s[8]=en.x,s[1]=Kn.y,s[5]=dr.y,s[9]=en.y,s[2]=Kn.z,s[6]=dr.z,s[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],g=i[2],y=i[6],m=i[10],d=i[14],_=i[3],S=i[7],x=i[11],N=i[15],P=s[0],A=s[4],I=s[8],M=s[12],v=s[1],T=s[5],C=s[9],b=s[13],E=s[2],O=s[6],z=s[10],X=s[14],G=s[3],$=s[7],ce=s[11],me=s[15];return r[0]=o*P+a*v+l*E+c*G,r[4]=o*A+a*T+l*O+c*$,r[8]=o*I+a*C+l*z+c*ce,r[12]=o*M+a*b+l*X+c*me,r[1]=h*P+u*v+f*E+p*G,r[5]=h*A+u*T+f*O+p*$,r[9]=h*I+u*C+f*z+p*ce,r[13]=h*M+u*b+f*X+p*me,r[2]=g*P+y*v+m*E+d*G,r[6]=g*A+y*T+m*O+d*$,r[10]=g*I+y*C+m*z+d*ce,r[14]=g*M+y*b+m*X+d*me,r[3]=_*P+S*v+x*E+N*G,r[7]=_*A+S*T+x*O+N*$,r[11]=_*I+S*C+x*z+N*ce,r[15]=_*M+S*b+x*X+N*me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],y=e[7],m=e[11],d=e[15];return g*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*p-i*l*p)+y*(+t*l*p-t*c*f+r*o*f-s*o*p+s*c*h-r*l*h)+m*(+t*c*u-t*a*p-r*o*u+i*o*p+r*a*h-i*c*h)+d*(-s*a*h-t*l*u+t*a*f+s*o*u-i*o*f+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],y=e[13],m=e[14],d=e[15],_=u*m*c-y*f*c+y*l*p-a*m*p-u*l*d+a*f*d,S=g*f*c-h*m*c-g*l*p+o*m*p+h*l*d-o*f*d,x=h*y*c-g*u*c+g*a*p-o*y*p-h*a*d+o*u*d,N=g*u*l-h*y*l-g*a*f+o*y*f+h*a*m-o*u*m,P=t*_+i*S+s*x+r*N;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/P;return e[0]=_*A,e[1]=(y*f*r-u*m*r-y*s*p+i*m*p+u*s*d-i*f*d)*A,e[2]=(a*m*r-y*l*r+y*s*c-i*m*c-a*s*d+i*l*d)*A,e[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*p-i*l*p)*A,e[4]=S*A,e[5]=(h*m*r-g*f*r+g*s*p-t*m*p-h*s*d+t*f*d)*A,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*d-t*l*d)*A,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*p+t*l*p)*A,e[8]=x*A,e[9]=(g*u*r-h*y*r-g*i*p+t*y*p+h*i*d-t*u*d)*A,e[10]=(o*y*r-g*a*r+g*i*c-t*y*c-o*i*d+t*a*d)*A,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*p-t*a*p)*A,e[12]=N*A,e[13]=(h*y*s-g*u*s+g*i*f-t*y*f-h*i*m+t*u*m)*A,e[14]=(g*a*s-o*y*s-g*i*l+t*y*l+o*i*m-t*a*m)*A,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*f+t*a*f)*A,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,g=r*u,y=o*h,m=o*u,d=a*u,_=l*c,S=l*h,x=l*u,N=i.x,P=i.y,A=i.z;return s[0]=(1-(y+d))*N,s[1]=(p+x)*N,s[2]=(g-S)*N,s[3]=0,s[4]=(p-x)*P,s[5]=(1-(f+d))*P,s[6]=(m+_)*P,s[7]=0,s[8]=(g+S)*A,s[9]=(m-_)*A,s[10]=(1-(f+y))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Gi.set(s[0],s[1],s[2]).length();const o=Gi.set(s[4],s[5],s[6]).length(),a=Gi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],dn.copy(this);const c=1/r,h=1/o,u=1/a;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,t.setFromRotationMatrix(dn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=zn){const l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s);let p,g;if(a===zn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Xr)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=zn){const l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(o-r),f=(t+e)*c,p=(i+s)*h;let g,y;if(a===zn)g=(o+r)*u,y=-2*u;else if(a===Xr)g=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Gi=new F,dn=new xt,Rf=new F(0,0,0),Pf=new F(1,1,1),Kn=new F,dr=new F,en=new F,Ul=new xt,Nl=new kt;class En{constructor(e=0,t=0,i=0,s=En.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ul.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ul,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nl.setFromEuler(this),this.setFromQuaternion(Nl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}En.DEFAULT_ORDER="XYZ";class nl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Lf=0;const Fl=new F,Wi=new kt,Rn=new xt,fr=new F,Ps=new F,If=new F,Df=new kt,zl=new F(1,0,0),Ol=new F(0,1,0),kl=new F(0,0,1),Bl={type:"added"},Uf={type:"removed"},$i={type:"childadded",child:null},xo={type:"childremoved",child:null};class Nt extends _s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nt.DEFAULT_UP.clone();const e=new F,t=new En,i=new kt,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new et}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=Nt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.premultiply(Wi),this}rotateX(e){return this.rotateOnAxis(zl,e)}rotateY(e){return this.rotateOnAxis(Ol,e)}rotateZ(e){return this.rotateOnAxis(kl,e)}translateOnAxis(e,t){return Fl.copy(e).applyQuaternion(this.quaternion),this.position.add(Fl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zl,e)}translateY(e){return this.translateOnAxis(Ol,e)}translateZ(e){return this.translateOnAxis(kl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?fr.copy(e):fr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(Ps,fr,this.up):Rn.lookAt(fr,Ps,this.up),this.quaternion.setFromRotationMatrix(Rn),s&&(Rn.extractRotation(s.matrixWorld),Wi.setFromRotationMatrix(Rn),this.quaternion.premultiply(Wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bl),$i.child=e,this.dispatchEvent($i),$i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Uf),xo.child=e,this.dispatchEvent(xo),xo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bl),$i.child=e,this.dispatchEvent($i),$i.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,e,If),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,Df,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Nt.DEFAULT_UP=new F(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fn=new F,Pn=new F,yo=new F,Ln=new F,qi=new F,Xi=new F,Hl=new F,Mo=new F,So=new F,bo=new F,Eo=new ut,wo=new ut,To=new ut;class mn{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),fn.subVectors(e,t),s.cross(fn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){fn.subVectors(s,t),Pn.subVectors(i,t),yo.subVectors(e,t);const o=fn.dot(fn),a=fn.dot(Pn),l=fn.dot(yo),c=Pn.dot(Pn),h=Pn.dot(yo),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ln.x),l.addScaledVector(o,Ln.y),l.addScaledVector(a,Ln.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Eo.setScalar(0),wo.setScalar(0),To.setScalar(0),Eo.fromBufferAttribute(e,t),wo.fromBufferAttribute(e,i),To.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Eo,r.x),o.addScaledVector(wo,r.y),o.addScaledVector(To,r.z),o}static isFrontFacing(e,t,i,s){return fn.subVectors(i,t),Pn.subVectors(e,t),fn.cross(Pn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),fn.cross(Pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return mn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return mn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return mn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return mn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return mn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;qi.subVectors(s,i),Xi.subVectors(r,i),Mo.subVectors(e,i);const l=qi.dot(Mo),c=Xi.dot(Mo);if(l<=0&&c<=0)return t.copy(i);So.subVectors(e,s);const h=qi.dot(So),u=Xi.dot(So);if(h>=0&&u<=h)return t.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(qi,o);bo.subVectors(e,r);const p=qi.dot(bo),g=Xi.dot(bo);if(g>=0&&p<=g)return t.copy(r);const y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Xi,a);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Hl.subVectors(r,s),a=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(Hl,a);const d=1/(m+y+f);return o=y*d,a=f*d,t.copy(i).addScaledVector(qi,o).addScaledVector(Xi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},pr={h:0,s:0,l:0};function Ao(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class tt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=at.workingColorSpace){if(e=el(e,1),t=Ct(t,0,1),i=Ct(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Ao(o,r,e+1/3),this.g=Ao(o,r,e),this.b=Ao(o,r,e-1/3)}return at.toWorkingColorSpace(this,s),this}setStyle(e,t=jt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){const i=Nh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}copyLinearToSRGB(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return at.fromWorkingColorSpace(Ot.copy(this),e),Math.round(Ct(Ot.r*255,0,255))*65536+Math.round(Ct(Ot.g*255,0,255))*256+Math.round(Ct(Ot.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.fromWorkingColorSpace(Ot.copy(this),t);const i=Ot.r,s=Ot.g,r=Ot.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.fromWorkingColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=jt){at.fromWorkingColorSpace(Ot.copy(this),e);const t=Ot.r,i=Ot.g,s=Ot.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(pr);const i=Vs(Zn.h,pr.h,t),s=Vs(Zn.s,pr.s,t),r=Vs(Zn.l,pr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ot=new tt;tt.NAMES=Nh;let Nf=0;class tr extends _s{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Ui(),this.name="",this.blending=os,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ea,this.blendDst=ta,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(i.blending=this.blending),this.side!==li&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ea&&(i.blendSrc=this.blendSrc),this.blendDst!==ta&&(i.blendDst=this.blendDst),this.blendEquation!==wi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==hs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ni extends tr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const St=new F,mr=new xe;class _n{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=El,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix3(e),this.setXY(t,mr.x,mr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ns(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Vt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ns(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ns(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ns(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ns(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array),s=Vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array),s=Vt(s,this.array),r=Vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==El&&(e.usage=this.usage),e}}class Fh extends _n{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class zh extends _n{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class gt extends _n{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Ff=0;const an=new xt,Co=new Nt,Yi=new F,tn=new ai,Ls=new ai,It=new F;class qt extends _s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lh(e)?zh:Fh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new et().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,i){return an.makeTranslation(e,t,i),this.applyMatrix4(an),this}scale(e,t,i){return an.makeScale(e,t,i),this.applyMatrix4(an),this}lookAt(e){return Co.lookAt(e),Co.updateMatrix(),this.applyMatrix4(Co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(i,3))}else{for(let i=0,s=t.count;i<s;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Ls.setFromBufferAttribute(a),this.morphTargetsRelative?(It.addVectors(tn.min,Ls.min),tn.expandByPoint(It),It.addVectors(tn.max,Ls.max),tn.expandByPoint(It)):(tn.expandByPoint(Ls.min),tn.expandByPoint(Ls.max))}tn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)It.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(It));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)It.fromBufferAttribute(a,c),l&&(Yi.fromBufferAttribute(e,c),It.add(Yi)),s=Math.max(s,i.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new F,l[I]=new F;const c=new F,h=new F,u=new F,f=new xe,p=new xe,g=new xe,y=new F,m=new F;function d(I,M,v){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,v),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),p.sub(f),g.sub(f);const T=1/(p.x*g.y-g.x*p.y);isFinite(T)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(T),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(T),a[I].add(y),a[M].add(y),a[v].add(y),l[I].add(m),l[M].add(m),l[v].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let I=0,M=_.length;I<M;++I){const v=_[I],T=v.start,C=v.count;for(let b=T,E=T+C;b<E;b+=3)d(e.getX(b+0),e.getX(b+1),e.getX(b+2))}const S=new F,x=new F,N=new F,P=new F;function A(I){N.fromBufferAttribute(s,I),P.copy(N);const M=a[I];S.copy(M),S.sub(N.multiplyScalar(N.dot(M))).normalize(),x.crossVectors(P,M);const T=x.dot(l[I])<0?-1:1;o.setXYZW(I,S.x,S.y,S.z,T)}for(let I=0,M=_.length;I<M;++I){const v=_[I],T=v.start,C=v.count;for(let b=T,E=T+C;b<E;b+=3)A(e.getX(b+0)),A(e.getX(b+1)),A(e.getX(b+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let p=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new _n(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new qt,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vl=new xt,mi=new Uh,gr=new tl,Gl=new F,vr=new F,_r=new F,xr=new F,Ro=new F,yr=new F,Wl=new F,Mr=new F;class ht extends Nt{constructor(e=new qt,t=new Ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){yr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Ro.fromBufferAttribute(u,e),o?yr.addScaledVector(Ro,h):yr.addScaledVector(Ro.sub(t),h))}t.add(yr)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),gr.copy(i.boundingSphere),gr.applyMatrix4(r),mi.copy(e.ray).recast(e.near),!(gr.containsPoint(mi.origin)===!1&&(mi.intersectSphere(gr,Gl)===null||mi.origin.distanceToSquared(Gl)>(e.far-e.near)**2))&&(Vl.copy(r).invert(),mi.copy(e.ray).applyMatrix4(Vl),!(i.boundingBox!==null&&mi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,mi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){const m=f[g],d=o[m.materialIndex],_=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=_,N=S;x<N;x+=3){const P=a.getX(x),A=a.getX(x+1),I=a.getX(x+2);s=Sr(this,d,e,i,c,h,u,P,A,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=g,d=y;m<d;m+=3){const _=a.getX(m),S=a.getX(m+1),x=a.getX(m+2);s=Sr(this,o,e,i,c,h,u,_,S,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){const m=f[g],d=o[m.materialIndex],_=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=_,N=S;x<N;x+=3){const P=x,A=x+1,I=x+2;s=Sr(this,d,e,i,c,h,u,P,A,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=g,d=y;m<d;m+=3){const _=m,S=m+1,x=m+2;s=Sr(this,o,e,i,c,h,u,_,S,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function zf(n,e,t,i,s,r,o,a){let l;if(e.side===$t?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===li,a),l===null)return null;Mr.copy(a),Mr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Mr);return c<t.near||c>t.far?null:{distance:c,point:Mr.clone(),object:n}}function Sr(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,vr),n.getVertexPosition(l,_r),n.getVertexPosition(c,xr);const h=zf(n,e,t,i,vr,_r,xr,Wl);if(h){const u=new F;mn.getBarycoord(Wl,vr,_r,xr,u),s&&(h.uv=mn.getInterpolatedAttribute(s,a,l,c,u,new xe)),r&&(h.uv1=mn.getInterpolatedAttribute(r,a,l,c,u,new xe)),o&&(h.normal=mn.getInterpolatedAttribute(o,a,l,c,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new F,materialIndex:0};mn.getNormal(vr,_r,xr,f.normal),h.face=f,h.barycoord=u}return h}class Hn extends qt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,p=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(u,2));function g(y,m,d,_,S,x,N,P,A,I,M){const v=x/A,T=N/I,C=x/2,b=N/2,E=P/2,O=A+1,z=I+1;let X=0,G=0;const $=new F;for(let ce=0;ce<z;ce++){const me=ce*T-b;for(let Ae=0;Ae<O;Ae++){const ke=Ae*v-C;$[y]=ke*_,$[m]=me*S,$[d]=E,c.push($.x,$.y,$.z),$[y]=0,$[m]=0,$[d]=P>0?1:-1,h.push($.x,$.y,$.z),u.push(Ae/A),u.push(1-ce/I),X+=1}}for(let ce=0;ce<I;ce++)for(let me=0;me<A;me++){const Ae=f+me+O*ce,ke=f+me+O*(ce+1),Y=f+(me+1)+O*(ce+1),oe=f+(me+1)+O*ce;l.push(Ae,ke,oe),l.push(ke,Y,oe),G+=6}a.addGroup(p,G,M),p+=G,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ms(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Gt(n){const e={};for(let t=0;t<n.length;t++){const i=ms(n[t]);for(const s in i)e[s]=i[s]}return e}function Of(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Oh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const kf={clone:ms,merge:Gt};var Bf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bn extends tr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bf,this.fragmentShader=Hf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=Of(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class kh extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=zn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Jn=new F,$l=new xe,ql=new xe;class nn extends kh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Hs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z)}getViewSize(e,t){return this.getViewBounds(e,$l,ql),t.subVectors(ql,$l)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Hs*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ji=-90,Ki=1;class Vf extends Nt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new nn(ji,Ki,e,t);s.layers=this.layers,this.add(s);const r=new nn(ji,Ki,e,t);r.layers=this.layers,this.add(r);const o=new nn(ji,Ki,e,t);o.layers=this.layers,this.add(o);const a=new nn(ji,Ki,e,t);a.layers=this.layers,this.add(a);const l=new nn(ji,Ki,e,t);l.layers=this.layers,this.add(l);const c=new nn(ji,Ki,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===zn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Bh extends Bt{constructor(e,t,i,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:us,super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Gf extends Ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Bh(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:gn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hn(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$t,blending:ri});r.uniforms.tEquirect.value=t;const o=new ht(s,r),a=t.minFilter;return t.minFilter===Pi&&(t.minFilter=gn),new Vf(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}const Po=new F,Wf=new F,$f=new et;class yi{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Po.subVectors(i,t).cross(Wf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Po),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||$f.getNormalMatrix(e),s=this.coplanarPoint(Po).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gi=new tl,br=new F;class il{constructor(e=new yi,t=new yi,i=new yi,s=new yi,r=new yi,o=new yi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=zn){const i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],y=s[10],m=s[11],d=s[12],_=s[13],S=s[14],x=s[15];if(i[0].setComponents(l-r,f-c,m-p,x-d).normalize(),i[1].setComponents(l+r,f+c,m+p,x+d).normalize(),i[2].setComponents(l+o,f+h,m+g,x+_).normalize(),i[3].setComponents(l-o,f-h,m-g,x-_).normalize(),i[4].setComponents(l-a,f-u,m-y,x-S).normalize(),t===zn)i[5].setComponents(l+a,f+u,m+y,x+S).normalize();else if(t===Xr)i[5].setComponents(a,u,y,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(e){return gi.center.set(0,0,0),gi.radius=.7071067811865476,gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(br.x=s.normal.x>0?e.max.x:e.min.x,br.y=s.normal.y>0?e.max.y:e.min.y,br.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(br)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Hh(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function qf(n){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){const g=u[f],y=u[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,u[f]=y)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){const y=u[p];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class hi extends qt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,p=[],g=[],y=[],m=[];for(let d=0;d<h;d++){const _=d*f-o;for(let S=0;S<c;S++){const x=S*u-r;g.push(x,-_,0),y.push(0,0,1),m.push(S/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<a;_++){const S=_+c*d,x=_+c*(d+1),N=_+1+c*(d+1),P=_+1+c*d;p.push(S,x,P),p.push(x,N,P)}this.setIndex(p),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(y,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hi(e.width,e.height,e.widthSegments,e.heightSegments)}}var Xf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yf=`#ifdef USE_ALPHAHASH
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
#endif`,jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qf=`#ifdef USE_AOMAP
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
#endif`,ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tp=`#ifdef USE_BATCHING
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
#endif`,np=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ip=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,op=`#ifdef USE_IRIDESCENCE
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
#endif`,ap=`#ifdef USE_BUMPMAP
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
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gp=`#define PI 3.141592653589793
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
} // validated`,vp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_p=`vec3 transformedNormal = objectNormal;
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
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ep=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wp=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ip=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Up=`#ifdef USE_GRADIENTMAP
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
}`,Np=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Op=`uniform bool receiveShadow;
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
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,Bp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wp=`PhysicalMaterial material;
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
#endif`,$p=`struct PhysicalMaterial {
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
}`,qp=`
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
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nm=`#if defined( USE_POINTS_UV )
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
#endif`,im=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,om=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lm=`#ifdef USE_MORPHTARGETS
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
#endif`,cm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,um=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mm=`#ifdef USE_NORMALMAP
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
#endif`,gm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Am=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lm=`float getShadowMask() {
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
}`,Im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dm=`#ifdef USE_SKINNING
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
#endif`,Um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nm=`#ifdef USE_SKINNING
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
#endif`,Fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Om=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,Hm=`#ifdef USE_TRANSMISSION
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xm=`uniform sampler2D t2D;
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`#include <common>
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
}`,Qm=`#if DEPTH_PACKING == 3200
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
}`,e0=`#define DISTANCE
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
}`,t0=`#define DISTANCE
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
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s0=`uniform float scale;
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
}`,r0=`uniform vec3 diffuse;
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
}`,o0=`#include <common>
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
}`,a0=`uniform vec3 diffuse;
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
}`,l0=`#define LAMBERT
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
}`,c0=`#define LAMBERT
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
}`,h0=`#define MATCAP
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
}`,u0=`#define MATCAP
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
}`,d0=`#define NORMAL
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
}`,f0=`#define NORMAL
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
}`,p0=`#define PHONG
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
}`,m0=`#define PHONG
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
}`,g0=`#define STANDARD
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
}`,v0=`#define STANDARD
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
}`,_0=`#define TOON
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
}`,x0=`#define TOON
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
}`,y0=`uniform float size;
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
}`,M0=`uniform vec3 diffuse;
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
}`,S0=`#include <common>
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
}`,b0=`uniform vec3 color;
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
}`,E0=`uniform float rotation;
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
}`,w0=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Xf,alphahash_pars_fragment:Yf,alphamap_fragment:jf,alphamap_pars_fragment:Kf,alphatest_fragment:Zf,alphatest_pars_fragment:Jf,aomap_fragment:Qf,aomap_pars_fragment:ep,batching_pars_vertex:tp,batching_vertex:np,begin_vertex:ip,beginnormal_vertex:sp,bsdfs:rp,iridescence_fragment:op,bumpmap_pars_fragment:ap,clipping_planes_fragment:lp,clipping_planes_pars_fragment:cp,clipping_planes_pars_vertex:hp,clipping_planes_vertex:up,color_fragment:dp,color_pars_fragment:fp,color_pars_vertex:pp,color_vertex:mp,common:gp,cube_uv_reflection_fragment:vp,defaultnormal_vertex:_p,displacementmap_pars_vertex:xp,displacementmap_vertex:yp,emissivemap_fragment:Mp,emissivemap_pars_fragment:Sp,colorspace_fragment:bp,colorspace_pars_fragment:Ep,envmap_fragment:wp,envmap_common_pars_fragment:Tp,envmap_pars_fragment:Ap,envmap_pars_vertex:Cp,envmap_physical_pars_fragment:kp,envmap_vertex:Rp,fog_vertex:Pp,fog_pars_vertex:Lp,fog_fragment:Ip,fog_pars_fragment:Dp,gradientmap_pars_fragment:Up,lightmap_pars_fragment:Np,lights_lambert_fragment:Fp,lights_lambert_pars_fragment:zp,lights_pars_begin:Op,lights_toon_fragment:Bp,lights_toon_pars_fragment:Hp,lights_phong_fragment:Vp,lights_phong_pars_fragment:Gp,lights_physical_fragment:Wp,lights_physical_pars_fragment:$p,lights_fragment_begin:qp,lights_fragment_maps:Xp,lights_fragment_end:Yp,logdepthbuf_fragment:jp,logdepthbuf_pars_fragment:Kp,logdepthbuf_pars_vertex:Zp,logdepthbuf_vertex:Jp,map_fragment:Qp,map_pars_fragment:em,map_particle_fragment:tm,map_particle_pars_fragment:nm,metalnessmap_fragment:im,metalnessmap_pars_fragment:sm,morphinstance_vertex:rm,morphcolor_vertex:om,morphnormal_vertex:am,morphtarget_pars_vertex:lm,morphtarget_vertex:cm,normal_fragment_begin:hm,normal_fragment_maps:um,normal_pars_fragment:dm,normal_pars_vertex:fm,normal_vertex:pm,normalmap_pars_fragment:mm,clearcoat_normal_fragment_begin:gm,clearcoat_normal_fragment_maps:vm,clearcoat_pars_fragment:_m,iridescence_pars_fragment:xm,opaque_fragment:ym,packing:Mm,premultiplied_alpha_fragment:Sm,project_vertex:bm,dithering_fragment:Em,dithering_pars_fragment:wm,roughnessmap_fragment:Tm,roughnessmap_pars_fragment:Am,shadowmap_pars_fragment:Cm,shadowmap_pars_vertex:Rm,shadowmap_vertex:Pm,shadowmask_pars_fragment:Lm,skinbase_vertex:Im,skinning_pars_vertex:Dm,skinning_vertex:Um,skinnormal_vertex:Nm,specularmap_fragment:Fm,specularmap_pars_fragment:zm,tonemapping_fragment:Om,tonemapping_pars_fragment:km,transmission_fragment:Bm,transmission_pars_fragment:Hm,uv_pars_fragment:Vm,uv_pars_vertex:Gm,uv_vertex:Wm,worldpos_vertex:$m,background_vert:qm,background_frag:Xm,backgroundCube_vert:Ym,backgroundCube_frag:jm,cube_vert:Km,cube_frag:Zm,depth_vert:Jm,depth_frag:Qm,distanceRGBA_vert:e0,distanceRGBA_frag:t0,equirect_vert:n0,equirect_frag:i0,linedashed_vert:s0,linedashed_frag:r0,meshbasic_vert:o0,meshbasic_frag:a0,meshlambert_vert:l0,meshlambert_frag:c0,meshmatcap_vert:h0,meshmatcap_frag:u0,meshnormal_vert:d0,meshnormal_frag:f0,meshphong_vert:p0,meshphong_frag:m0,meshphysical_vert:g0,meshphysical_frag:v0,meshtoon_vert:_0,meshtoon_frag:x0,points_vert:y0,points_frag:M0,shadow_vert:S0,shadow_frag:b0,sprite_vert:E0,sprite_frag:w0},Ce={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Sn={basic:{uniforms:Gt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Gt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new tt(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Gt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Gt([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Gt([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new tt(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Gt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Gt([Ce.points,Ce.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Gt([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Gt([Ce.common,Ce.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Gt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Gt([Ce.sprite,Ce.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:Gt([Ce.common,Ce.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:Gt([Ce.lights,Ce.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Sn.physical={uniforms:Gt([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};const Er={r:0,b:0,g:0},vi=new En,T0=new xt;function A0(n,e,t,i,s,r,o){const a=new tt(0);let l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(_){let S=_.isScene===!0?_.background:null;return S&&S.isTexture&&(S=(_.backgroundBlurriness>0?t:e).get(S)),S}function y(_){let S=!1;const x=g(_);x===null?d(a,l):x&&x.isColor&&(d(x,1),S=!0);const N=n.xr.getEnvironmentBlendMode();N==="additive"?i.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,S){const x=g(S);x&&(x.isCubeTexture||x.mapping===to)?(h===void 0&&(h=new ht(new Hn(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:ms(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,P,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),vi.copy(S.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(T0.makeRotationFromEuler(vi)),h.material.toneMapped=at.getTransfer(x.colorSpace)!==ft,(u!==x||f!==x.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,p=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ht(new hi(2,2),new Bn({name:"BackgroundMaterial",uniforms:ms(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=at.getTransfer(x.colorSpace)!==ft,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,p=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function d(_,S){_.getRGB(Er,Oh(n)),i.buffers.color.setClear(Er.r,Er.g,Er.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(_,S=1){a.set(_),l=S,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,d(a,l)},render:y,addToRenderList:m}}function C0(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(v,T,C,b,E){let O=!1;const z=u(b,C,T);r!==z&&(r=z,c(r.object)),O=p(v,b,C,E),O&&g(v,b,C,E),E!==null&&e.update(E,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,x(v,T,C,b),E!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(E).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function u(v,T,C){const b=C.wireframe===!0;let E=i[v.id];E===void 0&&(E={},i[v.id]=E);let O=E[T.id];O===void 0&&(O={},E[T.id]=O);let z=O[b];return z===void 0&&(z=f(l()),O[b]=z),z}function f(v){const T=[],C=[],b=[];for(let E=0;E<t;E++)T[E]=0,C[E]=0,b[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:C,attributeDivisors:b,object:v,attributes:{},index:null}}function p(v,T,C,b){const E=r.attributes,O=T.attributes;let z=0;const X=C.getAttributes();for(const G in X)if(X[G].location>=0){const ce=E[G];let me=O[G];if(me===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(me=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(me=v.instanceColor)),ce===void 0||ce.attribute!==me||me&&ce.data!==me.data)return!0;z++}return r.attributesNum!==z||r.index!==b}function g(v,T,C,b){const E={},O=T.attributes;let z=0;const X=C.getAttributes();for(const G in X)if(X[G].location>=0){let ce=O[G];ce===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(ce=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(ce=v.instanceColor));const me={};me.attribute=ce,ce&&ce.data&&(me.data=ce.data),E[G]=me,z++}r.attributes=E,r.attributesNum=z,r.index=b}function y(){const v=r.newAttributes;for(let T=0,C=v.length;T<C;T++)v[T]=0}function m(v){d(v,0)}function d(v,T){const C=r.newAttributes,b=r.enabledAttributes,E=r.attributeDivisors;C[v]=1,b[v]===0&&(n.enableVertexAttribArray(v),b[v]=1),E[v]!==T&&(n.vertexAttribDivisor(v,T),E[v]=T)}function _(){const v=r.newAttributes,T=r.enabledAttributes;for(let C=0,b=T.length;C<b;C++)T[C]!==v[C]&&(n.disableVertexAttribArray(C),T[C]=0)}function S(v,T,C,b,E,O,z){z===!0?n.vertexAttribIPointer(v,T,C,E,O):n.vertexAttribPointer(v,T,C,b,E,O)}function x(v,T,C,b){y();const E=b.attributes,O=C.getAttributes(),z=T.defaultAttributeValues;for(const X in O){const G=O[X];if(G.location>=0){let $=E[X];if($===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&($=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&($=v.instanceColor)),$!==void 0){const ce=$.normalized,me=$.itemSize,Ae=e.get($);if(Ae===void 0)continue;const ke=Ae.buffer,Y=Ae.type,oe=Ae.bytesPerElement,ge=Y===n.INT||Y===n.UNSIGNED_INT||$.gpuType===Ya;if($.isInterleavedBufferAttribute){const he=$.data,be=he.stride,re=$.offset;if(he.isInstancedInterleavedBuffer){for(let we=0;we<G.locationSize;we++)d(G.location+we,he.meshPerAttribute);v.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let we=0;we<G.locationSize;we++)m(G.location+we);n.bindBuffer(n.ARRAY_BUFFER,ke);for(let we=0;we<G.locationSize;we++)S(G.location+we,me/G.locationSize,Y,ce,be*oe,(re+me/G.locationSize*we)*oe,ge)}else{if($.isInstancedBufferAttribute){for(let he=0;he<G.locationSize;he++)d(G.location+he,$.meshPerAttribute);v.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let he=0;he<G.locationSize;he++)m(G.location+he);n.bindBuffer(n.ARRAY_BUFFER,ke);for(let he=0;he<G.locationSize;he++)S(G.location+he,me/G.locationSize,Y,ce,me*oe,me/G.locationSize*he*oe,ge)}}else if(z!==void 0){const ce=z[X];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(G.location,ce);break;case 3:n.vertexAttrib3fv(G.location,ce);break;case 4:n.vertexAttrib4fv(G.location,ce);break;default:n.vertexAttrib1fv(G.location,ce)}}}}_()}function N(){I();for(const v in i){const T=i[v];for(const C in T){const b=T[C];for(const E in b)h(b[E].object),delete b[E];delete T[C]}delete i[v]}}function P(v){if(i[v.id]===void 0)return;const T=i[v.id];for(const C in T){const b=T[C];for(const E in b)h(b[E].object),delete b[E];delete T[C]}delete i[v.id]}function A(v){for(const T in i){const C=i[T];if(C[v.id]===void 0)continue;const b=C[v.id];for(const E in b)h(b[E].object),delete b[E];delete C[v.id]}}function I(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:N,releaseStatesOfGeometry:P,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function R0(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,i,1)}function l(c,h,u,f){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*f[y];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function P0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==vn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const I=A===er&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==kn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Fn&&!I)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),N=g>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:N,maxSamples:P}}function L0(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new yi,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){const g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const _=r?0:i,S=_*4;let x=d.clippingState||null;l.value=x,x=h(g,f,S,p);for(let N=0;N!==S;++N)x[N]=t[N];d.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,p,g){const y=u!==null?u.length:0;let m=null;if(y!==0){if(m=l.value,g!==!0||m===null){const d=p+y*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let S=0,x=p;S!==y;++S,x+=4)o.copy(u[S]).applyMatrix4(_,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function I0(n){let e=new WeakMap;function t(o,a){return a===ca?o.mapping=us:a===ha&&(o.mapping=ds),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===ca||a===ha)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Gf(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}class sl extends kh{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ss=4,Xl=[.125,.215,.35,.446,.526,.582],Ti=20,Lo=new sl,Yl=new tt;let Io=null,Do=0,Uo=0,No=!1;const Mi=(1+Math.sqrt(5))/2,Zi=1/Mi,jl=[new F(-Mi,Zi,0),new F(Mi,Zi,0),new F(-Zi,0,Mi),new F(Zi,0,Mi),new F(0,Mi,-Zi),new F(0,Mi,Zi),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class Oa{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Io=this._renderer.getRenderTarget(),Do=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel(),No=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Io,Do,Uo),this._renderer.xr.enabled=No,e.scissorTest=!1,wr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===us||e.mapping===ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Io=this._renderer.getRenderTarget(),Do=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel(),No=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:er,format:vn,colorSpace:vs,depthBuffer:!1},s=Kl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kl(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=D0(r)),this._blurMaterial=U0(r,e,t)}return s}_compileMaterial(e){const t=new ht(this._lodPlanes[0],e);this._renderer.compile(t,Lo)}_sceneToCubeUV(e,t,i,s){const a=new nn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Yl),h.toneMapping=oi,h.autoClear=!1;const p=new Ni({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1}),g=new ht(new Hn,p);let y=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,y=!0):(p.color.copy(Yl),y=!0);for(let d=0;d<6;d++){const _=d%3;_===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):_===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));const S=this._cubeSize;wr(s,_*S,d>2?S:0,S,S),h.setRenderTarget(s),y&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===us||e.mapping===ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ht(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;wr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Lo)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=jl[(s-r-1)%jl.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ht(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ti-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):Ti;m>Ti&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ti}`);const d=[];let _=0;for(let A=0;A<Ti;++A){const I=A/y,M=Math.exp(-I*I/2);d.push(M),A===0?_+=M:A<m&&(_+=2*M)}for(let A=0;A<d.length;A++)d[A]=d[A]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-i;const x=this._sizeLods[s],N=3*x*(s>S-ss?s-S+ss:0),P=4*(this._cubeSize-x);wr(t,N,P,3*x,2*x),l.setRenderTarget(t),l.render(u,Lo)}}function D0(n){const e=[],t=[],i=[];let s=n;const r=n-ss+1+Xl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>n-ss?l=Xl[o-n+ss-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,y=3,m=2,d=1,_=new Float32Array(y*g*p),S=new Float32Array(m*g*p),x=new Float32Array(d*g*p);for(let P=0;P<p;P++){const A=P%3*2/3-1,I=P>2?0:-1,M=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];_.set(M,y*g*P),S.set(f,m*g*P);const v=[P,P,P,P,P,P];x.set(v,d*g*P)}const N=new qt;N.setAttribute("position",new _n(_,y)),N.setAttribute("uv",new _n(S,m)),N.setAttribute("faceIndex",new _n(x,d)),e.push(N),s>ss&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Kl(n,e,t){const i=new Ii(n,e,t);return i.texture.mapping=to,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function U0(n,e,t){const i=new Float32Array(Ti),s=new F(0,1,0);return new Bn({name:"SphericalGaussianBlur",defines:{n:Ti,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rl(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Zl(){return new Bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rl(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Jl(){return new Bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function rl(){return`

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
	`}function N0(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===ca||l===ha,h=l===us||l===ds;if(c||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Oa(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Oa(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function F0(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&zs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function z0(n,e,t,i){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const y=f.morphAttributes[g];for(let m=0,d=y.length;m<d;m++)e.remove(y[m])}f.removeEventListener("dispose",o),delete s[f.id];const p=r.get(f);p&&(e.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){const f=u.attributes;for(const g in f)e.update(f[g],n.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const y=p[g];for(let m=0,d=y.length;m<d;m++)e.update(y[m],n.ARRAY_BUFFER)}}function c(u){const f=[],p=u.index,g=u.attributes.position;let y=0;if(p!==null){const _=p.array;y=p.version;for(let S=0,x=_.length;S<x;S+=3){const N=_[S+0],P=_[S+1],A=_[S+2];f.push(N,P,P,A,A,N)}}else if(g!==void 0){const _=g.array;y=g.version;for(let S=0,x=_.length/3-1;S<x;S+=3){const N=S+0,P=S+1,A=S+2;f.push(N,P,P,A,A,N)}}else return;const m=new(Lh(f)?zh:Fh)(f,1);m.version=y;const d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){const f=r.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function O0(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*o),t.update(p,i,1)}function c(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,f*o,g),t.update(p,i,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,i,1)}function u(f,p,g,y){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],y[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,y,0,g);let d=0;for(let _=0;_<g;_++)d+=p[_]*y[_];t.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function k0(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function B0(n,e,t){const i=new WeakMap,s=new ut;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let M=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let S=0;p===!0&&(S=1),g===!0&&(S=2),y===!0&&(S=3);let x=a.attributes.position.count*S,N=1;x>e.maxTextureSize&&(N=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const P=new Float32Array(x*N*4*u),A=new Dh(P,x,N,u);A.type=Fn,A.needsUpdate=!0;const I=S*4;for(let v=0;v<u;v++){const T=m[v],C=d[v],b=_[v],E=x*N*4*v;for(let O=0;O<T.count;O++){const z=O*I;p===!0&&(s.fromBufferAttribute(T,O),P[E+z+0]=s.x,P[E+z+1]=s.y,P[E+z+2]=s.z,P[E+z+3]=0),g===!0&&(s.fromBufferAttribute(C,O),P[E+z+4]=s.x,P[E+z+5]=s.y,P[E+z+6]=s.z,P[E+z+7]=0),y===!0&&(s.fromBufferAttribute(b,O),P[E+z+8]=s.x,P[E+z+9]=s.y,P[E+z+10]=s.z,P[E+z+11]=b.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new xe(x,N)},i.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];const g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function H0(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class Vh extends Bt{constructor(e,t,i,s,r,o,a,l,c,h=as){if(h!==as&&h!==ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===as&&(i=Li),i===void 0&&h===ps&&(i=fs),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:sn,this.minFilter=l!==void 0?l:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Gh=new Bt,Ql=new Vh(1,1),Wh=new Dh,$h=new Af,qh=new Bh,ec=[],tc=[],nc=new Float32Array(16),ic=new Float32Array(9),sc=new Float32Array(4);function xs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=ec[s];if(r===void 0&&(r=new Float32Array(s),ec[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Pt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Lt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function io(n,e){let t=tc[e];t===void 0&&(t=new Int32Array(e),tc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function V0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function G0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2fv(this.addr,e),Lt(t,e)}}function W0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;n.uniform3fv(this.addr,e),Lt(t,e)}}function $0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4fv(this.addr,e),Lt(t,e)}}function q0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,i))return;sc.set(i),n.uniformMatrix2fv(this.addr,!1,sc),Lt(t,i)}}function X0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,i))return;ic.set(i),n.uniformMatrix3fv(this.addr,!1,ic),Lt(t,i)}}function Y0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,i))return;nc.set(i),n.uniformMatrix4fv(this.addr,!1,nc),Lt(t,i)}}function j0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function K0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2iv(this.addr,e),Lt(t,e)}}function Z0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;n.uniform3iv(this.addr,e),Lt(t,e)}}function J0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4iv(this.addr,e),Lt(t,e)}}function Q0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function eg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2uiv(this.addr,e),Lt(t,e)}}function tg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;n.uniform3uiv(this.addr,e),Lt(t,e)}}function ng(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4uiv(this.addr,e),Lt(t,e)}}function ig(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Ql.compareFunction=Ph,r=Ql):r=Gh,t.setTexture2D(e||r,s)}function sg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||$h,s)}function rg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||qh,s)}function og(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Wh,s)}function ag(n){switch(n){case 5126:return V0;case 35664:return G0;case 35665:return W0;case 35666:return $0;case 35674:return q0;case 35675:return X0;case 35676:return Y0;case 5124:case 35670:return j0;case 35667:case 35671:return K0;case 35668:case 35672:return Z0;case 35669:case 35673:return J0;case 5125:return Q0;case 36294:return eg;case 36295:return tg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return og}}function lg(n,e){n.uniform1fv(this.addr,e)}function cg(n,e){const t=xs(e,this.size,2);n.uniform2fv(this.addr,t)}function hg(n,e){const t=xs(e,this.size,3);n.uniform3fv(this.addr,t)}function ug(n,e){const t=xs(e,this.size,4);n.uniform4fv(this.addr,t)}function dg(n,e){const t=xs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function fg(n,e){const t=xs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function pg(n,e){const t=xs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function mg(n,e){n.uniform1iv(this.addr,e)}function gg(n,e){n.uniform2iv(this.addr,e)}function vg(n,e){n.uniform3iv(this.addr,e)}function _g(n,e){n.uniform4iv(this.addr,e)}function xg(n,e){n.uniform1uiv(this.addr,e)}function yg(n,e){n.uniform2uiv(this.addr,e)}function Mg(n,e){n.uniform3uiv(this.addr,e)}function Sg(n,e){n.uniform4uiv(this.addr,e)}function bg(n,e,t){const i=this.cache,s=e.length,r=io(t,s);Pt(i,r)||(n.uniform1iv(this.addr,r),Lt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Gh,r[o])}function Eg(n,e,t){const i=this.cache,s=e.length,r=io(t,s);Pt(i,r)||(n.uniform1iv(this.addr,r),Lt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||$h,r[o])}function wg(n,e,t){const i=this.cache,s=e.length,r=io(t,s);Pt(i,r)||(n.uniform1iv(this.addr,r),Lt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||qh,r[o])}function Tg(n,e,t){const i=this.cache,s=e.length,r=io(t,s);Pt(i,r)||(n.uniform1iv(this.addr,r),Lt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Wh,r[o])}function Ag(n){switch(n){case 5126:return lg;case 35664:return cg;case 35665:return hg;case 35666:return ug;case 35674:return dg;case 35675:return fg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return vg;case 35669:case 35673:return _g;case 5125:return xg;case 36294:return yg;case 36295:return Mg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Tg}}class Cg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ag(t.type)}}class Rg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ag(t.type)}}class Pg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const Fo=/(\w+)(\])?(\[|\.)?/g;function rc(n,e){n.seq.push(e),n.map[e.id]=e}function Lg(n,e,t){const i=n.name,s=i.length;for(Fo.lastIndex=0;;){const r=Fo.exec(i),o=Fo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){rc(t,c===void 0?new Cg(a,n,e):new Rg(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Pg(a),rc(t,u)),t=u}}}class zr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Lg(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function oc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Ig=37297;let Dg=0;function Ug(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const ac=new et;function Ng(n){at._getMatrix(ac,at.workingColorSpace,n);const e=`mat3( ${ac.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(n)){case no:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function lc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Ug(n.getShaderSource(e),o)}else return s}function Fg(n,e){const t=Ng(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function zg(n,e){let t;switch(e){case Od:t="Linear";break;case kd:t="Reinhard";break;case Bd:t="Cineon";break;case Hd:t="ACESFilmic";break;case Gd:t="AgX";break;case vh:t="Neutral";break;case Vd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Tr=new F;function Og(){at.getLuminanceCoefficients(Tr);const n=Tr.x.toFixed(4),e=Tr.y.toFixed(4),t=Tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Os).join(`
`)}function Bg(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Hg(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Os(n){return n!==""}function cc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ka(n){return n.replace(Vg,Wg)}const Gg=new Map;function Wg(n,e){let t=it[e];if(t===void 0){const i=Gg.get(e);if(i!==void 0)t=it[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ka(t)}const $g=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uc(n){return n.replace($g,qg)}function qg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dc(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Xg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Xa?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===vd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Dn&&(e="SHADOWMAP_TYPE_VSM"),e}function Yg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case us:case ds:e="ENVMAP_TYPE_CUBE";break;case to:e="ENVMAP_TYPE_CUBE_UV";break}return e}function jg(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ds:e="ENVMAP_MODE_REFRACTION";break}return e}function Kg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case gh:e="ENVMAP_BLENDING_MULTIPLY";break;case Fd:e="ENVMAP_BLENDING_MIX";break;case zd:e="ENVMAP_BLENDING_ADD";break}return e}function Zg(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Jg(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Xg(t),c=Yg(t),h=jg(t),u=Kg(t),f=Zg(t),p=kg(t),g=Bg(r),y=s.createProgram();let m,d,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Os).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Os).join(`
`),d.length>0&&(d+=`
`)):(m=[dc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Os).join(`
`),d=[dc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?it.tonemapping_pars_fragment:"",t.toneMapping!==oi?zg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,Fg("linearToOutputTexel",t.outputColorSpace),Og(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Os).join(`
`)),o=ka(o),o=cc(o,t),o=hc(o,t),a=ka(a),a=cc(a,t),a=hc(a,t),o=uc(o),a=uc(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const S=_+m+o,x=_+d+a,N=oc(s,s.VERTEX_SHADER,S),P=oc(s,s.FRAGMENT_SHADER,x);s.attachShader(y,N),s.attachShader(y,P),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(T){if(n.debug.checkShaderErrors){const C=s.getProgramInfoLog(y).trim(),b=s.getShaderInfoLog(N).trim(),E=s.getShaderInfoLog(P).trim();let O=!0,z=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,N,P);else{const X=lc(s,N,"vertex"),G=lc(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+C+`
`+X+`
`+G)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):(b===""||E==="")&&(z=!1);z&&(T.diagnostics={runnable:O,programLog:C,vertexShader:{log:b,prefix:m},fragmentShader:{log:E,prefix:d}})}s.deleteShader(N),s.deleteShader(P),I=new zr(s,y),M=Hg(s,y)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(y,Ig)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Dg++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=N,this.fragmentShader=P,this}let Qg=0;class ev{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new tv(e),t.set(e,i)),i}}class tv{constructor(e){this.id=Qg++,this.code=e,this.usedTimes=0}}function nv(n,e,t,i,s,r,o){const a=new nl,l=new ev,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,v,T,C,b){const E=C.fog,O=b.geometry,z=M.isMeshStandardMaterial?C.environment:null,X=(M.isMeshStandardMaterial?t:e).get(M.envMap||z),G=X&&X.mapping===to?X.image.height:null,$=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));const ce=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,me=ce!==void 0?ce.length:0;let Ae=0;O.morphAttributes.position!==void 0&&(Ae=1),O.morphAttributes.normal!==void 0&&(Ae=2),O.morphAttributes.color!==void 0&&(Ae=3);let ke,Y,oe,ge;if($){const ot=Sn[$];ke=ot.vertexShader,Y=ot.fragmentShader}else ke=M.vertexShader,Y=M.fragmentShader,l.update(M),oe=l.getVertexShaderID(M),ge=l.getFragmentShaderID(M);const he=n.getRenderTarget(),be=n.state.buffers.depth.getReversed(),re=b.isInstancedMesh===!0,we=b.isBatchedMesh===!0,Ye=!!M.map,ne=!!M.matcap,ae=!!X,U=!!M.aoMap,Oe=!!M.lightMap,fe=!!M.bumpMap,De=!!M.normalMap,Ee=!!M.displacementMap,qe=!!M.emissiveMap,Ue=!!M.metalnessMap,D=!!M.roughnessMap,w=M.anisotropy>0,q=M.clearcoat>0,ie=M.dispersion>0,te=M.iridescence>0,Q=M.sheen>0,Se=M.transmission>0,Me=w&&!!M.anisotropyMap,pe=q&&!!M.clearcoatMap,Qe=q&&!!M.clearcoatNormalMap,de=q&&!!M.clearcoatRoughnessMap,Fe=te&&!!M.iridescenceMap,We=te&&!!M.iridescenceThicknessMap,Xe=Q&&!!M.sheenColorMap,ze=Q&&!!M.sheenRoughnessMap,Ze=!!M.specularMap,$e=!!M.specularColorMap,lt=!!M.specularIntensityMap,k=Se&&!!M.transmissionMap,Re=Se&&!!M.thicknessMap,ee=!!M.gradientMap,le=!!M.alphaMap,Le=M.alphaTest>0,Pe=!!M.alphaHash,je=!!M.extensions;let vt=oi;M.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(vt=n.toneMapping);const wt={shaderID:$,shaderType:M.type,shaderName:M.name,vertexShader:ke,fragmentShader:Y,defines:M.defines,customVertexShaderID:oe,customFragmentShaderID:ge,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:we,batchingColor:we&&b._colorsTexture!==null,instancing:re,instancingColor:re&&b.instanceColor!==null,instancingMorph:re&&b.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:he===null?n.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:vs,alphaToCoverage:!!M.alphaToCoverage,map:Ye,matcap:ne,envMap:ae,envMapMode:ae&&X.mapping,envMapCubeUVHeight:G,aoMap:U,lightMap:Oe,bumpMap:fe,normalMap:De,displacementMap:f&&Ee,emissiveMap:qe,normalMapObjectSpace:De&&M.normalMapType===Xd,normalMapTangentSpace:De&&M.normalMapType===Rh,metalnessMap:Ue,roughnessMap:D,anisotropy:w,anisotropyMap:Me,clearcoat:q,clearcoatMap:pe,clearcoatNormalMap:Qe,clearcoatRoughnessMap:de,dispersion:ie,iridescence:te,iridescenceMap:Fe,iridescenceThicknessMap:We,sheen:Q,sheenColorMap:Xe,sheenRoughnessMap:ze,specularMap:Ze,specularColorMap:$e,specularIntensityMap:lt,transmission:Se,transmissionMap:k,thicknessMap:Re,gradientMap:ee,opaque:M.transparent===!1&&M.blending===os&&M.alphaToCoverage===!1,alphaMap:le,alphaTest:Le,alphaHash:Pe,combine:M.combine,mapUv:Ye&&y(M.map.channel),aoMapUv:U&&y(M.aoMap.channel),lightMapUv:Oe&&y(M.lightMap.channel),bumpMapUv:fe&&y(M.bumpMap.channel),normalMapUv:De&&y(M.normalMap.channel),displacementMapUv:Ee&&y(M.displacementMap.channel),emissiveMapUv:qe&&y(M.emissiveMap.channel),metalnessMapUv:Ue&&y(M.metalnessMap.channel),roughnessMapUv:D&&y(M.roughnessMap.channel),anisotropyMapUv:Me&&y(M.anisotropyMap.channel),clearcoatMapUv:pe&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:We&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:ze&&y(M.sheenRoughnessMap.channel),specularMapUv:Ze&&y(M.specularMap.channel),specularColorMapUv:$e&&y(M.specularColorMap.channel),specularIntensityMapUv:lt&&y(M.specularIntensityMap.channel),transmissionMapUv:k&&y(M.transmissionMap.channel),thicknessMapUv:Re&&y(M.thicknessMap.channel),alphaMapUv:le&&y(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(De||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!O.attributes.uv&&(Ye||le),fog:!!E,useFog:M.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:be,skinning:b.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Ae,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:vt,decodeVideoTexture:Ye&&M.map.isVideoTexture===!0&&at.getTransfer(M.map.colorSpace)===ft,decodeVideoTextureEmissive:qe&&M.emissiveMap.isVideoTexture===!0&&at.getTransfer(M.emissiveMap.colorSpace)===ft,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Kt,flipSided:M.side===$t,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:je&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&M.extensions.multiDraw===!0||we)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return wt.vertexUv1s=c.has(1),wt.vertexUv2s=c.has(2),wt.vertexUv3s=c.has(3),c.clear(),wt}function d(M){const v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(const T in M.defines)v.push(T),v.push(M.defines[T]);return M.isRawShaderMaterial===!1&&(_(v,M),S(v,M),v.push(n.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function _(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function S(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){const v=g[M.type];let T;if(v){const C=Sn[v];T=kf.clone(C.uniforms)}else T=M.uniforms;return T}function N(M,v){let T;for(let C=0,b=h.length;C<b;C++){const E=h[C];if(E.cacheKey===v){T=E,++T.usedTimes;break}}return T===void 0&&(T=new Jg(n,v,M,r),h.push(T)),T}function P(M){if(--M.usedTimes===0){const v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function A(M){l.remove(M)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:N,releaseProgram:P,releaseShaderCache:A,programs:h,dispose:I}}function iv(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function sv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function fc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function pc(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,p,g,y,m){let d=n[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},n[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=y,d.group=m),e++,d}function a(u,f,p,g,y,m){const d=o(u,f,p,g,y,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(u,f,p,g,y,m){const d=o(u,f,p,g,y,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||sv),i.length>1&&i.sort(f||fc),s.length>1&&s.sort(f||fc)}function h(){for(let u=e,f=n.length;u<f;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function rv(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new pc,n.set(i,[o])):s>=r.length?(o=new pc,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function ov(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new tt};break;case"SpotLight":t={position:new F,direction:new F,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function av(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let lv=0;function cv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function hv(n){const e=new ov,t=av(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const s=new F,r=new xt,o=new xt;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let p=0,g=0,y=0,m=0,d=0,_=0,S=0,x=0,N=0,P=0,A=0;c.sort(cv);for(let M=0,v=c.length;M<v;M++){const T=c[M],C=T.color,b=T.intensity,E=T.distance,O=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=C.r*b,u+=C.g*b,f+=C.b*b;else if(T.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(T.sh.coefficients[z],b);A++}else if(T.isDirectionalLight){const z=e.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const X=T.shadow,G=t.get(T);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,i.directionalShadow[p]=G,i.directionalShadowMap[p]=O,i.directionalShadowMatrix[p]=T.shadow.matrix,_++}i.directional[p]=z,p++}else if(T.isSpotLight){const z=e.get(T);z.position.setFromMatrixPosition(T.matrixWorld),z.color.copy(C).multiplyScalar(b),z.distance=E,z.coneCos=Math.cos(T.angle),z.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),z.decay=T.decay,i.spot[y]=z;const X=T.shadow;if(T.map&&(i.spotLightMap[N]=T.map,N++,X.updateMatrices(T),T.castShadow&&P++),i.spotLightMatrix[y]=X.matrix,T.castShadow){const G=t.get(T);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,i.spotShadow[y]=G,i.spotShadowMap[y]=O,x++}y++}else if(T.isRectAreaLight){const z=e.get(T);z.color.copy(C).multiplyScalar(b),z.halfWidth.set(T.width*.5,0,0),z.halfHeight.set(0,T.height*.5,0),i.rectArea[m]=z,m++}else if(T.isPointLight){const z=e.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),z.distance=T.distance,z.decay=T.decay,T.castShadow){const X=T.shadow,G=t.get(T);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,G.shadowCameraNear=X.camera.near,G.shadowCameraFar=X.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=T.shadow.matrix,S++}i.point[g]=z,g++}else if(T.isHemisphereLight){const z=e.get(T);z.skyColor.copy(T.color).multiplyScalar(b),z.groundColor.copy(T.groundColor).multiplyScalar(b),i.hemi[d]=z,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const I=i.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==y||I.rectAreaLength!==m||I.hemiLength!==d||I.numDirectionalShadows!==_||I.numPointShadows!==S||I.numSpotShadows!==x||I.numSpotMaps!==N||I.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=x+N-P,i.spotLightMap.length=N,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=A,I.directionalLength=p,I.pointLength=g,I.spotLength=y,I.rectAreaLength=m,I.hemiLength=d,I.numDirectionalShadows=_,I.numPointShadows=S,I.numSpotShadows=x,I.numSpotMaps=N,I.numLightProbes=A,i.version=lv++)}function l(c,h){let u=0,f=0,p=0,g=0,y=0;const m=h.matrixWorldInverse;for(let d=0,_=c.length;d<_;d++){const S=c[d];if(S.isDirectionalLight){const x=i.directional[u];x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(S.isSpotLight){const x=i.spot[p];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(S.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const x=i.point[f];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){const x=i.hemi[y];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:i}}function mc(n){const e=new hv(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function uv(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new mc(n),e.set(s,[a])):r>=o.length?(a=new mc(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}class dv extends tr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=$d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class fv extends tr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mv=`uniform sampler2D shadow_pass;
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
}`;function gv(n,e,t){let i=new il;const s=new xe,r=new xe,o=new ut,a=new dv({depthPacking:qd}),l=new fv,c={},h=t.maxTextureSize,u={[li]:$t,[$t]:li,[Kt]:Kt},f=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:pv,fragmentShader:mv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new qt;g.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new ht(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xa;let d=this.type;this.render=function(P,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;const M=n.getRenderTarget(),v=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),C=n.state;C.setBlending(ri),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const b=d!==Dn&&this.type===Dn,E=d===Dn&&this.type!==Dn;for(let O=0,z=P.length;O<z;O++){const X=P[O],G=X.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const $=G.getFrameExtents();if(s.multiply($),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,G.mapSize.y=r.y)),G.map===null||b===!0||E===!0){const me=this.type!==Dn?{minFilter:sn,magFilter:sn}:{};G.map!==null&&G.map.dispose(),G.map=new Ii(s.x,s.y,me),G.map.texture.name=X.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const ce=G.getViewportCount();for(let me=0;me<ce;me++){const Ae=G.getViewport(me);o.set(r.x*Ae.x,r.y*Ae.y,r.x*Ae.z,r.y*Ae.w),C.viewport(o),G.updateMatrices(X,me),i=G.getFrustum(),x(A,I,G.camera,X,this.type)}G.isPointLightShadow!==!0&&this.type===Dn&&_(G,I),G.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(M,v,T)};function _(P,A){const I=e.update(y);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Ii(s.x,s.y)),f.uniforms.shadow_pass.value=P.map.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(A,null,I,f,y,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(A,null,I,p,y,null)}function S(P,A,I,M){let v=null;const T=I.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(T!==void 0)v=T;else if(v=I.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const C=v.uuid,b=A.uuid;let E=c[C];E===void 0&&(E={},c[C]=E);let O=E[b];O===void 0&&(O=v.clone(),E[b]=O,A.addEventListener("dispose",N)),v=O}if(v.visible=A.visible,v.wireframe=A.wireframe,M===Dn?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:u[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,I.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const C=n.properties.get(v);C.light=I}return v}function x(P,A,I,M,v){if(P.visible===!1)return;if(P.layers.test(A.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&v===Dn)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,P.matrixWorld);const b=e.update(P),E=P.material;if(Array.isArray(E)){const O=b.groups;for(let z=0,X=O.length;z<X;z++){const G=O[z],$=E[G.materialIndex];if($&&$.visible){const ce=S(P,$,M,v);P.onBeforeShadow(n,P,A,I,b,ce,G),n.renderBufferDirect(I,null,b,ce,P,G),P.onAfterShadow(n,P,A,I,b,ce,G)}}}else if(E.visible){const O=S(P,E,M,v);P.onBeforeShadow(n,P,A,I,b,O,null),n.renderBufferDirect(I,null,b,O,P,null),P.onAfterShadow(n,P,A,I,b,O,null)}}const C=P.children;for(let b=0,E=C.length;b<E;b++)x(C[b],A,I,M,v)}function N(P){P.target.removeEventListener("dispose",N);for(const I in c){const M=c[I],v=P.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}const vv={[na]:ia,[sa]:aa,[ra]:la,[hs]:oa,[ia]:na,[aa]:sa,[la]:ra,[oa]:hs};function _v(n,e){function t(){let k=!1;const Re=new ut;let ee=null;const le=new ut(0,0,0,0);return{setMask:function(Le){ee!==Le&&!k&&(n.colorMask(Le,Le,Le,Le),ee=Le)},setLocked:function(Le){k=Le},setClear:function(Le,Pe,je,vt,wt){wt===!0&&(Le*=vt,Pe*=vt,je*=vt),Re.set(Le,Pe,je,vt),le.equals(Re)===!1&&(n.clearColor(Le,Pe,je,vt),le.copy(Re))},reset:function(){k=!1,ee=null,le.set(-1,0,0,0)}}}function i(){let k=!1,Re=!1,ee=null,le=null,Le=null;return{setReversed:function(Pe){if(Re!==Pe){const je=e.get("EXT_clip_control");Re?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT);const vt=Le;Le=null,this.setClear(vt)}Re=Pe},getReversed:function(){return Re},setTest:function(Pe){Pe?he(n.DEPTH_TEST):be(n.DEPTH_TEST)},setMask:function(Pe){ee!==Pe&&!k&&(n.depthMask(Pe),ee=Pe)},setFunc:function(Pe){if(Re&&(Pe=vv[Pe]),le!==Pe){switch(Pe){case na:n.depthFunc(n.NEVER);break;case ia:n.depthFunc(n.ALWAYS);break;case sa:n.depthFunc(n.LESS);break;case hs:n.depthFunc(n.LEQUAL);break;case ra:n.depthFunc(n.EQUAL);break;case oa:n.depthFunc(n.GEQUAL);break;case aa:n.depthFunc(n.GREATER);break;case la:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=Pe}},setLocked:function(Pe){k=Pe},setClear:function(Pe){Le!==Pe&&(Re&&(Pe=1-Pe),n.clearDepth(Pe),Le=Pe)},reset:function(){k=!1,ee=null,le=null,Le=null,Re=!1}}}function s(){let k=!1,Re=null,ee=null,le=null,Le=null,Pe=null,je=null,vt=null,wt=null;return{setTest:function(ot){k||(ot?he(n.STENCIL_TEST):be(n.STENCIL_TEST))},setMask:function(ot){Re!==ot&&!k&&(n.stencilMask(ot),Re=ot)},setFunc:function(ot,Zt,Xt){(ee!==ot||le!==Zt||Le!==Xt)&&(n.stencilFunc(ot,Zt,Xt),ee=ot,le=Zt,Le=Xt)},setOp:function(ot,Zt,Xt){(Pe!==ot||je!==Zt||vt!==Xt)&&(n.stencilOp(ot,Zt,Xt),Pe=ot,je=Zt,vt=Xt)},setLocked:function(ot){k=ot},setClear:function(ot){wt!==ot&&(n.clearStencil(ot),wt=ot)},reset:function(){k=!1,Re=null,ee=null,le=null,Le=null,Pe=null,je=null,vt=null,wt=null}}}const r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,p=[],g=null,y=!1,m=null,d=null,_=null,S=null,x=null,N=null,P=null,A=new tt(0,0,0),I=0,M=!1,v=null,T=null,C=null,b=null,E=null;const O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,X=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=X>=1):G.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=X>=2);let $=null,ce={};const me=n.getParameter(n.SCISSOR_BOX),Ae=n.getParameter(n.VIEWPORT),ke=new ut().fromArray(me),Y=new ut().fromArray(Ae);function oe(k,Re,ee,le){const Le=new Uint8Array(4),Pe=n.createTexture();n.bindTexture(k,Pe),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let je=0;je<ee;je++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(Re,0,n.RGBA,1,1,le,0,n.RGBA,n.UNSIGNED_BYTE,Le):n.texImage2D(Re+je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Le);return Pe}const ge={};ge[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),ge[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ge[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(n.DEPTH_TEST),o.setFunc(hs),fe(!1),De(xl),he(n.CULL_FACE),U(ri);function he(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function be(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function re(k,Re){return u[k]!==Re?(n.bindFramebuffer(k,Re),u[k]=Re,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Re),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Re),!0):!1}function we(k,Re){let ee=p,le=!1;if(k){ee=f.get(Re),ee===void 0&&(ee=[],f.set(Re,ee));const Le=k.textures;if(ee.length!==Le.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let Pe=0,je=Le.length;Pe<je;Pe++)ee[Pe]=n.COLOR_ATTACHMENT0+Pe;ee.length=Le.length,le=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,le=!0);le&&n.drawBuffers(ee)}function Ye(k){return g!==k?(n.useProgram(k),g=k,!0):!1}const ne={[wi]:n.FUNC_ADD,[xd]:n.FUNC_SUBTRACT,[yd]:n.FUNC_REVERSE_SUBTRACT};ne[Md]=n.MIN,ne[Sd]=n.MAX;const ae={[bd]:n.ZERO,[Ed]:n.ONE,[wd]:n.SRC_COLOR,[ea]:n.SRC_ALPHA,[Ld]:n.SRC_ALPHA_SATURATE,[Rd]:n.DST_COLOR,[Ad]:n.DST_ALPHA,[Td]:n.ONE_MINUS_SRC_COLOR,[ta]:n.ONE_MINUS_SRC_ALPHA,[Pd]:n.ONE_MINUS_DST_COLOR,[Cd]:n.ONE_MINUS_DST_ALPHA,[Id]:n.CONSTANT_COLOR,[Dd]:n.ONE_MINUS_CONSTANT_COLOR,[Ud]:n.CONSTANT_ALPHA,[Nd]:n.ONE_MINUS_CONSTANT_ALPHA};function U(k,Re,ee,le,Le,Pe,je,vt,wt,ot){if(k===ri){y===!0&&(be(n.BLEND),y=!1);return}if(y===!1&&(he(n.BLEND),y=!0),k!==_d){if(k!==m||ot!==M){if((d!==wi||x!==wi)&&(n.blendEquation(n.FUNC_ADD),d=wi,x=wi),ot)switch(k){case os:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yl:n.blendFunc(n.ONE,n.ONE);break;case Ml:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case os:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ml:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}_=null,S=null,N=null,P=null,A.set(0,0,0),I=0,m=k,M=ot}return}Le=Le||Re,Pe=Pe||ee,je=je||le,(Re!==d||Le!==x)&&(n.blendEquationSeparate(ne[Re],ne[Le]),d=Re,x=Le),(ee!==_||le!==S||Pe!==N||je!==P)&&(n.blendFuncSeparate(ae[ee],ae[le],ae[Pe],ae[je]),_=ee,S=le,N=Pe,P=je),(vt.equals(A)===!1||wt!==I)&&(n.blendColor(vt.r,vt.g,vt.b,wt),A.copy(vt),I=wt),m=k,M=!1}function Oe(k,Re){k.side===Kt?be(n.CULL_FACE):he(n.CULL_FACE);let ee=k.side===$t;Re&&(ee=!ee),fe(ee),k.blending===os&&k.transparent===!1?U(ri):U(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const le=k.stencilWrite;a.setTest(le),le&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),qe(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):be(n.SAMPLE_ALPHA_TO_COVERAGE)}function fe(k){v!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),v=k)}function De(k){k!==md?(he(n.CULL_FACE),k!==T&&(k===xl?n.cullFace(n.BACK):k===gd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):be(n.CULL_FACE),T=k}function Ee(k){k!==C&&(z&&n.lineWidth(k),C=k)}function qe(k,Re,ee){k?(he(n.POLYGON_OFFSET_FILL),(b!==Re||E!==ee)&&(n.polygonOffset(Re,ee),b=Re,E=ee)):be(n.POLYGON_OFFSET_FILL)}function Ue(k){k?he(n.SCISSOR_TEST):be(n.SCISSOR_TEST)}function D(k){k===void 0&&(k=n.TEXTURE0+O-1),$!==k&&(n.activeTexture(k),$=k)}function w(k,Re,ee){ee===void 0&&($===null?ee=n.TEXTURE0+O-1:ee=$);let le=ce[ee];le===void 0&&(le={type:void 0,texture:void 0},ce[ee]=le),(le.type!==k||le.texture!==Re)&&($!==ee&&(n.activeTexture(ee),$=ee),n.bindTexture(k,Re||ge[k]),le.type=k,le.texture=Re)}function q(){const k=ce[$];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ie(){try{n.compressedTexImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function te(){try{n.compressedTexImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{n.texSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Se(){try{n.texSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Me(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Qe(){try{n.texStorage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function de(){try{n.texStorage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Fe(){try{n.texImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function We(){try{n.texImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Xe(k){ke.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),ke.copy(k))}function ze(k){Y.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),Y.copy(k))}function Ze(k,Re){let ee=c.get(Re);ee===void 0&&(ee=new WeakMap,c.set(Re,ee));let le=ee.get(k);le===void 0&&(le=n.getUniformBlockIndex(Re,k.name),ee.set(k,le))}function $e(k,Re){const le=c.get(Re).get(k);l.get(Re)!==le&&(n.uniformBlockBinding(Re,le,k.__bindingPointIndex),l.set(Re,le))}function lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},$=null,ce={},u={},f=new WeakMap,p=[],g=null,y=!1,m=null,d=null,_=null,S=null,x=null,N=null,P=null,A=new tt(0,0,0),I=0,M=!1,v=null,T=null,C=null,b=null,E=null,ke.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:be,bindFramebuffer:re,drawBuffers:we,useProgram:Ye,setBlending:U,setMaterial:Oe,setFlipSided:fe,setCullFace:De,setLineWidth:Ee,setPolygonOffset:qe,setScissorTest:Ue,activeTexture:D,bindTexture:w,unbindTexture:q,compressedTexImage2D:ie,compressedTexImage3D:te,texImage2D:Fe,texImage3D:We,updateUBOMapping:Ze,uniformBlockBinding:$e,texStorage2D:Qe,texStorage3D:de,texSubImage2D:Q,texSubImage3D:Se,compressedTexSubImage2D:Me,compressedTexSubImage3D:pe,scissor:Xe,viewport:ze,reset:lt}}function gc(n,e,t,i){const s=xv(i);switch(t){case Sh:return n*e;case Eh:return n*e;case wh:return n*e*2;case Th:return n*e/s.components*s.byteLength;case Za:return n*e/s.components*s.byteLength;case Ah:return n*e*2/s.components*s.byteLength;case Ja:return n*e*2/s.components*s.byteLength;case bh:return n*e*3/s.components*s.byteLength;case vn:return n*e*4/s.components*s.byteLength;case Qa:return n*e*4/s.components*s.byteLength;case Ir:case Dr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ur:case Nr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fa:case ma:return Math.max(n,16)*Math.max(e,8)/4;case da:case pa:return Math.max(n,8)*Math.max(e,8)/2;case ga:case va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ya:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ma:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Sa:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ba:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ea:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case wa:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ta:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Aa:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ra:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Pa:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case La:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ia:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Fr:case Da:case Ua:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ch:case Na:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Fa:case za:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xv(n){switch(n){case kn:case xh:return{byteLength:1,components:1};case Ys:case yh:case er:return{byteLength:2,components:1};case ja:case Ka:return{byteLength:2,components:4};case Li:case Ya:case Fn:return{byteLength:4,components:1};case Mh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function yv(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,w){return p?new OffscreenCanvas(D,w):Yr("canvas")}function y(D,w,q){let ie=1;const te=Ue(D);if((te.width>q||te.height>q)&&(ie=q/Math.max(te.width,te.height)),ie<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Q=Math.floor(ie*te.width),Se=Math.floor(ie*te.height);u===void 0&&(u=g(Q,Se));const Me=w?g(Q,Se):u;return Me.width=Q,Me.height=Se,Me.getContext("2d").drawImage(D,0,0,Q,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+Q+"x"+Se+")."),Me}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),D;return D}function m(D){return D.generateMipmaps}function d(D){n.generateMipmap(D)}function _(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(D,w,q,ie,te=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Q=w;if(w===n.RED&&(q===n.FLOAT&&(Q=n.R32F),q===n.HALF_FLOAT&&(Q=n.R16F),q===n.UNSIGNED_BYTE&&(Q=n.R8)),w===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.R8UI),q===n.UNSIGNED_SHORT&&(Q=n.R16UI),q===n.UNSIGNED_INT&&(Q=n.R32UI),q===n.BYTE&&(Q=n.R8I),q===n.SHORT&&(Q=n.R16I),q===n.INT&&(Q=n.R32I)),w===n.RG&&(q===n.FLOAT&&(Q=n.RG32F),q===n.HALF_FLOAT&&(Q=n.RG16F),q===n.UNSIGNED_BYTE&&(Q=n.RG8)),w===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.RG8UI),q===n.UNSIGNED_SHORT&&(Q=n.RG16UI),q===n.UNSIGNED_INT&&(Q=n.RG32UI),q===n.BYTE&&(Q=n.RG8I),q===n.SHORT&&(Q=n.RG16I),q===n.INT&&(Q=n.RG32I)),w===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),q===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),q===n.UNSIGNED_INT&&(Q=n.RGB32UI),q===n.BYTE&&(Q=n.RGB8I),q===n.SHORT&&(Q=n.RGB16I),q===n.INT&&(Q=n.RGB32I)),w===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),q===n.UNSIGNED_INT&&(Q=n.RGBA32UI),q===n.BYTE&&(Q=n.RGBA8I),q===n.SHORT&&(Q=n.RGBA16I),q===n.INT&&(Q=n.RGBA32I)),w===n.RGB&&q===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),w===n.RGBA){const Se=te?no:at.getTransfer(ie);q===n.FLOAT&&(Q=n.RGBA32F),q===n.HALF_FLOAT&&(Q=n.RGBA16F),q===n.UNSIGNED_BYTE&&(Q=Se===ft?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(D,w){let q;return D?w===null||w===Li||w===fs?q=n.DEPTH24_STENCIL8:w===Fn?q=n.DEPTH32F_STENCIL8:w===Ys&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Li||w===fs?q=n.DEPTH_COMPONENT24:w===Fn?q=n.DEPTH_COMPONENT32F:w===Ys&&(q=n.DEPTH_COMPONENT16),q}function N(D,w){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==sn&&D.minFilter!==gn?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function P(D){const w=D.target;w.removeEventListener("dispose",P),I(w),w.isVideoTexture&&h.delete(w)}function A(D){const w=D.target;w.removeEventListener("dispose",A),v(w)}function I(D){const w=i.get(D);if(w.__webglInit===void 0)return;const q=D.source,ie=f.get(q);if(ie){const te=ie[w.__cacheKey];te.usedTimes--,te.usedTimes===0&&M(D),Object.keys(ie).length===0&&f.delete(q)}i.remove(D)}function M(D){const w=i.get(D);n.deleteTexture(w.__webglTexture);const q=D.source,ie=f.get(q);delete ie[w.__cacheKey],o.memory.textures--}function v(D){const w=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(w.__webglFramebuffer[ie]))for(let te=0;te<w.__webglFramebuffer[ie].length;te++)n.deleteFramebuffer(w.__webglFramebuffer[ie][te]);else n.deleteFramebuffer(w.__webglFramebuffer[ie]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ie])}else{if(Array.isArray(w.__webglFramebuffer))for(let ie=0;ie<w.__webglFramebuffer.length;ie++)n.deleteFramebuffer(w.__webglFramebuffer[ie]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ie=0;ie<w.__webglColorRenderbuffer.length;ie++)w.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ie]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const q=D.textures;for(let ie=0,te=q.length;ie<te;ie++){const Q=i.get(q[ie]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(q[ie])}i.remove(D)}let T=0;function C(){T=0}function b(){const D=T;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),T+=1,D}function E(D){const w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function O(D,w){const q=i.get(D);if(D.isVideoTexture&&Ee(D),D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){const ie=D.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(q,D,w);return}}t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+w)}function z(D,w){const q=i.get(D);if(D.version>0&&q.__version!==D.version){Y(q,D,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+w)}function X(D,w){const q=i.get(D);if(D.version>0&&q.__version!==D.version){Y(q,D,w);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+w)}function G(D,w){const q=i.get(D);if(D.version>0&&q.__version!==D.version){oe(q,D,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+w)}const $={[qr]:n.REPEAT,[Ri]:n.CLAMP_TO_EDGE,[ua]:n.MIRRORED_REPEAT},ce={[sn]:n.NEAREST,[Wd]:n.NEAREST_MIPMAP_NEAREST,[or]:n.NEAREST_MIPMAP_LINEAR,[gn]:n.LINEAR,[co]:n.LINEAR_MIPMAP_NEAREST,[Pi]:n.LINEAR_MIPMAP_LINEAR},me={[Yd]:n.NEVER,[ef]:n.ALWAYS,[jd]:n.LESS,[Ph]:n.LEQUAL,[Kd]:n.EQUAL,[Qd]:n.GEQUAL,[Zd]:n.GREATER,[Jd]:n.NOTEQUAL};function Ae(D,w){if(w.type===Fn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===gn||w.magFilter===co||w.magFilter===or||w.magFilter===Pi||w.minFilter===gn||w.minFilter===co||w.minFilter===or||w.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,$[w.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,$[w.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,$[w.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,ce[w.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,ce[w.minFilter]),w.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,me[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===sn||w.minFilter!==or&&w.minFilter!==Pi||w.type===Fn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ke(D,w){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",P));const ie=w.source;let te=f.get(ie);te===void 0&&(te={},f.set(ie,te));const Q=E(w);if(Q!==D.__cacheKey){te[Q]===void 0&&(te[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),te[Q].usedTimes++;const Se=te[D.__cacheKey];Se!==void 0&&(te[D.__cacheKey].usedTimes--,Se.usedTimes===0&&M(w)),D.__cacheKey=Q,D.__webglTexture=te[Q].texture}return q}function Y(D,w,q){let ie=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ie=n.TEXTURE_3D);const te=ke(D,w),Q=w.source;t.bindTexture(ie,D.__webglTexture,n.TEXTURE0+q);const Se=i.get(Q);if(Q.version!==Se.__version||te===!0){t.activeTexture(n.TEXTURE0+q);const Me=at.getPrimaries(at.workingColorSpace),pe=w.colorSpace===ni?null:at.getPrimaries(w.colorSpace),Qe=w.colorSpace===ni||Me===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let de=y(w.image,!1,s.maxTextureSize);de=qe(w,de);const Fe=r.convert(w.format,w.colorSpace),We=r.convert(w.type);let Xe=S(w.internalFormat,Fe,We,w.colorSpace,w.isVideoTexture);Ae(ie,w);let ze;const Ze=w.mipmaps,$e=w.isVideoTexture!==!0,lt=Se.__version===void 0||te===!0,k=Q.dataReady,Re=N(w,de);if(w.isDepthTexture)Xe=x(w.format===ps,w.type),lt&&($e?t.texStorage2D(n.TEXTURE_2D,1,Xe,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Xe,de.width,de.height,0,Fe,We,null));else if(w.isDataTexture)if(Ze.length>0){$e&&lt&&t.texStorage2D(n.TEXTURE_2D,Re,Xe,Ze[0].width,Ze[0].height);for(let ee=0,le=Ze.length;ee<le;ee++)ze=Ze[ee],$e?k&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,ze.width,ze.height,Fe,We,ze.data):t.texImage2D(n.TEXTURE_2D,ee,Xe,ze.width,ze.height,0,Fe,We,ze.data);w.generateMipmaps=!1}else $e?(lt&&t.texStorage2D(n.TEXTURE_2D,Re,Xe,de.width,de.height),k&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de.width,de.height,Fe,We,de.data)):t.texImage2D(n.TEXTURE_2D,0,Xe,de.width,de.height,0,Fe,We,de.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){$e&&lt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,Xe,Ze[0].width,Ze[0].height,de.depth);for(let ee=0,le=Ze.length;ee<le;ee++)if(ze=Ze[ee],w.format!==vn)if(Fe!==null)if($e){if(k)if(w.layerUpdates.size>0){const Le=gc(ze.width,ze.height,w.format,w.type);for(const Pe of w.layerUpdates){const je=ze.data.subarray(Pe*Le/ze.data.BYTES_PER_ELEMENT,(Pe+1)*Le/ze.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,Pe,ze.width,ze.height,1,Fe,je)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,ze.width,ze.height,de.depth,Fe,ze.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ee,Xe,ze.width,ze.height,de.depth,0,ze.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?k&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,ze.width,ze.height,de.depth,Fe,We,ze.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ee,Xe,ze.width,ze.height,de.depth,0,Fe,We,ze.data)}else{$e&&lt&&t.texStorage2D(n.TEXTURE_2D,Re,Xe,Ze[0].width,Ze[0].height);for(let ee=0,le=Ze.length;ee<le;ee++)ze=Ze[ee],w.format!==vn?Fe!==null?$e?k&&t.compressedTexSubImage2D(n.TEXTURE_2D,ee,0,0,ze.width,ze.height,Fe,ze.data):t.compressedTexImage2D(n.TEXTURE_2D,ee,Xe,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?k&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,ze.width,ze.height,Fe,We,ze.data):t.texImage2D(n.TEXTURE_2D,ee,Xe,ze.width,ze.height,0,Fe,We,ze.data)}else if(w.isDataArrayTexture)if($e){if(lt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,Xe,de.width,de.height,de.depth),k)if(w.layerUpdates.size>0){const ee=gc(de.width,de.height,w.format,w.type);for(const le of w.layerUpdates){const Le=de.data.subarray(le*ee/de.data.BYTES_PER_ELEMENT,(le+1)*ee/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,le,de.width,de.height,1,Fe,We,Le)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Fe,We,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Xe,de.width,de.height,de.depth,0,Fe,We,de.data);else if(w.isData3DTexture)$e?(lt&&t.texStorage3D(n.TEXTURE_3D,Re,Xe,de.width,de.height,de.depth),k&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Fe,We,de.data)):t.texImage3D(n.TEXTURE_3D,0,Xe,de.width,de.height,de.depth,0,Fe,We,de.data);else if(w.isFramebufferTexture){if(lt)if($e)t.texStorage2D(n.TEXTURE_2D,Re,Xe,de.width,de.height);else{let ee=de.width,le=de.height;for(let Le=0;Le<Re;Le++)t.texImage2D(n.TEXTURE_2D,Le,Xe,ee,le,0,Fe,We,null),ee>>=1,le>>=1}}else if(Ze.length>0){if($e&&lt){const ee=Ue(Ze[0]);t.texStorage2D(n.TEXTURE_2D,Re,Xe,ee.width,ee.height)}for(let ee=0,le=Ze.length;ee<le;ee++)ze=Ze[ee],$e?k&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,Fe,We,ze):t.texImage2D(n.TEXTURE_2D,ee,Xe,Fe,We,ze);w.generateMipmaps=!1}else if($e){if(lt){const ee=Ue(de);t.texStorage2D(n.TEXTURE_2D,Re,Xe,ee.width,ee.height)}k&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Fe,We,de)}else t.texImage2D(n.TEXTURE_2D,0,Xe,Fe,We,de);m(w)&&d(ie),Se.__version=Q.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function oe(D,w,q){if(w.image.length!==6)return;const ie=ke(D,w),te=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+q);const Q=i.get(te);if(te.version!==Q.__version||ie===!0){t.activeTexture(n.TEXTURE0+q);const Se=at.getPrimaries(at.workingColorSpace),Me=w.colorSpace===ni?null:at.getPrimaries(w.colorSpace),pe=w.colorSpace===ni||Se===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const Qe=w.isCompressedTexture||w.image[0].isCompressedTexture,de=w.image[0]&&w.image[0].isDataTexture,Fe=[];for(let le=0;le<6;le++)!Qe&&!de?Fe[le]=y(w.image[le],!0,s.maxCubemapSize):Fe[le]=de?w.image[le].image:w.image[le],Fe[le]=qe(w,Fe[le]);const We=Fe[0],Xe=r.convert(w.format,w.colorSpace),ze=r.convert(w.type),Ze=S(w.internalFormat,Xe,ze,w.colorSpace),$e=w.isVideoTexture!==!0,lt=Q.__version===void 0||ie===!0,k=te.dataReady;let Re=N(w,We);Ae(n.TEXTURE_CUBE_MAP,w);let ee;if(Qe){$e&&lt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,Ze,We.width,We.height);for(let le=0;le<6;le++){ee=Fe[le].mipmaps;for(let Le=0;Le<ee.length;Le++){const Pe=ee[Le];w.format!==vn?Xe!==null?$e?k&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le,0,0,Pe.width,Pe.height,Xe,Pe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le,Ze,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le,0,0,Pe.width,Pe.height,Xe,ze,Pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le,Ze,Pe.width,Pe.height,0,Xe,ze,Pe.data)}}}else{if(ee=w.mipmaps,$e&&lt){ee.length>0&&Re++;const le=Ue(Fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,Ze,le.width,le.height)}for(let le=0;le<6;le++)if(de){$e?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Fe[le].width,Fe[le].height,Xe,ze,Fe[le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Ze,Fe[le].width,Fe[le].height,0,Xe,ze,Fe[le].data);for(let Le=0;Le<ee.length;Le++){const je=ee[Le].image[le].image;$e?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le+1,0,0,je.width,je.height,Xe,ze,je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le+1,Ze,je.width,je.height,0,Xe,ze,je.data)}}else{$e?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Xe,ze,Fe[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Ze,Xe,ze,Fe[le]);for(let Le=0;Le<ee.length;Le++){const Pe=ee[Le];$e?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le+1,0,0,Xe,ze,Pe.image[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le+1,Ze,Xe,ze,Pe.image[le])}}}m(w)&&d(n.TEXTURE_CUBE_MAP),Q.__version=te.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function ge(D,w,q,ie,te,Q){const Se=r.convert(q.format,q.colorSpace),Me=r.convert(q.type),pe=S(q.internalFormat,Se,Me,q.colorSpace),Qe=i.get(w),de=i.get(q);if(de.__renderTarget=w,!Qe.__hasExternalTextures){const Fe=Math.max(1,w.width>>Q),We=Math.max(1,w.height>>Q);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,Q,pe,Fe,We,w.depth,0,Se,Me,null):t.texImage2D(te,Q,pe,Fe,We,0,Se,Me,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),De(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,te,de.__webglTexture,0,fe(w)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,te,de.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function he(D,w,q){if(n.bindRenderbuffer(n.RENDERBUFFER,D),w.depthBuffer){const ie=w.depthTexture,te=ie&&ie.isDepthTexture?ie.type:null,Q=x(w.stencilBuffer,te),Se=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=fe(w);De(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me,Q,w.width,w.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,Q,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Q,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,D)}else{const ie=w.textures;for(let te=0;te<ie.length;te++){const Q=ie[te],Se=r.convert(Q.format,Q.colorSpace),Me=r.convert(Q.type),pe=S(Q.internalFormat,Se,Me,Q.colorSpace),Qe=fe(w);q&&De(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe,pe,w.width,w.height):De(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe,pe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,pe,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function be(D,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ie=i.get(w.depthTexture);ie.__renderTarget=w,(!ie.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),O(w.depthTexture,0);const te=ie.__webglTexture,Q=fe(w);if(w.depthTexture.format===as)De(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(w.depthTexture.format===ps)De(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function re(D){const w=i.get(D),q=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){const ie=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ie){const te=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ie.removeEventListener("dispose",te)};ie.addEventListener("dispose",te),w.__depthDisposeCallback=te}w.__boundDepthTexture=ie}if(D.depthTexture&&!w.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");be(w.__webglFramebuffer,D)}else if(q){w.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ie]),w.__webglDepthbuffer[ie]===void 0)w.__webglDepthbuffer[ie]=n.createRenderbuffer(),he(w.__webglDepthbuffer[ie],D,!1);else{const te=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),he(w.__webglDepthbuffer,D,!1);else{const ie=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function we(D,w,q){const ie=i.get(D);w!==void 0&&ge(ie.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&re(D)}function Ye(D){const w=D.texture,q=i.get(D),ie=i.get(w);D.addEventListener("dispose",A);const te=D.textures,Q=D.isWebGLCubeRenderTarget===!0,Se=te.length>1;if(Se||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=w.version,o.memory.textures++),Q){q.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer[Me]=[];for(let pe=0;pe<w.mipmaps.length;pe++)q.__webglFramebuffer[Me][pe]=n.createFramebuffer()}else q.__webglFramebuffer[Me]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer=[];for(let Me=0;Me<w.mipmaps.length;Me++)q.__webglFramebuffer[Me]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Se)for(let Me=0,pe=te.length;Me<pe;Me++){const Qe=i.get(te[Me]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&De(D)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Me=0;Me<te.length;Me++){const pe=te[Me];q.__webglColorRenderbuffer[Me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[Me]);const Qe=r.convert(pe.format,pe.colorSpace),de=r.convert(pe.type),Fe=S(pe.internalFormat,Qe,de,pe.colorSpace,D.isXRRenderTarget===!0),We=fe(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,We,Fe,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,q.__webglColorRenderbuffer[Me])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),he(q.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),Ae(n.TEXTURE_CUBE_MAP,w);for(let Me=0;Me<6;Me++)if(w.mipmaps&&w.mipmaps.length>0)for(let pe=0;pe<w.mipmaps.length;pe++)ge(q.__webglFramebuffer[Me][pe],D,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,pe);else ge(q.__webglFramebuffer[Me],D,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);m(w)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let Me=0,pe=te.length;Me<pe;Me++){const Qe=te[Me],de=i.get(Qe);t.bindTexture(n.TEXTURE_2D,de.__webglTexture),Ae(n.TEXTURE_2D,Qe),ge(q.__webglFramebuffer,D,Qe,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,0),m(Qe)&&d(n.TEXTURE_2D)}t.unbindTexture()}else{let Me=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Me=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,ie.__webglTexture),Ae(Me,w),w.mipmaps&&w.mipmaps.length>0)for(let pe=0;pe<w.mipmaps.length;pe++)ge(q.__webglFramebuffer[pe],D,w,n.COLOR_ATTACHMENT0,Me,pe);else ge(q.__webglFramebuffer,D,w,n.COLOR_ATTACHMENT0,Me,0);m(w)&&d(Me),t.unbindTexture()}D.depthBuffer&&re(D)}function ne(D){const w=D.textures;for(let q=0,ie=w.length;q<ie;q++){const te=w[q];if(m(te)){const Q=_(D),Se=i.get(te).__webglTexture;t.bindTexture(Q,Se),d(Q),t.unbindTexture()}}}const ae=[],U=[];function Oe(D){if(D.samples>0){if(De(D)===!1){const w=D.textures,q=D.width,ie=D.height;let te=n.COLOR_BUFFER_BIT;const Q=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(D),Me=w.length>1;if(Me)for(let pe=0;pe<w.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let pe=0;pe<w.length;pe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),Me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[pe]);const Qe=i.get(w[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qe,0)}n.blitFramebuffer(0,0,q,ie,0,0,q,ie,te,n.NEAREST),l===!0&&(ae.length=0,U.length=0,ae.push(n.COLOR_ATTACHMENT0+pe),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ae.push(Q),U.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,U)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Me)for(let pe=0;pe<w.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,Se.__webglColorRenderbuffer[pe]);const Qe=i.get(w[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,Qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const w=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function fe(D){return Math.min(s.maxSamples,D.samples)}function De(D){const w=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ee(D){const w=o.render.frame;h.get(D)!==w&&(h.set(D,w),D.update())}function qe(D,w){const q=D.colorSpace,ie=D.format,te=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==vs&&q!==ni&&(at.getTransfer(q)===ft?(ie!==vn||te!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),w}function Ue(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=b,this.resetTextureUnits=C,this.setTexture2D=O,this.setTexture2DArray=z,this.setTexture3D=X,this.setTextureCube=G,this.rebindTextures=we,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=De}function Mv(n,e){function t(i,s=ni){let r;const o=at.getTransfer(s);if(i===kn)return n.UNSIGNED_BYTE;if(i===ja)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ka)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Mh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xh)return n.BYTE;if(i===yh)return n.SHORT;if(i===Ys)return n.UNSIGNED_SHORT;if(i===Ya)return n.INT;if(i===Li)return n.UNSIGNED_INT;if(i===Fn)return n.FLOAT;if(i===er)return n.HALF_FLOAT;if(i===Sh)return n.ALPHA;if(i===bh)return n.RGB;if(i===vn)return n.RGBA;if(i===Eh)return n.LUMINANCE;if(i===wh)return n.LUMINANCE_ALPHA;if(i===as)return n.DEPTH_COMPONENT;if(i===ps)return n.DEPTH_STENCIL;if(i===Th)return n.RED;if(i===Za)return n.RED_INTEGER;if(i===Ah)return n.RG;if(i===Ja)return n.RG_INTEGER;if(i===Qa)return n.RGBA_INTEGER;if(i===Ir||i===Dr||i===Ur||i===Nr)if(o===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===da||i===fa||i===pa||i===ma)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===da)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ma)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ga||i===va||i===_a)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ga||i===va)return o===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===_a)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===xa||i===ya||i===Ma||i===Sa||i===ba||i===Ea||i===wa||i===Ta||i===Aa||i===Ca||i===Ra||i===Pa||i===La||i===Ia)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===xa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ya)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ma)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ba)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ea)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ta)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Aa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ca)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ra)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===La)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ia)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fr||i===Da||i===Ua)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Fr)return o===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Da)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ua)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ch||i===Na||i===Fa||i===za)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Fr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Na)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class Sv extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ks extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bv={type:"move"};class zo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ks,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ks,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ks,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const y of e.hand.values()){const m=t.getJointPose(y,i),d=this._getHandJoint(c,y);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ks;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wv=`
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

}`;class Tv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new Bt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Bn({vertexShader:Ev,fragmentShader:wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Av extends _s{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null;const y=new Tv,m=t.getContextAttributes();let d=null,_=null;const S=[],x=[],N=new xe;let P=null;const A=new nn;A.viewport=new ut;const I=new nn;I.viewport=new ut;const M=[A,I],v=new Sv;let T=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let oe=S[Y];return oe===void 0&&(oe=new zo,S[Y]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Y){let oe=S[Y];return oe===void 0&&(oe=new zo,S[Y]=oe),oe.getGripSpace()},this.getHand=function(Y){let oe=S[Y];return oe===void 0&&(oe=new zo,S[Y]=oe),oe.getHandSpace()};function b(Y){const oe=x.indexOf(Y.inputSource);if(oe===-1)return;const ge=S[oe];ge!==void 0&&(ge.update(Y.inputSource,Y.frame,c||o),ge.dispatchEvent({type:Y.type,data:Y.inputSource}))}function E(){s.removeEventListener("select",b),s.removeEventListener("selectstart",b),s.removeEventListener("selectend",b),s.removeEventListener("squeeze",b),s.removeEventListener("squeezestart",b),s.removeEventListener("squeezeend",b),s.removeEventListener("end",E),s.removeEventListener("inputsourceschange",O);for(let Y=0;Y<S.length;Y++){const oe=x[Y];oe!==null&&(x[Y]=null,S[Y].disconnect(oe))}T=null,C=null,y.reset(),e.setRenderTarget(d),p=null,f=null,u=null,s=null,_=null,ke.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",b),s.addEventListener("selectstart",b),s.addEventListener("selectend",b),s.addEventListener("squeeze",b),s.addEventListener("squeezestart",b),s.addEventListener("squeezeend",b),s.addEventListener("end",E),s.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(N),s.renderState.layers===void 0){const oe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Ii(p.framebufferWidth,p.framebufferHeight,{format:vn,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let oe=null,ge=null,he=null;m.depth&&(he=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=m.stencil?ps:as,ge=m.stencil?fs:Li);const be={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(be),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Ii(f.textureWidth,f.textureHeight,{format:vn,type:kn,depthTexture:new Vh(f.textureWidth,f.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ke.setContext(s),ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function O(Y){for(let oe=0;oe<Y.removed.length;oe++){const ge=Y.removed[oe],he=x.indexOf(ge);he>=0&&(x[he]=null,S[he].disconnect(ge))}for(let oe=0;oe<Y.added.length;oe++){const ge=Y.added[oe];let he=x.indexOf(ge);if(he===-1){for(let re=0;re<S.length;re++)if(re>=x.length){x.push(ge),he=re;break}else if(x[re]===null){x[re]=ge,he=re;break}if(he===-1)break}const be=S[he];be&&be.connect(ge)}}const z=new F,X=new F;function G(Y,oe,ge){z.setFromMatrixPosition(oe.matrixWorld),X.setFromMatrixPosition(ge.matrixWorld);const he=z.distanceTo(X),be=oe.projectionMatrix.elements,re=ge.projectionMatrix.elements,we=be[14]/(be[10]-1),Ye=be[14]/(be[10]+1),ne=(be[9]+1)/be[5],ae=(be[9]-1)/be[5],U=(be[8]-1)/be[0],Oe=(re[8]+1)/re[0],fe=we*U,De=we*Oe,Ee=he/(-U+Oe),qe=Ee*-U;if(oe.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(qe),Y.translateZ(Ee),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),be[10]===-1)Y.projectionMatrix.copy(oe.projectionMatrix),Y.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{const Ue=we+Ee,D=Ye+Ee,w=fe-qe,q=De+(he-qe),ie=ne*Ye/D*Ue,te=ae*Ye/D*Ue;Y.projectionMatrix.makePerspective(w,q,ie,te,Ue,D),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function $(Y,oe){oe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(oe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let oe=Y.near,ge=Y.far;y.texture!==null&&(y.depthNear>0&&(oe=y.depthNear),y.depthFar>0&&(ge=y.depthFar)),v.near=I.near=A.near=oe,v.far=I.far=A.far=ge,(T!==v.near||C!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),T=v.near,C=v.far),A.layers.mask=Y.layers.mask|2,I.layers.mask=Y.layers.mask|4,v.layers.mask=A.layers.mask|I.layers.mask;const he=Y.parent,be=v.cameras;$(v,he);for(let re=0;re<be.length;re++)$(be[re],he);be.length===2?G(v,A,I):v.projectionMatrix.copy(A.projectionMatrix),ce(Y,v,he)};function ce(Y,oe,ge){ge===null?Y.matrix.copy(oe.matrixWorld):(Y.matrix.copy(ge.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(oe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(oe.projectionMatrix),Y.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=js*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(v)};let me=null;function Ae(Y,oe){if(h=oe.getViewerPose(c||o),g=oe,h!==null){const ge=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let he=!1;ge.length!==v.cameras.length&&(v.cameras.length=0,he=!0);for(let re=0;re<ge.length;re++){const we=ge[re];let Ye=null;if(p!==null)Ye=p.getViewport(we);else{const ae=u.getViewSubImage(f,we);Ye=ae.viewport,re===0&&(e.setRenderTargetTextures(_,ae.colorTexture,f.ignoreDepthValues?void 0:ae.depthStencilTexture),e.setRenderTarget(_))}let ne=M[re];ne===void 0&&(ne=new nn,ne.layers.enable(re),ne.viewport=new ut,M[re]=ne),ne.matrix.fromArray(we.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(we.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),re===0&&(v.matrix.copy(ne.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),he===!0&&v.cameras.push(ne)}const be=s.enabledFeatures;if(be&&be.includes("depth-sensing")){const re=u.getDepthInformation(ge[0]);re&&re.isValid&&re.texture&&y.init(e,re,s.renderState)}}for(let ge=0;ge<S.length;ge++){const he=x[ge],be=S[ge];he!==null&&be!==void 0&&be.update(he,oe,c||o)}me&&me(Y,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),g=null}const ke=new Hh;ke.setAnimationLoop(Ae),this.setAnimationLoop=function(Y){me=Y},this.dispose=function(){}}}const _i=new En,Cv=new xt;function Rv(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Oh(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,_,S,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),y(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,_,S):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===$t&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===$t&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const _=e.get(d),S=_.envMap,x=_.envMapRotation;S&&(m.envMap.value=S,_i.copy(x),_i.x*=-1,_i.y*=-1,_i.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),m.envMapRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(_i)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,_,S){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=S*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===$t&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function y(m,d){const _=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Pv(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,S){const x=S.program;i.uniformBlockBinding(_,x)}function c(_,S){let x=s[_.id];x===void 0&&(g(_),x=h(_),s[_.id]=x,_.addEventListener("dispose",m));const N=S.program;i.updateUBOMapping(_,N);const P=e.render.frame;r[_.id]!==P&&(f(_),r[_.id]=P)}function h(_){const S=u();_.__bindingPointIndex=S;const x=n.createBuffer(),N=_.__size,P=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,N,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,x),x}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const S=s[_.id],x=_.uniforms,N=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let P=0,A=x.length;P<A;P++){const I=Array.isArray(x[P])?x[P]:[x[P]];for(let M=0,v=I.length;M<v;M++){const T=I[M];if(p(T,P,M,N)===!0){const C=T.__offset,b=Array.isArray(T.value)?T.value:[T.value];let E=0;for(let O=0;O<b.length;O++){const z=b[O],X=y(z);typeof z=="number"||typeof z=="boolean"?(T.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,C+E,T.__data)):z.isMatrix3?(T.__data[0]=z.elements[0],T.__data[1]=z.elements[1],T.__data[2]=z.elements[2],T.__data[3]=0,T.__data[4]=z.elements[3],T.__data[5]=z.elements[4],T.__data[6]=z.elements[5],T.__data[7]=0,T.__data[8]=z.elements[6],T.__data[9]=z.elements[7],T.__data[10]=z.elements[8],T.__data[11]=0):(z.toArray(T.__data,E),E+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(_,S,x,N){const P=_.value,A=S+"_"+x;if(N[A]===void 0)return typeof P=="number"||typeof P=="boolean"?N[A]=P:N[A]=P.clone(),!0;{const I=N[A];if(typeof P=="number"||typeof P=="boolean"){if(I!==P)return N[A]=P,!0}else if(I.equals(P)===!1)return I.copy(P),!0}return!1}function g(_){const S=_.uniforms;let x=0;const N=16;for(let A=0,I=S.length;A<I;A++){const M=Array.isArray(S[A])?S[A]:[S[A]];for(let v=0,T=M.length;v<T;v++){const C=M[v],b=Array.isArray(C.value)?C.value:[C.value];for(let E=0,O=b.length;E<O;E++){const z=b[E],X=y(z),G=x%N,$=G%X.boundary,ce=G+$;x+=$,ce!==0&&N-ce<X.storage&&(x+=N-ce),C.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=x,x+=X.storage}}}const P=x%N;return P>0&&(x+=N-P),_.__size=x,_.__cache={},this}function y(_){const S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=48,S.storage=48):_.isMatrix4?(S.boundary=64,S.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),S}function m(_){const S=_.target;S.removeEventListener("dispose",m);const x=o.indexOf(S.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(const _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}class Lv{constructor(e={}){const{canvas:t=xf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),y=new Int32Array(4);let m=null,d=null;const _=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=jt,this.toneMapping=oi,this.toneMappingExposure=1;const x=this;let N=!1,P=0,A=0,I=null,M=-1,v=null;const T=new ut,C=new ut;let b=null;const E=new tt(0);let O=0,z=t.width,X=t.height,G=1,$=null,ce=null;const me=new ut(0,0,z,X),Ae=new ut(0,0,z,X);let ke=!1;const Y=new il;let oe=!1,ge=!1;const he=new xt,be=new xt,re=new F,we=new ut,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ne=!1;function ae(){return I===null?G:1}let U=i;function Oe(R,V){return t.getContext(R,V)}try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${qa}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),U===null){const V="webgl2";if(U=Oe(V,R),U===null)throw Oe(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let fe,De,Ee,qe,Ue,D,w,q,ie,te,Q,Se,Me,pe,Qe,de,Fe,We,Xe,ze,Ze,$e,lt,k;function Re(){fe=new F0(U),fe.init(),$e=new Mv(U,fe),De=new P0(U,fe,e,$e),Ee=new _v(U,fe),De.reverseDepthBuffer&&f&&Ee.buffers.depth.setReversed(!0),qe=new k0(U),Ue=new iv,D=new yv(U,fe,Ee,Ue,De,$e,qe),w=new I0(x),q=new N0(x),ie=new qf(U),lt=new C0(U,ie),te=new z0(U,ie,qe,lt),Q=new H0(U,te,ie,qe),Xe=new B0(U,De,D),de=new L0(Ue),Se=new nv(x,w,q,fe,De,lt,de),Me=new Rv(x,Ue),pe=new rv,Qe=new uv(fe),We=new A0(x,w,q,Ee,Q,p,l),Fe=new gv(x,Q,De),k=new Pv(U,qe,De,Ee),ze=new R0(U,fe,qe),Ze=new O0(U,fe,qe),qe.programs=Se.programs,x.capabilities=De,x.extensions=fe,x.properties=Ue,x.renderLists=pe,x.shadowMap=Fe,x.state=Ee,x.info=qe}Re();const ee=new Av(x,U);this.xr=ee,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const R=fe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=fe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(R){R!==void 0&&(G=R,this.setSize(z,X,!1))},this.getSize=function(R){return R.set(z,X)},this.setSize=function(R,V,K=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=R,X=V,t.width=Math.floor(R*G),t.height=Math.floor(V*G),K===!0&&(t.style.width=R+"px",t.style.height=V+"px"),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(z*G,X*G).floor()},this.setDrawingBufferSize=function(R,V,K){z=R,X=V,G=K,t.width=Math.floor(R*K),t.height=Math.floor(V*K),this.setViewport(0,0,R,V)},this.getCurrentViewport=function(R){return R.copy(T)},this.getViewport=function(R){return R.copy(me)},this.setViewport=function(R,V,K,j){R.isVector4?me.set(R.x,R.y,R.z,R.w):me.set(R,V,K,j),Ee.viewport(T.copy(me).multiplyScalar(G).round())},this.getScissor=function(R){return R.copy(Ae)},this.setScissor=function(R,V,K,j){R.isVector4?Ae.set(R.x,R.y,R.z,R.w):Ae.set(R,V,K,j),Ee.scissor(C.copy(Ae).multiplyScalar(G).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(R){Ee.setScissorTest(ke=R)},this.setOpaqueSort=function(R){$=R},this.setTransparentSort=function(R){ce=R},this.getClearColor=function(R){return R.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor.apply(We,arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha.apply(We,arguments)},this.clear=function(R=!0,V=!0,K=!0){let j=0;if(R){let H=!1;if(I!==null){const _e=I.texture.format;H=_e===Qa||_e===Ja||_e===Za}if(H){const _e=I.texture.type,Ie=_e===kn||_e===Li||_e===Ys||_e===fs||_e===ja||_e===Ka,Be=We.getClearColor(),He=We.getClearAlpha(),L=Be.r,B=Be.g,W=Be.b;Ie?(g[0]=L,g[1]=B,g[2]=W,g[3]=He,U.clearBufferuiv(U.COLOR,0,g)):(y[0]=L,y[1]=B,y[2]=W,y[3]=He,U.clearBufferiv(U.COLOR,0,y))}else j|=U.COLOR_BUFFER_BIT}V&&(j|=U.DEPTH_BUFFER_BIT),K&&(j|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),pe.dispose(),Qe.dispose(),Ue.dispose(),w.dispose(),q.dispose(),Q.dispose(),lt.dispose(),k.dispose(),Se.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",ys),ee.removeEventListener("sessionend",Ms),Tn.stop()};function le(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;const R=qe.autoReset,V=Fe.enabled,K=Fe.autoUpdate,j=Fe.needsUpdate,H=Fe.type;Re(),qe.autoReset=R,Fe.enabled=V,Fe.autoUpdate=K,Fe.needsUpdate=j,Fe.type=H}function Pe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function je(R){const V=R.target;V.removeEventListener("dispose",je),vt(V)}function vt(R){wt(R),Ue.remove(R)}function wt(R){const V=Ue.get(R).programs;V!==void 0&&(V.forEach(function(K){Se.releaseProgram(K)}),R.isShaderMaterial&&Se.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,K,j,H,_e){V===null&&(V=Ye);const Ie=H.isMesh&&H.matrixWorld.determinant()<0,Be=di(R,V,K,j,H);Ee.setMaterial(j,Ie);let He=K.index,L=1;if(j.wireframe===!0){if(He=te.getWireframeAttribute(K),He===void 0)return;L=2}const B=K.drawRange,W=K.attributes.position;let J=B.start*L,ue=(B.start+B.count)*L;_e!==null&&(J=Math.max(J,_e.start*L),ue=Math.min(ue,(_e.start+_e.count)*L)),He!==null?(J=Math.max(J,0),ue=Math.min(ue,He.count)):W!=null&&(J=Math.max(J,0),ue=Math.min(ue,W.count));const Te=ue-J;if(Te<0||Te===1/0)return;lt.setup(H,j,Be,K,He);let Ve,Je=ze;if(He!==null&&(Ve=ie.get(He),Je=Ze,Je.setIndex(Ve)),H.isMesh)j.wireframe===!0?(Ee.setLineWidth(j.wireframeLinewidth*ae()),Je.setMode(U.LINES)):Je.setMode(U.TRIANGLES);else if(H.isLine){let Ne=j.linewidth;Ne===void 0&&(Ne=1),Ee.setLineWidth(Ne*ae()),H.isLineSegments?Je.setMode(U.LINES):H.isLineLoop?Je.setMode(U.LINE_LOOP):Je.setMode(U.LINE_STRIP)}else H.isPoints?Je.setMode(U.POINTS):H.isSprite&&Je.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Je.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(fe.get("WEBGL_multi_draw"))Je.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ne=H._multiDrawStarts,Ft=H._multiDrawCounts,rt=H._multiDrawCount,Jt=He?ie.get(He).bytesPerElement:1,zi=Ue.get(j).currentProgram.getUniforms();for(let Qt=0;Qt<rt;Qt++)zi.setValue(U,"_gl_DrawID",Qt),Je.render(Ne[Qt]/Jt,Ft[Qt])}else if(H.isInstancedMesh)Je.renderInstances(J,Te,H.count);else if(K.isInstancedBufferGeometry){const Ne=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ft=Math.min(K.instanceCount,Ne);Je.renderInstances(J,Te,Ft)}else Je.render(J,Te)};function ot(R,V,K){R.transparent===!0&&R.side===Kt&&R.forceSinglePass===!1?(R.side=$t,R.needsUpdate=!0,rn(R,V,K),R.side=li,R.needsUpdate=!0,rn(R,V,K),R.side=Kt):rn(R,V,K)}this.compile=function(R,V,K=null){K===null&&(K=R),d=Qe.get(K),d.init(V),S.push(d),K.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(d.pushLight(H),H.castShadow&&d.pushShadow(H))}),R!==K&&R.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(d.pushLight(H),H.castShadow&&d.pushShadow(H))}),d.setupLights();const j=new Set;return R.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const _e=H.material;if(_e)if(Array.isArray(_e))for(let Ie=0;Ie<_e.length;Ie++){const Be=_e[Ie];ot(Be,K,H),j.add(Be)}else ot(_e,K,H),j.add(_e)}),S.pop(),d=null,j},this.compileAsync=function(R,V,K=null){const j=this.compile(R,V,K);return new Promise(H=>{function _e(){if(j.forEach(function(Ie){Ue.get(Ie).currentProgram.isReady()&&j.delete(Ie)}),j.size===0){H(R);return}setTimeout(_e,10)}fe.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Zt=null;function Xt(R){Zt&&Zt(R)}function ys(){Tn.stop()}function Ms(){Tn.start()}const Tn=new Hh;Tn.setAnimationLoop(Xt),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(R){Zt=R,ee.setAnimationLoop(R),R===null?Tn.stop():Tn.start()},ee.addEventListener("sessionstart",ys),ee.addEventListener("sessionend",Ms),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(V),V=ee.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,V,I),d=Qe.get(R,S.length),d.init(V),S.push(d),be.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Y.setFromProjectionMatrix(be),ge=this.localClippingEnabled,oe=de.init(this.clippingPlanes,ge),m=pe.get(R,_.length),m.init(),_.push(m),ee.enabled===!0&&ee.isPresenting===!0){const _e=x.xr.getDepthSensingMesh();_e!==null&&Ss(_e,V,-1/0,x.sortObjects)}Ss(R,V,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort($,ce),ne=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,ne&&We.addToRenderList(m,R),this.info.render.frame++,oe===!0&&de.beginShadows();const K=d.state.shadowsArray;Fe.render(K,R,V),oe===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,H=m.transmissive;if(d.setupLights(),V.isArrayCamera){const _e=V.cameras;if(H.length>0)for(let Ie=0,Be=_e.length;Ie<Be;Ie++){const He=_e[Ie];Es(j,H,R,He)}ne&&We.render(R);for(let Ie=0,Be=_e.length;Ie<Be;Ie++){const He=_e[Ie];bs(m,R,He,He.viewport)}}else H.length>0&&Es(j,H,R,V),ne&&We.render(R),bs(m,R,V);I!==null&&(D.updateMultisampleRenderTarget(I),D.updateRenderTargetMipmap(I)),R.isScene===!0&&R.onAfterRender(x,R,V),lt.resetDefaultState(),M=-1,v=null,S.pop(),S.length>0?(d=S[S.length-1],oe===!0&&de.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Ss(R,V,K,j){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)K=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)d.pushLight(R),R.castShadow&&d.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Y.intersectsSprite(R)){j&&we.setFromMatrixPosition(R.matrixWorld).applyMatrix4(be);const Ie=Q.update(R),Be=R.material;Be.visible&&m.push(R,Ie,Be,K,we.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Y.intersectsObject(R))){const Ie=Q.update(R),Be=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),we.copy(R.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),we.copy(Ie.boundingSphere.center)),we.applyMatrix4(R.matrixWorld).applyMatrix4(be)),Array.isArray(Be)){const He=Ie.groups;for(let L=0,B=He.length;L<B;L++){const W=He[L],J=Be[W.materialIndex];J&&J.visible&&m.push(R,Ie,J,K,we.z,W)}}else Be.visible&&m.push(R,Ie,Be,K,we.z,null)}}const _e=R.children;for(let Ie=0,Be=_e.length;Ie<Be;Ie++)Ss(_e[Ie],V,K,j)}function bs(R,V,K,j){const H=R.opaque,_e=R.transmissive,Ie=R.transparent;d.setupLightsView(K),oe===!0&&de.setGlobalState(x.clippingPlanes,K),j&&Ee.viewport(T.copy(j)),H.length>0&&Gn(H,V,K),_e.length>0&&Gn(_e,V,K),Ie.length>0&&Gn(Ie,V,K),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Es(R,V,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[j.id]===void 0&&(d.state.transmissionRenderTarget[j.id]=new Ii(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float")?er:kn,minFilter:Pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));const _e=d.state.transmissionRenderTarget[j.id],Ie=j.viewport||T;_e.setSize(Ie.z,Ie.w);const Be=x.getRenderTarget();x.setRenderTarget(_e),x.getClearColor(E),O=x.getClearAlpha(),O<1&&x.setClearColor(16777215,.5),x.clear(),ne&&We.render(K);const He=x.toneMapping;x.toneMapping=oi;const L=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),d.setupLightsView(j),oe===!0&&de.setGlobalState(x.clippingPlanes,j),Gn(R,K,j),D.updateMultisampleRenderTarget(_e),D.updateRenderTargetMipmap(_e),fe.has("WEBGL_multisampled_render_to_texture")===!1){let B=!1;for(let W=0,J=V.length;W<J;W++){const ue=V[W],Te=ue.object,Ve=ue.geometry,Je=ue.material,Ne=ue.group;if(Je.side===Kt&&Te.layers.test(j.layers)){const Ft=Je.side;Je.side=$t,Je.needsUpdate=!0,Fi(Te,K,j,Ve,Je,Ne),Je.side=Ft,Je.needsUpdate=!0,B=!0}}B===!0&&(D.updateMultisampleRenderTarget(_e),D.updateRenderTargetMipmap(_e))}x.setRenderTarget(Be),x.setClearColor(E,O),L!==void 0&&(j.viewport=L),x.toneMapping=He}function Gn(R,V,K){const j=V.isScene===!0?V.overrideMaterial:null;for(let H=0,_e=R.length;H<_e;H++){const Ie=R[H],Be=Ie.object,He=Ie.geometry,L=j===null?Ie.material:j,B=Ie.group;Be.layers.test(K.layers)&&Fi(Be,V,K,He,L,B)}}function Fi(R,V,K,j,H,_e){R.onBeforeRender(x,V,K,j,H,_e),R.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),H.onBeforeRender(x,V,K,j,R,_e),H.transparent===!0&&H.side===Kt&&H.forceSinglePass===!1?(H.side=$t,H.needsUpdate=!0,x.renderBufferDirect(K,V,j,H,R,_e),H.side=li,H.needsUpdate=!0,x.renderBufferDirect(K,V,j,H,R,_e),H.side=Kt):x.renderBufferDirect(K,V,j,H,R,_e),R.onAfterRender(x,V,K,j,H,_e)}function rn(R,V,K){V.isScene!==!0&&(V=Ye);const j=Ue.get(R),H=d.state.lights,_e=d.state.shadowsArray,Ie=H.state.version,Be=Se.getParameters(R,H.state,_e,V,K),He=Se.getProgramCacheKey(Be);let L=j.programs;j.environment=R.isMeshStandardMaterial?V.environment:null,j.fog=V.fog,j.envMap=(R.isMeshStandardMaterial?q:w).get(R.envMap||j.environment),j.envMapRotation=j.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,L===void 0&&(R.addEventListener("dispose",je),L=new Map,j.programs=L);let B=L.get(He);if(B!==void 0){if(j.currentProgram===B&&j.lightsStateVersion===Ie)return Wn(R,Be),B}else Be.uniforms=Se.getUniforms(R),R.onBeforeCompile(Be,x),B=Se.acquireProgram(Be,He),L.set(He,B),j.uniforms=Be.uniforms;const W=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(W.clippingPlanes=de.uniform),Wn(R,Be),j.needsLights=lo(R),j.lightsStateVersion=Ie,j.needsLights&&(W.ambientLightColor.value=H.state.ambient,W.lightProbe.value=H.state.probe,W.directionalLights.value=H.state.directional,W.directionalLightShadows.value=H.state.directionalShadow,W.spotLights.value=H.state.spot,W.spotLightShadows.value=H.state.spotShadow,W.rectAreaLights.value=H.state.rectArea,W.ltc_1.value=H.state.rectAreaLTC1,W.ltc_2.value=H.state.rectAreaLTC2,W.pointLights.value=H.state.point,W.pointLightShadows.value=H.state.pointShadow,W.hemisphereLights.value=H.state.hemi,W.directionalShadowMap.value=H.state.directionalShadowMap,W.directionalShadowMatrix.value=H.state.directionalShadowMatrix,W.spotShadowMap.value=H.state.spotShadowMap,W.spotLightMatrix.value=H.state.spotLightMatrix,W.spotLightMap.value=H.state.spotLightMap,W.pointShadowMap.value=H.state.pointShadowMap,W.pointShadowMatrix.value=H.state.pointShadowMatrix),j.currentProgram=B,j.uniformsList=null,B}function ui(R){if(R.uniformsList===null){const V=R.currentProgram.getUniforms();R.uniformsList=zr.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Wn(R,V){const K=Ue.get(R);K.outputColorSpace=V.outputColorSpace,K.batching=V.batching,K.batchingColor=V.batchingColor,K.instancing=V.instancing,K.instancingColor=V.instancingColor,K.instancingMorph=V.instancingMorph,K.skinning=V.skinning,K.morphTargets=V.morphTargets,K.morphNormals=V.morphNormals,K.morphColors=V.morphColors,K.morphTargetsCount=V.morphTargetsCount,K.numClippingPlanes=V.numClippingPlanes,K.numIntersection=V.numClipIntersection,K.vertexAlphas=V.vertexAlphas,K.vertexTangents=V.vertexTangents,K.toneMapping=V.toneMapping}function di(R,V,K,j,H){V.isScene!==!0&&(V=Ye),D.resetTextureUnits();const _e=V.fog,Ie=j.isMeshStandardMaterial?V.environment:null,Be=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:vs,He=(j.isMeshStandardMaterial?q:w).get(j.envMap||Ie),L=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,B=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),W=!!K.morphAttributes.position,J=!!K.morphAttributes.normal,ue=!!K.morphAttributes.color;let Te=oi;j.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Te=x.toneMapping);const Ve=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Je=Ve!==void 0?Ve.length:0,Ne=Ue.get(j),Ft=d.state.lights;if(oe===!0&&(ge===!0||R!==v)){const on=R===v&&j.id===M;de.setState(j,R,on)}let rt=!1;j.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Ft.state.version||Ne.outputColorSpace!==Be||H.isBatchedMesh&&Ne.batching===!1||!H.isBatchedMesh&&Ne.batching===!0||H.isBatchedMesh&&Ne.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ne.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ne.instancing===!1||!H.isInstancedMesh&&Ne.instancing===!0||H.isSkinnedMesh&&Ne.skinning===!1||!H.isSkinnedMesh&&Ne.skinning===!0||H.isInstancedMesh&&Ne.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ne.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ne.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ne.instancingMorph===!1&&H.morphTexture!==null||Ne.envMap!==He||j.fog===!0&&Ne.fog!==_e||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==de.numPlanes||Ne.numIntersection!==de.numIntersection)||Ne.vertexAlphas!==L||Ne.vertexTangents!==B||Ne.morphTargets!==W||Ne.morphNormals!==J||Ne.morphColors!==ue||Ne.toneMapping!==Te||Ne.morphTargetsCount!==Je)&&(rt=!0):(rt=!0,Ne.__version=j.version);let Jt=Ne.currentProgram;rt===!0&&(Jt=rn(j,V,H));let zi=!1,Qt=!1,ws=!1;const _t=Jt.getUniforms(),Mn=Ne.uniforms;if(Ee.useProgram(Jt.program)&&(zi=!0,Qt=!0,ws=!0),j.id!==M&&(M=j.id,Qt=!0),zi||v!==R){Ee.buffers.depth.getReversed()?(he.copy(R.projectionMatrix),Mf(he),Sf(he),_t.setValue(U,"projectionMatrix",he)):_t.setValue(U,"projectionMatrix",R.projectionMatrix),_t.setValue(U,"viewMatrix",R.matrixWorldInverse);const $n=_t.map.cameraPosition;$n!==void 0&&$n.setValue(U,re.setFromMatrixPosition(R.matrixWorld)),De.logarithmicDepthBuffer&&_t.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&_t.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),v!==R&&(v=R,Qt=!0,ws=!0)}if(H.isSkinnedMesh){_t.setOptional(U,H,"bindMatrix"),_t.setOptional(U,H,"bindMatrixInverse");const on=H.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),_t.setValue(U,"boneTexture",on.boneTexture,D))}H.isBatchedMesh&&(_t.setOptional(U,H,"batchingTexture"),_t.setValue(U,"batchingTexture",H._matricesTexture,D),_t.setOptional(U,H,"batchingIdTexture"),_t.setValue(U,"batchingIdTexture",H._indirectTexture,D),_t.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&_t.setValue(U,"batchingColorTexture",H._colorsTexture,D));const Ts=K.morphAttributes;if((Ts.position!==void 0||Ts.normal!==void 0||Ts.color!==void 0)&&Xe.update(H,K,Jt),(Qt||Ne.receiveShadow!==H.receiveShadow)&&(Ne.receiveShadow=H.receiveShadow,_t.setValue(U,"receiveShadow",H.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Mn.envMap.value=He,Mn.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&V.environment!==null&&(Mn.envMapIntensity.value=V.environmentIntensity),Qt&&(_t.setValue(U,"toneMappingExposure",x.toneMappingExposure),Ne.needsLights&&ao(Mn,ws),_e&&j.fog===!0&&Me.refreshFogUniforms(Mn,_e),Me.refreshMaterialUniforms(Mn,j,G,X,d.state.transmissionRenderTarget[R.id]),zr.upload(U,ui(Ne),Mn,D)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(zr.upload(U,ui(Ne),Mn,D),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&_t.setValue(U,"center",H.center),_t.setValue(U,"modelViewMatrix",H.modelViewMatrix),_t.setValue(U,"normalMatrix",H.normalMatrix),_t.setValue(U,"modelMatrix",H.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const on=j.uniformsGroups;for(let $n=0,qn=on.length;$n<qn;$n++){const dl=on[$n];k.update(dl,Jt),k.bind(dl,Jt)}}return Jt}function ao(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function lo(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(R,V,K){Ue.get(R.texture).__webglTexture=V,Ue.get(R.depthTexture).__webglTexture=K;const j=Ue.get(R);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=K===void 0,j.__autoAllocateDepthBuffer||fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,V){const K=Ue.get(R);K.__webglFramebuffer=V,K.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,K=0){I=R,P=V,A=K;let j=!0,H=null,_e=!1,Ie=!1;if(R){const He=Ue.get(R);if(He.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(U.FRAMEBUFFER,null),j=!1;else if(He.__webglFramebuffer===void 0)D.setupRenderTarget(R);else if(He.__hasExternalTextures)D.rebindTextures(R,Ue.get(R.texture).__webglTexture,Ue.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const W=R.depthTexture;if(He.__boundDepthTexture!==W){if(W!==null&&Ue.has(W)&&(R.width!==W.image.width||R.height!==W.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(R)}}const L=R.texture;(L.isData3DTexture||L.isDataArrayTexture||L.isCompressedArrayTexture)&&(Ie=!0);const B=Ue.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(B[V])?H=B[V][K]:H=B[V],_e=!0):R.samples>0&&D.useMultisampledRTT(R)===!1?H=Ue.get(R).__webglMultisampledFramebuffer:Array.isArray(B)?H=B[K]:H=B,T.copy(R.viewport),C.copy(R.scissor),b=R.scissorTest}else T.copy(me).multiplyScalar(G).floor(),C.copy(Ae).multiplyScalar(G).floor(),b=ke;if(Ee.bindFramebuffer(U.FRAMEBUFFER,H)&&j&&Ee.drawBuffers(R,H),Ee.viewport(T),Ee.scissor(C),Ee.setScissorTest(b),_e){const He=Ue.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+V,He.__webglTexture,K)}else if(Ie){const He=Ue.get(R.texture),L=V||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,He.__webglTexture,K||0,L)}M=-1},this.readRenderTargetPixels=function(R,V,K,j,H,_e,Ie){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=Ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&(Be=Be[Ie]),Be){Ee.bindFramebuffer(U.FRAMEBUFFER,Be);try{const He=R.texture,L=He.format,B=He.type;if(!De.textureFormatReadable(L)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(B)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-j&&K>=0&&K<=R.height-H&&U.readPixels(V,K,j,H,$e.convert(L),$e.convert(B),_e)}finally{const He=I!==null?Ue.get(I).__webglFramebuffer:null;Ee.bindFramebuffer(U.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(R,V,K,j,H,_e,Ie){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=Ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&(Be=Be[Ie]),Be){const He=R.texture,L=He.format,B=He.type;if(!De.textureFormatReadable(L))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(B))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=R.width-j&&K>=0&&K<=R.height-H){Ee.bindFramebuffer(U.FRAMEBUFFER,Be);const W=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,W),U.bufferData(U.PIXEL_PACK_BUFFER,_e.byteLength,U.STREAM_READ),U.readPixels(V,K,j,H,$e.convert(L),$e.convert(B),0);const J=I!==null?Ue.get(I).__webglFramebuffer:null;Ee.bindFramebuffer(U.FRAMEBUFFER,J);const ue=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await yf(U,ue,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,W),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,_e),U.deleteBuffer(W),U.deleteSync(ue),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,V=null,K=0){R.isTexture!==!0&&(zs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,R=arguments[1]);const j=Math.pow(2,-K),H=Math.floor(R.image.width*j),_e=Math.floor(R.image.height*j),Ie=V!==null?V.x:0,Be=V!==null?V.y:0;D.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,K,0,0,Ie,Be,H,_e),Ee.unbindTexture()},this.copyTextureToTexture=function(R,V,K=null,j=null,H=0){R.isTexture!==!0&&(zs("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,R=arguments[1],V=arguments[2],H=arguments[3]||0,K=null);let _e,Ie,Be,He,L,B,W,J,ue;const Te=R.isCompressedTexture?R.mipmaps[H]:R.image;K!==null?(_e=K.max.x-K.min.x,Ie=K.max.y-K.min.y,Be=K.isBox3?K.max.z-K.min.z:1,He=K.min.x,L=K.min.y,B=K.isBox3?K.min.z:0):(_e=Te.width,Ie=Te.height,Be=Te.depth||1,He=0,L=0,B=0),j!==null?(W=j.x,J=j.y,ue=j.z):(W=0,J=0,ue=0);const Ve=$e.convert(V.format),Je=$e.convert(V.type);let Ne;V.isData3DTexture?(D.setTexture3D(V,0),Ne=U.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(D.setTexture2DArray(V,0),Ne=U.TEXTURE_2D_ARRAY):(D.setTexture2D(V,0),Ne=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,V.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,V.unpackAlignment);const Ft=U.getParameter(U.UNPACK_ROW_LENGTH),rt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Jt=U.getParameter(U.UNPACK_SKIP_PIXELS),zi=U.getParameter(U.UNPACK_SKIP_ROWS),Qt=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Te.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Te.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,He),U.pixelStorei(U.UNPACK_SKIP_ROWS,L),U.pixelStorei(U.UNPACK_SKIP_IMAGES,B);const ws=R.isDataArrayTexture||R.isData3DTexture,_t=V.isDataArrayTexture||V.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const Mn=Ue.get(R),Ts=Ue.get(V),on=Ue.get(Mn.__renderTarget),$n=Ue.get(Ts.__renderTarget);Ee.bindFramebuffer(U.READ_FRAMEBUFFER,on.__webglFramebuffer),Ee.bindFramebuffer(U.DRAW_FRAMEBUFFER,$n.__webglFramebuffer);for(let qn=0;qn<Be;qn++)ws&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ue.get(R).__webglTexture,H,B+qn),R.isDepthTexture?(_t&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ue.get(V).__webglTexture,H,ue+qn),U.blitFramebuffer(He,L,_e,Ie,W,J,_e,Ie,U.DEPTH_BUFFER_BIT,U.NEAREST)):_t?U.copyTexSubImage3D(Ne,H,W,J,ue+qn,He,L,_e,Ie):U.copyTexSubImage2D(Ne,H,W,J,ue+qn,He,L,_e,Ie);Ee.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else _t?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(Ne,H,W,J,ue,_e,Ie,Be,Ve,Je,Te.data):V.isCompressedArrayTexture?U.compressedTexSubImage3D(Ne,H,W,J,ue,_e,Ie,Be,Ve,Te.data):U.texSubImage3D(Ne,H,W,J,ue,_e,Ie,Be,Ve,Je,Te):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,H,W,J,_e,Ie,Ve,Je,Te.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,H,W,J,Te.width,Te.height,Ve,Te.data):U.texSubImage2D(U.TEXTURE_2D,H,W,J,_e,Ie,Ve,Je,Te);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ft),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,rt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Jt),U.pixelStorei(U.UNPACK_SKIP_ROWS,zi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Qt),H===0&&V.generateMipmaps&&U.generateMipmap(Ne),Ee.unbindTexture()},this.copyTextureToTexture3D=function(R,V,K=null,j=null,H=0){return R.isTexture!==!0&&(zs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,j=arguments[1]||null,R=arguments[2],V=arguments[3],H=arguments[4]||0),zs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,V,K,j,H)},this.initRenderTarget=function(R){Ue.get(R).__webglFramebuffer===void 0&&D.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?D.setTextureCube(R,0):R.isData3DTexture?D.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?D.setTexture2DArray(R,0):D.setTexture2D(R,0),Ee.unbindTexture()},this.resetState=function(){P=0,A=0,I=null,Ee.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}class ol extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Iv extends Bt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=sn,this.minFilter=sn,this.generateMipmaps=!1,this.needsUpdate=!0}}class Dv extends Bt{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class wn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let s=0;const r=i.length;let o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const h=i[s],f=i[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new xe:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new F,s=[],r=[],o=[],a=new F,l=new xt;for(let p=0;p<=e;p++){const g=p/e;s[p]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ct(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Ct(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class al extends wn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new xe){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Uv extends al{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ll(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){const o=r*r,a=o*r;return n+e*r+t*o+i*a}}}const Ar=new F,Oo=new ll,ko=new ll,Bo=new ll;class Nv extends wn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new F){const i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ar.subVectors(s[0],s[1]).add(s[0]),c=Ar);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ar.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ar),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Oo.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,y,m),ko.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,y,m),Bo.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(Oo.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ko.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Bo.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Oo.calc(l),ko.calc(l),Bo.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function vc(n,e,t,i,s){const r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Fv(n,e){const t=1-n;return t*t*e}function zv(n,e){return 2*(1-n)*n*e}function Ov(n,e){return n*n*e}function Gs(n,e,t,i){return Fv(n,e)+zv(n,t)+Ov(n,i)}function kv(n,e){const t=1-n;return t*t*t*e}function Bv(n,e){const t=1-n;return 3*t*t*n*e}function Hv(n,e){return 3*(1-n)*n*n*e}function Vv(n,e){return n*n*n*e}function Ws(n,e,t,i,s){return kv(n,e)+Bv(n,t)+Hv(n,i)+Vv(n,s)}class Xh extends wn{constructor(e=new xe,t=new xe,i=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new xe){const i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ws(e,s.x,r.x,o.x,a.x),Ws(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Gv extends wn{constructor(e=new F,t=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new F){const i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ws(e,s.x,r.x,o.x,a.x),Ws(e,s.y,r.y,o.y,a.y),Ws(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Yh extends wn{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wv extends wn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jh extends wn{constructor(e=new xe,t=new xe,i=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new xe){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Gs(e,s.x,r.x,o.x),Gs(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $v extends wn{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Gs(e,s.x,r.x,o.x),Gs(e,s.y,r.y,o.y),Gs(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Kh extends wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){const i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(vc(a,l.x,c.x,h.x,u.x),vc(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new xe().fromArray(s))}return this}}var Ba=Object.freeze({__proto__:null,ArcCurve:Uv,CatmullRomCurve3:Nv,CubicBezierCurve:Xh,CubicBezierCurve3:Gv,EllipseCurve:al,LineCurve:Yh,LineCurve3:Wv,QuadraticBezierCurve:jh,QuadraticBezierCurve3:$v,SplineCurve:Kh});class qv extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ba[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new Ba[s.type]().fromJSON(s))}return this}}class _c extends qv{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Yh(this.currentPoint.clone(),new xe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new jh(this.currentPoint.clone(),new xe(e,t),new xe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){const a=new Xh(this.currentPoint.clone(),new xe(e,t),new xe(i,s),new xe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Kh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){const c=new al(e,t,i,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class nr extends qt{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Ct(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/t,u=new F,f=new xe,p=new F,g=new F,y=new F;let m=0,d=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,d=e[_+1].y-e[_].y,p.x=d*1,p.y=-m,p.z=d*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:m=e[_+1].x-e[_].x,d=e[_+1].y-e[_].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(g)}for(let _=0;_<=t;_++){const S=i+_*h*s,x=Math.sin(S),N=Math.cos(S);for(let P=0;P<=e.length-1;P++){u.x=e[P].x*x,u.y=e[P].y,u.z=e[P].x*N,o.push(u.x,u.y,u.z),f.x=_/t,f.y=P/(e.length-1),a.push(f.x,f.y);const A=l[3*P+0]*x,I=l[3*P+1],M=l[3*P+0]*N;c.push(A,I,M)}}for(let _=0;_<t;_++)for(let S=0;S<e.length-1;S++){const x=S+_*e.length,N=x,P=x+e.length,A=x+e.length+1,I=x+1;r.push(N,P,I),r.push(A,I,P)}this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("uv",new gt(a,2)),this.setAttribute("normal",new gt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nr(e.points,e.segments,e.phiStart,e.phiLength)}}class cl extends qt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new F,h=new xe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const p=i+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class so extends qt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],p=[];let g=0;const y=[],m=i/2;let d=0;_(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(p,2));function _(){const x=new F,N=new F;let P=0;const A=(t-e)/i;for(let I=0;I<=r;I++){const M=[],v=I/r,T=v*(t-e)+e;for(let C=0;C<=s;C++){const b=C/s,E=b*l+a,O=Math.sin(E),z=Math.cos(E);N.x=T*O,N.y=-v*i+m,N.z=T*z,u.push(N.x,N.y,N.z),x.set(O,A,z).normalize(),f.push(x.x,x.y,x.z),p.push(b,1-v),M.push(g++)}y.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){const v=y[M][I],T=y[M+1][I],C=y[M+1][I+1],b=y[M][I+1];(e>0||M!==0)&&(h.push(v,T,b),P+=3),(t>0||M!==r-1)&&(h.push(T,C,b),P+=3)}c.addGroup(d,P,0),d+=P}function S(x){const N=g,P=new xe,A=new F;let I=0;const M=x===!0?e:t,v=x===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,m*v,0),f.push(0,v,0),p.push(.5,.5),g++;const T=g;for(let C=0;C<=s;C++){const E=C/s*l+a,O=Math.cos(E),z=Math.sin(E);A.x=M*z,A.y=m*v,A.z=M*O,u.push(A.x,A.y,A.z),f.push(0,v,0),P.x=O*.5+.5,P.y=z*.5*v+.5,p.push(P.x,P.y),g++}for(let C=0;C<s;C++){const b=N+C,E=T+C;x===!0?h.push(E,E+1,b):h.push(E+1,E,b),I+=3}c.addGroup(d,I,x===!0?1:2),d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new so(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class hl extends _c{constructor(e){super(e),this.uuid=Ui(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new _c().fromJSON(s))}return this}}const Xv={triangulate:function(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=Zh(n,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,p;if(i&&(r=Jv(n,e,r,t)),n.length>80*t){a=c=n[0],l=h=n[1];for(let g=t;g<s;g+=t)u=n[g],f=n[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return Ks(r,o,t,a,l,p,0),o}};function Zh(n,e,t,i,s){let r,o;if(s===c_(n,e,t,i)>0)for(r=e;r<t;r+=i)o=xc(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=xc(r,n[r],n[r+1],o);return o&&ro(o,o.next)&&(Js(o),o=o.next),o}function Di(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ro(t,t.next)||Mt(t.prev,t,t.next)===0)){if(Js(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ks(n,e,t,i,s,r,o){if(!n)return;!o&&r&&i_(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?jv(n,i,s,r):Yv(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Js(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Kv(Di(n),e,t),Ks(n,e,t,i,s,r,2)):o===2&&Zv(n,e,t,i,s,r):Ks(Di(n),e,t,i,s,r,1);break}}}function Yv(n){const e=n.prev,t=n,i=n.next;if(Mt(e,t,i)>=0)return!1;const s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c;let g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&rs(s,a,r,l,o,c,g.x,g.y)&&Mt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function jv(n,e,t,i){const s=n.prev,r=n,o=n.next;if(Mt(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,y=a>l?a>c?a:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,d=Ha(p,g,e,t,i),_=Ha(y,m,e,t,i);let S=n.prevZ,x=n.nextZ;for(;S&&S.z>=d&&x&&x.z<=_;){if(S.x>=p&&S.x<=y&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&rs(a,h,l,u,c,f,S.x,S.y)&&Mt(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=p&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&rs(a,h,l,u,c,f,x.x,x.y)&&Mt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=d;){if(S.x>=p&&S.x<=y&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&rs(a,h,l,u,c,f,S.x,S.y)&&Mt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=_;){if(x.x>=p&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&rs(a,h,l,u,c,f,x.x,x.y)&&Mt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Kv(n,e,t){let i=n;do{const s=i.prev,r=i.next.next;!ro(s,r)&&Jh(s,i,i.next,r)&&Zs(s,r)&&Zs(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Js(i),Js(i.next),i=n=r),i=i.next}while(i!==n);return Di(i)}function Zv(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&o_(o,a)){let l=Qh(o,a);o=Di(o,o.next),l=Di(l,l.next),Ks(o,e,t,i,s,r,0),Ks(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Jv(n,e,t,i){const s=[];let r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=Zh(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(r_(c));for(s.sort(Qv),r=0;r<s.length;r++)t=e_(s[r],t);return t}function Qv(n,e){return n.x-e.x}function e_(n,e){const t=t_(n,e);if(!t)return e;const i=Qh(t,n);return Di(i,i.next),Di(t,t.next)}function t_(n,e){let t=e,i=-1/0,s;const r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&rs(o<c?r:i,o,l,c,o<c?i:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Zs(t,n)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&n_(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function n_(n,e){return Mt(n.prev,n,e.prev)<0&&Mt(e.next,n,n.next)<0}function i_(n,e,t,i){let s=n;do s.z===0&&(s.z=Ha(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,s_(s)}function s_(n){let e,t,i,s,r,o,a,l,c=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(o>1);return n}function Ha(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function r_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function rs(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function o_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!a_(n,e)&&(Zs(n,e)&&Zs(e,n)&&l_(n,e)&&(Mt(n.prev,n,e.prev)||Mt(n,e.prev,e))||ro(n,e)&&Mt(n.prev,n,n.next)>0&&Mt(e.prev,e,e.next)>0)}function Mt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ro(n,e){return n.x===e.x&&n.y===e.y}function Jh(n,e,t,i){const s=Rr(Mt(n,e,t)),r=Rr(Mt(n,e,i)),o=Rr(Mt(t,i,n)),a=Rr(Mt(t,i,e));return!!(s!==r&&o!==a||s===0&&Cr(n,t,e)||r===0&&Cr(n,i,e)||o===0&&Cr(t,n,i)||a===0&&Cr(t,e,i))}function Cr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Rr(n){return n>0?1:n<0?-1:0}function a_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Jh(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Zs(n,e){return Mt(n.prev,n,n.next)<0?Mt(n,e,n.next)>=0&&Mt(n,n.prev,e)>=0:Mt(n,e,n.prev)<0||Mt(n,n.next,e)<0}function l_(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Qh(n,e){const t=new Va(n.i,n.x,n.y),i=new Va(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function xc(n,e,t,i){const s=new Va(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Js(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Va(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function c_(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class $s{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return $s.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];yc(e),Mc(i,e);let o=e.length;t.forEach(yc);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Mc(i,t[l]);const a=Xv.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function yc(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Mc(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class oo extends qt{constructor(e=new hl([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new gt(s,3)),this.setAttribute("uv",new gt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:h_;let S,x=!1,N,P,A,I;d&&(S=d.getSpacedPoints(h),x=!0,f=!1,N=d.computeFrenetFrames(h,!1),P=new F,A=new F,I=new F),f||(m=0,p=0,g=0,y=0);const M=a.extractPoints(c);let v=M.shape;const T=M.holes;if(!$s.isClockWise(v)){v=v.reverse();for(let ne=0,ae=T.length;ne<ae;ne++){const U=T[ne];$s.isClockWise(U)&&(T[ne]=U.reverse())}}const b=$s.triangulateShape(v,T),E=v;for(let ne=0,ae=T.length;ne<ae;ne++){const U=T[ne];v=v.concat(U)}function O(ne,ae,U){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(ae,U)}const z=v.length,X=b.length;function G(ne,ae,U){let Oe,fe,De;const Ee=ne.x-ae.x,qe=ne.y-ae.y,Ue=U.x-ne.x,D=U.y-ne.y,w=Ee*Ee+qe*qe,q=Ee*D-qe*Ue;if(Math.abs(q)>Number.EPSILON){const ie=Math.sqrt(w),te=Math.sqrt(Ue*Ue+D*D),Q=ae.x-qe/ie,Se=ae.y+Ee/ie,Me=U.x-D/te,pe=U.y+Ue/te,Qe=((Me-Q)*D-(pe-Se)*Ue)/(Ee*D-qe*Ue);Oe=Q+Ee*Qe-ne.x,fe=Se+qe*Qe-ne.y;const de=Oe*Oe+fe*fe;if(de<=2)return new xe(Oe,fe);De=Math.sqrt(de/2)}else{let ie=!1;Ee>Number.EPSILON?Ue>Number.EPSILON&&(ie=!0):Ee<-Number.EPSILON?Ue<-Number.EPSILON&&(ie=!0):Math.sign(qe)===Math.sign(D)&&(ie=!0),ie?(Oe=-qe,fe=Ee,De=Math.sqrt(w)):(Oe=Ee,fe=qe,De=Math.sqrt(w/2))}return new xe(Oe/De,fe/De)}const $=[];for(let ne=0,ae=E.length,U=ae-1,Oe=ne+1;ne<ae;ne++,U++,Oe++)U===ae&&(U=0),Oe===ae&&(Oe=0),$[ne]=G(E[ne],E[U],E[Oe]);const ce=[];let me,Ae=$.concat();for(let ne=0,ae=T.length;ne<ae;ne++){const U=T[ne];me=[];for(let Oe=0,fe=U.length,De=fe-1,Ee=Oe+1;Oe<fe;Oe++,De++,Ee++)De===fe&&(De=0),Ee===fe&&(Ee=0),me[Oe]=G(U[Oe],U[De],U[Ee]);ce.push(me),Ae=Ae.concat(me)}for(let ne=0;ne<m;ne++){const ae=ne/m,U=p*Math.cos(ae*Math.PI/2),Oe=g*Math.sin(ae*Math.PI/2)+y;for(let fe=0,De=E.length;fe<De;fe++){const Ee=O(E[fe],$[fe],Oe);he(Ee.x,Ee.y,-U)}for(let fe=0,De=T.length;fe<De;fe++){const Ee=T[fe];me=ce[fe];for(let qe=0,Ue=Ee.length;qe<Ue;qe++){const D=O(Ee[qe],me[qe],Oe);he(D.x,D.y,-U)}}}const ke=g+y;for(let ne=0;ne<z;ne++){const ae=f?O(v[ne],Ae[ne],ke):v[ne];x?(A.copy(N.normals[0]).multiplyScalar(ae.x),P.copy(N.binormals[0]).multiplyScalar(ae.y),I.copy(S[0]).add(A).add(P),he(I.x,I.y,I.z)):he(ae.x,ae.y,0)}for(let ne=1;ne<=h;ne++)for(let ae=0;ae<z;ae++){const U=f?O(v[ae],Ae[ae],ke):v[ae];x?(A.copy(N.normals[ne]).multiplyScalar(U.x),P.copy(N.binormals[ne]).multiplyScalar(U.y),I.copy(S[ne]).add(A).add(P),he(I.x,I.y,I.z)):he(U.x,U.y,u/h*ne)}for(let ne=m-1;ne>=0;ne--){const ae=ne/m,U=p*Math.cos(ae*Math.PI/2),Oe=g*Math.sin(ae*Math.PI/2)+y;for(let fe=0,De=E.length;fe<De;fe++){const Ee=O(E[fe],$[fe],Oe);he(Ee.x,Ee.y,u+U)}for(let fe=0,De=T.length;fe<De;fe++){const Ee=T[fe];me=ce[fe];for(let qe=0,Ue=Ee.length;qe<Ue;qe++){const D=O(Ee[qe],me[qe],Oe);x?he(D.x,D.y+S[h-1].y,S[h-1].x+U):he(D.x,D.y,u+U)}}}Y(),oe();function Y(){const ne=s.length/3;if(f){let ae=0,U=z*ae;for(let Oe=0;Oe<X;Oe++){const fe=b[Oe];be(fe[2]+U,fe[1]+U,fe[0]+U)}ae=h+m*2,U=z*ae;for(let Oe=0;Oe<X;Oe++){const fe=b[Oe];be(fe[0]+U,fe[1]+U,fe[2]+U)}}else{for(let ae=0;ae<X;ae++){const U=b[ae];be(U[2],U[1],U[0])}for(let ae=0;ae<X;ae++){const U=b[ae];be(U[0]+z*h,U[1]+z*h,U[2]+z*h)}}i.addGroup(ne,s.length/3-ne,0)}function oe(){const ne=s.length/3;let ae=0;ge(E,ae),ae+=E.length;for(let U=0,Oe=T.length;U<Oe;U++){const fe=T[U];ge(fe,ae),ae+=fe.length}i.addGroup(ne,s.length/3-ne,1)}function ge(ne,ae){let U=ne.length;for(;--U>=0;){const Oe=U;let fe=U-1;fe<0&&(fe=ne.length-1);for(let De=0,Ee=h+m*2;De<Ee;De++){const qe=z*De,Ue=z*(De+1),D=ae+Oe+qe,w=ae+fe+qe,q=ae+fe+Ue,ie=ae+Oe+Ue;re(D,w,q,ie)}}}function he(ne,ae,U){l.push(ne),l.push(ae),l.push(U)}function be(ne,ae,U){we(ne),we(ae),we(U);const Oe=s.length/3,fe=_.generateTopUV(i,s,Oe-3,Oe-2,Oe-1);Ye(fe[0]),Ye(fe[1]),Ye(fe[2])}function re(ne,ae,U,Oe){we(ne),we(ae),we(Oe),we(ae),we(U),we(Oe);const fe=s.length/3,De=_.generateSideWallUV(i,s,fe-6,fe-3,fe-2,fe-1);Ye(De[0]),Ye(De[1]),Ye(De[3]),Ye(De[1]),Ye(De[2]),Ye(De[3])}function we(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function Ye(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return u_(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];i.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ba[s.type]().fromJSON(s)),new oo(i,e.options)}}const h_={generateTopUV:function(n,e,t,i,s){const r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new xe(r,o),new xe(a,l),new xe(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],p=e[s*3+1],g=e[s*3+2],y=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new xe(o,1-l),new xe(c,1-u),new xe(f,1-g),new xe(y,1-d)]:[new xe(a,1-l),new xe(h,1-u),new xe(p,1-g),new xe(m,1-d)]}};function u_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Vn extends qt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new F,f=new F,p=[],g=[],y=[],m=[];for(let d=0;d<=i;d++){const _=[],S=d/i;let x=0;d===0&&o===0?x=.5/t:d===i&&l===Math.PI&&(x=-.5/t);for(let N=0;N<=t;N++){const P=N/t;u.x=-e*Math.cos(s+P*r)*Math.sin(o+S*a),u.y=e*Math.cos(o+S*a),u.z=e*Math.sin(s+P*r)*Math.sin(o+S*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(P+x,1-S),_.push(c++)}h.push(_)}for(let d=0;d<i;d++)for(let _=0;_<t;_++){const S=h[d][_+1],x=h[d][_],N=h[d+1][_],P=h[d+1][_+1];(d!==0||o>0)&&p.push(S,x,P),(d!==i-1||l<Math.PI)&&p.push(x,N,P)}this.setIndex(p),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(y,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ir extends qt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new F,u=new F,f=new F;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){const y=g/s*r,m=p/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(y),u.y=(e+t*Math.cos(m))*Math.sin(y),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){const y=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,_=(s+1)*p+g;o.push(y,m,_),o.push(m,d,_)}this.setIndex(o),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ir(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class yn extends tr{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rh,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class eu extends yn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class ul extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class d_ extends ul{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ho=new xt,Sc=new F,bc=new F;class tu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new il,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Sc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sc),bc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bc),t.updateMatrixWorld(),Ho.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ho),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ho)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ec=new xt,Is=new F,Vo=new F;class f_ extends tu{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xe(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Is.setFromMatrixPosition(e.matrixWorld),i.position.copy(Is),Vo.copy(i.position),Vo.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Vo),i.updateMatrixWorld(),s.makeTranslation(-Is.x,-Is.y,-Is.z),Ec.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ec)}}class nu extends ul{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new f_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class p_ extends tu{constructor(){super(new sl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wc extends ul{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new p_}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class m_{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Tc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Tc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Tc(){return performance.now()}const Ac=new xt;class g_{constructor(e,t,i=0,s=1/0){this.ray=new Uh(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new nl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ac.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ac),this}intersectObject(e,t=!0,i=[]){return Ga(e,this,i,t),i.sort(Cc),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Ga(e[s],this,i,t);return i.sort(Cc),i}}function Cc(n,e){return n.distance-e.distance}function Ga(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Ga(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qa);class v_ extends ol{constructor(){super();const e=new Hn;e.deleteAttribute("uv");const t=new yn({side:$t}),i=new yn,s=new nu(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new ht(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new ht(e,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new ht(e,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new ht(e,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new ht(e,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new ht(e,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new ht(e,i);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const f=new ht(e,Ji(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const p=new ht(e,Ji(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const g=new ht(e,Ji(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const y=new ht(e,Ji(43));y.position.set(-.462,8.89,14.52),y.scale.set(4.38,5.441,.088),this.add(y);const m=new ht(e,Ji(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const d=new ht(e,Ji(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Ji(n){const e=new Ni;return e.color.setScalar(n),e}const In=24,Rc=14,__=`
uniform vec2 uView; // 画布的 CSS 尺寸
void main() {
  // 顶点给的直接是画布上的 CSS 像素坐标（y 朝下）
  gl_Position = vec4(position.x / uView.x * 2.0 - 1.0, 1.0 - position.y / uView.y * 2.0, 0.0, 1.0);
}
`,x_=`
uniform sampler2D uTex; // 从画布里拷出来的、框四边附近的画面
uniform vec4 uTexRect;  // 它在画布缓冲区里的位置和大小（像素，y 朝上）
uniform vec2 uBuf;      // 画布缓冲区多大（像素）
uniform float uS;       // 一个 CSS 像素是几个缓冲区像素
uniform vec2 uView;     // 画布的 CSS 尺寸
uniform vec4 uOut;      // 框的外沿：左、上、右、下（CSS px，y 朝下，下同）
uniform float uR;       // 外沿的圆角
uniform float uB;       // 玻璃边多宽
uniform vec3 uBg1;      // 窗口底色那条径向渐变的两个颜色（base.css 的 --bg、--bg-deep）
uniform vec3 uBg2;
uniform vec2 uLight;    // 光从哪边来（屏幕上的方向，y 朝下）
uniform float uPlain;   // 1 =「降低透明度」：玻璃边画成实的白

const float BEND = 9.0; // 最外沿把外面多远的画面吸进来
const float FALL = 7.0; // 影子离框多远淡到 1/e

// 画布上某一点（CSS px，y 朝下）的颜色，预乘过透明度
vec4 tap(vec2 p) {
  vec2 b = vec2(p.x * uS, uBuf.y - p.y * uS);
  return texture2D(uTex, (b - uTexRect.xy) / uTexRect.zw);
}

// 小半径的模糊：中间一点加一圈六点
vec4 frosted(vec2 p, float r) {
  vec4 c = tap(p) * 2.0;
  c += tap(p + vec2(r, 0.0));
  c += tap(p - vec2(r, 0.0));
  c += tap(p + vec2(0.5, 0.866) * r);
  c += tap(p - vec2(0.5, 0.866) * r);
  c += tap(p + vec2(0.5, -0.866) * r);
  c += tap(p - vec2(0.5, -0.866) * r);
  return c * 0.125;
}

// 画布是透明底：空的地方露出的是窗口自己的底色
vec3 backdrop(vec2 p) {
  float gr = length((p - vec2(0.68, 0.08) * uView) / (vec2(1.2, 0.9) * uView));
  return gr < 0.52 ? mix(vec3(1.0), uBg1, gr / 0.52) : mix(uBg1, uBg2, min((gr - 0.52) / 0.48, 1.0));
}

// 离框外沿多远（往里为正、外面为负），n 是那一处朝外的方向。四边是直的，四角是圆弧
float edge(vec2 p, out vec2 n) {
  vec2 d = p - 0.5 * (uOut.xy + uOut.zw);
  vec2 k = abs(d) - 0.5 * (uOut.zw - uOut.xy) + uR;
  if (k.x > 0.0 && k.y > 0.0) {
    float l = max(length(k), 1e-4);
    n = sign(d) * k / l;
    return uR - l;
  }
  if (k.x > k.y) {
    n = vec2(sign(d.x), 0.0);
    return uR - k.x;
  }
  n = vec2(0.0, sign(d.y));
  return uR - k.y;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uBuf.y - gl_FragCoord.y) / uS;
  vec2 n;
  float t = edge(p, n);
  if (t > uB + 2.0) discard; // 框里面：窗口在这里是挖空的（多画 2px，给挖空那条边的抗锯齿垫底）
  float cover = clamp(t * uS + 0.5, 0.0, 1.0); // 外沿留一个像素的抗锯齿

  // 影子：整个框往下偏 4px 的样子，离得越远越淡，只露在框外面
  vec2 m;
  float shade = 0.08 * exp(-max(-edge(p - vec2(0.0, 4.0), m), 0.0) / FALL);

  vec3 col = vec3(1.0);
  if (uPlain < 0.5 && cover > 0.0) {
    // 透镜：外沿 s = 1，里沿 s = 0；越靠外沿，取的画面越往外
    float s = clamp(1.0 - t / uB, 0.0, 1.0);
    float bend = BEND * s * s;
    float r = 1.0 + 1.5 * s; // 一点点糊，压扁的画面才不会闪
    vec2 q = p + n * bend;
    vec4 g = frosted(q, r);
    vec3 c = g.rgb;
    vec3 a = vec3(g.a);
    if (bend > 0.1) {
      vec4 cr = frosted(p + n * bend * 1.06, r);
      vec4 cb = frosted(p + n * bend * 0.94, r);
      c.r = cr.r;
      a.r = cr.a;
      c.b = cb.b;
      a.b = cb.a;
    }
    col = c + backdrop(q) * (1.0 - a);
    // 玻璃本身一层薄薄的白（不加饱和度：不让后面的木头颜色发出光晕来），越靠外沿越亮
    col = mix(col, vec3(1.0), 0.28 + 0.25 * s * s * s);
    // 外沿一条细亮线：迎着光的圆角最亮，对角的弱一些，其余地方淡淡一条
    float h = max(pow(max(dot(n, uLight), 0.0), 6.0), 0.55 * pow(max(dot(n, -uLight), 0.0), 6.0));
    col = mix(col, vec3(1.0), (1.0 - smoothstep(0.0, 1.3, max(t, 0.0))) * (0.35 + 0.65 * h));
  }
  // 预乘透明度：玻璃盖住多少就是多少，剩下的部分只被影子压暗
  gl_FragColor = vec4(col * cover, 1.0 - (1.0 - cover) * (1.0 - shade));
}
`,yt=n=>Math.round(n*100)/100,Go=(n,e,t,i,s)=>`M${yt(n+s)} ${yt(e)}H${yt(t-s)}A${yt(s)} ${yt(s)} 0 0 1 ${yt(t)} ${yt(e+s)}V${yt(i-s)}A${yt(s)} ${yt(s)} 0 0 1 ${yt(t-s)} ${yt(i)}H${yt(n+s)}A${yt(s)} ${yt(s)} 0 0 1 ${yt(n)} ${yt(i-s)}V${yt(e+s)}A${yt(s)} ${yt(s)} 0 0 1 ${yt(n+s)} ${yt(e)}Z`;function y_(n,e,t){const i=document.getElementById("stage-wrap"),s=document.getElementById("pane");if(!i||!s)return{draw(){}};const r=document.documentElement,o=window.matchMedia("(max-width: 860px)"),a=window.matchMedia("(prefers-reduced-transparency: reduce)"),l={uTex:{value:null},uTexRect:{value:new ut},uBuf:{value:new xe},uS:{value:1},uView:{value:new xe},uOut:{value:new ut},uR:{value:32},uB:{value:10},uBg1:{value:new F},uBg2:{value:new F},uLight:{value:new xe},uPlain:{value:0}},c=(M,v,T)=>{const C=/^#([0-9a-f]{6})$/i.exec(M.trim()),b=parseInt(C?C[1]:v,16);T.set((b>>16&255)/255,(b>>8&255)/255,(b&255)/255)},h=()=>{const M=getComputedStyle(r);l.uB.value=parseFloat(M.getPropertyValue("--pane-b"))||10,l.uR.value=parseFloat(M.getPropertyValue("--pane-r"))||32,c(M.getPropertyValue("--bg"),"f6f4ef",l.uBg1.value),c(M.getPropertyValue("--bg-deep"),"ebe8e1",l.uBg2.value)};h(),ve.on("resize",h);const u=new Float32Array(16*3),f=new qt;f.setAttribute("position",new _n(u,3)),f.setIndex([0,2,1,1,2,3,4,6,5,5,6,7,8,10,9,9,10,11,12,14,13,13,14,15]);const p=(M,v,T,C,b)=>{const E=M*12;u[E]=v,u[E+1]=T,u[E+3]=C,u[E+4]=T,u[E+6]=v,u[E+7]=b,u[E+9]=C,u[E+10]=b},g=new Bn({uniforms:l,vertexShader:__,fragmentShader:x_,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,side:Kt}),y=new ht(f,g);y.frustumCulled=!1;const m=new ol;m.add(y);const d=new sl(-1,1,1,-1,0,1);let _=null;const S=new xe,x=new F;let N="",P="";const A=()=>{!N&&!P||(i.style.clipPath="",s.style.clipPath="",s.style.pointerEvents="",N=P="")};return{draw:()=>{if(!o.matches)return A();const M=e.clientWidth,v=e.clientHeight,T=s.getBoundingClientRect();if(!M||!v||!T.width)return;const C=l.uB.value,b=l.uR.value,E=Math.max(0,b-C),O=i.getBoundingClientRect(),z=T.left-O.left,X=T.top-O.top,G=T.right-O.left,$=T.bottom-O.top,ce=`M0 0H${yt(M)}V${yt(v)}H0Z${Go(z+C,X+C,G-C,$-C,E)}`;ce!==N&&(i.style.clipPath=`path(evenodd, "${ce}")`,N=ce);const me=Go(0,0,T.width,T.height,b)+Go(C,C,T.width-C,T.height-C,E);if(me!==P&&(s.style.clipPath=`path(evenodd, "${me}")`,s.style.pointerEvents="auto",P=me),X-In>=v)return;const Ae=n.getPixelRatio(),ke=e.width,Y=e.height,oe=a.matches;if(!oe){const be=Math.min(Y,Math.ceil((T.height+2*Rc)*Ae)+2);(!_||_.image.width!==ke||_.image.height!==be)&&(_?.dispose(),_=new Iv(ke,be),_.minFilter=_.magFilter=gn,l.uTex.value=_);const re=Math.max(0,Math.min(Y-be,Math.floor(Y-($+Rc)*Ae)));n.copyFramebufferToTexture(_,S.set(0,re)),l.uTexRect.value.set(0,re,ke,be)}l.uPlain.value=oe?1:0,l.uBuf.value.set(ke,Y),l.uS.value=Ae,l.uView.value.set(M,v),l.uOut.value.set(z,X,G,$),t.getWorldDirection(x);const ge=-Math.PI/4-Math.atan2(x.x,-x.z);l.uLight.value.set(Math.cos(ge),Math.sin(ge)),p(0,z-In,X-In,G+In,X+b),p(1,z-In,$-b,G+In,$+In),p(2,z-In,X+b,z+C,$-b),p(3,G-C,X+b,G+In,$-b),f.attributes.position.needsUpdate=!0;const he=n.autoClear;n.autoClear=!1,n.render(m,d),n.autoClear=he}}}function M_(n){const e=window.matchMedia("(max-width: 860px)").matches,t=new Lv({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance"});t.setClearColor(0,0),t.outputColorSpace=jt,t.toneMapping=vh,t.toneMappingExposure=1.02,t.shadowMap.enabled=!0,t.shadowMap.type=Xa;const i=new ol,s=new Oa(t);i.environment=s.fromScene(new v_,.04).texture,i.environmentIntensity=.5,s.dispose();const r=new nn(32,1,.5,220);i.add(new d_(16777215,15327956,.95));const o=new wc(16774114,2.3);o.position.set(9,19,13),o.target.position.set(0,0,-1),o.castShadow=!0,o.shadow.mapSize.set(e?1024:2048,e?1024:2048),Object.assign(o.shadow.camera,{left:-17,right:17,top:15,bottom:-15,near:2,far:60}),o.shadow.camera.updateProjectionMatrix(),o.shadow.radius=e?3:5,o.shadow.bias=-5e-4,o.shadow.normalBias=.035,i.add(o,o.target);const a=new wc(14477567,.55);a.position.set(-14,9,8),i.add(a);const l={w:1,h:1,aspect:1,small:e},c=()=>{const N=n.clientWidth||window.innerWidth,P=n.clientHeight||window.innerHeight;l.w=N,l.h=P,l.aspect=N/P,l.small=window.matchMedia("(max-width: 860px)").matches,t.setPixelRatio(Math.min(window.devicePixelRatio||1,l.small?1.75:2)),t.setSize(N,P,!1),r.aspect=l.aspect,r.updateProjectionMatrix(),ve.emit("resize",l)};new ResizeObserver(c).observe(n),c();const h=y_(t,n,r),u=()=>{t.render(i,r),h.draw()},f=[],p=new m_;let g=!1,y=!1,m=0;const d=()=>{m=requestAnimationFrame(d);const N=Math.min(p.getDelta(),.05),P=p.elapsedTime;for(let A=0;A<f.length;A++)f[A](N,P);u()},_=N=>{N!==g&&(g=N,cancelAnimationFrame(m),!N&&y&&(p.getDelta(),d()))},S=new Set,x=()=>_(document.hidden||S.size>0);document.addEventListener("visibilitychange",x);for(const N of["sheet","theater","photo"])ve.on(N,P=>{P?S.add(N):S.delete(N),x()});return ve.on("resize",()=>{g&&y&&!document.hidden&&u()}),{renderer:t,scene:i,camera:r,size:l,lights:{key:o,fill:a},glass:h,onFrame:N=>f.push(N),start:()=>{y=!0,g||d(),n.classList.add("ready"),document.documentElement.classList.add("staged")}}}const Ds=new F;function ln(n,e,t,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ds.copy(e),Ds[i]=0,Ds.normalize();const c=.5*o/(o+a),h=1-Ds.angleTo(n)/l;return Math.sign(Ds[t])===1?h*c:a/(o+a)+c+c*(1-h)}class S_ extends Hn{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new F,l=new F,c=new F(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,g=new F,y=.5/s;for(let m=0,d=0;m<h.length;m+=3,d+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),f[d+0]=ln(g,l,"z","y",r,i),f[d+1]=1-ln(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),f[d+0]=1-ln(g,l,"z","y",r,i),f[d+1]=1-ln(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),f[d+0]=1-ln(g,l,"x","z",r,e),f[d+1]=ln(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),f[d+0]=1-ln(g,l,"x","z",r,e),f[d+1]=1-ln(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),f[d+0]=1-ln(g,l,"x","y",r,e),f[d+1]=1-ln(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),f[d+0]=ln(g,l,"x","y",r,e),f[d+1]=1-ln(g,l,"y","x",r,t);break}}}const Ge={oak:14465423,metal:15856110,alu:14014684,felt:13883871,floor:15657698,bezel:2764341,key:16118766,keyGrey:11120568,kbBase:14935528,blue:3042278,green:4168546,ceramic:16579576,cork:13477748,noteY:16767078,noteP:16752309,noteB:9425151,noteG:10871712,leaf:5217629,leafDark:3899465,pot:14125666,gold:15317321,red:14242639,navy:2832981,chair:3950164,rubber:2895668},Or='ui-rounded, "SF Pro Rounded", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif',pn='ui-monospace, "SF Mono", Menlo, Consolas, monospace',Wo=new Map;function dt(n,{rough:e=.62,metal:t=0,clearcoat:i=0,emissive:s=0,emissiveIntensity:r=1,double:o=!1}={}){const a=[n,e,t,i,s,r,o].join("|");if(Wo.has(a))return Wo.get(a);const l=i?new eu({color:n,roughness:e,metalness:t,clearcoat:i,clearcoatRoughness:.25}):new yn({color:n,roughness:e,metalness:t});return o&&(l.side=Kt),s&&(l.emissive=new tt(s),l.emissiveIntensity=r),Wo.set(a,l),l}function ii(n,e,t,i=.12,s=4){const r=Math.max(.001,Math.min(i,n/2-.001,e/2-.001,t/2-.001));return new S_(n,e,t,s,r)}const iu=(n,e,t,i=36)=>new so(n,e,t,i);function su(n,e,t,i=.2,s=.02){const r=Math.min(i,n/2,e/2),o=-n/2,a=-e/2,l=new hl;l.moveTo(o+r,a),l.lineTo(o+n-r,a),l.quadraticCurveTo(o+n,a,o+n,a+r),l.lineTo(o+n,a+e-r),l.quadraticCurveTo(o+n,a+e,o+n-r,a+e),l.lineTo(o+r,a+e),l.quadraticCurveTo(o,a+e,o,a+e-r),l.lineTo(o,a+r),l.quadraticCurveTo(o,a,o+r,a);const c=Math.min(s,t/2-.001),h=new oo(l,{depth:t-c*2,bevelEnabled:!0,bevelSize:c,bevelThickness:c,bevelSegments:2,curveSegments:8});return h.translate(0,0,-(t-c*2)/2),h}function mt(n,e,{cast:t=!0,receive:i=!0}={}){const s=new ht(n,e);return s.castShadow=t,s.receiveShadow=i,s}function st(n,e,t,i,{x:s=0,y:r=0,z:o=0,r:a=.12,seg:l=4,...c}={}){const h=mt(ii(n,e,t,a,l),typeof i=="number"?dt(i,c):i);return h.position.set(s,r+e/2,o),h}function Et(n,e,t,i,{x:s=0,y:r=0,z:o=0,seg:a=36,...l}={}){const c=mt(iu(n,e,t,a),typeof i=="number"?dt(i,l):i);return c.position.set(s,r+t/2,o),c}function nt(n,e=0,t=0,i=0){const s=new ks;return s.position.set(e,t,i),n&&n.add(s),s}function Rt(n,e,t){const i=document.createElement("canvas");i.width=n,i.height=e;const s=i.getContext("2d");t(s,n,e);const r=new Dv(i);return r.colorSpace=jt,r.anisotropy=8,r.redraw=o=>{s.clearRect(0,0,n,e),(o||t)(s,n,e),r.needsUpdate=!0},r}function xn(n,e,t,{rough:i=.7,emissive:s=!1,transparent:r=!1}={}){const o=new yn({map:t,roughness:i,transparent:r});s&&(o.emissive=new tt(16777215),o.emissiveMap=t,o.emissiveIntensity=.55);const a=new ht(new hi(n,e),o);return a.receiveShadow=!s,a}function Wt(n,e,t,i,s,r){const o=Math.min(r,i/2,s/2);n.beginPath(),n.moveTo(e+o,t),n.arcTo(e+i,t,e+i,t+s,o),n.arcTo(e+i,t+s,e,t+s,o),n.arcTo(e,t+s,e,t,o),n.arcTo(e,t,e+i,t,o),n.closePath()}function Ke(n,e,t,i,{size:s=40,weight:r=800,color:o="#1e2227",align:a="left",max:l=0,font:c=Or,base:h="alphabetic"}={}){let u=s;if(n.textAlign=a,n.textBaseline=h,n.fillStyle=o,n.font=`${r} ${u}px ${c}`,l)for(;u>10&&n.measureText(e).width>l;)u-=2,n.font=`${r} ${u}px ${c}`;return n.fillText(e,t,i),u}function Pc(n,e,t,i=99){if(ru.test(e))return T_(n,String(e),t,i);const s=[];let r="";for(const o of String(e).split(" ")){const a=r?`${r} ${o}`:o;n.measureText(a).width<=t||!r?r=a:(s.push(r),r=o)}return r&&s.push(r),s.length>i&&(s.length=i,s[i-1]=s[i-1].replace(/\s*\S*$/,"")+"…"),s}const ru=/[\u2e80-\u9fff\uf900-\ufaff\u3000-\u303f\uff00-\uffef]/,b_=/^[，。、：；！？）」』》〉】…%]/,E_=/[（「『《〈【]$/,Lc=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter("zh",{granularity:"word"}):null,w_=n=>ru.test(n);function T_(n,e,t,i){const s=Lc?Array.from(Lc.segment(e),l=>l.segment):e.match(/[\u2e80-\u9fff\uf900-\ufaff\u3000-\u303f\uff00-\uffef]|[^\s\u2e80-\u9fff\uf900-\ufaff\u3000-\u303f\uff00-\uffef]+|\s+/g)||[],r=[];for(const l of s){const c=r[r.length-1];c!==void 0&&(b_.test(l)||E_.test(c)&&!/^\s/.test(l))?r[r.length-1]=c+l:r.push(l)}const o=[];let a="";for(const l of r){const c=a+l;!a.trim()||n.measureText(c.trimEnd()).width<=t?a=c:(o.push(a.trimEnd()),a=l.trimStart())}if(a.trim()&&o.push(a.trimEnd()),o.length>i){o.length=i;let l=o[i-1];for(;l&&n.measureText(`${l}…`).width>t;)l=l.slice(0,-1);o[i-1]=`${l.replace(/[\s，、：；]+$/,"")}…`}return o}const ou=n=>"#"+n.toString(16).padStart(6,"0"),ct=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),At=(n,e,t)=>n+(e-n)*t,ti=n=>n*n*n*(n*(n*6-15)+10),A_=()=>window.matchMedia("(hover: none)").matches,sr=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches,C_=[{t:[-7.2,4.05,-4.25],az:-10,el:3,w:4.4,h:6.3,m:{t:[-7.2,3.35,-4.25],w:3.3,h:4.5}},{t:[-1,3.75,-2.2],az:-12,el:5,w:9.6,h:7.4,m:{t:[-1,3.9,-2.2],w:9.2,h:6.2,cy:.208}},{t:[-.6,.45,1.5],az:8,el:50,w:8.6,h:4.2,m:{t:[-1,.45,1.5],w:8,h:4}},{t:[5.4,5.55,-2.7],az:-13,el:3,w:3.6,h:5.4,m:{h:5.75}},{t:[-6.4,1.2,1.2],az:4,el:14,w:4,h:3.1,m:{h:3.3,cy:.218}},{t:[7.3,1.15,-2.8],az:26,el:20,w:5.2,h:3.3},{t:[7.45,.95,1.7],az:8,el:24,w:4,h:2.9},{t:[-7.2,4.05,-4.25],az:-6,el:3,w:4.4,h:6.3,m:{t:[-7.2,3.35,-4.25],w:3.3,h:4.5}}],Ic={R:{x0:.47,x1:.98,y0:.12,y1:.92},L:{x0:.02,x1:.53,y0:.12,y1:.92},M:{x0:.03,x1:.97,y0:.085,y1:.485,cy:.226}},$o=Math.PI/180,R_={t:[0,-1.5,1.5],az:30,el:27,w:42,h:30,cy:.45,m:{w:32,cy:.46}},Dc={D:{x0:.05,x1:.95,y0:.12,y1:.94},M:{x0:.04,x1:.96,y0:.1,y1:.86}},Qi=2,Uc=2.2;function P_(n){const{camera:e,size:t}=n,i=[...document.querySelectorAll(".chapter")],s=sr();let r=[],o=null;const a=()=>{const P=t.small?36:30,A=Math.tan(P*$o/2);e.fov=P;const I=(v,T)=>{const C=T.x1-T.x0,b=T.y1-T.y0,E=Math.max(v.w/(.92*2*A*t.aspect*C),v.h/(.92*2*A*b));return{t:new F(...v.t),az:v.az*$o,el:v.el*$o,dist:E,cx:(T.x0+T.x1)/2,cy:v.cy??T.cy??(T.y0+T.y1)/2}},M=v=>t.small&&v.m?{...v,...v.m}:v;r=C_.map((v,T)=>I(M(v),t.small?Ic.M:Ic[si[T].side])),o=I(M(R_),t.small?Dc.M:Dc.D)};let l=[];const c=()=>l=i.map(P=>P.offsetTop);a(),c(),ve.on("resize",()=>(a(),c())),new ResizeObserver(c).observe(document.getElementById("story"));const h=()=>{const P=window.scrollY,A=window.innerHeight,I=l.length;if(P>=l[I-1])return I-1;for(let M=I-2;M>=0;M--)if(P>=l[M]){const v=l[M+1]-l[M],T=Math.max(0,1-.75*A/v);return M+ti(ct(((P-l[M])/v-T)/(1-T)))}return 0},u={x:0,y:0,sx:0,sy:0};window.addEventListener("pointermove",P=>{P.pointerType!=="touch"&&(u.x=P.clientX/window.innerWidth*2-1,u.y=P.clientY/window.innerHeight*2-1)});const f={pos:new F,tgt:new F,cx:.5,cy:.5},p={pos:new F,tgt:new F,cx:.5,cy:.5};let g=!0,y=-1,m=window.scrollY;const d=(P,A,I)=>f.pos.set(Math.sin(P)*Math.cos(A),Math.sin(A),Math.cos(P)*Math.cos(A)).multiplyScalar(I).add(f.tgt),_={on:!s&&window.scrollY<10,t:0,pushed:!1},S={t:0,velocity:0,intro:_.on};_.on&&document.documentElement.classList.add("intro");const x=()=>{_.pushed||(_.pushed=!0,document.documentElement.classList.remove("intro"),ve.emit("intro:push"))},N=()=>{_.on&&_.t<Qi&&(_.t=Qi)};return["pointerdown","keydown","wheel","touchstart"].forEach(P=>window.addEventListener(P,N,{passive:!0})),S.update=P=>{const A=h();S.t=A,S.velocity=(window.scrollY-m)/Math.max(P,.001),m=window.scrollY;const I=1-Math.exp(-P*4);if(u.sx+=(u.x-u.sx)*I,u.sy+=(u.y-u.sy)*I,_.on&&(_.t+=P,_.t>=Qi&&x(),(window.scrollY>40||_.t>=Qi+Uc)&&(x(),_.on=!1)),_.on){const T=ct(_.t/Qi),C=ti(ct((_.t-Qi)/Uc)),b=o,E=r[0];f.tgt.lerpVectors(b.t,E.t,C),d(At(b.az-.1*T,E.az,C),At(b.el,E.el,C),At(b.dist*(1-.07*T),E.dist,C)),f.cx=At(b.cx,E.cx,C),f.cy=At(b.cy,E.cy,C)}else{const T=Math.min(r.length-2,Math.floor(A)),C=A-T,b=r[T],E=r[T+1];f.tgt.lerpVectors(b.t,E.t,C);const O=Math.sin(Math.PI*C)*Math.min(9,b.t.distanceTo(E.t)*.38),z=t.small||s?0:1;d(At(b.az,E.az,C)+u.sx*.045*z,At(b.el,E.el,C)-u.sy*.025*z,At(b.dist,E.dist,C)+O),f.cx=At(b.cx,E.cx,C),f.cy=At(b.cy,E.cy,C)}const M=g||s?1:1-Math.exp(-P*5.5);g=!1,p.pos.lerp(f.pos,M),p.tgt.lerp(f.tgt,M),p.cx+=(f.cx-p.cx)*M,p.cy+=(f.cy-p.cy)*M,e.position.copy(p.pos),e.lookAt(p.tgt),e.setViewOffset(t.w,t.h,(.5-p.cx)*t.w,(.5-p.cy)*t.h,t.w,t.h);const v=Math.round(A);v!==y&&(y=v,ve.emit("chapter",v))},S}const au=[];function Dt(n,e={}){return n.userData.hit=e,au.push(n),n}function L_(n){let e=n;for(;e;){if(e.userData&&e.userData.hit)return e;e=e.parent}return null}function I_(n){const{camera:e,renderer:t}=n,i=t.domElement,s=document.getElementById("tip"),r=new g_,o=new xe;let a=null,l=null,c=0;const h=m=>{const d=i.getBoundingClientRect();o.set((m.clientX-d.left)/d.width*2-1,-((m.clientY-d.top)/d.height)*2+1),r.setFromCamera(o,e);const _=r.intersectObjects(au,!0);for(const S of _){const x=L_(S.object);if(x)return{root:x,hit:S,h:x.userData.hit}}return null},u=()=>s.classList.remove("show"),f=(m,d,_)=>{const S=typeof m.tip=="function"?m.tip(d):m.tip;if(!S)return u();s.textContent!==S&&(s.textContent=S);const x=Math.min(_.clientX+16,window.innerWidth-s.offsetWidth-8);s.style.transform=`translate(${x}px, ${_.clientY+20}px)`,s.classList.add("show")},p=()=>{if(u(),!a)return;const m=a.userData.hit;m.jelly&&m.jelly.hover(!1),m.hover&&m.hover(!1),a=null,i.style.cursor=""};window.addEventListener("pointermove",m=>{if(m.pointerType==="touch")return;if(l){const S=m.clientX-l.x,x=m.clientY-l.y;l.x=m.clientX,l.y=m.clientY,l.moved+=Math.abs(S)+Math.abs(x),l.h.drag(S,x);return}if(m.target!==i)return p();const d=h(m),_=m.clientX-c;if(c=m.clientX,!d)return p();d.root!==a&&(p(),a=d.root,d.h.jelly&&d.h.jelly.hover(!0),d.h.hover&&d.h.hover(!0,d.hit),i.style.cursor=d.h.drag?"grab":"pointer"),d.h.move&&d.h.move(d.hit,_),f(d.h,d.hit,m)}),document.documentElement.addEventListener("pointerleave",p),window.addEventListener("scroll",u,{passive:!0});const g=()=>{if(!l)return 0;const m=l;return l=null,m.h.drop&&m.h.drop(),i.style.cursor=a?"grab":"",m.moved};let y=null;i.addEventListener("pointerdown",m=>{if(y={x:m.clientX,y:m.clientY,t:performance.now()},m.pointerType==="touch"||m.button!==0)return;const d=h(m);if(!(!d||!d.h.drag)){l={h:d.h,x:m.clientX,y:m.clientY,moved:0},m.preventDefault();try{i.setPointerCapture(m.pointerId)}catch{}d.h.grab&&d.h.grab(d.hit),i.style.cursor="grabbing",u()}}),i.addEventListener("pointerup",m=>{const d=g();if(!y)return;const _=Math.hypot(m.clientX-y.x,m.clientY-y.y),S=performance.now()-y.t<600;if(y=null,d>8||_>10||!S)return;const x=h(m);if(!x)return;const N=typeof x.h.sound=="function"?x.h.sound(x.hit):x.h.sound;x.h.click?x.h.click(x.hit):x.h.jelly&&x.h.jelly.poke(1),Ut(N===void 0?"pop":N),u(),ve.emit("poke",x.root)}),i.addEventListener("pointercancel",()=>{g(),y=null})}class pt{constructor(e=0,{k:t=170,c:i=9}={}){this.x=e,this.v=0,this.target=e,this.k=t,this.c=i}step(e){const t=Math.max(1,Math.ceil(e/.008)),i=e/t;for(let s=0;s<t;s++)this.v+=(-this.k*(this.x-this.target)-this.c*this.v)*i,this.x+=this.v*i;return this.x}kick(e){this.v+=e}snap(e){this.x=this.target=e,this.v=0}get resting(){return Math.abs(this.v)<.001&&Math.abs(this.x-this.target)<1e-4}}const jr=[];class Ht{constructor(e,{k:t=170,c:i=9,squash:s=1,hop:r=1,tilt:o=1,grow:a=1.07}={}){this.obj=e,this.p=e.position.clone(),this.r=e.rotation.clone(),this.s=e.scale.clone(),this.amp={squash:s,hop:r,tilt:o},this.growTo=a,this.sq=new pt(0,{k:t,c:i}),this.up=new pt(0,{k:t*.75,c:i*.9}),this.tx=new pt(0,{k:t*.6,c:i*.7}),this.tz=new pt(0,{k:t*.6,c:i*.7}),this.g=new pt(1,{k:220,c:13}),this.pop=new pt(1,{k:150,c:10}),this.wait=0,jr.push(this)}poke(e=1){this.sq.kick(-2.6*e*this.amp.squash),this.up.kick(3.4*e*this.amp.hop),this.tz.kick((Math.random()-.5)*3.2*e*this.amp.tilt),this.tx.kick((Math.random()-.5)*2.2*e*this.amp.tilt)}arrive(){this.wait>0||(this.pop.x=.86,this.pop.v=2.5,this.sq.kick(1.4*this.amp.squash))}spawn(e){this.wait=e,this.pop.snap(1e-4)}hover(e){this.g.target=e?this.growTo:1,e&&this.sq.kick(1.3*this.amp.squash)}update(e){this.wait>0&&(this.wait-=e,this.wait<=0&&(this.pop.target=1,this.pop.kick(5)));const t=this.sq.step(e),i=this.g.step(e)*this.pop.step(e),s=Math.abs(this.up.step(e)),r=this.obj;r.scale.set(this.s.x*i*(1-t*.5),this.s.y*i*(1+t),this.s.z*i*(1-t*.5)),r.position.y=this.p.y+s,r.rotation.x=this.r.x+this.tx.step(e)*.12,r.rotation.z=this.r.z+this.tz.step(e)*.12}}function D_(n){for(let e=0;e<jr.length;e++)jr[e].update(n)}function U_(n){for(const e of jr)e.spawn(n(e.obj))}const ei=-7.25,Ai=-4.45;function N_(){return Rt(1024,512,(e,t,i)=>{e.fillStyle=ou(Ge.oak),e.fillRect(0,0,t,i);for(let s=0;s<70;s++){const r=Math.random()*i;e.strokeStyle=`rgba(${Math.random()>.5?"120,80,40":"255,240,215"},${.05+Math.random()*.08})`,e.lineWidth=1+Math.random()*3,e.beginPath(),e.moveTo(0,r);for(let o=0;o<=t;o+=64)e.lineTo(o,r+Math.sin(o*.01+s)*5);e.stroke()}})}function F_(){const n=Rt(256,256,(e,t,i)=>{e.fillStyle=ou(Ge.felt),e.fillRect(0,0,t,i);for(let s=0;s<9e3;s++)e.fillStyle=Math.random()>.5?"rgba(255,255,255,0.10)":"rgba(70,85,100,0.08)",e.fillRect(Math.random()*t,Math.random()*i,1.5,1.5)});return n.wrapS=n.wrapT=qr,n.repeat.set(7,3),n}function z_(){return Rt(256,256,(n,e,t)=>{const i=n.createRadialGradient(e/2,t/2,0,e/2,t/2,e/2);i.addColorStop(0,"rgba(70,60,50,0.30)"),i.addColorStop(.55,"rgba(70,60,50,0.12)"),i.addColorStop(1,"rgba(70,60,50,0)"),n.fillStyle=i,n.fillRect(0,0,e,t)})}function O_(n){const e=nt(n,3.2,ei,8.4);e.rotation.y=Math.PI+.5;const t=dt(Ge.rubber,{rough:.5});for(let l=0;l<5;l++){const c=nt(e);c.rotation.y=l/5*Math.PI*2,c.add(st(.36,.24,2.5,t,{y:.34,z:1.2,r:.1}));const h=mt(new Vn(.24,16,12),t);h.position.set(0,.24,2.35),c.add(h)}e.add(Et(.17,.22,3.3,Ge.alu,{y:.45,rough:.3,metal:.6}));const i=nt(e),s=dt(Ge.chair,{rough:.9});i.add(st(4.5,.8,4.3,s,{y:3.7,r:.36}));const r=st(4.3,4.7,.7,s,{y:5.2,z:-2.15,r:.34});r.rotation.x=-.1,i.add(r),i.add(st(.6,2.4,.34,t,{y:3.4,z:-2.3,r:.1}));for(const l of[-1,1])i.add(st(.34,1.6,.34,t,{x:l*2.35,y:4.1,z:-.5,r:.1})),i.add(st(.6,.34,2.5,t,{x:l*2.35,y:5.6,z:-.2,r:.15}));const o=new Ht(e,{tilt:.5,hop:.6}),a=new pt(0,{k:26,c:5.2});return Dt(e,{jelly:o,click:()=>{a.target+=Math.PI*2,o.poke(.8)},drag:l=>a.target+=l*.012,tip:()=>se("tipChair"),sound:"whoosh"}),{root:e,jelly:o,update:l=>i.rotation.y=a.step(l)}}function k_(n){const e=nt(n),t=mt(ii(18,.5,8.5,.22,5),new yn({map:N_(),roughness:.58}));t.position.y=-.25,e.add(t);const i=dt(Ge.metal,{rough:.45,metal:.1});for(const h of[-1,1]){for(const u of[-1,1])e.add(st(.5,6.4,.5,i,{x:h*8,y:-6.9,z:u*3.3,r:.12}));e.add(st(.56,.4,7.9,i,{x:h*8,y:ei,z:0,r:.16})),e.add(st(.5,.4,7.1,i,{x:h*8,y:-.9,z:0,r:.12}))}e.add(st(15.6,1.3,.2,i,{y:-2.6,z:-3.5,r:.08}));const s=new yn({map:F_(),roughness:.96}),r=mt(ii(19.4,8.6,.45,.1,3),s);r.position.set(0,2.9,Ai-.225),e.add(r);const o=dt(Ge.alu,{rough:.35,metal:.55});e.add(st(19.9,.3,.62,o,{y:7.15,z:Ai-.225,r:.12}));for(const h of[-1,1])e.add(st(.3,8.75,.62,o,{x:h*9.8,y:-1.45,z:Ai-.225,r:.12})),e.add(st(.34,5.9,.5,o,{x:h*9.1,y:ei,z:Ai-.225,r:.1})),e.add(st(.5,.3,2.6,o,{x:h*9.1,y:ei,z:Ai-.225,r:.12}));e.add(Et(15.2,15.4,.4,Ge.floor,{y:ei-.5,z:1.4,seg:80,rough:.9})),e.add(Et(15,15.2,.1,Ge.floor,{y:ei-.1,z:1.4,seg:80,rough:.9}));const a=Et(6.4,6.4,.06,14147818,{x:1.2,y:ei,z:5.6,seg:64,rough:1});a.castShadow=!1,e.add(a);const l=new ht(new hi(52,52),new Ni({map:z_(),transparent:!0,depthWrite:!1,toneMapped:!1}));l.rotation.x=-Math.PI/2,l.position.set(0,ei-.56,1.4),l.renderOrder=-1,e.add(l);const c=O_(e);return{root:e,chair:c,update:c.update}}const lu=""+new URL("badge-photo-DxchB4Ep.jpg",import.meta.url).href,Si=new F(-7.2,6.6,Ai+.16),bt=750,qs=1050,Nc=9,B_=si.length-1,H_=()=>({band:"#2e6be6",line1:se("workPass"),line2:ye.status,facts:ye.facts.slice(0,2),no:ye.staffNo}),V_=()=>({band:"#3f9b62",line1:ye.next.company,line2:se("newHirePass"),facts:ye.next.facts.slice(0,2),no:"No. — — — —"}),Un=new Image;function cu(n,e){Wt(n,0,0,bt,qs,58),n.clip(),n.fillStyle=e,n.fillRect(0,0,bt,qs)}function Fc(n,e){n.save(),cu(n,"#ffffff"),n.fillStyle=e.band,n.fillRect(0,0,bt,300),n.fillStyle="rgba(0,20,40,0.42)",Wt(n,bt/2-74,40,148,30,15),n.fill(),Ke(n,e.line1,bt/2,138,{size:42,color:"#fff",align:"center",max:640}),Ke(n,e.line2,bt/2,188,{size:28,weight:700,color:"rgba(255,255,255,0.86)",align:"center",max:600});const t=bt/2,i=372;if(n.fillStyle="#fff",n.beginPath(),n.arc(t,i,146,0,Math.PI*2),n.fill(),n.save(),n.beginPath(),n.arc(t,i,130,0,Math.PI*2),n.clip(),Un.complete&&Un.naturalWidth){const o=Math.min(Un.naturalWidth,Un.naturalHeight);n.imageSmoothingQuality="high",n.drawImage(Un,(Un.naturalWidth-o)/2,(Un.naturalHeight-o)/2,o,o,t-130,i-130,260,260)}else n.fillStyle="#dfe7f4",n.fillRect(t-140,i-140,280,280),n.fillStyle="#9db0cd",n.beginPath(),n.arc(t,i-26,50,0,Math.PI*2),n.fill(),n.beginPath(),n.ellipse(t,i+112,100,72,0,0,Math.PI*2),n.fill();n.restore(),Ke(n,ye.name,bt/2,640,{size:92,color:"#1e2227",align:"center",max:660}),Ke(n,ye.title,bt/2,712,{size:46,color:e.band,align:"center",max:640}),n.strokeStyle="rgba(30,34,39,0.16)",n.lineWidth=3,n.setLineDash([10,10]),n.beginPath(),n.moveTo(60,766),n.lineTo(bt-60,766),n.stroke(),n.setLineDash([]),e.facts.forEach((o,a)=>{const l=a?bt*.72:bt*.28;Ke(n,o.k.toUpperCase(),l,818,{size:25,weight:700,color:"#8b929c",align:"center"}),Ke(n,o.v,l,868,{size:40,color:"#1e2227",align:"center",max:300})});let s=7,r=64;for(n.fillStyle="#1e2227";r<400;){s=(s*9301+49297)%233280;const o=3+s%4*3;n.fillRect(r,922,o,74),r+=o+5+s%3*3}Ke(n,e.no,bt-64,972,{size:32,weight:700,color:"#4c5460",align:"right",font:pn}),n.restore()}function G_(n,e,t){n.globalAlpha=.92,n.strokeStyle="#d9534f",n.lineWidth=10,Wt(n,14,14,e-28,t-28,22),n.stroke(),Ke(n,ye.next.stamp,e/2,t/2+4,{size:48,color:"#d9534f",align:"center",base:"middle",max:e-76})}function W_(n){n.save(),cu(n,"#f7f8fa"),n.fillStyle="#2e6be6",n.fillRect(0,0,bt,26),Ke(n,se("getInTouch"),66,150,{size:64,color:"#1e2227",max:440}),Ke(n,se("contactCaps"),bt-66,146,{size:28,weight:700,color:"#8b929c",align:"right"}),Qr().slice(0,4).forEach((o,a)=>{const l=250+a*116;Ke(n,o.label.toUpperCase(),66,l,{size:25,weight:700,color:"#8b929c"}),Ke(n,o.value,66,l+52,{size:42,color:"#1e2227",max:620})});const e=9,t=23,i=bt/2-t*e/2,s=730;n.fillStyle="#fff",Wt(n,i-18,s-18,t*e+36,t*e+36,18),n.fill();let r=11;n.fillStyle="#1e2227";for(let o=0;o<t;o++)for(let a=0;a<t;a++){r=(r*9301+49297)%233280;const l=a<7&&o<7||a>t-8&&o<7||a<7&&o>t-8,c=a<7?a:a-(t-7),h=o<7?o:o-(t-7),u=c===0||c===6||h===0||h===6||c>1&&c<5&&h>1&&h<5;(l?u:r%5<2)&&n.fillRect(i+a*e,s+o*e,e,e)}Ke(n,se("qrPlaceholder"),bt/2,1e3,{size:26,weight:700,color:"#8b929c",align:"center",max:660}),n.restore()}function $_(n){const e=nt(n,Si.x,Si.y,Ai),t=Et(.05,.05,.3,Ge.alu,{metal:.7,rough:.3});t.rotation.x=Math.PI/2,t.position.set(0,0,.12),e.add(t);const i=mt(new Vn(.2,20,14),dt(Ge.red,{rough:.3}));i.position.z=.3,e.add(i);const s=nt(n,Si.x,Si.y,Si.z),r=new yn({color:Ge.blue,roughness:.8});for(const $ of[-1,1]){const ce=st(.2,1.62,.035,r,{r:.015});ce.position.set($*.1,-.78,$*.02),ce.rotation.z=$*.075,s.add(ce)}const o=nt(s,0,-1.5,.02),a=nt(o),l=nt(a,0,-1.85,0);a.add(st(.34,.5,.1,Ge.alu,{y:-.36,metal:.7,rough:.3,r:.045})),l.add(mt(su(2.5,3.5,.09,.22),dt(16777215,{rough:.25,clearcoat:.6})));const c=Rt(bt,qs,$=>Fc($,H_())),h=Rt(bt,qs,$=>Fc($,V_()));Un.onload=()=>{c.redraw(),h.redraw()},Un.src=lu;const u=xn(2.5,3.5,c,{rough:.35,transparent:!0});u.position.z=.052;const f=Rt(bt,qs,W_),p=xn(2.5,3.5,f,{rough:.35,transparent:!0});p.position.z=-.052,p.rotation.y=Math.PI,l.add(u,p);const g=Rt(420,140,G_),y=xn(1.26,.42,g,{rough:.6,transparent:!0});y.position.set(.39,.18,.058),y.rotation.z=.24,y.visible=!1,l.add(y);const m=new pt(1,{k:300,c:19});let d=!1,_=!1;const S=new Ht(a,{hop:0,tilt:.4,squash:.7,grow:1.05}),x=new pt(0,{k:34,c:1.5}),N=new pt(0,{k:70,c:4}),P=new pt(0,{k:46,c:2.6}),A=new pt(0,{k:60,c:6.5}),I=new pt(0,{k:120,c:22});x.kick(2.2);const M={root:s,pin:e,jelly:S,nudge:$=>x.kick($),onSwap:null,onStamp:null,card:{node:a,flip:l}},v=sr();let T="old",C="old",b=!1;const E=()=>{const $=T!==C;T=C,u.material.map=T==="new"?h:c,y.visible=T==="new"&&d,r.color.setHex(T==="new"?Ge.green:Ge.blue),Math.round(A.target/Math.PI)%2&&(A.target+=Math.PI),$&&M.onSwap&&M.onSwap(T)},O=$=>{if(C=$,!(C===T&&!b)){if(v)return E();b||(b=!0,Ut("whoosh",{vol:.7}),I.x=Math.abs(I.x),I.k=120,I.c=22,I.target=Nc)}};ve.on("chapter",$=>O($===B_?"new":"old")),ve.on("lang",()=>[c,h,f,g].forEach($=>$.redraw()));let z=!1,X=0,G=0;return Dt(o,{jelly:S,click:()=>{if(T==="new"&&!d&&!b){d=!0,_=!0,y.visible=!0,m.x=v?1:2.8,m.v=0;return}A.target+=Math.PI,P.kick(2.6),x.kick((Math.random()>.5?1:-1)*1.6),S.poke(.6)},move:($,ce)=>x.kick(ct(ce*.035,-1.2,1.2)),grab:()=>{z=!0,X=0,G=0},drag:$=>{const ce=$*.0035;x.x=ct(x.x+ce,-1,1),X+=ce},drop:()=>{z=!1,x.v=ct(G,-9,9)},tip:()=>se(T==="new"?d?"tipBadgeFlip":"tipBadgeStamp":"tipBadgeSwing"),sound:()=>T==="new"&&!d&&!b?"":"flip"}),M.update=($,ce)=>{let me;if(z?(G+=(X/Math.max($,.001)-G)*.35,X=0,x.v=0,me=x.x):(x.target=Math.sin(ce*.8)*.025,me=ct(x.step($),-.9,.9)),s.rotation.z=me,N.target=z?-G*.04:-x.v*.07,o.rotation.z=N.step($),y.visible){const Y=m.step($);y.scale.setScalar(Math.max(.9,Y)),y.material.opacity=ct(1.25-(Y-1)*.5),_&&Y<=1.06&&(_=!1,Ut("stamp"),Ut("sparkle",{delay:.12}),S.sq.kick(-2.2),P.kick(3),x.kick((Math.random()>.5?1:-1)*.9),M.onStamp&&M.onStamp(),ve.emit("stamped"))}o.rotation.x=-Math.abs(P.step($))*.16;const Ae=A.step($);l.rotation.y=Ae,l.position.z=Math.abs(Math.sin(Ae))*1.35;let ke=I.step($);b&&ke>Nc-.5&&(b=!1,E(),I.k=70,I.c=10,I.target=0,x.kick((Math.random()>.5?1:-1)*2.2),P.kick(2.2)),b||(ke=Math.abs(ke)),s.position.y=Si.y+ke},M}function q_(n,e){const t=[Ge.noteY,Ge.noteP,Ge.noteB,Ge.noteG,Ge.blue,Ge.red],i=new hi(.2,.12),s=Array.from({length:56},(c,h)=>{const u=new ht(i,new Ni({color:t[h%t.length],side:Kt,transparent:!0}));return u.visible=!1,n.add(u),{m:u,v:new F,w:new F,life:0,g:9}}),r=sr(),o=Math.random;return{burst:({origin:c=e,wall:h=!0,scale:u=1}={})=>{if(!r)for(const f of s)h?(f.m.position.set(c.x+(o()-.5)*2.6,c.y-.4+o()*1.2,c.z+.5+o()*.6),f.v.set((o()-.5)*5,2.5+o()*4.5,.4+o()*2.2)):(f.m.position.set(c.x+(o()-.5)*.5*u,c.y+(o()-.5)*.4*u,c.z+(o()-.5)*.5*u),f.v.set((o()-.5)*9,2+o()*6.5,(o()-.5)*5).multiplyScalar(u)),f.w.set(o()*10-5,o()*10-5,o()*10-5),f.g=9*u,f.life=1.9+o()*1.1,f.m.scale.setScalar(u),f.m.material.opacity=1,f.m.visible=!0},update:c=>{for(const h of s)h.life<=0||(h.life-=c,h.v.y-=h.g*c,h.v.multiplyScalar(Math.max(0,1-1.5*c)),h.m.position.addScaledVector(h.v,c),h.m.rotation.x+=h.w.x*c,h.m.rotation.y+=h.w.y*c,h.m.rotation.z+=h.w.z*c,h.m.material.opacity=ct(h.life/.5),h.life<=0&&(h.m.visible=!1))}}}const hn={x:0,y:0,active:!1},hu=new Set,X_=n=>hu.add(n);window.addEventListener("pointermove",n=>{n.pointerType!=="touch"&&(hn.x=n.clientX/window.innerWidth*2-1,hn.y=n.clientY/window.innerHeight*2-1,hn.active=!0)},{passive:!0});window.addEventListener("pointerdown",n=>{n.pointerType!=="touch"&&hu.forEach(e=>e())},{passive:!0});const Y_={c:"#6b7689",k:"#c792ea",v:"#82aaff",p:"#d6deeb",s:"#c3e88d",n:"#f78c6c"},qo=()=>ye.about.code.reduce((n,e)=>n+e.reduce((t,i,s)=>t+(s%2?i.length:0),0),0);function j_(n,e,t,i,s){const r=e/1640;n.fillStyle="#1b1f27",n.fillRect(0,0,e,t),n.fillStyle="#272c38",n.fillRect(0,0,e,84*r),["#ff5f57","#febc2e","#28c840"].forEach((c,h)=>{n.fillStyle=c,n.beginPath(),n.arc((46+h*42)*r,42*r,13*r,0,Math.PI*2),n.fill()}),n.fillStyle="#1b1f27",Wt(n,196*r,18*r,310*r,80*r,16*r),n.fill(),Ke(n,"about.me.js",226*r,64*r,{size:31*r,weight:600,color:"#d6deeb",font:pn});const o=74*r;let a=i,l=null;if(ye.about.code.forEach((c,h)=>{const u=180*r+h*o;Ke(n,String(h+1),100*r,u,{size:34*r,weight:500,color:"#4a5263",align:"right",font:pn});let f=150*r;n.textAlign="left",n.font=`600 ${44*r}px ${pn}`;for(let p=0;p<c.length&&a>0;p+=2){const g=c[p+1].slice(0,a);a-=g.length,n.fillStyle=Y_[c[p]],n.fillText(g,f,u),f+=n.measureText(g).width,l={x:f,y:u}}}),s){n.fillStyle="#d6deeb";const c=l||{x:150*r,y:180*r};n.fillRect(c.x+5*r,c.y-40*r,20*r,50*r)}n.fillStyle="#2e6be6",n.fillRect(0,t-64*r,e,64*r),Ke(n,`● ${ye.status}`,36*r,t-21*r,{size:30*r,weight:800,color:"#fff"}),Ke(n,`UTF-8  ·  ${ye.title}`,e-36*r,t-21*r,{size:28*r,weight:700,color:"#dbe6ff",align:"right",max:e*.5})}function K_(n,{small:e}){const t=nt(n,-1,0,-2.2),i=dt(Ge.alu,{rough:.3,metal:.6});t.add(st(3.4,.18,2.1,i,{r:.09})),t.add(st(.8,2.6,.3,i,{y:.1,z:-.35,r:.1})),t.add(st(8.6,5.1,.4,Ge.bezel,{y:1.5,r:.18,rough:.4}));const s=e?820:1640,r=e?470:940;let o=qo(),a=!0;const l=Rt(s,r,(C,b,E)=>j_(C,b,E,o,a)),c=xn(8.2,4.7,l,{rough:.3,emissive:!0});c.position.set(0,4.05,.206),t.add(c);const h=Rt(64,64,C=>{C.beginPath(),[[8,4],[8,50],[20,39],[29,58],[37,54],[28,36],[44,36]].forEach(([b,E],O)=>O?C.lineTo(b,E):C.moveTo(b,E)),C.closePath(),C.lineJoin="round",C.lineWidth=5,C.strokeStyle="#111",C.stroke(),C.fillStyle="#fff",C.fill()}),u=new ht(new hi(.44,.44),new Ni({map:h,transparent:!0,toneMapped:!1}));u.visible=!1,t.add(u);const f=new pt(0,{k:300,c:30}),p=new pt(0,{k:300,c:30}),g=mt(iu(.15,.15,4.8,20),dt(Ge.bezel,{rough:.35}));g.rotation.z=Math.PI/2,g.position.set(0,6.82,.42),t.add(g),t.add(st(.9,.4,.8,Ge.bezel,{y:6.56,z:.05,r:.12,rough:.35}));const y=new yn({color:16773584,emissive:16765834,emissiveIntensity:1.6,roughness:.4}),m=mt(new Hn(4.4,.05,.14),y,{cast:!1,receive:!1});m.position.set(0,6.68,.48),t.add(m);const d=new nu(16768942,0,16,1.7);d.position.set(0,6.3,1.4),t.add(d);const _=new pt(1,{k:90,c:9});let S=!0;const x=new Ht(t,{squash:.5,hop:.5,tilt:.5,grow:1.03});let N=!1,P=0,A=0,I=!1,M=!1;const v=()=>{N=!0,P=0,o=0};return ve.on("lang",()=>{if(I)return v();N=!1,o=qo(),l.redraw()}),ve.on("chapter",C=>{I=C===1,I&&!M&&(M=!0,v())}),Dt(c,{jelly:x,click:()=>{x.poke(.7),v()},tip:()=>se("tipRetype"),sound:"tick"}),Dt(g,{click:()=>{S=!S,_.target=S?1:0,x.poke(.4)},tip:()=>se(S?"tipLightOff":"tipLightOn"),sound:"switch"}),{root:t,jelly:x,update:C=>{const b=Math.max(0,_.step(C));if(d.intensity=22*b,y.emissiveIntensity=.05+1.6*b,hn.active&&(u.visible=!0,f.target=hn.x*3.85,p.target=-hn.y*2.05,u.position.set(f.step(C)+.165,4.05+p.step(C)-.19,.216)),N){P+=C*85;const E=qo(),O=Math.min(E,Math.floor(P));(O-o>=2||O===E)&&(o=O,a=!0,l.redraw(),Ut("type")),O===E&&(N=!1)}else I&&(A+=C,A>.55&&(A=0,a=!a,l.redraw()))},typing:()=>N}}const zc={Escape:"Esc",Tab:"Tab",CapsLock:"Caps",ShiftLeft:"⇧",ShiftRight:"⇧",Backspace:"⌫",Enter:"↵",ArrowUp:"↑",ArrowLeft:"←",ArrowDown:"↓",ArrowRight:"→",ControlLeft:"Ctrl",ControlRight:"Ctrl",MetaLeft:"⌘",MetaRight:"⌘"},bi=.7,Pr=.3,Z_=ye.skills.length,uu=Z_+2,Oc=uu*bi,kc={violet:9074912,blue:5211370,green:5812346,amber:15904846};function J_(n,e){return Rt(128,128,(t,i,s)=>{Ke(t,n,i/2,s/2+4,{size:46,weight:800,color:e,align:"center",base:"middle",max:i-26})})}function Q_(n,e,t){const s=Math.round(320/t);return Rt(320,s,r=>{const o=n(),a=o.length>8?o.indexOf(" "):-1,l=a>0?[o.slice(0,a),o.slice(a+1)]:[o],c=l.length>1?s*.36:Math.min(s*.46,64);l.forEach((h,u)=>{const f=l.length>1?s*(.31+u*.4):s/2+2;Ke(r,h,320/2,f,{size:c,weight:800,color:e,align:"center",base:"middle",max:294})})})}function ex(n){const e=nt(n,-1,0,1.5),t=nt(e);t.rotation.x=.06,t.add(st(7.45,.34,Oc+.4,Ge.kbBase,{r:.16,rough:.5}));const i=[],s={},r=(b,E,O,z,{legend:X,ink:G="#69717c",skill:$=-1,tex:ce,texSize:me}={})=>{const Ae=O*bi-.1,ke=bi-.1,Y=mt(ii(Ae,Pr,ke,.1,3),dt(z,{rough:.42}));if(Y.position.set(-3.5+(b+O/2)*bi,.34+Pr/2-.05,-Oc/2+(E+.5)*bi),Y.userData.key=i.length,X){s[X]=i.length;const oe=O>1,[ge,he]=me||(oe?[Ae*.92,Ae*.92*.4]:[ke*.9,ke*.9]),be=xn(ge,he,ce||J_(X,G),{transparent:!0,rough:.5});be.rotation.x=-Math.PI/2,be.position.y=Pr/2+.004,Y.add(be)}t.add(Y),i.push({mesh:Y,y0:Y.position.y,s:new pt(0,{k:420,c:15}),skill:$,delay:b*.045+E*.03,fired:!0})};["Esc","F1","F2","F3","F4","F5","F6","F7","F8","F9"].forEach((b,E)=>r(E,0,1,E?Ge.key:Ge.red,{legend:b,ink:E?"#69717c":"#fff"}));const o=b=>ye.skills.flatMap(E=>E.items)[b],a=[],l=["Tab","⇧","Caps","Fn"],c=["⌫","↵","↑","⌥"],h=[];let u=0,f=0;ye.skills.forEach((b,E)=>{const O=b.items.length,z=O>4,X=z?10/O:2,G=b.tone==="amber"?"#4a3200":"#fff",$=(X*bi-.1)*.92,ce=Math.min((bi-.1)*.86,$*.5);z||r(0,E+1,1,Ge.keyGrey,{legend:l[f],ink:"#fff"});for(let me=0;me<(z?O:4);me++){const Ae=b.items[me],ke=(z?0:1)+me*X;if(Ae){h[u]=i.length;const Y=Q_(()=>(({key:oe,name:ge})=>oe||ge)(ye.skills[E].items[me]),G,$/ce);a.push(Y),r(ke,E+1,X,kc[b.tone]||kc.blue,{legend:Ae.key||Ae.name,ink:G,skill:u,tex:Y,texSize:[$,ce]}),u++}else r(ke,E+1,X,Ge.key)}z||r(9,E+1,1,Ge.keyGrey,{legend:c[f++],ink:"#fff"})});const p=uu-1;r(0,p,1,Ge.keyGrey,{legend:"Ctrl",ink:"#fff"}),r(1,p,1,Ge.keyGrey,{legend:"⌘",ink:"#fff"});const g=i.length;r(2,p,5,Ge.key),["←","↓","→"].forEach((b,E)=>r(7+E,p,1,Ge.keyGrey,{legend:b,ink:"#fff"}));const y=new Ht(e,{squash:.35,hop:.4,tilt:.3,grow:1.02}),m=ye.skills.flatMap(b=>b.items).findIndex(b=>b.key==="Claude Code"),d={root:e,jelly:y,keys:i,skillKey:h,ghost:!0,claudeKey:m>=0&&h[m]!==void 0?h[m]:-1};let _=-1,S=-1,x=!1,N=!1,P=-1,A=0;const I=(b,E=1)=>i[b]&&i[b].s.kick(-3.4*E);d.press=I,d.keyTop=(b,E)=>i[b].mesh.localToWorld(E.set(0,Pr/2,0));const M=b=>{let E=b.object;for(;E&&E.userData.key===void 0;)E=E.parent;return E?E.userData.key:-1},v=b=>{b!==_&&(_=b,ve.emit("key:hover",b>=0?i[b].skill:-1))};Dt(e,{hover:(b,E)=>v(b?M(E):-1),move:b=>v(M(b)),click:b=>{const E=M(b);if(E<0)return y.poke(.5);I(E,1.2),i[E].skill>=0&&ve.emit("key:poke",i[E].skill),ve.emit("key:click",E)},tip:b=>{const E=M(b),O=E>=0?o(i[E].skill):null;return O?O.name:""},sound:b=>M(b)>=0?"key":"pop"});const T=h.filter(b=>b!==void 0);window.addEventListener("keydown",b=>{if(b.repeat||!b.code)return;let E=-1;if(b.code==="Space")E=g;else if(/^F[1-9]$/.test(b.code))E=s[b.code];else if(zc[b.code])E=s[zc[b.code]];else if(T.length){let O=0;for(let z=0;z<b.code.length;z++)O=O*31+b.code.charCodeAt(z)>>>0;E=T[O%T.length]}E>=0&&(I(E,1.1),N&&!b.metaKey&&!b.ctrlKey&&!b.altKey&&!/^(Meta|Control|Alt|Shift)/.test(b.code)&&Ut("key"))}),ve.on("lang",()=>a.forEach(b=>b.redraw())),ve.on("skill:hover",b=>S=b>=0&&h[b]!==void 0?h[b]:-1),ve.on("skill:poke",b=>h[b]!==void 0&&I(h[b],1.4)),ve.on("chapter",b=>{const E=x;x=b===2,N=b===1||b===2,x&&!E&&(P=0,i.forEach(O=>O.fired=!1))});const C=b=>{if(P>=0){P+=b;let E=0;for(const O of i)!O.fired&&P>=O.delay&&(O.fired=!0,O.s.kick(-2.6)),O.fired||E++;E||(P=-1)}else x&&d.ghost&&(A+=b,A>.9&&(A=Math.random()*.5,I(Math.floor(Math.random()*i.length),.7)));for(let E=0;E<i.length;E++){const O=i[E];O.s.target=E===_?-.07:E===S?.16:0,O.mesh.position.y=O.y0+Math.max(-.15,O.s.step(b))}};return d.update=C,d}function tx(n){n.add(st(2.9,.05,2.5,4015442,{x:4.35,z:1.75,r:.02,rough:.95}));const e=nt(n,4.3,.05,1.8);e.rotation.y=-.18,e.add(st(.98,.44,1.55,Ge.key,{r:.22,seg:6,rough:.35})),e.add(st(.04,.03,.7,Ge.keyGrey,{y:.43,z:-.4,r:.01})),e.add(st(.14,.14,.3,Ge.rubber,{y:.37,z:-.42,r:.06}));const t=new Ht(e,{hop:.8});Dt(e,{jelly:t,sound:"tick"});const i=new pt(0,{k:120,c:16}),s=new pt(0,{k:120,c:16});return X_(()=>t.sq.kick(-.9)),{root:e,jelly:t,update:o=>{hn.active&&(i.target=hn.x*.72,s.target=hn.y*.42,e.position.x=4.3+i.step(o),e.position.z=1.8+s.step(o))}}}const Yt=810,Kr=600;function Bc(n,e){const t=ye.experience[e],i=ye.experience.length;n.save(),Wt(n,0,0,Yt,Kr,26),n.clip(),n.fillStyle="#fffdf8",n.fillRect(0,0,Yt,Kr),n.fillStyle="#d9534f",n.fillRect(0,0,Yt,150),Ke(n,t.period,Yt/2,104,{size:62,color:"#fff",align:"center",max:Yt-80}),Ke(n,t.short||t.company,Yt/2,290,{size:84,color:"#1e2227",align:"center",max:Yt-80}),Ke(n,[t.role,t.place].filter(Boolean).join(" · "),Yt/2,372,{size:44,color:"#2e6be6",align:"center",max:Yt-100}),n.strokeStyle="rgba(30,34,39,0.14)",n.lineWidth=3,n.beginPath(),n.moveTo(60,446),n.lineTo(Yt-60,446),n.stroke(),Ke(n,se("roleOf",{i:e+1,n:i}),70,528,{size:40,weight:700,color:"#8b929c",max:Yt-140-i*44});for(let s=0;s<i;s++)n.fillStyle=s===e?"#d9534f":"rgba(30,34,39,0.16)",n.beginPath(),n.arc(Yt-80-(i-1-s)*44,514,s===e?15:11,0,Math.PI*2),n.fill();n.restore()}function nx(n){const e=nt(n,-6.4,0,1.2);e.rotation.y=.16;const t=new hl;t.moveTo(-.75,0),t.lineTo(.75,0),t.lineTo(0,2.3),t.closePath();const i=new oo(t,{depth:3,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04,bevelSegments:2});i.translate(0,0,-1.5),i.rotateY(-Math.PI/2),e.add(mt(i,dt(15196888,{rough:.85})));const s=new ir(.12,.028,8,18),r=dt(Ge.rubber,{rough:.35,metal:.5});for(let _=0;_<7;_++){const S=mt(s,r);S.rotation.y=Math.PI/2,S.position.set(-1.2+_*.4,2.3,0),e.add(S)}let o=0;const a=Rt(Yt,Kr,_=>Bc(_,o)),l=xn(2.7,2,a,{rough:.85,transparent:!0}),c=nt(e,0,2.3,0);c.rotation.x=-.315,l.position.set(0,-1.2,.07),c.add(l);let h=0;const u=Rt(Yt,Kr,_=>Bc(_,h)),f=xn(2.7,2,u,{rough:.85,transparent:!0});f.material.side=Kt,f.position.set(0,-1.2,.1);const p=nt(e,0,2.3,0);p.add(f),p.visible=!1;const g=new pt(0,{k:46,c:7.5}),y=new Ht(e,{hop:.9}),m=_=>{const S=ye.experience.length;_=(_%S+S)%S,_!==o&&(h=o,o=_,Ut("page",{vol:.7}),u.redraw(),a.redraw(),p.visible=!0,g.snap(0),g.target=2.6,g.kick(5),y.sq.kick(1.2))};return ve.on("job",m),ve.on("lang",()=>{a.redraw(),u.redraw()}),Dt(e,{jelly:y,click:()=>{m(o+1),y.poke(.7)},tip:()=>se("tipNextRole"),sound:""}),{root:e,jelly:y,update:_=>{if(!p.visible)return;const S=g.step(_);p.rotation.x=-.315-Math.min(2.5,Math.max(0,S)),S>=2.5&&(p.visible=!1)}}}const Us=new F(5.4,5.55,-2.7),Xo=-.28,Hc=3,Yo=4.9,ix=2.76,Vc=4.66,kr=840,Wa=1420,Gc=["#ffd866","#ff9eb5","#8fd0ff","#a5e3a0"],bn=3,Br=112,Hr=1206,du=28,is=72,Vr=Wa-52;function sx(n,e){const t=du*e,i=Math.max(1,Math.min(n,bn)),s=(Hr*e-t*(i-1))/i;return Array.from({length:n},(r,o)=>({x:112*e,y:Br*e+o*(s+t),w:688*e,h:s}))}function rx(n,e,t,i=t){const s=Pc(n,e,t,2);if(s.length<2)return s;if(w_(e)){const o=n.measureText(e).width;let a=null;for(const l of e.matchAll(/[，、；：]/g)){const c=e.slice(0,l.index+1),h=e.slice(l.index+1).trim(),u=n.measureText(c).width,f=n.measureText(h).width;!h||u>t||f>t||Math.min(u,f)<o*.25||(!a||Math.abs(u-f)<a.d)&&(a={d:Math.abs(u-f),lines:[c,h]})}if(a)return a.lines}const r=Pc(n,e,Math.min(i,Math.max(t*.5,n.measureText(e).width*.56)));return r.length===2?r:s}const Ns=(n,e,t,i)=>{n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.fill()};function ox(n,e,t,i,s,r){const o=e/kr,a=i.length,l=Math.max(1,Math.min(a,bn)),{active:c,prog:h,scroll:u,max:f,pitch:p}=r,g=f?Math.max(0,Math.min(a-bn,Math.round(u/p))):0;n.fillStyle="#141922",n.fillRect(0,0,e,t),n.fillStyle="#1c2330",n.fillRect(0,0,e,72*o),["#ff5f57","#febc2e","#28c840"].forEach((A,I)=>{n.fillStyle=A,Ns(n,(38+I*36)*o,36*o,11*o)}),Ke(n,"timeline",150*o,46*o,{size:27*o,weight:600,color:"#c5cfdd",font:pn});const y=f?`${g+1}–${g+bn} / ${a}`:se("projectCount",{n:a});Ke(n,y,e-36*o,46*o,{size:23*o,weight:600,color:"#6f7c90",align:"right",font:pn}),n.save(),n.beginPath(),n.rect(0,is*o,e,(Vr-is)*o),n.clip(),n.translate(0,-u);const m=s[a-1]||{y:Br*o,h:Hr*o},d=64*o,_=96*o,S=m.y+m.h+10*o,x=Math.max(_,u+is*o),N=Math.min(S,u+(Br+Hr)*o),P=h>=.999?S:x+(N-x)*h;n.lineCap="round",n.strokeStyle="#3a4658",n.lineWidth=6*o,n.beginPath(),n.moveTo(d,_),n.lineTo(d,P),n.stroke(),n.fillStyle="#2b3545";for(let A=_+48*o;A<P-10*o;A+=96*o)n.fillRect(d-9*o,A-1.5*o,18*o,3*o);if(n.fillStyle="#3a4658",Ns(n,d,_,7*o),P>=S-1&&(n.beginPath(),n.moveTo(d,S+26*o),n.lineTo(d-14*o,S),n.lineTo(d+14*o,S),n.closePath(),n.fill(),Ke(n,"now",d+24*o,S+22*o,{size:22*o,weight:600,color:"#6f7c90",font:pn})),s.forEach((A,I)=>{if(A.y+A.h-u<is*o||A.y-u>Vr*o)return;const M=i[I],v=M.color||Gc[I%Gc.length],T=A.y+56*o,C=ct((P-T)/(150*o));if(C<=0)return;const b=I===c,E=A.x+(1-C)*40*o;n.globalAlpha=C,n.strokeStyle=v,n.lineWidth=4*o,n.beginPath(),n.moveTo(d,T),n.lineTo(E+6*o,T),n.stroke(),n.fillStyle="#141922",Ns(n,d,T,28*o),n.fillStyle=v,Ns(n,d,T,(b?23:18)*o),n.save(),Wt(n,E,A.y,A.w,A.h,24*o),n.fillStyle=b?"#263142":"#1d2532",n.fill(),n.clip(),n.fillStyle=v,n.fillRect(E,A.y,12*o,A.h),n.restore(),b&&(Wt(n,E,A.y,A.w,A.h,24*o),n.strokeStyle=v,n.lineWidth=5*o,n.stroke());const O=l<=2?1:.8,z=he=>he*O*o,X=E+40*o,G=A.w-74*o,$=A.y;M.period&&Ke(n,M.period,X,$+z(62),{size:z(34),weight:700,color:v,font:pn,max:G-z(80)}),Ke(n,String(I+1).padStart(2,"0"),E+A.w-30*o,$+z(64),{size:z(40),weight:700,color:"rgba(255,255,255,0.13)",align:"right",font:pn}),Ke(n,M.name,X,$+z(158),{size:z(92),color:"#f2f5fa",max:G}),n.font=`700 ${z(32)}px ${Or}`;const ce=Math.min(G-z(46),n.measureText(M.tag).width);n.fillStyle="rgba(255,255,255,0.09)",Wt(n,X,$+z(184),ce+z(46),z(56),z(28)),n.fill(),Ke(n,M.tag,X+z(23),$+z(222),{size:z(32),weight:700,color:v,max:ce}),n.font=`800 ${z(34)}px ${Or}`,n.fillStyle=v,n.textAlign="left",n.textBaseline="alphabetic";const me=rx(n,M.what,G,A.w-46*o);me.forEach((he,be)=>n.fillText(he,X,$+z(296)+be*z(44)));const Ae=$+z(296)+(me.length-1)*z(44)+z(22),ke=z(48),Y=$+A.h-20*o-ke,oe=M.steps||[];if(oe.length&&l<=2){const he=z(44),be=Ae+z(30),re=Math.max(1,Math.floor((Y-z(16)-be)/he)+1),we=oe.length>re?[...oe.slice(0,re-1),`+${oe.length-re+1} more`]:oe,Ye=X+z(12);we.length>1&&(n.strokeStyle="#3a4658",n.lineWidth=z(4),n.beginPath(),n.moveTo(Ye,be),n.lineTo(Ye,be+(we.length-1)*he),n.stroke()),we.forEach((ne,ae)=>{n.fillStyle=v,Ns(n,Ye,be+ae*he,z(10)),Ke(n,ne,Ye+z(28),be+ae*he+z(11),{size:z(32),weight:600,color:"#c5cfdd",max:G-z(44)})})}else oe.length&&Ae+z(40)<Y&&Ke(n,oe.join(" → "),X,Ae+z(30),{size:z(27),weight:600,color:"#9aa6b8",max:G});n.font=`700 ${z(28)}px ${Or}`,n.textAlign="left",n.textBaseline="alphabetic";let ge=X;for(let he=0;he<M.keywords.length;he++){const be=M.keywords[he],re=n.measureText(be).width+z(32),we=M.keywords.length-he;if(ge+re>X+G-(we>1?z(60):0)){n.fillStyle="#9aa6b8",n.fillText(`+${we}`,ge+z(6),Y+ke*.7);break}n.fillStyle="#2a3446",Wt(n,ge,Y,re,ke,ke/2),n.fill(),n.fillStyle="#c5cfdd",n.fillText(be,ge+z(16),Y+ke*.7),ge+=re+z(10)}n.globalAlpha=1}),n.restore(),f){const A=(b,E,O)=>{n.fillStyle="#141922",n.fillRect(0,b*o,e,(E-b)*o),Ke(n,O,456*o,(E-9)*o,{size:22*o,weight:600,color:"#8fa0b8",align:"center",font:pn})};u>1&&g>0&&A(is,104,se("moreAbove",{n:g})),u<f-1&&a-bn-g>0&&A(1330,Vr,se("moreBelow",{n:a-bn-g}));const I=816*o,M=8*o,v=Br*o,T=Hr*o,C=T*bn/a;n.fillStyle="#232c3a",Wt(n,I,v,M,T,M/2),n.fill(),n.fillStyle="#6f7c90",Wt(n,I,v+(T-C)*ct(u/f),M,C,M/2),n.fill()}n.fillStyle="#2e6be6",n.fillRect(0,t-52*o,e,52*o),Ke(n,"● projects.timeline",30*o,t-17*o,{size:24*o,weight:800,color:"#fff",font:pn}),Ke(n,r.hint,e-30*o,t-17*o,{size:23*o,weight:700,color:"#dbe6ff",align:"right"})}function ax(n,{small:e},t){const i=ye.projects.length,s=e?kr/2:kr,r=e?Wa/2:Wa,o=s/kr,a=sx(i,o),l=a.length?a[0].h+du*o:0,c=Math.max(0,i-bn),h=c*l,u=dt(Ge.alu,{rough:.3,metal:.6}),f=dt(Ge.rubber,{rough:.45}),p=new F(8.75,Us.y,-4.05);n.add(st(.6,.95,.5,u,{x:p.x,y:-.7,z:-4.12,r:.08})),n.add(Et(.11,.11,p.y+.2,u,{x:p.x,y:.2,z:p.z})),n.add(Et(.19,.19,.44,f,{x:p.x,y:p.y-.22,z:p.z}));const g=new F(-Math.sin(Xo),0,Math.cos(Xo)),y=Us.clone().addScaledVector(g,-.34),m=y.clone().sub(p),d=mt(new Hn(m.length(),.2,.22),u);d.position.copy(p).addScaledVector(m,.5),d.rotation.y=Math.atan2(-m.z,m.x),n.add(d);const _=mt(new Vn(.17,16,12),f);_.position.copy(y),n.add(_);const S=nt(n,Us.x,Us.y,Us.z);S.rotation.y=Xo;const x=st(Hc,Yo,.3,Ge.bezel,{y:-Yo/2,r:.14,rough:.4});S.add(x),S.add(st(.95,.95,.16,f,{y:-.475,z:-.21,r:.05}));let N=[];const P=h&&!e,A=()=>N.some(Boolean)?se(P?"screenDragPlay":"screenPlay"):se(P?"screenDragOpen":"screenOpen"),I={active:-1,prog:1,scroll:0,max:h,pitch:l,hint:A()},M=Rt(s,r,re=>ox(re,s,r,ye.projects,a,I)),v=xn(ix,Vc,M,{rough:.3,emissive:!0});v.position.z=.156,S.add(v);const T=new Ht(S,{squash:.4,hop:.3,tilt:.35,grow:1.02}),C=new pt(0,{k:150,c:17}),b=re=>{if(!re||!re.uv||re.object!==v)return-1;const we=re.uv.x*s,Ye=(1-re.uv.y)*r;if(Ye<is*o||Ye>Vr*o)return-1;const ne=Ye+C.x;return a.findIndex(ae=>we>=26*o&&we<=ae.x+ae.w&&ne>=ae.y&&ne<=ae.y+ae.h)};let E=-1,O=-1,z=-1,X=!1,G=-1,$=null;const ce=()=>{const re=E>=0?E:O>=0?O:z;re!==I.active&&(I.active=re,X=!0)},me=re=>{if(!h||$||re<0||re>=i)return;const we=Math.round(C.target/l);re<we?C.target=re*l:re>we+bn-1&&(C.target=(re-bn+1)*l)},Ae=new F,ke=new F,Y=re=>!t||!re||!re.point?2.5*o:(t.getWorldDirection(Ae),2*ke.copy(re.point).sub(t.position).dot(Ae)*Math.tan(t.fov*Math.PI/360)/window.innerHeight*(r/Vc)),oe=re=>{re!==E&&(E=re,ce(),ve.emit("timeline:hover",re))},ge={hover:(re,we)=>oe(re?b(we):-1),move:re=>oe(b(re)),click:re=>{const we=b(re);T.poke(.3),we>=0&&ve.emit("timeline:poke",we)},tip:re=>{const we=b(re);return we>=0?se(N[we]?"tipPlayDemo":"tipOpen",{name:ye.projects[we].name}):P?se("tipDragScroll"):""},sound:re=>b(re)>=0?"tick":"pop"};return h&&(ge.grab=re=>{$={scale:Y(re),v:0,t:performance.now()},C.v=0,C.target=C.x},ge.drag=(re,we)=>{if(!$)return;const Ye=performance.now();let ne=-we*$.scale;const ae=C.x<0&&ne<0?-C.x:C.x>h&&ne>0?C.x-h:-1;ae>=0&&(ne*=.35/(1+ae/(45*o))),C.x+=ne,C.target=C.x,$.v=$.v*.5+ne/Math.max(Ye-$.t,4)*500,$.t=Ye},ge.drop=()=>{if(!$)return;const re=performance.now()-$.t>140?0:Math.max(-3200*o,Math.min(3200*o,$.v));$=null,C.target=Math.max(0,Math.min(c,Math.round((C.x+re*.2)/l)))*l,C.v=re,oe(-1)}),Dt(v,ge),Dt(x,{jelly:T}),ve.on("project:hover",re=>{O=re,ce(),me(re)}),ve.on("project:poke",re=>{O=re,ce(),me(re),T.poke(.45)}),ve.on("project:read",re=>{z=re,ce(),me(re)}),ve.on("demos",re=>{N=re,I.hint=A(),X=!0}),ve.on("lang",()=>{I.hint=A(),X=!0}),{root:S,jelly:T,update:re=>{if(h){$||(C.step(re),Math.abs(C.v)<2*o&&Math.abs(C.x-C.target)<.3*o&&C.snap(C.target));const we=!$&&C.v===0&&C.x===C.target;Math.abs(C.x-I.scroll)>(we?0:.05)&&(I.scroll=C.x,X=!0)}if(G>=0){G+=re;const we=ct(G/1.3);I.prog=1-Math.pow(1-we,3),X=!1,M.redraw(),we>=1&&(G=-1,h&&!$&&C.target===0&&Math.abs(C.x)<1&&C.kick(1800*o))}else X&&(X=!1,M.redraw())},arrive:()=>{T.arrive(),G=0},arm:{from:p.clone(),to:y.clone(),top:p.y+.1},size:{w:Hc,h:Yo}}}const lx=[Ge.navy,11093055,4160858];function cx(n){return Rt(840,132,(e,t,i)=>{const[s,r]=n();Ke(e,s,30,i/2+2,{size:58,color:"#f6e7bd",base:"middle",max:500}),Ke(e,r,t-30,i/2+2,{size:40,weight:700,color:"rgba(246,231,189,0.75)",align:"right",base:"middle",max:270})})}function hx(n,e,t,i,s,r){const o=nt(n,s,e,0);o.rotation.y=i;const a=dt(t,{rough:.7});o.add(st(3,.07,2.1,a,{y:0,r:.03})),o.add(st(3,.07,2.1,a,{y:.48,r:.03})),o.add(st(3,.55,.1,a,{y:0,z:1,r:.04})),o.add(st(2.88,.42,1.96,16052194,{y:.065,z:-.04,r:.02,rough:.95}));const l=cx(r),c=xn(2.8,.44,l,{rough:.7,transparent:!0});return c.position.set(0,.275,1.056),o.add(c),l}function ux(n,e){const t=nt(n,.1,e,-.05),i=nt(t);i.rotation.y=.5;const s=dt(2369583,{rough:.75});i.add(Et(.66,.74,.44,s)),i.add(st(1.9,.09,1.9,s,{y:.42,r:.035}));const r=mt(new Vn(.1,14,10),s);r.position.y=.53,i.add(r);const o=dt(Ge.gold,{rough:.45,metal:.3});i.add(st(.05,.04,.95,o,{y:.515,z:.47,r:.015}));const a=nt(i,0,.52,.95);return a.add(Et(.03,.03,.3,o,{y:-.3})),a.add(Et(.07,.11,.24,o,{y:-.5})),{holder:t,cap:i,tassel:a}}function dx(n){const e=nt(n,2.05,0,-.35),t=dt(Ge.gold,{rough:.22,metal:.9});e.add(st(1,.36,1,5979434,{r:.08,rough:.5})),e.add(Et(.2,.34,.14,t,{y:.36})),e.add(Et(.1,.14,.5,t,{y:.48}));const i=[[.1,0],[.3,.06],[.5,.3],[.6,.66],[.63,1],[.56,1],[.52,.66],[.42,.34],[.2,.14],[0,.12]].map(([a,l])=>new xe(a,l)),s=mt(new nr(i,40),dt(Ge.gold,{rough:.22,metal:.9,double:!0}));s.position.y=.95,e.add(s);for(const a of[-1,1]){const l=mt(new ir(.25,.05,10,20,Math.PI),t);l.rotation.z=-a*Math.PI/2,l.position.set(a*.6,1.52,0),e.add(l)}const r=Rt(430,120,(a,l,c)=>{a.fillStyle="#e9b949",a.fillRect(0,0,l,c),Ke(a,ye.awards[0]?ye.awards[0].short||ye.awards[0].name:se("award"),l/2,c/2+2,{size:44,color:"#4a3200",align:"center",base:"middle",max:l-30})}),o=xn(.86,.24,r,{rough:.4});return o.position.set(0,.18,.505),e.add(o),{trophy:e,plateTex:r}}function fx(n){const e=nt(n,6.3,0,-2.7),t=x=>x.replace(/\s*[（(].*[)）]\s*$/,""),i=[()=>{const x=ye.education;return[x[0]?x[0].school:"[University]",x[0]?t(x[0].period):""]},()=>{const x=ye.education;return[x[0]?t(x[0].degree):"[Degree]",x[1]?x[1].school:""]},()=>[se("honorsBook"),se("itemCount",{n:ye.awards.length})]],s=nt(e),r=i.map((x,N)=>hx(s,N*.56,lx[N],[.06,-.09,.04][N],[0,.12,-.08][N],x)),{holder:o,cap:a,tassel:l}=ux(e,3*.56+.01),{trophy:c,plateTex:h}=dx(e);ve.on("lang",()=>[...r,h].forEach(x=>x.redraw()));const u=new Ht(s,{hop:.5,tilt:.4,squash:.6,grow:1.03}),f=new Ht(a,{hop:1.6,tilt:1.4}),p=new Ht(c,{hop:1.1}),g=new pt(.5,{k:30,c:5}),y=new pt(0,{k:30,c:1.6});Dt(s,{jelly:u,tip:()=>{const x=ye.education;return x[0]?`${x[0].school} · ${x[0].degree}`:""},sound:"thud"});const m=()=>{f.poke(1.1),g.target+=Math.PI*2,y.kick(5)};Dt(a,{jelly:f,click:m,tip:()=>se("tipTossCap"),sound:"whoosh"}),Dt(c,{jelly:p,click:()=>{p.poke(1);const x=ye.awards[0];x&&x.photo&&setTimeout(()=>ve.emit("photo:open",0),220)},tip:()=>{const x=ye.awards[0];return x?x.photo?se("tipSeeAward",{name:x.name}):x.name:""},sound:"ding"});const d=x=>{a.rotation.y=g.step(x),l.rotation.x=y.step(x)*.25},_=()=>{u.arrive(),setTimeout(()=>(f.poke(.9),y.kick(4)),160),setTimeout(()=>p.poke(.8),300)},S=()=>(f.poke(.55),y.kick(3));return{root:e,update:d,arrive:_,cap:{holder:o,home:o.position.clone(),toss:m,bounce:S}}}const Nn=new Image;function px(){return Rt(256,256,(n,e,t)=>{const i=n.createRadialGradient(e/2,t/2,20,e/2,t/2,e/2);i.addColorStop(0,"#6a4026"),i.addColorStop(.8,"#55301b"),i.addColorStop(1,"#c79a6a"),n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="#ecd6b4",n.beginPath(),n.moveTo(128,196),n.bezierCurveTo(30,130,70,50,128,100),n.bezierCurveTo(186,50,226,130,128,196),n.fill()})}function mx(n){n.add(Et(1,1,.07,Ge.cork,{x:6.8,z:2.3,rough:.9}));const e=nt(n,6.8,.07,2.3);e.rotation.y=-.35;const t=nt(e),i=[[0,0],[.58,0],[.68,.1],[.68,1.24],[.645,1.32],[.6,1.32],[.57,1.24],[.57,.18],[0,.18]].map(([y,m])=>new xe(y,m));t.add(mt(new nr(i,48),dt(Ge.ceramic,{rough:.2,clearcoat:.7,double:!0})));const s=mt(new ir(.3,.085,12,24,Math.PI),dt(Ge.ceramic,{rough:.2,clearcoat:.7}));s.rotation.z=-Math.PI/2,s.position.set(.68,.68,0),t.add(s);const r=new ht(new cl(.572,40),new yn({map:px(),roughness:.25}));r.rotation.x=-Math.PI/2,r.rotation.z=.35,r.position.y=1.12,t.add(r);const o=Rt(512,288,(y,m,d)=>{Ke(y,se("mugCoffee"),m/2,150,{size:112,color:"#4e2d1a",align:"center",max:m-40}),Ke(y,se("mugChat"),m/2,214,{size:40,weight:700,color:"#b98a5e",align:"center",max:m-40})});ve.on("lang",()=>o.redraw());const a=new ht(new so(.687,.687,.62,32,1,!0,.35-.8,1.6),new yn({map:o,transparent:!0,roughness:.3}));a.position.y=.68,t.add(a);const l=[];for(let y=0;y<5;y++){const m=new Ni({color:13485755,transparent:!0,opacity:0,depthWrite:!1}),d=new ht(new Vn(.15,12,10),m);d.raycast=()=>{},e.add(d),l.push(d)}const c=new Ht(e,{hop:1.1}),h=4;let u=0;const f=new pt(1,{k:70,c:9}),p=new pt(0,{k:80,c:9});return Dt(e,{jelly:c,click:()=>{u<h?(u++,c.poke(.7),p.kick(3.2)):(u=0,c.arrive()),f.target=1-u/h,ve.emit("sip",u)},tip:()=>se(u<h?"tipSip":"tipRefill"),sound:()=>u<h?"sip":"pour"}),{root:e,cup:t,jelly:c,update:(y,m)=>{const d=ct(f.step(y),0,1.04);r.position.y=.2+d*.92,r.visible=d>.03,t.rotation.x=Math.max(0,p.step(y))*.9;const _=Math.min(1,d*1.3);l.forEach((S,x)=>{const N=(m*.32+x/l.length)%1;S.position.set(Math.sin(N*6+x*2)*.13*(.4+N),1.25+N*1.5,Math.cos(N*5+x)*.08),S.scale.setScalar(.5+N*1.2),S.material.opacity=Math.sin(Math.PI*N)*.5*_})}}}const jo=()=>Math.floor(Date.now()/6e4);function gx(){const n=new Date;return`${String(n.getHours()).padStart(2,"0")}:${String(n.getMinutes()).padStart(2,"0")}`}function vx(n,e,t){ye.contact,n.fillStyle="#f3f5f9",n.fillRect(0,0,e,t),Ke(n,gx(),34,52,{size:26,color:"#1e2227"}),n.fillStyle="#1e2227",Wt(n,e-82,30,48,24,7),n.fill();const i=e/2,s=176;if(Nn.complete&&Nn.naturalWidth){n.fillStyle="#fff",n.beginPath(),n.arc(i,s,74,0,Math.PI*2),n.fill(),n.save(),n.beginPath(),n.arc(i,s,66,0,Math.PI*2),n.clip();const r=Math.min(Nn.naturalWidth,Nn.naturalHeight);n.imageSmoothingQuality="high",n.drawImage(Nn,(Nn.naturalWidth-r)/2,(Nn.naturalHeight-r)/2,r,r,i-66,s-66,132,132),n.restore()}else n.fillStyle="#2e6be6",n.beginPath(),n.arc(i,s,74,0,Math.PI*2),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(i,158,26,0,Math.PI*2),n.fill(),n.beginPath(),n.ellipse(i,226,46,30,0,Math.PI,0),n.fill();Ke(n,ye.name,e/2,318,{size:46,color:"#1e2227",align:"center",max:e-50}),Ke(n,ye.title,e/2,360,{size:26,color:"#2e6be6",align:"center",max:e-60}),Qr().slice(0,3).forEach((r,o)=>{const a=404+o*110;n.fillStyle="#fff",Wt(n,26,a,e-52,94,24),n.fill(),Ke(n,r.label,50,a+36,{size:21,weight:700,color:"#8b929c"}),Ke(n,r.value,50,a+74,{size:29,color:"#1e2227",max:e-100})}),n.fillStyle="#3f9b62",Wt(n,26,742,e-52,56,28),n.fill(),Ke(n,se("getInTouch"),e/2,780,{size:27,color:"#fff",align:"center",max:e-90})}function _x(n){const e=nt(n,8.15,0,1);e.rotation.y=-.3;const t=dt(Ge.alu,{rough:.3,metal:.6});e.add(st(1.3,.12,1.8,t,{z:-.3,r:.05})),e.add(st(1.3,.24,.16,t,{y:.1,z:.5,r:.07}));const i=nt(e,0,.14,.36);i.rotation.x=-.7;const s=st(.9,1.5,.1,t,{y:.05,z:-.13,r:.04});i.add(s);const r=mt(su(1.08,2.15,.13,.17),dt(2303790,{rough:.3}));r.position.y=1.075,i.add(r);const o=Rt(392,820,vx);Nn.onload=()=>o.redraw(),ve.on("lang",()=>o.redraw()),Nn.src=lu;const a=xn(.98,2.05,o,{rough:.25,emissive:!0});a.position.set(0,1.075,.068),i.add(a);const l=new Ht(e,{hop:.9,tilt:.6}),c=new pt(0,{k:1400,c:9});Dt(e,{jelly:l,click:()=>{l.poke(.7),c.kick(9)},tip:()=>se("tipBuzz"),sound:"buzz"});let h=jo();return{root:e,jelly:l,update:p=>{i.rotation.z=c.step(p)*.12,jo()!==h&&(h=jo(),o.redraw())},ring:()=>{c.kick(11),Ut("buzz",{vol:.55})}}}function xx(n){const e=mx(n),t=_x(n);return{update:(i,s)=>{e.update(i,s),t.update(i)},cup:e.cup,arrive:()=>{e.jelly.arrive(),setTimeout(()=>(t.jelly.poke(.6),t.ring()),220)}}}function yx(n){const e=nt(n,-8.05,0,2.9),t=dt(Ge.pot,{rough:.8});e.add(Et(.6,.56,.07,t)),e.add(Et(.66,.48,.86,t,{y:.07})),e.add(Et(.73,.73,.18,t,{y:.84})),e.add(Et(.64,.64,.04,4863528,{y:1,rough:1}));const i=new Vn(1,18,12),s=[],r=(c,h,u,f)=>{for(let p=0;p<c;p++){const g=nt(e,0,1,0);g.rotation.y=f+p/c*Math.PI*2;const y=h+p%2*.12;g.rotation.z=y;const m=mt(i,dt(p%2?Ge.leaf:Ge.leafDark,{rough:.55}));m.scale.set(.075,u,.3),m.position.y=u*.92,g.add(m),s.push({pivot:g,t:y,s:new pt(0,{k:42,c:2.4}),ph:Math.random()*6})}};r(4,.2,.86,.4),r(5,.62,.74,0);const o=new Ht(e,{hop:.7,tilt:.5,grow:1.04}),a=c=>s.forEach(h=>h.s.kick((Math.random()-.5)*c));return Dt(e,{jelly:o,sound:"rustle",hover:c=>c&&a(2.2),click:()=>{o.poke(.8),a(6)}}),{root:e,jelly:o,update:(c,h)=>{for(const u of s)u.s.target=Math.sin(h*1.1+u.ph)*.12,u.pivot.rotation.z=u.t+u.s.step(c)*.2}}}function Mx(n){const e=nt(n,4,0,-3);e.add(Et(.44,.38,1.05,7438479,{rough:.5})),[[Ge.noteY,-.14,.1,.16],[Ge.blue,.12,-.08,-.2],[Ge.red,.02,.16,.06]].forEach(([s,r,o,a])=>{const l=nt(e,r,.3,o);l.rotation.z=a,l.rotation.x=a*.6,l.add(Et(.055,.055,1.25,s,{rough:.45})),l.add(Et(.012,.055,.16,15323046,{y:1.25,rough:.7}))});const i=new Ht(e,{hop:1});return Dt(e,{jelly:i}),{root:e,jelly:i}}function Sx(n){const e=yx(n);return Mx(n),{plant:e,update:e.update}}const Ko=new F(5,0,-.55),Fs=new F(0,.05,0),bx=4;function Ex(){const s=[0,.24,.5,.74,1.001],r=s.length-2,o=.022,a=.028,l=.04,c=S=>.15*(1-.66*Math.pow(S,1.3)),h=S=>S>.9?Math.sqrt(Math.max(0,1-((S-.9)/.1)**2)):1,u=new tt(16112032),f=new tt(14918985),p=new tt(11034398),g=new tt,y=[],m=[],d=[];for(let S=0;S<=150;S++){const x=S/150*2-1,N=Math.abs(x),P=x<0?-1:1,A=x*1.38,I=.6*Math.sin(A),M=.6*(1-Math.cos(A)),v=Math.sin(A),T=-Math.cos(A),C=.5*(c(N)+o*r*(1-N))*h(N);for(let b=0;b<=32;b++){const E=-Math.PI/2+b/32*Math.PI*2,O=E-Math.PI/2,z=Math.min(1,Math.abs(N+l*O*P));let X=0;for(;X<r&&z>=s[X+1];)X++;const G=ct((z-s[X])/(s[X+1]-s[X])),$=Math.pow(Math.sin(Math.PI*G),.7),ce=(c(N)+o*(r-X)+a*$)*h(N),me=Math.cos(E),Ae=Math.sin(E),ke=ce*1.12*me,Y=ce*(Ae>0?.95:.5)*Ae;y.push(I+v*ke,C+Y,M+T*ke);const oe=X>0?Math.exp(-G/.14):0,ge=ct(.3+.38*Math.max(0,Ae)+.22*$+.3*N*N-.6*oe-(Ae<0?.25:0)+.05*Math.sin(z*110));ge<.5?g.copy(u).lerp(f,ge/.5):g.copy(f).lerp(p,(ge-.5)/.5),m.push(g.r,g.g,g.b)}}for(let S=0;S<150;S++)for(let x=0;x<32;x++){const N=S*33+x,P=N+32+1;d.push(N,N+1,P,N+1,P+1,P)}const _=new qt;return _.setAttribute("position",new gt(y,3)),_.setAttribute("color",new gt(m,3)),_.setIndex(d),_.computeVertexNormals(),_.translate(0,0,-.108),_}function wx(n,e){const t=nt(n,Ko.x,Ko.y,Ko.z),i=[[0,0],[.58,0],[.74,.02],[.97,.1],[1,.105],[.98,.125],[.72,.05],[0,.035]].map(([I,M])=>new xe(I,M));t.add(mt(new nr(i,56),dt(Ge.ceramic,{rough:.2,clearcoat:.7,double:!0})));const s=new Vn(1,8,6);[[.1,.62],[-.62,.34],[.5,.52],[-.2,-.6],[.66,-.18],[-.44,.58]].forEach(([I,M],v)=>{const T=mt(s,dt(v%2?15318122:14129733,{rough:.7}));T.scale.set(.045,.012,.03),T.rotation.y=v*1.3,T.position.set(I,.056,M),t.add(T)});const r=nt(t,Fs.x,Fs.y,Fs.z),o=nt(r);o.rotation.y=.35,o.scale.setScalar(1.08);const a=new eu({vertexColors:!0,roughness:.42,clearcoat:.45,clearcoatRoughness:.3,side:Kt});o.add(mt(Ex(),a));const l=new Ht(o,{hop:1.3,tilt:1.1,grow:1.1}),c={root:t,jelly:l,onReveal:null},h=sr(),u=new pt(0,{k:60,c:9.5}),f={x:0,y:.08};ve.on("egg:target",I=>Object.assign(f,I));let p=!1,g=!1,y=0,m=.5;Dt(t,{jelly:l,click:()=>{g=!0,l.poke(.9),ve.emit("egg:open"),!h&&(p=!0,u.target=1,m=window.matchMedia("(max-width: 860px)").matches?.4:.5,setTimeout(()=>p&&c.onReveal&&c.onReveal(r.getWorldPosition(new F)),430))},tip:()=>se(g?"tipCroissant":"tipCroissantHmm"),sound:"whoosh"}),ve.on("egg:close",()=>{p&&(p=!1,u.target=0,setTimeout(()=>l.poke(1.1),360))});const d=new F,_=new F,S=new F,x=new kt,N=new kt,P=new kt,A=new F(0,1,0);return c.update=I=>{const M=u.step(I);if(!p&&Math.abs(M)<.002&&u.resting){r.position.copy(Fs),r.quaternion.identity(),r.scale.setScalar(1);return}const v=ct(M);d.set(f.x,f.y,.5).unproject(e),_.copy(d).sub(e.position).normalize(),S.copy(e.position).addScaledVector(_,bx).sub(t.position),r.position.lerpVectors(Fs,S,M),r.position.y+=Math.sin(Math.PI*v)*.6,y+=I*1.2*v,d.copy(A).lerp(_.negate(),.62).normalize(),x.setFromUnitVectors(A,d).multiply(N.setFromAxisAngle(A,y)),r.quaternion.copy(P).slerp(x,v),r.scale.setScalar(At(1,m,v))},c}const Tx=14251863,Zr=1.5,Ci=1,$a=1.05,Bs=.25,es=Zr/12,Zo=Ci/4,Wc=.24,xi={W:Zr,H:Ci,D:$a,LEG:Bs},$c=(n,e,t)=>({yaw:n.yaw+(e.yaw-n.yaw)*t,el:n.el+(e.el-n.el)*t,stretch:n.stretch+(e.stretch-n.stretch)*t});function Ax(n,{x:e=0,y:t=0,z:i=0,ry:s=0,size:r=1}={}){const o=nt(n,e,t,i);o.rotation.y=s,o.scale.setScalar(r);const a=dt(Tx,{rough:.42,clearcoat:.5}),l=dt(1974823,{rough:.25,clearcoat:.6}),c=nt(o),h=[-4.5,-2.5,2.5,4.5].map(A=>{const I=mt(ii(es*1.05,Bs+.08,.36,.045,3),a);return I.position.set(A*es,(Bs+.08)/2,0),c.add(I),I}),u=(Bs+.08)/2,f=nt(c,0,Bs,0),p=mt(ii(Zr,Ci,$a,.17,5),a);p.position.y=Ci/2,f.add(p);const g=[-1,1].map(A=>{const I=mt(ii(es*1.05,Ci/4,.09,.04,3),l,{cast:!1});return I.position.set(A*3.5*es,Ci*.625,$a/2-.025),f.add(I),{eye:I,x0:I.position.x,y0:I.position.y}}),y=[-1,1].map(A=>{const I=nt(f,A*(Zr/2-.02),Ci*.375,0),M=mt(ii(es*2+.04,Zo,.4,.07,3),a);return M.position.x=A*(es+.02),I.add(M),{sx:A,pivot:I}}),m=({q:A=0,hopY:I=0,lean:M=0,turn:v=0,blink:T=0,look:C=0,lookY:b=0,happy:E=0,legs:O})=>{c.position.y=I,f.scale.set(1+A*.5,1-A,1+A*.5),f.rotation.set(0,v,M);for(const{eye:z,x0:X,y0:G}of g)z.scale.y=Math.max(.08,(1-T)*(1-.72*E)),z.position.x=X+C*.035,z.position.y=G+b*.03;h.forEach((z,X)=>z.position.y=u+(O?O[X]:0))},d=(A,{yaw:I,el:M,stretch:v})=>{const{sx:T,pivot:C}=y[A];C.scale.x=v,C.rotation.set(0,T>0?-I:I,T>0?M:-M)},_=new F,S=(A,I)=>{const{sx:M,pivot:v}=y[A];f.updateWorldMatrix(!0,!1),_.copy(I),f.worldToLocal(_),_.y+=Zo/2,_.sub(v.position);const T=Math.hypot(_.x,_.z);return{yaw:Math.atan2(_.z,M*_.x),el:Math.atan2(_.y,T),stretch:_.length()/Wc}},x=(A,{yaw:I,el:M,stretch:v},T)=>{const{sx:C,pivot:b}=y[A];f.updateWorldMatrix(!0,!1);const E=Wc*v,O=Math.cos(M)*E;return T.set(C*O*Math.cos(I),Math.sin(M)*E-Zo/2,O*Math.sin(I)).add(b.position),f.localToWorld(T)},N={left:null,right:null},P=(A,I,M)=>{m(A);const v=S(0,I);v.el+=A.lift;const T=S(1,M),C={...A.free,stretch:1};N.left=$c(v,C,1-A.onKey),N.right=$c(T,C,1-A.onMouse),d(0,N.left),d(1,N.right)};return d(0,{yaw:0,el:0,stretch:1}),d(1,{yaw:0,el:0,stretch:1}),{root:o,hop:c,top:f,torso:p,legs:h,eyes:g,pose:m,apply:d,solve:S,tip:x,update:P,last:N}}const Qn=Math.PI*2,Jo=new F(0,1,0),Tt=(n,e)=>n+Math.random()*(e-n),Qo=(n,e)=>1-Math.exp(-n*e);function Cx(n,e,t){const{keyboard:i,monitor:s,badge:r,calendar:o,screen2:a,study:l,coffee:c}=t,h=sr(),u=A_(),f=e.size,p=nt(n),g=nt(p),y=Ax(g),m=new Ht(g,{hop:.7,tilt:.7,grow:1.08}),d={root:p,jelly:m,onReveal:null},_={q:0,hopY:0,lean:0,turn:0,spin:0,blink:0,look:0,lookY:0,happy:0,legs:[0,0,0,0],arm:[null,null],rate:16,gaze:!1},S=()=>{_.q=_.hopY=_.lean=_.turn=_.spin=_.blink=_.look=_.lookY=_.happy=0,_.legs.fill(0),_.arm[0]=_.arm[1]=null,_.rate=16,_.gaze=!1},x=[0,1].map(()=>({p:new F,lift:0})),N=[0,1].map(()=>({yaw:0,el:0,stretch:1})),P=(L,B,W=0)=>{x[L].p.copy(B),x[L].lift=W,_.arm[L]=x[L]},A=(L,B,W,J=1)=>{const ue=N[L];ue.yaw=B,ue.el=W,ue.stretch=J,_.arm[L]=ue},I={yaw:.3,el:-.6,stretch:1},M=L=>{A(0,.25,1.15+Math.sin(L*13)*.18,1.35),A(1,.25,1.15+Math.sin(L*13+2)*.18,1.35),_.happy=1,_.gaze=!0},v=(L,B)=>{A(L,.45+Math.sin(B*14)*.4,1.3,1.2),_.happy=Math.max(_.happy,.6)},T=new F,C=new F,b=new F,E={},O=r.card,z=(L,B,W,J)=>J.set(L,B,O.flip.position.z+W).applyMatrix4(O.node.matrixWorld);let X=0,G=0;E.badge={name:"badge",nest:[r.root,r.pin],where(L){O.node.updateWorldMatrix(!0,!1),z(1,-.1-xi.LEG,.48,L.pos),O.node.getWorldQuaternion(L.tilt),L.yaw=0,L.scale=1},enter(){h||r.nudge(.9),X=O.flip.rotation.y,G=0,this.wave=1.3,this.next=Tt(4,7)},grip(){r.root.updateWorldMatrix(!0,!1),P(0,T.set(.12,-1.05,.07).applyMatrix4(r.root.matrixWorld))},still(){this.grip(),A(1,.5,-.3)},play(L,B){const W=O.flip.rotation.y;G+=(Math.abs(W-X)/Math.max(L,.001)-G)*Qo(12,L),X=W;const J=ct(G*.25-.1);_.hopY=J*.55*Math.abs(Math.sin(B*10));for(let ue=0;ue<4;ue++)_.legs[ue]=Math.sin(B*3.2+ue*1.7)*.05;if(J>.05){M(B);return}this.grip(),this.next-=L,this.next<0&&(this.wave=1.4,this.next=Tt(5,9)),this.wave>0?(this.wave-=L,v(1,B)):A(1,.5,-.3)}},E.type={name:"type",nest:[i.root],where(L){i.keyTop(8,L.pos),L.yaw=0,L.tilt.identity(),L.scale=1},enter(){i.ghost=!1,this.phase=0,this.burst=0,this.next=Tt(.8,2),this.was=s.typing(),this.joy=0,this.prev=[.5,0]},leave(){i.ghost=!0},claws(L,B){i.keyTop(7,T),T.z+=.16,P(0,T,L),i.keyTop(9,T),T.z+=.16,P(1,T,B)},still(){this.claws(.25,.25)},play(L,B){const W=s.typing();if(this.was&&!W&&(this.joy=1.2),this.was=W,this.joy>0){this.joy-=L,M(B),_.hopY=Math.abs(Math.sin(this.joy*7.5))*.35;return}if(this.next-=L,!W&&this.burst<=0&&this.next<0&&(this.burst=Tt(.7,1.6),this.next=Tt(2.5,5.5)),this.burst-=L,!W&&this.burst<=0){this.claws(.22,.22);return}this.phase+=L*(W?7:5.5);const J=[0,0];for(let ue=0;ue<2;ue++){const Te=(this.phase+ue*.5)%1;Te<this.prev[ue]&&i.press(ue?9:7,.55),this.prev[ue]=Te,J[ue]=.6*Math.sin(Math.PI*Te)**2}this.claws(J[0],J[1]),_.rate=40,_.lean=Math.sin(this.phase*Qn)*.05,_.q=.05+Math.abs(Math.sin(this.phase*Qn))*.03,_.legs[1]=Math.max(0,Math.sin(this.phase*Qn))*.04,_.legs[2]=Math.max(0,-Math.sin(this.phase*Qn))*.04,_.gaze=!0,_.lookY=-.6,_.look=Math.sin(B*1.3)*.3}};const $=[];i.keys.forEach((L,B)=>L.skill>=0&&$.push(B)),E.keys={name:"keys",nest:[i.root],cur:$[0],from:-1,hopT:1,h:.5,dx:0,wait:1,ask:-1,prepare(L){let B=$[0],W=1/0;for(const J of $){const ue=i.keyTop(J,T).distanceToSquared(L);ue<W&&(W=ue,B=J)}this.cur=B,this.hopT=1},where(L){this.hopT<1?(i.keyTop(this.from,C),i.keyTop(this.cur,b),L.pos.lerpVectors(C,b,ti(this.hopT)),L.pos.y+=Math.sin(Math.PI*this.hopT)*this.h):i.keyTop(this.cur,L.pos),L.yaw=0,L.tilt.identity(),L.scale=1},enter(){i.ghost=!1,this.wait=Tt(.5,.9),this.land()},leave(){i.ghost=!0,this.hopT=1},land(){i.press(this.cur,1);const L=i.keys[this.cur].skill;L>=0&&ve.emit("key:poke",L)},hopTo(L){i.keyTop(this.cur,C),i.keyTop(L,b),this.dx=b.x-C.x,this.h=.45+.12*C.distanceTo(b),this.from=this.cur,this.cur=L,this.hopT=0},pick(){i.keyTop(this.cur,C);const L=$.filter(W=>W!==this.cur&&i.keyTop(W,b).distanceTo(C)<1.75),B=L.length?L:$.filter(W=>W!==this.cur);return B[Math.floor(Math.random()*B.length)]},still(){A(0,.3,.2),A(1,.3,.2)},play(L,B){if(this.hopT<1){this.hopT=Math.min(1,this.hopT+L/.34),_.q=this.hopT<.5?-.2:-.06,_.turn=ct(this.dx*.25,-.4,.4)*Math.sin(Math.PI*this.hopT),A(0,.2,.95,1.25),A(1,.2,.95,1.25),_.happy=.5,_.legs.fill(.05),this.hopT>=1&&(this.land(),m.sq.kick(-1.8),this.wait=Tt(1.3,2.4));return}const W=this.ask>=0&&this.ask!==this.cur;this.wait-=L,W&&this.wait>.18&&(this.wait=.18),this.wait<=0&&this.hopTo(W?this.ask:this.pick());const J=B*7;_.legs[0]=_.legs[1]=Math.max(0,Math.sin(J))*.05,_.legs[2]=_.legs[3]=Math.max(0,-Math.sin(J))*.05,_.lean=Math.sin(J/2)*.06,A(0,.35,.25+Math.sin(J/2)*.35,1.05),A(1,.35,.25-Math.sin(J/2)*.35,1.05)}},ve.on("skill:hover",L=>E.keys.ask=L>=0&&i.skillKey[L]!==void 0?i.skillKey[L]:-1);const ce={up:.75,h:1.1,wave:1.2};E.hatch={name:"hatch",nest:[i.root],where(L){i.keyTop(i.claudeKey,L.pos),L.yaw=0,L.tilt.identity(),L.scale=1},enter(){i.ghost=!1,this.t=0,this.landed=!1},leave(){i.ghost=!0},play(L,B){this.t+=L,_.gaze=!0;const W=this.t/ce.up;if(W<1){_.hopY=Math.sin(Math.PI*W)*ce.h,_.spin=Qn*ti(W),_.q=W<.5?-.24:-.08,_.happy=1,_.lookY=.5,_.rate=28,A(0,.2,1.25,1.3),A(1,.2,1.25,1.3),_.legs.fill(.05);return}this.landed||(this.landed=!0,m.sq.kick(-2.4),i.press(i.claudeKey,1.2),Ut("pop",{vol:.3})),v(1,B),A(0,.35,.3,1.05),_.lookY=.2,this.t>ce.up+ce.wave&&(Me=ie(Qe))}};const me=a.arm,Ae={hide:.68,peek:.42,hot:.32};E.arm={name:"arm",u:Ae.hide,hot:!1,hop:0,where(L){L.pos.lerpVectors(me.from,me.to,this.u),L.pos.y=me.top,L.yaw=-.28,L.tilt.identity(),L.scale=1},enter(){this.out=!1,this.wait=Tt(.6,1.2),this.waving=0},grip(){for(let L=0;L<2;L++)T.lerpVectors(me.from,me.to,this.u+(L?-.09:.09)),T.y=me.top,P(L,T)},still(){this.u=Ae.peek,this.grip()},play(L,B){this.wait-=L,this.wait<0&&(this.out=!this.out,this.wait=this.out?Tt(1.6,2.6):Tt(1.2,2.4),this.out&&Math.random()<.45&&(this.waving=1.1));const W=this.out||this.hot;this.u+=((this.hot?Ae.hot:this.out?Ae.peek:Ae.hide)-this.u)*Qo(5,L),this.grip(),this.hot?(_.gaze=!0,_.look=-1,_.lean=.1,_.happy=.3):this.waving>0&&W&&(this.waving-=L,v(1,B)),this.hop>0&&(this.hop-=L,_.hopY=Math.sin(Math.PI*ct(1-this.hop/.4))*.35,_.happy=1)}};const ke=L=>E.arm.hot=L>=0;ve.on("timeline:hover",ke),ve.on("project:hover",ke);const Y=()=>E.arm.hop=.4;ve.on("timeline:poke",Y),ve.on("project:poke",Y);const oe={desk:1.6,phone:1.55},ge={x:-.2,claw:.8},he=(L,B,W,J,ue)=>{const Te=Math.sin(L.rotation.y),Ve=Math.cos(L.rotation.y);return ue.set(L.position.x+B*Ve+W*Te,J,L.position.z-B*Te+W*Ve)},be={px:null,h:1};ve.on("resize",()=>be.px=null);const re=new F,we=L=>{let B=1/0;for(const W of[-1.5/2,xi.W/2])for(const J of[-.77-xi.D/2,-.77+xi.D/2])he(o.root,ge.x+W,J,L+xi.LEG+xi.H*1.02+.03,re).project(e.camera),B=Math.min(B,(1-re.y)/2*be.h);return B},Ye=()=>{const L=f.small?oe.phone:oe.desk;if(be.px===null){const J=document.querySelector("header"),ue=e.renderer.domElement.getBoundingClientRect(),Te=J?Math.max(0,...[...J.children].map(Ve=>Ve.getBoundingClientRect().bottom)):0;be.px=Te?Te+2-ue.top:-1/0,be.h=ue.height||1}if(we(L)>=be.px)return L;let B=0,W=L;for(let J=0;J<10;J++){const ue=(B+W)/2;we(ue)>=be.px?B=ue:W=ue}return B};E.calendar={name:"calendar",nest:[o.root],y:0,z:0,st:"down",t:0,joy:!1,where(L){const B=o.root;he(B,ge.x,At(-1.34,-.77,this.z),this.y,L.pos),L.yaw=B.rotation.y,L.tilt.identity(),L.scale=1},prepare(){this.st="down",this.y=this.z=0},enter(){this.st="down",this.wait=Tt(.4,.9),this.y=this.z=0,this.joy=!1},claws(){const L=o.root;L.updateWorldMatrix(!0,!1),P(0,T.set(ge.x-ge.claw,2.42,.03).applyMatrix4(L.matrixWorld)),P(1,T.set(ge.x+ge.claw,2.42,.03).applyMatrix4(L.matrixWorld))},still(){this.y=Ye(),this.z=1,this.claws()},peek(L){(this.st==="down"||this.st==="fall")&&(this.st="rise",this.t=0,this.y0=this.y,this.z0=this.z),L&&(this.joy=!0)},play(L,B){const W=Ye();if(this.t+=L,this.st==="down"){this.y=this.z=0,this.wait-=L,this.wait<=0&&this.peek(!1),A(0,.3,-.4),A(1,.3,-.4);return}if(this.st==="rise"){const ue=ct(this.t/.3);this.y=At(this.y0,W,Math.sin(ue*Math.PI/2)),this.z=At(this.z0,1,ue),_.q=f.small?-.06:-.2,this.claws(),ue>=1&&(this.st="top",this.t=0,this.hold=this.joy?1.4:Tt(.7,1.3));return}if(this.st==="top"){this.y=W+Math.sin(B*5)*.03,this.z=1,this.claws(),this.joy?_.happy=1:(_.gaze=!0,_.look=Math.sin(B*2.2)>0?.8:-.8),this.t>this.hold&&(this.st="fall",this.t=0);return}const J=ct(this.t/.28);this.y=W*(1-J*J),this.z=1-J,A(0,.2,1,1.2),A(1,.2,1,1.2),J>=1&&(this.st="down",this.wait=Tt(1.4,3.2),this.joy=!1,m.sq.kick(-1.5))}},ve.on("job",()=>Se===E.calendar&&E.calendar.peek(!0)),E.grad={name:"grad",where(L){L.pos.set(6.9,0,-.9),L.yaw=-.15,L.tilt.identity(),L.scale=1},enter(){this.t=0,this.nod=Tt(3,5),qe(!0,.15)},leave(){qe(!1)},still(){A(0,.3,.5,1.1),A(1,.3,.5,1.1),_.happy=.5},play(L,B){if(this.t+=L,this.t>.75&&this.t<2){M(B),_.hopY=Math.abs(Math.sin((this.t-.75)*7))*.3;return}_.happy=.35,A(0,.1,-.35),A(1,.1,-.35),this.nod-=L,this.nod<0&&(this.nod=Tt(3.5,6),m.sq.kick(-1.6),l.cap.bounce())}};const ne=c.cup;E.mug={name:"mug",nest:[ne],where(L){ne.updateWorldMatrix(!0,!1),L.pos.set(0,.8,0).applyMatrix4(ne.matrixWorld),ne.getWorldQuaternion(L.tilt),L.yaw=.35,L.scale=.65},enter(){this.wave=1.4,this.next=Tt(4,7),this.pop=0},rim(L,B){return B.set(L?.6:-.6,1.36,0).applyAxisAngle(Jo,.35).applyMatrix4(ne.matrixWorld)},still(){P(0,this.rim(0,T)),P(1,this.rim(1,T)),_.happy=.7},play(L,B){_.happy=.75,_.q=Math.sin(B*1.7)*.03,_.hopY=Math.sin(B*1.2)*.025,P(0,this.rim(0,T)),this.next-=L,this.next<0&&(this.wave=1.3,this.next=Tt(5,9)),this.wave>0?(this.wave-=L,v(1,B),_.happy=.9):P(1,this.rim(1,T)),this.pop>0&&(this.pop-=L,_.hopY+=Math.sin(Math.PI*ct(1-this.pop/.5))*.3,_.happy=1)}},ve.on("sip",()=>Se===E.mug&&(E.mug.pop=.5));const ae=l.cap.holder,U={state:"home",t:0,wait:0,p0:new F,q0:new kt,s0:1},Oe=new F,fe=new kt,De=new kt,Ee=new kt().setFromAxisAngle(Jo,-.5);function qe(L,B=0){U.state=L?"up":"down",U.t=0,U.wait=B,U.p0.copy(ae.position),U.q0.copy(ae.quaternion),U.s0=ae.scale.x,L&&!h&&(l.cap.toss(),Ut("whoosh",{vol:.5,delay:B}))}const Ue=L=>{if(U.state==="home")return;y.top.updateWorldMatrix(!0,!1),Oe.set(0,xi.H,0).applyMatrix4(y.top.matrixWorld),l.root.worldToLocal(Oe),y.top.getWorldQuaternion(fe).multiply(Ee);const B=U.state==="up"||U.state==="on";if(h||U.state==="on"){ae.position.copy(B?Oe:l.cap.home),ae.quaternion.copy(B?fe:De),ae.scale.setScalar(B?.8:1),U.state=B?"on":"home";return}if(U.wait>0)return void(U.wait-=L);U.t+=L/(B?.62:.5);const W=ct(U.t),J=ti(W);ae.position.lerpVectors(U.p0,B?Oe:l.cap.home,J),ae.position.y+=Math.sin(Math.PI*W)*(B?.75:.6),ae.quaternion.slerpQuaternions(U.q0,B?fe:De,J),ae.scale.setScalar(At(U.s0,B?.8:1,J)),W>=1&&(U.state=B?"on":"home")},D=$.length?E.keys:E.type,w=[E.badge,E.type,D,E.arm,E.calendar,E.grad,E.mug,E.badge],q=[E.type,E.type,D,E.arm,E.calendar,E.grad,E.mug,E.mug],ie=L=>(f.small?q:w)[ct(L,0,w.length-1)],te={pos:new F,yaw:0,tilt:new kt,scale:1},Q={pos:new F,yaw:0,tilt:new kt,scale:1};let Se=null,Me=null,pe=null,Qe=0,de=!1;const Fe=L=>{Se=L,L.enter&&L.enter()},We=(L,B=!0)=>{H=B,Se&&Se.leave&&Se.leave(),L.prepare&&L.prepare(te.pos),L.where(te),Fe(L)},Xe=[],ze=()=>{const L=new Set;p.traverse(B=>L.add(B)),l.cap.holder.traverse(B=>L.add(B)),n.traverse(B=>{!B.isMesh||L.has(B)||!B.visible||!B.geometry||B.material&&B.material.transparent||(B.geometry.boundingBox||B.geometry.computeBoundingBox(),Xe.push(Object.assign(ee(),{m:B,box:B.geometry.boundingBox,wb:new ai})))});for(const B of Object.values(E)){B.skip=new Set;for(const W of B.nest||[])W.traverse(J=>B.skip.add(J))}},Ze=[[0,0,0],[0,0,0],[0,0,0]],$e=[[0,0,0],[0,0,0],[0,0,0]],lt=new F,k=[0,0,0],Re=(L,B,W)=>{lt.subVectors(B.c,L.c);for(let J=0;J<3;J++){k[J]=lt.dot(L.u[J]);for(let ue=0;ue<3;ue++)Ze[J][ue]=L.u[J].dot(B.u[ue]),$e[J][ue]=Math.abs(Ze[J][ue])+1e-6}for(let J=0;J<3;J++)if(Math.abs(k[J])>L.e[J]+B.e[0]*$e[J][0]+B.e[1]*$e[J][1]+B.e[2]*$e[J][2]-W)return!1;for(let J=0;J<3;J++)if(Math.abs(k[0]*Ze[0][J]+k[1]*Ze[1][J]+k[2]*Ze[2][J])>L.e[0]*$e[0][J]+L.e[1]*$e[1][J]+L.e[2]*$e[2][J]+B.e[J]-W)return!1;for(let J=0;J<3;J++){const ue=(J+1)%3,Te=(J+2)%3;for(let Ve=0;Ve<3;Ve++){const Je=Math.sqrt(Math.max(0,1-Ze[J][Ve]*Ze[J][Ve]));if(Je<.001)continue;const Ne=(Ve+1)%3,Ft=(Ve+2)%3,rt=L.e[ue]*$e[Te][Ve]+L.e[Te]*$e[ue][Ve],Jt=B.e[Ne]*$e[J][Ft]+B.e[Ft]*$e[J][Ne];if(Math.abs(k[Te]*Ze[ue][Ve]-k[ue]*Ze[Te][Ve])>rt+Jt-W*Je)return!1}}return!0},ee=()=>({c:new F,u:[new F,new F,new F],e:[0,0,0]}),le=L=>{const B=L.m.matrixWorld.elements,W=L.box;L.c.addVectors(W.min,W.max).multiplyScalar(.5).applyMatrix4(L.m.matrixWorld);const J=[(W.max.x-W.min.x)/2,(W.max.y-W.min.y)/2,(W.max.z-W.min.z)/2];for(let ue=0;ue<3;ue++){L.u[ue].set(B[ue*4],B[ue*4+1],B[ue*4+2]);const Te=L.u[ue].length()||1;L.u[ue].divideScalar(Te),L.e[ue]=J[ue]*Te}},Le=[{y:.87,e:[.81,.66,.56]},{y:.17,e:[.63,.17,.18]},{y:.82,e:[.95,.3,.2]}].map(L=>Object.assign(ee(),{y:L.y,h:L.e})),Pe=new ai,je=(L,B,W,J)=>{const ue=Math.cos(B),Te=Math.sin(B);Pe.makeEmpty();for(const Ve of Le){Ve.c.set(L.x,L.y+Ve.y*W,L.z),Ve.u[0].set(ue,0,-Te),Ve.u[1].set(0,1,0),Ve.u[2].set(Te,0,ue);for(let Ne=0;Ne<3;Ne++)Ve.e[Ne]=Ve.h[Ne]*W;const Je=Math.hypot(Ve.e[0],Ve.e[2]);Pe.expandByPoint(lt.set(L.x-Je,Ve.c.y-Ve.e[1],L.z-Je)).expandByPoint(lt.set(L.x+Je,Ve.c.y+Ve.e[1],L.z+Je))}for(const Ve of J)if(Ve.wb.intersectsBox(Pe)){for(const Je of Le)if(Re(Je,Ve,.04))return je.by=Ve,!0}return!1},vt=(L,B,W,J)=>{const ue=ti(ct((W-L.a)/(L.b-L.a)));return J.lerpVectors(L.p0,B,ue),J.y=At(L.p0.y,B.y,W)+4*(L.top-(L.p0.y+B.y)/2)*W*(1-W),ue},wt=(L,B)=>At(L.s0,L.s1,ti(ct((B-.3)/.6))),ot=[0,.6,1.3,2.1,3,4,5.2],Zt=[0,.14,.24,.32],Xt=new ai,ys=new F,Ms=(L,B,W)=>{Xe.length||ze(),Xt.makeEmpty().expandByPoint(L.p0).expandByPoint(Q.pos),Xt.max.y+=1.5+.3*L.d+ot[ot.length-1]+1.5,Xt.expandByScalar(1.2);const J=[];for(const Te of Xe)B&&B.skip.has(Te.m)||W.skip.has(Te.m)||(Te.wb.copy(Te.box).applyMatrix4(Te.m.matrixWorld),Te.wb.intersectsBox(Xt)&&(le(Te),J.push(Te)));const ue=Math.max(L.p0.y,Q.pos.y)+.9+.3*L.d;for(const Te of ot)for(const Ve of Zt){L.top=ue+Te,L.a=Ve,L.b=1-Ve;let Je=!0;for(let Ne=1;Ne<40&&Je;Ne++){const Ft=Ne/40,rt=vt(L,Q.pos,Ft,ys);je(ys,At(L.yaw0,Q.yaw,rt)+L.spin*rt,wt(L,Ft),J)&&(Je=!1,L.blockedBy={u:Ft,mesh:je.by.m})}if(Je)return L.extra=Te}return L.extra=-1},Tn=L=>{const B=Se;Se.leave&&Se.leave(),L.prepare&&L.prepare(te.pos),L.where(Q);const W=Math.hypot(Q.pos.x-te.pos.x,Q.pos.z-te.pos.z);pe={to:L,from:B.name,t:0,d:W,p0:te.pos.clone(),yaw0:te.yaw,q0:te.tilt.clone(),s0:te.scale,s1:Q.scale,spin:(Q.pos.x>te.pos.x?-1:1)*Qn};const J=Math.max(0,Ms(pe,B,L));pe.T=.62+.045*W+.06*J,pe.crouch=Math.max(.13+.03*Math.min(J,4),U.state==="down"?.35:0),Se=null},Ss=L=>{if(pe.crouch>0){pe.crouch-=L,_.q=.3,A(0,.1,-.2,.9),A(1,.1,-.2,.9),_.gaze=!0,_.lookY=.6;return}pe.t=Math.min(1,pe.t+L/pe.T),pe.to.where(Q);const B=pe.t,W=vt(pe,Q.pos,B,te.pos);te.yaw=At(pe.yaw0,Q.yaw,W)+pe.spin*W,te.tilt.slerpQuaternions(pe.q0,Q.tilt,W),te.scale=wt(pe,B);const J=B<.5;if(_.rate=28,_.q=J?-.22:-.1,_.happy=.7,_.gaze=!0,_.lookY=J?.6:-.6,A(0,.2,J?1.25:.85,J?1.3:1.2),A(1,.2,J?1.25:.85,J?1.3:1.2),_.legs.fill(.05),B>=1){const ue=pe.to;pe=null,te.yaw=Q.yaw,m.sq.kick(-2.4),Ut("pop",{vol:.3}),Fe(ue)}},bs=()=>{de&&Se!==E.hatch&&(Me=ie(Qe))};ve.on("chapter",L=>{Qe=L,bs()}),ve.on("resize",bs);const Es=()=>{if(!(de||i.claudeKey<0)){if(de=!0,p.visible=!0,Dt(p,lo),n.updateMatrixWorld(!0),h){E.hatch.where(te),Me=ie(Qe);return}i.press(i.claudeKey,2.4),We(E.hatch),Me=E.hatch,m.spawn(.02),Ut("tada",{vol:.7}),d.onReveal&&d.onReveal(te.pos.clone())}};ve.on("key:click",L=>L===i.claudeKey&&Es());let Gn=Tt(1,3),Fi=0,rn=1,ui=0;const Wn={t:0,x:0},di=new F,ao=(L,B)=>{h||(Gn-=L,Gn<0&&(Fi=.13,Gn=Tt(2.2,5.5)),Fi>0&&(Fi-=L,_.blink=1),_.gaze||(Wn.t>0?(Wn.t-=L,_.look=Wn.x):hn.active&&!u&&(di.copy(te.pos).project(e.camera),_.look=ct((hn.x-di.x)*2.2,-1,1),_.lookY=ct((-hn.y-di.y)*2.2,-1,1),_.turn+=_.look*.12)),ui>0&&(ui-=L,M(B),_.hopY=Math.max(_.hopY,Math.abs(Math.sin(ui*8))*.4)),rn<1&&(rn=Math.min(1,rn+L/.75),_.spin+=Qn*ti(rn),_.hopY=Math.max(_.hopY,Math.sin(Math.PI*rn)*.75),_.q-=.12*Math.sin(Math.PI*rn),_.happy=1,A(0,.2,1.2,1.3),A(1,.2,1.2,1.3)),_.q+=Math.sin(B*2.3)*.02)},lo={jelly:m,click:()=>{rn=0,m.poke(.5)},tip:()=>se("tipCrab"),sound:"pop"};ve.on("poke",L=>{!de||Se===E.hatch||!L||L===p||h||(L===o.root&&Se===E.calendar&&E.calendar.peek(!0),L.getWorldPosition(T).project(e.camera),di.copy(te.pos).project(e.camera),Wn.t=1.1,Wn.x=ct((T.x-di.x)*3,-1,1),m.up.kick(1.2))}),ve.on("stamped",()=>de&&(ui=1.8));const R=new kt,V=()=>{p.position.copy(te.pos),R.setFromAxisAngle(Jo,te.yaw+_.spin),p.quaternion.copy(te.tilt).multiply(R),p.scale.setScalar(te.scale)},K=[{...I},{...I}],j=[new F,new F];let H=!0;const _e=new F,Ie=L=>{const B=h||H?1:Qo(_.rate,L);H=!1;for(let W=0;W<2;W++){const J=_.arm[W];let ue=J||I;J&&J.p&&(ue=y.solve(W,J.p),ue.el+=J.lift),j[W].lerp(y.tip(W,ue,_e),B);const Te=y.solve(W,j[W]),Ve=K[W];Ve.yaw=Te.yaw,Ve.el=Te.el,Ve.stretch=ct(Te.stretch,.7,4.5),Ve.stretch!==Te.stretch&&y.tip(W,Ve,j[W]),y.apply(W,Ve)}},Be=(L,B)=>{de&&(S(),Me&&Se!==Me&&!pe&&(h||!Se?We(Me):Se===E.hatch&&Me===E.keys?We(Me,!1):Tn(Me)),pe?Ss(L):Se&&(h?Se.still&&Se.still():Se.play(L,B),Se.where(te)),ao(L,B),V(),y.pose(_),Ie(L),Ue(L))};p.visible=!1;const He={S:E,tune:{ARM:Ae,PEAK:oe,CAL:ge,HATCH:ce},peak:()=>Ye(),where:()=>de?pe?"jump":Se?Se.name:"-":"hidden",jump:()=>pe&&{from:pe.from,to:pe.to.name,extra:pe.extra,a:pe.a,top:+pe.top.toFixed(2),T:+pe.T.toFixed(2)},go:L=>Me=E[L],summon:Es,probe(L,B,W,J=0){Xe.length||ze();const ue=[];for(const Te of Xe)Te.wb.copy(Te.box).applyMatrix4(Te.m.matrixWorld),le(Te),je(new F(L,B,W),J,1,[Te])&&ue.push((Te.m.parent&&Te.m.parent.name)+"/"+Te.m.geometry.type+" c="+Te.c.toArray().map(Ve=>Ve.toFixed(2)).join(","));return ue},route(L,B){const W={pos:new F,yaw:0,tilt:new kt,scale:1};E[L].where(W),E[B].prepare&&E[B].prepare(W.pos),E[B].where(Q);const J={p0:W.pos.clone(),yaw0:W.yaw,s0:W.scale,s1:Q.scale,d:Math.hypot(Q.pos.x-W.pos.x,Q.pos.z-W.pos.z),spin:(Q.pos.x>W.pos.x?-1:1)*Qn},ue=Ms(J,E[L],E[B]),Te=J.blockedBy;return{extra:ue,a:J.a,top:+J.top.toFixed(2),blockedBy:ue<0&&Te?Te.mesh.geometry.type+" at u "+Te.u.toFixed(2):""}}};return d.update=Be,d.debug=He,d}fh();sd();ve.on("lang",()=>{fh(),id()});function Rx(){const n=M_(document.getElementById("stage")),{scene:e}=n,t=k_(e),i=$_(e),s=K_(e,n.size),r=ex(e),o=tx(e),a=nx(e),l=ax(e,n.size,n.camera),c=fx(e),h=xx(e),u=Sx(e),f=wx(e,n.camera),p=q_(e,Si);i.onStamp=()=>p.burst(),f.onReveal=S=>p.burst({origin:S,wall:!1,scale:.32});const g=P_(n);I_(n);const y=Cx(e,n,{keyboard:r,monitor:s,badge:i,calendar:a,screen2:l,study:c,coffee:h});if(y.onReveal=S=>p.burst({origin:S,wall:!1,scale:.5}),g.intro){e.updateMatrixWorld(!0);const S=new F;U_(x=>.3+_f.clamp((x.getWorldPosition(S).x+9)/18,0,1)*.95),ve.on("intro:push",()=>i.nudge(1.8))}const m=[()=>(i.jelly.arrive(),i.nudge(1.3)),()=>s.jelly.arrive(),()=>r.jelly.arrive(),l.arrive,()=>a.jelly.arrive(),c.arrive,h.arrive];let d=!1;ve.on("chapter",S=>{d&&Ut("whoosh",{vol:.45}),d=!0,m[S]&&m[S]()});const _=[t,i,s,r,o,a,l,c,h,u,f,p,y].map(S=>S.update).filter(Boolean);n.onFrame((S,x)=>{g.update(S),g.t<.8&&g.velocity&&i.nudge(ct(g.velocity*S*.004,-.2,.2));for(let N=0;N<_.length;N++)_[N](S,x);D_(S)}),n.start()}try{Rx()}catch(n){console.error("[3D] init failed — falling back to the text-only résumé:",n),document.documentElement.classList.add("no-webgl")}cd();dd();pd();Tu();
